// // import React, { useState, useEffect, useCallback } from "react";
// // import { Link, useLocation, useNavigate } from "react-router-dom";
// // import { useDispatch } from "react-redux";
// // import Swal from "sweetalert2";

// // import InputField from "../../../Component/InputField";
// // import Button from "../../../Component/Button";
// // import PageLoader from "../../../Component/PageLoader";
// // import OtpVerificationPopup from "../../../Component/OtpVerificationPopup";
// // import { Routers } from "../../../constants/Routes";
// // import { MainContent } from "../../../constants/mainContent";
// // import {
// //   emailValidator,
// //   nameValidator,
// //   phoneValidator,
// //   passwordValidator,
// // } from "../../../utils/inputValidator";
// // import {
// //   requestEmailVerifyOtp,
// //   requestResendOtp,
// //   verifyOtpAndRegister,
// // } from "../../../api/user.api";
// // import { loginSuccess } from "../../../Redux/Reducer/authReducer";

// // const DistributorRegister = () => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();
// //   const { search } = useLocation();

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     mobileNo: "",
// //     password: "",
// //     referralCode: "",
// //     terms: false,
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [loading, setLoading] = useState(false);
// //   const [showOtpModal, setShowOtpModal] = useState(false);

// //   useEffect(() => {
// //     if (search) {
// //       const params = new URLSearchParams(search);
// //       const referral = params.get("referral");
// //       if (referral) {
// //         setFormData((prev) => ({ ...prev, referralCode: referral }));
// //       }
// //     }
// //   }, [search]);

// //   const validateField = useCallback((name, value) => {
// //     switch (name) {
// //       case "name":
// //         return nameValidator(value);
// //       case "email":
// //         return emailValidator(value);
// //       case "mobileNo":
// //         return phoneValidator(value);
// //       case "password":
// //         return passwordValidator(value);
// //       case "referralCode":
// //         return value ? "" : "Referral code is required.";
// //       case "terms":
// //         return value ? "" : "You must accept the terms and conditions.";
// //       default:
// //         return "";
// //     }
// //   }, []);

// //   const handleChange = (e) => {
// //     const { name, value, type, checked } = e.target;
// //     const newValue = type === "checkbox" ? checked : value;
// //     setFormData((prev) => ({ ...prev, [name]: newValue }));
// //     if (errors[name]) {
// //       setErrors((prev) => ({ ...prev, [name]: validateField(name, newValue) }));
// //     }
// //   };

// //   const validateForm = () => {
// //     const newErrors = {};
// //     let isValid = true;
// //     for (const key in formData) {
// //       const error = validateField(key, formData[key]);
// //       if (error) {
// //         newErrors[key] = error;
// //         isValid = false;
// //       }
// //     }
// //     setErrors(newErrors);
// //     return isValid;
// //   };

