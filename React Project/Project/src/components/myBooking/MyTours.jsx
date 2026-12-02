import React, { useEffect, useState } from 'react'

import '../../css/style.css'
import { getCustomerBooking } from '../../api/customerApi'
import { getAllBookings } from '../../api/packageApi'
import { Outlet, useNavigate } from 'react-router-dom'

export default function MyTours() {
  const [bookings, setBookings] = useState([])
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
            <th>Travellers</th>
            <th>Amount</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Details</th>
            
          </tr>
          {
            (bookings || []).map((tour, i) => (
              <Details key={i} tour={tour} id={i + 1}  />
            ))
          }
        </table>
       
      </div>
    </div>
  )
}
function Details({ tour, id  }) {
  const navigate = useNavigate()
  const role = localStorage.getItem("role");
  const showPackage = async (id) => {
    console.log(id)
    navigate("/packages/view/" + tour.package_id)
  }
  return <>
    <tr >
      <td>{id}</td>
      <td onClick={(e) => showPackage(tour.package_id)} className='packageName'>{tour.package_name}</td>
      {
        role !== "customer" ? <td>{tour.userName}</td> : ""
      }
      <td>{tour.booking_number}</td>
      <td>{tour.travel_date}</td>
      <td style={{textAlign:'center'}}>{tour.number_of_adults + tour.number_of_children}</td>
      <td>{tour.total_amount}</td>
      <td>{tour.payment_status}</td>
      <td className={tour.status} style={{fontWeight:'bold'}}>{tour.status}</td>
      <td style={{textAlign:'center'}}><span onClick={(e) => (e.stopPropagation(), navigate("view/" + tour.id))}><i class="bi bi-arrow-right-square-fill " style={{fontSize:'16px', color:'teal'}}></i></span></td>
      {/* <td><button onClick={(e) => (e.stopPropagation(), navigate("view/" + tour.id))}>Details</button></td> */}
      
    </tr>

    <Outlet />
  </>
}
