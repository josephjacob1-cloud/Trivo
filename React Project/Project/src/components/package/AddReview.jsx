
import React, { useEffect, useState } from "react";
import { addPackageReview, updatePackageReview } from "../../api/packageApi";

export default function AddReview({ packageId, onClose, onSuccess, data }) {
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            alert("Please select a rating");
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
            rating: rating,
            review: review
        };

        try {
            setLoading(true);
            console.log(JSON.stringify(reviewData))
            if (data) {
                await updatePackageReview(data.id, reviewData);
            } else {
                await addPackageReview(reviewData);
            }

            alert("Review submitted successfully");
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error("Review submission failed:", error);
            alert("Unable to submit review");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (data) {
            setRating(data.rating || 0);
            setReview(data.review || "");
        } else {
            setRating(0);
            setReview("");
        }
    }, [data]);
    return (
        <div className="review-form">
            <h3>{data ? "Edit" : "Write"} a Review</h3>

            <form onSubmit={handleSubmit}>
                <p>Your Rating</p>

                <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span
                            key={star}
                            onClick={() => setRating(star)}
                            style={{
                                color: star <= rating ? "#f5a623" : "#ccc",
                                cursor: "pointer",
                                fontSize: "30px"
                            }}
                        >
                            ★
                        </span>
                    ))}
                </div>

                <p>Your Comments</p>

                <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share your experience..."
                    rows="4" cols="50"
                    required
                />

                <div className="review-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Review"}
                    </button>

                    <button type="button" onClick={onClose}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
