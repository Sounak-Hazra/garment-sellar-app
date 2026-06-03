"use client";
import { useState } from "react";
import { Star, ChevronDown, Send } from "lucide-react";

/* ─── Star rating sub-component ─── */
const StarRow = ({ rating, interactive = false, onRate }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={interactive ? 22 : 14}
        onClick={() => interactive && onRate?.(i + 1)}
        className={`transition-colors duration-100 ${
          interactive ? "cursor-pointer" : ""
        } ${
          i < rating
            ? "text-yellow-400 fill-yellow-400"
            : "text-[var(--border-mid)] fill-transparent"
        }`}
      />
    ))}
  </div>
);

/* ─── Single review card ─── */
const ReviewCard = ({ review }) => {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <article className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-light)] flex flex-col gap-3 hover:border-[var(--border-mid)] transition-colors duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] flex items-center justify-center text-xs font-bold shrink-0 select-none">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-main)] leading-tight">
              {review.name}
            </p>
            {review.createdAt && (
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                {new Date(review.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            )}
          </div>
        </div>
        <StarRow rating={review.rating} />
      </div>
      {/* Body */}
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {review.text}
      </p>
    </article>
  );
};

/* ─── Main Reviews component ─── */
const Reviews = ({ postReview, productId, reviewsData = [], refetch, setLimit }) => {
  const [form, setForm] = useState({ name: "", rating: 0, text: "" });
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleAddReview = async () => {
    if (!form.name.trim() || !form.rating || !form.text.trim()) {
      setFormError("Please fill in all fields and select a rating.");
      return;
    }
    setFormError("");
    try {
      setLoading(true);
      await postReview(productId, form.name.trim(), form.rating, form.text.trim());
      setForm({ name: "", rating: 0, text: "" });
      refetch();
    } catch (err) {
      console.error("Error posting review:", err);
      setFormError("Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* ── Existing reviews ── */}
      {reviewsData?.length > 0 && (
        <div className="mb-14">
          {/* Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[var(--text-main)]">
                Customer Reviews
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {reviewsData.length} verified purchase{reviewsData.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviewsData.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>

          {/* Load More */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => { setLimit((prev) => prev + 20); refetch(); }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border-2 border-[var(--border-mid)] text-[var(--text-secondary)] hover:border-[var(--text-main)] hover:text-[var(--text-main)] transition-all duration-200"
            >
              <ChevronDown size={15} />
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {/* ── Write a review ── */}
      <div className="max-w-xl">
        <h3 className="text-lg font-bold uppercase tracking-wider text-[var(--text-main)] mb-6">
          Write a Review
        </h3>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. Priya S."
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-secondary)] text-[var(--text-main)] border border-[var(--border-light)] focus:outline-none focus:border-[var(--text-main)] transition-colors duration-200 placeholder:text-[var(--text-muted)]"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Rating
            </label>
            <div className="flex items-center gap-3">
              <StarRow
                rating={form.rating}
                interactive
                onRate={(r) => setForm({ ...form, rating: r })}
              />
              {form.rating > 0 && (
                <span className="text-xs text-[var(--text-muted)]">
                  {["", "Poor", "Fair", "Good", "Great", "Excellent"][form.rating]}
                </span>
              )}
            </div>
          </div>

          {/* Review text */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Your Review
            </label>
            <textarea
              placeholder="Tell others what you think about this product..."
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-secondary)] text-[var(--text-main)] border border-[var(--border-light)] focus:outline-none focus:border-[var(--text-main)] transition-colors duration-200 placeholder:text-[var(--text-muted)] resize-none"
            />
          </div>

          {/* Error */}
          {formError && (
            <p className="text-xs text-red-500">{formError}</p>
          )}

          {/* Submit */}
          <button
            onClick={handleAddReview}
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wide bg-[var(--text-main)] text-[var(--bg-main)] hover:opacity-90 transition-opacity duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send size={14} />
            {loading ? "Submitting…" : "Submit Review"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;