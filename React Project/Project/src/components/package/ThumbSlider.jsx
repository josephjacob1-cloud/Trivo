
import { useState } from "react";
import { BASE_URL } from "../../api/api";

export default function ThumbSlider({ destination }) {
    const [showImageModal, setShowImageModal] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const allDestinationImages = destination?.flatMap((dest) =>
        (dest.images || []).map((img) => ({
            ...img,
            destinationName: dest.name
        }))
    ) || [];

    const openImage = (index) => {
        setSelectedImageIndex(index);
        setShowImageModal(true);
    };

    const closeImage = () => setShowImageModal(false);

    const showPrevious = () => {
        setSelectedImageIndex((prev) => Math.max(0, prev - 1));
    };

    const showNext = () => {
        setSelectedImageIndex((prev) =>
            Math.min(allDestinationImages.length - 1, prev + 1)
        );
    };

    const selectedImage = allDestinationImages[selectedImageIndex];

    return (
        <section className="trv-gallery-section">
            <div className="trv-gallery-heading">
                <span className="trv-section-eyebrow">EXPLORE THE DESTINATION</span>
                <h3 className="trv-gallery-title">Gallery</h3>
            </div>

            {destination?.map((dest) => {
                const destinationImages = dest.images || [];

                return (
                    <div className="trv-gallery-group" key={dest.id}>
                        <h5 className="trv-gallery-destination">
                            {dest.name}
                            <span>{destinationImages.length} Photos</span>
                        </h5>

                        {destinationImages.length > 0 ? (
                            <div className="trv-gallery-grid">
                                {destinationImages.map((img) => {
                                    const imageIndex = allDestinationImages.findIndex(
                                        (item) =>
                                            item.id === img.id &&
                                            item.destinationName === dest.name
                                    );

                                    return (
                                        <button
                                            type="button"
                                            key={img.id}
                                            className="trv-gallery-image-button"
                                            onClick={() => openImage(imageIndex)}
                                            aria-label={`View image of ${dest.name}`}
                                        >
                                            <img
                                                src={`${BASE_URL}${img.image_url}`}
                                                alt={img.alt_text || dest.name}
                                                className="trv-gallery-image"
                                                loading="lazy"
                                            />
                                            <span className="trv-gallery-zoom">
                                                <i className="bi bi-arrows-fullscreen"></i>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="trv-gallery-empty">
                                No images available for this destination.
                            </p>
                        )}
                    </div>
                );
            })}

            {showImageModal && selectedImage && (
                <div
                    className="trv-gallery-lightbox"
                    onClick={closeImage}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Destination image viewer"
                >
                    <button
                        type="button"
                        className="trv-lightbox-close"
                        onClick={closeImage}
                        aria-label="Close image viewer"
                    >
                        &times;
                    </button>

                    <div
                        className="trv-lightbox-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="trv-lightbox-header">
                            <h5>{selectedImage.destinationName}</h5>
                            <span>
                                {selectedImageIndex + 1} / {allDestinationImages.length}
                            </span>
                        </div>

                        <div className="trv-lightbox-image-wrapper">
                            <button
                                type="button"
                                className="trv-lightbox-nav trv-lightbox-prev"
                                onClick={showPrevious}
                                disabled={selectedImageIndex === 0}
                                aria-label="Previous image"
                            >
                                &#10094;
                            </button>

                            <img
                                src={`${BASE_URL}${selectedImage.image_url}`}
                                alt={selectedImage.alt_text || selectedImage.destinationName}
                                className="trv-lightbox-image"
                            />

                            <button
                                type="button"
                                className="trv-lightbox-nav trv-lightbox-next"
                                onClick={showNext}
                                disabled={
                                    selectedImageIndex === allDestinationImages.length - 1
                                }
                                aria-label="Next image"
                            >
                                &#10095;
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
