
export default function PackageViewReviews({
    reviews = [],
    rating = 0,
    totalReviews = 0,
    edit = null,
    deleteReview
}) {
    const averageRating = Number(rating) || 0;

    const formatDate = (date) => {
        if (!date) return "";
        const parsedDate = new Date(date);

        return Number.isNaN(parsedDate.getTime())
            ? ""
            : parsedDate.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
    };

    return (
        <section className="trv-reviews-section" id="reviews">

            <div className="trv-reviews-heading">
                <span className="trv-section-eyebrow">TRAVELLER EXPERIENCES</span>
                <h3>{edit ? "Your Reviews" : "Customer Reviews"}</h3>
                <p>See what travellers say about this experience.</p>
            </div>

            {reviews.length > 0 ? (
                <>
                    {/* Rating summary */}
                    <div className="trv-rating-summary">
                        <div className="trv-average-rating">
                            <strong>{averageRating.toFixed(1)}</strong>
                            <div className="trv-rating-stars">
                                {"★".repeat(Math.max(0, Math.min(5, Math.round(averageRating))))}
                                {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(averageRating))))}
                            </div>
                            <span>Overall Rating</span>
                        </div>

                        <div className="trv-rating-divider"></div>

                        <div className="trv-rating-total">
                            <strong>{totalReviews ?? reviews.length}</strong>
                            <span>Traveller Reviews</span>
                        </div>
                    </div>

                    {/* Individual reviews */}
                    <div className="trv-reviews-grid">
                        {reviews.map((item, index) => {
                            const itemRating = Math.max(
                                0,
                                Math.min(5, Number(item.rating) || 0)
                            );

                            const initials = (item.user || "Traveller")
                                .trim()
                                .split(/\s+/)
                                .slice(0, 2)
                                .map((word) => word[0])
                                .join("")
                                .toUpperCase();

                            return (
                                <article
                                    className="trv-review-item"
                                    key={item.id ?? index}
                                >
                                    <div className="trv-review-top">
                                        <div className="trv-review-user">
                                            <div className="trv-review-avatar">
                                                {initials}
                                            </div>

                                            <div>
                                                <h5>{item.user || "Traveller"}</h5>
                                                <span>{formatDate(item.created_at)}</span>
                                            </div>
                                        </div>

                                        <div className="trv-review-stars">
                                            {"★".repeat(itemRating)}
                                            {"☆".repeat(5 - itemRating)}
                                        </div>
                                    </div>

                                    <p className="trv-review-text">
                                        {item.review || "No written comment"}
                                    </p>

                                    {edit && (
                                        <div className="trv-review-actions">
                                            <button
                                                type="button"
                                                className="trv-review-edit"
                                                title="Edit review"
                                                onClick={() => edit(item)}
                                            >
                                                <i className="bi bi-pencil-square"></i>
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="trv-review-delete"
                                                title="Delete review"
                                                onClick={() => deleteReview?.(item.id)}
                                            >
                                                <i className="bi bi-trash3"></i>
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </>
            ) : (
                <div className="trv-no-reviews">
                    <div className="trv-no-reviews-icon">
                        <i className="bi bi-chat-square-text"></i>
                    </div>
                    <h5>No reviews yet</h5>
                    <p>Be the first to share your experience!</p>
                </div>
            )}
        </section>
    );
}
