import { useState } from "react";
import { Calculator as Calc, Info, Scale, Truck } from "lucide-react";
import { roadDistance } from "../../shared/cities";
import { vehicles } from "../../shared/freight";
import type { Route } from "../../shared/types";
import { Heading } from "../components/Modal";
import { RouteFields } from "../components/RouteFields";
import { vehicleOptions } from "../components/FormFields";
import { useRates } from "../hooks/useRates";
import type { Plan } from "../types";
const currency = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export function Calculator({
  compare,
  route,
  change,
  plan,
  update,
  choose,
  switchTab,
}: {
  compare: boolean;
  route: Route;
  change: (v: Route) => void;
  plan: Plan;
  update: (p: Plan) => void;
  choose: (p: Plan) => void;
  switchTab: () => void;
}) {
  const calculated = roadDistance(route.from, route.to);
  const [editingEmpty, setEditingEmpty] = useState(false);
  const km = editingEmpty ? 0 : Number(plan.distance || calculated);
  const weight = Number(plan.weight);
  const full = !!(route.from.trim() && route.to.trim());
  const valid = !!(full && km >= 1 && km <= 10000 && weight >= 0.01 && weight <= 3000);
  const options = useRates(valid ? km : 0, weight);
  const selected = plan.vehicle;
  const chosen = options.find((o) => o.index === selected);
  const qty = chosen?.qty ?? 101;
  const [showHelp, setShowHelp] = useState(false);
  function request(i: number) {
    const option = options.find((o) => o.index === i);
    if (option) choose({ ...plan, vehicle: i, count: String(option.qty), distance: String(km) });
  }
  return (
    <>
      <Heading
        title={compare ? "Freight check" : "Freight calculator"}
        icon={compare ? <Scale /> : <Calc />}
      />
      <form
        className="calc-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid && qty <= 100) request(selected);
        }}
      >
        <RouteFields route={route} change={change} />
        <div className="form-grid">
          <label>
            Distance (km)
            <input
              type="number"
              inputMode="decimal"
              required
              min="1"
              max="10000"
              step="any"
              placeholder="Road distance"
              value={editingEmpty ? "" : plan.distance || calculated || ""}
              onChange={(e) => {
                setEditingEmpty(!e.target.value);
                update({ ...plan, distance: e.target.value });
              }}
              onBlur={() => setEditingEmpty(false)}
              onFocus={(e) => e.target.select()}
            />
          </label>
          <label>
            Total load (tonnes)
            <input
              type="number"
              inputMode="decimal"
              placeholder="e.g. 1.5"
              required
              step=".01"
              min=".01"
              max="3000"
              value={plan.weight}
              onChange={(e) => update({ ...plan, weight: e.target.value })}
            />
          </label>
          {!compare && (
            <label className="wide">
              Truck type and capacity
              <select
                value={selected}
                onChange={(e) => update({ ...plan, vehicle: Number(e.target.value) })}
              >
                {vehicleOptions}
              </select>
            </label>
          )}
        </div>
        {full && calculated > 0 && !plan.distance && !editingEmpty && (
          <p className="tip">
            {route.from.trim().toLowerCase() === route.to.trim().toLowerCase()
              ? "Local trip shown at 15 km."
              : "Distance is approximate."}{" "}
            You can edit it above.
          </p>
        )}
        {full && calculated > 0 && plan.distance && Number(plan.distance) !== calculated && (
          <p className="tip">
            <button
              className="text-btn"
              type="button"
              onClick={() => update({ ...plan, distance: "" })}
            >
              Use estimated distance ({calculated} km)
            </button>
          </p>
        )}
        {valid && compare && (
          <>
            <div className="comparison-title">Select an option to request a quote</div>
            <div className="comparison">
              {options.map((v) => (
                <button key={v.name} type="button" onClick={() => request(v.index)}>
                  <Truck size={24} />
                  <span>
                    <strong>{v.name}</strong>
                    <small>
                      {v.qty} × {v.capacity} t
                    </small>
                  </span>
                  <b>{currency(v.price)}</b>
                </button>
              ))}
            </div>
          </>
        )}
        {!valid && (
          <div className="empty">
            <Info size={19} />
            {!full
              ? "Enter both cities for a freight estimate."
              : !km || km > 10000 || km < 1
                ? "Enter a road distance from 1 to 10,000 km or choose cities from the list."
                : "Enter a load from 0.01 to 3,000 tonnes."}
          </div>
        )}
        {valid &&
          !compare &&
          (qty > 100 ? (
            <div className="empty">Select a larger vehicle for this load.</div>
          ) : (
            <div className="estimate" aria-live="polite">
              <div>
                <strong>Estimated freight</strong>
                <span>
                  {qty} × {vehicles[selected].name} · {km.toLocaleString("en-IN")} km
                </span>
              </div>
              <b>{currency(chosen?.price ?? 0)}</b>
            </div>
          ))}
        <p className="disclaimer">
          Demo rates only. Tolls, taxes and handling are excluded.{" "}
          <button
            type="button"
            className="text-btn"
            aria-expanded={showHelp}
            onClick={() => setShowHelp(!showHelp)}
          >
            {showHelp ? "Hide details" : "How it works"}
          </button>
        </p>
        {showHelp && (
          <div className="formula">
            Each truck costs a base fare plus a per-kilometre charge. We round the truck count up to
            cover the total load.
            {vehicles
              .filter((v, i) => compare || i === selected)
              .map((v) => (
                <div key={v.name}>
                  {v.name} · {currency(v.base)} + {currency(v.rate)}/km
                </div>
              ))}
            Estimated routes use straight-line distance plus 22%, with a 5 km minimum and a 15 km
            local trip allowance.
          </div>
        )}
        {!compare && (
          <button className="primary" disabled={!valid || qty > 100}>
            Request a quote
          </button>
        )}
        <button type="button" className="secondary" onClick={switchTab}>
          {compare ? "Open calculator" : "Compare truck options"}
        </button>
      </form>
    </>
  );
}
