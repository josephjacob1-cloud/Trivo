import { useContext, useEffect, useState } from "react"
import UserContext from "../UserContext"
import '../../css/style.css'
import StarRating from "../StarRating";
import ThumbSlider from "./ThumbSlider";
import Itinerary from "./Itinerary";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../api/api";
import { getPackageById } from "../../api/packageApi";
import PackageViewReviews from "./PackageReviews";

export default function PackageView() {
    const { id } = useParams();
    console.log("Package ID:", id);
    const [pack, setPack] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const userData = useContext(UserContext);
    // const pack = useContext(UserContext).selectedPackage;
    // const IMG_PATH = "http://127.0.0.1:8000/";
    const navigate = useNavigate()
    const role = localStorage.getItem("role");
    const loadPackage = async (packageId) => {
        try {
            console.log("Fetching package:", packageId);

            const data = await getPackageById(packageId);

            console.log("Package API response:", data);

            setPack(data);

        } catch (error) {
            console.error("Package loading error:", error);
            setError(error.message || "Unable to load package");
            // navigate("/packages")
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        console.log("useEffect executed. ID:", id);

        if (id) {
            loadPackage(id);
        }
    }, [id]);
    if (loading) {
        return <p>Loading package details...</p>;
    }

    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    if (!pack) {
        return <p>Package not found.</p>;
    }
    return (<>
        
        <div>
            <div
                style={{
                    backgroundImage: `url("${BASE_URL.replace(/\/+$/, "")}/${(pack.coverImage || "").replace(/^\/+/, "")}")`,
                    width: "100%",
                    height: "400px",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}>
                <div className="container-fluild mx-4">
                    <div className="row">
                        <div className="col-sm-9 mt-2">
                            <p className="textHeadWhite" onClick={() => { navigate(-1) }}>
                                <i class="bi bi-box-arrow-left me-2"></i>
                                <span>Back to Packages</span></p>
                            <p style={{ visibility: pack.featured ? 'visible' : 'none', width: '120px' }} className="featuresDivItems">

                                <i className="bi bi-star-fill goldenStar"></i>
                                <span> Featured</span>                            </p>

                            <p className="h2 textHeadWhite">{pack.packageName}</p>
                            <p className="textHeadWhite">
                                <i className="bi bi-geo-alt"></i>
                                {pack.destination?.[0]?.city} | {pack.destination?.[0]?.country}
                            </p>
                            <p>
                                {/* <i className="bi bi-star"></i> */}
                                <StarRating rating={pack.rating}></StarRating>
                                <span className="textHeadWhite" >
                                    <span className="mx-2">{Number(pack.rating).toFixed(1)}</span>
                                    <span>|</span>
                                    <span className="mx-2 me-5">{pack.rating.totalReviews} Reviews</span>

                                    <span>{pack.bookingCount} Booked</span></span>
                            </p>
                            <div className="featuresDiv">
                                <p className="featuresDivItems"><i class="bi bi-calendar-week"> </i>
                                    <span>{pack.days}</span>
                                </p>
                                <p className="featuresDivItems"><i class="bi bi-people"></i>
                                    <span>Max {pack.maxGuests} Guests</span>
                                </p>
                                <p className="featuresDivItems"><i class="bi bi-person-standing"></i>
                                    <span>Age {pack.minimumAge} +</span>
                                </p>

                            </div>
                            <p className="text-white shadow fw-bold "
                                style={{ fontSize: '52px', textAlign: 'right', opacity: '0.7', fontStyle: 'italic' }}>{pack.slug}</p>
                        </div>
                        <div className="col-sm-3 priceCard">
                            <p className="discount">{pack.price.discount}% OFF</p>
                            <p className="origPrice"><strike>{pack.price.currency} {pack.price.original}</strike></p>
                            <p className="text-primary fs-4 fw-bold my-0">{pack.price.currency} {pack.price.offer}</p>
                            <p>Per person</p>
                            <p className="cancellationPolicy">

                                <i class="bi bi-clipboard-check colTeal me-2"></i>
                                {pack.cancellationPolicy}
                            </p>
                            <p>
                                <button className="btn btn-primary w-100 bgTeal mb-3 fw-bold " onClick={() => navigate(`/customer/booking/${pack.id}`)}
                                  disabled={role !== "customer"}
                                    >Book Now</button>

                                <button className="btn btn-white w-100 btn-outline-primary fw-bold " 
                                onClick={(e)=>{
                                    userData.setSelectedPackage(pack),
                                    navigate("/contact")
                                }}
                                disabled={role !== "customer"}
                                >Enquire Now</button>
                            </p>

                        </div>
                    </div>
                </div>
            </div>
            {/* -----------CONTENT PART */}
            <div className="container mt-4">
                <div className="row">
                    <div className="col-sm-9">
                        <p className="h4">About This Tour</p>
                        <p>{pack.description}</p>
                        <p className="h6 fw-bold mt-5">Tour Highlights</p>
                        <div style={{ display: 'flex' }}>
                            <div className="hilights">
                                <i class="bi bi-buildings-fill"></i><br />
                                <span>{pack.highlights[0]}</span>
                            </div>
                            <div className="hilights">
                                <i class="bi bi-cup-hot-fill"></i><br />
                                <span>{pack.highlights[1]}</span>
                            </div>
                            <div className="hilights">
                                <i class="bi bi-car-front-fill"></i><br />
                                <span>{pack.highlights[2]}</span>
                            </div>
                            <div className="hilights" style={{ display: pack.highlights[3] ? 'block' : 'none' }}>
                                <i class="bi bi-binoculars-fill"></i><br />
                                <span>{pack.highlights[3]}</span>
                            </div>
                            <div className="hilights" style={{ display: pack.highlights[4] ? 'block' : 'none' }}>
                                <i class="bi bi-eyeglasses"></i><br />
                                <span>{pack.highlights[4]}</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3 rounded-5 border border-gray-300 mt-4 mb-4">
                        <p className="h4 mt-4 mx-4">Quick Info</p>
                        <div className="qucickElmnts">
                            <i class="bi bi-geo-alt"></i>
                            <span>
                                <b>Meeting Point</b><br />
                                <span>{pack.meetingPoint}</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-flag"></i>
                            <span>
                                <b>Reporting Time</b><br />
                                <span>{pack.reportingTime}</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-tag"></i>
                            <span>
                                <b>Tour Type</b><br />
                                <span>{pack.tourType}</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-globe-central-south-asia"></i>
                            <span>
                                <b>Language</b><br />
                                <span>{pack.languages[0] ? pack.languages[0] : ''}{pack.languages[1] ? `, ${pack.languages[1]}` : ''}</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-people"></i>
                            <span>
                                <b>Maximum Guests</b><br />
                                <span>{pack.maxGuests} Guests</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-person-check-fill"></i>
                            <span>
                                <b>Minimum Age</b><br />
                                <span>{pack.minimumAge} Years</span>
                            </span>
                        </div>
                        <div className="qucickElmnts">
                            <i class="bi bi-car-front"></i>
                            <span>
                                <b>Transport</b><br />
                                <span>{pack.transport[0]?.type}</span>
                            </span>
                        </div>
                    </div>
                </div>

                <div>
                    <ThumbSlider destination={pack.destination}></ThumbSlider>
                </div>
            </div>
            <div>
                <Itinerary itinerary={pack.itinerary} inclusions={pack.inclusions} exclusions={pack.exclusions} ></Itinerary>
            </div>
            <div className="container mt-4">
                <PackageViewReviews
                    reviews={pack.review}
                    rating={pack.rating}
                    totalReviews={pack.totalReviews}
                />
            </div>

        </div>
    </>)
}
