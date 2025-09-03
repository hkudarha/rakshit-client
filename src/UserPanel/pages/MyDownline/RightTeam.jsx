import React, { useEffect, useState } from "react";
import { getAllRightTeams } from "../../../api/user.api";
import PageLoader from "../../../Component/PageLoader";

const RightTeam = () => {
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await getAllRightTeams();
        // console.log(response, "RighrTeam response");
        if (response?.data?.rightTeam) {
          setTeamData(response?.data?.rightTeam);
        }
      } catch (error) {
        console.error("Error fetching team:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <PageLoader />
      </div>
    );
  }

  // Pagination calculations
  const totalPages = Math.ceil(teamData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = teamData.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Right Team</h2>

      {teamData?.length > 0 ? (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">User ID</th>
                {/* <th className="p-3 border">Name</th> */}
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Referred By</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((member, index) => (
                <tr
                  key={member._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3 border text-center">
                    {startIndex + index + 1}
                  </td>
                  <td className="p-3 border font-mono">{member?.userId} <br /> {member?.name}</td>
                  {/* <td className="p-3 border">{member?.name}</td> */}
                  <td className="p-3 border">{member?.email}</td>
                  <td className="p-3 border">
                    <div>
                      <span className="font-medium">{member?.referredBy?.name}</span>
                      <br />
                      <span className="text-gray-500 text-xs">
                        {member?.referredBy?.userId}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="flex justify-between items-center p-4 bg-gray-50 border-t">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
            >
              Previous
            </button>

            <span className="text-gray-700">
              Page <b>{currentPage}</b> of <b>{totalPages}</b>
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
            >
              Next
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No members in right Team</p>
      )}
    </div>
  );
};

export default RightTeam;
