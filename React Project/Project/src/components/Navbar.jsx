
import { useContext, useEffect, useState } from "react";
import UserContext from "./UserContext";
import LogoBG from "../assets/logo.png";
import "../css/style2.css";
import { NavLink, useLocation } from "react-router-dom";
import { logoutUser } from "../utils/authUtils";

export default function Navbar() {
    const user = useContext(UserContext);
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);

    const access_token = localStorage.getItem("access_token");
    const userName = localStorage.getItem("name") || "Guest";
    const role = localStorage.getItem("role");

    const closeMenu = () => setMenuOpen(false);

    const onLogOut = () => {
        closeMenu();
        logoutUser();
    };

    useEffect(() => {
        if (location.pathname !== "/consultant/addnew") {
            user.setConsultants(null);
        }

        closeMenu();
    }, [location.pathname]);

    const navClass = ({ isActive }) =>
        `trv-nav-link ${isActive ? "active" : ""}`;

    const packageIsActive =
        location.pathname.startsWith("/packages") ||
        location.pathname.startsWith("/customer/packages") ||
        location.pathname.startsWith("/agent/packages") ||
        location.pathname.startsWith("/consultant/packages");

    return (
        <header className="trv-navbar-wrapper">
            <nav className="trv-navbar">
                <div className="trv-navbar-container">

                    {/* Brand */}
                    <NavLink
                        to="/"
                        className="trv-navbar-brand"
                        onClick={closeMenu}
                    >
                        <img src={LogoBG} alt="Trivo World" />
                        <span>
                            Trivo <strong>World</strong>
                        </span>
                    </NavLink>

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        className={`trv-navbar-toggle ${menuOpen ? "open" : ""}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    {/* Navigation */}
                    <div
                        className={`trv-navbar-menu ${menuOpen ? "show" : ""}`}
                    >
                        <div className="trv-navbar-links">

                            <NavLink
                                to="/"
                                end
                                className={navClass}
                                onClick={closeMenu}
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/packages"
                                className={`trv-nav-link ${packageIsActive ? "active" : ""}`}
                                onClick={closeMenu}
                            >
                                Packages
                            </NavLink>

                            {/* Customer navigation */}
                            {role === "customer" && (
                                <NavLink
                                    to="/customer/mybooking"
                                    className={navClass}
                                    onClick={closeMenu}
                                >
                                    My Bookings
                                </NavLink>
                            )}

                            {/* Agent navigation */}
                            {role === "agent" && (
                                <>
                                    <NavLink
                                        to="/package/add"
                                        className={navClass}
                                        onClick={closeMenu}
                                    >
                                        Add Package
                                    </NavLink>

                                    <NavLink
                                        to="/agent/allBookings"
                                        className={navClass}
                                        onClick={closeMenu}
                                    >
                                        All Bookings
                                    </NavLink>

                                    <NavLink
                                        to="/agent/users"
                                        className={navClass}
                                        onClick={closeMenu}
                                    >
                                        Users
                                    </NavLink>
                                </>
                            )}

                            <NavLink
                                to="/contact"
                                className={navClass}
                                onClick={closeMenu}
                            >
                                Contact
                            </NavLink>

                            <NavLink
                                to="/about"
                                className={navClass}
                                onClick={closeMenu}
                            >
                                About
                            </NavLink>
                        </div>

                        {/* Account actions */}
                        <div className="trv-navbar-account">

                            {!access_token ? (
                                <NavLink
                                    to="/login"
                                    className="trv-login-btn"
                                    onClick={closeMenu}
                                >
                                    Login
                                    <i className="bi bi-arrow-right"></i>
                                </NavLink>
                            ) : (
                                <>
                                    <NavLink
                                        to="/profile"
                                        className="trv-profile-link"
                                        onClick={closeMenu}
                                    >
                                        <span className="trv-profile-avatar">
                                            {userName.charAt(0).toUpperCase()}
                                        </span>
                                        <span className="trv-profile-name">
                                            {userName}
                                        </span>
                                    </NavLink>

                                    <button
                                        type="button"
                                        className="trv-logout-btn"
                                        onClick={onLogOut}
                                    >
                                        <i className="bi bi-box-arrow-right"></i>
                                        Logout
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
