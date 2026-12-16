
import React, { useContext, useEffect, useRef, useState } from "react";
import UserContext from "../UserContext";
import { useNavigate } from "react-router-dom";
import {
    getDestinationImageById,
    addDestinationImage,
    updateDestinationImage,
    deleteDestinationImage
} from "../../api/destinationImageApi";
import { BASE_URL } from "../../api/api";
import "../../css/style2.css";

export default function DestinationImages() {
    const userData = useContext(UserContext);
    const destination = userData.destination || {};
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [order, setOrder] = useState(1);
    const [isPrimary, setIsPrimary] = useState(false);
    const [collection, setCollection] = useState([]);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [mode, setMode] = useState("");
    const [imageID, setImageID] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [updatingID, setUpdatingID] = useState(null);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const fileInputRef = useRef(null);

    const loadDestinationImages = async () => {
        if (!destination.id) return;

        try {
            setLoading(true);
            const data = await getDestinationImageById(destination.id);
            const images = Array.isArray(data) ? data : [];

            setCollection(images);

            const maxOrder = images.length
                ? Math.max(...images.map(item => Number(item.display_order) || 0))
                : 0;

            setOrder(maxOrder + 1);
        } catch (error) {
            setMessage(error?.message || "Unable to load destination images.");
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDestinationImages();
    }, [destination.id]);

    useEffect(() => {
        return () => {
            if (preview?.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const resetData = () => {
        setMode("");
        setImageID(null);
        setName("");
        setIsPrimary(false);
        setImage(null);
        setPreview(null);
        setMessage("");
        setMessageType("");
        setSaving(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const startAddImage = () => {
        resetData();

        const maxOrder = collection.length
            ? Math.max(...collection.map(item => Number(item.display_order) || 0))
            : 0;

        setOrder(maxOrder + 1);
        setMode("new");
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setMessage("Please select a JPG, PNG or WebP image.");
            setMessageType("error");
            e.target.value = "";
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
        setMessage("");
        setMessageType("");
    };

    const getDataToEdit = (item) => {
        resetData();

        setMode("edit");
        setImageID(item.id);
        setName(item.alt_text || "");
        setIsPrimary(Boolean(item.is_primary));
        setOrder(item.display_order ?? 1);
        setPreview(`${BASE_URL}${item.image_url}`);
    };

    const handleDeleteImage = async (item) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.alt_text || "this image"}"?`
        );

        if (!confirmed) return;

        try {
            setUpdatingID(item.id);
            await deleteDestinationImage(item.id);

            setCollection(prev =>
                prev.filter(imageItem => imageItem.id !== item.id)
            );

            setMessage("Image deleted successfully.");
            setMessageType("success");

            if (imageID === item.id) {
                resetData();
            }
        } catch (error) {
            setMessage(error?.message || "Unable to delete image.");
            setMessageType("error");
        } finally {
            setUpdatingID(null);
        }
    };

    const handleAddImage = async () => {
        if (!name.trim()) {
            setMessage("Please enter an image name or description.");
            setMessageType("error");
            return;
        }

        if (!image && mode !== "edit") {
            setMessage("Please select an image.");
            setMessageType("error");
            return;
        }

        if (!Number.isInteger(Number(order)) || Number(order) < 0) {
            setMessage("Please enter a valid display order.");
            setMessageType("error");
            return;
        }

        if (!destination.id) {
            setMessage("Destination information is missing.");
            setMessageType("error");
            return;
        }

        try {
            setSaving(true);
            setMessage("");

            const formData = new FormData();
            formData.append("alt_text", name.trim());
            formData.append("is_primary", String(isPrimary));
            formData.append("destination_id", destination.id);
            formData.append("display_order", String(Number(order)));

            if (image instanceof File) {
                formData.append("image", image);
            }

            if (mode === "edit") {
                await updateDestinationImage(imageID, formData);
            } else {
                await addDestinationImage(formData);
            }

            resetData();
            await loadDestinationImages();

            setMessage(
                mode === "edit"
                    ? "Image updated successfully."
                    : "Image added successfully."
            );
            setMessageType("success");
        } catch (error) {
            setMessage(error?.message || "Unable to save image.");
            setMessageType("error");
        } finally {
            setSaving(false);
        }
    };

    if (!destination.id) {
        return (
            <div className="trv-destination-images-page">
                <div className="trv-image-empty">
                    <i className="bi bi-image"></i>
                    <h3>No destination selected</h3>
                    <p>Please select a destination from the destination list.</p>
                    <button
                        type="button"
                        className="trv-btn-primary"
                        onClick={() => navigate("/package/adddestination/destinationlist")}
                    >
                        Back to Destination List
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="trv-destination-images-page">

            <div className="trv-destination-images-header">
                <div>
                    <span className="trv-destination-images-eyebrow">
                        DESTINATION MANAGEMENT
                    </span>
                    <h2>Image Management</h2>
                    <p>Manage the photos displayed for this destination.</p>
                </div>

                <button
                    type="button"
                    className="trv-btn-secondary"
                    onClick={() => navigate("/package/adddestination/destinationlist")}
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Destinations
                </button>
            </div>

            <div className="trv-image-destination-info">
                <div className="trv-image-destination-icon">
                    <i className="bi bi-geo-alt"></i>
                </div>
                <div>
                    <span>Selected Destination</span>
                    <h3>{destination.name}</h3>
                    <p>
                        {[destination.city, destination.country]
                            .filter(Boolean)
                            .join(", ")}
                    </p>
                </div>
            </div>

            {message && (
                <div className={`trv-image-message ${messageType}`}>
                    {message}
                </div>
            )}

            <div className="trv-image-gallery-section">
                <div className="trv-image-gallery-heading">
                    <div>
                        <h3>Destination Images</h3>
                        <p>{collection.length} images available</p>
                    </div>

                    {!mode && (
                        <button
                            type="button"
                            className="trv-btn-primary"
                            onClick={startAddImage}
                        >
                            <i className="bi bi-plus-lg"></i>
                            Add Image
                        </button>
                    )}
                </div>

                {loading ? (
                    <div className="trv-image-loading">
                        <span className="trv-spinner"></span>
                        <p>Loading images...</p>
                    </div>
                ) : collection.length === 0 ? (
                    <div className="trv-image-empty">
                        <i className="bi bi-images"></i>
                        <h3>No images added yet</h3>
                        <p>Add destination photos to make this destination more attractive.</p>
                        {!mode && (
                            <button
                                type="button"
                                className="trv-btn-primary"
                                onClick={startAddImage}
                            >
                                Add First Image
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="trv-destination-image-grid">
                        {collection.map(item => (
                            <div className="trv-destination-image-item" key={item.id}>
                                <div className="trv-destination-image-frame">
                                    <img
                                        src={`${BASE_URL}${item.image_url}`}
                                        alt={item.alt_text || destination.name}
                                    />

                                    {item.is_primary && (
                                        <span className="trv-image-primary-label">
                                            <i className="bi bi-star-fill"></i>
                                            Primary
                                        </span>
                                    )}
                                </div>

                                <div className="trv-destination-image-details">
                                    <h4 title={item.alt_text}>
                                        {item.alt_text || "Untitled image"}
                                    </h4>
                                    <p>Display order: {item.display_order}</p>

                                    <div className="trv-destination-image-actions">
                                        <button
                                            type="button"
                                            onClick={() => getDataToEdit(item)}
                                            disabled={updatingID === item.id}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="delete"
                                            onClick={() => handleDeleteImage(item)}
                                            disabled={updatingID === item.id}
                                        >
                                            <i className="bi bi-trash3"></i>
                                            {updatingID === item.id ? "Deleting..." : "Delete"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {mode && (
                <div className="trv-image-form-section">
                    <div className="trv-image-form-heading">
                        <div>
                            <span>IMAGE DETAILS</span>
                            <h3>{mode === "edit" ? "Update Image" : "Add New Image"}</h3>
                        </div>

                        <button
                            type="button"
                            className="trv-image-close"
                            onClick={resetData}
                            aria-label="Close image form"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    </div>

                    <div className="trv-image-form-grid">

                        <div className="trv-image-upload-area">
                            <label htmlFor="destination-image-upload">
                                Upload Image {mode !== "edit" && <span>*</span>}
                            </label>

                            <input
                                ref={fileInputRef}
                                id="destination-image-upload"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="trv-form-control"
                            />

                            <p className="trv-image-upload-hint">
                                Supported formats: JPG, PNG and WebP.
                                {mode === "edit" && " Leave empty to keep the current image."}
                            </p>
                        </div>

                        <div className="trv-image-preview-area">
                            <label>Image Preview</label>
                            {preview ? (
                                <img src={preview} alt="Destination preview" />
                            ) : (
                                <div className="trv-image-preview-placeholder">
                                    <i className="bi bi-image"></i>
                                    <span>Image preview will appear here</span>
                                </div>
                            )}
                        </div>

                        <div className="trv-form-field">
                            <label htmlFor="destination-image-name">
                                Image Name / Alt Text <span>*</span>
                            </label>
                            <input
                                id="destination-image-name"
                                type="text"
                                className="trv-form-control"
                                placeholder="Describe this image"
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>

                        <div className="trv-form-field">
                            <label htmlFor="destination-image-order">
                                Display Order <span>*</span>
                            </label>
                            <input
                                id="destination-image-order"
                                type="number"
                                min="0"
                                className="trv-form-control"
                                value={order}
                                onChange={e => setOrder(e.target.value)}
                            />
                        </div>

                        <div className="trv-image-primary-option">
                            <div>
                                <strong>Primary Image</strong>
                                <p>Use this as the main image for the destination.</p>
                            </div>

                            <label className="trv-image-checkbox">
                                <input
                                    type="checkbox"
                                    checked={isPrimary}
                                    onChange={e => setIsPrimary(e.target.checked)}
                                />
                                <span>Set as primary</span>
                            </label>
                        </div>

                    </div>

                    <div className="trv-image-form-actions">
                        <button
                            type="button"
                            className="trv-btn-secondary"
                            onClick={resetData}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            className="trv-btn-primary"
                            onClick={handleAddImage}
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : mode === "edit"
                                    ? "Update Image"
                                    : "Add Image"}
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}
