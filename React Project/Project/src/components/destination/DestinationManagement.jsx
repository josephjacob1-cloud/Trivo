
import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "../../css/style2.css";

export default function DestinationManagement() {
    const navigate = useNavigate();

    return (
        <div className="trv-destination-management">

            <div className="trv-destination-management-header">

                <button
                    type="button"
                    className="trv-destination-back"
                    onClick={() => navigate("/package/add")}
                >
                    <i className="bi bi-arrow-left"></i>
                    <span>Back to Package Management</span>
                </button>

                <div className="trv-destination-management-title">
                    <span>PACKAGE MANAGEMENT</span>
                    <h2>Destination Management</h2>
                    <p>Create, update and manage your travel destinations.</p>
                </div>

            </div>

            <div className="trv-destination-management-tabs">
                <NavLink
                    to=""
                    end
                    className={({ isActive }) =>
                        `trv-destination-management-tab ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-plus-circle"></i>
                    Create Destination
                </NavLink>

                <NavLink
                    to="destinationlist"
                    className={({ isActive }) =>
                        `trv-destination-management-tab ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-geo-alt"></i>
                    Destination List
                </NavLink>
            </div>

            <div className="trv-destination-management-content">
                <Outlet />
            </div>

        </div>
    );
}