// //   const handleRegistrationRequest = async () => {
// //     if (!validateForm()) {
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       await requestEmailVerifyOtp({ email: formData.email });
// //       setShowOtpModal(true);
// //     } catch (error) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Verification Failed",
// //         text:
// //           error?.response?.data?.message ||
// //           error.message ||
// //           "Failed to send verification OTP.",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleFinalRegistration = async (otp) => {
// //     if (!otp || !otp.emailOtp) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Invalid OTP",
// //         text: "Please enter a valid OTP.",
// //       });
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const payload = {
// //         name: formData.name,
// //         email: formData.email,
// //         mobileNo: formData.mobileNo,
// //         password: formData.password,
// //         referralCode: formData.referralCode,
// //         otp: otp.emailOtp,
// //       };

// //       const res = await verifyOtpAndRegister(payload);

// //       if (res.success) {
// //         dispatch(
// //           loginSuccess({
// //             token: res.token,
// //             role: res.role,
// //             user: res.data,
// //           })
// //         );
// //         Swal.fire({
// //           icon: "success",
// //           title: "Registration Successful",
// //           text: res.message || "You have been registered successfully!",
// //         }).then(() => {
// //           navigate("/user-dashboard");
// //         });
// //       } else {
// //         Swal.fire({
// //           icon: "error",
// //           title: "Registration Failed",
// //           text: res.message || "An unknown error occurred.",
// //         });
// //       }
// //     } catch (error) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Registration Error",
// //         text:
// //           error?.response?.data?.message ||
// //           error.message ||
// //           "Something went wrong during registration.",
// //       });
// //     } finally {
// //       setLoading(false);
// //       setShowOtpModal(false);
// //     }
// //   };

// //   const handleResendOtp = async () => {
// //     setLoading(true);
// //     try {
// //       await requestResendOtp({ email: formData.email });
// //       Swal.fire({
// //         icon: "success",
// //         title: "OTP Resent",
// //         text: "A new OTP has been sent to your email.",
// //       });
// //     } catch (error) {
// //       Swal.fire({
// //         icon: "error",
// //         title: "Failed to Resend OTP",
// //         text:
// //           error?.response?.data?.message ||
// //           error.message ||
// //           "Could not resend OTP.",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       {loading && <PageLoader />}
// //       {showOtpModal && (
// //         <OtpVerificationPopup
// //           otpSubmitHandler={handleFinalRegistration}
// //           show={showOtpModal}
// //           onHide={() => setShowOtpModal(false)}
// //           payload={{ email: formData.email }}
// //           resendOtpHandler={handleResendOtp}
// //         />
// //       )}

// //       <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg mx-auto my-8">
// //         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
// //           Distributor Registration
// //         </h2>

// //         <form
// //           onSubmit={(e) => {
// //             e.preventDefault();
// //             handleRegistrationRequest();
// //           }}
// //           noValidate
// //         >
// //           <div className="grid grid-cols-1 gap-4">
// //             <InputField
// //               label="Full Name"
// //               name="name"
// //               value={formData.name}
// //               onChange={handleChange}
// //               error={errors.name}
// //               required
// //             />
// //             <InputField
// //               label="Email Address"
// //               name="email"
// //               type="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               error={errors.email}
// //               required
// //             />
// //             <InputField
// //               label="Mobile Number"
// //               name="mobileNo"
// //               type="tel"
// //               value={formData.mobileNo}
// //               onChange={handleChange}
// //               error={errors.mobileNo}
// //               required
// //             />
// //             <InputField
// //               label="Password"
// //               name="password"
// //               type="password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               error={errors.password}
// //               required
// //             />
// //             <InputField
// //               label="Referral Code"
// //               name="referralCode"
// //               value={formData.referralCode}
// //               onChange={handleChange}
// //               error={errors.referralCode}
// //               required
// //             />
// //           </div>

// //           <div className="flex items-center gap-3 mt-4">
// //             <input
// //               type="checkbox"
// //               id="terms"
// //               name="terms"
// //               checked={formData.terms}
// //               onChange={handleChange}
// //               className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
// //             />
// //             <label htmlFor="terms" className="text-sm text-gray-700">
// //               I agree to the <strong>{MainContent.name}</strong>{" "}
// //               <Link to="/terms" className="text-blue-600 hover:underline">
// //                 Terms of Service
// //               </Link>
// //             </label>
// //           </div>
// //           {errors.terms && (
// //             <p className="text-red-500 text-xs mt-1">{errors.terms}</p>
// //           )}

// //           <div className="mt-6 flex flex-col items-center space-y-4">
// //             <Button
// //               title="Register"
// //               type="submit"
// //               className="w-full bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
// //               disabled={loading}
// //             />
// //             <p className="text-sm">
// //               Already have an account?{" "}
// //               <Link
// //                 to={Routers.Login}
// //                 className="font-medium text-blue-600 hover:underline"
// //               >
// //                 Login Now
// //               </Link>
// //             </p>
// //           </div>
// //         </form>
// //       </div>
// //     </>
// //   );
// // };

// // export default DistributorRegister;


// import React, { useState, useEffect, useCallback } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import Swal from "sweetalert2";

// import InputField from "../../../Component/InputField";
// import Button from "../../../Component/Button";
// import PageLoader from "../../../Component/PageLoader";
// import OtpVerificationPopup from "../../../Component/OtpVerificationPopup";
// import { Routers } from "../../../constants/Routes";
// import { MainContent } from "../../../constants/mainContent";
// import {
//   emailValidator,
//   nameValidator,
//   phoneValidator,
//   passwordValidator,
// } from "../../../utils/inputValidator";
// import {
//   requestEmailVerifyOtp,
//   requestResendOtp,
//   verifyOtpAndRegister,
// } from "../../../api/user.api";
// import { loginSuccess } from "../../../Redux/Reducer/authReducer";

// const DistributorRegister = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { search } = useLocation();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     mobileNo: "",
//     password: "",
//     referralCode: "",
//     terms: false,
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [showOtpModal, setShowOtpModal] = useState(false);

//   // ✅ Pre-fill referral from URL
//   useEffect(() => {
//     if (search) {
//       const params = new URLSearchParams(search);
//       const referral = params.get("referral");
//       if (referral) {
//         setFormData((prev) => ({ ...prev, referralCode: referral }));
//       }
//     }
//   }, [search]);

//   // ✅ Field validation
//   const validateField = useCallback((name, value) => {
//     switch (name) {
//       case "name":
//         return nameValidator(value);
//       case "email":
//         return emailValidator(value);
//       case "mobileNo":
//         return phoneValidator(value);
//       case "password":
//         return passwordValidator(value);
//       case "referralCode":
//         return value ? "" : "Referral code is required.";
//       case "terms":
//         return value ? "" : "You must accept the terms and conditions.";
//       default:
//         return "";
//     }
//   }, []);

//   // ✅ Handle form changes
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     const newValue = type === "checkbox" ? checked : value;
//     setFormData((prev) => ({ ...prev, [name]: newValue }));

//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: validateField(name, newValue) }));
//     }
//   };

//   // ✅ Validate all fields
//   const validateForm = () => {
//     const newErrors = {};
//     let isValid = true;
//     for (const key in formData) {
//       const error = validateField(key, formData[key]);
//       if (error) {
//         newErrors[key] = error;
//         isValid = false;
//       }
//     }
//     setErrors(newErrors);
//     return isValid;
//   };

//   // ✅ Send OTP for email verification
//   const handleRegistrationRequest = async () => {
//     console.log("Register button clicked");
//     if (!validateForm()) {
//       console.log("Validation failed:", errors);
//       return;
//     }

//     setLoading(true);
//     try {
//       console.log("Sending OTP to:", formData.email);
//       await requestEmailVerifyOtp({ email: formData.email });
//       setShowOtpModal(true);
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Verification Failed",
//         text:
//           error?.response?.data?.message ||
//           error.message ||
//           "Failed to send verification OTP.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Final registration after OTP verification
//   const handleFinalRegistration = async (otp) => {
//     if (!otp || !otp.emailOtp) {
//       Swal.fire({
//         icon: "error",
//         title: "Invalid OTP",
//         text: "Please enter a valid OTP.",
//       });
//       return;
//     }

//     setLoading(true);
//     try {
//       const payload = {
//         name: formData.name,
//         email: formData.email,
//         mobileNo: formData.mobileNo,
//         password: formData.password,
//         referralCode: formData.referralCode,
//         otp: otp.emailOtp,
//       };

//       const res = await verifyOtpAndRegister(payload);

//       if (res.success) {
//         dispatch(
//           loginSuccess({
//             token: res.token,
//             role: res.role,
//             user: res.data,
//           })
//         );

//         Swal.fire({
//           icon: "success",
//           title: "Registration Successful",
//           text: res.message || "You have been registered successfully!",
//         }).then(() => {
//           navigate("/user-dashboard");
//         });
//       } else {
//         Swal.fire({
//           icon: "error",
//           title: "Registration Failed",
//           text: res.message || "An unknown error occurred.",
//         });
//       }
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Registration Error",
//         text:
//           error?.response?.data?.message ||
//           error.message ||
//           "Something went wrong during registration.",
//       });
//     } finally {
//       setLoading(false);
//       setShowOtpModal(false);
//     }
//   };

//   // ✅ Resend OTP
//   const handleResendOtp = async () => {
//     setLoading(true);
//     try {
//       await requestResendOtp({ email: formData.email });
//       Swal.fire({
//         icon: "success",
//         title: "OTP Resent",
//         text: "A new OTP has been sent to your email.",
//       });
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Failed to Resend OTP",
//         text:
//           error?.response?.data?.message ||
//           error.message ||
//           "Could not resend OTP.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {loading && <PageLoader />}
//       {showOtpModal && (
//         <OtpVerificationPopup
//           otpSubmitHandler={handleFinalRegistration}
//           show={showOtpModal}
//           onHide={() => setShowOtpModal(false)}
//           payload={{ email: formData.email }}
//           resendOtpHandler={handleResendOtp}
//         />
//       )}

//       <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg mx-auto my-8">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           Distributor Registration
//         </h2>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             handleRegistrationRequest();
//           }}
//           noValidate
//         >
//           <div className="grid grid-cols-1 gap-4">
//             <InputField
//               label="Full Name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               error={errors.name}
//               required
//             />
//             <InputField
//               label="Email Address"
//               name="email"
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
//               error={errors.email}
//               required
//             />
//             <InputField
//               label="Mobile Number"
//               name="mobileNo"
//               type="tel"
//               value={formData.mobileNo}
//               onChange={handleChange}
//               error={errors.mobileNo}
//               required
//             />
//             <InputField
//               label="Password"
//               name="password"
//               type="password"
//               value={formData.password}
//               onChange={handleChange}
//               error={errors.password}
//               required
//             />
//             <InputField
//               label="Referral Code"
//               name="referralCode"
//               value={formData.referralCode}
//               onChange={handleChange}
//               error={errors.referralCode}
//               required
//             />
//           </div>

//           <div className="flex items-center gap-3 mt-4">
//             <input
//               type="checkbox"
//               id="terms"
//               name="terms"
//               checked={formData.terms}
//               onChange={handleChange}
//               className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
//             />
//             <label htmlFor="terms" className="text-sm text-gray-700">
//               I agree to the <strong>{MainContent.name}</strong>{" "}
//               <Link to="/terms" className="text-blue-600 hover:underline">
//                 Terms of Service
//               </Link>
//             </label>
//           </div>
//           {errors.terms && (
//             <p className="text-red-500 text-xs mt-1">{errors.terms}</p>
//           )}

//           <div className="mt-6 flex flex-col items-center space-y-4">
//             <Button
//               title="Register"
//               type="submit"
//               className="w-full bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
//               disabled={loading}
//             />
//             <p className="text-sm">
//               Already have an account?{" "}
//               <Link
//                 to={Routers.Login}
//                 className="font-medium text-blue-600 hover:underline"
//               >
//                 Login Now
//               </Link>
//             </p>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// export default DistributorRegister;


import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";

import InputField from "../../../Component/InputField";
import Button from "../../../Component/Button";
import PageLoader from "../../../Component/PageLoader";
import OtpVerificationPopup from "../../../Component/OtpVerificationPopup";
import { Routers } from "../../../constants/Routes";
import { MainContent } from "../../../constants/mainContent";
import {
  emailValidator,
  nameValidator,
  phoneValidator,
  passwordValidator,
} from "../../../utils/inputValidator";
import {
  requestEmailVerifyOtp,
  requestResendOtp,
  verifyOtpAndRegister,
} from "../../../api/user.api";
import { loginSuccess } from "../../../Redux/Reducer/authReducer";

const DistributorRegister = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    password: "",
    referralCode: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  // ✅ Pre-fill referral code from URL
  useEffect(() => {
    if (search) {
      const params = new URLSearchParams(search);
      const referral = params.get("referral");
      if (referral) {
        setFormData((prev) => ({ ...prev, referralCode: referral }));
      }
    }
  }, [search]);

  // ✅ Field-level validation
  const validateField = useCallback((name, value) => {
    switch (name) {
      case "name":
        return nameValidator(value);
      case "email":
        return emailValidator(value);
      case "mobileNo":
        return phoneValidator(value);
      case "password":
        return passwordValidator(value);
      // case "referralCode":
      // case "terms":
      //   return value ? "" : "You must accept the terms and conditions.";
      // default:
      //   return "";
    }
  }, []);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: newValue }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, newValue) }));
    }
  };

  // ✅ Validate the entire form
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    for (const key in formData) {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    }
    setErrors(newErrors);
    return isValid;
  };

  // ✅ Step 1: Send OTP for verification
  const handleRegistrationRequest = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      console.log("📤 Sending OTP request with data:", formData);
      // ✅ Send complete form data, not just email
      await requestEmailVerifyOtp(formData);
      setShowOtpModal(true);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Verification Failed",
        text:
          error?.response?.data?.message ||
          error.message ||
          "Failed to send verification OTP.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Step 2: Final registration after OTP verification
  const handleFinalRegistration = async (otp) => {
    if (!otp?.emailOtp) {
      Swal.fire({
        icon: "error",
        title: "Invalid OTP",
        text: "Please enter a valid OTP.",
      });
      return;
    }

    const payload = {
      ...formData, // includes name, email, mobileNo, password, referralCode, terms
      otp: otp.emailOtp,
    };

    console.log("🚀 Final registration payload:", payload);

    setLoading(true);
    try {
      const res = await verifyOtpAndRegister(payload);

      if (res.success) {
        dispatch(
          loginSuccess({
            token: res.token,
            role: res.role,
            user: res.data,
          })
        );

        Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text: res.message || "You have been registered successfully!",
        }).then(() => navigate("/user-dashboard"));
      } else {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: res.message || "An unknown error occurred.",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Error",
        text:
          error?.response?.data?.message ||
          error.message ||
          "Something went wrong during registration.",
      });
    } finally {
      setLoading(false);
      setShowOtpModal(false);
    }
  };

  // ✅ Resend OTP
  const handleResendOtp = async () => {
    setLoading(true);
    try {
      await requestResendOtp({ email: formData.email });
      Swal.fire({
        icon: "success",
        title: "OTP Resent",
        text: "A new OTP has been sent to your email.",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed to Resend OTP",
        text:
          error?.response?.data?.message ||
          error.message ||
          "Could not resend OTP.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <PageLoader />}
      {showOtpModal && (
        <OtpVerificationPopup
          otpSubmitHandler={handleFinalRegistration}
          show={showOtpModal}
          onHide={() => setShowOtpModal(false)}
          payload={{ email: formData.email }}
          resendOtpHandler={handleResendOtp}
        />
      )}

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg mx-auto my-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          User Registration
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRegistrationRequest();
          }}
          noValidate
        >
          <div className="grid grid-cols-1 gap-4">
            <InputField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />
            <InputField
              label="Mobile Number"
              name="mobileNo"
              type="tel"
              value={formData.mobileNo}
              onChange={handleChange}
              error={errors.mobileNo}
              required
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
            />
            <InputField
              label="Referral Code"
              name="referralCode"
              value={formData.referralCode}
              onChange={handleChange}
              error={errors.referralCode}
            />
          </div>

          <div className="flex items-center gap-3 mt-4">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I agree to the <strong>{MainContent.name}</strong>{" "}
              <Link to="/terms" className="text-blue-600 hover:underline">
                Terms of Service
              </Link>
            </label>
          </div>
          {errors.terms && (
            <p className="text-red-500 text-xs mt-1">{errors.terms}</p>
          )}

          <div className="mt-6 flex flex-col items-center space-y-4">
            <Button
              title="Register"
              type="submit"
              className="w-full bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
              disabled={loading}
            />
            <p className="text-sm">
              Already have an account?{" "}
              <Link
                to={Routers.Login}
                className="font-medium text-blue-600 hover:underline"
              >
                Login Now
              </Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default DistributorRegister;
