import React, { useContext, useEffect, useState } from "react";
import { submitContact } from "../../api/customerApi";
import { getUserProfile } from "../../api/authAPI";
import UserContext from "../UserContext"

const ContactUs = () => {
  console.log("contact US page")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [serverMessage, setServerMessage] = useState("");
  const userData = useContext(UserContext);
  const [pack, setPack] = useState(userData.selectedPackage)
  const [package_id, setPackage_id] = useState(null)
  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("Form submitted");
    setPackage_id(pack ? pack.id : null)
    const params = { name, email, phone, subject, message, package_id }
    console.log("Contact form data:", params);
    try {
      const data = await submitContact(params);
      console.log("API response:", data);
      resetForm()
      setServerMessage("Submitted Successfully");
      setTimeout(() => {
        setServerMessage("")
      }, 3000)
    } catch (error) {
      console.error("Contact API error:", error);
      setServerMessage("Error : " + error)
      setTimeout(() => {
        setServerMessage("")
      }, 3000)
    }
  }
  const fetchUser = async () => {
    const userID = localStorage.getItem("userID");
    console.log(" user id : " + userID)
    if (userID != null) {
      const data = await getUserProfile(userID);
      console.log("User Profile:---", data);
      setName(data.name)
      setEmail(data.email)
      setPhone(data.phone)
    }
  }
  const resetForm = () => {
    setSubject("")
    setMessage("")
    setPack(null)
    userData.setSelectedPackage(null)
  }
  useEffect(() => {
    fetchUser()
    return()=>{
      userData.setSelectedPackage(null)
    }
  }, [])
  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold " style={{ color: 'teal' }}>Contact Us</h2>
          <p className="lead text-muted">
            We'd love to hear from you. Get in touch with Trivo World.
          </p>
        </div>

        <div className="row">

          {/* Contact Information */}
          <div className="col-lg-5 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body p-4">

                <h4 className="mb-4">Get In Touch</h4>

                <div className="mb-4">
                  <h6 className="" style={{ color: 'teal' }}>📍 Address</h6>
                  <p className="text-muted mb-0">
                    Trivo World Travels<br />
                    Thrissur, Kerala<br />
                    India - 680001
                  </p>
                </div>

                <div className="mb-4">
                  <h6 className="" style={{ color: 'teal' }}>📞 Phone</h6>
                  <p className="text-muted mb-0">
                    +91 98765 43210
                  </p>
                </div>

                <div className="mb-4">
                  <h6 className="" style={{ color: 'teal' }}>✉ Email</h6>
                  <p className="text-muted mb-0">
                    info@trivoworld.com
                  </p>
                </div>

                <div>
                  <h6 className="" style={{ color: 'teal' }}>🕒 Office Hours</h6>
                  <p className="text-muted mb-0">
                    Monday - Saturday<br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card shadow border-0">
              <div className="card-body p-4">

                <h4 className="mb-4">Send a Message</h4>

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  {pack && (
                    <div className="mb-3">
                      <label className="form-label">
                        Selected Package to Enquire
                      </label>
                      <input                        
                        className="form-control"                        
                        value={pack.name}
                        disabled                        
                      />
                    </div>
                  )}
                  <div className="mb-3">
                    <label className="form-label">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Write your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn text-white px-4"
                    style={{ backgroundColor: 'teal' }}
                  >
                    Send Message
                  </button>
                  {serverMessage && (
                    <span className="alert ">
                      {serverMessage}
                    </span>
                  )}
                </form>

              </div>
            </div>
          </div>

        </div>

        {/* Google Map Placeholder */}
        <div className="mt-5">
          <div className="card border-0 shadow">
            <div className="card-body p-0">

              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Thrissur,Kerala&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;