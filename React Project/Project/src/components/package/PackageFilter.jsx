
import React, { useState } from "react";
import "../../css/style2.css";

export default function PackageFilter({
    filters,
    onFilterChange,
    onSearch,
    onClear,
    destinations = [],
    categories = [],
    loading = false
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange(name, value);
    };

    return (
        <section className="trv-package-filter-section">
            <div className="trv-package-filter">

                {/* Compact Filter Header */}
                <button
                    type="button"
                    className={`trv-filter-toggle ${isExpanded ? "expanded" : ""}`}
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-expanded={isExpanded}
                    aria-controls="trv-filter-content"
                >
                    <span className="trv-filter-toggle-left">
                        <span className="trv-filter-toggle-icon">
                            <i className="bi bi-sliders"></i>
                        </span>

                        <span className="trv-filter-toggle-text">
                            <strong>Search Packages</strong>
                            <small>
                                Find tours by destination, price and duration
                            </small>
                        </span>
                    </span>

                    <span className="trv-filter-toggle-right">
                        <span className="trv-filter-toggle-label">
                            {isExpanded ? "Hide Filters" : "Show Filters"}
                        </span>
                        <i className={`bi ${isExpanded ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                    </span>
                </button>

                {/* Expandable Filter Content */}
                {isExpanded && (
                    <div
                        className="trv-filter-content"
                        id="trv-filter-content"
                    >
                        <div className="trv-filter-heading">
                            <div>
                                <span className="trv-filter-eyebrow">
                                    PLAN YOUR NEXT JOURNEY
                                </span>
                                <h2>Find Your Perfect Tour</h2>
                                <p>
                                    Explore destinations and discover a holiday
                                    that matches your interests and budget.
                                </p>
                            </div>

                            <span className="trv-filter-heading-icon">
                                <i className="bi bi-globe-asia-australia"></i>
                            </span>
                        </div>

                        <div className="trv-filter-main-grid">

                            <div className="trv-filter-field trv-filter-keyword">
                                <label htmlFor="filter-keyword">Search</label>
                                <div className="trv-filter-input-icon">
                                    <i className="bi bi-search"></i>
                                    <input
                                        id="filter-keyword"
                                        type="search"
                                        name="keyword"
                                        placeholder="Search package or destination"
                                        value={filters.keyword}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="trv-filter-field">
                                <label htmlFor="filter-destination">Destination</label>
                                <select
                                    id="filter-destination"
                                    name="destination_id"
                                    value={filters.destination_id}
                                    onChange={handleChange}
                                >
                                    <option value="">All destinations</option>
                                    {destinations.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.city || d.name}
                                            {d.country ? `, ${d.country}` : ""}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="trv-filter-field">
                                <label htmlFor="filter-category">Category</label>
                                <select
                                    id="filter-category"
                                    name="category"
                                    value={filters.category}
                                    onChange={handleChange}
                                >
                                    <option value="">All categories</option>
                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="trv-filter-field">
                                <label htmlFor="filter-rating">Minimum Rating</label>
                                <select
                                    id="filter-rating"
                                    name="min_rating"
                                    value={filters.min_rating}
                                    onChange={handleChange}
                                >
                                    <option value="">Any rating</option>
                                    <option value="3">3+ Stars</option>
                                    <option value="3.5">3.5+ Stars</option>
                                    <option value="4">4+ Stars</option>
                                    <option value="4.5">4.5+ Stars</option>
                                    <option value="5">5 Stars</option>
                                </select>
                            </div>

                        </div>

                        <div className="trv-filter-divider"></div>

                        <div className="trv-filter-bottom">

                            <div className="trv-filter-group">
                                <span className="trv-filter-group-title">
                                    <i className="bi bi-currency-rupee"></i>
                                    Price Range
                                </span>

                                <div className="trv-filter-range">
                                    <input
                                        type="number"
                                        name="min_price"
                                        placeholder="Min price"
                                        min="0"
                                        value={filters.min_price}
                                        onChange={handleChange}
                                        aria-label="Minimum price"
                                    />
                                    <span>to</span>
                                    <input
                                        type="number"
                                        name="max_price"
                                        placeholder="Max price"
                                        min="0"
                                        value={filters.max_price}
                                        onChange={handleChange}
                                        aria-label="Maximum price"
                                    />
                                </div>
                            </div>

                            <div className="trv-filter-group">
                                <span className="trv-filter-group-title">
                                    <i className="bi bi-calendar3"></i>
                                    Duration
                                </span>

                                <div className="trv-filter-range">
                                    <input
                                        type="number"
                                        name="min_days"
                                        placeholder="Min days"
                                        min="1"
                                        value={filters.min_days}
                                        onChange={handleChange}
                                        aria-label="Minimum duration in days"
                                    />
                                    <span>to</span>
                                    <input
                                        type="number"
                                        name="max_days"
                                        placeholder="Max days"
                                        min="1"
                                        value={filters.max_days}
                                        onChange={handleChange}
                                        aria-label="Maximum duration in days"
                                    />
                                </div>
                            </div>

                            <div className="trv-filter-actions">
                                <button
                                    type="button"
                                    className="trv-filter-search-btn"
                                    onClick={onSearch}
                                    disabled={loading}
                                >
                                    <i className="bi bi-search"></i>
                                    {loading ? "Searching..." : "Search Packages"}
                                </button>

                                <button
                                    type="button"
                                    className="trv-filter-clear-btn"
                                    onClick={onClear}
                                    disabled={loading}
                                >
                                    <i className="bi bi-arrow-counterclockwise"></i>
                                    Reset
                                </button>
                            </div>

                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}
