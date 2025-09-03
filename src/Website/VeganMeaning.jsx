import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaAppleAlt, FaCarrot, FaHeart } from "react-icons/fa";

const VeganMeaning = () => {
  const features = [
    {
      icon: <FaLeaf className="text-green-600 text-3xl" />,
      title: "Balanced Nutrients",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, ut elit tellus, luctus nec ullamcorper.",
    },
    {
      icon: <FaAppleAlt className="text-green-600 text-3xl" />,
      title: "Alternative Foods",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, ut elit tellus, luctus nec ullamcorper.",
    },
    {
      icon: <FaCarrot className="text-green-600 text-3xl" />,
      title: "Fresh Veggies",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, ut elit tellus, luctus nec ullamcorper.",
    },
    {
      icon: <FaHeart className="text-green-600 text-3xl" />,
      title: "Healthy Diet",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, ut elit tellus, luctus nec ullamcorper.",
    },
  ];

  return (
    <section className="mx-auto px-6 md:px-12 lg:px-16 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="https://media.istockphoto.com/id/1049653176/photo/happy-thai-female-farmer-harvesting-rice-in-countryside-thailand.jpg?s=612x612&w=0&k=20&c=BD--rcVXQNb-2IE3gg-9BVm8HQ4QqfGjGB7WOFshdJw="
            alt="Farmer with veggies"
            className=" shadow-lg w-full rounded-md  object-cover"
            // style={{ borderRadius: "72% 44% 59% 94% / 49% 44% 88% 31% " }}
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-4">
            What is the Meaning of Being a Vegan ?
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
              >
                {feature.icon}
                <div>
                  <h3 className="text-green-700 font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VeganMeaning;
