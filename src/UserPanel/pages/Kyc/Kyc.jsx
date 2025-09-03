import React, { useState, useEffect } from 'react';
import { User, Shield, CreditCard, Building, Users, ChevronRight, Check } from 'lucide-react';
import Swal from 'sweetalert2';
import { UserKycdetails, getProfile } from '../../../api/user.api';
import PageLoader from '../../../Component/PageLoader';

export const Kyc = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        aadharNumber: '',
        bankName: '',
        accountNumber: '',
        ifscCode: '',
        branchName: '',
        nomineeName: '',
        nomineeRelation: '',
        nomineeAge: '',
        nomineeAddress: ''
    });
    const [uploadedFiles, setUploadedFiles] = useState({
        aadharFile: null,
        aadharbackfile: null,
        bankFile: null
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const steps = [
        { id: 1, title: 'Personal Info', icon: User },
        { id: 2, title: 'Identity Verification', icon: Shield },
        { id: 3, title: 'Bank Details', icon: Building },
        { id: 4, title: 'Nominee Details', icon: Users }
    ];

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getProfile();
                if (response?.data?.success && response?.data?.user) {
                    const user = response.data.user;

                    setFormData(prev => ({
                        ...prev,
                        firstName: user.name || '',
                        email: user.email || '',
                        phone: user.mobile || '',
                        dateOfBirth: user.dob ? new Date(user.dob).toISOString().split('T')[0] : '',
                        gender: user.gender || '',
                        address: user.addresses?.[0] || '',
                        city: '', // Add logic if needed
                        state: '', // Add logic if needed
                        pincode: user.pincode || '',
                        aadharNumber: user.aadharNumber || '',
                        bankName: user.bankDetails?.bankName || '',
                        accountNumber: user.bankDetails?.accountNo || '',
                        ifscCode: user.bankDetails?.ifscCode || '',
                        branchName: user.bankDetails?.branchName || '',
                        nomineeName: user.nominee?.nomineeName || '',
                        nomineeRelation: user.nominee?.nomineeRelation || '',
                        nomineeAge: user.nominee?.nomineeAge || '',
                        nomineeAddress: user.nominee?.nomineeAddress || ''
                    }));

                    setUploadedFiles(prev => ({
                        ...prev,
                        aadharFile: user.kycDetails?.aadhaarFront ? {
                            file: null,
                            preview: user.kycDetails.aadhaarFront,
                            name: 'Aadhar Front',
                            type: 'image/jpeg'
                        } : null,
                        aadharbackfile: user.kycDetails?.aadhaarBack ? {
                            file: null,
                            preview: user.kycDetails.aadhaarBack,
                            name: 'Aadhar Back',
                            type: 'image/jpeg'
                        } : null,
                        bankFile: user.bankDetails?.bankFile ? {
                            file: null,
                            preview: user.bankDetails.bankFile,
                            name: 'Bank Document',
                            type: 'image/jpeg'
                        } : null
                    }));

                    if (user.kycDetails?.status === 'PENDING') {
                        setIsSubmitted(true);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch profile:", err);
                Swal.fire({
                    icon: 'error',
                    title: 'Failed to Load Profile',
                    text: 'Could not fetch your profile data. Please try again.',
                });
            }
        };

        fetchProfile();
    }, []);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileUpload = (fileType, event) => {
        const file = event.target.files[0];
        if (file) {
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
            if (!allowedTypes.includes(file.type)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Invalid File Type',
                    text: 'Please upload only JPG, PNG, or PDF files',
                });
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                Swal.fire({
                    icon: 'error',
                    title: 'File Too Large',
                    text: 'File size should be less than 5MB',
                });
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                setUploadedFiles(prev => ({
                    ...prev,
                    [fileType]: {
                        file: file,
                        preview: e.target.result,
                        name: file.name,
                        type: file.type
                    }
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const removeFile = (fileType) => {
        setUploadedFiles(prev => ({
            ...prev,
            [fileType]: null
        }));
    };

    const validateStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    formData.firstName &&
                    formData.email &&
                    formData.phone &&
                    formData.dateOfBirth &&
                    formData.gender &&
                    formData.address &&
                    formData.city &&
                    formData.state &&
                    formData.pincode
                );
            case 2:
                return (
                    formData.aadharNumber &&
                    uploadedFiles.aadharFile &&
                    uploadedFiles.aadharbackfile
                );
            case 3:
                return (
                    formData.bankName &&
                    formData.accountNumber &&
                    formData.ifscCode &&
                    formData.branchName &&
                    uploadedFiles.bankFile
                );
            case 4:
                return true;
            default:
                return false;
        }
    };

    const handleNext = () => {
        if (!validateStep()) {
            Swal.fire({
                icon: 'warning',
                title: 'Incomplete Form',
                text: 'Please complete the current step before proceeding.',
            });
            return;
        }
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            submitForm();
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const submitForm = async () => {
        setIsLoading(true);
        setError(null);
        const payload = {
            personalInfo: {
                firstName: formData.firstName,
                email: formData.email,
                phone: formData.phone,
                dateOfBirth: formData.dateOfBirth,
                gender: formData.gender,
                address: formData.address,
                city: formData.city,
                state: formData.state,
                pincode: formData.pincode,
            },
            identityVerification: {
                aadharNumber: formData.aadharNumber,
                aadharFile: uploadedFiles.aadharFile ? uploadedFiles.aadharFile.preview : null,
                aadharbackfile: uploadedFiles.aadharbackfile ? uploadedFiles.aadharbackfile.preview : null,
            },
            bankDetails: {
                bankName: formData.bankName,
                accountNumber: formData.accountNumber,
                ifscCode: formData.ifscCode,
                branchName: formData.branchName,
                bankFile: uploadedFiles.bankFile ? uploadedFiles.bankFile.preview : null,
            },
            nomineeDetails: formData.nomineeName || formData.nomineeRelation ? {
                nomineeName: formData.nomineeName,
                nomineeRelation: formData.nomineeRelation,
                nomineeAge: formData.nomineeAge,
                nomineeAddress: formData.nomineeAddress,
            } : null,
        };
        try {
            const response = await UserKycdetails(payload);
            if (response?.data?.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'KYC Submitted!',
                    text: 'Your KYC details have been submitted successfully.',
                });
                setIsSubmitted(true);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Submission Failed',
                    text: response?.data?.message || "Failed to submit KYC. Please try again.",
                });
                setError(response?.message || "Failed to submit KYC. Please try again.");
            }
        } catch (err) {
            console.error("Submission error:", err);
            Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                text: err?.message || "Failed to submit KYC. Please try again.",
            });
            setError(err?.message || "Failed to submit KYC. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Render functions
    const renderPersonalInfo = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter first name"
                        required
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter email address"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter phone number"
                        required
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                    <input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                    <select
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                    >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <textarea
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter complete address"
                    rows="3"
                    required
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter city"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                    <input
                        type="text"
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter state"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PIN Code *</label>
                    <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => handleInputChange('pincode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter PIN code"
                        required
                    />
                </div>
            </div>
        </div>
    );

    const renderIdentityVerification = () => (
        <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-medium text-blue-800">Identity Verification</h3>
                </div>
                <p className="text-sm text-blue-600 mt-1">
                    Please provide your identity documents for verification
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Aadhar Number *</label>
                    <input
                        type="text"
                        value={formData.aadharNumber}
                        onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, ""); // sirf digits allow
                            if (value.length > 12) value = value.slice(0, 12); // max 12 digits

                            // har 4 digit ke baad hyphen lagao
                            const formatted = value.match(/.{1,4}/g)?.join("-") || "";
                            handleInputChange("aadharNumber", formatted);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="xxxx-xxxx-xxxx"
                        maxLength="14"
                        required
                    />

                    <p className="text-xs text-gray-500 mt-1">12-digit Aadhar number</p>
                </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Document Upload</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center relative">
                        {uploadedFiles.aadharFile ? (
                            <div className="space-y-2">
                                {uploadedFiles.aadharFile.type.startsWith('image/') ? (
                                    <img
                                        src={uploadedFiles.aadharFile.preview}
                                        alt="Aadhar Card"
                                        className="w-full h-32 object-cover rounded"
                                    />
                                ) : (
                                    <div className="w-full h-32 bg-red-100 rounded flex items-center justify-center">
                                        <CreditCard className="w-8 h-8 text-red-600" />
                                    </div>
                                )}
                                <p className="text-sm text-gray-600 truncate">{uploadedFiles.aadharFile.name}</p>
                                <button
                                    onClick={() => removeFile('aadharFile')}
                                    className="text-red-500 text-xs hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="text-gray-400 mb-2">
                                    <CreditCard className="w-8 h-8 mx-auto" />
                                </div>
                                <p className="text-sm text-gray-600">Upload Aadhar Card</p>
                                <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={(e) => handleFileUpload('aadharFile', e)}
                                    className="hidden"
                                    id="aadhar-upload"
                                    required
                                />
                                <label
                                    htmlFor="aadhar-upload"
                                    className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 cursor-pointer inline-block"
                                >
                                    Choose File
                                </label>
                            </>
                        )}
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center relative">
                        {uploadedFiles.aadharbackfile ? (
                            <div className="space-y-2">
                                {uploadedFiles.aadharbackfile.type.startsWith('image/') ? (
                                    <img
                                        src={uploadedFiles.aadharbackfile.preview}
                                        alt="Aadhar Back"
                                        className="w-full h-32 object-cover rounded"
                                    />
                                ) : (
                                    <div className="w-full h-32 bg-red-100 rounded flex items-center justify-center">
                                        <CreditCard className="w-8 h-8 text-red-600" />
                                    </div>
                                )}
                                <p className="text-sm text-gray-600 truncate">{uploadedFiles.aadharbackfile.name}</p>
                                <button
                                    onClick={() => removeFile('aadharbackfile')}
                                    className="text-red-500 text-xs hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="text-gray-400 mb-2">
                                    <CreditCard className="w-8 h-8 mx-auto" />
                                </div>
                                <p className="text-sm text-gray-600">Upload Back Aadhar</p>
                                <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={(e) => handleFileUpload('aadharbackfile', e)}
                                    className="hidden"
                                    id="aadharback-upload"
                                    required
                                />
                                <label
                                    htmlFor="aadharback-upload"
                                    className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 cursor-pointer inline-block"
                                >
                                    Choose File
                                </label>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderBankDetails = () => (
        <div className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                    <Building className="w-5 h-5 text-purple-600" />
                    <h3 className="text-sm font-medium text-purple-800">Bank Account Details</h3>
                </div>
                <p className="text-sm text-purple-600 mt-1">
                    Provide your primary bank account details for transactions
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name *</label>
                    <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => handleInputChange('bankName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter bank name"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Branch Name *
                    </label>
                    <input
                        type="text"
                        value={formData.branchName}
                        onChange={(e) => handleInputChange("branchName", e.target.value)}
                        placeholder="Enter branch name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Number *</label>
                    <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter account number"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code *</label>
                    <input
                        type="text"
                        value={formData.ifscCode}
                        onChange={(e) => {
                            const value = e.target.value.toUpperCase();
                            // Allow only A-Z letters and 0-9 digits, max length 11
                            if (/^[A-Z0-9]*$/.test(value) && value.length <= 11) {
                                handleInputChange("ifscCode", value);
                            }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter IFSC code"
                        required
                    />

                </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Upload Bank Document</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    {uploadedFiles.bankFile ? (
                        <div className="space-y-2">
                            {uploadedFiles.bankFile.type.startsWith('image/') ? (
                                <img
                                    src={uploadedFiles.bankFile.preview}
                                    alt="Bank Document"
                                    className="w-full h-32 object-cover rounded"
                                />
                            ) : (
                                <div className="w-full h-32 bg-red-100 rounded flex items-center justify-center">
                                    <Building className="w-8 h-8 text-red-600" />
                                </div>
                            )}
                            <p className="text-sm text-gray-600 truncate">{uploadedFiles.bankFile.name}</p>
                            <button
                                onClick={() => removeFile('bankFile')}
                                className="text-red-500 text-xs hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="text-gray-400 mb-2">
                                <Building className="w-8 h-8 mx-auto" />
                            </div>
                            <p className="text-sm text-gray-600">Upload Bank Statement or Passbook</p>
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => handleFileUpload('bankFile', e)}
                                className="hidden"
                                id="bank-upload"
                                required
                            />
                            <label
                                htmlFor="bank-upload"
                                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 cursor-pointer inline-block"
                            >
                                Choose File
                            </label>
                        </>
                    )}
                </div>
            </div>
        </div>
    );

    const renderNomineeDetails = () => (
        <div className="space-y-6">
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-indigo-600" />
                    <h3 className="text-sm font-medium text-indigo-800">Nominee Information</h3>
                </div>
                <p className="text-sm text-indigo-600 mt-1">
                    Designate a nominee for your account (optional but recommended)
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nominee Name</label>
                    <input
                        type="text"
                        value={formData.nomineeName}
                        onChange={(e) => handleInputChange('nomineeName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter nominee's full name"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                    <select
                        value={formData.nomineeRelation}
                        onChange={(e) => handleInputChange('nomineeRelation', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Select relationship</option>
                        <option value="spouse">Spouse</option>
                        <option value="father">Father</option>
                        <option value="mother">Mother</option>
                        <option value="son">Son</option>
                        <option value="daughter">Daughter</option>
                        <option value="brother">Brother</option>
                        <option value="sister">Sister</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nominee Age</label>
                    <input
                        type="number"
                        value={formData.nomineeAge}
                        onChange={(e) => handleInputChange('nomineeAge', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter age"
                        min="1"
                        max="120"
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nominee Address</label>
                <textarea
                    value={formData.nomineeAddress}
                    onChange={(e) => handleInputChange('nomineeAddress', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter nominee's complete address"
                    rows="3"
                />
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Why add a nominee?</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Ensures smooth transfer of assets in case of unforeseen events</li>
                    <li>• Provides legal clarity and reduces complications</li>
                    <li>• Can be updated anytime through your account settings</li>
                </ul>
            </div>
        </div>
    );

    const renderSubmissionSummary = () => (
        <div className="space-y-6">
            <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">KYC Details Submitted Successfully!</h3>
                <p className="text-gray-600">Your KYC verification is under review. Here's a summary of your submitted information:</p>
            </div>
            <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <User className="w-5 h-5 mr-2 text-blue-600" />
                        Personal Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div><span className="font-medium">Name:</span> {formData.firstName}</div>
                        <div><span className="font-medium">Email:</span> {formData.email}</div>
                        <div><span className="font-medium">Phone:</span> {formData.phone}</div>
                        <div><span className="font-medium">Date of Birth:</span> {formData.dateOfBirth}</div>
                        <div><span className="font-medium">Gender:</span> {formData.gender}</div>
                        <div className="md:col-span-2"><span className="font-medium">Address:</span> {formData.address}, {formData.city}, {formData.state} - {formData.pincode}</div>
                    </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Shield className="w-5 h-5 mr-2 text-green-600" />
                        Identity Verification
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div><span className="font-medium">Aadhar Number:</span> {formData.aadharNumber}</div>
                        <div><span className="font-medium">Aadhar Document:</span> {uploadedFiles.aadharFile ? '✓ Uploaded' : '✗ Not uploaded'}</div>
                        <div><span className="font-medium">Aadhar Back Document:</span> {uploadedFiles.aadharbackfile ? '✓ Uploaded' : '✗ Not uploaded'}</div>
                    </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Building className="w-5 h-5 mr-2 text-orange-600" />
                        Bank Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div><span className="font-medium">Bank Name:</span> {formData.bankName}</div>
                        <div><span className="font-medium">Branch Name:</span> {formData.branchName}</div>
                        <div><span className="font-medium">Account Number:</span> {formData.accountNumber}</div>
                        <div><span className="font-medium">IFSC Code:</span> {formData.ifscCode}</div>
                        <div className="md:col-span-2"><span className="font-medium">Bank Document:</span> {uploadedFiles.bankFile ? '✓ Uploaded' : '✗ Not uploaded'}</div>
                    </div>
                </div>
                {formData.nomineeName && (
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Users className="w-5 h-5 mr-2 text-indigo-600" />
                            Nominee Details
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div><span className="font-medium">Nominee Name:</span> {formData.nomineeName}</div>
                            <div><span className="font-medium">Relationship:</span> {formData.nomineeRelation}</div>
                            <div><span className="font-medium">Age:</span> {formData.nomineeAge}</div>
                            <div className="md:col-span-2"><span className="font-medium">Address:</span> {formData.nomineeAddress}</div>
                        </div>
                    </div>
                )}
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">What's Next?</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Your documents will be verified within 2-3 business days</li>
                    <li>• You will receive email updates on the verification status</li>
                    <li>• Once approved, you can start using all platform features</li>
                    <li>• For any queries, contact our support team</li>
                </ul>
            </div>
            <div className="text-center">
                <button
                    onClick={() => {
                        setIsSubmitted(false);
                        setCurrentStep(1);
                    }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Submit Another KYC
                </button>
            </div>
        </div>
    );

    const renderStepContent = () => {
        if (isSubmitted) {
            return renderSubmissionSummary();
        }
        switch (currentStep) {
            case 1:
                return renderPersonalInfo();
            case 2:
                return renderIdentityVerification();
            case 3:
                return renderBankDetails();
            case 4:
                return renderNomineeDetails();
            default:
                return renderPersonalInfo();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">KYC Verification</h1>
                    <p className="text-gray-600">Complete your Know Your Customer verification to get started</p>
                </div>
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isActive = step.id === currentStep;
                            const isCompleted = step.id < currentStep;
                            return (
                                <React.Fragment key={step.id}>
                                    <div className="flex flex-col items-center">
                                        <div
                                            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${isCompleted
                                                ? 'bg-green-500 border-green-500 text-white'
                                                : isActive
                                                    ? 'bg-blue-500 border-blue-500 text-white'
                                                    : 'bg-white border-gray-300 text-gray-400'
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <Check className="w-6 h-6" />
                                            ) : (
                                                <Icon className="w-6 h-6" />
                                            )}
                                        </div>
                                        <div className="mt-2 text-center">
                                            <div
                                                className={`text-sm font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                                                    }`}
                                            >
                                                {step.title}
                                            </div>
                                        </div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div
                                            className={`flex-1 h-0.5 mx-4 ${step.id < currentStep ? 'bg-green-500' : 'bg-gray-300'
                                                }`}
                                        />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
                    {!isSubmitted && (
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-2">
                                {steps[currentStep - 1].title}
                            </h2>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${(currentStep / steps.length) * 100}%` }}
                                />
                            </div>
                        </div>
                    )}
                    {renderStepContent()}
                    {!isSubmitted && (
                        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                            <button
                                onClick={handlePrevious}
                                disabled={currentStep === 1}
                                className={`px-6 py-2 rounded-lg font-medium ${currentStep === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                Previous
                            </button>
                            <div className="text-sm text-gray-500 flex items-center">
                                Step {currentStep} of {steps.length}
                            </div>
                            <button
                                onClick={handleNext}
                                disabled={isLoading}
                                className={`px-6 py-2 rounded-lg font-medium flex items-center space-x-2 ${currentStep === steps.length
                                    ? 'bg-green-600 hover:bg-green-700 text-white'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                                    }`}
                            >

                                {isLoading ? (

                                    <span>Submitting...</span>
                                ) : (
                                    <>
                                        <span>{currentStep === steps.length ? 'Submit KYC' : 'Next'}</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                            {isLoading && (
                                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[9999]">
                                    <PageLoader />
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                            <h3 className="text-sm font-medium text-blue-800">Security & Privacy</h3>
                            <p className="text-sm text-blue-600 mt-1">
                                All your information is encrypted and secure. We comply with industry standards to protect your data.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
