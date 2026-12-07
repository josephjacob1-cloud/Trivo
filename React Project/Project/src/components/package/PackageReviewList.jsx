import { useEffect, useState } from "react";
import { getAllPackageReview, activatePackageReview, deactivatePackageReview } from "../../api/packageApi";
export default function PackageReviewList() {
    const [reviews, setReviews] = useState([]);
    const loadAllReviews = async () => {
        try {
            const response = await getAllPackageReview();
            setReviews(response);
            console.log("Reviews fetched successfully:", response);
        } catch (error) {
            console.error("Error fetching reviews:", error);
        }
    }
    const handleStatusChange = async (review) => {
        const newStatus = !review.active;
        let data;
        try {
            if (newStatus) {
                data = await activatePackageReview(review.id);
            } else {
                data = await deactivatePackageReview(review.id);
            }
            console.log(newStatus, data)

            setReviews(prev =>
                prev.map(item =>
                    item.id === review.id
                        ? { ...item, active: newStatus }
                        : item
                )
            );
            console.log("Review status updated successfully:", data);
        } catch (error) {
            console.error("Error updating review status:", error);
        }
    };

    useEffect(() => {
        loadAllReviews();
    }, []);
    return (<>
        <h3>Package Reviews</h3>

        <div>
            <table className="table table-striped table-bordered" style={{ width: '100%', fontSize: '12px' }}>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Review ID</th>
                        <th>Package ID</th>
                        <th>User</th>
                        <th>User ID</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map((review, i) => (
                        <tr key={review.id}>
                            <td>{i + 1}</td>
                            <td>{review.id}</td>
                            <td>{review.package_id}</td>
                            <td>{review.user_name}</td>
                            <td>{review.user_id}</td>
                            <td>{review.rating}</td>
                            <td>{review.review}</td>
                            <td>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={review.active}
                                            onChange={() => handleStatusChange(review)}
                                        />
                                        <span className="slider"></span>
                                    </label>

                                    <span>{review.active ? "Active" : "Inactive"}</span>
                                </div>

                                {/* <input type="checkbox" className="form-check-input"
                                    checked={review.active}
                                    onChange={() => handleStatusChange(review)} />
                                    {review.active ? "Active" : "Inactive"} */}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </>)
}