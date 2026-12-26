export const services = [
  {
    title:"Full Truck Load", text:"A dedicated truck for your entire shipment.",
    intro:"Move a large order directly from your loading point to its destination. The entire truck is reserved for your goods.",
    suitable:"Bulk stock, factory dispatches and shop replenishment", vehicle:1,
    tip:"Share the total weight, the size of your largest item and whether you need a covered body."
  },
  {
    title:"Part Truck Load", text:"Share truck space for smaller shipments.",
    intro:"Send a few cartons or pallets without reserving the whole truck. Your cargo travels with other shipments on a shared route.",
    suitable:"Boxed goods, samples and smaller wholesale orders", vehicle:0,
    tip:"Tell us how many packages you have, their dimensions and whether they can be stacked."
  },
  {
    title:"Container Transport", text:"Enclosed trucks for weather-sensitive goods.",
    intro:"Choose an enclosed truck when your shipment needs shelter from rain, dust or direct sunlight during the journey.",
    suitable:"Electronics, finished goods and packaged textiles", vehicle:2,
    tip:"Measure the widest package and note whether it needs to stay upright so we can check the door opening."
  },
  {
    title:"Heavy Cargo", text:"Trailers for machinery and oversized loads.",
    intro:"Plan a trailer move for equipment or long materials that will not fit in a standard truck. The route and loading arrangements need review before confirmation.",
    suitable:"Industrial equipment, heavy machinery and steel", vehicle:3,
    tip:"Include the packed dimensions, weight and details of lifting equipment at both ends."
  },
  {
    title:"Local Delivery", text:"Mini trucks for short trips across town.",
    intro:"Arrange a compact truck for deliveries between local suppliers, shops and customers, including streets with limited space.",
    suitable:"Store transfers, furniture and city deliveries", vehicle:0,
    tip:"Provide pickup and drop localities as well as any access or parking restrictions."
  },
  {
    title:"Intercity Transport", text:"Road freight between cities across India.",
    intro:"Plan a shipment between cities around your dispatch date and receiving hours. Request a dedicated or shared truck to suit the load.",
    suitable:"Branch transfers, wholesale orders and regular dispatches", vehicle:1,
    tip:"Include both cities, the preferred date and any time limits at the receiving warehouse."
  },
  {
    title:"Household Shifting", text:"Transport for your home or office move.",
    intro:"Reserve space for packed furniture, appliances and boxes. A closed vehicle helps keep the belongings together and covered on the road.",
    suitable:"Household moves, office furniture and appliances", vehicle:2,
    tip:"List larger pieces, floor numbers and lift access. Mention any separate help needed for packing or loading."
  },
  {
    title:"Contract Logistics", text:"Scheduled transport for regular dispatches.",
    intro:"Plan repeated trips on the same routes with a vehicle size and pickup window that fit your business.",
    suitable:"Recurring deliveries, distribution and supplier pickups", vehicle:1,
    tip:"Share typical weights, the number of trips per month and any seasonal changes in volume."
  },
];

export const articles = [
  {category:"Truck booking", title:"How to choose the right truck for your load", image:1, paragraphs:[
    ["Start with the packed size","Weigh your shipment including crates and pallets. Then measure its longest, widest and tallest pieces. A lightweight item can still need a large truck if it is too tall to pass through the door."],
    ["Match the body to the goods","A mini truck works well for a few small items on narrow streets. An open-body truck can suit materials loaded from above. Ask for a closed container if your cartons need shelter from rain and dust."],
    ["Check both ends of the trip","Confirm gate height, turning space and the loading equipment available at pickup and delivery. Share those details with your quote request so the transport team can check the actual vehicle before dispatch."]
  ]},
  {category:"Packing tips", title:"A packing checklist for your next shipment", image:2, paragraphs:[
    ["Count and group your items","Separate fragile pieces from heavy ones. Mark each carton with a unique number and its destination, then keep a list of what is inside."],
    ["Keep the contents in place","Wrap delicate items separately. Fill gaps so goods cannot slide around inside the box. Tape the centre seam and both edge seams on the top and bottom."],
    ["Make handover easy","Keep labels visible on two sides and record which packages must remain upright. Photograph the packed shipment and compare the final carton count with your list before the truck leaves."]
  ]},
  {category:"Freight planning", title:"What goes into a truck freight quote?", image:3, paragraphs:[
    ["Route and vehicle","Distance is only part of the calculation. A truck that can carry the weight may still be too small for the volume. The pickup location, access and return route can also affect the final price."],
    ["Loading and waiting time","Check who will load and unload the goods and whether the receiver has a fixed delivery slot. Include the expected waiting time and any requirement for a forklift or crane."],
    ["Compare the same costs","Ask whether each quote includes tolls, loading, unloading, applicable taxes and other charges. Compare the total for the same route, truck type and pickup date before you confirm."]
  ]}
];

export const vehicles = [
  {name:"Mini truck",capacity:1, base:450, rate:18},
  {name:"Open body",capacity:7, base:1400, rate:32},
  {name:"Closed container",capacity:15, base:2100, rate:45},
  {name:"Trailer",capacity:30, base:3900, rate:72}
];

export const indiaDate = () => new Date(Date.now()+19800000).toISOString().slice(0,10);
export const currency = (n:number) => "₹" + Math.round(n).toLocaleString('en-IN');
export function rateFor(km:number, index:number, count=1) {
  const truck=vehicles[index];
  return Math.round((truck.base + km*truck.rate)*count/10)*10;
}

