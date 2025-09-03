import React, { useState, useEffect } from "react";
// react-router-dom is needed for navigation. Make sure it's installed.
import { Link, useNavigate } from "react-router-dom";
// sweetalert2 is used for notifications. Make sure it's installed.
import Swal from "sweetalert2";
// country-state-city is used for location dropdowns. Make sure it's installed.
import { Country, State, City } from "country-state-city";

// --- IMPORTANT ---
// The following imports are based on your original code.
// Make sure these paths correctly point to your files.
import img from "../../assets/images/loginNew.png"; // Your background image
import { MainContent } from "../../constants/mainContent"; // Your logo and other content
import { Routers } from "../../constants/Routes"; // Your route constants
import { franchiseRegister } from "../../api/user.api"; // Your API function
import LoadingSpinner from "../../Component/LoadingSpinner"; // Your loading spinner component

// Initial form state for easy resetting
const initialFormData = {
  name: "",
  email: "",
  mobile: "",
  country: "",
  state: "",
  city: "",
  address: "",
  pinCode: "",
  password: "",
  confirmPassword: "",
  franchiseName: "",
  businessName:""
 
};

const FranchiseRegistration = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Effect to populate countries on component mount
  useEffect(() => {
    setCountries(Country.getAllCountries());
  }, []);

  // Effect to populate states when a country is selected
  useEffect(() => {
    if (formData.country) {
      setStates(State.getStatesOfCountry(formData.country));
      // Reset dependent fields when country changes
      setFormData((prev) => ({ ...prev, state: "", city: "" }));
      setCities([]);
    }
  }, [formData.country]);

  // Effect to populate cities when a state is selected
  useEffect(() => {
    if (formData.state) {
      setCities(City.getCitiesOfState(formData.country, formData.state));
      // Reset city when state changes
      setFormData((prev) => ({ ...prev, city: "" }));
    }
  }, [formData.state]);

  // Generic handler for form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Form submission handler
  const handleRegister = async (e) => {
    e.preventDefault();
  
    if (formData.password !== formData.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "The passwords you entered do not match. Please try again.",
      });
      return;
    }
  
    setLoading(true);
    try {
      // --- API Call ---
      const response = await franchiseRegister(formData);
      console.log(response, "response");
  
      // --- Success Handling ---
      if (response?.data?.success) {
        Swal.fire({
          icon: "success",
          title: "Registered Successfully!",
          text: response?.data?.message || "You can now proceed to log in.",
          timer: 2000, // Auto-close after 2 seconds
          showConfirmButton: false,
        });
  
        setFormData(initialFormData); // Reset the form
        navigate(Routers.FranchiseLogin); // Navigate to login
      } else {
        // --- API returned failure (like 409 Conflict) ---
        const backendMessage = response?.data?.message || "An unknown registration error occurred.";
        throw new Error(backendMessage);
      }
    } catch (error) {
      // --- Axios or network errors ---
      const errorMessage =
        error?.response?.data?.message || // Backend message from Axios
        error.message ||                  // JS error message
        "Registration failed. Please check your details and try again.";
  
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div
      className="w-screen min-h-screen xl:p-20 flex items-center justify-center lg:p-16 md:p-10 p-4"
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-4xl py-10 p-6 bg-white/40 backdrop-blur-md rounded-3xl border shadow-lg flex flex-col items-center">
        <Link to="/">
          <img
            src={MainContent.logo1}
            alt="Bionova Logo"
            className="py-2 h-[9rem] cursor-pointer"
          />
        </Link>
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Franchise Registration
        </h2>

        <form
          onSubmit={handleRegister}
          className="w-full bg-white p-6 rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* --- Form Inputs with focus styles for better UX --- */}
          <input
            type="text"
            name="businessName"
            placeholder="Shop Name"
            value={formData.businessName}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            maxLength="10"
            pattern="\d{10}"
            title="Mobile number must be 10 digits"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          {/* --- Location Dropdowns --- */}
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c.isoCode} value={c.isoCode}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            required
            disabled={!formData.country} // Disable until a country is selected
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s.isoCode} value={s.isoCode}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            required
            disabled={!formData.state} // Disable until a state is selected
          >
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="pinCode"
            placeholder="Pin Code"
            value={formData.pinCode}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            className="p-3 border rounded-lg md:col-span-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            rows="3"
            required
          />

          {/* --- Credentials --- */}
          <input
            type="text"
            name="aadharCard"
            placeholder="Aadhaar Card Number"
            value={formData.aadharCard}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full md:col-span-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />

          {/* --- Submit Button --- */}
          <button
            type="submit"
            className="md:col-span-2 bg-green-600 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-green-700 transition disabled:bg-gray-400"
            disabled={loading}
          >
            {loading ? <LoadingSpinner /> : "Register"}
          </button>

          <div className="md:col-span-2 text-center">
            <Link to={Routers.FranchiseLogin}>
              <p className="text-sm">
                Already have an account?{" "}
                <span className="text-green-700 font-semibold cursor-pointer hover:underline">
                  Login
                </span>
              </p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FranchiseRegistration;
