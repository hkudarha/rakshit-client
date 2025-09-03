import React, { useState } from "react";

const epinData = [
  { name: "Binaryaddon (binaryaddon)", epin: "VIPDTLp5Zj", amount: "¥ 6.77", date: "16 Sep 2024", status: "Transferred" },
  { name: "Binaryaddon (binaryaddon)", epin: "XkhzXDqVex", amount: "¥ 6.77", date: "16 Apr 2024", status: "Transferred" },
  { name: "Binaryaddon (binaryaddon)", epin: "WfX6WzKKnv", amount: "¥ 6.77", date: "16 Apr 2024", status: "Transferred" },
  { name: "Binaryaddon (binaryaddon)", epin: "ToLpUh8GbU", amount: "¥ 6.77", date: "16 Apr 2024", status: "Transferred" },
  { name: "Binaryaddon (binaryaddon)", epin: "jn2tUlfJtW", amount: "¥ 6.77", date: "16 Apr 2024", status: "Transferred" },
];

const E_pinTransferHistory = () => {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(epinData);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setFilteredData(
      epinData.filter((item) => item.name.toLowerCase().includes(value.toLowerCase()))
    );
  };

  return (
    <div className=" ">
      <div className="overflow-x-auto">
        <table className="w-full bg-white  text-sm text-left">
          <thead>
            <tr className="">
              <th className="p-2 whitespace-nowrap ">Member Name</th>
              <th className="p-2 whitespace-nowrap ">E-Pin</th>
              <th className="p-2 whitespace-nowrap ">Amount</th>
              <th className="p-2 whitespace-nowrap ">Transferred Date</th>
              <th className="p-2 whitespace-nowrap ">Transferred/Received</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-2 whitespace-nowrap py-4 ">{item.name}</td>
                <td className="p-2 whitespace-nowrap py-4 ">{item.epin}</td>
                <td className="p-2 whitespace-nowrap py-4 ">{item.amount}</td>
                <td className="p-2 whitespace-nowrap py-4 ">{item.date}</td>
                <td className="p-2 whitespace-nowrap py-4 ">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


export default E_pinTransferHistory