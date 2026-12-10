import '../../css/style.css'
// import image2 from '../../assets/slider/image2.jpg'
import { useContext, useEffect, useState } from 'react';
import UserContext from '../UserContext';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../../api/api';
import { getPackagesByRole } from '../../api/packageApi';
import PackageFilter from './PackageFilter';
export default function Packages() {


    const userData = useContext(UserContext)
    const [userRole, setUserRole] = useState(userData.userRole)
    // const packages = userData.places.slice(0, 12);
    const [packages, setPackages] = useState([])
    const navigate = useNavigate()
    // const role = localStorage.getItem("role");
    const [searchKey, setSearchKey] = useState("")
    const [destinationOptions, setDestinationOptions] = useState([]);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [filters, setFilters] = useState({
        keyword: "",
        destination_id: "",
        category: "",
        min_price: "",
        max_price: "",
        min_days: "",
        max_days: "",
        min_rating: ""
    });
    const [loading, setLoading] = useState(false);
    // const [destinationFilter, setDestinationFilter] = useState("");
    // const [durationFilter, setDurationFilter] = useState("");
    // const [budgetFilter, setBudgetFilter] = useState("");
    // const [sortBy, setSortBy] = useState("latest");

    // useEffect(() => {
    //     window.scrollTo(0, 0);
    //     handlePackages()
    // }, [])

    useEffect(() => {
        window.scrollTo(0, 0);

        const fetchPackages = async () => {
            // console.log("Current userRole:", userRole);

            try {

                const data = await getPackagesByRole(userRole);
                console.log("Packages received:", data);
                setPackages(data || []);

                const destinations = new Map();
                const categories = new Set();

                (data || []).forEach((p) => {
                    p.destination?.forEach((d) => {
                        destinations.set(d.id, d);
                    });

                    if (p.category) {
                        categories.add(p.category);
                    }
                });

                setDestinationOptions(Array.from(destinations.values()));
                setCategoryOptions(Array.from(categories));








            } catch (err) {
                console.error("Failed to fetch packages:", err.message);
            }
        };

        fetchPackages();
    }, [userRole]);

    const handlePackages = async () => {
        console.log("fetching DB")
        try {

            const data = await getPackagesByRole(userRole)
            setPackages(data)
            // userData.setPlaces(data)
            // packages = data;            
        } catch (err) {
            console.log(err.message);
        }
    };
    // Handle filter input changes
    const handleFilterChange = (e) => {

        const { name, value } = e.target;

        setFilters((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    // Apply filters
    const handleSearch = async () => {
        console.log("Selected filters:", filters);
        console.log("User role:", userRole);

        setLoading(true);

        try {
            const data = await getPackagesByRole(userRole, filters);
            console.log("Filtered packages:", data);
            setPackages(data || []);
        } catch (err) {
            console.error("Package filtering failed:", err);
            setPackages([]);
        } finally {
            setLoading(false);
        }
    };


    // Clear filters
    const handleClear = async () => {

        const emptyFilters = {
            keyword: "",
            destination_id: "",
            category: "",
            min_price: "",
            max_price: "",
            min_days: "",
            max_days: "",
            min_rating: ""
        };

        setFilters(emptyFilters);

        setLoading(true);

        try {

            const data = await getPackagesByRole(userRole);

            setPackages(data || []);

        } catch (err) {

            console.error("Failed to reset packages:", err);

            setPackages([]);

        } finally {
            setLoading(false);
        }
    };
    // const filteredPackages = packages.filter((p) => {
    //     const search = searchKey.toLowerCase().trim();

    //     return (
    //         p.packageName?.toLowerCase().includes(search) ||
    //         p.name?.toLowerCase().includes(search) ||
    //         p.category?.toLowerCase().includes(search) ||
    //         p.destination?.some((d) =>
    //             d.city?.toLowerCase().includes(search) ||
    //             d.country?.toLowerCase().includes(search)
    //         )
    //     );
    // });

    return (<>
        <div >


            {/* <div className='container '>
                <div className='row'>
                    <div className='col-sm-2'>
                        <div style={{ display: 'flex' }} className='align-items-center text-center'>
                            <i className="bi bi-geo-alt pkIcons"></i>
                            <div><span>Destination</span><br />
                                <select name="" id="">
                                    <option value="">South Africs</option>
                                    <option value="">Paris</option>
                                    <option value="">UAE</option>
                                    <option value="">Sydny</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-2'>
                        <div style={{ display: 'flex' }} className='align-items-center text-center'>
                            <i className="bi bi-clock pkIcons"></i>
                            <div><span>Duration</span><br />
                                <select name="" id="">
                                    <option value="">One Week</option>
                                    <option value="">Three Days</option>
                                    <option value="">One Day</option>
                                    <option value="">10 Days</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-2'>
                        <div style={{ display: 'flex' }} className='align-items-center text-center'>
                            <i className="bi bi-currency-dollar pkIcons"></i>
                            <div><span>Budget</span><br />
                                <select name="" id="">
                                    <option value="">0 - 10000</option>
                                    <option value="">10001-100000</option>
                                    <option value="">100000 and </option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-2'>
                        <div style={{ display: 'flex' }} className='align-items-center text-center'>
                            <i className="bi bi-sun pkIcons"></i>
                            <div><span>Travel Type</span><br />
                                <select name="" id="">
                                    <option value="">Car</option>
                                    <option value="">Bus</option>
                                    <option value="">Flight</option>
                                    <option value="">Treking</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-2'>
                        <div style={{ display: 'flex' }} className='align-items-center text-center'>
                            <i className="bi bi-sort-down pkIcons"></i>
                            <div><span>SOry by</span><br />
                                <select name="" id="">
                                    <option value="">Latest</option>
                                    <option value="">Popular</option>
                                    <option value="">Low to High</option>
                                    <option value="">High to Low</option>
                                </select>
                            </div>
                        </div>
                    </div>

                </div>

            </div> */}
            <div className='container '>
                <PackageFilter
                    filters={filters}
                    onFilterChange={(name, value) =>
                        setFilters(prev => ({
                            ...prev,
                            [name]: value
                        }))
                    }
                    onSearch={handleSearch}
                    onClear={handleClear}
                    destinations={destinationOptions}
                    categories={categoryOptions}
                    loading={loading}
                />
            </div>
            <div className='container'>
                <div className='container'>
                    <div className='row' style={{ display: 'flex', flexWrap: 'wrap' }}>

                        {packages.length > 0 ? (
                            packages.map((p) => (
                                <Card
                                    key={p.id}
                                    pack={p}
                                    path={BASE_URL}
                                // select={userData.setSelectedPackage}
                                />
                            ))
                        ) : (
                            <div className="col-12 text-center py-5">
                                <h5>No packages found</h5>
                                <p className="text-muted">
                                    Try searching with another package name or destination.
                                </p>
                            </div>
                        )}

                    </div>
                </div>
            </div>

        </div>
    </>)
}
function Card({ pack, path }) {
    const navigate = useNavigate()
    const coverImage = pack.coverImage
        ? `${path.replace(/\/+$/, "")}/${pack.coverImage.replace(/^\/+/, "")}`
        : ""
    return <div className="col-sm-3 placeCard" onClick={(e) => {
        // select(pack);
        navigate("/packages/view/" + pack.id)
    }}>
        <img src={coverImage} alt={pack.packageName} className='placeImg' />
        <div className="placeCardText">
            <p className='pTitleTxt'>{pack.packageName}</p>
            <p className='pLocTxr'>
                {pack.destination?.length > 0
                    ? `${pack.destination[0].city} | ${pack.destination[0].country}`
                    : "Destination not specified"}
            </p>
        </div>
    </div>

}