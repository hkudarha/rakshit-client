import React, { useEffect, useState } from "react";
import Button from "../../../Component/Button";
import { getUserOrders } from "../../../api/user.api";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
export default function OrderHistoryReport() {
    const user = useSelector((store) => store?.user);
    const userId = user?.user?._id;
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await getUserOrders(); // API se fetch
            // API ka response -> response.data.orders
            // console.log(response.data.data.orders, "response");
            setOrders(response?.data?.data?.orders || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const [searchInput, setSearchInput] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 5;

    // 🔎 Search logic
    const filteredData = orders?.filter(
        (order) =>
            order?.orderId?.toLowerCase().includes(searchInput?.toLowerCase()) ||
            order?.user?.name?.toLowerCase().includes(searchInput?.toLowerCase()) ||
            order?.createdAt?.includes(searchInput)
    );

    const totalPages = Math.ceil((filteredData?.length || 0) / rowsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    return (
        <div className="p-4 bg-white rounded-xl overflow-hidden">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-medium text-gray-800">Order History Report</h2>
                <Button title={"View all"} d={"order-history"} />
            </div>
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by Order ID, Customer Name, or Date"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md outline-none text-sm"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 text-sm text-left">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">SR No.</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Order ID</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Customer Name</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Order Date</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Product</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Total Amount (Rs)</th>
                            <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Payment Method</th>
                            {/* <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">Order Status</th>   */}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array.from({ length: rowsPerPage }).map((_, index) => (
                                <tr key={index}>
                                    {[...Array(8)].map((_, i) => (
                                        <td key={i} className="border border-gray-300 p-2">
                                            <motion.div
                                                className="h-4 bg-gray-200 rounded animate-pulse"
                                                initial={{ opacity: 0.5 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                            />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            paginatedData.map((order, index) => (
                                <tr key={order?._id} className="hover:bg-gray-50">
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{index + 1}</td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{order?.orderId}</td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{order?.user?.name}</td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">
                                        {new Date(order?.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">
                                        {order?.product?.name}
                                    </td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{order?.totalAmount}</td>
                                    <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{order?.paymentMethod}</td>
                                    {/* <td className="border border-gray-300 p-2 whitespace-nowrap font-light">{order?.status}</td> */}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-between items-center mt-4">
                <span className="text-gray-600">Rows per page: {rowsPerPage}</span>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                        Prev
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-2 py-1 border rounded ${
                                currentPage === i + 1 ? "bg-bg-color text-white" : "hover:bg-gray-100"
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
