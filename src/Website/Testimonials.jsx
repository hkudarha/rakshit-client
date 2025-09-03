import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaStar } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import product1 from "../assets/dashboard/slider/img1.jpg";
import product2 from "../assets/dashboard/slider/img2.jpg";

const reviews = [
  {
    name: "Arpit Chouhan",
    product: "Wireless Headphones",
    review:
      "These headphones have amazing sound quality! The bass is deep, and the noise cancellation is excellent. Highly recommend!",
    rating: 4.9,
    reviewCount: 1250,
    productImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR11e8qnSAMabqHgLHtyb47cvl1Oi_AJWfKPA&s",
  },
  {
    name: "Harshit Pandey",
    product: "Smartwatch Pro",
    review:
      "This smartwatch is fantastic! The battery lasts long, and the fitness tracking features are very accurate. Worth every penny!",
    rating: 4.8,
    reviewCount: 1890,
    productImage: "https://www.bioficsorganics.com/cdn/shop/files/herbal_rakshak_pesticide_c963d21e-e9ba-44e0-8c10-e58c5726513f.webp?v=1750078761&width=1445",
  },
  {
    name: "Abhisek Maddhesiya",
    product: "Smartwatch Pro",
    review:
      "The fitness tracking is spot on, and the design looks premium. Loving it so far!",
    rating: 4.7,
    reviewCount: 980,
    productImage: "https://www.jiomart.com/images/product/original/1127066/torque-shudh-raktashodhak-herbal-blood-purifier-syrup-pack-of-2-x-200-ml-1-s-prod-o1127066-p608297383-0-202403020013.jpg?im=Resize=(420,420)",
  },
  {
    name: "Abhay Goutam",
    product: "Smartwatch Pro",
    review:
      "Absolutely worth the money! Smooth performance and stylish look.",
    rating: 4.8,
    reviewCount: 1890,
    productImage: "https://cdn.shopify.com/s/files/1/0722/2059/files/amruth-organic-herbs-gardening-kit-file-14701.png?v=1737449532",
  },
];

const Testimonials = () => {
  return (
    <div className="relative bg-gray-50  mb-10 rounded-2xl p-6 md:p-10">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10 py-6">
        What Our Buyers Say
      </h2>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{
          prevEl: ".prev-button",
          nextEl: ".next-button",
        }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        loop={true}
        grabCursor={true}
        speed={800}
        slidesPerView={1}
        spaceBetween={30}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 1.2, centeredSlides: true },
          1024: { slidesPerView: 1.5, centeredSlides: true },
        }}
        className="pb-16"
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white/70 backdrop-blur-lg p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row gap-6 items-center">
              {/* Left: Review */}
              <div className="flex-1">
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${
                        i < Math.round(review.rating)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {review.rating} ({review.reviewCount} reviews)
                  </span>
                </div>

                <p className="text-gray-700 text-base italic leading-relaxed">
                  "{review.review}"
                </p>

                <div className="flex items-center mt-6 gap-3">
                  <img
                    src={review.productImage}
                    alt={review.product}
                    className="w-12 h-12 rounded-full border-2 border-purple-300 shadow-sm object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {review.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Purchased: {review.product}
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:w-1/3 w-full flex justify-center">
                <div className="h-52 w-52 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-500">
                  <img
                    src={review.productImage}
                    alt={review.product}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation */}
      <div className="absolute left-1/2 -translate-x-1/2 my-2 flex gap-6">
        <button className="prev-button bg-bg-color text-white p-3 rounded-full shadow-md hover:bg-green-400 transition duration-300">
          <FaArrowLeft />
        </button>
        <button className="next-button bg-bg-color text-white p-3 rounded-full shadow-md hover:bg-green-400 transition duration-300">
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
