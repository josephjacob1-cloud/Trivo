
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
        } catch (err) {
            setError(err?.message || "Unable to load destinations.");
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
                prev.map(item =>
                    item.id === id
                        ? { ...item, active: isActive }
                        : item
                )
            );

            setMessage(
                `Destination successfully ${isActive ? "activated" : "deactivated"}.`
            );
        } catch (err) {
            setMessage(err?.message || "Unable to update destination status.");
        } finally {
            setUpdatingIds(prev => prev.filter(item => item !== id));
        }
    };

    const filteredDestinations = destinations.filter(item => {
        const search = searchTerm.toLowerCase();

        return (
            (item.name || "").toLowerCase().includes(search) ||
            (item.city || "").toLowerCase().includes(search) ||
            (item.country || "").toLowerCase().includes(search) ||
            (item.category || "").toLowerCase().includes(search)
        );
    });

    const activeCount = destinations.filter(item => item.active).length;
    const inactiveCount = destinations.length - activeCount;

    return (
        <div className="trv-destination-list">

            {/* Header */}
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

            {/* Summary */}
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

            {/* Table */}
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

                {loading ? (
                    <div className="trv-destination-list-loading">
                        <span className="trv-spinner"></span>
                        <p>Loading destinations...</p>
                    </div>
                ) : error ? (
                    <div className="trv-destination-list-error">
                        <span>{error}</span>
                        <button type="button" onClick={getDestinations}>
                            Retry
                        </button>
                    </div>
                ) : filteredDestinations.length === 0 ? (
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
                        <table className="consultantTable trv-destination-table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Destination</th>
                                    <th>Location</th>
                                    <th>Category</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredDestinations.map((destination, index) => (
                                    <Details
                                        key={destination.id}
                                        des={destination}
                                        id={index + 1}
                                        setDestination={setDestination}
                                        navigate={navigate}
                                        onStatusChange={handleStatusChange}
                                        updating={updatingIds.includes(destination.id)}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

function Details({
    des,
    id,
    navigate,
    setDestination,
    onStatusChange,
    updating
}) {
    const userData = useContext(UserContext);

    return (
        <tr>
            <td>{id}</td>

            <td>
                <div className="trv-destination-name">
                    <strong>{des.name}</strong>
                    {des.nickname && <span>{des.nickname}</span>}
                </div>
            </td>

            <td>
                <div className="trv-destination-location">
                    <strong>{des.city}</strong>
                    <span>{des.country}</span>
                </div>
            </td>

            <td>
                <span className="trv-destination-category-tag">
                    {des.category || "—"}
                </span>
            </td>

            <td>
                <span
                    className="trv-destination-description-text"
                    title={des.description || ""}
                >
                    {des.description || "—"}
                </span>
            </td>

            <td>
                <span className={`trv-destination-status ${
                    des.active ? "active" : "inactive"
                }`}>
                    {des.active ? "Active" : "Inactive"}
                </span>
            </td>

            <td>
                <div className="trv-destination-actions">
                    <button
                        type="button"
                        title="Manage destination images"
                        onClick={() => {
                            userData.setDestination(des);
                            navigate("/package/adddestination/imageDestination");
                        }}
                    >
                        <i className="bi bi-images"></i>
                    </button>

                    <button
                        type="button"
                        title="Edit destination"
                        onClick={() => {
                            setDestination(prev => prev);
                            userData.setDestination(des);
                            navigate("/package/adddestination");
                        }}
                    >
                        <i className="bi bi-pencil-square"></i>
                    </button>

                    <label className="trv-destination-toggle">
                        <input
                            type="checkbox"
                            checked={Boolean(des.active)}
                            disabled={updating}
                            onChange={e =>
                                onStatusChange(des.id, e.target.checked)
                            }
                        />
                        <span className="trv-destination-toggle-track"></span>
                    </label>
                </div>
            </td>
        </tr>
    );
}
