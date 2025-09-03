import React, { useEffect, useState } from "react";
import { getDirectTeams } from "../../../api/user.api";
import PageLoader from "../../../Component/PageLoader";

export const DirectTeam = () => {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const response = await getDirectTeams();
        console.log(response, "response");
        if (response?.data?.data?.partners) {
          setReferrals(response?.data?.data?.partners);
        }
      } catch (error) {
        console.error("Error fetching direct team", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReferrals();
  }, []);

  if (loading) {
    return (
      <p className="text-center">
        <PageLoader />
      </p>
    );
  }

  // Pagination logic
  const totalPages = Math.ceil(referrals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = referrals.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="p-4">
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-4 py-2 border-b">
          <h2 className="text-lg font-bold">Direct Referral Team</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">User ID</th>
                <th className="px-4 py-2 border">Email</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((ref, index) => (
                  <tr key={ref?._id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-4 py-2 border">{ref?.name}</td>
                    <td className="px-4 py-2 border">{ref?.userId}</td>
                    <td className="px-4 py-2 border">{ref?.email}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center px-4 py-4 text-gray-500"
                  >
                    No direct referrals found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        {referrals.length > itemsPerPage && (
          <div className="flex justify-between items-center px-4 py-3 border-t bg-gray-50">
            <button
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
            >
              Prev
            </button>
            <span className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
