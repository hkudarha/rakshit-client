import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../api/user.api";
import PageLoader from "../Component/PageLoader";

const SkeletonCard = () => (

    <div className="bg-white p-3 rounded-xl border animate-pulse flex flex-col gap-5">
        <div className="h-44 bg-gray-300 rounded-xl"></div>
        <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
        <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
        <div className="h-8 w-full bg-gray-300 rounded"></div>
    </div>
);

const Products = () => {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([])

    const getAllProductsList = async () => {
        try {
            const response = await getAllProducts();
            if (response?.data?.success) {
                setProducts(response?.data?.products)
            }
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAllProductsList();
    }, []);

    if (loading) {
        return (
            <PageLoader />
        );
    }


    return (
        <div className="md:p-10 p-5">
            <h2 className="text-3xl font-semibold mb-6">Most Popular Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {loading
                    ? [...Array(10)].map((_, i) => <SkeletonCard key={i} />)
                    : products?.map((product) => (
                        <div
                            key={product?._id}
                            className="bg-white rounded-xl border hover:shadow-md duration-300 transition-all relative flex flex-col justify-between "
                        >
                            <span className="absolute top-2 left-2 px-2 py-1 text-white rounded-[0.5rem] text-[0.7rem] bg-red-600 overflow-hidden">
                                GET {product.discount}% OFF
                            </span>

                            <div className="w-full min-h-44 flex items-center justify-center bg-gray-100 overflow-hidden rounded-[0.5rem]">
                                {product?.images?.length > 0 ? (
                                    <img
                                        src={product?.images[0]}
                                        alt="Product"
                                        className="w-full h-44 object-cover"
                                    />
                                ) : (
                                    <span className="text-gray-500">No Image Available</span>
                                )}
                            </div>

                            <div className="flex flex-col p-[1rem]  gap-1 items-start">
                                <h3 className="text-sm line-clamp-2">{product?.name}</h3>

                                <div className="flex items-center gap-1 text-yellow-400 text-xl">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <span key={i}>{i < product?.rating ? "★" : "★" }</span>
                                    ))}
                                </div>

                               <div className="w-full flex  items-center  justify-between">
                                 <div className="flex">
                                    <p className="text-base font-medium">₹ {product?.price}</p>
                                  
                                </div>

                                {product?.isBestSeller && (
                                    <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-md font-medium">
                                        Best Seller
                                    </span>
                                )}
                                <Link
                                    to={`/product/${product?._id}`}
                                    className="bg-bg-color text-white flex-wrap px-3 py-2 text-xs font-light rounded-lg"
                                >
                                    View Details
                                </Link>
                               </div>
                            </div>

                        </div>
                    ))}
            </div>
        </div>
    );
};

export default Products;
