import { useState, useEffect } from "react";
import { Check, PackageSearch, ScanLine, LoaderCircle } from "lucide-react";
import type { Receipt } from "../../shared/types";
import { Heading } from "../components/Modal";
import { demoId } from "../content/site";
import { fetchReceipt } from "../api/client";

export function TrackingForm({
  reference,
  onChange,
  check,
}: {
  reference: string;
  onChange: (value: string) => void;
  check: (value: string) => void;
}) {
  return (
    <>
      <div className="modal-heading">
        <span className="tool-icon">
          <PackageSearch />
        </span>
        <h2>Track shipment</h2>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check(reference.trim());
        }}
      >
        <div className="tracking-fields">
          <label className="tracking-input">
            <ScanLine />
            <input
              required
              maxLength={30}
              pattern=".*\S.*"
              autoComplete="off"
              placeholder="Enter tracking ID or reference"
              aria-label="Tracking ID or reference"
              value={reference}
              onChange={(e) => onChange(e.target.value)}
            />
          </label>
          <div>
            Try a sample ID{" "}
            <button className="sample" type="button" onClick={() => check(demoId)}>
              {demoId}
            </button>
          </div>
        </div>
        <button className="primary">Track now</button>
      </form>
    </>
  );
}
export function TrackingStatus({ id, back }: { id: string; back: () => void }) {
  const key = id.replace(/[\s-]/g, "").toUpperCase();
  const sample = key === demoId;
  const [item, update] = useState<Receipt | null>(null);
  const [error, fail] = useState("");
  useEffect(() => {
    if (sample) return;
    const controller = new AbortController();
    fetchReceipt(key, controller.signal)
      .then((row) => {
        if (controller.signal.aborted) return;
        if (!row) fail("No matching reference. Check the number and try again.");
        else update(row);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail("Tracking is unavailable. Please try again.");
      });
    return () => controller.abort();
  }, [key, sample]);
  return (
    <>
      <Heading title={sample ? "Track shipment" : "Request status"} icon={<PackageSearch />} />
      <p className="tracking-meta">
        {sample ? "Sample tracking ID" : "Reference"} <b>{key}</b>
      </p>
      {sample ? (
        <>
          <div className="trip">
            <strong>Delhi to Mumbai</strong>
            <span>In transit</span>
          </div>
          <ol className="timeline">
            {[
              "Truck booked",
              "Picked up in Delhi",
              "In transit via Jaipur",
              "Out for delivery",
              "Delivered",
            ].map((step, i) => (
              <li key={step} className={i <= 2 ? "complete" : ""}>
                <i>{i <= 2 && <Check size={14} />}</i>
                {step}
              </li>
            ))}
          </ol>
          <p className="disclaimer">
            This sample shows how a shipment progresses. Live GPS tracking is not connected.
          </p>
        </>
      ) : error ? (
        <div className="error" role="alert">
          {error}
        </div>
      ) : item ? (
        <>
          <div className="trip">
            <strong>{item.kind}</strong>
            <span>{item.status}</span>
          </div>
          <p>
            Saved on{" "}
            {new Date(item.createdAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
              timeZone: "Asia/Kolkata",
            })}{" "}
            IST.
          </p>
          <p className="disclaimer">
            This is a saved demo request. It does not schedule a pickup or dispatch a vehicle.
          </p>
        </>
      ) : (
        <p className="loading">
          <LoaderCircle className="spin" />
          Checking status…
        </p>
      )}
      <button className="secondary" onClick={back}>
        Check another reference
      </button>
    </>
  );
}
