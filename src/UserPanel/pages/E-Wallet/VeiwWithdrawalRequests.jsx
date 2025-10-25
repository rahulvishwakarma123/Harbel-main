import React, { useState, useMemo } from 'react';

const ViewWithdrawalRequests = () => {
  const [filters, setFilters] = useState({
    status: '',
    dateFrom: '',
    dateTo: '',
    search: ''
  });

  const [withdrawalForm, setWithdrawalForm] = useState({
    requestAmount: '',
    walletType: 'shopping',
    requestDetails: '',
    file: null,
    transferDate: new Date().toISOString().split('T')[0]
  });

  const [showNewRequestForm, setShowNewRequestForm] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Initial data with different status types
  const initialWithdrawalData = [
    { id: 1, requestDate: '19/09/2025', requestAmount: 169603.05, transferDate: '19/09/2025', transferAmount: 169603.05, deductedAmount: '', remarks: 'Business expansion', status: 'APPROVED' },
    { id: 2, requestDate: '06/09/2025', requestAmount: 392743.86, transferDate: '06/09/2025', transferAmount: 392743.86, deductedAmount: '', remarks: 'Investment funds', status: 'APPROVED' },
    { id: 3, requestDate: '19/08/2025', requestAmount: 140000, transferDate: '19/08/2025', transferAmount: 140000, deductedAmount: '', remarks: 'Emergency funds', status: 'PENDING' },
    { id: 4, requestDate: '03/08/2025', requestAmount: 70000, transferDate: '03/08/2025', transferAmount: 70000, deductedAmount: '', remarks: 'Personal use', status: 'REJECTED' },
    { id: 5, requestDate: '24/07/2025', requestAmount: 70000, transferDate: '24/07/2025', transferAmount: 70000, deductedAmount: '', remarks: 'Medical expenses', status: 'APPROVED' },
    { id: 6, requestDate: '12/07/2025', requestAmount: 235371.25, transferDate: '12/07/2025', transferAmount: 235371.25, deductedAmount: '', remarks: 'Education fees', status: 'PROCESSING' },
    { id: 7, requestDate: '29/06/2025', requestAmount: 70000, transferDate: '29/06/2025', transferAmount: 70000, deductedAmount: '', remarks: 'Travel expenses', status: 'PENDING' },
    { id: 8, requestDate: '29/06/2025', requestAmount: 0.7, transferDate: '29/06/2025', transferAmount: 0.7, deductedAmount: '', remarks: 'Test transaction', status: 'COMPLETED' },
    { id: 9, requestDate: '21/06/2025', requestAmount: 70000, transferDate: '21/06/2025', transferAmount: 70000, deductedAmount: '', remarks: 'Home renovation', status: 'APPROVED' },
    { id: 10, requestDate: '11/06/2025', requestAmount: 70000, transferDate: '11/06/2025', transferAmount: 70000, deductedAmount: '', remarks: 'Car purchase', status: 'CANCELLED' },
    { id: 11, requestDate: '01/06/2025', requestAmount: 99429.47, transferDate: '01/06/2025', transferAmount: 99429.47, deductedAmount: '', remarks: 'Business investment', status: 'APPROVED' },
    { id: 12, requestDate: '23/05/2025', requestAmount: 201787.31, transferDate: '23/05/2025', transferAmount: 201787.31, deductedAmount: '', remarks: 'Stock trading', status: 'PROCESSING' },
    { id: 13, requestDate: '03/05/2025', requestAmount: 320385.06, transferDate: '03/05/2025', transferAmount: 320385.06, deductedAmount: '', remarks: 'Real estate', status: 'APPROVED' },
    { id: 14, requestDate: '16/04/2025', requestAmount: 5160.7, transferDate: '16/04/2025', transferAmount: 5160.7, deductedAmount: '', remarks: 'Utility bills', status: 'COMPLETED' },
    { id: 15, requestDate: '14/04/2025', requestAmount: 475, transferDate: '14/04/2025', transferAmount: 475, deductedAmount: '', remarks: 'Shopping', status: 'APPROVED' },
    { id: 16, requestDate: '14/04/2025', requestAmount: 58373.27, transferDate: '14/04/2025', transferAmount: 58373.27, deductedAmount: '', remarks: 'Loan repayment', status: 'PENDING' },
    { id: 17, requestDate: '08/04/2025', requestAmount: 428219.67, transferDate: '08/04/2025', transferAmount: 428219.67, deductedAmount: '', remarks: 'Business capital', status: 'APPROVED' },
    { id: 18, requestDate: '06/02/2025', requestAmount: 475, transferDate: '06/02/2025', transferAmount: 475, deductedAmount: '', remarks: 'Entertainment', status: 'REJECTED' },
    { id: 19, requestDate: '03/02/2025', requestAmount: 950, transferDate: '03/02/2025', transferAmount: 950, deductedAmount: '', remarks: 'Gift purchase', status: 'COMPLETED' },
  ];

  const [withdrawalData, setWithdrawalData] = useState(initialWithdrawalData);

  // Status types with colors
  const statusTypes = {
    'PENDING': { color: 'bg-yellow-100 text-yellow-800', label: 'PENDING' },
    'APPROVED': { color: 'bg-green-100 text-green-800', label: 'APPROVED' },
    'REJECTED': { color: 'bg-red-100 text-red-800', label: 'REJECTED' },
    'PROCESSING': { color: 'bg-blue-100 text-blue-800', label: 'PROCESSING' },
    'COMPLETED': { color: 'bg-purple-100 text-purple-800', label: 'COMPLETED' },
    'CANCELLED': { color: 'bg-gray-100 text-gray-800', label: 'CANCELLED' }
  };

  // Filter data based on filters
  const filteredData = useMemo(() => {
    return withdrawalData.filter(item => {
      const matchesStatus = !filters.status || item.status === filters.status;
      const matchesSearch = !filters.search || 
        item.remarks.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.requestAmount.toString().includes(filters.search) ||
        item.status.toLowerCase().includes(filters.search.toLowerCase());
      
      // Date filtering
      let matchesDate = true;
      if (filters.dateFrom) {
        const [day, month, year] = item.requestDate.split('/');
        const itemDate = new Date(`${year}-${month}-${day}`);
        const fromDate = new Date(filters.dateFrom);
        matchesDate = matchesDate && itemDate >= fromDate;
      }
      
      if (filters.dateTo) {
        const [day, month, year] = item.requestDate.split('/');
        const itemDate = new Date(`${year}-${month}-${day}`);
        const toDate = new Date(filters.dateTo);
        matchesDate = matchesDate && itemDate <= toDate;
      }

      return matchesStatus && matchesSearch && matchesDate;
    });
  }, [withdrawalData, filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      dateFrom: '',
      dateTo: '',
      search: ''
    });
  };

  const handleFormChange = (field, value) => {
    setWithdrawalForm(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    handleFormChange('file', file);
  };

  const validateForm = () => {
    const errors = {};
    
    if (!withdrawalForm.requestAmount || withdrawalForm.requestAmount <= 0) {
      errors.requestAmount = 'Please enter a valid amount';
    }
    
    if (!withdrawalForm.requestDetails) {
      errors.requestDetails = 'Request details are required';
    }
    
    if (!withdrawalForm.transferDate) {
      errors.transferDate = 'Transfer date is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newRequest = {
      id: withdrawalData.length + 1,
      requestDate: new Date().toLocaleDateString('en-GB'),
      requestAmount: parseFloat(withdrawalForm.requestAmount),
      transferDate: withdrawalForm.transferDate.split('-').reverse().join('/'),
      transferAmount: parseFloat(withdrawalForm.requestAmount),
      deductedAmount: '',
      remarks: withdrawalForm.requestDetails,
      status: 'PENDING' // New requests start as pending
    };

    setWithdrawalData(prev => [newRequest, ...prev]);
    
    // Reset form
    setWithdrawalForm({
      requestAmount: '',
      walletType: 'shopping',
      requestDetails: '',
      file: null,
      transferDate: new Date().toISOString().split('T')[0]
    });
    
    setShowNewRequestForm(false);
    setFormErrors({});
    
    alert('Withdrawal request submitted successfully!');
  };

  const getStatusBadge = (status) => {
    const statusConfig = statusTypes[status] || statusTypes['PENDING'];
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusConfig.color}`}>
        {statusConfig.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section with Button */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-800">View Withdrawal Request(s)</h1>
          <button
            onClick={() => setShowNewRequestForm(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors font-medium whitespace-nowrap"
          >
            New Withdrawal Request
          </button>
        </div>

        {/* New Withdrawal Request Form Modal */}
        {showNewRequestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">New Withdrawal Request</h2>
                  <button
                    onClick={() => setShowNewRequestForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Wallet Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wallet Type *
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="walletType"
                          value="shopping"
                          checked={withdrawalForm.walletType === 'shopping'}
                          onChange={(e) => handleFormChange('walletType', e.target.value)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-700">Shopping Wallet</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="walletType"
                          value="savings"
                          checked={withdrawalForm.walletType === 'savings'}
                          onChange={(e) => handleFormChange('walletType', e.target.value)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-700">Savings Wallet</span>
                      </label>
                    </div>
                  </div>

                  {/* Request Amount */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Request Amount *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={withdrawalForm.requestAmount}
                      onChange={(e) => handleFormChange('requestAmount', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        formErrors.requestAmount ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter amount"
                    />
                    {formErrors.requestAmount && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.requestAmount}</p>
                    )}
                  </div>

                  {/* Request Details */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Request Details *
                    </label>
                    <textarea
                      value={withdrawalForm.requestDetails}
                      onChange={(e) => handleFormChange('requestDetails', e.target.value)}
                      rows={4}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                        formErrors.requestDetails ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter request details"
                    />
                    {formErrors.requestDetails && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.requestDetails}</p>
                    )}
                  </div>

                  {/* Transfer Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Transfer Date *
                    </label>
                    <input
                      type="date"
                      value={withdrawalForm.transferDate}
                      onChange={(e) => handleFormChange('transferDate', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        formErrors.transferDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {formErrors.transferDate && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.transferDate}</p>
                    )}
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Supporting Document
                    </label>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      {withdrawalForm.file ? withdrawalForm.file.name : 'No file chosen'}
                    </p>
                  </div>

                  {/* Form Actions */}
                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowNewRequestForm(false)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by amount, remarks, status..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">All Status</option>
                {Object.keys(statusTypes).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Date From Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date From
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
              />
            </div>

            {/* Date To Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date To
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
            >
              Clear Filters
            </button>
            <button
              onClick={() => console.log('Applied filters:', filters)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              Apply Filters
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
                    RequestDate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    RequestAmount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    TransferDate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    TransferAmount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    DeductedAmount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r">
                    Remarks
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.id}.
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.requestDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.requestAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.transferDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.transferAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {request.deductedAmount || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 border-r">
                      {request.remarks || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(request.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Section */}
        <div className="mt-4 bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Showing {filteredData.length} of {withdrawalData.length} withdrawal requests
            </div>
            <div className="text-sm font-semibold text-gray-700">
              Total Amount: {filteredData.reduce((sum, item) => sum + item.requestAmount, 0).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewWithdrawalRequests;