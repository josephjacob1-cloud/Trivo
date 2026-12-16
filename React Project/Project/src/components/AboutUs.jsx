
import React from "react";
import abt from "../assets/abt.jpg";
import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "🌍",
      title: "Amazing Destinations",
      description: "Discover beautiful places and memorable experiences around the world.",
    },
    {
      icon: "🛡️",
      title: "Trusted Service",
      description: "Travel with confidence through reliable support and guidance.",
    },
    {
      icon: "✈️",
      title: "Curated Packages",
      description: "Explore thoughtfully selected tours for different budgets and travel styles.",
    },
    {
      icon: "💬",
      title: "Personal Support",
      description: "Get assistance and guidance throughout your travel planning journey.",
    },
  ];

  return (
    <main className="trv-about">

      {/* Page heading */}
      <section className="trv-about-heading">
        <span className="trv-about-eyebrow">DISCOVER TRIVO WORLD</span>
        <h1>Travel Beyond the Ordinary</h1>
        <p>
          Explore the world with confidence. We make every journey memorable.
        </p>
      </section>

      {/* About content */}
      <section className="trv-about-main">
        <div className="trv-about-image">
          <img src={abt} alt="Discover the world with Trivo World" />
          <div className="trv-about-image-caption">
            <span>Explore more.</span>
            <strong>Experience more.</strong>
          </div>
        </div>

        <div className="trv-about-content">
          <span className="trv-about-eyebrow">WHO WE ARE</span>
          <h2>Your Trusted Travel Companion</h2>

          <p>
            <strong>Trivo World</strong> is your trusted travel partner,
            helping you discover amazing destinations, unique experiences,
            and unforgettable adventures around the globe.
          </p>

          <p>
            Whether you're planning a relaxing beach vacation, a thrilling
            mountain trek, a cultural heritage tour, or an international
            holiday, our platform connects you with carefully selected travel
            packages designed to suit every budget and travel style.
          </p>

          <p>
            Our mission is to make travel planning simple, enjoyable, and
            affordable through an easy-to-use booking platform and reliable
            travel information.
          </p>

          <button
            className="trv-about-button"
            onClick={() => navigate("/packages")}
          >
            Explore Packages <span>→</span>
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="trv-about-features">
        <div className="trv-about-features-heading">
          <span className="trv-about-eyebrow">THE TRIVO ADVANTAGE</span>
          <h2>Making Every Journey Special</h2>
          <p>Everything you need to plan your next memorable adventure.</p>
        </div>

        <div className="trv-about-features-grid">
          {features.map((feature, index) => (
            <div className="trv-about-feature" key={feature.title}>
              <div className="trv-about-feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
};

export default AboutUs;
