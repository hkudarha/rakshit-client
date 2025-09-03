// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import img from "../../../assets/images/loginNew.jpg";
// import { MainContent } from "../../../constants/mainContent";
// import { FaPhone } from "react-icons/fa6";
// import OtpPopup from "../../../Component/OtpPopup ";
// import Swal from "sweetalert2";
// import { userLogin, verifyOtp } from "../../../api/user.api";
// import { setUser } from "../../../store/slice/userSlice";
// import { useDispatch } from "react-redux";
// import LoadingSpinner from "../../../Component/LoadingSpinner";
// import { FaEnvelope } from "react-icons/fa";

// const Login = () => {
//   const [formData, setFormData] = useState({ email: "" });
//   const [isOtpOpen, setIsOtpOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     try {
//       e.preventDefault();
//       setLoading(true);
//       const response = await userLogin(formData)
//       setLoading(false);

//       if (response?.success) {
//         Swal.fire({
//           title: "OTP Sent!",
//           text: `OTP Sent Successfully`,
//           icon: "success",
//           confirmButtonColor: "#248398",
//           confirmButtonText: "Verify your OTP",
//         })
//         setIsOtpOpen(true);
//       }
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Oops!",
//         text: error?.response?.data?.message || "Something went wrong",
//       });
//     }
//   };


//   const handleOtpSubmit = async (otp) => {
//     const payload = { otp, email: formData.email };
//     const response = await verifyOtp(payload)
//     if (response?.success) {
//       Swal.fire({
//         title: "Login Successful!",
//         text: `OTP Verified: ${otp}`,
//         icon: "success",
//         confirmButtonColor: "#248398",
//         confirmButtonText: "Go to Website",
//       }).then(() => {
//         setIsOtpOpen(false);
//         dispatch(setUser(response?.user));
//         localStorage.setItem("token", response.token);
//         localStorage.setItem("role", response?.user?.role)
//         navigate("/");
//       });

//     }

//   }
//   return (
//     <div
//       className="w-screen h-screen xl:p-20 flex items-center justify-center lg:p-16 md:p-10 p-4"
//       style={{
//         backgroundImage: `url(${img})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       <div className="w-full md:w-2/6 py-10 p-4 bg-white/30 backdrop-blur-md rounded-3xl border shadow-[0_0_10px_rgba(0,0,0,0.1)] flex flex-col items-center">
//         <img src={MainContent.logo1} alt="Bionova Logo" className="py-4 h-28" />

//         <h2 className="text-3xl font-bold text-bg-color/80 text-center mb-6">Login</h2>
//         <form onSubmit={handleLogin} className="space-y-4 w-full">
//           <div className="relative w-full">
//             <div className="bg-bg-color p-2 rounded-lg absolute left-2 top-1">
//               <FaEnvelope className="text-white" />
//             </div>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-2 pl-12 border rounded-lg outline-none"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-bg-color text-white py-2 rounded-lg transition"
//             disabled={loading}
//           >
//             {loading ? <LoadingSpinner /> : "Login"}
//           </button>
//           <div className="">
//             <Link to="/register">
//               <p className="text-sm text-center">
//                 Don't have an account?
//                 <span className="text-bg-color cursor-pointer"> Register</span>
//               </p>
//             </Link>
//           </div>
//         </form>
//       </div>

//       <OtpPopup
//         isOpen={isOtpOpen}
//         onClose={() => setIsOtpOpen(false)}
//         onSubmit={handleOtpSubmit}
//       />
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import img from "../../../assets/images/loginNew.jpg";
import logo from "../../../assets/logo.png"
import { MainContent } from "../../../constants/mainContent";
import Swal from "sweetalert2";
import { userLogin } from "../../../api/user.api"; // <-- ab OTP verify use nahi hoga
import { setUser } from "../../../store/slice/userSlice";
import { useDispatch } from "react-redux";
import LoadingSpinner from "../../../Component/LoadingSpinner";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await userLogin(formData); 
      setLoading(false);
  
      if (response?.success) {
        Swal.fire({
          title: "Login Successful!",
          text: `Welcome ${response?.user?.firstName || ""}`,
          icon: "success",
          confirmButtonColor: "#248398",
        }).then(() => {
          dispatch(setUser(response?.user));
          // console.log(response,"reponse")
          localStorage.setItem("token", response?.token);
          localStorage.setItem("role", response?.role);
          navigate("/");
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Invalid Credentials",
          text: response?.message || "User not found or password incorrect",
        });
      }
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: error?.response?.data?.message || "Something went wrong",
      });
    }
  };
  

  return (
    <div
      className="w-screen h-screen xl:p-20 flex items-center justify-center lg:p-16 md:p-10 p-4"
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full md:w-2/6 py-10 p-4 bg-white/30 backdrop-blur-md rounded-3xl border shadow-[0_0_10px_rgba(0,0,0,0.1)] flex flex-col items-center">
       <Link to="/">
        <img src={MainContent?.logo1} alt="Bionova Logo" className="py-4 h-32" />
       </Link>

        <h2 className="text-3xl font-bold text-gray-700 text-center mb-6">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4 w-full">
          {/* Email */}
          <div className="relative w-full">
            
            <input
              // type="email"
              name="email"
              placeholder="Email"
              value={formData?.email}
              onChange={handleChange}
              className="w-full p-2  border rounded-lg outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="relative w-full">
        
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData?.password}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg transition"
            disabled={loading}
          >
            {loading ? <LoadingSpinner /> : "Login"}
          </button>

          <div className="mt-2 text-center">
            <Link to="/register">
              <p className="text-sm">
                Don't have an account?
                <span className="text-green-700 cursor-pointer"> Register</span>
              </p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
