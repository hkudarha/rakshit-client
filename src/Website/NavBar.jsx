import React from "react";
import { Link, NavLink, Router, useNavigate } from "react-router-dom";
import { MainContent } from "../constants/mainContent";
import { Routers } from "../constants/Routes";
import { IoIosArrowRoundForward, IoIosSearch, IoMdHome } from "react-icons/io";



const NavBar = () => {
  const navigate = useNavigate();
  const navlinks = [
    { label: "Home", path: "/" },
    { label: "About US", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Contact Us", path: "/contact" },
    // { label: "Franchise Login", path: "/franchise-login" },
    // { label: "Franchise Registration", path: "/franchise-registration" }
  ];

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); 

  const isLoggedIn = !!token;

  const handleAuthAction = () => {
    if (!isLoggedIn) {
      navigate(Routers.Login);
    } else {
      if (role === "franchise") {
        navigate(Routers.FranchisePanel); 
      } else {
        navigate(Routers.UserPanel);
      }
    }
  };

  return (
    <div className="flex justify-between items-center py-3 px-4 shadow-md  fixed z-30 w-full bg-white top-0 left-0 ">
      {/* Logo */}
      <div className="flex items-center gap-4 w-full md:w-1/5">
        <Link to={"/"}>
          <img src={MainContent.logo1} alt="logo" className="lg:w-[10rem] w-16" />
        </Link>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center justify-center gap-8 w-3/5">
        {navlinks.map((link, index) => (
          <NavLink
            to={link.path}
            key={index}
            className={({ isActive }) =>
              `relative text-[#051B2E] text-sm font-medium transition duration-300 
               hover:text-bg-color 
               after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 
               after:bg-bg-color after:transition-all after:duration-300 
               hover:after:w-full
               ${isActive ? "text-bg-color after:w-full" : ""}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Right Side Buttons */}
      <div className="md:flex hidden items-center gap-4 w-full md:w-1/5 justify-end">
        <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition">
          <IoIosSearch className="text-lg font-bold" />
        </button>

        <button
          onClick={handleAuthAction}
          className="text-white text-sm flex items-center gap-3 bg-bg-color pl-5 pr-2 py-2 rounded-md shadow-md hover:shadow-lg transition"
        >
          {isLoggedIn ? (
            <>
              Go to {role === "franchise" ? "Franchise Dashboard" : "User Dashboard"}{" "}
              <IoMdHome className="text-2xl" />
            </>
          ) : (
            <>
              Login <IoIosArrowRoundForward className="text-2xl" />
            </>
          )}
        </button>
      </div>

      {/* Mobile Button */}
      <div className="md:hidden">
        <button
          onClick={handleAuthAction}
          className="text-white md:text-sm text-xs flex items-center gap-3 bg-bg-color pl-5 pr-2 py-1 rounded-md shadow-md"
        >
          {isLoggedIn ? (
            <>
              {role === "franchise" ? "Franchise" : "Dashboard"} <IoMdHome className="text-2xl" />
            </>
          ) : (
            <>
              Login <IoIosArrowRoundForward className="text-2xl" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default NavBar;
