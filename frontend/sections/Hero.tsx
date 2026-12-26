import { ArrowRight, Pause, Play, Truck } from "lucide-react";
import { website } from "../content/site";
import { cities } from "../../shared/cities";
import type { Route } from "../../shared/types";
import { RouteFields } from "../components/RouteFields";

type HeroProps = {
  route: Route;
  changeRoute: (route: Route) => void;
  estimate: () => void;
  paused: boolean;
  pause: (value: boolean) => void;
};
export function Hero({ route, changeRoute, estimate, paused, pause }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="headline">
      <div className="wrap hero-content">
        <div className="hero-copy">
          <h1 id="headline">
            Book a truck
            <br />
            across{" "}
            <span>
              India.
              <svg viewBox="0 0 174 16" aria-hidden="true" preserveAspectRatio="none">
                <path
                  d="M3 12 Q78 -1 170 8"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  pathLength="1"
                />
              </svg>
            </span>
          </h1>
          <p>Compare freight rates across {cities.length} cities.</p>
        </div>
        <div className="hero-scene">
          <img
            src="/assets/totalcargo.webp"
            width="1672"
            height="941"
            fetchPriority="high"
            alt={`A white ${website} truck with a blue container on a highway near Mumbai`}
            draggable="false"
          />
        </div>
        <form
          className="route-card"
          aria-label="Plan your shipment"
          onSubmit={(e) => {
            e.preventDefault();
            estimate();
          }}
        >
          <h2>
            <Truck aria-hidden="true" size={26} />
            Need a full truck?
          </h2>
          <RouteFields route={route} change={changeRoute} />
          <button type="submit" className="primary">
            Get price estimate <ArrowRight size={20} />
          </button>
        </form>
      </div>
      <button
        className="pause"
        type="button"
        onClick={() => pause(!paused)}
        aria-label={paused ? "Play animations" : "Pause animations"}
        title={paused ? "Play animations" : "Pause animations"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </section>
  );
}
