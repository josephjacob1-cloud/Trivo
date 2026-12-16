
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getPackageById } from "../../api/packageApi";
import { BASE_URL } from "../../api/api";

import "../../css/style2.css";

export default function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [pack, setPack] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [bookingData, setBookingData] = useState({
        travel_date: "",
        number_of_adults: 1,
        number_of_children: 0,
        id: id
    });

    useEffect(() => {
        const loadPackage = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getPackageById(id);
                setPack(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load package details.");
            } finally {
                setLoading(false);
            }
        };

        loadPackage();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setBookingData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            package_id: Number(id),
            travel_date: bookingData.travel_date,
            number_of_adults: Number(bookingData.number_of_adults),
            number_of_children: Number(bookingData.number_of_children)
        };

        navigate("/customer/payment", {
            state: {
                bookingData: data,
                packageData: pack
            }
        });
    };

    if (loading) {
        return (
            <div className="trv-booking-loading">
                <span className="trv-booking-spinner"></span>
                <p>Loading your package...</p>
            </div>
        );
    }

    if (error || !pack) {
        return (
            <div className="trv-booking-error">
                <div className="trv-booking-error-content">
                    <h3>Unable to continue</h3>
                    <p>{error || "Package not found."}</p>
                    <button onClick={() => navigate(-1)}>
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const image = pack.coverImage || pack.cover_image;
    const today = new Date().toLocaleDateString("en-CA");

    const price = pack.price || {};

    return (
        <section className="trv-booking-page">

            <div className="trv-booking-container">

                {/* Page heading */}
                <div className="trv-booking-heading">
                    <div>
                        <span className="trv-booking-eyebrow">
                            YOUR NEXT JOURNEY STARTS HERE
                        </span>

                        <h1>Complete Your Booking</h1>

                        <p>
                            Just a few details before you begin your journey.
                        </p>
                    </div>
                </div>

                <div className="trv-booking-layout">

                    {/* Package summary */}
                    <aside className="trv-booking-summary">

                        <div className="trv-booking-package-image">
                            {image ? (
                                <img
                                    src={`${BASE_URL}${image}`}
                                    alt={pack.name}
                                />
                            ) : (
                                <div className="trv-booking-image-placeholder">
                                    Trivo World
                                </div>
                            )}

                            <span className="trv-booking-category">
                                {pack.category}
                            </span>
                        </div>

                        <div className="trv-booking-package-content">

                            <span className="trv-booking-summary-label">
                                SELECTED PACKAGE
                            </span>

                            <h2>{pack.name}</h2>

                            <div className="trv-booking-duration">
                                <span>
                                    <i className="bi bi-calendar3"></i>
                                    {pack.days} Days
                                </span>
                            </div>

                            <div className="trv-booking-price">
                                <div>
                                    <span className="trv-booking-price-label">
                                        Package price
                                    </span>

                                    <strong>
                                        {price.currency} {price.offer}
                                    </strong>
                                </div>

                                {price.original && (
                                    <del>
                                        {price.currency} {price.original}
                                    </del>
                                )}

                                {price.discount > 0 && (
                                    <span className="trv-booking-discount">
                                        {price.discount}% OFF
                                    </span>
                                )}
                            </div>

                            <div className="trv-booking-divider"></div>

                            <h3>About this package</h3>

                            <p className="trv-booking-description">
                                {pack.description}
                            </p>

                            <div className="trv-booking-note">
                                <i className="bi bi-info-circle"></i>
                                <span>
                                    Final booking details will be confirmed
                                    before payment.
                                </span>
                            </div>

                        </div>
                    </aside>

                    {/* Travel details form */}
                    <div className="trv-booking-form-panel">

                        <div className="trv-booking-form-header">
                            <div className="trv-booking-form-icon">
                                <i className="bi bi-airplane"></i>
                            </div>

                            <div>
                                <h2>Travel Details</h2>
                                <p>Tell us about your travel plans.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="trv-booking-form-body">

                                <div className="trv-booking-field">
                                    <label htmlFor="travel_date">
                                        Travel Date
                                        <span>*</span>
                                    </label>

                                    <input
                                        id="travel_date"
                                        type="date"
                                        name="travel_date"
                                        min={today}
                                        value={bookingData.travel_date}
                                        onChange={handleChange}
                                        required
                                    />

                                    <small>
                                        Select your preferred departure date.
                                    </small>
                                </div>

                                <div className="trv-booking-field">
                                    <label htmlFor="number_of_adults">
                                        Number of Adults
                                        <span>*</span>
                                    </label>

                                    <input
                                        id="number_of_adults"
                                        type="number"
                                        name="number_of_adults"
                                        min="1"
                                        max={pack.maxGuests || undefined}
                                        value={bookingData.number_of_adults}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="trv-booking-field">
                                    <label htmlFor="number_of_children">
                                        Number of Children
                                    </label>

                                    <input
                                        id="number_of_children"
                                        type="number"
                                        name="number_of_children"
                                        min="0"
                                        max={pack.maxGuests || undefined}
                                        value={bookingData.number_of_children}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="trv-booking-passenger-info">
                                    <i className="bi bi-people"></i>
                                    <span>
                                        Total travellers:{" "}
                                        <strong>
                                            {Number(bookingData.number_of_adults || 0) +
                                                Number(bookingData.number_of_children || 0)}
                                        </strong>
                                    </span>
                                </div>

                            </div>

                            <div className="trv-booking-form-footer">

                                <button
                                    type="button"
                                    className="trv-booking-back"
                                    onClick={() => navigate(-1)}
                                >
                                    <i className="bi bi-arrow-left"></i>
                                    Back
                                </button>

                                <button
                                    type="submit"
                                    className="trv-booking-continue"
                                >
                                    Continue to Payment
                                    <i className="bi bi-arrow-right"></i>
                                </button>

                            </div>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
