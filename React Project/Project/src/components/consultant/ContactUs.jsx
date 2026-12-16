
import React, { useContext, useEffect, useState } from "react";
import { submitContact } from "../../api/customerApi";
import { getUserProfile } from "../../api/authAPI";
import UserContext from "../UserContext";

const ContactUs = () => {
  const userData = useContext(UserContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [serverMessage, setServerMessage] = useState("");
  const [pack, setPack] = useState(userData.selectedPackage);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchUser = async () => {
    const userID = localStorage.getItem("userID");

    if (userID) {
      try {
        const data = await getUserProfile(userID);
        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
      } catch (error) {
        console.error("Unable to load user profile:", error);
      }
    }
  };

  const resetForm = () => {
    setSubject("");
    setMessage("");
    setPack(null);
    userData.setSelectedPackage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const params = {
      name,
      email,
      phone,
      subject,
      message,
      package_id: pack ? pack.id : null,
    };

    try {
      setIsSubmitting(true);
      setServerMessage("");

      await submitContact(params);

      resetForm();
      setServerMessage("Your message has been sent successfully.");
    } catch (error) {
      console.error("Contact API error:", error);
      setServerMessage("Unable to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchUser();

    return () => {
      userData.setSelectedPackage(null);
    };
  }, []);

  return (
    <main className="trv-contact">

      {/* Page heading */}
      <section className="trv-contact-heading">
        <span className="trv-contact-eyebrow">WE ARE HERE TO HELP</span>
        <h1>Let's Talk Travel</h1>
        <p>
          Have a question or planning your next adventure?
          We'd love to hear from you.
        </p>
      </section>

      {/* Main contact section */}
      <section className="trv-contact-main">

        {/* Contact information */}
        <aside className="trv-contact-info">
          <span className="trv-contact-eyebrow">GET IN TOUCH</span>
          <h2>We'd love to hear from you.</h2>
          <p className="trv-contact-info-intro">
            Reach out to us for travel enquiries, package information,
            or assistance with your next journey.
          </p>

          <div className="trv-contact-info-list">

            <div className="trv-contact-info-item">
              <div className="trv-contact-info-icon">⌖</div>
              <div>
                <h3>Our Office</h3>
                <p>
                  Trivo World Travels<br />
                  Thrissur, Kerala<br />
                  India - 680001
                </p>
              </div>
            </div>

            <div className="trv-contact-info-item">
              <div className="trv-contact-info-icon">☎</div>
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="trv-contact-info-item">
              <div className="trv-contact-info-icon">✉</div>
              <div>
                <h3>Email</h3>
                <p>info@trivoworld.com</p>
              </div>
            </div>

            <div className="trv-contact-info-item">
              <div className="trv-contact-info-icon">◷</div>
              <div>
                <h3>Office Hours</h3>
                <p>
                  Monday - Saturday<br />
                  9:00 AM - 6:00 PM
                </p>
              </div>
            </div>

          </div>

          <div className="trv-contact-info-note">
            <strong>Let's make your next trip unforgettable.</strong>
            <span>Tell us where you want to go. We'll help you get there.</span>
          </div>
        </aside>

        {/* Contact form */}
        <section className="trv-contact-form-section">
          <div className="trv-contact-form-heading">
            <h2>Send Us a Message</h2>
            <p>Fill in the details below and we'll get back to you.</p>
          </div>

          <form onSubmit={handleSubmit} className="trv-contact-form">

            <div className="trv-contact-form-row">
              <div className="trv-contact-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="trv-contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="trv-contact-field">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {pack && (
              <div className="trv-contact-field">
                <label htmlFor="contact-package">Selected Package</label>
                <input
                  id="contact-package"
                  type="text"
                  value={pack.name || pack.packageName || ""}
                  disabled
                />
                <span className="trv-contact-field-hint">
                  Your enquiry will be linked to this package.
                </span>
              </div>
            )}

            <div className="trv-contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="What is your enquiry about?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="trv-contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Tell us how we can help you..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {serverMessage && (
              <div
                className={`trv-contact-message ${
                  serverMessage.includes("successfully") ? "success" : "error"
                }`}
                role="status"
              >
                {serverMessage}
              </div>
            )}

            <button
              type="submit"
              className="trv-contact-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && <span> →</span>}
            </button>

          </form>
        </section>

      </section>

      {/* Map */}
      <section className="trv-contact-map-section">
        <div className="trv-contact-map-heading">
          <span className="trv-contact-eyebrow">FIND US</span>
          <h2>Visit Our Office</h2>
        </div>

        <div className="trv-contact-map">
          <iframe
            title="Trivo World Office Location"
            src="https://www.google.com/maps?q=Thrissur,Kerala&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </main>
  );
};

export default ContactUs;
