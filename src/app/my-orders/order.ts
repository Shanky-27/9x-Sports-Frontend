
import { supabase } from "@/src/lib/supabase";

const API_URL =process.env.NEXT_PUBLIC_API_URL;

const API =
process.env.NEXT_PUBLIC_API_URL;
async function request(path: string) {
  // Get the current Supabase login session
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  const token = data.session?.access_token;

  if (!token) {
    throw new Error("Please log in first.");
  }

  // Build the API URL
  const url = `${API_URL}/orders${path}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const text = await res.text();

  let result: any;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error(
      "Invalid server response. Please check the API URL."
    );
  }

  if (res.status === 401) {
    throw new Error(
      result.message || "Session expired. Please log in again."
    );
  }

  if (!res.ok || !result.success) {
    throw new Error(
      result.message || result.error || "Failed to fetch orders."
    );
  }

  return result;
}

export async function getMyOrders() {
  const result = await request("/my-orders");
  return result.orders;
}

export async function getOrderDetails(id: string) {
  const result = await request(`/${encodeURIComponent(id)}`);
  return result.order;
}
// Get shipment tracking by AWB
export async function getOrderTracking(awb: string) {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  if (!awb?.trim()) {
    throw new Error("AWB number is required.");
  }

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  const token = data.session?.access_token;

  if (!token) {
    throw new Error("Please log in first.");
  }

  const url =
    `${API_URL}/shipping/tracking/view?awb=${encodeURIComponent(awb)}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const text = await res.text();

  let result: any;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error(
      "Invalid tracking response. Please check the API URL."
    );
  }

  if (res.status === 401) {
    throw new Error(
      result?.message || "Session expired. Please log in again."
    );
  }

  if (!res.ok || !result?.success) {
    const apiError =
      typeof result?.error === "string"
        ? result.error
        : result?.error?.message;

    throw new Error(
      apiError ||
        result?.message ||
        "Failed to fetch shipment tracking."
    );
  }

  return result.result;
}