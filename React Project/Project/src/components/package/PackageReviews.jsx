// import {deletePackageReviewId} from " ../../api/packageApi";
export default function PackageViewReviews({ reviews, rating, totalReviews, edit = null, deleteReview }) {

    
    return (
        <div className="mt-5 mb-5" id="reviews">

            <h4 className="fw-bold mb-4">{edit ? "Your" : "Customer"} Reviews</h4>

            {reviews && reviews.length > 0 ? (
                <>
                    <div className="mb-4">
                        <span className="fs-3 fw-bold">
                            {Number(rating || 0).toFixed(1)}
                        </span>

                        <span className="text-warning ms-2 fs-5">
                            {"★".repeat(Math.round(rating || 0))}
                        </span>

                        <span className="text-secondary ms-2">
                            ({totalReviews} Reviews)
                        </span>
                    </div>

                    <div className="row">
                        {reviews.map((item, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                                <div className="border rounded p-3 h-100">

                                    <div className="d-flex justify-content-between">
                                        <strong>{item.user}</strong>

                                        <span className="text-warning">
                                            {"★".repeat(item.rating)}
                                            {"☆".repeat(5 - item.rating)}
                                        </span>
                                    </div>

                                    <p className="mt-3 mb-2">
                                        {item.review || "No written comment"}
                                    </p>


                                    <div className="d-flex justify-content-between align-items-center">

                                        <small className="text-secondary">
                                            {item.created_at
                                                ? new Date(item.created_at).toLocaleDateString()
                                                : ""}
                                        </small>
                                        <span className="" style={{display: edit ? "block" : "none"}}>
                                            <span title='Edit' onClick={(e) => {
                                                edit(item);
                                            }}>
                                                <i className="bi bi-pencil-square text-info m-2"></i>
                                            </span>
                                            <span title='Delete'  onClick={(e)=>deleteReview(item.id)}><i className="bi bi-trash3-fill text-danger"></i></span>
                                        </span>

                                    </div>


                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center border rounded p-5">
                    <i className="bi bi-chat-square-text fs-1 text-secondary"></i>

                    <p className="mt-3 mb-0 text-secondary">
                        No reviews yet. Be the first to share your experience!
                    </p>
                </div>
            )}

        </div>
    );
}