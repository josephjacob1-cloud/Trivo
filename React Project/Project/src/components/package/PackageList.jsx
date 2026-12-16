
import React, {
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import UserContext from "../UserContext";

import {
    getAllPackages,
    disablePackage,
    enablePackage,
    removePackage
} from "../../api/packageApi";

import { useNavigate } from "react-router-dom";
import "../../css/style2.css";

export default function PackageList() {

    const userData = useContext(UserContext);
    const navigate = useNavigate();

    const [packages, setPackages] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [updatingIds, setUpdatingIds] = useState([]);

    const loadPackages = useCallback(async () => {
        try {
            setLoading(true);
            setErrorMessage("");

            const data = await getAllPackages();
            setPackages(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error("Failed to load packages:", error);
            setErrorMessage("Unable to load packages. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPackages();
    }, [loadPackages]);

    const editPackage = (pack) => {
        userData.setSelectedPackage(pack);
        navigate("/package/add");
    };

    const handleStatusChange = async (id, currentStatus) => {
        try {
            setUpdatingIds(prev => [...prev, id]);

            if (currentStatus) {
                await disablePackage(id);
            } else {
                await enablePackage(id);
            }

            await loadPackages();

        } catch (error) {
            console.error("Failed to update package status:", error);
            setErrorMessage("Unable to update package status.");
        } finally {
            setUpdatingIds(prev => prev.filter(item => item !== id));
        }
    };

    const handleRemove = async (id) => {

        const confirmDelete = window.confirm(
            "Do you want to permanently remove this package?"
        );

        if (!confirmDelete) return;

        try {
            await removePackage(id);

            setPackages(prev =>
                prev.filter(pack => pack.id !== id)
            );

        } catch (error) {
            console.error("Failed to remove package:", error);
            setErrorMessage("Unable to remove this package.");
        }
    };

    const filteredPackages = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();

        if (!keyword) return packages;

        return packages.filter(pack => {
            const destinationNames = (pack.destination || [])
                .map(destination => destination.name || "")
                .join(" ");

            return [
                pack.packageName,
                pack.category,
                destinationNames
            ]
                .filter(Boolean)
                .some(value =>
                    String(value).toLowerCase().includes(keyword)
                );
        });
    }, [packages, searchTerm]);

    const activeCount = packages.filter(pack => pack.status).length;
    const inactiveCount = packages.length - activeCount;

    return (
        <div className="trv-package-list">

            {/* Header */}
            <div className="trv-package-list-header">
                <div>
                    <span className="trv-package-list-eyebrow">
                        PACKAGE MANAGEMENT
                    </span>

                    <h2>All Packages</h2>

                    <p>
                        Manage your tour packages, pricing and availability.
                    </p>
                </div>

                <button
                    type="button"
                    className="trv-package-create-button"
                    onClick={() => {
                        userData.setSelectedPackage(null);
                        navigate("/package/add");
                    }}
                >
                    <i className="bi bi-plus-lg"></i>
                    Create Package
                </button>
            </div>

            {/* Summary */}
            <div className="trv-package-list-summary">

                <div className="trv-package-summary-item">
                    <span>Total Packages</span>
                    <strong>{packages.length}</strong>
                </div>

                <div className="trv-package-summary-item">
                    <span>Active Packages</span>
                    <strong className="trv-package-active-number">
                        {activeCount}
                    </strong>
                </div>

                <div className="trv-package-summary-item">
                    <span>Inactive Packages</span>
                    <strong className="trv-package-inactive-number">
                        {inactiveCount}
                    </strong>
                </div>

            </div>

            {/* Search */}
            <div className="trv-package-list-toolbar">

                <div className="trv-package-search">
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search package, destination or category..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />

                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear search"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    )}
                </div>

                <span className="trv-package-result-count">
                    {filteredPackages.length} package(s)
                </span>

            </div>

            {/* Error */}
            {errorMessage && (
                <div className="trv-package-list-error">
                    <i className="bi bi-exclamation-circle"></i>
                    {errorMessage}

                    <button
                        type="button"
                        onClick={loadPackages}
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Table */}
            <div className="trv-package-table-container">

                {loading ? (
                    <div className="trv-package-list-loading">
                        <span className="trv-package-spinner"></span>
                        Loading packages...
                    </div>
                ) : filteredPackages.length > 0 ? (

                    <div className="trv-package-table-scroll">
                        <table className="trv-package-table">

                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Package</th>
                                    <th>Destination</th>
                                    <th>Category</th>
                                    <th>Duration</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredPackages.map((pack, index) => {

                                    const destinations = pack.destination || [];
                                    const firstDestination = destinations[0];

                                    const price = pack.price || {};

                                    return (
                                        <tr key={pack.id || index}>

                                            <td className="trv-package-row-number">
                                                {index + 1}
                                            </td>

                                            <td>
                                                <div className="trv-package-name-cell">
                                                    <strong>
                                                        {pack.packageName || "Untitled Package"}
                                                    </strong>

                                                    <span>
                                                        {String(pack.description || "")
                                                            .slice(0, 65)}
                                                        {String(pack.description || "").length > 65
                                                            ? "..."
                                                            : ""}
                                                    </span>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="trv-package-destination-cell">
                                                    <strong>
                                                        {firstDestination?.name || "Not specified"}
                                                    </strong>

                                                    <span>
                                                        {destinations.length > 1
                                                            ? `+${destinations.length - 1} more`
                                                            : firstDestination?.city || "—"}
                                                    </span>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="trv-package-category">
                                                    {pack.category || "—"}
                                                </span>
                                            </td>

                                            <td>
                                                {pack.days || "—"} Days
                                            </td>

                                            <td className="trv-package-price">
                                                {price.currency || ""}
                                                {" "}
                                                {price.original ?? "—"}
                                            </td>

                                            <td>
                                                <label className="trv-package-status-toggle">
                                                    <input
                                                        type="checkbox"
                                                        checked={!!pack.status}
                                                        disabled={updatingIds.includes(pack.id)}
                                                        onChange={() =>
                                                            handleStatusChange(
                                                                pack.id,
                                                                !!pack.status
                                                            )
                                                        }
                                                    />

                                                    <span className="trv-package-toggle-slider"></span>
                                                </label>

                                                <span className={`trv-package-status-text ${
                                                    pack.status ? "active" : "inactive"
                                                }`}>
                                                    {pack.status ? "Active" : "Inactive"}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="trv-package-actions">

                                                    <button
                                                        type="button"
                                                        className="trv-package-action-edit"
                                                        title="Edit package"
                                                        aria-label="Edit package"
                                                        onClick={() => editPackage(pack)}
                                                    >
                                                        <i className="bi bi-pencil-square"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="trv-package-action-delete"
                                                        title="Remove package"
                                                        aria-label="Remove package"
                                                        onClick={() => handleRemove(pack.id)}
                                                    >
                                                        <i className="bi bi-trash3"></i>
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>

                ) : (
                    <div className="trv-package-list-empty">
                        <i className="bi bi-box-seam"></i>

                        <h5>
                            {searchTerm
                                ? "No matching packages"
                                : "No packages available"}
                        </h5>

                        <p>
                            {searchTerm
                                ? "Try another search term."
                                : "Create your first package to get started."}
                        </p>
                    </div>
                )}

            </div>

        </div>
    );
}
