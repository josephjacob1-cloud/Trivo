
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { bookPackage } from "../../api/customerApi";
import { BASE_URL } from "../../api/api";

import "../../css/style2.css";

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
            <div className="trv-payment-missing">
                <div className="trv-payment-missing-content">
                    <div className="trv-payment-missing-icon">
                        <i className="bi bi-exclamation-circle"></i>
                    </div>

                    <h2>Booking details not found</h2>

                    <p>
                        Your booking information is missing.
                        Please select a package and try again.
                    </p>

                    <button onClick={() => navigate("/packages")}>
                        Browse Packages
                    </button>
                </div>
            </div>
        );
    }

    const currency = pack.price?.currency || "₹";
    const pricePerPerson = Number(pack.price?.offer || 0);

    const totalTravellers =
        Number(bookingData.number_of_adults) +
        Number(bookingData.number_of_children);

    // Estimate based on the same price for adults and children.
    const estimatedTotal = pricePerPerson * totalTravellers;

    const formatPrice = (amount) =>
        Number(amount).toLocaleString("en-IN");

    const paymentMethods = [
        {
            id: "upi",
            title: "UPI",
            description: "Pay using UPI apps",
            icon: "bi-phone"
        },
        {
            id: "card",
            title: "Credit / Debit Card",
            description: "Visa, Mastercard and other cards",
            icon: "bi-credit-card"
        },
        {
            id: "netbanking",
            title: "Net Banking",
            description: "Pay directly through your bank",
            icon: "bi-bank"
        }
    ];

    const handlePayment = async () => {
        setError("");

        try {
            setProcessing(true);

            // Demo flow only. No real payment gateway is connected.
            const data = {
                ...bookingData,
                payment_status: "paid",
                status: "confirmed"
            };

            await bookPackage(data);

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
        <section className="trv-payment-page">

            <div className="trv-payment-container">

                {/* Heading */}
                <div className="trv-payment-heading">
                    <span className="trv-payment-eyebrow">
                        ALMOST THERE
                    </span>

                    <h1>Complete Your Payment</h1>

                    <p>
                        Review your booking and choose your preferred payment method.
                    </p>
                </div>

                {/* Checkout progress */}
                <div className="trv-payment-progress">
                    <div className="trv-payment-step completed">
                        <span><i className="bi bi-check-lg"></i></span>
                        <small>Travel Details</small>
                    </div>

                    <div className="trv-payment-progress-line active"></div>

                    <div className="trv-payment-step current">
                        <span>2</span>
                        <small>Payment</small>
                    </div>

                    <div className="trv-payment-progress-line"></div>

                    <div className="trv-payment-step">
                        <span>3</span>
                        <small>Confirmation</small>
                    </div>
                </div>

                <div className="trv-payment-layout">

                    {/* Booking summary */}
                    <aside className="trv-payment-summary">

                        <div className="trv-payment-summary-header">
                            <h2>Booking Summary</h2>
                            <span>YOUR TRIP</span>
                        </div>

                        <div className="trv-payment-package">
                            {pack.coverImage || pack.cover_image ? (
                                <img
                                    src={`${BASE_URL}${pack.coverImage || pack.cover_image}`}
                                    alt={pack.name}
                                />
                            ) : (
                                <div className="trv-payment-package-placeholder">
                                    Trivo World
                                </div>
                            )}

                            <div>
                                <h3>{pack.name}</h3>
                                <span>
                                    <i className="bi bi-calendar3"></i>
                                    {pack.days} Days
                                </span>
                            </div>
                        </div>

                        <div className="trv-payment-summary-details">

                            <div className="trv-payment-summary-row">
                                <span>Travel Date</span>
                                <strong>{bookingData.travel_date}</strong>
                            </div>

                            <div className="trv-payment-summary-row">
                                <span>Adults</span>
                                <strong>{bookingData.number_of_adults}</strong>
                            </div>

                            <div className="trv-payment-summary-row">
                                <span>Children</span>
                                <strong>{bookingData.number_of_children}</strong>
                            </div>

                            <div className="trv-payment-summary-row">
                                <span>Total Travellers</span>
                                <strong>{totalTravellers}</strong>
                            </div>

                        </div>

                        <div className="trv-payment-price-details">

                            <div className="trv-payment-summary-row">
                                <span>Price per traveller</span>
                                <strong>
                                    {currency} {formatPrice(pricePerPerson)}
                                </strong>
                            </div>

                            <div className="trv-payment-summary-row">
                                <span>Number of travellers</span>
                                <strong>{totalTravellers}</strong>
                            </div>

                            <div className="trv-payment-total">
                                <span>Estimated Total</span>
                                <strong>
                                    {currency} {formatPrice(estimatedTotal)}
                                </strong>
                            </div>

                            <small>
                                Final amount is subject to server-side booking validation.
                            </small>

                        </div>

                        <button
                            type="button"
                            className="trv-payment-change-package"
                            onClick={() => navigate("/packages")}
                            disabled={processing}
                        >
                            <i className="bi bi-arrow-left"></i>
                            Choose Another Package
                        </button>

                    </aside>

                    {/* Payment method */}
                    <div className="trv-payment-method-panel">

                        <div className="trv-payment-method-header">
                            <div className="trv-payment-method-icon">
                                <i className="bi bi-wallet2"></i>
                            </div>

                            <div>
                                <h2>Payment Method</h2>
                                <p>Select how you would like to pay.</p>
                            </div>
                        </div>

                        <div className="trv-payment-method-body">

                            <div className="trv-payment-method-list">
                                {paymentMethods.map((method) => (
                                    <label
                                        key={method.id}
                                        className={`trv-payment-option ${
                                            paymentMethod === method.id
                                                ? "selected"
                                                : ""
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value={method.id}
                                            checked={paymentMethod === method.id}
                                            onChange={(e) =>
                                                setPaymentMethod(e.target.value)
                                            }
                                            disabled={processing}
                                        />

                                        <span className="trv-payment-option-icon">
                                            <i className={`bi ${method.icon}`}></i>
                                        </span>

                                        <span className="trv-payment-option-text">
                                            <strong>{method.title}</strong>
                                            <small>{method.description}</small>
                                        </span>

                                        <span className="trv-payment-radio">
                                            <span></span>
                                        </span>
                                    </label>
                                ))}
                            </div>

                            <div className="trv-payment-demo-notice">
                                <i className="bi bi-info-circle"></i>

                                <div>
                                    <strong>Demo Payment</strong>
                                    <p>
                                        This is a demonstration checkout.
                                        No actual money will be collected.
                                    </p>
                                </div>
                            </div>

                            {error && (
                                <div className="trv-payment-error">
                                    <i className="bi bi-exclamation-triangle"></i>
                                    {error}
                                </div>
                            )}

                        </div>

                        <div className="trv-payment-actions">

                            <button
                                type="button"
                                className="trv-payment-back"
                                onClick={() => navigate(-1)}
                                disabled={processing}
                            >
                                <i className="bi bi-arrow-left"></i>
                                Back
                            </button>

                            <button
                                type="button"
                                className="trv-payment-confirm"
                                onClick={handlePayment}
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <span className="trv-payment-button-spinner"></span>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Confirm Booking
                                        <i className="bi bi-arrow-right"></i>
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                </div>

                <div className="trv-payment-security">
                    <i className="bi bi-shield-check"></i>
                    <span>Booking details are submitted securely to Trivo World.</span>
                </div>

            </div>
        </section>
    );
}
