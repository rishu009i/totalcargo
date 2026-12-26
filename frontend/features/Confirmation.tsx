import { useState } from "react";
import { Check, CircleCheck, Clipboard } from "lucide-react";
import type { Receipt } from "../../shared/types";
export function Confirmation({ receipt, track }: { receipt: Receipt; track: () => void }) {
  const [copied, copy] = useState(false);
  return (
    <div className="success">
      <CircleCheck size={56} color="#0aa37d" />
      <h2>
        {receipt.kind === "Quote"
          ? "Quote request saved"
          : receipt.kind === "Enquiry"
            ? "Enquiry saved"
            : "Message saved"}
      </h2>
      <p>
        Keep your reference number to check the status in Tracking
        {receipt.local ? " on this browser" : ""}.
      </p>
      <div className="ref-number">
        {receipt.reference}
        <button
          onClick={() =>
            navigator.clipboard
              .writeText(receipt.reference)
              .then(() => copy(true))
              .catch(() => window.prompt("Copy your reference", receipt.reference))
          }
          aria-label="Copy reference number"
        >
          {copied ? <Check /> : <Clipboard size={20} />}
        </button>
      </div>
      <p className="disclaimer">
        This demo saved your reference. No booking was made or message sent externally.
      </p>
      <button className="primary" onClick={track}>
        Check status
      </button>
    </div>
  );
}
