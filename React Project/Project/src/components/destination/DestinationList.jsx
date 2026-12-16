
import React, { useContext, useEffect, useState, useCallback } from "react";
import UserContext from "../UserContext";
import { useNavigate } from "react-router-dom";
import {
    getAllDestinations,
    deactivateDestination,
    activateDestination
} from "../../api/destinationApi";
import "../../css/style2.css";

export default function DestinationList() {
    const userData = useContext(UserContext);
    const navigate = useNavigate();

    const [destinations, setDestination] = useState([]);
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingIds, setUpdatingIds] = useState([]);

    const getDestinations = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllDestinations(false);
            setDestination(Array.isArray(data) ? data : []);
        } catch (error) {
            setError(error?.message || "Unable to load destinations.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getDestinations();
    }, [getDestinations]);

    const handleStatusChange = async (id, isActive) => {
        setMessage("");
        setUpdatingIds(prev => [...prev, id]);

        try {
            if (isActive) {
                await activateDestination(id);
            } else {
                await deactivateDestination(id);
            }

            setDestination(prev =>
                prev.map(destination =>
                    destination.id === id
                        ? { ...destination, active: isActive }
                        : destination
                )
            );

            setMessage(
                `Destination successfully ${isActive ? "activated" : "deactivated"}.`
            );
        } catch (error) {
            setMessage(
                error?.message || "Unable to update destination status."
            );
        } finally {
            setUpdatingIds(prev => prev.filter(item => item !== id));
        }
    };

    const filteredDestinations = destinations.filter(destination => {
        const search = searchTerm.toLowerCase();

        return (
            (destination.name || "").toLowerCase().includes(search) ||
            (destination.city || "").toLowerCase().includes(search) ||
            (destination.country || "").toLowerCase().includes(search) ||
            (destination.category || "").toLowerCase().includes(search)
        );
    });

    const activeCount = destinations.filter(item => item.active).length;
    const inactiveCount = destinations.length - activeCount;

    return (
        <div className="trv-destination-list">

            <div className="trv-destination-list-header">
                <div>
                    <span className="trv-destination-list-eyebrow">
                        DESTINATION MANAGEMENT
                    </span>
                    <h2>Destinations</h2>
                    <p>Manage your travel destinations and their availability.</p>
                </div>

                <button
                    type="button"
                    className="trv-btn-primary"
                    onClick={() => {
                        userData.setDestination([]);
                        navigate("/package/adddestination");
                    }}
                >
                    <i className="bi bi-plus-lg"></i>
                    Add Destination
                </button>
            </div>

            <div className="trv-destination-summary">
                <div>
                    <span>Total Destinations</span>
                    <strong>{destinations.length}</strong>
                </div>
                <div>
                    <span>Active</span>
                    <strong className="trv-destination-active-count">
                        {activeCount}
                    </strong>
                </div>
                <div>
                    <span>Inactive</span>
                    <strong className="trv-destination-inactive-count">
                        {inactiveCount}
                    </strong>
                </div>
            </div>

            <div className="trv-destination-table-section">

                <div className="trv-destination-table-toolbar">
                    <div>
                        <h3>All Destinations</h3>
                        <p>{filteredDestinations.length} destinations found</p>
                    </div>

                    <div className="trv-destination-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search destinations..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {message && (
                    <div className="trv-destination-list-message">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="trv-destination-list-error">
                        <span>{error}</span>
                        <button type="button" onClick={getDestinations}>
                            Retry
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="trv-destination-list-loading">
                        <span className="trv-spinner"></span>
                        <p>Loading destinations...</p>
                    </div>
                ) : error ? null : filteredDestinations.length === 0 ? (
                    <div className="trv-destination-list-empty">
                        <i className="bi bi-geo-alt"></i>
                        <h4>No destinations found</h4>
                        <p>
                            {searchTerm
                                ? "Try another search term."
                                : "Add your first destination to get started."}
                        </p>
                    </div>
                ) : (
                    <div className="trv-destination-table-wrapper">
                        <table className="trv-destination-table">
                            <thead>
                                <tr>
                                    <th className="trv-destination-number">#</th>
                                    <th>Destination</th>
                                    <th>Location</th>
                                    <th>Category</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th className="trv-destination-actions-heading">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredDestinations.map((destination, index) => (
                                    <tr key={destination.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="trv-destination-name">
                                                <strong>{destination.name}</strong>
                                                {destination.nickname && (
                                                    <span>{destination.nickname}</span>
                                                )}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="trv-destination-location">
                                                <strong>{destination.city}</strong>
                                                <span>{destination.country}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="trv-destination-category-tag">
                                                {destination.category || "—"}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className="trv-destination-description-text"
                                                title={destination.description || ""}
                                            >
                                                {destination.description || "—"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`trv-destination-status ${
                                                destination.active ? "active" : "inactive"
                                            }`}>
                                                {destination.active ? "Active" : "Inactive"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="trv-destination-actions">

                                                <button
                                                    type="button"
                                                    title="Manage destination images"
                                                    aria-label="Manage destination images"
                                                    onClick={() => {
                                                        userData.setDestination(destination);
                                                        navigate("/package/adddestination/imageDestination");
                                                    }}
                                                >
                                                    <i className="bi bi-images"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Edit destination"
                                                    aria-label="Edit destination"
                                                    onClick={() => {
                                                        userData.setDestination(destination);
                                                        navigate("/package/adddestination");
                                                    }}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <label className="trv-destination-toggle">
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(destination.active)}
                                                        disabled={updatingIds.includes(destination.id)}
                                                        onChange={e =>
                                                            handleStatusChange(
                                                                destination.id,
                                                                e.target.checked
                                                            )
                                                        }
                                                    />
                                                    <span className="trv-destination-toggle-track"></span>
                                                </label>

                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
