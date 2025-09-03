// import React, { useState } from 'react'
// import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
// import { FaHome, FaSignOutAlt } from "react-icons/fa";
// import { IoIosNotificationsOutline } from "react-icons/io";
// import { MainContent } from "../constants/mainContent";
// import { MdAccountBox } from "react-icons/md";
// import defaultProfile from "../assets/manageMembers/defaultProfile.png";
// import { GrMoney } from "react-icons/gr";
// import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
// import { Routers } from "../constants/Routes";
// import { useDispatch, useSelector } from 'react-redux';
// import { clearUser } from '../store/slice/userSlice';
// import { BanknoteArrowUp, FileText, User, Users } from 'lucide-react';
// import { ChevronDown, ChevronUp } from "lucide-react";
// import { FundConvert } from '../UserPanel/pages/Funds/FundConvert';

// const Layout = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openMenu, setOpenMenu] = useState(null); // submenu state
//   const navigate = useNavigate();
//   const location = useLocation();
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//     dispatch(clearUser());
//     navigate(Routers.Login);
//   };

//   const userInfo = useSelector(store => store?.user?.user);

//   let page = location.pathname.split("/")[1];
//   page = page ? page.charAt(0).toUpperCase() + page.slice(1) : "Dashboard";
//   page = page.replace(/-/g, " ");
//   if (page.includes(" ")) {
//     page = page
//       .split(" ")
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(" ");
//   }

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const toggleMenu = (label) => {
//     setOpenMenu(openMenu === label ? null : label);
//   };

//   const menuItems = [
//     { path: Routers.UserPanel, label: "Dashboard", icon: <FaHome /> },
//     { path: Routers.Member, label: "Referral Members", icon: <FaHome /> },
//     { path: Routers.ReferEarn, label: "Refer&Earn", icon: <Users /> },

//     {
//       // path: Routers.Member,
//       label: "My Downline",
//       icon: <Users />,
//       children: [
//         { path: Routers.Direct, label: "Direct", icon: <GrMoney />,  },
//         { path: Routers.LeftTeam, label: "Left Team",icon: <GrMoney /> },
//         { path: Routers.RightTeam, label: "Right Team", icon: <GrMoney />, },
//       ],
//     },
//     {

//       label: "Fund",
//       icon: <BanknoteArrowUp />,
//       children: [
//         { path: Routers.TransferFund, label: "Transfer Fund", icon: <GrMoney />,  },
//         { path: Routers.FundRequest, label: "Fund Request", icon: <GrMoney />, },
//         { path: Routers.FundConvert, label: "Fund convert ",icon: <GrMoney /> },
//         { path: Routers.TransferFundHistory, label: "Transfer Fund history", icon: <GrMoney />,  },
//         { path: Routers.FundRequestHistory, label: "Fund Request History", icon: <GrMoney />, },
//         { path: Routers.FundConvertHistory, label: "Fund convert History",icon: <GrMoney /> },

//       ],
//     },

//     { path: Routers.OrderHistory, label: "Order History", icon: <FaHome /> },
//     { path: Routers.Wallet, label: "Income History", icon: <FaHome /> },
//     { path: Routers.Payout, label: "Withdrawal", icon: <FaHome /> },
//     { path: Routers.MyProfile, label: "MyProfile", icon: <User /> },
//     { path: Routers.Account, label: "Account", icon: <MdAccountBox /> },
//     { path: Routers.Kyc , label: "KYC", icon: <FileText /> },
//   ];

//   const actionButtons = [
//     {
//       label: "Notification",
//       icon: <IoIosNotificationsOutline />,
//       bgColor: "bg-[#94E9B8]",
//       func: () => {
//         navigate(Routers.Notification);
//       },
//     },
//     {
//       label: "Logout",
//       icon: <FaSignOutAlt />,
//       bgColor: "bg-[#F04B4B]",
//       func: handleLogout,
//     },
//   ];

//   return (
//     <div className="flex gap-4 justify-end w-full h-screen bg-bg-color1">
//       <div className={`md:pl-5 md:py-5`}>
//         <div
//           className={`absolute md:relative z-50 h-full bg-white md:rounded-xl flex flex-col transition-all duration-300
//             ${isSidebarOpen ? "left-0" : "-left-full md:left-0"}
//           `}
//         >
//           {/* Profile Section */}
//           <div className="p-4 flex">
//             <div className="w-full h-16 flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <div className="w-12 h-12 overflow-hidden rounded-md">
//                   <img
//                     src={defaultProfile}
//                     alt="profile"
//                     className="h-full object-cover w-full"
//                   />
//                 </div>
//                 <div className="text-xs">
//                   <p className="whitespace-wrap capitalize">{userInfo?.name}</p>
//                   <p className="text-xs opacity-50 capitalize">{userInfo?.role}</p>
//                 </div>
//               </div>
//               <button
//                 onClick={toggleSidebar}
//                 className="text-lg focus:outline-none bg-bg-color text-white rounded-md p-1 ml-5"
//               >
//                 <FiChevronsLeft />
//               </button>
//             </div>
//           </div>

//           {/* Menu List */}
//           <div className="px-4 text-sm">
//             <p className="text-gray-400">MANAGEMENT</p>
//           </div>
//           <nav className="scrollbar-left flex-1 overflow-y-auto">
//             <ul className="space-y-2 py-2 px-4">
//               {menuItems.map((menu) => {
//                 const isActive = location.pathname === menu.path;
//                 if (menu.children) {
//                   return (
//                     <li key={menu.label}>
//                       <button
//                         onClick={() => toggleMenu(menu.label)}
//                         className={`flex w-full items-center justify-between rounded-2xl p-2 group text-sm transition-colors ${isActive
//                             ? "bg-bg-color text-white font-medium"
//                             : "text-[#454751]/70 hover:bg-bg-color hover:text-white font-light"
//                           }`}
//                       >
//                         <div className="flex items-center gap-2">
//                           <div
//                             className={`p-2 rounded-lg ${isActive ? "bg-white text-bg-color" : "bg-gray-200"
//                               }`}
//                           >
//                             <p className="text-base group-hover:text-bg-color">
//                               {menu.icon}
//                             </p>
//                           </div>
//                           {menu.label}
//                         </div>
//                         {openMenu === menu.label ? (
//                           <ChevronUp size={20} />
//                         ) : (
//                           <ChevronDown size={20} />
//                         )}
//                       </button>
//                       {openMenu === menu.label && (
//                         <ul className="ml-5 mt-1 space-y-2 text-xl ">
//                           {menu.children.map((child) => (
//                             <li key={child.path}>
//                               <Link
//                                 onClick={() => setIsSidebarOpen(false)}
//                                 to={child.path}
//                                 className={`flex items-center gap-2 px-2 py-2 text-sm rounded-md ${location.pathname === child.path
//                                     ? "bg-bg-color text-white"
//                                     : "text-[#454751]/70 hover:bg-bg-color hover:text-white"
//                                   }`}
//                               >
//                                 {child.icon && (
//                                   <span className="text-base">{child.icon}</span>
//                                 )}
//                                 {child.label}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </li>
//                   );
//                 }

//                 return (
//                   <li key={menu.path}>
//                     <Link
//                       onClick={() => setIsSidebarOpen(false)}
//                       to={menu.path}
//                       className={`flex items-center gap-2 hover:gap-3 transition-gap duration-300 rounded-2xl p-2 group text-xs ${isActive
//                           ? "bg-bg-color text-white font-medium"
//                           : "text-[#454751]/70 hover:bg-bg-color hover:text-white font-light"
//                         }`}
//                     >
//                       <div
//                         className={`p-2 rounded-lg ${isActive ? "bg-white text-bg-color" : "bg-gray-200"
//                           }`}
//                       >
//                         <p className="text-base group-hover:text-bg-color">{menu.icon}</p>
//                       </div>
//                       {menu.label}
//                     </Link>
//                   </li>
//                 );
//               })}
//             </ul>
//           </nav>

//           {/* Action Buttons */}
//           <div className="px-4 py-2 space-y-1 ">
//             <p className="text-gray-400 text-sm ">OTHERS</p>
//             {actionButtons.map(({ label, icon, bgColor, func }, index) => (
//               <div key={index} className="p-2">
//                 <button
//                   onClick={func}
//                   className="flex w-full items-center text-[#101616] duration-500 transition-all gap-2 text-xs font-medium"
//                 >
//                   <div className={`p-2 ${bgColor} text-base text-white rounded-lg`}>
//                     {icon}
//                   </div>
//                   {label}
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Logo */}
//           <div className="p-4 flex justify-between items-center text-center font-medium text-xl">
//             <img
//               src={MainContent.logo1}
//               alt="Bionova Logo"
//               className="w-[80px] h-auto"
//             />
//           </div>
//         </div>
//         <div
//           className={`hidden md:block h-full w-28 bg-bg-color absolute top-0 ${isSidebarOpen ? "-left-full" : "left-0"
//             }`}
//         ></div>
//       </div>

