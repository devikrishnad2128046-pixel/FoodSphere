import aboutBg from "../assets/images/about-bg.png";
import React, { useEffect, useState } from "react";

const features = [
  {
    icon: "🍔",
    title: "Smart Food Ordering",
    text: "Browse restaurants, explore food categories and order your favourite meals easily.",
  },
  {
    icon: "🥗",
    title: "Allergy Alert",
    text: "Get food allergy information and identify ingredients to make safer food choices.",
  },
  {
    icon: "♻️",
    title: "Food Rescue",
    text: "Reduce food waste by making surplus food available at affordable prices.",
  },
  {
    icon: "🚚",
    title: "Order Tracking",
    text: "Track your orders and receive updates about every stage of your food delivery.",
  },
  {
    icon: "🏨",
    title: "Vendor Management",
    text: "Help vendors manage restaurants, food items, prices, availability and customer orders.",
  },
  {
    icon: "⭐",
    title: "Ratings & Reviews",
    text: "Share your experience through ratings and reviews to help other customers.",
  },
];

const benefits = [
  {
    icon: "🥗",
    title: "Fresh Food",
    text: "Discover fresh, healthy and delicious food choices every day.",
  },
  {
    icon: "❤️",
    title: "Healthy Living",
    text: "Make informed food choices with allergy information and food details.",
  },
  {
    icon: "🌍",
    title: "Less Food Waste",
    text: "Our Food Rescue feature helps reduce food waste and supports sustainability.",
  },
  {
    icon: "🤝",
    title: "Easy Management",
    text: "Connect customers, vendors and administrators through one platform.",
  },
];

const journey = [
  {
    year: "01",
    title: "The Idea",
    text: "FoodSphere began with an idea to make food ordering and food management easier.",
  },
  {
    year: "02",
    title: "Smart Food Management",
    text: "We developed a platform connecting customers, vendors and administrators.",
  },
  {
    year: "03",
    title: "Introducing Smart Features",
    text: "Features like Allergy Alert and Food Rescue were introduced for a better experience.",
  },
  {
    year: "04",
    title: "A Better Food Future",
    text: "Our goal is to encourage smarter food choices and reduce unnecessary food waste.",
  },
];

const achievements = [
  { number: "03", label: "Connected Roles", icon: "👥" },
  { number: "06", label: "Core Features", icon: "✨" },
  { number: "02", label: "Special Features", icon: "🌟" },
  { number: "01", label: "Unified Platform", icon: "🌐" },
];

const values = [
  {
    icon: "💚",
    title: "Quality",
    text: "We focus on quality food experiences and useful food information.",
  },
  {
    icon: "🤝",
    title: "Trust",
    text: "We encourage transparent communication between customers and vendors.",
  },
  {
    icon: "💡",
    title: "Innovation",
    text: "We use smart technology to make food management easier.",
  },
  {
    icon: "🌱",
    title: "Sustainability",
    text: "We support responsible food choices and reducing food waste.",
  },
];

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Sample Customer",
    text: "FoodSphere brings food ordering and useful food information together in one convenient platform.",
    icon: "👨",
  },
  {
    name: "Sarah Williams",
    role: "Sample Customer",
    text: "The allergy information feature makes it easier to understand food ingredients before choosing a meal.",
    icon: "👩",
  },
  {
    name: "David Mathew",
    role: "Sample Vendor",
    text: "The platform provides a simple way to manage food items, orders and restaurant information.",
    icon: "👨‍🍳",
  },
];

const faqs = [
  {
    question: "What is FoodSphere?",
    answer:
      "FoodSphere is an online food management system that connects customers, vendors and administrators through one platform.",
  },
  {
    question: "How does FoodSphere work?",
    answer:
      "Customers can browse food items, add them to the cart and place orders through the platform.",
  },
  {
    question: "What is the Allergy Alert feature?",
    answer:
      "Allergy Alert provides food ingredient and allergy information to help customers make informed food choices.",
  },
  {
    question: "What is Food Rescue?",
    answer:
      "Food Rescue aims to reduce food waste by making surplus food available at affordable prices.",
  },
  {
    question: "Can vendors manage their food items?",
    answer:
      "Yes. Vendors can manage food items, categories, prices, availability and customer orders.",
  },
  {
    question: "Can customers share feedback?",
    answer:
      "Yes. Customers can provide ratings and reviews to share their experiences.",
  },
];

function AboutPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll(
      ".about-page .about-reveal"
    );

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

      <style>{`

        /* ==============================
           FULL PAGE BACKGROUND IMAGE
        ============================== */

        .about-page {
          background-color: #100e11;

          background-image:
            linear-gradient(
              rgba(0, 0, 0, 0.40),
              rgba(0, 0, 0, 0.40)
            ),
            url("${aboutBg}");

          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;

          color: white;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          font-family: Arial, sans-serif;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-page img {
          display: block;
          max-width: 100%;
        }

        /* ==============================
           COMMON STYLES
        ============================== */

        .about-label {
          color: #ff5555;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 4px;
          text-transform: uppercase;
        }

        .about-section {
          padding: 85px 8%;
          text-align: center;
          background: transparent;
        }

        .section-title {
          font-size: clamp(32px, 4vw, 46px);
          margin: 15px 0;
          font-weight: 800;
        }

        .section-title span {
          color: #ff5555;
        }

        .section-description {
          color: #d1c9ce;
          max-width: 680px;
          margin: 0 auto 45px;
          line-height: 1.8;
        }

        /* ==============================
           HERO SECTION
        ============================== */

        .about-hero {
          min-height: 590px;
          padding: 85px 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          background: transparent;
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

        .about-hero h1 span {
          color: #ff5555;
        }

        .about-hero p {
          color: #d1c9ce;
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
          border: 1px solid #ff555544;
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

        /* ==============================
           SCROLL ANIMATION
        ============================== */

        .about-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .about-reveal.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ==============================
           OUR STORY
        ============================== */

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

        .story-content h2 span {
          color: #ff5555;
        }

        .story-content p {
          color: #d1c9ce;
          line-height: 1.9;
          font-size: 16px;
          margin-bottom: 15px;
        }

        /* ==============================
           TRANSPARENT SECTIONS
        ============================== */

        .features-section,
        .benefits-section,
        .journey-section,
        .achievement-section,
        .values-section,
        .impact-section,
        .testimonial-section,
        .faq-section {
          background: transparent;
        }

        /* ==============================
           PREMIUM GLASS CARDS
        ============================== */

        .feature-card,
        .benefit-card,
        .mission-card,
        .journey-box,
        .achievement-card,
        .value-card,
        .testimonial-card,
        .faq-item {
          background: linear-gradient(
            145deg,
            rgba(48, 33, 39, 0.70),
            rgba(19, 15, 19, 0.75)
          );

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);

          border: 1px solid rgba(255, 85, 85, 0.25);
          border-radius: 24px;
          transition: all .4s ease;
        }

        .feature-card:hover,
        .benefit-card:hover,
        .mission-card:hover,
        .journey-box:hover,
        .achievement-card:hover,
        .value-card:hover,
        .testimonial-card:hover {
          transform: translateY(-10px);
          border-color: #ff5555;
          box-shadow: 0 15px 40px #ff333344;
        }

        /* ==============================
           FEATURES
        ============================== */

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          margin-top: 50px;
        }

        .feature-card {
          position: relative;
          overflow: hidden;
          padding: 40px 25px;
          text-align: center;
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
          color: #d1c9ce;
          font-size: 14px;
          line-height: 1.9;
        }

        /* ==============================
           BENEFITS
        ============================== */

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-top: 45px;
        }

        .benefit-card {
          padding: 35px 20px;
        }

        .benefit-icon {
          font-size: 40px;
          margin-bottom: 20px;
        }

        .benefit-card h3 {
          font-size: 19px;
          margin-bottom: 12px;
        }

        .benefit-card p {
          color: #d1c9ce;
          font-size: 13px;
          line-height: 1.8;
        }

        /* ==============================
           MISSION AND VISION
        ============================== */

        .mission-container {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
          margin-top: 45px;
        }

        .mission-card {
          padding: 40px;
          text-align: left;
        }

        .mission-card h3 {
          font-size: 28px;
          color: #ff5555;
          margin-bottom: 15px;
        }

        .mission-card p {
          color: #d1c9ce;
          line-height: 1.9;
        }

        .mission-icon {
          font-size: 42px;
          margin-bottom: 20px;
        }

        /* ==============================
           OUR JOURNEY
        ============================== */

        .journey-timeline {
          max-width: 850px;
          margin: 50px auto 0;
          position: relative;
        }

        .journey-timeline::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #ff5555;
          transform: translateX(-50%);
          box-shadow: 0 0 15px #ff5555;
        }

        .journey-item {
          width: 50%;
          padding: 15px 35px;
          position: relative;
          text-align: left;
        }

        .journey-item:nth-child(even) {
          margin-left: 50%;
        }

        .journey-box {
          padding: 28px;
        }

        .journey-year {
          color: #ff5555;
          font-size: 14px;
          font-weight: bold;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .journey-box h3 {
          margin-bottom: 12px;
          font-size: 21px;
        }

        .journey-box p {
          color: #d1c9ce;
          line-height: 1.8;
          font-size: 14px;
        }

        /* ==============================
           ACHIEVEMENTS
        ============================== */

        .achievement-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          margin-top: 45px;
        }

        .achievement-card {
          padding: 35px 15px;
        }

        .achievement-icon {
          font-size: 38px;
          margin-bottom: 15px;
        }

        .achievement-number {
          color: #ff5555;
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .achievement-card p {
          color: #d1c9ce;
          font-size: 14px;
        }

        /* ==============================
           CORE VALUES
        ============================== */

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          margin-top: 45px;
        }

        .value-card {
          padding: 32px 20px;
        }

        .value-icon {
          font-size: 40px;
          margin-bottom: 18px;
        }

        .value-card h3 {
          color: #ff5555;
          margin-bottom: 12px;
        }

        .value-card p {
          color: #d1c9ce;
          font-size: 14px;
          line-height: 1.8;
        }

        /* ==============================
           FOOD RESCUE IMPACT
        ============================== */

        .impact-container {
          display: flex;
          align-items: center;
          gap: 55px;
          text-align: left;
        }

        .impact-content {
          flex: 1;
        }

        .impact-content h2 {
          font-size: clamp(30px, 4vw, 43px);
          margin: 18px 0;
        }

        .impact-content h2 span {
          color: #ff5555;
        }

        .impact-content p {
          color: #d1c9ce;
          line-height: 1.9;
          margin-bottom: 15px;
        }

        .impact-image {
          width: 45%;
          height: 370px;
          object-fit: cover;
          border-radius: 25px;
          box-shadow: 0 15px 45px #ff333322;
        }

        /* ==============================
           TESTIMONIALS
        ============================== */

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 23px;
          margin-top: 45px;
        }

        .testimonial-card {
          padding: 32px;
          text-align: left;
        }

        .testimonial-stars {
          color: #ffb347;
          font-size: 20px;
          margin-bottom: 18px;
        }

        .testimonial-card > p {
          color: #d1c9ce;
          line-height: 1.9;
          font-size: 14px;
          min-height: 100px;
        }

        .testimonial-user {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 25px;
        }

        .testimonial-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #ff555522;
          font-size: 25px;
        }

        .testimonial-user h4 {
          font-size: 15px;
          margin-bottom: 5px;
        }

        .testimonial-user span {
          color: #ff7777;
          font-size: 12px;
        }

        /* ==============================
           FAQ
        ============================== */

        .faq-container {
          max-width: 850px;
          margin: 45px auto 0;
          text-align: left;
        }

        .faq-item {
          margin-bottom: 15px;
          border-radius: 15px;
          overflow: hidden;
        }

        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 22px 25px;
          background: transparent;
          border: none;
          color: white;
          font-size: 16px;
          font-weight: bold;
          text-align: left;
          cursor: pointer;
        }

        .faq-question span {
          color: #ff5555;
          font-size: 24px;
        }

        .faq-answer {
          color: #d1c9ce;
          padding: 0 25px 22px;
          line-height: 1.8;
          font-size: 14px;
          animation: faqOpen .3s ease;
        }

        /* ==============================
           FOOTER
        ============================== */

        .about-footer {
          padding: 30px;
          background: rgba(0, 0, 0, 0.30);
          text-align: center;
          color: #bbb;
          border-top: 1px solid #ff555533;
        }

        .about-footer span {
          color: #ff5555;
          font-weight: bold;
        }

        /* ==============================
           ANIMATIONS
        ============================== */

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

        @keyframes faqOpen {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ==============================
           RESPONSIVE DESIGN
        ============================== */

        @media (max-width: 1000px) {

          .features-grid,
          .benefits-grid,
          .achievement-grid,
          .values-grid,
          .testimonial-grid {
            grid-template-columns: repeat(2, 1fr);
          }

        }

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

          .story-container,
          .impact-container {
            flex-direction: column;
          }

          .story-image,
          .impact-image {
            width: 100%;
          }

        }

        @media (max-width: 600px) {

          .about-page {
            background-attachment: scroll;
            background-size: auto 100vh;
            background-repeat: repeat-y;
            background-position: center top;
          }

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
          .benefits-grid,
          .mission-container,
          .achievement-grid,
          .values-grid,
          .testimonial-grid {
            grid-template-columns: 1fr;
          }

          .story-content h2 {
            font-size: 30px;
          }

          .mission-card {
            padding: 28px;
          }

          .journey-timeline::before {
            left: 8px;
          }

          .journey-item,
          .journey-item:nth-child(even) {
            width: 100%;
            margin-left: 0;
            padding: 12px 0 12px 30px;
          }

          .journey-box {
            padding: 23px;
          }

          .impact-image {
            height: 280px;
          }

        }

        @media (prefers-reduced-motion: reduce) {

          .about-reveal,
          .about-hero-content,
          .about-hero-image {
            animation: none !important;
            transition: none !important;
            opacity: 1;
            transform: none;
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
              FoodSphere is an online food management system
              designed to connect customers, restaurants and
              vendors through a simple and user-friendly platform.
            </p>

            <p>
              Customers can explore food items, browse restaurants,
              place orders, track deliveries and share their
              experiences through ratings and reviews.
            </p>

            <p>
              With special features like Allergy Alert and Food
              Rescue, FoodSphere promotes informed food choices
              and helps reduce unnecessary food waste.
            </p>

          </div>

        </div>

      </section>

      {/* CORE FEATURES */}

      <section className="about-section features-section">

        <div className="about-label">
          Powerful Features
        </div>

        <h2 className="section-title">
          Our Core <span>Features</span>
        </h2>

        <p className="section-description">
          Discover the smart features that make FoodSphere
          a complete online food management platform.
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

      {/* WHY CHOOSE US */}

      <section className="about-section benefits-section">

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

        <div className="benefits-grid">

          {benefits.map((item, index) => (

            <div
              className="benefit-card about-reveal"
              key={index}
            >

              <div className="benefit-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>

          ))}

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="about-section features-section">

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

            <div className="mission-icon">
              🎯
            </div>

            <h3>Our Mission</h3>

            <p>
              To make quality food more accessible, encourage
              healthy eating habits, improve food management
              and reduce food waste through technology and
              community participation.
            </p>

          </div>

          <div className="mission-card about-reveal">

            <div className="mission-icon">
              🌟
            </div>

            <h3>Our Vision</h3>

            <p>
              To build a smart and sustainable food ecosystem
              where customers and vendors connect easily and
              everyone can enjoy good food and make healthier
              food choices.
            </p>

          </div>

        </div>

      </section>

      {/* OUR JOURNEY */}

      <section className="about-section journey-section">

        <div className="about-label">
          Our Growth
        </div>

        <h2 className="section-title">
          Our <span>Journey</span>
        </h2>

        <p className="section-description">
          Explore the journey behind our vision of creating
          a smarter food management platform.
        </p>

        <div className="journey-timeline">

          {journey.map((item, index) => (

            <div
              className="journey-item about-reveal"
              key={index}
            >

              <div className="journey-box">

                <div className="journey-year">
                  STEP {item.year}
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ACHIEVEMENTS */}

      <section className="about-section achievement-section">

        <div className="about-label">
          FoodSphere At A Glance
        </div>

        <h2 className="section-title">
          Our <span>Highlights</span>
        </h2>

        <p className="section-description">
          A quick look at the key elements that make
          our platform special.
        </p>

        <div className="achievement-grid">

          {achievements.map((item, index) => (

            <div
              className="achievement-card about-reveal"
              key={index}
            >

              <div className="achievement-icon">
                {item.icon}
              </div>

              <div className="achievement-number">
                {item.number}
              </div>

              <p>{item.label}</p>

            </div>

          ))}

        </div>

      </section>

      {/* CORE VALUES */}

      <section className="about-section values-section">

        <div className="about-label">
          What We Believe
        </div>

        <h2 className="section-title">
          Our Core <span>Values</span>
        </h2>

        <p className="section-description">
          Our values guide every feature and every experience
          we aim to create.
        </p>

        <div className="values-grid">

          {values.map((item, index) => (

            <div
              className="value-card about-reveal"
              key={index}
            >

              <div className="value-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>

          ))}

        </div>

      </section>

      {/* FOOD RESCUE IMPACT */}

      <section className="about-section impact-section">

        <div className="impact-container about-reveal">

          <div className="impact-content">

            <div className="about-label">
              Making A Difference
            </div>

            <h2>
              Saving Food,
              <br />
              <span>Creating Impact.</span>
            </h2>

            <p>
              Food waste is a major challenge. FoodSphere introduces
              Food Rescue to help make surplus food available at
              affordable prices.
            </p>

            <p>
              Our goal is to encourage responsible food consumption,
              support vendors and contribute to a more sustainable
              food ecosystem.
            </p>

            <a href="/blog" className="about-button">
              Explore Our Blogs →
            </a>

          </div>

          <img
            className="impact-image"
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh vegetables and healthy food"
          />

        </div>

      </section>

      {/* TESTIMONIALS */}

      <section className="about-section testimonial-section">

        <div className="about-label">
          Community Feedback
        </div>

        <h2 className="section-title">
          What People <span>Say</span>
        </h2>

        <p className="section-description">
          Sample feedback illustrating the experiences
          FoodSphere aims to provide.
        </p>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (

            <div
              className="testimonial-card about-reveal"
              key={index}
            >

              <div className="testimonial-stars">
                ★★★★★
              </div>

              <p>"{item.text}"</p>

              <div className="testimonial-user">

                <div className="testimonial-avatar">
                  {item.icon}
                </div>

                <div>

                  <h4>{item.name}</h4>

                  <span>{item.role}</span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* FAQ SECTION */}

      <section className="about-section faq-section">

        <div className="about-label">
          Need To Know
        </div>

        <h2 className="section-title">
          Frequently Asked <span>Questions</span>
        </h2>

        <p className="section-description">
          Find answers to common questions about FoodSphere.
        </p>

        <div className="faq-container">

          {faqs.map((item, index) => (

            <div
              className="faq-item about-reveal"
              key={index}
            >

              <button
                className="faq-question"
                onClick={() =>
                  setActiveFaq(
                    activeFaq === index ? null : index
                  )
                }
                aria-expanded={activeFaq === index}
              >

                {item.question}

                <span>
                  {activeFaq === index ? "−" : "+"}
                </span>

              </button>

              {activeFaq === index && (

                <div className="faq-answer">
                  {item.answer}
                </div>

              )}

            </div>

          ))}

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