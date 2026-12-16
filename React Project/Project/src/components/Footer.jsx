
import { Link } from "react-router-dom";
import "../css/style2.css";

export default function Footer() {
  return (
    <footer className="trv-footer">
      <div className="trv-footer-container">
        <div className="trv-footer-main">
          <div className="trv-footer-brand">
            <Link to="/packages" className="trv-footer-logo">
              Trivo <span>World</span>
            </Link>
            <p>Discover more. Travel better.</p>
          </div>

          <nav className="trv-footer-links" aria-label="Footer navigation">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#support">Support</a>
          </nav>
        </div>

        <div className="trv-footer-bottom">
          <span>
            © {new Date().getFullYear()} Trivo World. All rights reserved.
          </span>
          <span>Made for journeys worth remembering.</span>
        </div>
      </div>
    </footer>
  );
}
