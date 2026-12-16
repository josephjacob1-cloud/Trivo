
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function UserManagement() {
  const tabs = [
    { label: "Users", path: "", end: true },
    { label: "Customers", path: "customers" },
    { label: "Consultants", path: "consultants" },
    { label: "Restricted Users", path: "restrictedusers" },
  ];

  return (
    <div className="trv-user-management">

      <div className="trv-user-management-header">
        <div>
          <span className="trv-user-management-eyebrow">
            ADMINISTRATION
          </span>
          <h2>User Management</h2>
          <p>Manage customers, consultants and user access.</p>
        </div>
      </div>

      <nav className="trv-user-management-nav">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.path}
            end={tab.end}
            className={({ isActive }) =>
              `trv-user-management-tab ${isActive ? "active" : ""}`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>

      <div className="trv-user-management-content">
        <Outlet />
      </div>

    </div>
  );
}
