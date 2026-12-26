import { useId } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function HeavyCargo({
  estimate,
  openDetails,
}: {
  estimate: () => void;
  openDetails: () => void;
}) {
  return (
    <section id="heavy" className="crane" aria-label="Heavy cargo">
      <img
        src="/assets/skycrane.webp"
        width="1922"
        height="818"
        alt="Orange crane lifting hook against the morning sky"
        loading="lazy"
      />
      <div className="wrap crane-copy">
        <h2 className="title">Moving heavy cargo?</h2>
        <QuoteSeal onClick={estimate} />
        <button className="action" onClick={openDetails}>
          Explore heavy transport <ArrowUpRight size={19} />
        </button>
      </div>
    </section>
  );
}
function QuoteSeal({ onClick }: { onClick: () => void }) {
  const id = useId();
  return (
    <button className="quote-seal" onClick={onClick} aria-label="Get a quote">
      <svg className="seal-text" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id={id} d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" />
        </defs>
        <text>
          <textPath href={"#" + id} textLength={282.7}>
            GET A QUOTE • GET A QUOTE •{" "}
          </textPath>
        </text>
      </svg>
      <ArrowDownRight strokeWidth={1.7} />
    </button>
  );
}
