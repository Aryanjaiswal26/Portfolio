import React, { useRef, useState } from "react";
import contact_me from "../assets/contact.avif";
import { motion } from "framer-motion";
import { fadeIn } from "../varients.js";
import { Toaster, toast } from "react-hot-toast";
import emailjs from "emailjs-com";

const ContactForm = () => {
  const form = useRef();

  const SERVICE_ID = "service_okg7the";
  const TEMPLATE_ID = "template_e7452th";
  const PUBLIC_KEY = "Uu08IOjcmGRSvtqfY";

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        toast.success("✅ Your message was sent!");
        form.current.reset();
        setIsSending(false);
      })
      .catch((error) => {
        console.error("Email error:", error);
        toast.error("❌ Failed to send. Check EmailJS setup.");
        setIsSending(false);
      });
  };

  return (
    <div className="bg-[#0A192F] flex justify-center items-center min-h-screen px-4 py-10" id="contact-me">
      <Toaster />
      <motion.div
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.4 }}
        className="bg-[#112240] text-white rounded-lg shadow-lg p-6 md:p-10 max-w-6xl w-full flex flex-col md:flex-row"
      >
        {/* Left Section */}
        <motion.div
          variants={fadeIn("right", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
          className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <div className="w-72 h-48 rounded-xl overflow-hidden shadow-lg">
            <img src={contact_me} alt="Profile" className="w-full h-full object-cover" />
          </div>

          <div className="mt-6">
            <p className="text-gray-400 text-sm uppercase">Write an E-mail</p>
            <p className="text-lg font-semibold mt-1">
              <a href="mailto:aryanjaiswalsj29@gmail.com" className="text-blue-600 hover:underline">
                aryanjaiswalsj29@gmail.com
              </a>
            </p>

            <p className="text-gray-400 text-sm uppercase mt-4">Call Me</p>
            <p className="text-lg font-semibold mt-1">
              <a href="tel:+916388358299" className="text-blue-600 hover:underline">
                +91 6388358299
              </a>
            </p>
          </div>

          <div className="flex space-x-4 mt-6">
            <a href="https://github.com/Aryanjaiswal26" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1E2A47] hover:bg-blue-500 transition">
              <i className="fi fi-brands-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/aryan-jaiswal-85382a29b/" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1E2A47] hover:bg-blue-700 transition">
              <i className="fi fi-brands-linkedin"></i>
            </a>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          variants={fadeIn("left", 0.7)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
          className="md:w-2/3 mt-8 md:mt-0 md:pl-10"
        >
          <h2 className="text-2xl md:text-3xl font-semibold">Contact me</h2>

          <form ref={form} className="mt-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name *"
                  className="w-full mt-1 px-4 py-2 rounded-md bg-[#1E2A47] border border-gray-600 focus:outline-none focus:border-blue-400"
                  required
                />
              </div>

              <div>
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email *"
                  className="w-full mt-1 px-4 py-2 rounded-md bg-[#1E2A47] border border-gray-600 focus:outline-none focus:border-blue-400"
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <input
                type="text"
                name="subject"
                placeholder="Subject *"
                className="w-full mt-1 px-4 py-2 rounded-md bg-[#1E2A47] border border-gray-600 focus:outline-none focus:border-blue-400"
                required
              />
            </div>

            <div className="mt-4">
              <textarea
                name="message"
                placeholder="Your Message *"
                rows="4"
                className="w-full mt-1 px-4 py-2 rounded-md bg-[#1E2A47] border border-gray-600 focus:outline-none focus:border-blue-400"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white text-lg font-semibold py-3 rounded-md transition"
            >
              {isSending ? "Sending..." : "SEND MESSAGE"}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactForm;