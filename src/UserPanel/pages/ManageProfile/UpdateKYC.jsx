// import React, { useState } from 'react';

// const UpdateKYC = () => {
//   const [documents, setDocuments] = useState({
//     aadharFront: { status: 'Uploaded', file: null },
//     aadharBack: { status: 'Pending Upload', file: null },
//     pancard: { status: 'Pending Upload', file: null },
//     profileImage: { status: 'Uploaded', file: null }
//   });

//   const handleFileChange = (docType, event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setDocuments(prev => ({
//         ...prev,
//         [docType]: {
//           ...prev[docType],
//           file: file,
//           status: 'Uploaded'
//         }
//       }));
//     }
//   };

//   const DocumentCard = ({ title, docType, status }) => {
//     const isUploaded = status === 'Uploaded';
    
//     return (
//       <div className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${
//         isUploaded ? 'border-green-400' : 'border-orange-400'
//       }`}>
//         <div className="flex items-center justify-between mb-3">
//           <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
//           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
//             isUploaded ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
//           }`}>
//             {isUploaded ? '✓ Uploaded' : '⚠ Pending'}
//           </span>
//         </div>
        
//         <div className="space-y-3">
//           <label className="block">
//             <input
//               type="file"
//               onChange={(e) => handleFileChange(docType, e)}
//               className="hidden"
//               accept=".jpg,.jpeg,.png,.pdf"
//             />
//             <div className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-purple-400 transition-colors">
//               <span className="text-purple-600 text-sm font-medium">Choose File</span>
//               {documents[docType].file && (
//                 <p className="text-xs text-gray-600 mt-1 truncate">
//                   {documents[docType].file.name}
//                 </p>
//               )}
//             </div>
//           </label>
          
//           <button
//             onClick={() => documents[docType].file && alert(`${title} uploaded!`)}
//             className={`w-full py-2 rounded-lg font-medium text-sm ${
//               documents[docType].file
//                 ? 'bg-purple-600 text-white hover:bg-purple-700'
//                 : 'bg-gray-200 text-gray-500 cursor-not-allowed'
//             } transition-colors`}
//             disabled={!documents[docType].file}
//           >
//             Upload Document
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       {/* Header */}
//       <div className="text-center mb-6">
//         <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center">
//           <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//           </svg>
//         </div>
//         <h1 className="text-xl font-bold text-gray-800">KYC Updation Form</h1>
//         <div className="flex items-center justify-center space-x-2 mt-1">
//           <span className="text-purple-600 font-medium text-sm">byootees</span>
//           <span className="text-gray-400">•</span>
//           <span className="text-gray-500 text-xs italic">adding beauty to life</span>
//         </div>
//       </div>

//       {/* Progress Bar */}
//       <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
//         <div className="flex justify-between items-center mb-2">
//           <span className="text-sm font-medium text-gray-700">Progress</span>
//           <span className="text-sm font-bold text-purple-600">
//             {Object.values(documents).filter(doc => doc.status === 'Uploaded').length}/4
//           </span>
//         </div>
//         <div className="w-full bg-gray-200 rounded-full h-2">
//           <div 
//             className="bg-green-500 h-2 rounded-full transition-all duration-300"
//             style={{
//               width: `${(Object.values(documents).filter(doc => doc.status === 'Uploaded').length / 4) * 100}%`
//             }}
//           ></div>
//         </div>
//       </div>

//       {/* Document Cards */}
//       <div className="space-y-4">
//         <DocumentCard title="Aadhar Card Front" docType="aadharFront" status={documents.aadharFront.status} />
//         <DocumentCard title="Aadhar Card Back" docType="aadharBack" status={documents.aadharBack.status} />
//         <DocumentCard title="Pancard" docType="pancard" status={documents.pancard.status} />
//         <DocumentCard title="Profile Image" docType="profileImage" status={documents.profileImage.status} />
//       </div>

//       {/* Submit Button */}
//       <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
//         <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:bg-green-700 transition-colors">
//           Submit KYC Application
//         </button>
//       </div>
//     </div>
//   );
// };

// export default UpdateKYC;




import React, { useState } from 'react';

const UpdateKYC = () => {
  const [documents, setDocuments] = useState({
    aadharFront: { status: 'Uploaded', file: null },
    aadharBack: { status: 'Pending Upload', file: null },
    pancard: { status: 'Pending Upload', file: null },
    profileImage: { status: 'Uploaded', file: null }
  });

  const handleFileChange = (docType, event) => {
    const file = event.target.files[0];
    if (file) {
      setDocuments(prev => ({
        ...prev,
        [docType]: {
          ...prev[docType],
          file: file,
          status: 'Uploaded'
        }
      }));
    }
  };

  const handleUpload = (docType) => {
    // Simulate upload process
    const file = documents[docType].file;
    if (file) {
      console.log(`Uploading ${docType}:`, file.name);
      // Add your actual upload logic here
      alert(`${docType.replace(/([A-Z])/g, ' $1')} uploaded successfully!`);
    } else {
      alert('Please select a file first.');
    }
  };

  const getStatusColor = (status) => {
    return status === 'Uploaded' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';
  };

  const getStatusIcon = (status) => {
    return status === 'Uploaded' ? (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
    );
  };

  const DocumentUploadSection = ({ title, docType, status }) => (
    <div className="bg-white rounded-xl shadow-md p-6 border-2 border-gray-100 hover:border-purple-200 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
          {getStatusIcon(status)}
          <span className="ml-1">{status}</span>
        </span>
      </div>
      
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="flex-1">
            <input
              type="file"
              onChange={(e) => handleFileChange(docType, e)}
              className="hidden"
              accept=".jpg,.jpeg,.png,.pdf"
            />
            <div className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 hover:bg-purple-50 cursor-pointer transition-colors duration-200 text-center">
              <svg className="w-6 h-6 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="text-sm text-gray-600">Select File</span>
              {documents[docType].file && (
                <p className="text-xs text-purple-600 mt-1 truncate">
                  Selected: {documents[docType].file.name}
                </p>
              )}
            </div>
          </label>
          
          <button
            onClick={() => handleUpload(docType)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Upload
          </button>
        </div>
        
        <div className="text-xs text-gray-500">
          Supported formats: JPG, PNG, PDF (Max 5MB)
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">KYC Updation Form</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="text-lg font-semibold text-purple-600">byootees</div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="text-sm text-gray-600 italic">adding beauty to life</div>
          </div>
        </div>

        {/* Upload Sections */}
        <div className="space-y-6">
          <DocumentUploadSection 
            title="Aadhar Card Front"
            docType="aadharFront"
            status={documents.aadharFront.status}
          />
          
          <DocumentUploadSection 
            title="Aadhar Card Back"
            docType="aadharBack"
            status={documents.aadharBack.status}
          />
          
          <DocumentUploadSection 
            title="Pancard"
            docType="pancard"
            status={documents.pancard.status}
          />
          
          <DocumentUploadSection 
            title="Profile Image"
            docType="profileImage"
            status={documents.profileImage.status}
          />
        </div>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-green-400 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
            Submit KYC Application
          </button>
          <p className="text-sm text-gray-600 mt-3">
            Please ensure all documents are clearly visible and valid
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">KYC Completion Status</h3>
            <span className="text-lg font-bold text-purple-600">
              {Object.values(documents).filter(doc => doc.status === 'Uploaded').length}/4
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${(Object.values(documents).filter(doc => doc.status === 'Uploaded').length / 4) * 100}%`
              }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-2 text-right">
            {Math.round((Object.values(documents).filter(doc => doc.status === 'Uploaded').length / 4) * 100)}% Complete
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateKYC;