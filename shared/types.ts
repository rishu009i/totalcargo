export type RequestType = "Quote" | "Enquiry" | "Contact";
export type Receipt = {
  local?: boolean;
  reference: string;
  kind: RequestType;
  status: string;
  createdAt: number;
};
export type Route = { from: string; to: string };