//       {/* Main Content */}
//       <div
//         className={`flex flex-col w-full duration-200 ${isSidebarOpen ? "w-full" : "md:w-[calc(100%-280px)]"
//           } flex-shrink-0`}
//       >
//         <main className="overflow-y-auto px-2">
//           <header className="flex items-center pt-3 justify-between my-2">
//             <div className="flex items-center gap-2">
//               <button
//                 onClick={toggleSidebar}
//                 className={`text-lg focus:outline-none bg-bg-color text-white rounded-md p-1 ${!isSidebarOpen ? "hidden" : "block"
//                   }`}
//               >
//                 <FiChevronsRight />
//               </button>
//               <button
//                 onClick={toggleSidebar}
//                 className={`block md:hidden text-lg focus:outline-none bg-bg-color text-white rounded-md p-1 ${isSidebarOpen ? "hidden" : "block"
//                   }`}
//               >
//                 <FiChevronsRight />
//               </button>
//               <div className="flex flex-col gap-2">
//                 <p className="text-xs opacity-50">Pages</p>
//                 <p className="text-bg-color md:font-bold text-sm md:text-lg px-2">{page}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3 md:gap-5">
//               <Link to={Routers.webiste}>
//                 <button className="px-2 py-2 md:py-2 md:px-4 bg-bg-color text-white text-xs md:text-sm rounded-md">
//                   Continue shopping
//                 </button>
//               </Link>
//             </div>
//           </header>
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Layout;

