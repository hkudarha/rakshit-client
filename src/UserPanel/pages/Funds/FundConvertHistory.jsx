import React, { useEffect, useState } from "react";
import { fundConvertHistory } from "../../../api/user.api";

export const FundConvertHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fundConvertHistory();
        if (res?.data?.success) {
          setHistory(res.data.walletConversionHistory);
        }
      } catch (error) {
        console.log("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <p className="text-center py-10 text-gray-500">Loading history...</p>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Fund Conversion History
      </h2>

      {history.length === 0 ? (
        <p className="text-center text-gray-500">No conversion history found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 shadow-md rounded-lg">
            <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">User Id</th>
                <th className="px-4 py-3 text-left">From Wallet</th>
                <th className="px-4 py-3 text-left">To Wallet</th>
                <th className="px-4 py-3 text-center">Amount</th>
                <th className="px-4 py-3 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, idx) => (
                <tr
                  key={item._id}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-100"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {new Date(item.date).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 capitalize text-sm text-gray-700">
                    {item.userId}
                  </td>
                  <td className="px-4 py-3 capitalize text-sm text-gray-700">
                    {item.fromWallet}
                  </td>
                  <td className="px-4 py-3 capitalize text-sm text-gray-700">
                    {item.toWallet}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold text-green-600">
                    ₹{item.amountTransferred}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {item.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
