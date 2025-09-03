import React from 'react'

const E_pinList = () => {
    const epins = [
        { id: 1, pin: "jeSbvpkj6I", amount: "6.77", balance: "6.77", status: "Deleted", expiry: "16 Oct 2024" },
        { id: 2, pin: "jj8NEMDGlQ", amount: "6.77", balance: "6.77", status: "Deleted", expiry: "16 Oct 2024" },
        { id: 3, pin: "q3NKxXnpHi", amount: "6.77", balance: "6.77", status: "Deleted", expiry: "16 Oct 2024" },
        { id: 4, pin: "m2QRUZjTK4", amount: "6.77", balance: "6.77", status: "Expired", expiry: "16 Oct 2024" },
        { id: 5, pin: "vytF7sKutL", amount: "6.77", balance: "6.77", status: "Deleted", expiry: "16 Oct 2024" },
    ];
    return (
        <div>
            <div className="bg-white rounded text-sm">
                <div className="grid xl:grid-cols-4 lg:grid-cols-3 grid-cols-2  gap-5 mb-4  p-2">
                    <input type="text" placeholder="E-pin" className="border p-2 rounded " />
                    <select className="border p-2 rounded ">
                        <option>Select Amount</option>
                    </select>
                    <select className="border p-2 rounded ">
                        <option>Select Status</option>
                    </select>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full  text-sm text-left">
                        <thead>
                            <tr className="">
                                <th className="p-2 whitespace-nowrap ">E-pin</th>
                                <th className="p-2 whitespace-nowrap ">Amount</th>
                                <th className="p-2 whitespace-nowrap ">Balance Amount</th>
                                <th className="p-2 whitespace-nowrap ">Status</th>
                                <th className="p-2 whitespace-nowrap ">Expiry Date</th>
                                <th className="p-2 whitespace-nowrap ">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {epins.map((item) => (
                                <tr key={item.id} className="border-b">
                                    <td className="p-2 whitespace-nowrap  py-3">{item.pin}</td>
                                    <td className="p-2 whitespace-nowrap  py-3">₹ {item.amount}</td>
                                    <td className="p-2 whitespace-nowrap  py-3 text-green-500">₹ {item.balance}</td>
                                    <td className={`p-2 whitespace-nowrap  py-3 ${item.status === "Expired" ? "text-red-500" : "text-gray-500"}`}>{item.status}</td>
                                    <td className="p-2 whitespace-nowrap  py-3">{item.expiry}</td>
                                    <td className="p-2 whitespace-nowrap  py-3">
                                        <button className="bg-bg-color text-white px-2 py-1 rounded">Action</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default E_pinList