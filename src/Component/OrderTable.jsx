import React, { useState } from "react";
import { motion } from "framer-motion";
export default function OrderTable({ data, isLoading, orders }) {
    console.log(data, "data")
    const [searchInput, setSearchInput] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;

    // filter by orderId, userId, date
    const filteredData =
        data?.filter(
            (order) =>
                order?.orderId?.toLowerCase().includes(searchInput?.toLowerCase()) ||
                order?.user?.toLowerCase().includes(searchInput?.toLowerCase()) ||
                order?.createdAt?.toLowerCase().includes(searchInput?.toLowerCase())
        ) || [];

    const totalPages = Math.ceil(filteredData?.length / rowsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    return (
        <div className="p-4 bg-white rounded-xl overflow-hidden">
            {/* Search Box */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by Order ID, User ID, or Date"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md outline-none text-sm"
                />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="table-auto w-full border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200 text-left">
                            <th className="border p-2">Order ID</th>
                            <th className="border p-2">User ID</th>
                            <th className="border p-2">Product Name</th>
                            <th className="border p-2">Mobile</th>
                            <th className="border p-2">Pincode</th>
                            <th className="border p-2">Address</th>
                            <th className="border p-2">Amount</th>
                            <th className="border p-2">Payment</th>
                            <th className="border p-2">Status</th>
                            <th className="border p-2">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders && orders?.length > 0 ? (
                            orders?.map((order) => (
                                <tr key={order?._id} className="hover:bg-gray-50">
                                    <td className="border p-2">{order?._id}</td>
                                    <td className="border p-2">{order?.user}</td>
                                    <td className="border p-2">{order?.name}</td>
                                    <td className="border p-2">{order?.mobile}</td>
                                    <td className="border p-2">{order?.pincode}</td>
                                    <td className="border p-2">{order?.address}</td>
                                    <td className="border p-2">₹{order?.totalAmount}</td>
                                    <td className="border p-2">{order?.paymentMethod}</td>
                                    <td className="border p-2">{order?.status}</td>
                                    <td className="border p-2">
                                        {new Date(order?.createdAt).toLocaleDateString()}{" "}
                                        {new Date(order?.createdAt).toLocaleTimeString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="7"
                                    className="border border-gray-300 p-4 text-center text-gray-500"
                                >
                                    No Orders Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
                <span className="text-gray-600">Rows per page: {rowsPerPage}</span>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                        disabled={currentPage === 1}
                    >
                        Prev
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-2 py-1 border rounded ${currentPage === i + 1 ? "bg-bg-color text-white" : "hover:bg-gray-100"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
