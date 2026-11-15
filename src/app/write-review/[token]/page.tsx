
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  getReviewInvitation,
  submitProductReview,
} from "@/src/app/reviews/review.service";

interface ReviewProduct {
  id: string;
  name: string;
  image?: string;
  size?: string;
  quantity?: number;
  already_reviewed?: boolean;
}

const ratingLabels: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent!",
};

export default function WriteReviewPage() {
  const params = useParams();
  const token = params.token as string;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [order, setOrder] = useState<any>(null);
  const [products, setProducts] = useState<ReviewProduct[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, string>>({});

  useEffect(() => {
    async function loadInvitation() {
      try {
        const result = await getReviewInvitation(token);
        if (!result.success) {
          throw new Error(result.error || "Invalid review link.");
        }

        setOrder(result.order);
        setProducts(result.products || []);
      } catch (err: any) {
        setError(err.message || "Unable to load your review invitation.");
      } finally {
        setLoading(false);
      }
    }

    if (token) loadInvitation();
  }, [token]);

  const handleSubmit = async (product: ReviewProduct) => {
    const rating = ratings[product.id] || 0;
    const comment = (comments[product.id] || "").trim();

    if (!rating) {
      setError("Please select a star rating before submitting.");
      return;
    }

    if (comment.length < 5) {
      setError("Please write at least 5 characters about your experience.");
      return;
    }

    try {
      setError("");
      setSuccess("");
      setSubmitting(product.id);

      await submitProductReview(token, {
        product_id: product.id,
        rating,
        comment,
      });

      setProducts((current) =>
        current.map((item) =>
          item.id === product.id
            ? { ...item, already_reviewed: true }
            : item
        )
      );

      setSuccess(`Thanks for sharing your experience with ${product.name}!`);
    } catch (err: any) {
      setError(err.message || "Unable to submit your review.");
    } finally {
      setSubmitting(null);
    }
  };

  if (loading) {
    return (
      <main className="write-review-page">
        <div className="review-loading-card">
          <div className="review-spinner" />
          <p>Preparing your review experience...</p>
        </div>
      </main>
    );
  }

  if (error && !order) {
    return (
      <main className="write-review-page">
        <div className="review-expired-card">
          <div className="review-expired-icon">!</div>
          <span className="review-kicker">NX SPORTS</span>
          <h1>LINK UNAVAILABLE</h1>
          <p>{error}</p>
          <a href="/" className="review-back-link">Back to NX Sports</a>
        </div>
      </main>
    );
  }

  return (
    <main className="write-review-page">
      <div className="write-review-container">
        <header className="write-review-hero">
          <span className="review-kicker">
            <span className="review-kicker-dot" />
            NX SPORTS COMMUNITY
          </span>

          <h1>
            YOUR EXPERIENCE.
            <span>YOUR VOICE.</span>
          </h1>

          <p>
            Hey {order?.customer_name || "there"}, your opinion helps us
            get better. Tell us how your latest gear performed.
          </p>

          {order?.order_reference && (
            <div className="review-order-pill">
              ORDER <strong>#{order.order_reference}</strong>
            </div>
          )}
        </header>

        {error && (
          <div className="review-feedback-alert error" role="alert">
            <span>!</span> {error}
          </div>
        )}

        {success && (
          <div className="review-feedback-alert success" role="status">
            <span>✓</span> {success}
          </div>
        )}

        {products.length === 0 ? (
          <div className="review-empty-card">
            <h2>NO PRODUCTS FOUND</h2>
            <p>We couldn't find any products in this review invitation.</p>
          </div>
        ) : (
          <div className="write-review-products">
            {products.map((product, index) => {
              const rating = ratings[product.id] || 0;
              const comment = comments[product.id] || "";

              return (
                <article className="write-review-card" key={product.id}>
                  <div className="write-review-card-top">
                    <span className="review-product-index">
                      PRODUCT {String(index + 1).padStart(2, "0")}
                    </span>
                    {product.already_reviewed && (
                      <span className="review-completed-tag">
                        <span>✓</span> REVIEW SUBMITTED
                      </span>
                    )}
                  </div>

                  <div className="write-review-product">
                    <div className="write-review-image-wrap">
                      {product.image ? (
                        <img src={product.image} alt={product.name} />
                      ) : (
                        <div className="write-review-image-placeholder">
                          NX
                        </div>
                      )}
                    </div>

                    <div className="write-review-product-details">
                      <span className="review-product-label">NX SPORTS GEAR</span>
                      <h2>{product.name}</h2>
                      <div className="review-product-meta">
                        {product.size && <span>SIZE: {product.size}</span>}
                        {product.quantity && <span>QTY: {product.quantity}</span>}
                      </div>
                    </div>
                  </div>

                  {product.already_reviewed ? (
                    <div className="review-already-done">
                      <span className="review-done-icon">✓</span>
                      <div>
                        <strong>You're all set!</strong>
                        <p>Your review has been received and is awaiting approval.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="write-review-form">
                      <div className="review-form-divider" />

                      <div className="review-rating-heading">
                        <div>
                          <span className="review-step-label">01 / RATE IT</span>
                          <h3>How did we do?</h3>
                        </div>
                        {rating > 0 && (
                          <span className="review-rating-selected">
                            {ratingLabels[rating]}
                          </span>
                        )}
                      </div>

                      <div className="modern-rating-stars" role="group" aria-label="Product rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            className={`modern-star ${star <= rating ? "selected" : ""}`}
                            onClick={() =>
                              setRatings((current) => ({
                                ...current,
                                [product.id]: star,
                              }))
                            }
                            aria-label={`Rate ${star} out of 5`}
                            aria-pressed={rating === star}
                          >
                            ★
                          </button>
                        ))}
                      </div>

                      <div className="review-rating-scale">
                        <span>NOT GREAT</span>
                        <span>LOVE IT</span>
                      </div>

                      <div className="review-comment-heading">
                        <span className="review-step-label">02 / YOUR FEEDBACK</span>
                        <h3>Tell us more.</h3>
                        <p>What did you like? How was the fit, feel and performance?</p>
                      </div>

                      <div className="modern-review-textarea-wrap">
                        <textarea
                          value={comment}
                          maxLength={1000}
                          placeholder="Share your experience with this product..."
                          onChange={(event) =>
                            setComments((current) => ({
                              ...current,
                              [product.id]: event.target.value,
                            }))
                          }
                        />
                        <span className="modern-character-count">
                          {comment.length} / 1000
                        </span>
                      </div>

                      <button
                        type="button"
                        className="modern-review-submit"
                        disabled={submitting !== null}
                        onClick={() => handleSubmit(product)}
                      >
                        <span>
                          {submitting === product.id
                            ? "SUBMITTING YOUR REVIEW..."
                            : "SUBMIT MY REVIEW"}
                        </span>
                        {submitting === product.id ? (
                          <span className="review-button-spinner" />
                        ) : (
                          <span className="review-submit-arrow">↗</span>
                        )}
                      </button>

                      <p className="review-privacy-note">
                        Your feedback will be reviewed before appearing publicly.
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <footer className="write-review-footer">
          <span>BUILT FOR THE GAME.</span>
          <span>NX SPORTS © {new Date().getFullYear()}</span>
        </footer>
      </div>
    </main>
  );
}
