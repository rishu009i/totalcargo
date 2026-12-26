// @ts-check

// Demo rates in INR. Capacity is in tonnes and rate is per kilometre.
// The UI and the API both import this file.
export const vehicles = [
  { id: "mini", defaultService: "full", name: "Mini truck", capacity: 1, base: 450, rate: 18 },
  { id: "open", defaultService: "full", name: "Open body", capacity: 7, base: 1400, rate: 32 },
  {
    id: "closed",
    defaultService: "container",
    name: "Closed container",
    capacity: 15,
    base: 2100,
    rate: 45,
  },
  { id: "trailer", defaultService: "heavy", name: "Trailer", capacity: 30, base: 3900, rate: 72 },
];
/**
 * @param {number} km
 * @param {number} index
 * @param {number} [count]
 */
export function rateFor(km, index, count = 1) {
  const truck = vehicles[index];
  return Math.round(((truck.base + km * truck.rate) * count) / 10) * 10;
}
/**
 * Prices in INR for a route and its entire payload. Each truck gets a base
 * charge. Keep this calculation identical for server and offline estimates.
 * @param {number} km
 * @param {number} tonnes
 */
export function quoteTrucks(km, tonnes) {
  if (
    !Number.isFinite(km) ||
    !Number.isFinite(tonnes) ||
    km < 1 ||
    km > 10000 ||
    tonnes < 0.01 ||
    tonnes > 3000
  )
    return [];
  return vehicles
    .map((vehicle, index) => {
      // Avoid a second truck for an exact multiple of vehicle capacity.
      const qty = Math.ceil(tonnes / vehicle.capacity);
      return {
        index,
        name: vehicle.name,
        capacity: vehicle.capacity,
        qty,
        price: rateFor(km, index, qty),
      };
    })
    .filter((option) => option.qty <= 100)
    .sort((a, b) => a.price - b.price);
}
