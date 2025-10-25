import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

const MembershipForm = () => {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [selectedState, setSelectedState] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm({
    defaultValues: {
      name: "",
      mobileNo: "",
      day: "",
      month: "",
      year: "",
      password: "",
      country: "India",
      district: "",
      address: "",
      accountNo: "",
      branchName: "",
      pancard: "",
      nomineeName: "",
      sponsorCode: "",
      position: "",
      dateOfJoining: new Date().toLocaleDateString("en-GB"),
      emailId: "",
      gender: "",
      state: "",
      city: "",
      pincode: "",
      bankName: "",
      ifscCode: "",
      relation: "",
      sponsorName: "",
      age: "",
    },
  });

  // Fetch Indian states
  useEffect(() => {
    const fetchStates = async () => {
      setLoadingStates(true);
      try {
        const response = await fetch(
          "https://api.countrystatecity.in/v1/countries/IN/states",
          {
            headers: {
              "X-CSCAPI-KEY": "YOUR_API_KEY", // Replace with actual API key
            },
          }
        );
        if (response.ok) {
          const data = await response.json();
          setStates(data);
        } else {
          // Fallback data if API fails
          setStates([
            { name: "Andhra Pradesh", iso2: "AP" },
            { name: "Arunachal Pradesh", iso2: "AR" },
            { name: "Assam", iso2: "AS" },
            { name: "Bihar", iso2: "BR" },
            { name: "Chhattisgarh", iso2: "CG" },
            { name: "Goa", iso2: "GA" },
            { name: "Gujarat", iso2: "GJ" },
            { name: "Haryana", iso2: "HR" },
            { name: "Himachal Pradesh", iso2: "HP" },
            { name: "Jharkhand", iso2: "JH" },
            { name: "Karnataka", iso2: "KA" },
            { name: "Kerala", iso2: "KL" },
            { name: "Madhya Pradesh", iso2: "MP" },
            { name: "Maharashtra", iso2: "MH" },
            { name: "Manipur", iso2: "MN" },
            { name: "Meghalaya", iso2: "ML" },
            { name: "Mizoram", iso2: "MZ" },
            { name: "Nagaland", iso2: "NL" },
            { name: "Odisha", iso2: "OR" },
            { name: "Punjab", iso2: "PB" },
            { name: "Rajasthan", iso2: "RJ" },
            { name: "Sikkim", iso2: "SK" },
            { name: "Tamil Nadu", iso2: "TN" },
            { name: "Telangana", iso2: "TG" },
            { name: "Tripura", iso2: "TR" },
            { name: "Uttar Pradesh", iso2: "UP" },
            { name: "Uttarakhand", iso2: "UK" },
            { name: "West Bengal", iso2: "WB" },
          ]);
        }
      } catch (error) {
        console.error("Error fetching states:", error);
        // Fallback data
        setStates([
          { name: "Andhra Pradesh", iso2: "AP" },
          { name: "Maharashtra", iso2: "MH" },
          { name: "Karnataka", iso2: "KA" },
          { name: "Tamil Nadu", iso2: "TN" },
          { name: "Gujarat", iso2: "GJ" },
        ]);
      } finally {
        setLoadingStates(false);
      }
    };

    fetchStates();
  }, []);

  // Fetch districts based on selected state
  useEffect(() => {
    if (selectedState) {
      const fetchDistricts = async () => {
        setLoadingDistricts(true);
        try {
          const response = await fetch(
            `https://api.countrystatecity.in/v1/countries/IN/states/${selectedState}/cities`,
            {
              headers: {
                "X-CSCAPI-KEY": "YOUR_API_KEY", // Replace with actual API key
              },
            }
          );
          if (response.ok) {
            const data = await response.json();
            setDistricts(data);
          } else {
            // Fallback districts
            setDistricts([
              { name: "Mumbai" },
              { name: "Pune" },
              { name: "Nagpur" },
              { name: "Nashik" },
              { name: "Aurangabad" },
            ]);
          }
        } catch (error) {
          console.error("Error fetching districts:", error);
          setDistricts([
            { name: "Mumbai" },
            { name: "Pune" },
            { name: "Nagpur" },
          ]);
        } finally {
          setLoadingDistricts(false);
        }
      };

      fetchDistricts();
    } else {
      setDistricts([]);
    }
  }, [selectedState]);

  const handleStateChange = (e) => {
    const stateValue = e.target.value;
    setSelectedState(stateValue);
    setValue("state", stateValue);
    setValue("district", ""); // Reset district when state changes
  };

  const onSubmit = (data) => {
    if (!termsAccepted) {
      alert("Please accept the terms and conditions");
      return;
    }
    console.log("Form submitted:", data);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 font-sans">
      <div className="max-w-full mx-auto">
        {/* Form Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Membership Registration Form
          </h1>
          <p className="text-gray-600">
            Please fill in all the required information
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Personal Details Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2">
              Personal Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile No<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="tel"
                  {...register("mobileNo", {
                    required: "Mobile number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Please enter a valid 10-digit mobile number",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter 10-digit mobile number"
                />
                {errors.mobileNo && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.mobileNo.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email ID
                </label>
                <input
                  type="email"
                  {...register("emailId", {
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please enter a valid email address",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email address"
                />
                {errors.emailId && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.emailId.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Joining
                </label>
                <input
                  type="text"
                  {...register("dateOfJoining")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-100 text-gray-600"
                  readOnly
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth<span className="text-red-500 ml-1">*</span>
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <select
                    {...register("day", { required: "Day is required" })}
                    className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Day</option>
                    {Array.from({ length: 31 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>

                  <select
                    {...register("month", { required: "Month is required" })}
                    className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Month</option>
                    <option value="1">January</option>
                    <option value="2">February</option>
                    <option value="3">March</option>
                    <option value="4">April</option>
                    <option value="5">May</option>
                    <option value="6">June</option>
                    <option value="7">July</option>
                    <option value="8">August</option>
                    <option value="9">September</option>
                    <option value="10">October</option>
                    <option value="11">November</option>
                    <option value="12">December</option>
                  </select>

                  <select
                    {...register("year", { required: "Year is required" })}
                    className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Year</option>
                    {Array.from({ length: 100 }, (_, i) => {
                      const year = new Date().getFullYear() - i;
                      return (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      );
                    })}
                  </select>
                </div>
                {(errors.day || errors.month || errors.year) && (
                  <p className="text-red-500 text-sm mt-1">
                    Please select complete date of birth
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <select
                  {...register("gender")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter password"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Communication Details Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b-2 border-green-500 pb-2">
              Communication Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  {...register("country")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-100 text-gray-600"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <select
                  {...register("state")}
                  onChange={handleStateChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  disabled={loadingStates}
                >
                  <option value="">Select State</option>
                  {states.map((state) => (
                    <option key={state.iso2} value={state.iso2}>
                      {state.name}
                    </option>
                  ))}
                </select>
                {loadingStates && (
                  <p className="text-blue-500 text-sm mt-1">
                    Loading states...
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  District
                </label>
                <select
                  {...register("district")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  disabled={!selectedState || loadingDistricts}
                >
                  <option value="">Select District</option>
                  {districts.map((district, index) => (
                    <option key={index} value={district.name}>
                      {district.name}
                    </option>
                  ))}
                </select>
                {loadingDistricts && (
                  <p className="text-blue-500 text-sm mt-1">
                    Loading districts...
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  {...register("city")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter city name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pincode
                </label>
                <input
                  type="text"
                  {...register("pincode", {
                    pattern: {
                      value: /^[0-9]{6}$/,
                      message: "Please enter a valid 6-digit pincode",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter 6-digit pincode"
                />
                {errors.pincode && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.pincode.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  {...register("address")}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your complete address"
                />
              </div>
            </div>
          </div>

          {/* Bank & PAN Details Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 border-b-2 border-purple-500 pb-2">
              Bank & PAN Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account No
                </label>
                <input
                  type="text"
                  {...register("accountNo")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter account number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name
                </label>
                <select
                  {...register("bankName")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select Bank</option>
                  <option value="sbi">State Bank of India</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                  <option value="kotak">Kotak Mahindra Bank</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch Name
                </label>
                <input
                  type="text"
                  {...register("branchName")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter branch name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  IFSC Code
                </label>
                <input
                  type="text"
                  {...register("ifscCode", {
                    pattern: {
                      value: /^[A-Z]{4}0[A-Z0-9]{6}$/,
                      message: "Please enter a valid IFSC code",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter IFSC code"
                  style={{ textTransform: "uppercase" }}
                />
                {errors.ifscCode && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.ifscCode.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PAN Card
                </label>
                <input
                  type="text"
                  {...register("pancard", {
                    pattern: {
                      value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                      message: "Please enter a valid PAN number",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter PAN number"
                  style={{ textTransform: "uppercase" }}
                />
                {errors.pancard && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.pancard.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Nominee Details Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-orange-500 mb-6 border-b-2 border-orange-500 pb-2 uppercase">
              Nominee Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nominee Name
                </label>
                <input
                  type="text"
                  {...register("nomineeName")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter nominee name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Relation
                </label>
                <select
                  {...register("relation")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select Relation</option>
                  <option value="spouse">Spouse</option>
                  <option value="son">Son</option>
                  <option value="daughter">Daughter</option>
                  <option value="father">Father</option>
                  <option value="mother">Mother</option>
                  <option value="brother">Brother</option>
                  <option value="sister">Sister</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  {...register("age", {
                    min: { value: 1, message: "Age must be at least 1" },
                    max: { value: 120, message: "Age must be less than 120" },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter age"
                />
                {errors.age && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.age.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Joining Details Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-red-500 mb-6 border-b-2 border-red-500 pb-2">
              Joining Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sponsor Code<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  {...register("sponsorCode", {
                    required: "Sponsor code is required",
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter sponsor code"
                />
                {errors.sponsorCode && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.sponsorCode.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sponsor Name<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  {...register("sponsorName", {
                    required: "Sponsor name is required",
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter sponsor name"
                />
                {errors.sponsorName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.sponsorName.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position<span className="text-red-500 ml-1">*</span>
                </label>
                <select
                  {...register("position", {
                    required: "Position is required",
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select Position</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
                {errors.position && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.position.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Terms and Submit */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="h-5 w-5 text-red-500 border-gray-300 rounded focus:ring-red-500"
              />
              <label className="ml-3 text-sm font-bold text-red-500 uppercase">
                I ACCEPT ALL TERMS AND CONDITIONS
              </label>
            </div>

            <button
              type="submit"
              disabled={!termsAccepted}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 ${
                termsAccepted
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transform shadow-lg duration-200"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MembershipForm;
