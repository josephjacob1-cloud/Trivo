
import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
    getAllPackageReview,
    activatePackageReview,
    deactivatePackageReview
} from "../../api/packageApi";

import "../../css/style2.css";

export default function PackageReviewList() {

    const [reviews, setReviews] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [updatingIds, setUpdatingIds] = useState([]);

    const loadAllReviews = useCallback(async () => {
        try {
            setLoading(true);
            setErrorMessage("");

            const response = await getAllPackageReview();
            setReviews(Array.isArray(response) ? response : []);

        } catch (error) {
            console.error("Error fetching reviews:", error);
            setErrorMessage("Unable to load package reviews.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAllReviews();
    }, [loadAllReviews]);

    const handleStatusChange = async (review) => {
        if (updatingIds.includes(review.id)) return;

        const newStatus = !review.active;

        try {
            setUpdatingIds(prev => [...prev, review.id]);

            if (newStatus) {
                await activatePackageReview(review.id);
            } else {
                await deactivatePackageReview(review.id);
            }

            setReviews(prev =>
                prev.map(item =>
                    item.id === review.id
                        ? { ...item, active: newStatus }
                        : item
                )
            );

        } catch (error) {
            console.error("Error updating review status:", error);
            setErrorMessage("Unable to update review status.");
        } finally {
            setUpdatingIds(prev =>
                prev.filter(id => id !== review.id)
            );
        }
    };

    const filteredReviews = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();

        if (!keyword) return reviews;

        return reviews.filter(review =>
            [
                review.package_name,
                review.user_name,
                review.user_email,
                review.review
            ]
                .filter(Boolean)
                .some(value =>
                    String(value).toLowerCase().includes(keyword)
                )
        );
    }, [reviews, searchTerm]);

    const activeCount = reviews.filter(review => review.active).length;
    const inactiveCount = reviews.length - activeCount;

    const formatDate = (date) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "—";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const renderRating = (rating) => {
        const value = Math.min(5, Math.max(0, Number(rating) || 0));

        return (
            <div className="trv-review-rating">
                <div className="trv-review-stars">
                    {Array.from({ length: 5 }, (_, index) => (
                        <i
                            key={index}
                            className={
                                index < value
                                    ? "bi bi-star-fill"
                                    : "bi bi-star"
                            }
                        ></i>
                    ))}
                </div>

                <span>{value}/5</span>
            </div>
        );
    };

    return (
        <div className="trv-review-management">

            {/* Header */}
            <div className="trv-review-management-header">
                <div>
                    <span className="trv-review-eyebrow">
                        CUSTOMER FEEDBACK
                    </span>

                    <h2>Package Reviews</h2>

                    <p>
                        Review customer feedback and manage review visibility.
                    </p>
                </div>
            </div>

            {/* Summary */}
            <div className="trv-review-summary">

                <div className="trv-review-summary-item">
                    <span>Total Reviews</span>
                    <strong>{reviews.length}</strong>
                </div>

                <div className="trv-review-summary-item">
                    <span>Active Reviews</span>
                    <strong className="trv-review-active-count">
                        {activeCount}
                    </strong>
                </div>

                <div className="trv-review-summary-item">
                    <span>Inactive Reviews</span>
                    <strong className="trv-review-inactive-count">
                        {inactiveCount}
                    </strong>
                </div>

            </div>

            {/* Search */}
            <div className="trv-review-toolbar">

                <div className="trv-review-search">
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search package, customer or review..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />

                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear search"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    )}
                </div>

                <span className="trv-review-result-count">
                    {filteredReviews.length} review(s)
                </span>

            </div>

            {/* Error */}
            {errorMessage && (
                <div className="trv-review-error">
                    <i className="bi bi-exclamation-circle"></i>
                    {errorMessage}

                    <button type="button" onClick={loadAllReviews}>
                        Retry
                    </button>
                </div>
            )}

            {/* Review Table */}
            <div className="trv-review-table-container">

                {loading ? (
                    <div className="trv-review-loading">
                        <span className="trv-review-spinner"></span>
                        Loading reviews...
                    </div>
                ) : filteredReviews.length > 0 ? (

                    <div className="trv-review-table-scroll">
                        <table className="trv-review-table">

                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Package</th>
                                    <th>Customer</th>
                                    <th>Rating</th>
                                    <th>Review</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredReviews.map((review, index) => (

                                    <tr key={review.id}>

                                        <td className="trv-review-row-number">
                                            {index + 1}
                                        </td>

                                        <td>
                                            <div className="trv-review-package">
                                                {review.package_name || "—"}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="trv-review-customer">
                                                <span className="trv-review-avatar">
                                                    {(review.user_name || "?")
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </span>

                                                <div>
                                                    <strong>
                                                        {review.user_name || "Unknown"}
                                                    </strong>

                                                    <span>
                                                        {review.user_email || "—"}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            {renderRating(review.rating)}
                                        </td>

                                        <td>
                                            <div
                                                className="trv-review-comment"
                                                title={review.review || ""}
                                            >
                                                {review.review || "No comment"}
                                            </div>
                                        </td>

                                        <td className="trv-review-date">
                                            {formatDate(review.created_at)}
                                        </td>

                                        <td>
                                            <div className="trv-review-status-cell">

                                                <label className="trv-review-status-toggle">
                                                    <input
                                                        type="checkbox"
                                                        checked={!!review.active}
                                                        disabled={updatingIds.includes(review.id)}
                                                        onChange={() =>
                                                            handleStatusChange(review)
                                                        }
                                                    />

                                                    <span className="trv-review-toggle-slider"></span>
                                                </label>

                                                <span className={`trv-review-status-text ${
                                                    review.active ? "active" : "inactive"
                                                }`}>
                                                    {review.active ? "Active" : "Inactive"}
                                                </span>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                ) : (
                    <div className="trv-review-empty">
                        <i className="bi bi-chat-square-text"></i>

                        <h5>
                            {searchTerm
                                ? "No matching reviews"
                                : "No reviews available"}
                        </h5>

                        <p>
                            {searchTerm
                                ? "Try searching with another keyword."
                                : "Customer package reviews will appear here."}
                        </p>
                    </div>
                )}

            </div>

        </div>
    );
}
