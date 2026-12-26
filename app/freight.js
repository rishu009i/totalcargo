// @ts-check
import { rateFor, vehicles } from "./catalog";

/**
 * Prices in INR for a route and its entire payload. Each truck gets a base
 * charge. Keep this calculation identical for server and offline estimates.
 * @param {number} km
 * @param {number} tonnes
 */
export function quoteTrucks(km, tonnes) {
  if (!Number.isFinite(km) || !Number.isFinite(tonnes) ||
      km < 1 || km > 10000 || tonnes < 0.01 || tonnes > 3000) return [];
  return vehicles.map((vehicle, index) => {
    // Avoid a second truck for an exact multiple of vehicle capacity.
    const qty = Math.ceil(tonnes / vehicle.capacity);
    return { index, name: vehicle.name, capacity: vehicle.capacity, qty, price: rateFor(km, index, qty) };
  }).filter(option => option.qty <= 100).sort((a, b) => a.price - b.price);
}
