import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShoppingCart,
    ShieldCheck,
    Truck,
    Star,
    Sparkles,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { PlaceOrder } from "../api/user.api"; // Make sure this path is correct
import img1 from "../assets/slider/bansodimg2.png";
import img2 from "../assets/slider/bansod1.png";
import img3 from "../assets/slider/bansod4.png";
import { useSelector } from "react-redux";
import PageLoader from "./PageLoader";

// Helper component for features list
const Feature = ({ icon: Icon, label }) => (
    <div className="flex items-center gap-2 text-xs text-white/90">
        <div className="p-1 rounded-lg bg-white/10 backdrop-blur">
            <Icon className="h-3.5 w-3.5" />
        </div>
        <span>{label}</span>
    </div>
);

export default function PackageCard({
    title = "Premium Care Package",
    subtitle = "Best seller • Limited Stock",
    price = 3600,
    ctaPrimary = "Buy Now",
    images = [img1, img2, img3],
}) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [loading, setLoading] = useState(false); // 👈 loader state
    const navigate = useNavigate();

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const userInfo = useSelector((store) => store?.user);
    const userId = userInfo?.user?._id;

    const handleBuyNow = async () => {
        const isLoggedIn = localStorage.getItem("token");

        if (!isLoggedIn) {
            return navigate("/login");
        }

        const { value: formValues } = await Swal.fire({
            title: "Enter Delivery Details",
            html: `
              <div class="swal-form text-gray-900">
                <input id="swal-name" class="swal2-input" placeholder="Full Name" />
                <input id="swal-mobile" class="swal2-input" placeholder="Mobile Number" />
                <input id="swal-pincode" class="swal2-input" placeholder="Pincode" />
                <input id="swal-address" class="swal2-input" placeholder="Delivery Address" />
              </div>
            `,
            focusConfirm: false,
            confirmButtonText: "Submit",
            customClass: {
                popup: "swal-custom-popup",
            },
            preConfirm: () => {
                const name = document.getElementById("swal-name").value.trim();
                const mobile = document.getElementById("swal-mobile").value.trim();
                const pincode = document.getElementById("swal-pincode").value.trim();
                const address = document.getElementById("swal-address").value.trim();

                if (!name || !mobile || !pincode || !address) {
                    Swal.showValidationMessage("⚠️ Please fill all fields!");
                    return false;
                }

                if (!/^\d{6}$/.test(pincode)) {
                    Swal.showValidationMessage("⚠️ Enter valid 6-digit pincode!");
                    return false;
                }

                return { name, mobile, pincode, address };
            },
        });

        if (formValues) {
            const payload = {
                packageAmount: price,
                type: "Package",
                userId,
                ...formValues,
            };

            try {
                setLoading(true); // 👈 show loader
                const res = await PlaceOrder(payload);
                console.log("✅ Order Created:", res);

                Swal.fire({
                    icon: "success",
                    title: "Order Successful!",
                    text: `Your order is placed for ₹${price}`,
                    confirmButtonColor: "#248398",
                });
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Order Failed",
                    text: error?.response?.data?.message || "Something went wrong. Try again!",
                });
            } finally {
                setLoading(false); // 👈 hide loader
            }
        }
    };

    return (
        <>
            {/* Loader Overlay */}
            {loading && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[9999]">
                    <PageLoader />
                </div>
            )}

            <div className="flex items-center justify-center gap-3 mb-6">
                <motion.div
                    animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-2 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-400 shadow-lg"
                >
                    <Sparkles className="h-5 w-5 text-white" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
                    Our Combo Package
                </h1>
                <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="p-2 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 shadow-lg"
                >
                    <Star className="h-5 w-5 text-white" />
                </motion.div>
            </div>

            <div className="flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, rotateY: 5, rotateX: 2 }}
                    onHoverStart={() => setIsHovered(true)}
                    onHoverEnd={() => setIsHovered(false)}
                    className="relative w-full max-w-md bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/10"
                    style={{
                        transformStyle: "preserve-3d",
                        perspective: "1000px",
                    }}
                >
                    <motion.div
                        animate={{
                            background: isHovered
                                ? "linear-gradient(45deg, rgba(236, 72, 153, 0.3), rgba(59, 130, 246, 0.3), rgba(16, 185, 129, 0.3))"
                                : "linear-gradient(45deg, rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))",
                        }}
                        className="absolute inset-0 opacity-60 blur-xl"
                    />

                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="absolute left-0 top-6 -translate-x-1 rotate-[-6deg] z-10"
                    >
                        <span className="rounded-full px-4 py-1 text-xs tracking-wide bg-gradient-to-r from-fuchsia-500 to-cyan-400 shadow-lg text-white font-semibold">
                            3-IN-1 COMBO
                        </span>
                    </motion.div>

                    <div className="relative z-10 p-3">
                        <div className="relative mb-3">
                            <div className="relative h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={currentImageIndex}
                                        src={images[currentImageIndex]}
                                        alt={`Product ${currentImageIndex + 1}`}
                                        initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                        exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        className="w-full h-full object-cover"
                                    />
                                </AnimatePresence>

                                <button
                                    onClick={prevImage}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/30 backdrop-blur text-white hover:bg-black/50 transition-all duration-200"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={nextImage}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/30 backdrop-blur text-white hover:bg-black/50 transition-all duration-200"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>

                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex
                                                ? "bg-white scale-125"
                                                : "bg-white/50 hover:bg-white/75"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-center gap-2 mt-1">
                                {images.map((image, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setCurrentImageIndex(index)}
                                        className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${index === currentImageIndex
                                            ? "border-cyan-400 shadow-lg shadow-cyan-400/50"
                                            : "border-white/20 hover:border-white/40"
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`Thumbnail ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            <h1 className="text-2xl font-bold text-white tracking-tight">
                                {title}
                            </h1>
                            <p className="mt-2 text-white/70 text-sm flex items-center gap-2">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-2 h-2 bg-green-400 rounded-full"
                                />
                                {subtitle}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="mt-1 flex items-end gap-3"
                        >
                            <div className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
                                ₹{price.toLocaleString("en-IN")}
                            </div>
                            <div className="mb-2 text-white/50 line-through text-sm">
                                ₹4,499
                            </div>
                            <motion.span
                                animate={{
                                    boxShadow: isHovered
                                        ? "0 0 20px rgba(16, 185, 129, 0.6)"
                                        : "0 0 10px rgba(16, 185, 129, 0.3)",
                                }}
                                className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold"
                            >
                                Save 20%
                            </motion.span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="mt-6 grid grid-cols-2 gap-3"
                        >
                            <Feature icon={ShieldCheck} label="100% Genuine" />
                            <Feature icon={Truck} label="Free Delivery" />
                            <Feature icon={Star} label="4.8★ Rated" />
                            <Feature icon={Sparkles} label="3-in-1 Bundle" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.5 }}
                            className="mt-8 flex flex-col gap-3"
                        >
                            <motion.button
                                onClick={handleBuyNow} // <-- Corrected onClick handler
                                whileHover={{
                                    scale: 1.02,
                                    boxShadow: "0 10px 25px rgba(236, 72, 153, 0.4)",
                                }}
                                whileTap={{ scale: 0.98 }}
                                className="h-12 rounded-2xl text-sm font-semibold px-6 bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white shadow-lg flex items-center justify-center gap-2 hover:from-fuchsia-600 hover:to-cyan-500 transition-all duration-300"
                            >
                                <motion.div
                                    animate={{ rotate: isHovered ? 360 : 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <ShoppingCart className="h-4 w-4" />
                                </motion.div>
                                {ctaPrimary}
                            </motion.button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}