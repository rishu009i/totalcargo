import { useState } from "react";
import { website } from "../content/site";
import { createRequest } from "../api/client";
import type { Success } from "../types";
export function useRequest(done: Success) {
  const [busy, wait] = useState(false);
  const [error, fail] = useState("");
  async function save(form: HTMLFormElement, values: object) {
    if (busy) return;
    wait(true);
    fail("");
    try {
      const result = await createRequest({ ...Object.fromEntries(new FormData(form)), ...values });
      if (result.ok) done(result.receipt);
      else fail(result.error);
    } catch {
      fail(`We could not reach ${website}. Check your connection and try again.`);
    } finally {
      wait(false);
    }
  }
  return { busy, error, save };
}
