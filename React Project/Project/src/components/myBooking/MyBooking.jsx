
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function MyBooking() {
  const tabs = [
    { label: "Tour Bookings", path: "", end: true },
    { label: "Enquiries", path: "enquiry" },
  ];

  return (
    <div className="trv-booking-management">

      {/* Page heading */}
      <div className="trv-booking-header">
        <div>
          <span className="trv-booking-eyebrow">
            BOOKING MANAGEMENT
          </span>
          <h2>Bookings & Enquiries</h2>
          <p>
            Manage customer tour bookings and travel enquiries.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="trv-booking-nav">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.path}
            end={tab.end}
            className={({ isActive }) =>
              `trv-booking-tab ${isActive ? "active" : ""}`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>

      {/* Nested pages */}
      <div className="trv-booking-content">
        <Outlet />
      </div>

    </div>
  );
}
