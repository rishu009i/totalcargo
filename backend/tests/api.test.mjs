import assert from "node:assert/strict";
import { test } from "node:test";

// Run against a locally started server with sample data only.
const port = Number(process.env.PORT || 3000);
const url = "http://127.0.0.1:" + port + "/api/";
const post = (name, body) =>
  fetch(url + name, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
const who = { name: "Test Shipment", phone: "9000000000", email: "demo@example.com" };
const enquiry = { ...who, preferred: "Email", subject: "Sample freight", message: "Demo pickup" };

test("freight estimates include city aliases, capacity and price order", async () => {
  const estimate = await post("freight", { from: "Delhi", to: "Bombay", weight: 8 });
  assert.equal(estimate.status, 200);
  const { km, options, currency } = await estimate.json();
  assert.ok(km > 1300 && km < 1500);
  assert.equal(currency, "INR");
  assert.equal(options.length, 4);
  assert.equal(options.find((o) => o.name === "Open body").qty, 2);
  assert.ok(options.every((o, i) => i === 0 || options[i - 1].price <= o.price));
  const manual = await post("freight", { distance: 100, weight: 1 });
  assert.equal((await manual.json()).options[0].price, 2250);
});

test("bad routes, loads, contact details and references are rejected", async () => {
  assert.equal((await post("freight", { from: "Unknown", to: "Pune" })).status, 422);
  for (const weight of [-1, 0, 4000])
    assert.equal((await post("freight", { distance: 300, weight })).status, 400);
  assert.equal(
    (await post("requests", { ...enquiry, kind: "Contact", phone: "not a mobile" })).status,
    400,
  );
  assert.equal((await fetch(url + "requests?ref=bad")).status, 404);
});

for (const kind of ["Enquiry", "Contact", "Quote"]) {
  test(kind + " returns a private receipt without form details", async () => {
    const data =
      kind === "Quote"
        ? {
            ...who,
            kind,
            company: "",
            service: "Full Truck Load",
            from: "Delhi",
            to: "Mumbai",
            date: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
            time: "10:30",
            vehicle: "Open body",
            count: 1,
            weight: 4,
            goods: "Demo shipment",
          }
        : { ...enquiry, kind };
    const response = await post("requests", data);
    assert.equal(response.status, 201);
    const receipt = await response.json();
    assert.match(receipt.reference, /^TC[A-F0-9]{12}$/);
    assert.equal(receipt.status, kind === "Quote" ? "Quote requested" : "Message received");
    if (receipt.local) {
      assert.ok(!process.env.MONGODB_URI, "An Atlas configuration must persist receipts");
      return;
    }
    const lookup = await fetch(url + "requests?ref=" + receipt.reference.toLowerCase());
    assert.equal(lookup.status, 200);
    const saved = await lookup.json();
    assert.deepEqual(Object.keys(saved).sort(), ["createdAt", "kind", "reference", "status"]);
    assert.deepEqual(saved, receipt);
  });
}
