"use client"
import { useState } from "react"
import { Star } from "lucide-react"

const Reviews = ({ postReview, productId, reviewsData = [], refetch, setLimit }) => {

  const [form, setForm] = useState({ name: "", rating: 0, text: "" })
  const [loading, setLoading] = useState(false)

  const handleAddReview = async () => {
    if (!form.name || !form.rating || !form.text) return
    try {
      setLoading(true)
      await postReview(productId, form.name, form.rating, form.text)
      setForm({ name: "", rating: 0, text: "" })
      refetch()
    } catch (err) {
      console.error("Error posting review:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="w-full py-12"
      style={{ background: "var(--bg-main)", color: "var(--text-main)" }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-0">
        {/* Only show reviews list + header if data exists */}
        {reviewsData.length > 0 && (
          <>
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold">Customer Reviews</h2>
              <p className="text-[var(--text-muted)] mt-2">
                Read what our customers say and share your experience
              </p>
            </div>

            <div className="grid gap-6 mb-12 md:grid-cols-2 lg:grid-cols-3">
              {reviewsData.map((review) => (
                <div
                  key={review._id}
                  className="p-5 rounded-2xl"
                  style={{
                    background: "var(--bg-tertiary)",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold">{review.name}</span>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < review.rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-600"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {review.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            <div className="flex justify-center mb-12">
              <button
                onClick={() => {
                  setLimit((prev) => prev + 20)
                  refetch()
                }}
                className="px-6 py-2 rounded-lg font-medium transition"
                style={{
                  background: "var(--btn-bg)",
                  color: "var(--btn-text)",
                  border: "1px solid var(--btn-border)",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "var(--btn-hover-bg)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = "var(--btn-bg)")
                }
              >
                Load More Reviews
              </button>
            </div>
          </>
        )}

        {/* Add Review Form */}
        <div
          className="p-6 rounded-2xl"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-light)",
          }}
        >
          <h3 className="text-xl font-bold mb-4">Write a Review</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 rounded-lg focus:outline-none"
              style={{
                background: "var(--input-bg)",
                color: "var(--input-text)",
                border: "1px solid var(--input-border)",
              }}
            />
            <textarea
              placeholder="Write your review..."
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              className="w-full p-3 rounded-lg focus:outline-none"
              rows="4"
              style={{
                background: "var(--input-bg)",
                color: "var(--input-text)",
                border: "1px solid var(--input-border)",
              }}
            />
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                Your Rating:
              </span>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={22}
                    onClick={() => setForm({ ...form, rating: i + 1 })}
                    className={`cursor-pointer ${i < form.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-600"
                      }`}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handleAddReview}
              disabled={loading}
              className="px-6 py-2 rounded-lg font-medium transition disabled:opacity-50"
              style={{
                background: "var(--btn-bg)",
                color: "var(--btn-text)",
                border: "1px solid var(--btn-border)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "var(--btn-hover-bg)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "var(--btn-bg)")
              }
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
