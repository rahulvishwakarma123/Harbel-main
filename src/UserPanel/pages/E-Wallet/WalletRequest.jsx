import React, { useState } from 'react';

const WalletRequest = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [requestDetails, setRequestDetails] = useState('');

  // Sample data matching the table structure
  const requestData = [
    { 
      id: 1, 
      image: '/api/placeholder/40/40', 
      amount: 5000, 
      requestDetails: '', 
      requestDate: '09/10/2025', 
      status: 'Approved', 
      approvedDate: '09/10/2025' 
    },
    { 
      id: 2, 
      image: '/api/placeholder/40/40', 
      amount: 1000, 
      requestDetails: 'R/P 30%', 
      requestDate: '21/09/2025', 
      status: 'Approved', 
      approvedDate: '21/09/2025' 
    },
    { 
      id: 3, 
      image: '/api/placeholder/40/40', 
      amount: 1000, 
      requestDetails: 'R/P 30%', 
      requestDate: '30/08/2025', 
      status: 'Approved', 
      approvedDate: '30/08/2025' 
    },
    { 
      id: 4, 
      image: '/api/placeholder/40/40', 
      amount: 1000, 
      requestDetails: 'R/P 30%', 
      requestDate: '29/07/2025', 
      status: 'Approved', 
      approvedDate: '29/07/2025' 
    },
    { 
      id: 5, 
      image: '/api/placeholder/40/40', 
      amount: 500, 
      requestDetails: '', 
      requestDate: '05/06/2025', 
      status: 'Approved', 
      approvedDate: '05/06/2025' 
    },
    { 
      id: 6, 
      image: '/api/placeholder/40/40', 
      amount: 1000, 
      requestDetails: '', 
      requestDate: '05/06/2025', 
      status: 'Approved', 
      approvedDate: '05/06/2025' 
    },
    { 
      id: 7, 
      image: '/api/placeholder/40/40', 
      amount: 1000, 
      requestDetails: '', 
      requestDate: '30/03/2025', 
      status: 'Approved', 
      approvedDate: '30/03/2025' 
    },
    { 
      id: 8, 
      image: '/api/placeholder/40/40', 
      amount: 2100, 
      requestDetails: '', 
      requestDate: '27/09/2024', 
      status: 'Approved', 
      approvedDate: '27/09/2024' 
    },
    { 
      id: 9, 
      image: '/api/placeholder/40/40', 
      amount: 1400, 
      requestDetails: '', 
      requestDate: '27/09/2024', 
      status: 'Approved', 
      approvedDate: '27/09/2024' 
    },
    { 
      id: 10, 
      image: '/api/placeholder/40/40', 
      amount: 700, 
      requestDetails: '', 
      requestDate: '27/09/2024', 
      status: 'Approved', 
      approvedDate: '27/09/2024' 
    },
  ];

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted', {
      requestDetails,
      file: selectedFile
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Wallet Request</h1>

        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Wallet Type Section */}
            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Wallet Type</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="shopping-wallet"
                    name="wallet-type"
                    value="shopping"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    defaultChecked
                  />
                  <label htmlFor="shopping-wallet" className="ml-3 block text-sm font-medium text-gray-700">
                    Shopping Wallet
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Amount
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter total amount"
                  />
                </div>
              </div>
            </div>

            {/* Request Details Section */}
            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Request Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Request Details
                  </label>
                  <textarea
                    value={requestDetails}
                    onChange={(e) => setRequestDetails(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Enter request details"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Choose File
                  </label>
                  <div className="flex items-center">
                    <label className="flex-1">
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      <div className="px-4 py-2 border border-gray-300 rounded-md cursor-pointer bg-white hover:bg-gray-50 text-center">
                        {selectedFile ? selectedFile.name : 'Select file'}
                      </div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedFile ? selectedFile.name : 'No file chosen'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-gray-200"></div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors font-medium"
            >
              SMBMT (F2)
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    SNo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Image
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Request Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Request Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Approved Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {requestData.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.id}.
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap border-r">
                      <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-xs text-gray-500">img</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.requestDetails || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.requestDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap border-r">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        {request.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {request.approvedDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletRequest;