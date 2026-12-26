import { useEffect, useState } from "react";
import { quoteTrucks } from "../../shared/freight";
import { fetchRates } from "../api/client";
// Send only distance and weight to the rate API. A slow response for a
// previous route should never replace the current quote.
export function useRates(km: number, weight: number) {
  const [rates, setRates] = useState<{ key: string; options: ReturnType<typeof quoteTrucks> }>();
  const key = km + "/" + weight;
  useEffect(() => {
    if (!km) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const options = await fetchRates(km, weight, controller.signal);
        if (!controller.signal.aborted && options) setRates({ key, options });
      } catch {
        /* Keep the instant offline demo estimate. */
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [km, weight, key]);
  return rates?.key === key ? rates.options : quoteTrucks(km, weight);
}