// Rounded city positions for an offline demo. Distances can be overridden with a road distance.
const cityData = [
  ["Delhi",28.61,77.21,"New Delhi,NCR"],["Mumbai",19.08,72.88,"Bombay"],["Bengaluru",12.97,77.59,"Bangalore"],["Hyderabad",17.39,78.49],
  ["Chennai",13.08,80.27,"Madras"],["Pune",18.52,73.86],["Kolkata",22.57,88.36,"Calcutta"],["Ahmedabad",23.02,72.57],
  ["Noida",28.54,77.39],["Gurugram",28.46,77.03,"Gurgaon"],["Jaipur",26.91,75.79],["Lucknow",26.85,80.95],
  ["Agra",27.18,78.01],["Ajmer",26.45,74.64],["Aligarh",27.9,78.09],["Alwar",27.56,76.62],["Ambala",30.38,76.78],
  ["Amritsar",31.63,74.87],["Anand",22.56,72.93],["Asansol",23.68,86.98],["Aurangabad",19.88,75.34,"Chhatrapati Sambhajinagar"],
  ["Bareilly",28.37,79.43],["Bathinda",30.21,74.95],["Belagavi",15.85,74.5,"Belgaum"],["Bharuch",21.7,72.99],
  ["Bhiwandi",19.3,73.06],["Bhopal",23.26,77.41],["Bhubaneswar",20.3,85.82],["Bikaner",28.02,73.31],
  ["Bilaspur",22.08,82.14],["Chandigarh",30.73,76.78],["Coimbatore",11.02,76.96],["Cuttack",20.46,85.88],
  ["Dehradun",30.32,78.03],["Dhanbad",23.8,86.43],["Durgapur",23.52,87.31],["Erode",11.34,77.72],
  ["Faridabad",28.41,77.32],["Gandhinagar",23.22,72.64],["Ghaziabad",28.67,77.45],["Goa",15.5,73.83,"Panaji,Panjim"],
  ["Gorakhpur",26.76,83.37],["Greater Noida",28.47,77.51],["Guntur",16.31,80.44],["Guwahati",26.14,91.74],
  ["Gwalior",26.22,78.18],["Haridwar",29.95,78.16],["Hisar",29.15,75.72],["Hosur",12.74,77.83],
  ["Hubballi",15.36,75.12,"Hubli"],["Indore",22.72,75.86],["Jabalpur",23.18,79.99],["Jalandhar",31.33,75.58],
  ["Jammu",32.73,74.86],["Jamnagar",22.47,70.07],["Jamshedpur",22.8,86.2],["Jhansi",25.45,78.57],
  ["Jodhpur",26.24,73.02],["Kanpur",26.45,80.33],["Karnal",29.69,76.99],["Kochi",9.93,76.27,"Cochin"],
  ["Kolhapur",16.7,74.24],["Kota",25.21,75.86],["Kozhikode",11.26,75.78,"Calicut"],["Kushinagar",26.74,83.89],
  ["Ludhiana",30.9,75.86],["Madurai",9.93,78.12],["Mangaluru",12.91,74.86,"Mangalore"],["Mathura",27.49,77.67],
  ["Meerut",28.98,77.71],["Mohali",30.7,76.72],["Moradabad",28.84,78.77],["Muzaffarpur",26.12,85.39],
  ["Mysuru",12.3,76.64,"Mysore"],["Nagpur",21.15,79.09],["Nashik",20,73.79,"Nasik"],["Navi Mumbai",19.03,73.03],
  ["Padrauna",26.9,83.98],["Panipat",29.39,76.96],["Patna",25.59,85.14],["Pimpri-Chinchwad",18.63,73.8],
  ["Prayagraj",25.44,81.85,"Allahabad"],["Puducherry",11.94,79.81,"Pondicherry"],["Raipur",21.25,81.63],["Rajkot",22.3,70.8],
  ["Ranchi",23.34,85.31],["Rohtak",28.89,76.58],["Salem",11.66,78.15],["Shimla",31.1,77.17],
  ["Siliguri",26.73,88.43],["Sonipat",28.99,77.02],["Srinagar",34.08,74.8],["Surat",21.17,72.83],
  ["Thane",19.22,72.98],["Thiruvananthapuram",8.52,76.94,"Trivandrum"],["Tiruchirappalli",10.79,78.7,"Trichy"],
  ["Tiruppur",11.11,77.34],["Udaipur",24.59,73.71],["Ujjain",23.18,75.79],["Vadodara",22.31,73.18,"Baroda"],
  ["Vapi",20.39,72.91],["Varanasi",25.32,82.97,"Banaras,Kashi"],["Vijayawada",16.51,80.63],
  ["Visakhapatnam",17.69,83.22,"Vizag"],["Warangal",17.97,79.59]
] as const;

export const cities = cityData.map(([name,lat,lng,also=""])=>({ name, lat, lng, keys:[name.toLowerCase(),...also.toLowerCase().split(",").filter(Boolean)] }));
export function suggestCities(query:string) {
  const q=query.trim().toLowerCase();
  return cities.filter(c=>c.keys.some(k=>k.startsWith(q))).slice(0,6);
}
export function roadDistance(from:string, to:string) {
  const lookup=(s:string)=>cities.find(c=>c.keys.includes(s.split(',')[0].trim().toLowerCase()));
  const a=lookup(from),b=lookup(to);
  if(!from.trim()||!to.trim())return 0;
  if(from.trim().toLowerCase()===to.trim().toLowerCase() || (a&&a===b))return 15;
  if(!a||!b) return 0;
  const r=Math.PI/180;
  const h = Math.sin((a.lat-b.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((a.lng-b.lng)*r/2)**2;
  return Math.max(5, Math.round(2*6371*Math.asin(Math.sqrt(h))*1.22));
}
export const demoId="TC123456";
export type RequestType = "Quote" | "Enquiry" | "Contact";
export type Receipt = { local?:boolean; reference:string; kind:RequestType; status:string; createdAt:number };
export type Route = {from:string; to:string};

