
import { supabase } from "@/src/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getApiUrl() {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  return API_URL;
}

async function parseResponse(res: Response) {
  const text = await res.text();

  let result: any;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("Invalid server response. Please try again.");
  }

  if (!res.ok || result?.success === false) {
    const message =
      typeof result?.error === "string"
        ? result.error
        : result?.error?.message || result?.message;

    throw new Error(message || "Something went wrong.");
  }

  return result;
}

// Existing purchase-based email invitation
export async function getReviewInvitation(token: string) {
  const url = `${getApiUrl()}/reviews/invitation/${encodeURIComponent(token)}`;

  const res = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  return parseResponse(res);
}

// Existing purchase-based email review submission
export async function submitProductReview(
  token: string,
  review: {
    product_id: string;
    rating: number;
    comment: string;
  }
) {
  const url = `${getApiUrl()}/reviews/invitation/${encodeURIComponent(token)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(review),
  });

  return parseResponse(res);
}

// New login-based general/product review submission
export async function submitGeneralReview(review: {
  product_id?: string | null;
  rating: number;
  comment: string;
}) {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    throw new Error("Unable to verify your login session.");
  }

  if (!session?.access_token) {
    throw new Error("Please login to submit a review.");
  }

  const res = await fetch(`${getApiUrl()}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify(review),
  });

  return parseResponse(res);
}

// Public approved reviews
export async function getPublicReviews() {
  const res = await fetch(`${getApiUrl()}/reviews`, {
    method: "GET",
    cache: "no-store",
  });

  const result = await parseResponse(res);
  return result.reviews || [];
}
