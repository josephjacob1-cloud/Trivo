
import React, { useEffect, useState } from "react";
import {
    addPackageReview,
    updatePackageReview
} from "../../api/packageApi";
import "../../css/style2.css";

export default function AddReview({
    packageId,
    onClose,
    onSuccess,
    data
}) {
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (data) {
            setRating(data.rating || 0);
            setReview(data.review || "");
        } else {
            setRating(0);
            setReview("");
        }
    }, [data]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            alert("Please select a rating");
            return;
        }

        if (!review.trim()) {
            alert("Please enter your review");
            return;
        }

        const userId = localStorage.getItem("userID");

        if (!userId) {
            alert("User information not found. Please login again.");
            return;
        }

        const reviewData = {
            package_id: packageId,
            user_id: userId,
            rating,
            review: review.trim()
        };

        try {
            setLoading(true);

            if (data) {
                await updatePackageReview(data.id, reviewData);
            } else {
                await addPackageReview(reviewData);
            }

            alert(data ? "Review updated successfully" : "Review submitted successfully");

            onSuccess?.();
            onClose?.();

        } catch (error) {
            console.error("Review submission failed:", error);
            alert("Unable to submit review");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="trv-add-review">

            {/* Header */}
            <div className="trv-review-form-header">
                <div>
                    <span className="trv-review-eyebrow">
                        SHARE YOUR EXPERIENCE
                    </span>

                    <h3>
                        {data ? "Edit Your Review" : "Write a Review"}
                    </h3>

                    <p>
                        Your feedback helps other travellers make better choices.
                    </p>
                </div>

                <button
                    type="button"
                    className="trv-review-close"
                    onClick={onClose}
                    aria-label="Close review form"
                    disabled={loading}
                >
                    <i className="bi bi-x-lg"></i>
                </button>
            </div>

            <form onSubmit={handleSubmit}>

                {/* Rating */}
                <div className="trv-review-rating-section">
                    <label>Your Rating</label>

                    <div
                        className="trv-review-star-selector"
                        role="group"
                        aria-label="Select your rating"
                    >
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className={`trv-review-star ${
                                    star <= rating ? "selected" : ""
                                }`}
                                onClick={() => setRating(star)}
                                disabled={loading}
                                aria-label={`${star} stars`}
                                aria-pressed={rating === star}
                            >
                                <i className="bi bi-star-fill"></i>
                            </button>
                        ))}
                    </div>

                    <span className="trv-review-rating-text">
                        {rating === 0
                            ? "Select your rating"
                            : `${rating} out of 5 stars`}
                    </span>
                </div>

                {/* Comment */}
                <div className="trv-review-comment-section">
                    <label htmlFor="trv-review-comment">
                        Your Comments
                    </label>

                    <textarea
                        id="trv-review-comment"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Tell us about your travel experience..."
                        rows={5}
                        maxLength={1000}
                        required
                        disabled={loading}
                    />

                    <div className="trv-review-character-count">
                        {review.length}/1000
                    </div>
                </div>

                {/* Actions */}
                <div className="trv-review-actions">

                    <button
                        type="button"
                        className="trv-review-cancel-btn"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="trv-review-submit-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="trv-review-spinner"></span>
                                <span>Submitting...</span>
                            </>
                        ) : (
                            <>
                                <i className="bi bi-send-fill"></i>
                                <span>
                                    {data ? "Update Review" : "Submit Review"}
                                </span>
                            </>
                        )}
                    </button>

                </div>

            </form>
        </div>
    );
}
