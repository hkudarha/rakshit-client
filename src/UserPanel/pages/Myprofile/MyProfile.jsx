import React, { useState, useEffect } from "react";
import { Pencil, Save, X, User, Mail, Phone, Calendar, Award, CheckCircle } from "lucide-react";
import { getProfile } from "../../../api/user.api";

export const MyProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobile: "",
    joiningDate: "",
    // rank: "Gold Member",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch profile data on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();
        if (response?.data?.success && response?.data?.user) {
          const user = response.data.user;
          setProfile({
            name: user.name || "",
            email: user.email || "",
            mobile: user.mobile || "",
            joiningDate: user.createdAt || "",
            // rank: "Gold Member", // You can map this from your API if available
          });
          setFormData({
            name: user.name || "",
            email: user.email || "",
            mobile: user.mobile || "",
            joiningDate: user.createdAt || "",
            // rank: "Gold Member", // You can map this from your API if available
          });
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // const getRankColor = (rank) => {
  //   switch (rank.toLowerCase()) {
  //     case 'gold member': return 'text-yellow-600 bg-yellow-50';
  //     case 'silver member': return 'text-gray-600 bg-gray-50';
  //     case 'platinum member': return 'text-purple-600 bg-purple-50';
  //     default: return 'text-blue-600 bg-blue-50';
  //   }
  // };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        {saveSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-800">
            <CheckCircle className="w-5 h-5" />
            <span>Profile updated successfully!</span>
          </div>
        )}

        {/* Main Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-6 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <User className="w-6 h-6 text-white" /> 
                </div>
                <div>
                  <h1 className="text-xl font-bold ">{profile.name}</h1>
                  {/* <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium  bg-white/90 mt-1`}>
                    <Award className="w-3 h-3" /> 
                     <span className="text-gray-700">{profile.rank}</span>
                  </div> */}
                </div>
                
              </div>

              {/* {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-3 py-2 bg-white/20 border border-white/30 rounded-lg hover:bg-white/30 transition-all duration-200 text-white font-medium text-sm w-full sm:w-auto justify-center"
                >
                  <Pencil className="w-4 h-4" /> Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-all duration-200 text-white font-medium shadow-lg text-sm flex-1 justify-center"
                  >
                    <Save className="w-4 h-4" /> Save
                  </button>
                  <button
                    onClick={() => {
                      setFormData(profile);
                      setIsEditing(false);
                    }}
                    className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-200 text-white font-medium shadow-lg text-sm flex-1 justify-center"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              )} */}
            </div>
          </div>

          {/* Profile Information */}
          <div className="p-4">
            <div className="grid gap-4">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <p className="text-lg text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">{profile.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Mail className="w-4 h-4" />
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your email address"
                  />
                ) : (
                  <p className="text-lg text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">{profile.email}</p>
                )}
              </div>

              {/* Mobile Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Phone className="w-4 h-4" />
                  Mobile Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your mobile number"
                  />
                ) : (
                  <p className="text-lg text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">{profile.mobile}</p>
                )}
              </div>

              {/* Joining Date - Read Only */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Calendar className="w-4 h-4" />
                  Member Since
                </label>
                <div className="flex items-center gap-3 bg-blue-50 px-4 py-3 rounded-lg">
                  <p className="text-lg text-blue-800 font-medium">{formatDate(profile.joiningDate)}</p>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">Read Only</span>
                </div>
              </div>

              {/* Rank Field */}
              {/* <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Award className="w-4 h-4" />
                  Current Rank
                </label>
                {isEditing ? (
                  <select
                    name="rank"
                    value={formData.rank}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="Bronze Member">Bronze Member</option>
                    <option value="Silver Member">Silver Member</option>
                    <option value="Gold Member">Gold Member</option>
                    <option value="Platinum Member">Platinum Member</option>
                  </select>
                ) : (
                  <div className={`inline-flex items-center gap-2 px-4 py-3 rounded-lg font-medium ${getRankColor(profile.rank)}`}>
                    <Award className="w-5 h-5" />
                    {profile.rank}
                  </div>
                )}
              </div> */}
            </div>
          </div>

          {/* Footer */}
          {!isEditing && (
            <div className="bg-gray-50 px-4 py-3 border-t border-gray-100">
              <p className="text-xs text-gray-600 text-center">
                Last updated: {new Date().toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
