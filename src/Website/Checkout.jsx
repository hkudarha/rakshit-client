import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Address from "./Address";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";
import { getCarts, getProfile, PlaceOrder, verifyPayment } from "../api/user.api";
import PageLoader from "../Component/PageLoader";

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState("Cash");
    const [epinCode, setEpinCode] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const { coupon, cartItems, totalPrice } = location.state || { coupon: null, cartItems: [] };
    const totalAmount = totalPrice || 0;
    const defaultDeliveryCharge = 70;
    const [selectedAddress, setSelectedAddress] = useState(null);
    const deliveryCharge = paymentMethod === "Pickup" ? 0 : defaultDeliveryCharge;
    const [useMyBalance, setUseMyBalance] = useState(false);
    const [loading, setLoading] = useState(true);

    const user = useSelector(store => store?.user);
    const [userBalance ,setUserBalance ] = useState();
    
    const fetchBalance = async () => {
        try {
            const response = await getProfile()
            // console.log(response.data.user);
            setUserBalance(response?.data?.user?.balance )
        } catch (error) {
            console.log(error);
            
        } finally{
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchBalance()
    }, [])
    
    const [appliedBalance, setAppliedBalance] = useState(0);
    const [finalTotal, setFinalTotal] = useState(totalAmount + deliveryCharge);
    const [isApplied, setIsApplied] = useState(false);
    const [remainingBalance, setRemainingBalance] = useState(userBalance);

    const [data, setData] = useState({
        userId: user.user._id,
        coupon: coupon,
        paymentMethod: paymentMethod,
        address: selectedAddress,
        epinCode: epinCode,
        useMyBalance: useMyBalance,
        type : "Product"
    });

    useEffect(() => {
        setFinalTotal((totalAmount + deliveryCharge) - appliedBalance);
        setRemainingBalance(userBalance - appliedBalance);

        // Update order data when dependencies change
        setData(prev => ({
            ...prev,
            paymentMethod,
            address: selectedAddress,
            epinCode,
            useMyBalance,
            type: "Product"
        }));
    }, [paymentMethod, selectedAddress, epinCode, totalAmount, deliveryCharge, appliedBalance, userBalance]);

    const handleApplyBalance = () => {
        if (userBalance >= 100) {
            const usableBalance = userBalance - 100;
            const amountToDeduct = Math.min(usableBalance, totalAmount + deliveryCharge);
            setAppliedBalance(amountToDeduct);
            setUseMyBalance(true);
            setIsApplied(true);
        } else {
            Swal.fire({
                title: "Insufficient Balance!",
                text: "You must have at least ₹100 to apply balance.",
                icon: "warning",
                confirmButtonColor: "#90479B",
                confirmButtonText: "OK",
            });
        }
    };

    const handlePayment = async () => {
        try {
            const updatedData = {
                ...data,
                paymentMethod,
                address: selectedAddress,
                epinCode,
                useMyBalance,
                type: "Product"
            };
            if(updatedData.address === null){
                Swal.fire({
                    title: "Address Required!",
                    text: "Please select an address to proceed.",
                    icon: "warning",
                    confirmButtonColor: "#90479B",
                    confirmButtonText: "OK",
                });
                return;
            }
            const orderData = await PlaceOrder(updatedData);
            console.log(orderData, "asjdfasjdajsgddhasa");
            // if (orderData.data.order) {
            //     if (paymentMethod === "Cash" || paymentMethod === "Pickup") {
            //         Swal.fire("Order Placed!", "Your order has been successfully placed.", "success");
            //         await getCarts(user.user._id);
            //         return navigate('/');
            //     }
            // }
            if (orderData.data.order) {
                if (paymentMethod === "Wallet") {
                    Swal.fire("Order Placed!", "Your order has been successfully placed.", "success");
                    await getCarts(user.user._id);
                    return navigate('/');
                }
            }
            // if (orderData.data.orderId) {
            //     if (paymentMethod === "Razorpay") {
            //         const options = {
            //             key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            //             amount: orderData.data.amount * 100,
            //             currency: "INR",
            //             name: "My Shop",
            //             description: "Complete your order",
            //             order_id: orderData.data.orderId,
            //             handler: async function (response) {
            //                 const paymentData = {
            //                     razorpay_order_id: response.razorpay_order_id,
            //                     razorpay_payment_id: response.razorpay_payment_id,
            //                     razorpay_signature: response.razorpay_signature,
            //                     userId: user.user._id,
            //                     address: selectedAddress,
            //                     coupon: coupon
            //                 };

            //                 const verification = await verifyPayment(paymentData);
            //                 if (verification) {
            //                     Swal.fire("Payment Successful!", "Your order has been placed.", "success");
            //                     await getCarts(user.user._id);
            //                     navigate('/');
            //                 }
            //             },
            //             prefill: {
            //                 name: "John Doe",
            //                 email: "johndoe@example.com",
            //                 contact: "9876543210",
            //             },
            //             theme: { color: "#3399cc" },
            //         };

            //         const razorpay = new window.Razorpay(options);
            //         razorpay.open();
            //     }
            // }

        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: err?.response?.data?.message || "Something went wrong!",
            });
        }
    };
    if (loading) {
        return (
           <PageLoader/>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
            <div className="w-full lg:w-2/3 border bg-white p-6 rounded-lg">
                <Address selectedAddress={selectedAddress} setSelectedAddress={setSelectedAddress} />
            </div>

            <div className="w-full lg:w-1/3 border h-fit bg-white p-6 rounded-lg lg:sticky lg:top-5">
                <h2 className="text-lg font-bold mb-4">Your Order</h2>
                <div className="py-4 border-b">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mt-2">
                        <span>Delivery Charges</span>
                        <span className={paymentMethod === "Pickup" ? "line-through" : ""}>
                            ₹{defaultDeliveryCharge.toFixed(2)}
                        </span>
                    </div>
                </div>

                <div className="flex justify-between py-2">
                    <div className="flex gap-2">
                        <span>Balance</span>
                        <span>₹{userBalance} {isApplied && <sub className="text-green-500"> ₹{remainingBalance}</sub>}</span>
                    </div>
                    {userBalance >= 100 && (
                        <button
                            className={`px-3 py-2 text-sm rounded-full ${isApplied ? 'bg-gray-400 cursor-not-allowed' : 'bg-bg-color text-white'}`}
                            onClick={handleApplyBalance}
                            disabled={isApplied}
                        >
                            {isApplied ? "Applied" : "Apply"}
                        </button>
                    )}
                </div>

                <div className="flex gap-2 justify-between">
                    <span>Usable Balance</span>
                    <span className="text-red-500"> - ₹ {appliedBalance} </span>
                </div>

                <div className="flex justify-between py-2">
                    <span>Total Amount</span>
                    <span>₹{finalTotal}</span>
                </div>

                {/* <div className="flex gap-1 mt-4 items-center">
                    <input
                        type="text"
                        value={epinCode}
                        onChange={(e) => setEpinCode(e.target.value)}
                        className="w-full px-3 text-sm py-2 bg-white rounded-full outline-none border border-gray-500 text-black"
                        placeholder="E-pin (voucher)"
                    />
                    <button className="px-5 py-2 rounded-full bg-black text-white">Apply</button>
                </div> */}

                <div className="mt-4">
                    {["Wallet"].map(method => (
                        <label key={method} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="payment"
                                checked={paymentMethod === method}
                                onChange={() => setPaymentMethod(method)}
                            />
                            {method === "Razorpay" ? "Online" : method}
                        </label>
                    ))}
                </div>

                <button onClick={handlePayment} className="w-full mt-4 px-5 py-2 bg-bg-color text-white rounded-md">
                    Place Order
                </button>
            </div>
        </div>
    );
};

export default Checkout;
