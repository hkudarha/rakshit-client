import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
import { TransferMoneyToUser } from "../../../api/user.api";
import { Send, SendHorizontal } from "lucide-react";
import Swal from "sweetalert2";

const TransferFund = () => {
  // const purchaseWallet = useSelector((store) => store?.user?.Wallet?.purchaseWallet);
    const [userId, setUserId] = useState("");
    const [amount, setAmount] = useState("");

    const handleTransfer = async (e) => {
        e.preventDefault();
        if (!userId || !amount) {
          return Swal.fire({
            icon: "warning",
            title: "Missing Fields",
            text: "Please fill both fields",
          });
        }
      
        try {
          const res = await TransferMoneyToUser({ userId, amount });
      
          if (res?.data?.success) {
            Swal.fire({
              icon: "success",
              title: "Transfer Success",
              text: res?.data?.message || "Money has been transferred successfully",
            });
            setUserId("");
            setAmount("");
            // if you want to refresh history, call it here (make sure you import it)
            // fetchHistory();
          } else {
            Swal.fire({
              icon: "error",
              title: "Transfer Failed",
              text: Response?.message || Response?.data?.message || "Something went wrong",
              
            });
          }
          
        } catch (err) {
          console.error("Transfer error:", err);
          Swal.fire({
            icon: "error",
            title: "Transfer Failed",
            text: err?.response?.data?.message || "Something went wrong",
          });
        }
      };
      

    return (
        <div className="p-6 max-w-4xl mx-auto">
            {/* Heading */}
            <div className="flex items-center gap-2 mb-6">
                <Send className="text-blue-600 w-8 h-8 " />
                <h1 className="text-2xl font-bold text-gray-800">
                    Transfer Money to User Account 
                </h1>
            </div>

            {/* Form */}
            <form
                onSubmit={handleTransfer}
                className="bg-white shadow-md rounded-xl p-5 flex flex-col gap-4 mb-8"
            >
                <div>
                    <label className="block text-sm font-medium mb-1">User ID</label>
                    <input
                        type="text"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        className="w-full border rounded-lg p-2"
                        placeholder="Enter user ID"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Amount</label>
                    <input
                        type="number"
                        min={1}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full border rounded-lg p-2"
                        placeholder="Enter amount"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                >
                    Transfer Money 
                </button>
            </form>

 

        </div>
    );
};

export default TransferFund;
