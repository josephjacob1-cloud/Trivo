
import '../../css/style.css';
import '../../css/style2.css';

import { useContext, useEffect, useState } from 'react';
import UserContext from '../UserContext';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../../api/api';
import { getPackagesByRole } from '../../api/packageApi';
import PackageFilter from './PackageFilter';

export default function Packages() {
    const userData = useContext(UserContext);
    const userRole = userData.userRole;

    const [packages, setPackages] = useState([]);
    const [destinationOptions, setDestinationOptions] = useState([]);
    const [categoryOptions, setCategoryOptions] = useState([]);

    const [filters, setFilters] = useState({
        keyword: '',
        destination_id: '',
        category: '',
        min_price: '',
        max_price: '',
        min_days: '',
        max_days: '',
        min_rating: ''
    });

    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Fetch packages whenever the user role changes
    useEffect(() => {
        window.scrollTo(0, 0);

        const fetchPackages = async () => {
            setLoading(true);

            try {
                const data = await getPackagesByRole(userRole);
                const packageList = data || [];

                setPackages(packageList);

                // Build filter options from the returned packages
                const destinations = new Map();
                const categories = new Set();

                packageList.forEach((pack) => {
                    pack.destination?.forEach((destination) => {
                        destinations.set(destination.id, destination);
                    });

                    if (pack.category) {
                        categories.add(pack.category);
                    }
                });

                setDestinationOptions(Array.from(destinations.values()));
                setCategoryOptions(Array.from(categories));

            } catch (err) {
                console.error('Failed to fetch packages:', err);
                setPackages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPackages();
    }, [userRole]);

    // Update filter values
    const handleFilterChange = (name, value) => {
        setFilters((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Apply filters
    const handleSearch = async () => {
        setLoading(true);

        try {
            const data = await getPackagesByRole(userRole, filters);
            setPackages(data || []);
        } catch (err) {
            console.error('Package filtering failed:', err);
            setPackages([]);
        } finally {
            setLoading(false);
        }
    };

    // Clear filters
    const handleClear = async () => {
        const emptyFilters = {
            keyword: '',
            destination_id: '',
            category: '',
            min_price: '',
            max_price: '',
            min_days: '',
            max_days: '',
            min_rating: ''
        };

        setFilters(emptyFilters);
        setLoading(true);

        try {
            const data = await getPackagesByRole(userRole);
            setPackages(data || []);
        } catch (err) {
            console.error('Failed to reset packages:', err);
            setPackages([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="trv-packages-page">

            {/* Page heading */}
            <section className="trv-packages-heading">
                <div className="container">
                    <span className="trv-packages-eyebrow">
                        EXPLORE THE WORLD
                    </span>

                    <h1>Find Your Next Adventure</h1>

                    <p>
                        Discover exciting destinations and carefully planned
                        travel experiences.
                    </p>
                </div>
            </section>

            {/* Package filters */}
            <section className="trv-packages-filter-section">
                <div className="container">
                    <PackageFilter
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onSearch={handleSearch}
                        onClear={handleClear}
                        destinations={destinationOptions}
                        categories={categoryOptions}
                        loading={loading}
                    />
                </div>
            </section>

            {/* Package listing */}
            <section className="trv-packages-list-section">
                <div className="container">

                    <div className="trv-packages-list-heading">
                        <div>
                            <span className="trv-packages-eyebrow">
                                OUR COLLECTION
                            </span>
                            <h2>Explore Packages</h2>
                        </div>

                        {!loading && (
                            <span className="trv-packages-count">
                                {packages.length} {packages.length === 1
                                    ? 'package'
                                    : 'packages'}
                            </span>
                        )}
                    </div>

                    {loading ? (
                        <div className="trv-packages-message">
                            <div className="trv-packages-loader"></div>
                            <p>Finding the best packages for you...</p>
                        </div>
                    ) : packages.length > 0 ? (
                        <div className="trv-packages-grid">
                            {packages.map((pack) => (
                                <PackageItem
                                    key={pack.id}
                                    pack={pack}
                                    path={BASE_URL}
                                    onClick={() =>
                                        navigate(`/packages/view/${pack.id}`)
                                    }
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="trv-packages-empty">
                            <div className="trv-packages-empty-icon">
                                <i className="bi bi-compass"></i>
                            </div>

                            <h3>No packages found</h3>

                            <p>
                                We couldn't find any packages matching your
                                search. Try changing your filters.
                            </p>

                            <button
                                type="button"
                                onClick={handleClear}
                                className="trv-packages-reset-btn"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                </div>
            </section>

        </main>
    );
}

function PackageItem({ pack, path, onClick }) {
    const coverImage = pack.coverImage
        ? `${path.replace(/\/+$/, '')}/${pack.coverImage.replace(/^\/+/, '')}`
        : '';

    const packageName = pack.packageName || pack.name || 'Travel Package';

    const destinationText = pack.destination?.length > 0
        ? `${pack.destination[0].city || ''}${pack.destination[0].country
            ? `, ${pack.destination[0].country}`
            : ''}`
        : 'Destination not specified';

    return (
        <article
            className="trv-package-item"
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onClick();
                }
            }}
        >
            <div className="trv-package-image-wrapper">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={packageName}
                        className="trv-package-image"
                        loading="lazy"
                    />
                ) : (
                    <div className="trv-package-image-placeholder">
                        <i className="bi bi-image"></i>
                    </div>
                )}

                <span className="trv-package-category">
                    {pack.category || 'Travel'}
                </span>
            </div>

            <div className="trv-package-content">
                <p className="trv-package-location">
                    <i className="bi bi-geo-alt"></i>
                    {destinationText}
                </p>

                <h3>{packageName}</h3>

                <div className="trv-package-meta">
                    {pack.days && (
                        <span>
                            <i className="bi bi-clock"></i>
                            {pack.days} Days
                        </span>
                    )}

                    {pack.rating && (
                        <span>
                            <i className="bi bi-star-fill"></i>
                            {pack.rating}
                        </span>
                    )}
                </div>

                <div className="trv-package-bottom">
                    {pack.price != null && (
                        <p className="trv-package-price">
                            <span>Starting from</span>
                            <strong>
                                ₹{Number(pack.price.offer).toLocaleString('en-IN')}
                            </strong>
                        </p>
                    )}

                    <span className="trv-package-explore">
                        Explore <i className="bi bi-arrow-right"></i>
                    </span>
                </div>
            </div>
        </article>
    );
}
