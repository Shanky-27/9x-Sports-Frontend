
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getPublicReviews,
  submitGeneralReview,
} from "./review.service";
import { supabase } from "@/src/lib/supabase";

interface Review {
  id: string;
  product_id?: string | null;
  product_name?: string | null;
  product_image?: string | null;
  customer_name?: string;
  rating: number;
  comment: string;
  created_at: string;
  is_demo?: boolean;
}

interface ProductOption {
  id: number;
  name: string;
}

const demoReviews: Review[] = [
  {
    id: "demo-1",
    product_id: "nx-hypernova",
    product_name: "NX Hypernova",
    customer_name: "Rohan Sharma",
    rating: 5,
    comment:
      "Absolutely love these football boots! The grip is excellent, the fit is comfortable and the overall performance is amazing. Perfect for turf matches.",
    created_at: "2026-11-12T10:30:00Z",
    is_demo: true,
  },
  {
    id: "demo-2",
    product_id: "nx-performance",
    product_name: "NX Performance Series",
    customer_name: "Aman Verma",
    rating: 5,
    comment:
      "Great quality and really comfortable. The material feels premium and the product looks even better in person. Definitely worth buying!",
    created_at: "2026-11-10T12:00:00Z",
    is_demo: true,
  },
  {
    id: "demo-3",
    product_id: "nx-hypernova",
    product_name: "NX Hypernova",
    customer_name: "Aditya Patel",
    rating: 4,
    comment:
      "Very good boots with excellent grip and a stylish design. Took a little time to get used to the fit, but overall a great purchase.",
    created_at: "2026-11-08T09:15:00Z",
    is_demo: true,
  },
  {
    id: "demo-4",
    product_id: "nx-training",
    product_name: "NX Training Collection",
    customer_name: "Karan Mehta",
    rating: 5,
    comment:
      "Really impressed with the quality. Comfortable during training sessions and the finish is excellent. Looking forward to trying more NX products.",
    created_at: "2026-11-06T14:20:00Z",
    is_demo: true,
  },
  {
    id: "demo-5",
    product_id: "nx-hypernova",
    product_name: "NX Hypernova",
    customer_name: "Rahul Singh",
    rating: 4,
    comment:
      "Good product, attractive colour combination and solid performance. The overall experience was smooth.",
    created_at: "2026-11-04T11:00:00Z",
    is_demo: true,
  },
  {
    id: "demo-6",
    product_id: "nx-performance",
    product_name: "NX Performance Series",
    customer_name: "Vishal Desai",
    rating: 3,
    comment:
      "Nice design and decent quality. Comfortable for regular use, although I would love to see more colour options.",
    created_at: "2026-11-02T08:30:00Z",
    is_demo: true,
  },
  {
    id: "demo-7",
    product_id: "nx-hypernova",
    product_name: "NX Hypernova",
    customer_name: "Siddharth Rao",
    rating: 5,
    comment:
      "The boots feel lightweight and responsive. I used them for a full match and they performed brilliantly. Great value!",
    created_at: "2026-10-30T11:30:00Z",
    is_demo: true,
  },
  {
    id: "demo-8",
    product_id: "nx-training",
    product_name: "NX Training Collection",
    customer_name: "Harsh Malhotra",
    rating: 4,
    comment:
      "Good overall quality and a comfortable fit. The design is clean and the delivery experience was smooth.",
    created_at: "2026-10-28T13:00:00Z",
    is_demo: true,
  },
  {
    id: "demo-9",
    product_id: "nx-performance",
    product_name: "NX Performance Series",
    customer_name: "Dev Shah",
    rating: 5,
    comment:
      "Really happy with this purchase. The finish is premium and the comfort is better than I expected.",
    created_at: "2026-10-25T09:45:00Z",
    is_demo: true,
  },
  {
    id: "demo-10",
    product_id: "nx-hypernova",
    product_name: "NX Hypernova",
    customer_name: "Yash Kapoor",
    rating: 4,
    comment:
      "Excellent look and great grip. A little tight initially, but the fit became comfortable after a few sessions.",
    created_at: "2026-10-22T15:20:00Z",
    is_demo: true,
  },
  {
    id: "demo-11",
    product_id: "nx-training",
    product_name: "NX Training Collection",
    customer_name: "Nikhil Joshi",
    rating: 3,
    comment:
      "Decent product for regular training. I like the design and would love to see more colour options.",
    created_at: "2026-10-19T10:00:00Z",
    is_demo: true,
  },
  {
    id: "demo-12",
    product_id: "nx-performance",
    product_name: "NX Performance Series",
    customer_name: "Arjun Nair",
    rating: 5,
    comment:
      "Fantastic experience from ordering to using the product. Great quality and definitely something I would recommend.",
    created_at: "2026-10-16T12:30:00Z",
    is_demo: true,
  },
];

