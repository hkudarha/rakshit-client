import React, { useState, useEffect } from "react";
import { QrCode } from "lucide-react";
import Swal from "sweetalert2";
import { getBankDetail, FundRequestFromUser } from "../../../api/user.api";
import PageLoader from "../../../Component/PageLoader";

export const FundRequest = () => {
  const [paymentType, setPaymentType] = useState("");
  const [method, setMethod] = useState("UPI");
  const [utr, setUtr] = useState("");
  const [file, setFile] = useState(null);
  const [amount, setAmount] = useState("");
  const [bankList, setBankList] = useState([]);
  const [loading, setloading] = useState(false);

  // ✅ Bank Details Fetch
  useEffect(() => {
    const fetchBankDetails = async () => {
      try {
        const res = await getBankDetail();
        // console.log("Bank API Response:", res);

        if (res?.data?.success) {
          const banks = res?.data?.data || [];
          setBankList(banks);

          if (banks.length > 0) {
            setPaymentType(banks[0]._id); // ✅ Default pehla bank _id select
          }
        } else {
          Swal.fire("Error", "No bank details found", "error");
        }
      } catch (err) {
        console.error("Bank fetch error", err);
        Swal.fire("Error", "Failed to load bank details", "error");
      }
    };
    fetchBankDetails();
  }, []);

  // ✅ File to Base64 Converter
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // ✅ Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!utr || !file || !amount || !paymentType) {
      Swal.fire("Missing Fields", "Please fill all fields", "warning");
      return;
    }

    try {
      setloading(true);   // 👈 show loader before API
      const base64Slip = await fileToBase64(file);
      const payload = {
        method,
        paymentType, // ✅ yaha pe bank ka _id bhejna hai
        amount,
        utrNo: utr,
        paymentSlip: base64Slip,
      };

      console.log("Payload Submit:", payload);

      const res = await FundRequestFromUser(payload);
      console.log("Fund Request Response:", res);

      if (res?.data?.success) {
        Swal.fire("Success!", "Fund Request Submitted Successfully!", "success");
        setUtr("");
        setFile(null);
        setAmount("");
      } else {
        Swal.fire("Error", res?.data?.message || "Something went wrong", "error");
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to submit fund request", "error");
    }
    finally {
      setloading(false);  // 👈 always hide loader after API completes
    }
  };

  return (

    <>
      {/* Loader Overlay */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  bg-opacity-50 z-[9999]">
          <PageLoader />
        </div>
      )}

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <QrCode className="text-blue-600 w-7 h-7" /> Fund Request
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT SIDE (Form) */}
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-xl p-6 flex flex-col gap-5"
          >
            {/* Method Type */}
            <div>
              <label className="block text-sm font-medium mb-1">Method Type</label>
              <input
                type="text"
                value={method}
                readOnly
                className="w-full border rounded-lg p-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* Payment Type (Bank Name) */}
            <div>
              <label className="block text-sm font-medium mb-1">Bank Name</label>
              <select
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                {bankList.map((bank) => (
                  <option key={bank?._id} value={bank?._id}>
                    {bank?.bankName}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border rounded-lg p-2"
                placeholder="Enter Amount"
              />
            </div>

            {/* UTR No */}
            <div>
              <label className="block text-sm font-medium mb-1">UTR No.</label>
              <input
                type="text"
                value={utr}
                onChange={(e) => setUtr(e.target.value)}
                className="w-full border rounded-lg p-2"
                placeholder="Enter UTR number"
              />
            </div>

            {/* Payment Slip Upload */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Upload Payment Slip
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full border rounded-lg p-2"
              />
              {file && (
                <p className="text-xs text-gray-500 mt-1">
                  Selected: {file?.name}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Fund Request
            </button>
          </form>

          {/* RIGHT SIDE (QR Preview) */}
          <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold mb-4">Scan QR Code & Pay</h2>
            <img
              src={
                bankList.find((b) => b?._id === paymentType)?.qrCode ||
                "/images/default_qr.png"
              }
              alt="QR Code"
              className="w-60 h-60 object-contain border rounded-lg shadow"
            />
            <p className="text-sm text-gray-500 mt-3">
              Selected:{" "}
              {bankList.find((b) => b?._id === paymentType)?.bankName || ""}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
