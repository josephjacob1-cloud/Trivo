
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { getAllDestinations, getDestinationImages } from "../../api/destinationApi";
import { BASE_URL } from "../../api/api";

import "../../css/DestinationSlider.css";

const DestinationSlider = () => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                setLoading(true);

                // Fetch all destinations
                const destinations = await getAllDestinations();

                if (!Array.isArray(destinations)) {
                    console.error("Invalid destination response");
                    return;
                }

                // Randomly shuffle destinations
                const shuffled = [...destinations];

                for (let i = shuffled.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                }

                // Try up to 10 random destinations
                const candidates = shuffled;

                // Fetch images for selected destinations
                const results = await Promise.all(
                    candidates.map(async (destination) => {
                        try {
                            const images = await getDestinationImages(destination.id);

                            if (!Array.isArray(images) || images.length === 0) {
                                return null;
                            }

                            // Primary image first, otherwise lowest display order
                            const sortedImages = [...images].sort((a, b) => {
                                if (a.is_primary !== b.is_primary) {
                                    return a.is_primary ? -1 : 1;
                                }

                                return a.display_order - b.display_order;
                            });

                            return {
                                ...destination,
                                image: sortedImages[0]
                            };
                        } catch (error) {
                            console.error(
                                `Unable to fetch images for ${destination.name}`,
                                error
                            );
                            return null;
                        }
                    })
                );

                // Keep destinations that have images
                setSlides(results.filter(Boolean).slice(0, 10));

            } catch (error) {
                console.error("Error loading destination slider:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDestinations();
    }, []);

    if (loading) {
        return (
            <div className="destination-slider-loading">
                Loading destinations...
            </div>
        );
    }

    if (slides.length === 0) {
        return null;
    }

    return (
        <section className="destination-slider-section">

            <Swiper
                modules={[Autoplay, Navigation, Pagination, EffectFade]}
                effect="fade"
                fadeEffect={{
                    crossFade: true
                }}
                slidesPerView={1}
                loop={slides.length > 1}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    waitForTransition: true
                }}
                navigation
                pagination={{ clickable: true }}
                className="destination-swiper"
            >
                {slides.map((destination) => (
                    <SwiperSlide key={destination.id}>
                        <div className="destination-slide">

                            <img
                                src={`${BASE_URL}${destination.image.image_url}`}
                                alt={destination.image.alt_text || destination.name}
                                className="destination-slide-image"
                            />

                            <div className="destination-slide-overlay">
                                <div className="destination-slide-content">

                                    <span className="destination-location">
                                        {destination.city}, {destination.country}
                                    </span>

                                    <h1>{destination.name}</h1>

                                    <h3>{destination.nickname}</h3>

                                    <p>
                                        {destination.description}
                                    </p>

                                    <Link
                                        to="/packages"
                                        className="destination-explore-btn"
                                    >
                                        Explore Packages
                                    </Link>

                                </div>
                            </div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </section>
    );
};

export default DestinationSlider;
