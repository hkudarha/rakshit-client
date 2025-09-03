import React, { useState, useEffect } from "react";
import { getUserfundTransferHistory } from "../../../api/user.api";

const TransferFundHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = transactions.slice(startIndex, startIndex + itemsPerPage);

  const fetchHistory = async () => {
    try {
      const res = await getUserfundTransferHistory();
      if (res?.data?.success) {
        setTransactions(res?.data?.transaction || []); 
      } else {
        setTransactions([]);
      }
    } catch (err) {
      console.error("Error fetching history", err);
      setTransactions([]);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Transaction History</h2>

      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm font-semibold">
              <th className="p-3 border">Txn ID</th>
              <th className="p-3 border">User</th>
              <th className="p-3 border">From User</th>
              <th className="p-3 border">Amount</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Description</th>
              <th className="p-3 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((t) => (
                <tr key={t._id}>
                  <td className="border px-4 py-2">{t?._id}</td>
                  <td className="border px-4 py-2">
                    <div className="font-medium">{t?.user?.name}</div>
                    <div className="text-xs text-gray-500">{t?.user?.userId}</div>
                  </td>
                  <td className="border px-4 py-2">
                    <div className="font-medium">{t?.fromUser?.name}</div>
                    <div className="text-xs text-gray-500">{t?.fromUser?.userId}</div>
                  </td>
                  {/* ✅ Amount with + / - sign and color */}
                  <td
                    className={`border px-4 font-semibold py-2 ${
                      t?.type === "credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t?.type === "debit" ? `-₹${t?.amount}` : `₹${t?.amount}`}
                  </td>
                  <td
                    className={`border px-4 py-2 font-medium ${
                      t?.type === "credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t?.type}
                  </td>
                  <td className="border px-4 py-2">{t?.description}</td>
                  <td className="border px-4 py-2">
                    {new Date(t?.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default TransferFundHistory;
