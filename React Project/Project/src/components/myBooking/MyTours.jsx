import React, { useEffect, useState } from 'react'

import '../../css/style.css'
import { getCustomerBooking } from '../../api/customerApi'
import { getAllBookings } from '../../api/packageApi'
import { Outlet, useNavigate } from 'react-router-dom'
import AddReview from '../package/AddReview'

export default function MyTours() {
  const [bookings, setBookings] = useState([])
  const navigate = useNavigate()
  const [reviewPackageId, setReviewPackageId] = useState(null);
  // setBookings(bookings_jsoc)
  const role = localStorage.getItem("role");
  const getBookings = async () => {
    let data = [];

    if (role === "customer") {
      data = await getCustomerBooking();
    }
    else if (role === "agent") {
      // Agent API will be connected here later
      data = await getAllBookings();
    }

    console.log("Booking data:", data);
    setBookings(data || []);
  }
  useEffect(() => {
    getBookings()
  }, [])
  const cleanKey = (key) => key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim();
  return (
    <div>

      <p className='h3'>{role === "customer" ? "My Tour Booking" : "All Bookings"}</p>
      <div>
        <table className='consultantTable'>
          <tr>
            <th>ID</th>
            <th>Package</th>
            {
              role !== "customer" ? <th>Customer</th> : ""
            }
            <th>Booking Number</th>
            <th>Date</th>
            <th>Adults</th>
            <th>Children</th>
            <th>Amount</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Details</th>
            <th>Review</th>
          </tr>
          {
            (bookings || []).map((tour, i) => (
              <Details key={i} tour={tour} id={i + 1} onAddReview={() => setReviewPackageId(tour.package_id)} />
            ))
          }
        </table>
        {reviewPackageId !== null && (
          <AddReview
            packageId={reviewPackageId}
            onClose={() => setReviewPackageId(null)}
            onSuccess={getBookings}
          />
        )}
      </div>
    </div>
  )
}
function Details({ tour, id, onAddReview  }) {
  const navigate = useNavigate()
  const role = localStorage.getItem("role");
  const showPackage = async (id) => {
    console.log(id)
    navigate("/packages/view/" + tour.package_id)
  }
  return <>
    <tr onClick={(e) => showPackage(tour.package_id)}>
      <td>{id}</td>
      <td>{tour.package_name}</td>
      {
        role !== "customer" ? <td>{tour.userName}</td> : ""
      }
      <td>{tour.booking_number}</td>
      <td>{tour.travel_date}</td>
      <td>{tour.number_of_adults}</td>
      <td>{tour.number_of_children}</td>
      <td>{tour.total_amount}</td>
      <td>{tour.payment_status}</td>
      <td>{tour.status}</td>
      <td><button onClick={(e) => (e.stopPropagation(), navigate("/myBooking/view/" + tour.id))}>Details</button></td>
      {role === "customer" && (
        <td onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={onAddReview}
          >
            Add Review
          </button>
        </td>
      )}
    </tr>

    <Outlet />
  </>
}
