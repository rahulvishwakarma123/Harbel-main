import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import signature from "../../../assets/Signature.png";

const WelcomeLetter = () => {
  const letterRef = useRef();
  const [imageError, setImageError] = useState(false);

  const userData = {
    memberId: "MYBYOOTEAS",
    name: "MOHMMAD MOJAMMIL",
    mobile: "7903844636",
    email: "",
    password: "1234",
    joiningDate: "17/11/2023",
  };

  const downloadPDF = async () => {
    const element = letterRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save(`Welcome_Letter_${userData.memberId}.pdf`);
  };

  const printLetter = () => {
    window.print();
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm">
          <h1 className="text-xl font-bold text-gray-800">Welcome Letter</h1>
          <div className="flex gap-2">
            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download
            </button>
            <button
              onClick={printLetter}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              Print
            </button>
          </div>
        </div>

        {/* Letter Content */}
        <div
          ref={letterRef}
          className="bg-white p-6 md:p-8 rounded-lg shadow-lg border"
          id="welcome-letter"
        >
          {/* Company Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Byooteas Life (OPC) Pvt. Ltd.
            </h1>
            <p className="text-gray-600 text-sm">
              1st Floor, Zigma Industrial Building, Lower Bazar, Thana Kanta,
              Tolichowk, RANCHI, JHARAKHAND
            </p>
            <p className="text-gray-700 font-semibold mt-1 text-sm">
              CIN No.: U74999JH2019PTC012669
            </p>
          </div>

          {/* Congratulations */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Congratulations!
            </h2>
            <p className="text-gray-700">
              You are successfully registered with Byooteas Life (OPC) Pvt. Ltd.
            </p>
          </div>

          {/* Member Details */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Member ID:</span>
                <span>{userData.memberId}</span>
              </div>
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Name:</span>
                <span>{userData.name}</span>
              </div>
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Mobile No.:</span>
                <span>{userData.mobile}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">E-Mail ID:</span>
                <span>{userData.email || "Not Provided"}</span>
              </div>
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Password:</span>
                <span className="font-mono">{userData.password}</span>
              </div>
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Date of Joining:</span>
                <span>{userData.joiningDate}</span>
              </div>
            </div>
          </div>

          {/* Message Content */}
          <div className="space-y-3 text-gray-700 text-sm leading-relaxed mb-6">
            <p>
              A warm welcome you to <strong>our family</strong> and look forward
              for a healthy and cordial business relations in the time to come.
              Given above are the Member Id along with other details for
              accessing your account & any related information at our Official
              website:
            </p>
            <p className="text-center font-semibold text-blue-600">
              http://mybyooteas.co.in/
            </p>
            <p>
              You are a very important pillar of our Company, it is very
              important that who so ever works will be rewarded with maximum
              returns, and it is very necessary for all members including you to
              work hard to promote our Concept and Earn maximum Income.
            </p>
          </div>

          {/* Closing */}
          <div className="flex justify-between space-y-4 border-t pt-4">
            <div>
              <p className="font-semibold text-gray-800">
                We wish you a wealthy and Bright future.
              </p>
              <div>
                <p className="font-medium">Thanks And Regards:</p>
                <p className="font-bold">Byooteas Life (OPC) Pvt. Ltd.</p>
              </div>
            </div>

            {/* Signature Section */}
            <div className="flex justify-end mt-8">
              <div className="text-right">
                <>
                  <img
                    src={signature}
                    alt="Director Signature"
                    className="h-20 w-auto object-contain mx-auto mb-2 border border-gray-200 p-2 rounded"
                    onError={handleImageError}
                  />
                  <p className="text-gray-600 font-medium text-sm">
                    Director Signature
                  </p>
                </>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeLetter;