import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate, Router } from "react-router-dom";
import { FaHistory, FaHome, FaSignOutAlt } from "react-icons/fa";
import { IoIosNotificationsOutline } from "react-icons/io";
import { MainContent } from "../constants/mainContent";
import { MdAccountBox, MdHistory, MdWorkHistory } from "react-icons/md";
import defaultProfile from "../assets/manageMembers/defaultProfile.png";
import { GrMoney } from "react-icons/gr";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import { Routers } from "../constants/Routes";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../store/slice/userSlice";
import { BanknoteArrowUp, FileText, User, Users } from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { persistor } from "../store/store";
import { BiMoneyWithdraw } from "react-icons/bi";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { AiFillFund } from "react-icons/ai";
import { GoArrowSwitch, GoCrossReference } from "react-icons/go";
import { TbBinaryTreeFilled } from "react-icons/tb";
import { TbBinaryTree } from "react-icons/tb";
import { TbBinaryTree2Filled } from "react-icons/tb";
import { LuHistory } from "react-icons/lu";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const role = localStorage.getItem("role"); // "user" or "franchise"
  const userInfo = useSelector((store) => store?.user?.user);

  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("persist:user");

    dispatch(clearUser());

    await persistor.flush();
    await persistor.purge();

    window.location.href = Routers.Login;
  };

  // ----------- MENU CONFIG BASED ON ROLE -----------
  let menuItems = [];

  if (role === "user") {
    menuItems = [
      { path: Routers.UserPanel, label: "Dashboard", icon: <FaHome size={18} /> },
      // { path: Routers.Member, label: "Referral Members", icon: <Users /> },
      { path: Routers.ReferEarn, label: "Refer & Earn", icon: <Users  /> },

      {
        label: "My Downline",
        icon: <Users />,
        children: [
          { path: Routers.Direct, label: "Direct", icon: <TbBinaryTree2Filled /> },
          { path: Routers.LeftTeam, label: "Left Team", icon: <TbBinaryTreeFilled /> },
          { path: Routers.RightTeam, label: "Right Team", icon: <TbBinaryTree /> },
        ],
      },
      {
        label: "Fund",
        icon: <BanknoteArrowUp />,
        children: [
          { path: Routers.TransferFund, label: "Transfer Fund", icon: <FaMoneyBillTransfer  /> },
          { path: Routers.FundRequest, label: "Fund Request", icon: <AiFillFund  /> },
          { path: Routers.FundConvert, label: "Fund Convert", icon: <GoArrowSwitch /> },
          { path: Routers.TransferFundHistory, label: "Transfer History", icon: <LuHistory /> },
          { path: Routers.FundRequestHistory, label: "Request History", icon: <MdHistory /> },
          { path: Routers.FundConvertHistory, label: "Convert History", icon: <LuHistory /> },
        ],
      },

      { path: Routers.OrderHistory, label: "Order History", icon: <FaHistory  size={18}/> },
      { path: Routers.Wallet, label: "Income History", icon: <MdWorkHistory  size={18}/> },
      { path: Routers.Payout, label: "Withdrawal", icon: <BiMoneyWithdraw size={18} /> },
      { path: Routers.MyProfile, label: "My Profile", icon: <User /> },
      { path: Routers.Account, label: "Account", icon: <MdAccountBox  size={18}/> },
      { path: Routers.Kyc, label: "KYC", icon: <FileText /> },
    ];
  } else if (role === "franchise") {
    menuItems = [
      // { path: Routers.FranchiseLogin, label: "Franchise Dashboard", icon: <FaHome /> },
      // { path: Routers.FranchiseRegistration, label: "Register Member", icon: <Users /> },
      { path: Routers.FranchisePanel, label: "Dashboard", icon: <FaHome /> },
      { path: Routers.Products, label: "Product", icon: <FileText /> },
      { path: "/franchise-wallet", label: "Wallet", icon: <GrMoney /> },
      { path: "/franchise-profile", label: "Profile", icon: <User /> },
    ];
  }

  const actionButtons = [
    {
      label: "Notification",
      icon: <IoIosNotificationsOutline />,
      bgColor: "bg-[#94E9B8]",
      func: () => {
        navigate(Routers.Notification);
      },
    },
    {
      label: "Logout",
      icon: <FaSignOutAlt />,
      bgColor: "bg-[#F04B4B]",
      func: handleLogout,
    },
  ];

  // ---------- PAGE TITLE ----------
  let page = location.pathname.split("/")[1];
  page = page ? page.charAt(0).toUpperCase() + page.slice(1) : "Dashboard";
  page = page.replace(/-/g, " ");
  if (page.includes(" ")) {
    page = page
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  // ---------- JSX ----------
  return (
    <div className="flex gap-4 justify-end w-full h-screen bg-bg-color1">
      {/* Sidebar */}
      <div className={`md:pl-5 md:py-5`}>
        <div
          className={`absolute md:relative z-50 h-full bg-white md:rounded-xl flex flex-col transition-all duration-300
            ${isSidebarOpen ? "left-0" : "-left-full md:left-0"}
          `}
        >
          {/* Profile Section */}
          <div className="p-4 flex">
            <div className="w-full h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 overflow-hidden rounded-md">
                  <img
                    src={defaultProfile}
                    alt="profile"
                    className="h-full object-cover w-full"
                  />
                </div>
                <div className="text-xs">
                  <p className="whitespace-wrap capitalize">{userInfo?.name}</p>
                  <p className="text-xs opacity-50 capitalize">{role}</p>
                </div>
              </div>
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="text-lg focus:outline-none bg-bg-color text-white rounded-md p-1 ml-5"
              >
                <FiChevronsLeft />
              </button>
            </div>
          </div>

          {/* Menu */}
          <div className="px-4 text-sm">
            <p className="text-gray-400">MANAGEMENT</p>
          </div>
          <nav className="scrollbar-left flex-1 overflow-y-auto">
            <ul className="space-y-2 py-2 px-4">
              {menuItems.map((menu) => {
                const isActive = location.pathname === menu.path;
                if (menu.children) {
                  return (
                    <li key={menu.label}>
                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === menu.label ? null : menu.label
                          )
                        }
                        className={`flex w-full items-center justify-between rounded-2xl p-2 group text-sm transition-colors ${
                          isActive
                            ? "bg-bg-color text-white font-medium"
                            : "text-[#454751]/70 hover:bg-bg-color hover:text-white font-light"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`p-2 rounded-lg ${
                              isActive
                                ? "bg-white text-bg-color"
                                : "bg-gray-200"
                            }`}
                          >
                            {menu.icon}
                          </div>
                          {menu.label}
                        </div>
                        {openMenu === menu.label ? (
                          <ChevronUp size={20} />
                        ) : (
                          <ChevronDown size={20} />
                        )}
                      </button>
                      {openMenu === menu.label && (
                        <ul className="ml-5 mt-1 space-y-2 text-xl ">
                          {menu.children.map((child) => (
                            <li key={child.path}>
                              <Link
                                to={child.path}
                                className={`flex items-center gap-2 px-2 py-2 text-sm rounded-md ${
                                  location.pathname === child.path
                                    ? "bg-bg-color text-white"
                                    : "text-[#454751]/70 hover:bg-bg-color hover:text-white"
                                }`}
                              >
                                {child.icon && (
                                  <span className="text-xl">{child.icon}</span>
                                )}
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }
                return (
                  <li key={menu.path}>
                    <Link
                      to={menu.path}
                      className={`flex items-center gap-2 hover:gap-3 transition-gap duration-300 rounded-2xl p-2 group text-xs ${
                        isActive
                          ? "bg-bg-color text-white font-medium"
                          : "text-[#454751]/70 hover:bg-bg-color hover:text-white font-light"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-lg ${
                          isActive ? "bg-white text-bg-color" : "bg-gray-200"
                        }`}
                      >
                        {menu.icon}
                      </div>
                      {menu.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Action Buttons */}
          <div className="px-4 py-2 space-y-1">
            <p className="text-gray-400 text-sm">OTHERS</p>
            {actionButtons.map(({ label, icon, bgColor, func }, index) => (
              <div key={index} className="p-2">
                <button
                  onClick={func}
                  className="flex w-full items-center text-[#101616] duration-500 transition-all gap-2 text-xs font-medium"
                >
                  <div
                    className={`p-2 ${bgColor} text-base text-white rounded-lg`}
                  >
                    {icon}
                  </div>
                  {label}
                </button>
              </div>
            ))}
          </div>

          {/* Logo */}
          <div className="p-4 flex justify-between items-center text-center font-medium text-xl">
            <img
              src={MainContent.logo1}
              alt="Logo"
              className="w-[80px] h-auto"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`flex flex-col w-full duration-200 ${
          isSidebarOpen ? "w-full" : "md:w-[calc(100%-280px)]"
        } flex-shrink-0`}
      >
        <main className="overflow-y-auto px-2">
          <header className="flex items-center pt-3 justify-between my-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="block md:hidden text-lg focus:outline-none bg-bg-color text-white rounded-md p-1"
              >
                <FiChevronsRight />
              </button>
              <div className="flex flex-col gap-2">
                <p className="text-xs opacity-50">Pages</p>
                <p className="text-bg-color md:font-bold text-sm md:text-lg px-2">
                  {page}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 md:gap-5">
              {role === "user" && (
                <Link to={Routers.webiste}>
                  <button className="px-2 py-2 md:py-2 md:px-4 bg-bg-color text-white text-xs md:text-sm rounded-md">
                    Continue shopping
                  </button>
                </Link>
              )}
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
