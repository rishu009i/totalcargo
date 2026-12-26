import type { ReactNode } from "react";
import { Info, LoaderCircle } from "lucide-react";
import { vehicles } from "../../shared/freight";
export const vehicleOptions = vehicles.map((v, i) => (
  <option key={v.name} value={i}>
    {v.name} · {v.capacity} t
  </option>
));
export function Contacts({ company = false }: { company?: boolean }) {
  return (
    <>
      <label>
        Full name
        <input
          required
          pattern=".*\S.*"
          maxLength={100}
          name="name"
          autoComplete="name"
          placeholder="Your name"
        />
      </label>
      <label>
        Mobile number
        <input
          name="phone"
          required
          maxLength={20}
          type="tel"
          autoComplete="tel"
          placeholder="10-digit mobile number"
          pattern="(?:\+?91[\s\-]?)?[6-9](?:[\s\-]?[0-9]){9}"
          title="Enter a 10-digit Indian mobile number, optionally starting with +91"
        />
      </label>
      <label>
        Email
        <input
          required
          name="email"
          type="email"
          maxLength={200}
          autoComplete="email"
          placeholder="name@example.com"
        />
      </label>
      {company && (
        <label>
          Company (optional)
          <input
            name="company"
            maxLength={150}
            autoComplete="organization"
            placeholder="Company name"
          />
        </label>
      )}
    </>
  );
}

export function Save({
  error,
  busy,
  children,
}: {
  error: string;
  busy: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <p className="disclaimer">
        <Info size={16} />
        Demo form. Use sample details. No message will be sent to a dispatcher.
      </p>
      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}
      <button className="primary" type="submit" disabled={busy}>
        {busy ? (
          <>
            <LoaderCircle className="spin" size={20} />
            Saving…
          </>
        ) : (
          children
        )}
      </button>
    </>
  );
}
