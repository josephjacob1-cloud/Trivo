
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
    getMyBookingById,
    cancelBooking,
    blockBooking,
    unblockBooking
} from "../../api/customerApi";

import {
    getPackageReviewByUserId,
    deletePackageReviewId
} from "../../api/packageApi";

import { BASE_URL } from "../../api/api";
import AddReview from "../package/AddReview";
import PackageViewReviews from "../package/PackageReviews";
import "../../css/style2.css";

const BookingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const userID = localStorage.getItem("userID");

    const [booking, setBooking] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [cancelling, setCancelling] = useState(false);
    const [blocking, setBlocking] = useState(false);

    const [reviewPackageId, setReviewPackageId] = useState(null);
    const [dataToEdit, setDataToEdit] = useState(null);
    const [myReviews, setMyReviews] = useState(false);

    const bookingStatus = booking?.status?.toLowerCase();

    // -----------------------------
    // Load booking
    // -----------------------------

    useEffect(() => {
        let isMounted = true;

        const loadBooking = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMyBookingById(id);

                if (isMounted) {
                    setBooking(data);
                }
            } catch (error) {
                console.error("Error loading booking:", error);

                if (isMounted) {
                    setError("Unable to load booking details. Please try again.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadBooking();

        return () => {
            isMounted = false;
        };
    }, [id]);

    // -----------------------------
    // Load reviews
    // -----------------------------

    const loadReviews = useCallback(async () => {
        if (!booking?.package_id || !userID) return;

        try {
            const data = await getPackageReviewByUserId(
                booking.package_id,
                userID
            );

            const reviewList = Array.isArray(data) ? data : [];

            setReviews(reviewList);

            const totalRating = reviewList.reduce(
                (sum, item) => sum + Number(item.rating || 0),
                0
            );

            setRating(
                reviewList.length > 0
                    ? totalRating / reviewList.length
                    : 0
            );

            setTotalReviews(reviewList.length);
        } catch (error) {
            console.error("Error loading reviews:", error);
        }
    }, [booking?.package_id, userID]);

    useEffect(() => {
        if (booking) {
            loadReviews();
        }
    }, [booking, loadReviews]);

    // -----------------------------
    // Review actions
    // -----------------------------

    const openReviewForm = (data = null) => {
        setDataToEdit(data);
        setReviewPackageId(data?.package_id || booking.package_id);

        setTimeout(() => {
            document.getElementById("trv-booking-review-form")
                ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
    };

    const closeReviewForm = () => {
        setReviewPackageId(null);
        setDataToEdit(null);
    };

    const editReview = (data) => {
        openReviewForm(data);
    };

    const deleteReview = async (reviewId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmDelete) return;

        try {
            await deletePackageReviewId(reviewId);
            await loadReviews();
        } catch (error) {
            console.error("Error deleting review:", error);
            alert("Unable to delete review");
        }
    };

    // -----------------------------
    // Booking actions
    // -----------------------------

    const handleCancelBooking = async () => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) return;

        try {
            setCancelling(true);

            await cancelBooking(id);

            setBooking(prev => ({
                ...prev,
                status: "Cancelled"
            }));

            alert("Booking cancelled successfully");
        } catch (error) {
            console.error("Cancellation error:", error);
            alert("Unable to cancel booking");
        } finally {
            setCancelling(false);
        }
    };

    const handleBlockBooking = async () => {
        const confirmBlock = window.confirm(
            "Are you sure you want to block this booking?"
        );

        if (!confirmBlock) return;

        try {
            setBlocking(true);

            await blockBooking(id);

            setBooking(prev => ({
                ...prev,
                status: "Blocked"
            }));

            alert("Booking blocked successfully");
        } catch (error) {
            console.error("Block booking error:", error);
            alert("Unable to block booking");
        } finally {
            setBlocking(false);
        }
    };

    const handleUnblockBooking = async () => {
        const confirmUnblock = window.confirm(
            "Are you sure you want to unblock this booking?"
        );

        if (!confirmUnblock) return;

        try {
            setBlocking(true);

            await unblockBooking(id);

            setBooking(prev => ({
                ...prev,
                status: "Pending"
            }));

            alert("Booking unblocked successfully");
        } catch (error) {
            console.error("Unblock booking error:", error);
            alert("Unable to unblock booking");
        } finally {
            setBlocking(false);
        }
    };

    // -----------------------------
    // Formatting
    // -----------------------------

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    const formatAmount = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const statusClass = (status) => {
        switch (status?.toLowerCase()) {
            case "confirmed":
                return "confirmed";
            case "completed":
                return "completed";
            case "cancelled":
                return "cancelled";
            case "blocked":
                return "blocked";
            case "pending":
                return "pending";
            default:
                return "default";
        }
    };

    // -----------------------------
    // PDF download
    // -----------------------------

    const downloadPDF = () => {
        if (!booking) return;

        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.setTextColor(15, 157, 154);
        doc.text("TRIVO WORLD", 14, 20);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("Booking Details", 14, 28);

        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text(
            `Booking Number: ${booking.booking_number || "-"}`,
            14,
            42
        );

        autoTable(doc, {
            startY: 50,
            head: [["Customer Information", "Package Information"]],
            body: [[
                `Customer: ${booking.userName || "-"}\nBooking ID: ${booking.id}`,
                `Package: ${booking.package_name || "-"}\nDuration: ${booking.days || "-"} Days\nMeeting Point: ${booking.meetingPoint || "-"}\nReporting Time: ${booking.reportingTime || "-"}`
            ]],
            theme: "grid",
            headStyles: {
                fillColor: [15, 157, 154]
            },
            styles: {
                cellPadding: 5,
                fontSize: 9,
                overflow: "linebreak"
            }
        });

        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 10,
            head: [["Travel Details", "Information"]],
            body: [
                ["Travel Date", formatDate(booking.travel_date)],
                ["Number of Adults", booking.number_of_adults],
                ["Number of Children", booking.number_of_children],
                ["Booking Status", booking.status || "-"]
            ],
            theme: "grid",
            headStyles: {
                fillColor: [15, 157, 154]
            }
        });

        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 10,
            head: [["Payment Details", "Amount / Status"]],
            body: [
                ["Discount", `${booking.currency || ""} ${formatAmount(booking.discount)}`],
                ["Total Amount", `${booking.currency || ""} ${formatAmount(booking.total_amount)}`],
                ["Payment Status", booking.payment_status || "-"]
            ],
            theme: "grid",
            headStyles: {
                fillColor: [15, 157, 154]
            }
        });

        doc.setFontSize(9);
        doc.setTextColor(120);
        doc.text(
            "Thank you for choosing Trivo World!",
            14,
            doc.lastAutoTable.finalY + 18
        );

        const today = new Date();

        doc.text(
            `[${today.toLocaleDateString("en-IN")} : ${today.toTimeString().split(" ")[0]}]`,
            14,
            doc.lastAutoTable.finalY + 24
        );

        doc.save(
            `Trivo-Booking-${booking.booking_number || booking.id}-${booking.userName || "Customer"}.pdf`
        );
    };

    // -----------------------------
    // Loading / error
    // -----------------------------

    if (loading) {
        return (
            <div className="trv-booking-state">
                <span className="trv-booking-loader"></span>
                <p>Loading booking details...</p>
            </div>
        );
    }

    if (error || !booking) {
        return (
            <div className="trv-booking-state">
                <i className="bi bi-exclamation-circle"></i>
                <h3>Booking details unavailable</h3>
                <p>{error || "Booking details not found."}</p>
                <button onClick={() => navigate(-1)}>
                    Back to Bookings
                </button>
            </div>
        );
    }

    return (
        <main className="trv-booking-details">

            {/* Header */}

            <div className="trv-booking-page-header">
                <div>
                    <span className="trv-booking-eyebrow">
                        BOOKING INFORMATION
                    </span>

                    <h1>Booking Details</h1>

                    <p>
                        Booking Reference:
                        <strong> {booking.booking_number || "-"}</strong>
                    </p>
                </div>

                <button
                    type="button"
                    className="trv-booking-download"
                    onClick={downloadPDF}
                >
                    <i className="bi bi-file-earmark-pdf"></i>
                    Download PDF
                </button>
            </div>

            {/* Main booking summary */}

            <section className="trv-booking-summary">

                <div className="trv-booking-package">

                    <div className="trv-booking-package-image">
                        {booking.coverImage ? (
                            <img
                                src={`${BASE_URL}${booking.coverImage}`}
                                alt={booking.package_name || "Tour package"}
                            />
                        ) : (
                            <div className="trv-booking-image-placeholder">
                                <i className="bi bi-image"></i>
                            </div>
                        )}
                    </div>

                    <div className="trv-booking-package-content">
                        <span className="trv-booking-package-label">
                            YOUR SELECTED PACKAGE
                        </span>

                        <h2>{booking.package_name || "Tour Package"}</h2>

                        <div className="trv-booking-package-meta">
                            <span>
                                <i className="bi bi-calendar3"></i>
                                {booking.days || "-"} Days
                            </span>

                            <span>
                                <i className="bi bi-geo-alt"></i>
                                {booking.meetingPoint || "Meeting point not specified"}
                            </span>

                            <span>
                                <i className="bi bi-clock"></i>
                                {booking.reportingTime || "Time not specified"}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="trv-booking-view-package"
                            onClick={() => navigate(`/packages/view/${booking.package_id}`)}
                        >
                            View Package
                            <i className="bi bi-arrow-up-right"></i>
                        </button>
                    </div>

                    <div className="trv-booking-status-wrap">
                        <span className="trv-booking-status-label">
                            BOOKING STATUS
                        </span>
                        <span className={`trv-booking-status ${statusClass(booking.status)}`}>
                            {booking.status || "Unknown"}
                        </span>
                    </div>

                </div>

                {/* Information sections */}

                <div className="trv-booking-info-grid">

                    <section className="trv-booking-info-section">
                        <div className="trv-booking-section-heading">
                            <span className="trv-booking-section-icon">
                                <i className="bi bi-person"></i>
                            </span>
                            <h3>Customer Information</h3>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Customer Name</span>
                            <strong>{booking.userName || "-"}</strong>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Booking Number</span>
                            <strong>{booking.booking_number || "-"}</strong>
                        </div>
                    </section>

                    <section className="trv-booking-info-section">
                        <div className="trv-booking-section-heading">
                            <span className="trv-booking-section-icon">
                                <i className="bi bi-airplane"></i>
                            </span>
                            <h3>Travel Information</h3>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Travel Date</span>
                            <strong>{formatDate(booking.travel_date)}</strong>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Adults</span>
                            <strong>{booking.number_of_adults ?? 0}</strong>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Children</span>
                            <strong>{booking.number_of_children ?? 0}</strong>
                        </div>
                    </section>

                    <section className="trv-booking-info-section trv-booking-payment">
                        <div className="trv-booking-section-heading">
                            <span className="trv-booking-section-icon">
                                <i className="bi bi-wallet2"></i>
                            </span>
                            <h3>Payment Information</h3>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Discount</span>
                            <strong>
                                {booking.currency} {formatAmount(booking.discount)}
                            </strong>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Total Amount</span>
                            <strong className="trv-booking-total">
                                {booking.currency} {formatAmount(booking.total_amount)}
                            </strong>
                        </div>

                        <div className="trv-booking-info-item">
                            <span>Payment Status</span>
                            <strong>{booking.payment_status || "-"}</strong>
                        </div>
                    </section>

                </div>

                {/* Booking actions */}

                <div className="trv-booking-actions">

                    {role === "customer" && (
                        <>
                            {["pending", "confirmed"].includes(bookingStatus) && (
                                <button
                                    type="button"
                                    className="trv-booking-cancel-btn"
                                    onClick={handleCancelBooking}
                                    disabled={cancelling}
                                >
                                    <i className="bi bi-x-circle"></i>
                                    {cancelling ? "Cancelling..." : "Cancel Booking"}
                                </button>
                            )}

                            {bookingStatus === "cancelled" && (
                                <span className="trv-booking-action-message">
                                    <i className="bi bi-info-circle"></i>
                                    This booking has been cancelled.
                                </span>
                            )}

                            {bookingStatus === "blocked" && (
                                <span className="trv-booking-action-message">
                                    <i className="bi bi-lock"></i>
                                    This booking is currently blocked.
                                </span>
                            )}
                        </>
                    )}

                    {role === "agent" && (
                        <>
                            {["pending", "confirmed"].includes(bookingStatus) && (
                                <button
                                    type="button"
                                    className="trv-booking-cancel-btn"
                                    onClick={handleBlockBooking}
                                    disabled={blocking}
                                >
                                    <i className="bi bi-slash-circle"></i>
                                    {blocking ? "Blocking..." : "Block Booking"}
                                </button>
                            )}

                            {bookingStatus === "blocked" && (
                                <button
                                    type="button"
                                    className="trv-booking-unblock-btn"
                                    onClick={handleUnblockBooking}
                                    disabled={blocking}
                                >
                                    <i className="bi bi-unlock"></i>
                                    {blocking ? "Unblocking..." : "Unblock Booking"}
                                </button>
                            )}

                            {bookingStatus === "cancelled" && (
                                <span className="trv-booking-action-message">
                                    This booking has been cancelled.
                                </span>
                            )}
                        </>
                    )}

                </div>

                {/* Customer review controls */}

                {role === "customer" && bookingStatus !== "cancelled" && (
                    <div className="trv-booking-review-controls">
                        <div>
                            <h3>Share Your Experience</h3>
                            <p>Tell us about your experience with this package.</p>
                        </div>

                        <div className="trv-booking-review-buttons">
                            <button
                                type="button"
                                className="trv-booking-add-review-btn"
                                onClick={() => openReviewForm()}
                            >
                                <i className="bi bi-star"></i>
                                Add Review
                            </button>

                            <button
                                type="button"
                                className="trv-booking-my-reviews-btn"
                                onClick={() => setMyReviews(prev => !prev)}
                            >
                                <i className="bi bi-chat-square-text"></i>
                                {myReviews ? "Hide My Reviews" : "My Reviews"}
                            </button>
                        </div>
                    </div>
                )}

            </section>

            {/* My reviews */}

            {myReviews && (
                <section className="trv-booking-reviews">
                    <PackageViewReviews
                        reviews={reviews}
                        rating={rating}
                        totalReviews={totalReviews}
                        edit={editReview}
                        deleteReview={deleteReview}
                    />
                </section>
            )}

            {/* Add / Edit review */}

            {reviewPackageId !== null && (
                <section
                    id="trv-booking-review-form"
                    className="trv-booking-review-form-section"
                >
                    <AddReview
                        packageId={reviewPackageId}
                        onClose={closeReviewForm}
                        onSuccess={loadReviews}
                        data={dataToEdit}
                    />
                </section>
            )}

            {/* Back navigation */}

            <button
                type="button"
                className="trv-booking-back"
                onClick={() => navigate(-1)}
            >
                <i className="bi bi-arrow-left"></i>
                Back to Bookings
            </button>

        </main>
    );
};

export default BookingDetails;
