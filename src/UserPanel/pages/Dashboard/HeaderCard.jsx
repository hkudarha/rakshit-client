import React from 'react'
import { BiMoney, BiMoneyWithdraw } from 'react-icons/bi';
import { FaFileAlt } from 'react-icons/fa';
import { FaGlobe, FaUser } from 'react-icons/fa6';
import { GiTakeMyMoney } from 'react-icons/gi';
import { MdOutlineShoppingCart } from 'react-icons/md';
const HeaderCard = ({data}) => {
    if (!data) return null;
     
    const totalEarning = data?.TotalEarning || 0
    const eWallet = data?.EwalletBalance || 0
    const mainBalance = data?.mainBalance || 0
    const coupon = data?.totalCoupons?.length
    const order = data?.pagination?.totalOrders || 0
   const withdrawalAmount= data?.WithdrawalAmount || 0
    const dummy = [
        {
            title: "Total Earning",
            value:  totalEarning ,
            symbol: "₹",
            status: "up",
            icon: <BiMoney />,
        },
        {
            title: "E-Wallet Balance",
            value: eWallet,
            symbol: "₹",
            status: "up",
            icon: <GiTakeMyMoney />,
        },
        // {
        //     title: "Main Balance",
        //     value: mainBalance,
        //     symbol: "₹",
        //     status: "down",
        //     icon: <FaGlobe />,
        // },
        // {
        //     title: "Total Coupons",
        //     value: coupon,
        //     symbol: "₹",
        //     status: "down",
        //     icon: <FaFileAlt />,
        // },
        {
            title: "Total Orders",
            value: order,
            // symbol: "₹",
            status: "down",
            icon: <MdOutlineShoppingCart />,
        },
        {
            title: "Total Withdrawal Amount",
            value: withdrawalAmount,
            symbol: "₹",
            status: "down",
            icon: <BiMoneyWithdraw />,
        },
    ];
    

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {dummy?.map((stat, index) => (
                    <div
                        key={index}
                        className="px-4 py-3 bg-white/30 border-2 border-white rounded-xl flex gap-2 justify-between items-center"
                    >
                        <div className="space-y-1">
                            <h4 className="text-sm text-gray-500">
                                {stat.title}
                            </h4>
                            <h3 className="text-xl font-semibold flex gap-1 items-end">
                                {stat.symbol}
                                {stat.value}
                                <span
                                    className={`text-xs font-light ${stat.status === "up"
                                            ? "text-green-500"
                                            : "text-red-500"
                                        }`}
                                >
                                    {stat.change}
                                </span>
                            </h3>
                        </div>
                        <div>
                            <div
                                className={`w-10 flex items-center justify-center text-xl h-10 rounded-xl bg-bg-color`}
                            >
                                <p className={`text-white`}>{stat.icon}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HeaderCard