import React from "react";
import notfound from "../../../assets/not-found-data.avif";

const PendingEpinRequest = () => {

    const data = [
        {
            requestedDate: "20 Mar 2025",
            expiryDate: "25 Mar 2025",
            pinCount: 5,
            amount: 33.85,
        },
        {
            requestedDate: "18 Mar 2025",
            expiryDate: "23 Mar 2025",
            pinCount: 3,
            amount: 20.31,
        },
        {
            requestedDate: "15 Mar 2025",
            expiryDate: "20 Mar 2025",
            pinCount: 8,
            amount: 54.16,
        },
    ];

    return (
        <div className=" bg-white">
            <div className="overflow-x-auto">
                <table className="w-full  text-sm text-left border-gray-200">
                    <thead>
                        <tr className="">
                            <th className=" p-2 whitespace-nowrap text-left">Requested Date</th>
                            <th className=" p-2 whitespace-nowrap text-left">Expiry Date</th>
                            <th className=" p-2 whitespace-nowrap text-left">Requested Pin Count</th>
                            <th className=" p-2 whitespace-nowrap text-left">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        data.length  > 0 ? (
                            data.map((request, index) => (
                                <tr key={index} className="border-b">
                                    <td className="p-2 whitespace-nowrap  py-4">{request.requestedDate}</td>
                                    <td className="p-2 whitespace-nowrap  py-4">{request.expiryDate}</td>
                                    <td className="p-2 whitespace-nowrap  py-4">{request.pinCount}</td>
                                    <td className="p-2 whitespace-nowrap  py-4">¥ {request.amount}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="p-4 text-center text-gray-500">
                                    <img
                                        src={notfound}
                                        alt="No Data"
                                        className="mx-auto w-52 h-52"
                                    />
                                    
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PendingEpinRequest;
