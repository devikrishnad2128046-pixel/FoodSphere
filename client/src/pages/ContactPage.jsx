
import mailIcon from "../assets/icons/contact-mail.svg";
import phoneIcon from "../assets/icons/contact-phone.svg";
import locationIcon from "../assets/icons/contact-map-pin.svg";
import clockIcon from "../assets/icons/contact-clock.svg";
import userIcon from "../assets/icons/contact-user.svg";
import subjectIcon from "../assets/icons/contact-file-text.svg";
import messageIcon from "../assets/icons/contact-message-square.svg";
import sendIcon from "../assets/icons/contact-send.svg";
import supportIcon from "../assets/icons/contact-headphones.svg";

import React from "react";
function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    e.target.reset();
  };

  const contactDetails = [
    {
      icon: mailIcon,
      title: "Email Address",
      detail: "support@foodsphere.com",
    },
    {
      icon: phoneIcon,
      title: "Phone Number",
      detail: "+91 98765 43210",
    },
    {
      icon: locationIcon,
      title: "Our Location",
      detail: "Kerala, India",
    },
    {
      icon: clockIcon,
      title: "Working Hours",
      detail: "Mon - Sat | 9 AM - 6 PM",
    },
  ];

  return (
    <main className="contact-page min-h-screen bg-[#100e11] text-white">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatFood {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 15px rgba(239,68,68,.1); }
          50% { box-shadow: 0 0 30px rgba(239,68,68,.3); }
        }

        .contact-fade {
          animation: fadeUp .9s ease both;
        }

        .contact-image {
          animation: floatFood 5s ease-in-out infinite;
        }

        .contact-card {
          transition: all .35s ease;
        }

        .contact-card:hover {
          transform: translateY(-8px);
          border-color: rgba(239,68,68,.7);
          background: #21191d;
        }

        .contact-button {
          transition: all .3s ease;
        }

        .contact-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(239,68,68,.35);
        }

        .contact-input {
          transition: all .3s ease;
          outline: none;
        }

        .contact-input:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239,68,68,.12);
        }

        .contact-glow {
          animation: glow 3s infinite;
        }
      `}</style>

      

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-6 py-20 md:py-28">

        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-red-600/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div className="contact-fade">

            <p className="mb-5 font-semibold tracking-[6px] text-red-500">
              GET IN TOUCH
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Let's Talk
              <br />
              About <span className="text-red-500">Food.</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-400">
              Have questions, ideas or suggestions?
              We would love to hear from you.
              Connect with FoodSphere and let's
              make a difference together.
            </p>

            <a
              href="#contact-form"
              className="contact-button mt-9 inline-block rounded-xl bg-red-600 px-8 py-4 font-bold text-white"
            >
              Contact Us →
            </a>

          </div>

          <div className="contact-fade relative">

            <div className="absolute inset-0 rounded-3xl bg-red-600/20 blur-3xl" />

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
              alt="Fresh delicious food"
              className="contact-image relative h-[350px] w-full rounded-3xl border border-white/10 object-cover shadow-2xl md:h-[470px]"
            />

            <div className="contact-glow absolute -bottom-6 -left-5 rounded-2xl border border-white/10 bg-[#21191d] p-5 shadow-xl">
              <p className="text-sm text-gray-400">
                Welcome to
              </p>
              <h3 className="text-2xl font-bold text-red-500">
                FoodSphere
              </h3>
            </div>

          </div>

        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="contact-fade mb-14 text-center">

            <p className="mb-4 tracking-[5px] text-red-500">
              CONTACT INFORMATION
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              We're Always Here <span className="text-red-500">For You</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Reach out to us through any of the following channels.
              Our team is always ready to help.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((item, index) => (
              <div
                key={index}
                className="contact-card rounded-2xl border border-white/10 bg-[#191619] p-7"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-red-600/15 text-3xl text-red-500">
                  
    <img
      src={item.icon}
      alt=""
      className="h-8 w-8 transition-transform duration-300 hover:scale-125"
    />
    
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-400">
                  {item.detail}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="px-6 py-20">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">

          <div className="contact-fade flex flex-col justify-center">

            <p className="mb-5 tracking-[5px] text-red-500">
              <span className="inline-flex items-center gap-3">
         <img src={supportIcon} alt="" className="h-6 w-6" />
         SEND US A MESSAGE
       </span>
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Have Something
              <br />
              <span className="text-red-500">To Tell Us?</span>
            </h2>

            <p className="mt-7 max-w-lg leading-8 text-gray-400">
              Your feedback matters to us. Whether you have a
              question, suggestion or partnership idea,
              drop us a message.
            </p>

            <img
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000"
              alt="Delicious food served on a table"
              className="mt-10 h-64 w-full rounded-2xl object-cover shadow-xl"
            />

          </div>

          <div className="contact-fade rounded-3xl border border-white/10 bg-[#191619] p-7 md:p-10">

            <h3 className="mb-3 text-3xl font-bold">
              Send a Message
            </h3>

            <p className="mb-8 text-gray-400">
              Fill in the details below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <img
                    src={userIcon}
                    alt=""
                    className="h-5 w-5"
                  />
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="contact-input w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <img
                    src={mailIcon}
                    alt=""
                    className="h-5 w-5"
                  />
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="contact-input w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <img
                    src={subjectIcon}
                    alt=""
                    className="h-5 w-5"
                  />
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter message subject"
                  required
                  className="contact-input w-full rounded-xl border border-white/10 bg-[#100e11] p-4 text-white placeholder-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <img
                    src={messageIcon}
                    alt=""
                    className="h-5 w-5"
                  />
                  Your Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="contact-input w-full resize-none rounded-xl border border-white/10 bg-[#100e11] p-4 text-white placeholder-gray-500"
                />
              </div>

              <button
                type="submit"
                className="contact-button w-full rounded-xl bg-red-600 p-4 font-bold text-white"
              >
                
    <span className="flex items-center justify-center gap-3">
      Send Message
      <img
        src={sendIcon}
        alt=""
        className="h-5 w-5 brightness-0 invert"
      />
    </span>
    
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0b090b] px-6 py-10 text-center">

        <h2 className="text-3xl font-extrabold">
          Food<span className="text-red-500">Sphere</span>
        </h2>

        <p className="mt-4 text-sm text-gray-500">
          Connecting people through food and kindness.
        </p>

        <p className="mt-8 text-sm text-gray-600">
          © {new Date().getFullYear()} FoodSphere. All rights reserved.
        </p>

      </footer>

    </main>
  );
}

export default ContactPage;