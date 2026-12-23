import React from "react";
import Navbar from "../components/Navbar";

function ContactPage() {
  return (
    <main className="min-h-screen bg-[#100e11] text-white">
      <Navbar />

      <section className="px-6 py-20 text-center">
        <p className="mb-4 tracking-[5px] text-red-500">
          GET IN TOUCH
        </p>

        <h1 className="text-5xl font-bold">
          Contact <span className="text-red-500">Us</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-gray-400">
          Have questions about FoodSphere? We are here to help.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-bold">
            Let's Talk Together
          </h2>

          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold text-red-500">Email Address</h3>
              <p>support@foodsphere.com</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold text-red-500">Phone Number</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold text-red-500">Location</h3>
              <p>Kerala, India</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-bold text-red-500">Working Hours</h3>
              <p>Monday - Saturday | 9 AM - 6 PM</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#191619] p-8">
          <h2 className="mb-6 text-3xl font-bold">
            Send Us a Message
          </h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white"
            />

            <input
              type="text"
              placeholder="Subject"
              required
              className="w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white"
            />

            <textarea
              placeholder="Write your message..."
              rows="5"
              required
              className="w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 p-4 font-bold hover:bg-red-700"
            >
              Send Message →
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 p-8 text-center text-gray-500">
        © {new Date().getFullYear()} FoodSphere. All rights reserved.
      </footer>
    </main>
  );
}

export default ContactPage;
