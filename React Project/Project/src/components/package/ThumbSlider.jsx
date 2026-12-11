import { useState } from "react";
import { BASE_URL } from "../../api/api"
export default function ThumbSlider({ destination }) {
    const [showImageModal, setShowImageModal] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const allDestinationImages = destination?.flatMap((dest) =>
        (dest.images || []).map((img) => ({
            ...img,
            destinationName: dest.name
        }))
    ) || [];
    return (<>
        <div className="">

            <p className="h4">Gallery</p>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>

                {destination?.map((dest) => (
                    <div key={dest.id} className="mb-3">
                        <h6>{dest.name}</h6>

                        {dest.images?.map((img) => {
                            const imageIndex = allDestinationImages.findIndex(
                                (item) => item.id === img.id
                            );

                            return (
                                <img
                                    key={img.id}
                                    src={`${BASE_URL}${img.image_url}`}
                                    alt={img.alt_text || dest.name}
                                    className="rounded-1 m-1 package-thumb-image"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => {
                                        setSelectedImageIndex(imageIndex);
                                        setShowImageModal(true);
                                    }}
                                />
                            );
                        })}
                    </div>
                ))}

            </div>
        </div>
        {showImageModal && allDestinationImages.length > 0 && (
            <div
                className="modal show d-block"
                tabIndex="-1"
                style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
                onClick={() => setShowImageModal(false)}
            >
                <div
                    className="modal-dialog modal-xl modal-dialog-centered"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="modal-content bg-dark text-white">

                        <div className="modal-header border-secondary">
                            <h5 className="modal-title">
                                {allDestinationImages[selectedImageIndex]?.destinationName}
                            </h5>

                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                onClick={() => setShowImageModal(false)}
                            />
                        </div>

                        <div className="modal-body text-center position-relative">

                            <img
                                src={`${BASE_URL}${allDestinationImages[selectedImageIndex].image_url}`}
                                alt={allDestinationImages[selectedImageIndex].alt_text || ""}
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "70vh",
                                    objectFit: "contain"
                                }}
                            />

                            <button
                                className="btn btn-light position-absolute top-50 start-0 translate-middle-y"
                                disabled={selectedImageIndex === 0}
                                onClick={() =>
                                    setSelectedImageIndex((prev) => prev - 1)
                                }
                            >
                                ❮
                            </button>

                            <button
                                className="btn btn-light position-absolute top-50 end-0 translate-middle-y"
                                disabled={selectedImageIndex === allDestinationImages.length - 1}
                                onClick={() =>
                                    setSelectedImageIndex((prev) => prev + 1)
                                }
                            >
                                ❯
                            </button>

                        </div>

                        <div className="modal-footer border-secondary justify-content-center">
                            {selectedImageIndex + 1} / {allDestinationImages.length}
                        </div>

                    </div>
                </div>
            </div>
        )}
    </>)
}