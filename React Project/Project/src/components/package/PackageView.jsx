
import { useContext, useEffect, useState } from "react";
import UserContext from "../UserContext";
import "../../css/style.css";
import "../../css/style2.css";

import StarRating from "../StarRating";
import ThumbSlider from "./ThumbSlider";
import Itinerary from "./Itinerary";
import PackageViewReviews from "./PackageReviews";

import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../api/api";
import { getPackageById } from "../../api/packageApi";

export default function PackageView() {
    const { id } = useParams();
    const [pack, setPack] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const userData = useContext(UserContext);
    const navigate = useNavigate();
    const role = localStorage.getItem("role");

    const loadPackage = async (packageId) => {
        setLoading(true);
        setError("");

        try {
            const data = await getPackageById(packageId);
            setPack(data);
        } catch (error) {
            console.error("Package loading error:", error);
            setError(error.message || "Unable to load package");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            loadPackage(id);
        }
    }, [id]);

    if (loading) {
        return (
            <div className="trv-page-message">
                Loading package details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="trv-page-message text-danger">
                {error}
            </div>
        );
    }

    if (!pack) {
        return (
            <div className="trv-page-message">
                Package not found.
            </div>
        );
    }

    const imageUrl = pack.coverImage
        ? `${BASE_URL.replace(/\/+$/, "")}/${pack.coverImage.replace(/^\/+/, "")}`
        : "";

    const highlights = pack.highlights || [];
    const languages = pack.languages || [];
    const transport = pack.transport || [];

    const ratingValue = Number.isFinite(Number(pack.rating))
        ? Number(pack.rating).toFixed(1)
        : "—";

    const reviewCount =
        pack.rating?.totalReviews ?? pack.totalReviews ?? 0;

    const highlightIcons = [
        "bi-buildings-fill",
        "bi-cup-hot-fill",
        "bi-car-front-fill",
        "bi-binoculars-fill",
        "bi-eyeglasses"
    ];

    return (
        <div className="trv-package-view">

            {/* PACKAGE HERO */}
            <section
                className="trv-package-hero"
                style={{
                    backgroundImage: imageUrl
                        ? `linear-gradient(90deg, rgba(0,0,0,.82), rgba(0,0,0,.42) 58%, rgba(0,0,0,.18)), url("${imageUrl}")`
                        : "linear-gradient(120deg, #123b3a, #0F9D9A)"
                }}
            >
                <div className="container trv-hero-container">

                    <div className="trv-hero-content">

                        <button
                            className="trv-back-button"
                            onClick={() => navigate(-1)}
                        >
                            <i className="bi bi-arrow-left me-2"></i>
                            Back to Packages
                        </button>

                        {pack.featured && (
                            <span className="trv-featured-label">
                                <i className="bi bi-star-fill me-2"></i>
                                Featured Tour
                            </span>
                        )}

                        <h1 className="trv-package-title">
                            {pack.packageName}
                        </h1>

                        <p className="trv-package-location">
                            <i className="bi bi-geo-alt-fill me-2"></i>
                            {pack.destination?.[0]?.city}
                            {pack.destination?.[0]?.country
                                ? `, ${pack.destination[0].country}`
                                : ""}
                        </p>

                        <div className="trv-rating-line">
                            <StarRating rating={pack.rating} />

                            <span className="trv-rating-value">
                                {ratingValue}
                            </span>

                            <span className="trv-rating-separator">|</span>

                            <span>{reviewCount} Reviews</span>

                            <span className="trv-rating-separator">|</span>

                            <span>
                                <i className="bi bi-people me-1"></i>
                                {pack.bookingCount || 0} Booked
                            </span>
                        </div>

                        <div className="trv-package-features">

                            <div className="trv-feature-item">
                                <i className="bi bi-calendar-week"></i>
                                <span>{pack.days} Days</span>
                            </div>

                            <div className="trv-feature-item">
                                <i className="bi bi-people"></i>
                                <span>Max {pack.maxGuests} Guests</span>
                            </div>

                            <div className="trv-feature-item">
                                <i className="bi bi-person-standing"></i>
                                <span>Age {pack.minimumAge}+</span>
                            </div>

                        </div>

                        {pack.slug && (
                            <p className="trv-package-slug">
                                {pack.slug}
                            </p>
                        )}

                    </div>

                    {/* PRICE AND BOOKING */}
                    <aside className="trv-booking-panel">

                        {Number(pack.price?.discount) > 0 && (
                            <span className="trv-discount-label">
                                {pack.price.discount}% OFF
                            </span>
                        )}

                        <p className="trv-original-price">
                            {pack.price?.currency}{" "}
                            <s>{pack.price?.original}</s>
                        </p>

                        <div className="trv-offer-price">
                            <span>{pack.price?.currency}</span>
                            <strong>{pack.price?.offer}</strong>
                        </div>

                        <p className="trv-price-caption">
                            Per person
                        </p>

                        <div className="trv-policy">
                            <i className="bi bi-shield-check"></i>
                            <div>
                                <strong>Cancellation Policy</strong>
                                <p>{pack.cancellationPolicy || "Please contact us for details."}</p>
                            </div>
                        </div>

                        <button
                            className="trv-book-button"
                            onClick={() =>
                                navigate(`/customer/booking/${pack.id}`)
                            }
                            disabled={role !== "customer"}
                        >
                            Book Now
                            <i className="bi bi-arrow-right ms-2"></i>
                        </button>

                        <button
                            className="trv-enquire-button"
                            onClick={() => {
                                userData.setSelectedPackage(pack);
                                navigate("/contact");
                            }}
                            disabled={role !== "customer"}
                        >
                            <i className="bi bi-chat-dots me-2"></i>
                            Enquire Now
                        </button>

                        {role !== "customer" && (
                            <p className="trv-booking-note">
                                Login as a customer to book or enquire.
                            </p>
                        )}

                    </aside>

                </div>
            </section>

            {/* PACKAGE CONTENT */}
            <section className="container trv-package-content">

                <div className="row g-5">

                    {/* ABOUT AND HIGHLIGHTS */}
                    <div className="col-lg-8">

                        <section className="trv-content-section">
                            <span className="trv-section-eyebrow">
                                DISCOVER THE EXPERIENCE
                            </span>

                            <h2 className="trv-section-title">
                                About This Tour
                            </h2>

                            <p className="trv-description">
                                {pack.description}
                            </p>
                        </section>

                        <section className="trv-highlights-section">

                            <h3 className="trv-subsection-title">
                                Tour Highlights
                            </h3>

                            <div className="trv-highlights-list">
                                {highlights.map((item, index) =>
                                    item ? (
                                        <div
                                            className="trv-highlight-item"
                                            key={index}
                                        >
                                            <i className={`bi ${highlightIcons[index] || "bi-check-circle"}`}></i>
                                            <span>{item}</span>
                                        </div>
                                    ) : null
                                )}
                            </div>

                        </section>

                    </div>

                    {/* QUICK INFORMATION */}
                    <div className="col-lg-4">

                        <aside className="trv-quick-info">

                            <h3>Quick Information</h3>

                            <div className="trv-info-item">
                                <i className="bi bi-geo-alt"></i>
                                <div>
                                    <strong>Meeting Point</strong>
                                    <span>{pack.meetingPoint || "Not specified"}</span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-clock"></i>
                                <div>
                                    <strong>Reporting Time</strong>
                                    <span>{pack.reportingTime || "Not specified"}</span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-tag"></i>
                                <div>
                                    <strong>Tour Type</strong>
                                    <span>{pack.tourType || "Not specified"}</span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-globe"></i>
                                <div>
                                    <strong>Languages</strong>
                                    <span>
                                        {languages.length
                                            ? languages.join(", ")
                                            : "Not specified"}
                                    </span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-people"></i>
                                <div>
                                    <strong>Maximum Guests</strong>
                                    <span>{pack.maxGuests} Guests</span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-person-check"></i>
                                <div>
                                    <strong>Minimum Age</strong>
                                    <span>{pack.minimumAge} Years</span>
                                </div>
                            </div>

                            <div className="trv-info-item">
                                <i className="bi bi-car-front"></i>
                                <div>
                                    <strong>Transport</strong>
                                    <span>
                                        {transport[0]?.type || "Not specified"}
                                    </span>
                                </div>
                            </div>

                        </aside>

                    </div>

                </div>

                {/* DESTINATION GALLERY */}
                <div className="trv-gallery-section">
                    <ThumbSlider destination={pack.destination} />
                </div>

            </section>

            {/* ITINERARY */}
            <Itinerary
                itinerary={pack.itinerary}
                inclusions={pack.inclusions}
                exclusions={pack.exclusions}
            />

            {/* REVIEWS */}
            <div className="container trv-reviews-section">
                <PackageViewReviews
                    reviews={pack.review}
                    rating={pack.rating}
                    totalReviews={pack.totalReviews}
                />
            </div>

        </div>
    );
}
