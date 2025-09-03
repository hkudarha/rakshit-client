import React, { useState ,useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import img from "../../../assets/images/loginNew.jpg";
import { MainContent } from "../../../constants/mainContent";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa6";
import { Routers } from "../../../constants/Routes";
import { userRegister } from "../../../api/user.api";
import { verifyOtp } from "../../../api/user.api";
import { emailValidator, nameValidator, phoneValidator } from "../../../utils/inputValidator";
import OtpPopup from "../../../Component/OtpPopup ";
import { useDispatch } from "react-redux";
import { setUser } from "../../../store/slice/userSlice";
import LoadingSpinner from "../../../Component/LoadingSpinner";
import { useSearchParams } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        sponsorId: "",  
        password: "",
        leg: "",
    });
    
    const [isOtpOpen, setIsOtpOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
     const [searchParam] = useSearchParams()

 useEffect(() => {
    const ref = searchParam.get("ref");
    if (ref){
        setFormData((prev)=> ({...prev, sponsorId:ref}));  // referral autofill
    }
 }, [searchParam]);
    const validate = () => {
        const validationErrors = {};
        let isValid = true;

        const nameError = nameValidator(formData.name);
        const phoneError = phoneValidator(formData.mobile);
        const emailError = emailValidator(formData.email);

        if (nameError) {
            validationErrors.name = nameError;
            isValid = false;
        }

        if (phoneError) {
            validationErrors.mobile = phoneError;
            isValid = false;
        }

        if (emailError) {
            validationErrors.email = emailError;
            isValid = false;
        }

        setErrors(validationErrors);
        return isValid;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            const response = await userRegister(formData);
            // console.log(response);

            if (response?.success) {
                Swal.fire({
                    title: "Success",
                    text: response?.message,
                    icon: "success",
                    confirmButtonColor: " #248398",
                    confirmButtonText: "OK",
                });
                setIsOtpOpen(true);
            }else{
                Swal.fire({
                    title: "Error",
                    text: response.response?.data?.message,
                    icon: "error",
                    confirmButtonColor: " #248398",
                    confirmButtonText: "OK",
                });
            }
        } catch (error) {
            console.error("Registration failed:", error);
            Swal.fire({
                title: "Error!",
                text: "Registration failed. Please try again.",
                icon: "error",
                confirmButtonColor: " #248398",
                confirmButtonText: "OK",
            });
        } finally {
            setLoading(false);
        }

    };

    const handleOtpSubmit = async (otp) => {
        const payload = {
            email: formData.email,
            otp: otp,
        };
        const response = await verifyOtp(payload);
        if (response?.success) {
            localStorage.setItem("token", response.token);
            localStorage.setItem("role", response?.user?.role)
            dispatch(setUser(response?.user))
            Swal.fire({
                title: "Registration Successful!",
                text: `OTP Verified: ${otp}`,
                icon: "success",
                confirmButtonColor: " #248398",
                confirmButtonText: "Go to Website",
            }).then(() => {
                setIsOtpOpen(false);
                navigate("/");
            });
        };
    }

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
                <img src={MainContent.logo1} alt="Bionova Logo" className="py-4 h-32" />
               </Link>
                <h2 className="text-3xl font-bold text-gray-700 text-center mb-6">
                    Register
                </h2>
                <form
                    onSubmit={handleRegister}
                    className="w-full bg-white p-6 rounded-2xl shadow-xl space-y-6"
                >
                  
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       
                        <div className="relative w-full">
                        
                            <input
                                type="text"
                                name="sponsorId"  
                                placeholder="Sponsor ID"
                                value={formData.sponsorId}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-bg-color focus:border-bg-color transition"
                                // required
                            />

                        </div>

                        {/* Full Name */}
                        <div className="relative w-full">
                            
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-bg-color focus:border-bg-color transition"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="relative w-full">
                           
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-bg-color focus:border-bg-color transition"
                                required
                            />
                        </div>

                        {/* Phone */}
                        <div className="relative w-full">
                            
                            <input
                                type="tel"
                                name="mobile"
                                placeholder="Phone"
                                value={formData.mobile}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-bg-color focus:border-bg-color transition"
                                required
                                maxLength="10"
                                pattern="^\d{10}$"
                            />
                        </div>

                        {/* Password */}
                        <div className="relative w-full">
                          
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-bg-color focus:border-bg-color transition"
                                required
                            />
                        </div>

                        {/* Leg Selection - Radio Buttons */}
                        <div className="relative w-full">
                            <p className="mb-1 text-gray-700 font-medium text-sm">Choose Your Leg</p>
                            <div className="flex items-center gap-4 pl-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="leg"
                                        value="Left"
                                        checked={formData.leg === "Left"}
                                        onChange={handleChange}
                                        className="h-4 w-4 text-bg-color focus:ring-bg-color border-gray-300"
                                    />
                                    <span className="text-gray-700 text-sm">Left</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="leg"
                                        value="Right"
                                        checked={formData.leg === "Right"}
                                        onChange={handleChange}
                                        className="h-4 w-4 text-bg-color focus:ring-bg-color border-gray-300"
                                    />
                                    <span className="text-gray-700 text-sm">Right</span>
                                </label>
                            </div>
                        </div>


                    </div>



                    {/* Submit button */}
                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:shadow-xl transition"
                        disabled={loading}
                    >
                        {loading ? <LoadingSpinner /> : "Register"}
                    </button>

                    {/* Login link */}
                    <div>
                        <Link to={Routers.Login}>
                            <p className="text-sm text-center">
                                Already have an account?{" "}
                                <span className="text-green-700 font-semibold cursor-pointer">Login</span>
                            </p>
                        </Link>
                    </div>
                </form>

            </div>


            <OtpPopup isOpen={isOtpOpen} onClose={() => setIsOtpOpen(false)} onSubmit={handleOtpSubmit} />
        </div>
    );
};

export default Register;
