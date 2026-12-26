import { Headphones, Mail } from "lucide-react";
import type { Channel, Success } from "../types";
import { Contacts, Save } from "../components/FormFields";
import { Heading } from "../components/Modal";
import { useRequest } from "../hooks/useRequest";
export function ContactForm({
  kind,
  channel,
  success,
}: {
  kind: "Contact" | "Enquiry";
  channel: Channel;
  success: Success;
}) {
  const { save, busy, error } = useRequest(success);
  return (
    <>
      <Heading
        title={kind === "Enquiry" ? "Send an enquiry" : "Contact us"}
        icon={kind === "Enquiry" ? <Mail /> : <Headphones />}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save(e.currentTarget, { kind });
        }}
      >
        <div className="form-grid">
          <Contacts />
          <label>
            Preferred contact
            <select name="preferred" defaultValue={channel}>
              <option>Phone</option>
              <option>WhatsApp</option>
              <option>Email</option>
            </select>
          </label>
          <label className="wide">
            Subject
            <input maxLength={120} required name="subject" placeholder="What can we help with?" />
          </label>
          <label className="wide">
            Message
            <textarea
              name="message"
              required
              maxLength={1800}
              rows={4}
              placeholder={
                kind === "Enquiry"
                  ? "Describe the route, cargo and pickup date…"
                  : "Write your message…"
              }
            />
          </label>
        </div>
        <Save busy={busy} error={error}>
          {kind === "Enquiry" ? "Submit enquiry" : "Submit message"}
        </Save>
      </form>
    </>
  );
}
