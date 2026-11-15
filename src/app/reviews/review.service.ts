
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

export async function getReviewInvitation(token: string) {
  const url = `${getApiUrl()}/reviews/invitation/${encodeURIComponent(token)}`;

  const res = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  return parseResponse(res);
}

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

export async function getPublicReviews() {
  const res = await fetch(`${getApiUrl()}/reviews`, {
    method: "GET",
    cache: "no-store",
  });

  const result = await parseResponse(res);
  return result.reviews || [];
}
