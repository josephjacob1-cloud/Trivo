import '../css/style.css'
import image1 from '../assets/slider/image1.jpg'
import image2 from '../assets/slider/image2.jpg'
import image3 from '../assets/slider/image3.jpg'

import Effel from '../assets/places/eiffel-tower-paris.jpg'
import Burj from '../assets/places/burj-khalifa-exterior.jpg'
import Taj from '../assets/places/taj-mahal.jpg'
import Opera from '../assets/places/sydney-opera-house-harbour-bridge.jpg'
import Everest from '../assets/places/mount-everest.jpg'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getLatestPackagesAndReviews } from '../api/packageApi'
import { BASE_URL } from '../api/api'

export default function Home() {
    const navigate = useNavigate()
    const [packages, setPackages] = useState([])
    const [reviews, setReviews] = useState([])
    const loadPackagesandReviews = async () => {
        try {
            const data = await getLatestPackagesAndReviews()
            const review = data.reviews
            const packs = data.packages
            setPackages(packs)
            setReviews(review)
            console.log(JSON.stringify(packages), JSON.stringify(reviews))
        } catch (error) {
            console.log(error)
        }

    }
    useEffect(() => {
        loadPackagesandReviews()
    }, [])
    const truncateSentences = (text, count = 2) => {
        if (!text) return "";

        // const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
        const sentences = text.split(" ")
        return sentences.length > count
            ? sentences.slice(0, count).join(" ") + " ...... "
            : text;
    };
    return (<>
        <div>
            <div id="simpleSlider" className="carousel slide" data-bs-ride="carousel">

                {/* Images Container */}
                <div className="carousel-inner">

                    {/* Slide 1 */}
                    <div className="carousel-item active">
                        <img
                            src={image1}
                            className="d-block w-100"
                            alt="Beach"
                        />
                    </div>

                    {/* Slide 2 */}
                    <div className="carousel-item">
                        <img
                            src={image2}
                            className="d-block w-100"
                            alt="Mountains"
                        />
                    </div>

                    {/* Slide 3 */}
                    <div className="carousel-item">
                        <img
                            src={image3}
                            className="d-block w-100"
                            alt="City"
                        />
                    </div>

                </div>

                {/* Left Arrow */}
                <button className="carousel-control-prev" type="button" data-bs-target="#simpleSlider" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                </button>

                {/* Right Arrow */}
                <button className="carousel-control-next" type="button" data-bs-target="#simpleSlider" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                </button>

            </div>
            <div className='container '>
                <div className='row'>
                    {
                        packages.map((p) => (
                            <div key={p} className="col-sm-3 placeCard" style={{ cursor: 'pointer' }} onClick={(e) => navigate(`/packages/view/${p.id}`)}>
                                <img src={`${BASE_URL}${p.coverImage}`} alt={p.name} className='placeImg' />
                                <div className="placeCardText">
                                    <p className='pTitleTxt'>{p.name}</p>
                                    <p className='pLocTxr'>{p.city} | {p.country} | {p.category}</p>
                                </div>

                            </div>
                        ))
                    }
                </div>
                

                <p className="h5 reviewHead">Review Highlights</p>
                <div className='row'>
                    {
                        reviews.map((r) => (
                            <div className="col-sm-3 reviewCard p-3 " key={r}
                                >
                    <p className='h6 fw-bold' onClick={(e) => (navigate(`/packages/view/${r.package_id}#reviews`) )} style={{cursor:'pointer'}} >
                        <img className='' src={`${BASE_URL}${r.coverImage}`}
                            style={{ border: '1px solid #CCC', padding: '2px', marginRight: '4px', width: '50px', height: '50px', borderRadius: '25px' }} />
                        {r.packageName}
                        
                        </p>
                        
                    <p className=''><span style={{fontSize:'20px', color:'#'}}><i class="bi bi-chat-right-quote"></i> </span>
                    {truncateSentences(r.review, 20)}</p>
                    <div className='color-red reviewStar d-flex justify-content-between align-items-center'>
                        <span>
                            <span style={{fontWeight:'bold'}}>{r.userName}<small></small></span><br />
                        <span className="text-warning">
                            {"★".repeat(r.rating)}
                            {"☆".repeat(5 - r.rating)}
                            <span style={{ fontSize: '12px', fontWeight: 'bold' }}> ({r.rating}/5)</span>
                        </span>
                        </span>
                        <span className='' style={{ fontSize: '12px' }}>{new Date(r.date).toLocaleDateString().toLowerCase()}</span>
                    </div>
                </div>
                ))
                    }
            </div>
            

        </div>

    </div >
    </>)
}