import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { addtoCart, getCarts, getSingleProductDetails } from "../api/user.api";
import { useSelector } from "react-redux";
import LoadingSpinner from "../Component/LoadingSpinner";
import PageLoader from "../Component/PageLoader";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isInCart, setIsInCart] = useState(false);
    const user = useSelector(store => store?.user);
    console.log(user)
    const userId = user?.user?._id;

    useEffect(() => {
        if (user) {
            fetchCartStatus();
        }
    }, [user, isInCart]);

    const fetchCartStatus = async () => {
        try {
            const response = await getCarts(userId);
            const cartItems = response.data.items;
            const productInCart = cartItems.some((item) => item.product._id === id);
            setIsInCart(productInCart);
        } catch (error) {
            console.error("Error fetching cart:", error);
        }
    };

    const getSingleProduct = async () => {
        try {
            const response = await getSingleProductDetails(id);
            if (response?.data?.success) {
                const fetchedProduct = response?.data?.product;
                setProduct(fetchedProduct);
                setSelectedImage(fetchedProduct?.images?.[0] || "");
            }
        } catch (error) {
            console.error("Error fetching product:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getSingleProduct();
    }, []);

    if (loading) {
        return (
            <div className="grid md:grid-cols-2 grid-cols-1 p-5 md:p-10 gap-5 md:gap-10 animate-pulse">
                <div className="flex flex-col items-center justify-center gap-4">
                    <div className="relative w-full h-96 bg-gray-300 rounded-xl"></div>
                </div>

                <div>
                    <div className="h-8 w-3/4 bg-gray-300 rounded"></div>
                    <div className="h-4 w-1/2 bg-gray-300 rounded mt-4"></div>
                    <div className="flex items-center gap-4 mt-6">
                        <div className="h-10 w-32 bg-gray-300 rounded"></div>
                    </div>
                    <div className="flex gap-4 mt-6">
                        <div className="h-12 w-40 bg-gray-300 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return <h1 className="text-center text-2xl py-4">Product not found</h1>;
    }

    const handleAddToCart = async () => {
        if (!userId) {
            Swal.fire({
                title: "Login Required",
                text: "Please login to add items to the cart.",
                icon: "warning",
                confirmButtonColor: "#90479B",
                confirmButtonText: "Login",
            }).then(() => navigate("/login"));
            return;
        }

        const payload = {
            productId: product._id,
            userId: userId,
            quantity: quantity,
        };

        try {
            const response = await addtoCart(payload);
            if (response?.data?.success) {
                setIsInCart(true);
                Swal.fire({
                    title: "Added to Cart",
                    text: "Product has been added to your cart.",
                    icon: "success",
                    confirmButtonColor: "#90479B",
                    confirmButtonText: "ok",
                })
            } else {
                Swal.fire({
                    title: "Error",
                    text: response?.data?.message || "Something went wrong!",
                    icon: "error",
                });
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            Swal.fire({
                title: "Error",
                text: "Failed to add product to cart.",
                icon: "error",
            });
        }
    };

    if (loading) {
        return (
            <PageLoader />
        );
    }

    return (
        <div className="grid md:grid-cols-2 grid-cols-1 p-5 md:p-10 gap-5 md:gap-10">
            <div className="flex flex-col items-center justify-center gap-4">
                <div className="relative w-full h-96 rounded-xl overflow-hidden border box-shadow">
                    <img src={selectedImage} alt={product.name} className="w-96 h-96 object-cover mx-auto" />
                </div>
                    <div className="flex gap-2 md:flex-row flex-col top-2 left-2">
                        {product.images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt="Thumbnail"
                                className={`w-24 h-20 border-2 object-cover rounded cursor-pointer ${selectedImage === img ? "border-white border-[#90479B]" : ""}`}
                                onClick={() => setSelectedImage(img)}
                            />
                        ))}
                    </div>
            </div>

            <div>
                <h1 className="text-xl font-bold mt-2 line-clamp-2 mb-2">{product.name}</h1>

                <div>
                    <h1 className="text-sm" dangerouslySetInnerHTML={{ __html: product?.description }}></h1>
                </div>


                <p className="text-gray-600 mt-2">Price: ₹ {product.price.toFixed(2)}</p>

                <div className="flex items-center gap-4 mt-4">
                    <span className="text-lg font-semibold">Quantity</span>
                    <div className="flex items-center border rounded px-3 py-1">
                        <button className="px-2 text-lg" onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>−</button>
                        <span className="px-4">{quantity}</span>
                        <button className="px-2 text-lg" onClick={() => setQuantity((prev) => prev + 1)}>+</button>
                    </div>
                </div>


                <div className="flex gap-4 mt-6">
                    {isInCart ? (
                        <button
                            className="bg-bg-color text-white px-6 py-2 rounded"
                            onClick={() => navigate("/cart")}
                        >
                            GO TO CART
                        </button>
                    ) : (
                        <button className="bg-bg-color text-white px-6 py-2 rounded" disabled={loading} onClick={handleAddToCart}>
                            {loading ? <LoadingSpinner /> : "ADD TO CART"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
