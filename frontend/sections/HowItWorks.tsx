import { ArrowUpRight } from "lucide-react";
const processSteps = [
  [
    "Quote",
    "Enter the loading and unloading cities, then compare truck sizes and estimated prices.",
  ],
  [
    "Plan",
    "Choose a truck and share your pickup date, the weight of your load and any handling needs.",
  ],
  ["Move", "The driver collects your goods. Follow the trip using your shipment reference."],
  ["Deliver", "Your receiver checks the goods and confirms the handover at the drop location."],
];
export function HowItWorks({ estimate }: { estimate: () => void }) {
  return (
    <>
      <section id="process" className="process">
        <div className="wrap process-content">
          <div className="how">
            <Railway />
            <h2 className="title">How it works</h2>
            <p>Four steps from a freight estimate to the final handover.</p>
            <button className="start caps" onClick={estimate}>
              Start a shipment{" "}
              <span>
                <ArrowUpRight size={19} />
              </span>
            </button>
          </div>
          <ol>
            {processSteps.map(([step, text], i) => (
              <li key={step}>
                <span className="caps">0{i + 1}</span>
                <h3>{step}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        {[0, 1].map((i) => (
          <div key={i}>
            {["Road freight", "Container", "Truckload", "Heavy cargo", "Last mile"].map((label) => (
              <span key={label}>
                {label}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
// The rocky landscape and sleepers pass under the engine while the camera tracks its cab.
function Railway() {
  return (
    <div className="railway" aria-hidden="true">
      <div className="land">
        <img
          src="/assets/rail.webp"
          width="1536"
          height="1024"
          alt=""
          loading="lazy"
          draggable="false"
        />
        <div className="cliffs">
          <i />
          <i />
        </div>
        <div className="cab" />
        <div className="sleepers">
          <i />
          <i />
        </div>
        <div className="headlight" />
      </div>
      <div className="contrast" />
    </div>
  );
}
