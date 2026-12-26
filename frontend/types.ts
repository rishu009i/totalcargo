import type { Receipt } from "../shared/types";
export type Channel = "Phone" | "WhatsApp" | "Email";
export type Plan = { weight: string; count: string; vehicle: number; distance: string };
export type Success = (r: Receipt) => void;
