import { vehicles } from "./freight";

// Keep these IDs stable when editing titles or reordering the cards.
// defaultTruck matches a vehicle ID in freight.js.
export const services = [
  {
    id: "full",
    title: "Full Truck Load",
    text: "A dedicated truck for your entire shipment.",
    intro:
      "Move a large order directly from your loading point to its destination. The entire truck is reserved for your goods.",
    suitable: "Bulk stock, factory dispatches and shop replenishment",
    defaultTruck: "open",
    tip: "Share the total weight, the size of your largest item and whether you need a covered body.",
  },
  {
    id: "part",
    title: "Part Truck Load",
    text: "Share truck space for smaller shipments.",
    intro:
      "Send a few cartons or pallets without reserving the whole truck. Your cargo travels with other shipments on a shared route.",
    suitable: "Boxed goods, samples and smaller wholesale orders",
    defaultTruck: "mini",
    tip: "Tell us how many packages you have, their dimensions and whether they can be stacked.",
  },
  {
    id: "container",
    title: "Container Transport",
    text: "Enclosed trucks for weather-sensitive goods.",
    intro:
      "Choose an enclosed truck when your shipment needs shelter from rain, dust or direct sunlight during the journey.",
    suitable: "Electronics, finished goods and packaged textiles",
    defaultTruck: "closed",
    tip: "Measure the widest package and note whether it needs to stay upright so we can check the door opening.",
  },
  {
    id: "heavy",
    title: "Heavy Cargo",
    text: "Trailers for machinery and oversized loads.",
    intro:
      "Plan a trailer move for equipment or long materials that will not fit in a standard truck. The route and loading arrangements need review before confirmation.",
    suitable: "Industrial equipment, heavy machinery and steel",
    defaultTruck: "trailer",
    tip: "Include the packed dimensions, weight and details of lifting equipment at both ends.",
  },
  {
    id: "local",
    title: "Local Delivery",
    text: "Mini trucks for short trips across town.",
    intro:
      "Arrange a compact truck for deliveries between local suppliers, shops and customers, including streets with limited space.",
    suitable: "Store transfers, furniture and city deliveries",
    defaultTruck: "mini",
    tip: "Provide pickup and drop localities as well as any access or parking restrictions.",
  },
  {
    id: "intercity",
    title: "Intercity Transport",
    text: "Road freight between cities across India.",
    intro:
      "Plan a shipment between cities around your dispatch date and receiving hours. Request a dedicated or shared truck to suit the load.",
    suitable: "Branch transfers, wholesale orders and regular dispatches",
    defaultTruck: "open",
    tip: "Include both cities, the preferred date and any time limits at the receiving warehouse.",
  },
  {
    id: "household",
    title: "Household Shifting",
    text: "Transport for your home or office move.",
    intro:
      "Reserve space for packed furniture, appliances and boxes. A closed vehicle helps keep the belongings together and covered on the road.",
    suitable: "Household moves, office furniture and appliances",
    defaultTruck: "closed",
    tip: "List larger pieces, floor numbers and lift access. Mention any separate help needed for packing or loading.",
  },
  {
    id: "contract",
    title: "Contract Logistics",
    text: "Scheduled transport for regular dispatches.",
    intro:
      "Plan repeated trips on the same routes with a vehicle size and pickup window that fit your business.",
    suitable: "Recurring deliveries, distribution and supplier pickups",
    defaultTruck: "open",
    tip: "Share typical weights, the number of trips per month and any seasonal changes in volume.",
  },
] as const;

export function serviceIndex(id: string) {
  return Math.max(
    0,
    services.findIndex((service) => service.id === id),
  );
}

export function defaultTruckIndex(service: number) {
  return Math.max(
    0,
    vehicles.findIndex((truck) => truck.id === services[service].defaultTruck),
  );
}
