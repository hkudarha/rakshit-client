import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function ContactUs() {
  return (
    <div className="font-sans my-[4rem]">
      <div className="relative bg-green-900 text-white">
        <img
          src="https://images.rawpixel.com/image_social_landscape/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0yMjJiYXRjaDUta3VsLTM2XzEuanBn.jpg"
          alt="header background"
          className="w-full h-72 object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-sm">
            {" "}
            <Link to="/" className="hover:underline">
              Home
            </Link>{" "}
            &gt; <span className="text-bg-color">Contact Us</span>
          </p>
        </div>
      </div>

      <div className="container mx-auto px-[4rem] py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <p className="text-green-600 font-semibold uppercase tracking-wide">
            Find Our Office
          </p>
          <h2 className="text-3xl font-bold mt-2 mb-4">
            Contact <span className="text-green-600">with the team</span>
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Aliquet amet elementum. Get
            in touch with us for queries, support, or collaborations.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-green-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-gray-600">New Hyde Park, NY 11040</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-green-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">Phone no</p>
                <p className="text-gray-600">(+91) 333 666 0021</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-green-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-600">support@example.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-green-50 rounded-lg transform rotate-1"></div>

          <div className="relative bg-white shadow-xl rounded-lg p-8">
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full border rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
              </div>
              <input
                type="text"
                placeholder="Phone"
                className="w-full border rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
              <textarea
                placeholder="Message"
                rows="2"
                className="w-full border rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              ></textarea>
              <button
                type="submit"
                className=" bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-6 py-3 rounded-md shadow-lg transform hover:scale-105 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3155.3780558163405!2d-122.5428561242643!3d37.97468480243007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859c3bb9b5fef1%3A0xd3a9281c77d4bde!2sSan%20Rafael%2C%20CA!5e0!3m2!1sen!2sus!4v1693593172010!5m2!1sen!2sus"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>
    </div>
  );
}
