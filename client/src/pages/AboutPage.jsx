import React, { useEffect } from "react";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: "🥗",
    title: "Fresh Food",
    text: "Discover fresh, healthy and delicious food choices every day.",
  },
  {
    icon: "❤️",
    title: "Healthy Living",
    text: "We encourage healthy eating habits for a better lifestyle.",
  },
  {
    icon: "🌍",
    title: "Less Food Waste",
    text: "Our mission is to reduce food waste and create a better world.",
  },
  {
    icon: "🤝",
    title: "Community First",
    text: "Building a community where everyone gets access to good food.",
  },
];

function AboutPage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page">
      <Navbar />

      <style>{`

        .about-page {
          background: #100e11;
          color: white;
          min-height: 100vh;
          overflow-x: hidden;
          font-family: Arial, sans-serif;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-page img {
          display: block;
        }

        .about-label {
          color: #ff5555;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 4px;
          text-transform: uppercase;
        }

        /* HERO */

        .about-hero {
          min-height: 590px;
          padding: 85px 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;

          background:
            radial-gradient(circle at 80% 40%, #491b20, transparent 40%),
            #100e11;
        }

        .about-hero-content {
          max-width: 580px;
          animation: slideLeft 1s ease;
        }

        .about-hero h1 {
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.08;
          margin: 20px 0;
          font-weight: 800;
        }

        .about-hero h1 span,
        .section-title span,
        .story-content h2 span {
          color: #ff5555;
        }

        .about-hero p {
          color: #c4bfc2;
          font-size: 17px;
          line-height: 1.9;
          max-width: 520px;
        }

        .about-hero-image {
          width: 43%;
          max-width: 480px;
          height: 420px;
          object-fit: cover;
          border-radius: 28px;

          box-shadow: 0 20px 70px #ff333344;

          animation: floatImage 4s ease-in-out infinite;
        }

        .about-button {
          display: inline-block;
          margin-top: 25px;
          padding: 15px 32px;

          background: #ff5555;
          color: white;
          border-radius: 30px;
          text-decoration: none;
          font-weight: bold;

          transition: .3s;
        }

        .about-button:hover {
          background: white;
          color: #ff5555;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px #ff555544;
        }

        /* COMMON SECTIONS */

        .about-section {
          padding: 85px 8%;
          text-align: center;
        }

        .section-title {
          font-size: clamp(32px, 4vw, 46px);
          margin: 15px 0;
          font-weight: 800;
        }

        .section-description {
          color: #aaa;
          max-width: 680px;
          margin: 0 auto 45px;
          line-height: 1.8;
        }

        /* SCROLL ANIMATION */

        .about-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .about-reveal.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* OUR STORY */

        .story-container {
          display: flex;
          align-items: center;
          gap: 55px;
          text-align: left;
        }

        .story-image {
          width: 48%;
          height: 390px;
          object-fit: cover;
          border-radius: 25px;
          box-shadow: 0 15px 45px #000;

          transition: .5s;
        }

        .story-image:hover {
          transform: scale(1.03);
          box-shadow: 0 15px 45px #ff333333;
        }

        .story-content {
          flex: 1;
        }

        .story-content h2 {
          font-size: 38px;
          margin: 18px 0;
        }

        .story-content p {
          color: #bdb7ba;
          line-height: 1.9;
          font-size: 16px;
          margin-bottom: 15px;
        }

        /* FEATURES */

        .features-section {
          background:
            radial-gradient(circle at top, #35171d, transparent 65%),
            #171317;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px;
          margin-top: 50px;
        }

        .feature-card {
          position: relative;
          overflow: hidden;

          background: linear-gradient(145deg, #302127, #191519);

          padding: 40px 25px;
          border: 1px solid #493039;
          border-radius: 24px;
          text-align: center;

          transition: all .4s ease;
        }

        .feature-card::before {
          content: "";
          position: absolute;
          width: 130px;
          height: 130px;
          background: #ff5555;
          opacity: .07;
          border-radius: 50%;
          top: -65px;
          right: -65px;
          transition: .5s;
        }

        .feature-card:hover {
          transform: translateY(-12px);
          border-color: #ff5555;
          box-shadow: 0 15px 40px #ff333344;
        }

        .feature-card:hover::before {
          transform: scale(2);
        }

        .feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 85px;
          height: 85px;
          margin: 0 auto 25px;

          background: #ff55551a;
          border: 1px solid #ff555566;
          border-radius: 25px;

          font-size: 42px;
          transition: .4s ease;
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.12) rotate(-8deg);
          background: #ff5555;
          box-shadow: 0 8px 25px #ff555555;
        }

        .feature-card h3 {
          font-size: 21px;
          color: white;
          margin-bottom: 15px;
        }

        .feature-card p {
          color: #c1b8bd;
          font-size: 14px;
          line-height: 1.9;
        }

        /* MISSION & VISION */

        .mission-container {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
          margin-top: 45px;
        }

        .mission-card {
          padding: 40px;
          border-radius: 25px;
          text-align: left;

          background: linear-gradient(135deg, #291a20, #171317);
          border: 1px solid #493039;

          transition: .4s;
        }

        .mission-card:hover {
          transform: translateY(-10px);
          border-color: #ff5555;
          box-shadow: 0 15px 40px #ff333322;
        }

        .mission-card h3 {
          font-size: 28px;
          color: #ff5555;
          margin-bottom: 15px;
        }

        .mission-card p {
          color: #c2babe;
          line-height: 1.9;
        }

        .mission-icon {
          font-size: 42px;
          margin-bottom: 20px;
        }

        /* FOOTER */

        .about-footer {
          padding: 30px;
          background: #090809;
          text-align: center;
          color: #999;
          border-top: 1px solid #292329;
        }

        .about-footer span {
          color: #ff5555;
          font-weight: bold;
        }

        /* ANIMATIONS */

        @keyframes slideLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes floatImage {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-15px);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {

          .about-hero {
            flex-direction: column;
            text-align: center;
          }

          .about-hero p {
            margin-left: auto;
            margin-right: auto;
          }

          .about-hero-image {
            width: 100%;
            max-width: 550px;
          }

          .story-container {
            flex-direction: column;
          }

          .story-image {
            width: 100%;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

        }

        @media (max-width: 600px) {

          .about-hero {
            padding: 65px 6%;
          }

          .about-hero-image {
            height: 280px;
          }

          .about-section {
            padding: 65px 6%;
          }

          .features-grid,
          .mission-container {
            grid-template-columns: 1fr;
          }

          .story-content h2 {
            font-size: 30px;
          }

          .mission-card {
            padding: 28px;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .about-reveal,
          .about-hero-content,
          .about-hero-image {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* HERO SECTION */}

      <section className="about-hero">

        <div className="about-hero-content">

          <div className="about-label">
            Welcome to FoodSphere
          </div>

          <h1>
            Good Food.
            <br />
            Good Life.
            <br />
            <span>Better Future.</span>
          </h1>

          <p>
            FoodSphere is more than just a food platform.
            We believe in bringing people closer to delicious
            food, healthy lifestyles and a sustainable future.
          </p>

          <a href="#our-story" className="about-button">
            Discover Our Story →
          </a>

        </div>

        <img
          className="about-hero-image"
          src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
          alt="Fresh healthy food"
        />

      </section>

      {/* OUR STORY */}

      <section className="about-section" id="our-story">

        <div className="story-container about-reveal">

          <img
            className="story-image"
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85"
            alt="Healthy food bowl"
          />

          <div className="story-content">

            <div className="about-label">
              Who We Are
            </div>

            <h2>
              Our Story <span>Begins Here.</span>
            </h2>

            <p>
              FoodSphere was created with a simple idea:
              make good food accessible, encourage healthier
              choices and connect people through food.
            </p>

            <p>
              We bring together technology, food and community
              to create a better experience for everyone.
              Every meal is an opportunity to make a
              positive difference.
            </p>

            <p>
              Our journey is driven by passion, innovation
              and the belief that small changes can create
              a big impact.
            </p>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="about-section features-section">

        <div className="about-label">
          What Makes Us Special
        </div>

        <h2 className="section-title">
          Why Choose <span>FoodSphere?</span>
        </h2>

        <p className="section-description">
          We are committed to making food experiences smarter,
          healthier and more meaningful.
        </p>

        <div className="features-grid">

          {features.map((feature, index) => (

            <div
              className="feature-card about-reveal"
              key={index}
            >

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.text}</p>

            </div>

          ))}

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="about-section">

        <div className="about-label">
          Our Purpose
        </div>

        <h2 className="section-title">
          Mission & <span>Vision</span>
        </h2>

        <p className="section-description">
          Everything we do is guided by our purpose and
          our vision for a better food future.
        </p>

        <div className="mission-container">

          <div className="mission-card about-reveal">

            <div className="mission-icon">🎯</div>

            <h3>Our Mission</h3>

            <p>
              To make quality food more accessible, encourage
              healthy eating habits and reduce food waste
              through technology and community participation.
            </p>

          </div>

          <div className="mission-card about-reveal">

            <div className="mission-icon">🌟</div>

            <h3>Our Vision</h3>

            <p>
              To build a world where everyone can enjoy good
              food, make healthier choices and contribute
              to a sustainable food ecosystem.
            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="about-footer">

        © 2026 <span>FoodSphere</span>. All Rights Reserved.

      </footer>

    </div>
  );
}

export default AboutPage;