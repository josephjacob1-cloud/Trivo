
import React from "react";
import '../../css/style.css'

export default function PackageFilter({
    filters,
    onFilterChange,
    onSearch,
    onClear,
    destinations = [],
    categories = [],
    loading = false
}) {

    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange(name, value);
    };

    return (
        <section className="container my-4">

            <div className="package-filter">

                {/* Heading */}
                <div className="package-filter-header">
                    <div>
                        <span className="filter-subtitle">
                            FIND YOUR NEXT ADVENTURE
                        </span>

                        <h3>Explore Tour Packages</h3>

                        <p>
                            Discover your perfect holiday with our curated
                            travel experiences.
                        </p>
                    </div>
                </div>

                {/* Keyword */}
                <div className="row g-3 align-items-end">

                    <div className="col-lg-4 col-md-">
                        <label className="form-label">
                            Search destination or package
                        </label>

                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-search"></i>
                            </span>

                            <input
                                type="search"
                                name="keyword"
                                className="form-control"
                                placeholder="Where would you like to go?"
                                value={filters.keyword}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Destination
                        </label>

                        <select
                            className="form-select"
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

                    {/* Category */}
                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Category
                        </label>

                        <select
                            className="form-select"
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

                    {/* Rating */}
                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Minimum Rating
                        </label>

                        <select
                            className="form-select"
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

                    {/* Price */}
                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Minimum Price (₹)
                        </label>

                        <input
                            type="number"
                            name="min_price"
                            className="form-control"
                            placeholder="Min price"
                            min="0"
                            value={filters.min_price}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Maximum Price (₹)
                        </label>

                        <input
                            type="number"
                            name="max_price"
                            className="form-control"
                            placeholder="Max price"
                            min="0"
                            value={filters.max_price}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Duration */}
                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Minimum Duration
                        </label>

                        <input
                            type="number"
                            name="min_days"
                            className="form-control"
                            placeholder="Min days"
                            min="1"
                            value={filters.min_days}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <label className="form-label">
                            Maximum Duration
                        </label>

                        <input
                            type="number"
                            name="max_days"
                            className="form-control"
                            placeholder="Max days"
                            min="1"
                            value={filters.max_days}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="col-lg-3 col-md-6 d-flex gap-2">

                        <button
                            type="button"
                            className="btn package-search-btn flex-grow-1"
                            onClick={onSearch}
                            disabled={loading}
                        >
                            <i className="bi bi-search me-2"></i>
                            Search
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={onClear}
                            disabled={loading}
                        >
                            Clear
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}
