import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Container,
  House,
  Package,
  Route,
  Truck,
  TruckElectric,
  Warehouse,
} from "lucide-react";
import { services } from "../../shared/services";

// Images 0–3 are the four quadrants of dispatch.webp. Images 4–7 use distribution.webp.
type ServiceId = (typeof services)[number]["id"];
const cards: Record<ServiceId, { icon: typeof Truck; image: number }> = {
  full: { icon: Truck, image: 0 },
  part: { icon: Boxes, image: 2 },
  container: { icon: Container, image: 1 },
  heavy: { icon: TruckElectric, image: 3 },
  local: { icon: Package, image: 4 },
  intercity: { icon: Route, image: 5 },
  household: { icon: House, image: 6 },
  contract: { icon: Warehouse, image: 7 },
};

function ServicePhoto({ index }: { index: number }) {
  const n = cards[services[index].id].image;
  return (
    <i
      aria-hidden="true"
      className="service-photo"
      style={{
        backgroundImage: "url(/assets/" + (n < 4 ? "dispatch" : "distribution") + ".webp)",
        backgroundPosition: (n % 2 ? "100%" : "0%") + " " + (n % 4 > 1 ? "100%" : "0%"),
      }}
    />
  );
}

export function Services({
  onOpen,
  onQuote,
}: {
  onOpen: (index: number) => void;
  onQuote: () => void;
}) {
  const lane = useRef<HTMLDivElement>(null);
  const [edge, endAt] = useState(-1);
  useEffect(() => {
    const list = lane.current!;
    function measure() {
      endAt(
        list.scrollLeft < 2
          ? -1
          : list.scrollLeft >= list.scrollWidth - list.clientWidth - 2
            ? 1
            : 0,
      );
    }
    const sizes = new ResizeObserver(measure);
    sizes.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      sizes.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, []);
  function step(by: number) {
    const list = lane.current!;
    const first = list.children[0] as HTMLElement;
    const second = list.children[1] as HTMLElement;
    list.scrollBy({ left: by * (second.offsetLeft - first.offsetLeft) });
  }
  return (
    <section className="services wrap" id="services" aria-labelledby="service-title">
      <div className="deck-head">
        <h2 id="service-title" className="title">
          Our services
        </h2>
        <div className="steps-controls">
          <button
            className="round"
            aria-label="Previous services"
            disabled={edge === -1}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="round"
            aria-label="Next services"
            disabled={edge === 1}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="lane" ref={lane}>
        {services.map((service, index) => {
          const Icon = cards[service.id].icon;
          return (
            <button key={service.id} className="freight-card" onClick={() => onOpen(index)}>
              <span className="card-art">
                <ServicePhoto index={index} />
              </span>
              <span className="card-info">
                <span className="card-icon">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <span className="card-title">
                  {service.title} <ArrowUpRight size={21} />
                </span>
                <span className="card-detail">{service.text}</span>
              </span>
            </button>
          );
        })}
        <button className="freight-card ship" onClick={onQuote}>
          <Truck size={48} strokeWidth={1.5} />
          <span>Ready to ship?</span>
          <span>
            Get a quote <ArrowUpRight size={20} />
          </span>
        </button>
      </div>
    </section>
  );
}
export function ServiceDetails({ service, onQuote }: { service: number; onQuote: () => void }) {
  const item = services[service];
  return (
    <>
      <div className="service-focus">
        <ServicePhoto index={service} />
      </div>
      <h2>{item.title}</h2>
      <p>{item.intro}</p>
      <div className="detail">
        <h3>Best for</h3>
        <p>{item.suitable}</p>
        <h3>What to include</h3>
        <p>{item.tip}</p>
      </div>
      <button className="primary" onClick={onQuote}>
        Request a quote
      </button>
    </>
  );
}
