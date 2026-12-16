
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getDestinationCategory,
    addDestination,
    updateDestination
} from "../../api/destinationApi";
import UserContext from "../UserContext";
import "../../css/style2.css";

export default function DestinationCreate() {
    const [categories, setCategories] = useState([]);
    const [category_id, setSelectedCategory] = useState("");
    const [name, setName] = useState("");
    const [nickname, setNickName] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [description, setDescription] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const userData = useContext(UserContext);
    const navigate = useNavigate();

    const destination = userData.destination || {};
    const isEditMode = Boolean(destination.id);

    useEffect(() => {
        let mounted = true;

        const loadData = async () => {
            try {
                setLoading(true);
                const data = await getDestinationCategory();

                if (!mounted) return;

                setCategories(Array.isArray(data) ? data : []);

                if (destination.id) {
                    setName(destination.name || "");
                    setNickName(destination.nickname || "");
                    setCountry(destination.country || "");
                    setCity(destination.city || "");
                    setSelectedCategory(
                        destination.category_id != null
                            ? String(destination.category_id)
                            : ""
                    );
                    setDescription(destination.description || "");
                }
            } catch (error) {
                if (mounted) {
                    setMessage(error.message || "Unable to load destination categories.");
                    setMessageType("error");
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadData();

        return () => {
            mounted = false;
        };
    }, []);

    const resetForm = () => {
        setName("");
        setNickName("");
        setCountry("");
        setCity("");
        setSelectedCategory("");
        setDescription("");
        setMessage("");
        setMessageType("");
        userData.setDestination([]);
    };

    const validateForm = () => {
        const fields = [name, nickname, country, city, description];

        if (fields.some(field => !field.trim())) {
            setMessage("Please fill in all the required fields.");
            setMessageType("error");
            return false;
        }

        if (!category_id) {
            setMessage("Please select a destination category.");
            setMessageType("error");
            return false;
        }

        return true;
    };

    const handleAddDestination = async () => {
        setMessage("");

        if (!validateForm()) return;

        setSaving(true);

        try {
            if (isEditMode) {
                const fields = {};

                if (name.trim() !== (destination.name || "")) {
                    fields.name = name.trim();
                }

                if (nickname.trim() !== (destination.nickname || "")) {
                    fields.nickname = nickname.trim();
                }

                if (city.trim() !== (destination.city || "")) {
                    fields.city = city.trim();
                }

                if (country.trim() !== (destination.country || "")) {
                    fields.country = country.trim();
                }

                if (description.trim() !== (destination.description || "")) {
                    fields.description = description.trim();
                }

                if (category_id !== String(destination.category_id ?? "")) {
                    fields.category_id = category_id;
                }

                if (Object.keys(fields).length === 0) {
                    setMessage("No changes detected.");
                    setMessageType("info");
                    return;
                }

                const data = await updateDestination(destination.id, fields);

                setMessage(`Destination ${data.name} has been updated successfully.`);
                setMessageType("success");
            } else {
                const params = {
                    name: name.trim(),
                    nickname: nickname.trim(),
                    country: country.trim(),
                    city: city.trim(),
                    description: description.trim(),
                    category_id,
                    active: true
                };

                const data = await addDestination(params);

                setMessage(`Destination ${data.name} has been added successfully.`);
                setMessageType("success");
            }

            userData.setDestination([]);
            setName("");
            setNickName("");
            setCountry("");
            setCity("");
            setSelectedCategory("");
            setDescription("");

        } catch (error) {
            setMessage(
                error?.message || error || "Unable to save destination. Please try again."
            );
            setMessageType("error");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="trv-destination-create-page">
            <div className="trv-destination-create">

                <div className="trv-destination-create-header">
                    <span className="trv-destination-create-eyebrow">
                        DESTINATION MANAGEMENT
                    </span>

                    <h2>
                        {isEditMode ? "Update Destination" : "Add New Destination"}
                    </h2>

                    <p>
                        {isEditMode
                            ? "Make changes to the destination information."
                            : "Add a destination to your travel collection."}
                    </p>
                </div>

                {loading ? (
                    <div className="trv-destination-loading">
                        <span className="trv-spinner"></span>
                        <p>Loading destination categories...</p>
                    </div>
                ) : (
                    <div className="trv-destination-form">

                        <div className="trv-destination-form-grid">

                            <div className="trv-form-field">
                                <label htmlFor="destination-name">
                                    Destination Name <span>*</span>
                                </label>
                                <input
                                    id="destination-name"
                                    type="text"
                                    className="trv-form-control"
                                    placeholder="e.g. Munnar"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="trv-form-field">
                                <label htmlFor="destination-nickname">
                                    Nickname / Tagline <span>*</span>
                                </label>
                                <input
                                    id="destination-nickname"
                                    type="text"
                                    className="trv-form-control"
                                    placeholder="e.g. Kashmir of South India"
                                    value={nickname}
                                    onChange={(e) => setNickName(e.target.value)}
                                />
                            </div>

                            <div className="trv-form-field">
                                <label htmlFor="destination-country">
                                    Country <span>*</span>
                                </label>
                                <input
                                    id="destination-country"
                                    type="text"
                                    className="trv-form-control"
                                    placeholder="Enter country"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                />
                            </div>

                            <div className="trv-form-field">
                                <label htmlFor="destination-city">
                                    City <span>*</span>
                                </label>
                                <input
                                    id="destination-city"
                                    type="text"
                                    className="trv-form-control"
                                    placeholder="Enter city"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                />
                            </div>

                            <div className="trv-form-field trv-destination-category">
                                <label htmlFor="destination-category">
                                    Destination Category <span>*</span>
                                </label>
                                <select
                                    id="destination-category"
                                    className="trv-form-control"
                                    value={category_id}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    <option value="">Select a category</option>
                                    {categories.map(category => (
                                        <option
                                            key={category.id}
                                            value={String(category.id)}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="trv-form-field trv-destination-description">
                                <label htmlFor="destination-description">
                                    Description <span>*</span>
                                </label>
                                <textarea
                                    id="destination-description"
                                    className="trv-form-control"
                                    rows="5"
                                    placeholder="Write a short description about this destination..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                        </div>

                        {message && (
                            <div className={`trv-destination-message ${messageType}`}>
                                {message}
                            </div>
                        )}

                        <div className="trv-destination-form-actions">
                            <button
                                type="button"
                                className="trv-btn-secondary"
                                onClick={() => navigate("/package/adddestination/destinationlist")}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="trv-btn-primary"
                                onClick={handleAddDestination}
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : isEditMode
                                        ? "Update Destination"
                                        : "Add Destination"}
                            </button>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}
