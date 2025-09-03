
import { useState } from "react";
import React from 'react'
import E_pinList from "./E_pinList";
import E_pinTransferHistory from "./E_pinTransferHistory";
import PendingEpinRequest from "./PendingEpinRequest";

const E_pinComponent = () => {
    const [activeTab, setActiveTab] = useState("E-pin List");


    return (
        <div className="">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-4 mb-6">
                {[
                    { title: "Active E-Pin Count", value: "1.64k", icon: "⏳" },
                    { title: "Active E-Pin Balance", value: "0", icon: "✅" },
                    { title: "Pending E-Pin Request", value: "1.23k", icon: "💵" },
                ].map((card, index) => (
                    <div key={index} className="bg-white/30 border-2 border-white p-4 rounded-lg flex gap-2 justify-between items-center">
                        <div>
                            <p className="text-gray-500 text-sm">{card.title}</p>
                            <p className="text-xl font-bold ">₹ {card.value}</p>
                        </div>
                        <div className="p-1 bg-bg-color rounded-lg">
                            <span className="text-2xl">{card.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex space-x-4 border-b">
                {["E-pin List", "Pending E-Pin Request", "E-pin Transfer History"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`p-2 text-sm  ${activeTab === tab ? "border-b-2 border-bg-color bg-bg-color rounded-t text-white px-5" : "text-gray-500 "}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            {activeTab === "E-pin List" && (
                <E_pinList />
            )}
            {activeTab === "Pending E-Pin Request" && (
                <PendingEpinRequest />
            )}
            {activeTab === "E-pin Transfer History" && (
                <E_pinTransferHistory />
            )}
        </div>
    );
};

export default E_pinComponent;
