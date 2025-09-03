import React, { useState, useEffect } from "react";
import { RefreshCcw } from "lucide-react";
import Swal from "sweetalert2";
import { FundConverter, getWalletsAmount } from "../../../api/user.api";

export const FundConvert = () => {
  const [commissionWallet, setCommissionWallet] = useState(0);
  const [purchaseWallet, setPurchaseWallet] = useState(0);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Page load par wallets fetch karo
  const fetchWallets = async () => {
    try {
      const res = await getWalletsAmount();
      if (res?.data?.user?.length > 0) {
        const wallets = res?.data?.user[0]?.wallets;
        setCommissionWallet(wallets?.commissionWallet || 0);
        setPurchaseWallet(wallets?.purchaseWallet || 0);
      }
    } catch (err) {
      Swal.fire("Error", "Failed to load wallet balances", "error");
    }
  };

  useEffect(() => {
    fetchWallets();
  }, []);

  // 🔹 Convert funds
  const handleConvert = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      return Swal.fire("Invalid", "Please enter a valid amount", "warning");
    }
    if (amount > commissionWallet) {
      return Swal.fire(
        "Insufficient Balance",
        "Not enough funds in Commission Wallet",
        "error"
      );
    }

    setLoading(true);
    try {
      const res = await FundConverter({ amount }); // convert API
      if (res?.data?.success) {
        Swal.fire("Success", `₹${amount} converted successfully`, "success");
        setAmount("");
        // 🔹 conversion ke baad wallets ko refresh karo
        fetchWallets();
      } else {
        Swal.fire("Error", res?.data?.message || "Conversion failed", "error");
      }
    } catch (err) {
      Swal.fire("Error", "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <RefreshCcw className="w-8 h-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800">Fund Convert</h1>
      </div>

      {/* Wallet Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <h2 className="text-gray-500 text-sm">Commission Wallet</h2>
          <p className="text-xl font-bold text-green-600">₹{commissionWallet}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <h2 className="text-gray-500 text-sm">Purchase Wallet</h2>
          <p className="text-xl font-bold text-blue-600">₹{purchaseWallet}</p>
        </div>
      </div>

      {/* Convert Form */}
      <form
        onSubmit={handleConvert}
        className="bg-white shadow-md rounded-xl p-6 flex flex-col gap-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Enter Amount to Convert
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring focus:ring-indigo-200 outline-none"
            placeholder="Enter amount"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
        >
          {loading ? "Converting..." : "Convert Now"}
        </button>
      </form>
    </div>
  );
};
