import React, { useEffect, useState } from "react";

const ReferralMemberList = ({ referralMember }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // ✅ अब partners से data ले रहे हैं
  const partners = referralMember?.partners || [];

  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // 🔍 Search by Name, Email, UserId
  const filteredData = partners.filter((partner) => {
    const name = partner?.name?.toLowerCase() || "";
    const email = partner?.email?.toLowerCase() || "";
    const userId = partner?.userId?.toLowerCase() || "";
    return (
      name.includes(searchInput.toLowerCase()) ||
      email.includes(searchInput.toLowerCase()) ||
      userId.includes(searchInput.toLowerCase())
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
  const paginatedData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div className="p-4 bg-white rounded-xl overflow-hidden shadow-sm">
      {/* 🔍 Search Input */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by Name, Email, UserId"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md outline-none text-sm"
        />
      </div>

      {/* 📋 Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-sm text-left">
          <thead>
            <tr>
              <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">
                Name
              </th>
              <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">
                Email
              </th>
              <th className="border border-gray-300 font-medium p-2 whitespace-nowrap">
                User ID
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {/* Loader */}
            {loading ? (
              Array.from({ length: rowsPerPage }).map((_, index) => (
                <tr key={index} className="animate-pulse">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <td key={i} className="border border-gray-300 p-2">
                      <div className="h-6 w-1/2 bg-gray-200 rounded"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : paginatedData.length > 0 ? (
              paginatedData.map((partner, index) => (
                <tr key={partner._id || index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-2 whitespace-nowrap font-light">
                    {partner?.name || "N/A"}
                  </td>
                  <td className="border border-gray-300 p-2 whitespace-nowrap font-light">
                    {partner?.email || "N/A"}
                  </td>
                  <td className="border border-gray-300 p-2 whitespace-nowrap font-light">
                    {partner?.userId || "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="border border-gray-300 p-4 text-center text-gray-500"
                >
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 📄 Pagination */}
      <div className="flex justify-between items-center mt-4">
        <span className="text-gray-600">
          Rows per page: {rowsPerPage} | Showing{" "}
          {paginatedData.length} of {filteredData.length}
        </span>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-2 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
            disabled={loading || currentPage === 1}
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-2 py-1 border rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
              disabled={loading}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="px-2 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
            disabled={loading || currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferralMemberList;
