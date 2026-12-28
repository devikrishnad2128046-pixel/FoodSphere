import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

// SVG ICONS FROM ASSETS
import mailIcon from "../assets/icons/contact-mail.svg";
import phoneIcon from "../assets/icons/contact-phone.svg";
import locationIcon from "../assets/icons/contact-map-pin.svg";
import clockIcon from "../assets/icons/contact-clock.svg";
import userIcon from "../assets/icons/contact-user.svg";
import subjectIcon from "../assets/icons/contact-file-text.svg";
import messageIcon from "../assets/icons/contact-message-square.svg";
import sendIcon from "../assets/icons/contact-send.svg";
import supportIcon from "../assets/icons/contact-headphones.svg";

// CONTACT DETAILS
const contactDetails = [
  {
    icon: mailIcon,
    title: "Email Address",
    description: "support@foodsphere.com",
  },
  {
    icon: phoneIcon,
    title: "Phone Number",
    description: "+91 98765 43210",
  },
  {
    icon: locationIcon,
    title: "Location",
    description: "Kerala, India",
  },
  {
    icon: clockIcon,
    title: "Working Hours",
    description: "Monday - Saturday | 9 AM - 6 PM",
  },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#100e11] py-4 pl-14 pr-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/10";

function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100e11] text-white">

      <Navbar />

      {/* =========================
          ANIMATED BACKGROUND
      ========================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-red-700/15 blur-[150px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-[40%] h-[500px] w-[500px] rounded-full bg-red-900/20 blur-[150px]"
        />

      </div>

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="relative z-10 px-6 pb-20 pt-28 text-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/20 bg-red-500/10 px-6 py-3">

            <motion.img
              src={supportIcon}
              alt=""
              animate={{ rotate: [-8, 8, -8] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-6 w-6"
            />

            <span className="text-xs font-bold tracking-[4px] text-red-400">
              GET IN TOUCH
            </span>

          </div>

          <h1 className="text-5xl font-black md:text-7xl">

            Contact{" "}

            <span className="bg-gradient-to-r from-red-400 to-red-700 bg-clip-text text-transparent">
              Us
            </span>

          </h1>

          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-gray-400">
            Have questions about FoodSphere? We are here
            to help you. Connect with our team anytime.
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-red-400 to-red-800"
          />

        </motion.div>

      </section>

      {/* =========================
          CONTACT INFORMATION
      ========================= */}

      <section className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="mb-3 text-sm font-bold tracking-[3px] text-red-500">
            CONTACT INFORMATION
          </p>

          <h2 className="mb-4 text-4xl font-bold">
            Let's Talk Together
          </h2>

          <p className="mb-8 leading-relaxed text-gray-400">
            Reach out to us for questions, feedback,
            partnerships or customer support.
          </p>

          <div className="space-y-5">

            {contactDetails.map((item, index) => (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  x: 8,
                  scale: 1.02,
                }}
                className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-[#191619] p-6 transition-colors duration-300 hover:border-red-500/50 hover:bg-[#211416] hover:shadow-[0_0_30px_rgba(239,68,68,0.12)]"
              >

                {/* ASSET ICON */}

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 transition-all duration-300 group-hover:rotate-6 group-hover:bg-red-500/20">

                  <img
                    src={item.icon}
                    alt=""
                    className="h-8 w-8"
                  />

                </div>

                <div className="min-w-0">

                  <h3 className="mb-2 text-lg font-bold text-red-400">
                    {item.title}
                  </h3>

                  <p className="break-words text-sm text-gray-300 md:text-base">
                    {item.description}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* =========================
            CONTACT FORM
        ========================= */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-white/10 bg-[#191619] p-6 shadow-2xl md:p-10"
        >

          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">

            <img
              src={messageIcon}
              alt=""
              className="h-8 w-8"
            />

          </div>

          <h2 className="mb-3 text-3xl font-bold">
            Send Us a Message
          </h2>

          <p className="mb-8 text-gray-400">
            Fill out the form below to share your questions
            or feedback.
          </p>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message delivery is not connected yet.");
            }}
          >

            {/* NAME FIELD */}

            <div className="relative">

              <img
                src={userIcon}
                alt=""
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2"
              />

              <input
                type="text"
                name="name"
                aria-label="Your Name"
                placeholder="Your Name"
                required
                className={inputClass}
              />

            </div>

            {/* EMAIL FIELD */}

            <div className="relative">

              <img
                src={mailIcon}
                alt=""
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2"
              />

              <input
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address"
                required
                className={inputClass}
              />

            </div>

            {/* SUBJECT FIELD */}

            <div className="relative">

              <img
                src={subjectIcon}
                alt=""
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2"
              />

              <input
                type="text"
                name="subject"
                aria-label="Subject"
                placeholder="Subject"
                required
                className={inputClass}
              />

            </div>

            {/* MESSAGE FIELD */}

            <div className="relative">

              <img
                src={messageIcon}
                alt=""
                className="pointer-events-none absolute left-5 top-5 h-5 w-5"
              />

              <textarea
                name="message"
                aria-label="Your Message"
                placeholder="Write your message..."
                rows="6"
                required
                className={`${inputClass} resize-y`}
              />

            </div>

            {/* SEND MESSAGE BUTTON */}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 p-5 font-bold text-white shadow-lg transition-shadow duration-300 hover:shadow-red-600/30"
            >

              Send Message

              <img
                src={sendIcon}
                alt=""
                className="h-5 w-5 brightness-0 invert transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </motion.button>

          </form>

        </motion.div>

      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer className="relative z-10 border-t border-white/10 bg-[#100e11] p-8 text-center text-sm text-gray-500">

        © {new Date().getFullYear()} FoodSphere.
        All rights reserved.

      </footer>

    </main>
  );
}

export default ContactPage;