
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

import "../../css/style2.css";

export default function PackageManagement() {
  const tabs = [
    { label: "Create Package", path: "", end: true, icon: "bi-plus-circle" },
    { label: "Package List", path: "packagelist", icon: "bi-list-ul" },
    { label: "Reviews", path: "packagereviews", icon: "bi-star" }
  ];

  return (
    <div className="trv-package-management">

      <div className="trv-package-header">
        <div>
          <span className="trv-package-eyebrow">
            TRIVO WORLD / MANAGEMENT
          </span>

          <h2>Package Management</h2>

          <p>
            Create and manage tour packages, destinations and customer reviews.
          </p>
        </div>

        <NavLink
          to="/package/adddestination"
          replace
          className="trv-add-destination"
        >
          <i className="bi bi-geo-alt"></i>
          <span>Add Destination</span>
          <i className="bi bi-plus-lg"></i>
        </NavLink>
      </div>

      <div className="trv-package-navigation">

        <NavLink
          to="/packages"
          end
          replace
          className="trv-package-back"
        >
          <i className="bi bi-arrow-left"></i>
          <span>Back to Packages</span>
        </NavLink>

        <div className="trv-package-tabs">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.end}
              className={({ isActive }) =>
                `trv-package-tab ${isActive ? "active" : ""}`
              }
            >
              <i className={`bi ${tab.icon}`}></i>
              <span>{tab.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="trv-package-content">
        <Outlet />
      </div>

    </div>
  );
}
