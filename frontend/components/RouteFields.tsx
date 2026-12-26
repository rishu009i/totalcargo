import { ArrowDown, ArrowDownUp, ArrowUp, MapPin } from "lucide-react";
import { useState, useId } from "react";
import { suggestCities } from "../../shared/cities";
import type { Route } from "../../shared/types";

function City({
  origin,
  value,
  change,
}: {
  origin: boolean;
  value: string;
  change: (s: string) => void;
}) {
  const id = useId();
  const [show, setShow] = useState(false);
  const [active, setActive] = useState(-1);
  const list = suggestCities(value);
  const expanded =
    show &&
    !!list.length &&
    !(list.length === 1 && list[0].name.toLowerCase() === value.trim().toLowerCase());
  function choose(index: number) {
    if (list[index]) change(list[index].name);
    setActive(-1);
    setShow(false);
  }
  return (
    <div className={"city-wrap " + (origin ? "pickup" : "drop")}>
      <div className="city-label">
        <span className="city-symbol">{origin ? <ArrowUp /> : <ArrowDown />}</span>
        <input
          aria-label={origin ? "Loading city" : "Unloading city"}
          autoComplete="off"
          required
          maxLength={100}
          role="combobox"
          aria-expanded={expanded}
          aria-autocomplete="list"
          aria-controls={id}
          aria-activedescendant={expanded && active >= 0 ? id + active : undefined}
          value={value}
          pattern=".*\S.*"
          placeholder={origin ? "Enter loading city" : "Enter unloading city"}
          onChange={(e) => {
            change(e.target.value);
            setShow(true);
            setActive(-1);
          }}
          onFocus={() => {
            setShow(true);
            setActive(-1);
          }}
          onClick={() => setShow(true)}
          onBlur={() => {
            setShow(false);
            setActive(-1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && expanded) {
              e.stopPropagation();
              e.preventDefault();
              setShow(false);
            }
            if (e.key === "ArrowDown" && list.length) {
              e.preventDefault();
              setShow(true);
              setActive((active + 1) % list.length);
            }
            if (e.key === "ArrowUp" && list.length) {
              e.preventDefault();
              setShow(true);
              setActive(active <= 0 ? list.length - 1 : active - 1);
            }
            if (e.key === "Enter" && expanded && active >= 0) {
              e.preventDefault();
              choose(active);
            }
          }}
        />
      </div>
      {expanded && (
        <div role="listbox" className="city-list" id={id} aria-label="Suggested cities">
          {list.map((c, i) => (
            <button
              id={id + i}
              role="option"
              key={c.name}
              type="button"
              tabIndex={-1}
              aria-selected={active === i}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <MapPin size={17} />
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function RouteFields({ route, change }: { route: Route; change: (r: Route) => void }) {
  const [spins, spin] = useState(0);
  return (
    <div className="route-fields">
      <City origin value={route.from} change={(from) => change({ ...route, from })} />
      <button
        className="swap"
        aria-label="Swap loading and unloading cities"
        type="button"
        onClick={() => {
          change({ from: route.to, to: route.from });
          spin(spins + 1);
        }}
      >
        <ArrowDownUp style={{ transform: "rotate(" + spins * 180 + "deg)" }} size={21} />
      </button>
      <City origin={false} value={route.to} change={(to) => change({ ...route, to })} />
    </div>
  );
}
