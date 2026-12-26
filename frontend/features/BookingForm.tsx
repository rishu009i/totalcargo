import { useState, type FormEvent } from "react";
import { Truck } from "lucide-react";
import { vehicles } from "../../shared/freight";
import { services, defaultTruckIndex } from "../../shared/services";
import { indiaDate } from "../../shared/dates";
import type { Route } from "../../shared/types";
import type { Plan, Success } from "../types";
import { Contacts, Save, vehicleOptions } from "../components/FormFields";
import { Heading } from "../components/Modal";
import { useRequest } from "../hooks/useRequest";
export function BookingForm({
  plan,
  route,
  service,
  onSuccess,
  goBack,
}: {
  plan: Plan;
  route: Route;
  service: number;
  onSuccess: Success;
  goBack: () => void;
}) {
  const { save, error, busy } = useRequest(onSuccess);
  const [vehicle, setVehicle] = useState(plan.vehicle);
  const [weight, setWeight] = useState(plan.weight);
  const [count, setCount] = useState(plan.count);
  const [kind, setKind] = useState(service);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [timeError, alertTime] = useState(false);
  const over = Number(weight) > Number(count) * vehicles[vehicle].capacity;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (over) return;
    if (Date.parse(date + "T" + time + ":00+05:30") < Date.now()) {
      alertTime(true);
      return;
    }
    save(e.currentTarget, {
      kind: "Quote",
      service: services[kind].title,
      vehicle: vehicles[vehicle].name,
    });
  }
  return (
    <>
      <Heading title="Request a quote" icon={<Truck />} />
      <form onSubmit={submit}>
        <h3>Shipment details</h3>
        <div className="form-grid">
          <label className="wide">
            Service
            <select
              value={kind}
              onChange={(e) => {
                const next = Number(e.target.value);
                setKind(next);
                setVehicle(defaultTruckIndex(next));
              }}
            >
              {services.map((s, i) => (
                <option key={s.title} value={i}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Pickup location
            <input
              maxLength={100}
              name="from"
              required
              defaultValue={route.from}
              placeholder="City or address"
            />
          </label>
          <label>
            Drop location
            <input
              maxLength={100}
              name="to"
              required
              defaultValue={route.to}
              placeholder="City or address"
            />
          </label>
          <label>
            Pickup date
            <input
              name="date"
              type="date"
              min={indiaDate()}
              required
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                alertTime(false);
              }}
            />
          </label>
          <label>
            Pickup time (IST)
            <input
              name="time"
              type="time"
              required
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                alertTime(false);
              }}
            />
          </label>
          {timeError && (
            <div className="error wide" role="alert">
              Select a pickup time in the future.
            </div>
          )}
          <label>
            Truck type
            <select value={vehicle} onChange={(e) => setVehicle(Number(e.target.value))}>
              {vehicleOptions}
            </select>
          </label>
          <label>
            Number of trucks
            <input
              name="count"
              type="number"
              min="1"
              max="100"
              required
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </label>
          <label>
            Total load (tonnes)
            <input
              name="weight"
              type="number"
              min=".01"
              step=".01"
              max="3000"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
          </label>
          <label>
            Goods type
            <input required name="goods" maxLength={300} placeholder="e.g. Furniture" />
          </label>
          {over && (
            <div className="error wide">
              You’ll need at least {Math.ceil(Number(weight) / vehicles[vehicle].capacity)} of these
              trucks. Increase the count or choose a larger truck.
            </div>
          )}
        </div>
        <h3 className="form-title">Contact details</h3>
        <div className="form-grid">
          <Contacts company />
        </div>
        <Save error={error} busy={busy || over}>
          Submit quote request
        </Save>
        <button className="secondary" type="button" onClick={goBack}>
          Back
        </button>
      </form>
    </>
  );
}
