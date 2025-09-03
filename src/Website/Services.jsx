import React from 'react'
import { FaCut, FaTools } from 'react-icons/fa';
import { FaLeaf, FaTree } from 'react-icons/fa6';
import { Link } from 'react-router-dom'

const Services = () => {
const services = [
    {
      icon: <FaTools className="text-green-600 text-3xl mb-4" />,
      title: "Maintenance",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Super duis aute irure dolor in reprehenderit.",
    },
    {
      icon: <FaLeaf className="text-green-600 text-3xl mb-4" />,
      title: "Tree care",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Super duis aute irure dolor in reprehenderit.",
    },
    {
      icon: <FaCut className="text-green-600 text-3xl mb-4" />,
      title: "Pruning",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Super duis aute irure dolor in reprehenderit.",
    },
    {
      icon: <FaTree className="text-green-600 text-3xl mb-4" />,
      title: "Landscaping",
      desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Super duis aute irure dolor in reprehenderit.",
    },
  ];

  return (
     <div className="font-sans my-[4rem]">
          <div className="relative bg-green-900 text-white">
            <img
              src="https://images.rawpixel.com/image_social_landscape/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0yMjJiYXRjaDUta3VsLTM2XzEuanBn.jpg"
              alt="header background"
              className="w-full h-72 object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h1 className="text-4xl font-bold">Our Services</h1>
              <p className="mt-2 text-sm"> <Link to="/" className="hover:underline">Home</Link> &gt; <span className="text-bg-color">Our Services</span></p>
            </div>
          </div>


           <div className="w-full bg-white py-16 px-6 lg:px-20">
     

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition"
          >
            {service.icon}
            <h4 className="text-lg font-semibold mb-2">{service.title}</h4>
            <p className="text-gray-500 text-sm">{service.desc}</p>
            <a href="#" className="text-green-600 font-medium text-sm mt-3 inline-block">
              Read more →
            </a>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button className="border border-green-600 text-green-600 px-6 py-2 rounded-md hover:bg-green-600 hover:text-white transition">
          Services
        </button>
      </div>

      {/* About Us Section */}
      <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h4 className="text-sm text-gray-400 uppercase tracking-wide">About Us</h4>
          <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
            A beautiful garden is <br /> a work of <span className="text-green-600">Art.</span>
          </h2>
          <p className="text-gray-500 mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique. Duis cursus, mi quis viverra
            ornare, eros dolor interdum nulla.
          </p>
          <p className="text-gray-500">
            Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc
            ut sem vitae risus tristique posuere.
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=60"
            alt="gardening"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
    </div>
  )
}

export default Services
