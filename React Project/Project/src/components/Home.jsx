
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getLatestPackagesAndReviews } from '../api/packageApi';
import { BASE_URL } from '../api/api';
import DestinationSlider from './destination/DestinationSlider';
import '../css/style2.css';

export default function Home() {
    const navigate = useNavigate();

    const [packages, setPackages] = useState([]);
    const [reviews, setReviews] = useState([]);

    const loadPackagesAndReviews = async () => {
        try {
            const data = await getLatestPackagesAndReviews();

            setPackages(data.packages || []);
            setReviews(data.reviews || []);
        } catch (error) {
            console.error("Error loading packages and reviews:", error);
        }
    };

    useEffect(() => {
        loadPackagesAndReviews();
    }, []);

    const truncateSentences = (text, count = 20) => {
        if (!text) return "";

        const words = text.split(/\s+/);

        return words.length > count
            ? words.slice(0, count).join(" ") + "..."
            : text;
    };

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
        <main className="trv-home">

            {/* Destination Hero */}
            <section className="trv-home-hero">
                <DestinationSlider />
            </section>

            {/* Latest Packages */}
            <section className="trv-home-packages">
                <div className="trv-home-container">

                    <div className="trv-home-section-heading">
                        <div>
                            <span className="trv-section-eyebrow">
                                FIND YOUR NEXT ADVENTURE
                            </span>
                            <h2>Explore Our Tour Packages</h2>
                            <p>
                                Discover exciting destinations and experiences
                                for your next holiday.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="trv-view-all"
                            onClick={() => navigate('/packages')}
                        >
                            View All Packages
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    {packages.length > 0 ? (
                        <div className="trv-home-package-grid">
                            {packages.map((p, index) => (
                                <button
                                    type="button"
                                    key={p.id ?? index}
                                    className="trv-home-package"
                                    onClick={() => navigate(`/packages/view/${p.id}`)}
                                >
                                    <div className="trv-home-package-image-wrap">
                                        <img
                                            src={
                                                p.coverImage
                                                    ? `${BASE_URL}${p.coverImage}`
                                                    : ""
                                            }
                                            alt={p.name || "Tour package"}
                                            className="trv-home-package-image"
                                            loading="lazy"
                                        />

                                        <span className="trv-package-category">
                                            {p.category}
                                        </span>

                                        <span className="trv-package-image-arrow">
                                            <i className="bi bi-arrow-up-right"></i>
                                        </span>
                                    </div>

                                    <div className="trv-home-package-info">
                                        <h3>{p.name}</h3>

                                        <p>
                                            <i className="bi bi-geo-alt"></i>
                                            {[
                                                p.city,
                                                p.country
                                            ].filter(Boolean).join(" | ")}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="trv-home-empty">
                            No tour packages are currently available.
                        </div>
                    )}
                </div>
            </section>

            {/* Review Highlights */}
            <section className="trv-home-reviews">
                <div className="trv-home-container">

                    <div className="trv-home-section-heading">
                        <div>
                            <span className="trv-section-eyebrow">
                                REAL EXPERIENCES
                            </span>
                            <h2>Review Highlights</h2>
                            <p>
                                Hear from travellers who have explored
                                the world with Trivo World.
                            </p>
                        </div>
                    </div>

                    {reviews.length > 0 ? (
                        <div className="trv-home-review-grid">
                            {reviews.map((r, index) => {
                                const reviewRating = Math.max(
                                    0,
                                    Math.min(5, Number(r.rating) || 0)
                                );

                                return (
                                    <article
                                        className="trv-home-review"
                                        key={r.id ?? index}
                                    >
                                        <button
                                            type="button"
                                            className="trv-review-package-link"
                                            onClick={() =>
                                                navigate(
                                                    `/packages/view/${r.package_id}#reviews`
                                                )
                                            }
                                        >
                                            <img
                                                src={`${BASE_URL}${r.coverImage}`}
                                                alt={r.packageName || "Package"}
                                                loading="lazy"
                                            />

                                            <span>{r.packageName}</span>

                                            <i className="bi bi-arrow-up-right"></i>
                                        </button>

                                        <div className="trv-home-review-quote">
                                            <i className="bi bi-quote"></i>
                                        </div>

                                        <p className="trv-home-review-text">
                                            {truncateSentences(r.review)}
                                        </p>

                                        <div className="trv-home-review-footer">
                                            <div>
                                                <strong>{r.userName || "Traveller"}</strong>

                                                <div className="trv-home-review-stars">
                                                    {"★".repeat(reviewRating)}
                                                    {"☆".repeat(5 - reviewRating)}
                                                    <span>
                                                        {reviewRating}/5
                                                    </span>
                                                </div>
                                            </div>

                                            <time>{formatDate(r.date)}</time>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="trv-home-empty">
                            Customer reviews will appear here.
                        </div>
                    )}
                </div>
            </section>

        </main>
    );
}
