import React, { useEffect, useState } from "react";
import { getFundRequestHistory } from "../../../api/user.api";

export const FundRequestHistory = () => {
    const [fundRequests, setFundRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await getFundRequestHistory();
                if (res?.data?.success) {
                    setFundRequests(res.data.fundRequests || []);
                }
            } catch (err) {
                console.error("Error fetching fund request history:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) {
        return <p className="text-center">Loading...</p>;
    }

    if (!fundRequests.length) {
        return <p className="text-center">No fund requests found.</p>;
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Fund Request History</h2>
            <table className="w-full border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2 border">UserId</th>
                        <th className="p-2 border">Amount</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Bank</th>
                        <th className="p-2 border">UTR Number</th>
                        <th className="p-2 border">Payment Proof</th>
                        <th className="p-2 border">Request Date</th>
                    </tr>
                </thead>
                <tbody>
                    {fundRequests.map((req) => (
                        <tr key={req._id} className="text-center">
                            <td className="p-2 border">{req?.userId}</td>
                            <td className="p-2 border">₹{req?.amount}</td>
                            <td
                                className={`p-2 border font-medium ${req.requestStatus === "Pending"
                                        ? "text-yellow-500"
                                        : req.requestStatus === "Approved"
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }`}
                            >
                                {req.requestStatus}
                            </td>
                            <td className="p-2 border">{req?.BankDetails?.bankName || "-"}</td>
                            <td className="p-2 border">{req?.utrNumber || "-"}</td>
                            <td className="p-2 border">
                                {req.paymentProof ? (
                                    <a
                                        href={req.paymentProof}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 underline"
                                    >
                                        View Proof
                                    </a>
                                ) : (
                                    "-"
                                )}
                            </td>
                            <td className="p-2 border">
                                {req?.requestDate
                                    ? new Date(req?.requestDate).toLocaleString()
                                    : "-"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
