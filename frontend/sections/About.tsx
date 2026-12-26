import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { cities } from "../../shared/cities";
import { services } from "../../shared/services";
import { vehicles } from "../../shared/freight";
import { company, website } from "../content/site";

export function About({ compare }: { compare: () => void }) {
  return (
    <section id="about" className="about">
      <div className="wrap about-block">
        <div className="about-copy">
          <div className="kicker">About us</div>
          <h2 className="title">Freight by {company}</h2>
          <p>
            {website} is the truck booking platform from {company}. Plan a local delivery for a few
            cartons or reserve an entire truck for an intercity shipment.
          </p>
          <p>
            Compare truck sizes and freight costs, choose a pickup time and keep track of your
            request with one reference number.
          </p>
          <button className="action" onClick={compare}>
            Compare freight rates <ArrowRight size={19} />
          </button>
        </div>
        <div className="suspension" aria-hidden="true">
          <div className="lower">
            <div className="rig">
              <i />
              <i />
              <img
                alt=""
                width="1254"
                height="1254"
                draggable="false"
                loading="lazy"
                src="/assets/box.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <Figures />
    </section>
  );
}
const facts = [
  { num: cities.length, unit: "+", label: "Cities for estimates" },
  { num: services.length, unit: "", label: "Freight services" },
  { num: vehicles.length, unit: "", label: "Truck types" },
  { num: Math.max(...vehicles.map((v) => v.capacity)), unit: " t", label: "Maximum payload" },
];
function Figures() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = el.current!;
    const counts = row.querySelectorAll("strong");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const watch = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        watch.disconnect();
        const zero = performance.now();
        function paint(now: number) {
          const t = motion.matches ? 1 : Math.min(1, Math.max(0, (now - zero) / 1280));
          counts.forEach(
            (n, i) =>
              (n.textContent = String(Math.round(facts[i].num * (1 - (1 - t) ** 3))).padStart(
                2,
                "0",
              )),
          );
          if (t < 1) frame = requestAnimationFrame(paint);
        }
        frame = requestAnimationFrame(paint);
      },
      { threshold: 0.18 },
    );
    watch.observe(row);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="figures wrap" ref={el}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <div className="stat-num">
            <strong>{String(fact.num).padStart(2, "0")}</strong>
            <span>{fact.unit}</span>
          </div>
          <div className="caps">{fact.label}</div>
        </div>
      ))}
    </div>
  );
}
