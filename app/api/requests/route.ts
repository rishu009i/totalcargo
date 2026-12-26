import { createRequest, getRequest } from "../../../backend/api/requests";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const POST = createRequest;
export const GET = getRequest;
