import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { getMyBookingById } from "../../api/customerApi";
import { getPackageReviewByUserId, deletePackageReviewId } from "../../api/packageApi";
import '../../css/bookingDetails.css';
import { BASE_URL } from "../../api/api";
import { cancelBooking, blockBooking, unblockBooking } from "../../api/customerApi";
import AddReview from "../package/AddReview";
import PackageViewReviews from "../package/PackageReviews";

const BookingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate()
    const [booking, setBooking] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(false);
    const role = localStorage.getItem("role");
    const [reviewPackageId, setReviewPackageId] = useState(null);
    const [dataToEdit, setDataToEdit] = useState(null);
    const [myReviews, setMyReviews] = useState(false);
    const editReview = (data) => {
        // Implement the logic to edit the review with the given reviewId
        console.log("Edit review with ID:", data);
        setDataToEdit(data);
        setReviewPackageId(data.package_id);
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
    const deleteReview = async (reviewId) => {
        try {
            const confirmDelete = window.confirm(
                'Are you sure you want to delete this review?'
            );
            if (confirmDelete) {
                setReviewPackageId(null)
                const data = await deletePackageReviewId(reviewId);
                console.log("Deleted the review", data)
                loadReviews()
            }
        } catch (error) {
            console.error('Error deleting review:', error);
        }
    };
    const loadReviews = async () => {
        try {
            const data = await getPackageReviewByUserId(booking.package_id, localStorage.getItem("userID"));
            setReviews(data);
            let rate = 0;
            for (let i = 0; i < data.length; i++) {
                rate += data[i].rating;
            }
            const averageRating = data.length > 0 ? rate / data.length : 0;
            setRating(averageRating);
            setTotalReviews(data.length);

        } catch (error) {
            console.error("Error loading reviews:", error);
        }
    };

    useEffect(() => {
        const loadBooking = async () => {
            try {
                const data = await getMyBookingById(id);
                setBooking(data);
                // loadReviews(); 
            } catch (error) {
                console.error("Error loading booking:", error);
            } finally {
                setLoading(false);
            }
        };

        loadBooking();

    }, []);
    useEffect(() => {
        if (booking) {
            loadReviews();
        }
    }, [booking]);

    const handleCancelBooking = async () => {

        const confirmCancel = window.confirm(
            `Are you sure you want to ${role === "customer" ? "cancel" : "block"} this booking?`
        );

        if (!confirmCancel) return;

        try {
            setCancelling(true);
            if (role === "customer") {
                await cancelBooking(id);

                setBooking(prev => ({
                    ...prev,
                    status: "Cancelled"
                }));
            } else if (role === "agent") {
                await blockBooking(id);
                setBooking(prev => ({
                    ...prev,
                    status: "Blocked"
                }));
            }

            alert("Booking cancelled successfully");

        } catch (error) {
            console.error("Cancellation error:", error);
            alert("Unable to cancel booking");

        } finally {
            setCancelling(false);
        }
    };
    const [blocking, setBlocking] = useState(false);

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
                status: "blocked"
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
                status: "pending"
            }));

            alert("Booking unblocked successfully");

        } catch (error) {
            console.error("Unblock booking error:", error);
            alert("Unable to unblock booking");
        } finally {
            setBlocking(false);
        }
    };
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

    const downloadPDF = () => {
        if (!booking) return;

        const doc = new jsPDF();

        // Header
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

        // Customer and package details
        autoTable(doc, {
            startY: 50,
            head: [["Customer Information", "Package Information"]],
            body: [[
                `Customer: ${booking.userName || "-"}\nBooking ID: ${booking.id}`,
                `Package: ${booking.package_name || "-"}\nDuration: ${booking.days || "-"} Days\nMeeting Point: ${booking.meetingPoint || "-"} \nReporting Time: ${booking.reportingTime || "-"}`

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

        // Travel details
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

        // Payment details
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

        // Footer
        doc.setFontSize(9);
        doc.setTextColor(120);
        doc.text(
            "Thank you for choosing Trivo World!",
            14,
            doc.lastAutoTable.finalY + 18
        );
        const today = new Date()
        doc.text("[" + today.toLocaleDateString("en-IN") + ":" + today.toTimeString().split(" ")[0] + "]", 14, doc.lastAutoTable.finalY + 24);

        doc.save(`Trivo-Booking-${booking.booking_number || booking.id}-${booking.userName}.pdf`);
    };

    if (loading) return <p>Loading booking details...</p>;

    if (!booking) return <p>Booking details not found.</p>;

    return (
        <div className="booking-details-container">

            <div className="booking-details-header">
                <div>
                    <h2>Booking Details</h2>
                    <p>Booking Number: {booking.booking_number}</p>
                </div>

                <button onClick={downloadPDF} className="download-btn">
                    Download PDF
                </button>
            </div>

            <div className="booking-details-card">

                <div className="booking-package-section"
                    onClick={(e) => navigate("/packages/view/" + booking.package_id)}>
                    {booking.coverImage && (
                        <img
                            src={BASE_URL + booking.coverImage}
                            alt={booking.package_name}
                            className="booking-cover"
                        />
                    )}

                    <div>
                        <h3>{booking.package_name}</h3>
                        <p>{booking.days} Days</p>
                        <p>Meeting Point: {booking.meetingPoint || "-"}</p>
                        <p>Reporting Time: {booking.reportingTime || "-"}</p>
                    </div>
                </div>

                <div className="booking-info-section">
                    <h4>Customer Information</h4>
                    <div className="booking-info-grid">
                        <p><span>Customer Name</span>{booking.userName}</p>
                        <p><span>Booking Number</span>{booking.booking_number}</p>
                    </div>
                </div>

                <div className="booking-info-section">
                    <h4>Travel Information</h4>
                    <div className="booking-info-grid">
                        <p><span>Travel Date</span>{formatDate(booking.travel_date)}</p>
                        <p><span>Booking Status</span>{booking.status}</p>

                        <p><span>Adults</span>{booking.number_of_adults}</p>
                        <p><span>Children</span>{booking.number_of_children}</p>

                    </div>
                </div>

                <div className="booking-info-section">
                    <h4>Payment Information</h4>
                    <div className="booking-info-grid">
                        <p>
                            <span>Discount</span>
                            {booking.currency} {formatAmount(booking.discount)}
                        </p>
                        <p>
                            <span>Total Amount</span>
                            {booking.currency} {formatAmount(booking.total_amount)}
                        </p>
                        <p>
                            <span>Payment Status</span>
                            {booking.payment_status}
                        </p>
                        <p>
                            <span>Current Status</span>
                            {booking.status}
                        </p>
                    </div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    {(role === "customer" && booking.status?.toLowerCase() !== "cancelled") && (
                        <span><button className="btn btn-info text-white " onClick={() => {
                            setDataToEdit(null)
                            setReviewPackageId(booking.package_id),
                                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
                        }}>Add Review</button>
                            <button className="btn btn-info text-white m-3" onClick={() => {
                                setMyReviews(!myReviews)
                            }}>My Reviews</button></span>
                    )}



                    {/* Customer actions */}
                    {role === "customer" && (
                        ["pending", "confirmed"].includes(
                            booking.status?.toLowerCase()
                        ) ? (
                            <button
                                className="cancel-booking-btn"
                                onClick={handleCancelBooking}
                                disabled={cancelling}
                            >
                                {cancelling ? "Cancelling..." : "Cancel Booking"}
                            </button>
                        ) : booking.status?.toLowerCase() === "cancelled" ? (
                            <span className="cancelled-message">
                                This booking has been cancelled.
                            </span>
                        ) : booking.status?.toLowerCase() === "blocked" ? (
                            <span className="cancelled-message">
                                This booking is currently blocked.
                            </span>
                        ) : null
                    )}

                    {/* Agent actions */}
                    {role === "agent" && (
                        ["pending", "confirmed"].includes(
                            booking.status?.toLowerCase()
                        ) ? (
                            <button
                                className="cancel-booking-btn"
                                onClick={handleBlockBooking}
                                disabled={blocking}
                            >
                                {blocking ? "Blocking..." : "Block Booking"}
                            </button>
                        ) : booking.status?.toLowerCase() === "blocked" ? (
                            <button
                                className="unblock-booking-btn"
                                onClick={handleUnblockBooking}
                                disabled={blocking}
                            >
                                {blocking ? "Unblocking..." : "Unblock Booking"}
                            </button>
                        ) : booking.status?.toLowerCase() === "cancelled" ? (
                            <span className="cancelled-message">
                                This booking has been cancelled.
                            </span>
                        ) : null
                    )}
                </div>
            </div>
            
            {myReviews && <PackageViewReviews
                reviews={reviews}
                rating={rating}
                totalReviews={totalReviews}
                edit={editReview}
                deleteReview={deleteReview}
            />}
            {/* <PackageViewReviews
                reviews={reviews}
                rating={rating}
                totalReviews={totalReviews}
                edit={editReview}
                deleteReview={deleteReview}
            /> */}

            {reviewPackageId !== null && (
                <div className="d-flex justify-content-between align-items-center">
                    <AddReview
                        packageId={reviewPackageId}
                        onClose={() => {
                            setReviewPackageId(null);
                            setDataToEdit(null);
                        }}
                        onSuccess={loadReviews}
                        data={dataToEdit}
                    />
                </div>
            )}

            <div className="d-flex justify-content-between align-items-center">
                <div className="booking-actions">

                    <span onClick={(e) => navigate(-1)} style={{ cursor: 'pointer' }}> <i class="bi bi-box-arrow-left me-2"></i>Back to Bookings</span>
                </div>


            </div>


            {/* </div> */}
        </div>
    );
};

export default BookingDetails;