const REVIEWS_PER_PAGE = 5;

function Stars({
  rating,
  large = false,
}: {
  rating: number;
  large?: boolean;
}) {
  return (
    <div
      className={`nx-stars ${large ? "large" : ""}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? "filled" : ""}>
          ★
        </span>
      ))}
    </div>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ReviewsPage() {
  const router = useRouter();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sort, setSort] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);

  // Review form
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // Load public reviews
  useEffect(() => {
    let active = true;

    getPublicReviews()
      .then((data) => {
        if (!active) return;

        const realReviews = Array.isArray(data) ? data : [];

        if (realReviews.length > 0) {
          setReviews(realReviews);
        } else if (
          process.env.NEXT_PUBLIC_SHOW_DEMO_REVIEWS === "true"
        ) {
          setReviews(demoReviews);
        } else {
          setReviews([]);
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Unable to load reviews.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Load active products for optional product selection
  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id, name")
        .eq("status", "active")
        .order("name", { ascending: true });

      if (error) {
        console.error("Unable to load review products:", error);
        return;
      }

      if (active) {
        setProducts(data || []);
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  // Submit review
  const handleReviewSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setReviewError("");
    setReviewSuccess("");

    if (!selectedRating) {
      setReviewError("Please select a star rating.");
      return;
    }

    if (reviewComment.trim().length < 5) {
      setReviewError("Please write at least 5 characters.");
      return;
    }

    if (reviewComment.trim().length > 1000) {
      setReviewError("Your review cannot exceed 1000 characters.");
      return;
    }

    setReviewSubmitting(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error("Unable to verify your login session.");
      }

      if (!session?.user) {
        router.push("/auth/login");
        return;
      }

      const result = await submitGeneralReview({
        product_id: selectedProduct || null,
        rating: selectedRating,
        comment: reviewComment.trim(),
      });

      setReviewSuccess(
        result.message ||
          "Thank you! Your review has been submitted for approval."
      );

      setSelectedProduct("");
      setSelectedRating(0);
      setReviewComment("");
    } catch (err: any) {
      setReviewError(
        err.message || "Unable to submit your review. Please try again."
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  const average = reviews.length
    ? reviews.reduce(
        (sum, review) => sum + Number(review.rating),
        0
      ) / reviews.length
    : 0;

  const distribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter(
      (review) => Number(review.rating) === rating
    ).length;

    return {
      rating,
      count,
      percentage: reviews.length
        ? (count / reviews.length) * 100
        : 0,
    };
  });

  const sortedReviews = useMemo(() => {
    const copy = [...reviews];

    if (sort === "highest") {
      return copy.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "lowest") {
      return copy.sort((a, b) => a.rating - b.rating);
    }

    return copy.sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    );
  }, [reviews, sort]);

  const totalPages = Math.ceil(
    sortedReviews.length / REVIEWS_PER_PAGE
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex =
    (safeCurrentPage - 1) * REVIEWS_PER_PAGE;

  const paginatedReviews = sortedReviews.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE
  );

  const goToPage = (page: number) => {
    const nextPage = Math.max(
      1,
      Math.min(page, totalPages)
    );

    setCurrentPage(nextPage);

    document
      .querySelector(".nx-review-list-panel")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <main className="nx-reviews-page">
      <div className="nx-reviews-shell">
        <header className="nx-reviews-heading">
          <h1>
            CUSTOMER <span>REVIEWS.</span>
          </h1>
          <p>
            Real experiences. Honest feedback. Made for people who love the game.
          </p>
        </header>

        <div className="nx-reviews-layout">
          <section className="nx-reviews-main">
            {/* RATING OVERVIEW */}
            <div className="nx-rating-overview">
              <div className="nx-rating-overview-title">
                <span className="nx-outline-icon">☆</span>
                <div>
                  <h2>Customer Reviews</h2>
                  <span className="nx-mini-line" />
                </div>
              </div>

              <div className="nx-rating-content">
                <div className="nx-average-block">
                  <div className="nx-average-number">
                    {loading ? "—" : average.toFixed(1)}
                    <small>/ 5</small>
                  </div>

                  <Stars
                    rating={Math.round(average)}
                    large
                  />

                  <p>
                    Based on {reviews.length}{" "}
                    {reviews.length === 1 ? "review" : "reviews"}
                  </p>
                </div>

                <div className="nx-rating-bars">
                  {distribution.map((item) => (
                    <div
                      className="nx-rating-bar-row"
                      key={item.rating}
                    >
                      <span>{item.rating} ★</span>

                      <div className="nx-rating-track">
                        <div
                          style={{
                            width: `${item.percentage}%`,
                          }}
                        />
                      </div>

                      <span>
                        {Math.round(item.percentage)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEW LIST */}
            <div className="nx-review-list-panel">
              <div className="nx-review-list-toolbar">
                <div>
                  <span className="nx-review-eyebrow">
                    COMMUNITY FEEDBACK
                  </span>
                  <h2>What customers say</h2>

                  {!loading && !error && (
                    <p className="nx-review-results-count">
                      Showing {reviews.length ? startIndex + 1 : 0}
                      {"–"}
                      {Math.min(
                        startIndex + REVIEWS_PER_PAGE,
                        sortedReviews.length
                      )}
                      {" "}of {sortedReviews.length} reviews
                    </p>
                  )}
                </div>

                <select
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Sort reviews"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                </select>
              </div>

              {loading ? (
                <div className="nx-review-state">
                  <div className="nx-review-spinner" />
                  <p>Loading customer reviews...</p>
                </div>
              ) : error ? (
                <div className="nx-review-state">
                  <h3>Couldn't load reviews</h3>
                  <p>{error}</p>
                </div>
              ) : sortedReviews.length === 0 ? (
                <div className="nx-review-state">
                  <span className="nx-empty-star">☆</span>
                  <h3>Be the first to share.</h3>
                  <p>
                    Customer experiences will appear here once their
                    reviews have been approved.
                  </p>
                </div>
              ) : (
                <>
                  <div className="nx-review-cards">
                    {paginatedReviews.map((review) => {
                      const customer =
                        review.customer_name || "NX Customer";

                      return (
                        <article
                          className="nx-review-card"
                          key={review.id}
                        >
                          {review.product_image && (
                            <div className="nx-review-product-image">
                              <img
                                src={review.product_image}
                                alt={
                                  review.product_name ||
                                  "Reviewed product"
                                }
                                loading="lazy"
                              />
                            </div>
                          )}

                          <div className="nx-review-card-content">
                            <div className="nx-review-card-top">
                              <div className="nx-review-customer">
                                <span className="nx-review-avatar">
                                  {customer.charAt(0).toUpperCase()}
                                </span>

                                <strong>{customer}</strong>

                                {review.is_demo ? (
                                  <span className="nx-demo-label">
                                    DEMO REVIEW
                                  </span>
                                ) : (
                                  <span className="nx-verified-label">
                                    CUSTOMER REVIEW
                                  </span>
                                )}
                              </div>

                              <time>
                                {formatDate(review.created_at)}
                              </time>
                            </div>

                            <Stars
                              rating={Number(review.rating)}
                            />

                            {review.product_name && (
                              <span className="nx-reviewed-product">
                                {review.product_name}
                              </span>
                            )}

                            <p className="nx-review-comment">
                              {review.comment}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* PAGINATION */}
                  {totalPages > 1 && (
                    <nav
                      className="nx-pagination"
                      aria-label="Reviews pagination"
                    >
                      <button
                        type="button"
                        className="nx-page-arrow"
                        disabled={safeCurrentPage === 1}
                        onClick={() =>
                          goToPage(safeCurrentPage - 1)
                        }
                        aria-label="Previous page"
                      >
                        ←
                      </button>

                      {pageNumbers.map((page) => (
                        <button
                          type="button"
                          key={page}
                          className={`nx-page-number ${
                            safeCurrentPage === page
                              ? "active"
                              : ""
                          }`}
                          onClick={() => goToPage(page)}
                          aria-current={
                            safeCurrentPage === page
                              ? "page"
                              : undefined
                          }
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        type="button"
                        className="nx-page-arrow"
                        disabled={safeCurrentPage === totalPages}
                        onClick={() =>
                          goToPage(safeCurrentPage + 1)
                        }
                        aria-label="Next page"
                      >
                        →
                      </button>
                    </nav>
                  )}
                </>
              )}
            </div>
          </section>

          {/* WRITE REVIEW FORM */}
          <aside className="nx-write-review-panel">
            <div className="nx-write-icon">✎</div>

            <span className="nx-review-eyebrow">
              YOUR VOICE MATTERS
            </span>

            <h2>
              Write a <span>Review.</span>
            </h2>

            <p>
              Share your experience with NX Sports and help other
              players make the right choice.
            </p>

            <form
              className="nx-customer-review-form"
              onSubmit={handleReviewSubmit}
            >
              <label htmlFor="review-product">
                SELECT PRODUCT <span>(OPTIONAL)</span>
              </label>

              <select
                id="review-product"
                value={selectedProduct}
                onChange={(event) =>
                  setSelectedProduct(event.target.value)
                }
              >
                <option value="">General NX Sports Review</option>

                {products.map((product) => (
                  <option
                    key={product.id}
                    value={String(product.id)}
                  >
                    {product.name}
                  </option>
                ))}
              </select>

              <label>YOUR RATING</label>

              <div
                className="nx-review-form-stars"
                role="group"
                aria-label="Select your rating"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={
                      star <= selectedRating ? "active" : ""
                    }
                    onClick={() => setSelectedRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                    aria-pressed={selectedRating === star}
                  >
                    ★
                  </button>
                ))}
              </div>

              <label htmlFor="review-comment">
                YOUR EXPERIENCE
              </label>

              <textarea
                id="review-comment"
                value={reviewComment}
                onChange={(event) =>
                  setReviewComment(event.target.value)
                }
                placeholder="Tell us about your experience with NX Sports..."
                maxLength={1000}
                rows={5}
              />

              <div className="nx-review-character-count">
                {reviewComment.length}/1000
              </div>

              {reviewError && (
                <p
                  className="nx-review-form-error"
                  role="alert"
                >
                  {reviewError}
                </p>
              )}

              {reviewSuccess && (
                <p
                  className="nx-review-form-success"
                  role="status"
                >
                  ✓ {reviewSuccess}
                </p>
              )}

              <button
                type="submit"
                className="nx-review-form-submit"
                disabled={reviewSubmitting}
              >
                {reviewSubmitting
                  ? "SUBMITTING..."
                  : "SUBMIT YOUR REVIEW →"}
              </button>

              <p className="nx-review-form-note">
                Login required. Your review will appear publicly
                after admin approval.
              </p>
            </form>

            <div className="nx-invitation-note">
              <span>✦</span>
              <p>
                Purchased from NX Sports? Your secure review link
                is also sent after your order is delivered.
              </p>
            </div>

            <div className="nx-write-no-upload">
              <span>★</span>
              Star ratings and written feedback only
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
