
import React, { useEffect, useState } from "react";

import "../../css/style2.css";
import { getCustomerBooking } from "../../api/customerApi";
import { getAllBookings } from "../../api/packageApi";
import { Outlet, useNavigate } from "react-router-dom";

export default function MyTours() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = localStorage.getItem("role");

  const getBookings = async () => {
    try {
      setLoading(true);
      setError("");

      let data = [];

      if (role === "customer") {
        data = await getCustomerBooking();
      } else if (role === "agent") {
        data = await getAllBookings();
      }

      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Unable to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, [role]);

  return (
    <div className="trv-tours">

      <div className="trv-tours-header">
        <div>
          <span className="trv-tours-eyebrow">
            {role === "customer" ? "YOUR TRAVEL HISTORY" : "BOOKING MANAGEMENT"}
          </span>

          <h2>
            {role === "customer" ? "My Tour Bookings" : "All Bookings"}
          </h2>

          <p>
            {role === "customer"
              ? "View and manage your tour booking details."
              : "View and track customer tour bookings."}
          </p>
        </div>

        {!loading && !error && (
          <div className="trv-tours-count">
            <span>{bookings.length}</span>
            <small>Total Bookings</small>
          </div>
        )}
      </div>

      {loading ? (
        <div className="trv-tours-state">
          <div className="trv-tours-spinner"></div>
          <p>Loading bookings...</p>
        </div>
      ) : error ? (
        <div className="trv-tours-state trv-tours-error">
          <p>{error}</p>
          <button onClick={getBookings}>Try Again</button>
        </div>
      ) : bookings.length === 0 ? (
        <div className="trv-tours-state">
          <i className="bi bi-calendar2-x"></i>
          <h3>No bookings found</h3>
          <p>Your tour bookings will appear here.</p>
        </div>
      ) : (
        <div className="trv-tours-table-wrapper">
          <table className="trv-tours-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Package</th>

                {role !== "customer" && <th>Customer</th>}

                <th>Booking Number</th>
                <th>Travel Date</th>
                <th>Travellers</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((tour, index) => (
                <BookingRow
                  key={tour.id}
                  tour={tour}
                  index={index}
                  showCustomer={role !== "customer"}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Outlet />
    </div>
  );
}

function BookingRow({ tour, index, showCustomer }) {
  const navigate = useNavigate();

  const travellerCount =
    Number(tour.number_of_adults || 0) +
    Number(tour.number_of_children || 0);

  const statusClass = String(tour.status || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

  const paymentClass = String(tour.payment_status || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <tr>
      <td className="trv-tours-index">{index + 1}</td>

      <td>
        <button
          className="trv-tours-package"
          onClick={() => navigate(`/packages/view/${tour.package_id}`)}
        >
          {tour.package_name || "Package"}
          <i className="bi bi-box-arrow-up-right"></i>
        </button>
      </td>

      {showCustomer && (
        <td>{tour.userName || "—"}</td>
      )}

      <td className="trv-tours-booking-number">
        {tour.booking_number || "—"}
      </td>

      <td>{tour.travel_date || "—"}</td>

      <td className="trv-tours-center">{travellerCount}</td>

      <td className="trv-tours-amount">
        {tour.total_amount ?? "—"}
      </td>

      <td>
        <span className={`trv-tours-payment ${paymentClass}`}>
          {tour.payment_status || "—"}
        </span>
      </td>

      <td>
        <span className={`trv-tours-status ${statusClass}`}>
          {tour.status || "Unknown"}
        </span>
      </td>

      <td className="trv-tours-center">
        <button
          className="trv-tours-details"
          title="View booking details"
          onClick={() => navigate(`view/${tour.id}`)}
        >
          <i className="bi bi-arrow-right-circle"></i>
        </button>
      </td>
    </tr>
  );
}
