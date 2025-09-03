import React, { useState, useEffect } from "react";
import { getProfile } from "../../../api/user.api";
import { Building2, CreditCard, User, Landmark, Tag, MapPin } from "lucide-react";

export const Account = () => {
  const [account, setAccount] = useState({
    bankName: "",
    ifsc: "",
    accountNumber: "",
    holderName: "",
    accountType: "",
    branch: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();
        if (response?.data?.success && response?.data?.user) {
          const user = response.data.user;
          setAccount({
            bankName: user.bankDetails?.bankName || "",
            ifsc: user.bankDetails?.ifscCode || "",
            accountNumber: user.bankDetails?.accountNo || "",
            holderName: user.name || "",
            accountType: "Savings", // Default value
            branch: user.bankDetails?.branchName || "",
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6" />
            My Bank Account
          </h1>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Bank Name */}
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Building2 className="w-5 h-5" />
              <span>Bank Name</span>
            </div>
            <span className="font-semibold text-gray-900">
              {account.bankName || "Not available"}
            </span>
          </div>

          {/* IFSC */}
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Tag className="w-5 h-5" />
              <span>IFSC Code</span>
            </div>
            <span className="font-semibold text-gray-900">
              {account.ifsc || "Not available"}
            </span>
          </div>

          {/* Account Number */}
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <CreditCard className="w-5 h-5" />
              <span>Account Number</span>
            </div>
            <span className="font-semibold text-gray-900 tracking-wider">
              {account.accountNumber || "Not available"}
            </span>
          </div>

          {/* Holder Name */}
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <User className="w-5 h-5" />
              <span>Account Holder</span>
            </div>
            <span className="font-semibold text-gray-900">
              {account.holderName || "Not available"}
            </span>
          </div>

          {/* Account Type */}
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Landmark className="w-5 h-5" />
              <span>Account Type</span>
            </div>
            <span className="font-semibold text-gray-900">
              {account.accountType || "Not available"}
            </span>
          </div>

          {/* Branch */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span>Branch</span>
            </div>
            <span className="font-semibold text-gray-900">
              {account.branch || "Not available"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
