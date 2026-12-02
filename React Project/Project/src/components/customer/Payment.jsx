
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { bookPackage } from "../../api/customerApi";
import "../../css/payment.css";

export default function Payment() {
    const location = useLocation();
    const navigate = useNavigate();

    const bookingData = location.state?.bookingData;
    const pack = location.state?.packageData;

    const [paymentMethod, setPaymentMethod] = useState("upi");
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState("");

    // Protect against directly opening the payment URL
    if (!bookingData || !pack) {
        return (
            <div className="container my-5">
                <div className="alert alert-warning">
                    Booking details are missing. Please select a package again.
                </div>

                <button
                    className="btn btn-info text-white"
                    onClick={() => navigate("/packages")}
                >
                    Browse Packages
                </button>
            </div>
        );
    }

    const currency = pack.price?.currency || "₹";
    const pricePerPerson = Number(pack.price?.offer || 0);

    const totalTravellers =
        Number(bookingData.number_of_adults) +
        Number(bookingData.number_of_children);

    // Assumption: same package price for adults and children.
    // Use the backend-calculated amount for real bookings.
    const estimatedTotal = pricePerPerson * totalTravellers;

    const handlePayment = async () => {
        setError("");

        try {
            setProcessing(true);

            // Demo only: this creates the booking.
            // It does NOT process a real payment.
            bookingData.payment_status = "paid";
            bookingData.status = "confirmed";
            await bookPackage(bookingData);

            navigate("/customer/mybooking", {
                replace: true
            });
        } catch (err) {
            console.error("Booking/payment error:", err);
            setError(
                err?.message || "Unable to complete the booking."
            );
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="container my-5 payment-page">

            <h3 className="mb-4">Complete Your Payment</h3>

            <div className="row g-4">

                {/* PACKAGE SUMMARY */}
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">

                            <h5 className="fw-bold mb-3">
                                Booking Summary
                            </h5>

                            <h6>{pack.name}</h6>

                            <p className="text-muted">
                                {pack.days} Days
                            </p>

                            <hr />

                            <div className="payment-summary-row">
                                <span>Travel Date</span>
                                <strong>
                                    {bookingData.travel_date}
                                </strong>
                            </div>

                            <div className="payment-summary-row">
                                <span>Adults</span>
                                <strong>
                                    {bookingData.number_of_adults}
                                </strong>
                            </div>

                            <div className="payment-summary-row">
                                <span>Children</span>
                                <strong>
                                    {bookingData.number_of_children}
                                </strong>
                            </div>

                            <div className="payment-summary-row">
                                <span>Travellers</span>
                                <strong>{totalTravellers}</strong>
                            </div>

                            <hr />

                            <div className="payment-summary-row">
                                <span>Price per traveller</span>
                                <strong>
                                    {currency} {pricePerPerson.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="payment-total">
                                <span>Estimated Total</span>
                                <strong>
                                    {currency} {estimatedTotal.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            {/* <small className="text-muted">
                                Final amount will be calculated by the server.
                            </small> */}

                        </div>
                    </div>
                    <div className="d-flex justify-content-end mt-4">
                        <button className="btn btn-info text-white "onClick={() => navigate("/packages")}>Choose Another package</button>
                    </div>
                </div>

                {/* PAYMENT METHOD */}
                <div className="col-md-7">
                    <div className="card border-0 shadow-sm">

                        <div className="card-header bg-info text-white py-3">
                            <h5 className="mb-0">Payment Method</h5>
                        </div>

                        <div className="card-body p-4">

                            <div className="payment-method">
                                <label>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="upi"
                                        checked={paymentMethod === "upi"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    <span>UPI</span>
                                </label>
                            </div>

                            <div className="payment-method">
                                <label>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="card"
                                        checked={paymentMethod === "card"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    <span>Credit / Debit Card</span>
                                </label>
                            </div>

                            <div className="payment-method">
                                <label>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="netbanking"
                                        checked={paymentMethod === "netbanking"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    <span>Net Banking</span>
                                </label>
                            </div>

                            <div className="alert alert-secondary mt-3">
                                {/* Demo payment page. No real payment will be
                                collected. */}
                                Digital Payment
                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <div className="d-flex justify-content-between mt-4">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => navigate(-1)}
                                    disabled={processing}
                                >
                                    Back
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-info text-white fw-bold"
                                    onClick={handlePayment}
                                    disabled={processing}
                                >
                                    {processing
                                        ? "Processing..."
                                        : "Confirm"}
                                </button>

                            </div>


                        </div>

                    </div>
                    
                </div>

            </div>
        </div>
    );
}
