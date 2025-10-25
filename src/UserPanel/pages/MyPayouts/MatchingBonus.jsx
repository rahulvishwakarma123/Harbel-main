import React, { useState, useMemo } from 'react';

const MatchingBonus = () => {
  const [filters, setFilters] = useState({
    memberId: 'MYBYOOTEAS',
    amount: '',
    fromDate: '',
    toDate: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Sample dummy data matching the table structure
  const initialBonusData = [
    { 
      id: 1, sno: 1, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '07/12/2023', toDate: '02/12/2023', 
      left: 2500, right: 2500, leftPrev: 1500, rightPrev: 2500, 
      totalLeft: 2500, totalRight: 500, matching: 25, 
      matchingAmount: 475, totalAmount: 7500, tds: 0, 
      adminCharges: 0, netAmount: 7500, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 2, sno: 2, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '13/02/2024', toDate: '13/02/2024', 
      left: 58550, right: 20171830, leftPrev: 0, rightPrev: 20178830, 
      totalLeft: 58550, totalRight: 10000, matching: 500, 
      matchingAmount: 0, totalAmount: 5500, tds: 15812350, 
      adminCharges: 0, netAmount: 5500, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 3, sno: 3, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '14/02/2024', toDate: '14/02/2024', 
      left: 1000, right: 19412380, leftPrev: 0, rightPrev: 19412380, 
      totalLeft: 1000, totalRight: 1000, matching: 200, 
      matchingAmount: 10, totalAmount: 190, tds: 15611390, 
      adminCharges: 0, netAmount: 190, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 4, sno: 4, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '15/02/2024', toDate: '15/02/2024', 
      left: 53500, right: 19511380, leftPrev: 0, rightPrev: 19511380, 
      totalLeft: 53500, totalRight: 10500, matching: 500, 
      matchingAmount: 0, totalAmount: 9500, tds: 15958800, 
      adminCharges: 0, netAmount: 9500, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 5, sno: 5, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '16/02/2024', toDate: '16/02/2024', 
      left: 3000, right: 19588840, leftPrev: 0, rightPrev: 19588840, 
      totalLeft: 2000, totalRight: 2000, matching: 2000, 
      matchingAmount: 10, totalAmount: 190, tds: 15958800, 
      adminCharges: 0, netAmount: 190, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 6, sno: 6, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '17/02/2024', toDate: '17/02/2024', 
      left: 4000, right: 35500000, leftPrev: 19588840, rightPrev: 19588840, 
      totalLeft: 2000, totalRight: 2000, matching: 2000, 
      matchingAmount: 10, totalAmount: 190, tds: 15958800, 
      adminCharges: 0, netAmount: 190, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 7, sno: 7, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '18/02/2024', toDate: '18/02/2024', 
      left: 0, right: 12000, leftPrev: 19588840, rightPrev: 19588840, 
      totalLeft: 2000, totalRight: 2000, matching: 2000, 
      matchingAmount: 10, totalAmount: 190, tds: 15958800, 
      adminCharges: 0, netAmount: 190, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 8, sno: 8, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '19/02/2024', toDate: '19/02/2024', 
      left: 6000, right: 10000, leftPrev: 19588840, rightPrev: 19588840, 
      totalLeft: 10000, totalRight: 10000, matching: 10000, 
      matchingAmount: 50, totalAmount: 450, tds: 15512350, 
      adminCharges: 0, netAmount: 450, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 9, sno: 9, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '20/02/2024', toDate: '20/02/2024', 
      left: 0, right: 46046, leftPrev: 19512380, rightPrev: 19512380, 
      totalLeft: 46046, totalRight: 46046, matching: 46046, 
      matchingAmount: 46046, totalAmount: 470, tds: 15406324, 
      adminCharges: 0, netAmount: 470, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 10, sno: 10, memberId: 'MYBYOOTEAS', name: 'NOMINALO NOJAMNIA', 
      fromDate: '21/02/2024', toDate: '21/02/2024', 
      left: 2000, right: 28000, leftPrev: 19406324, rightPrev: 19406324, 
      totalLeft: 28000, totalRight: 28000, matching: 28000, 
      matchingAmount: 28000, totalAmount: 240, tds: 15406324, 
      adminCharges: 0, netAmount: 240, leftCarry: 0, rightCarry: 0, 
      flushPair: 0 
    },
    { 
      id: 11, sno: 11, memberId: 'MB002', name: 'JOHN DOE', 
      fromDate: '22/02/2024', toDate: '22/02/2024', 
      left: 15000, right: 15000, leftPrev: 0, rightPrev: 0, 
      totalLeft: 15000, totalRight: 15000, matching: 15000, 
      matchingAmount: 15000, totalAmount: 13500, tds: 1500, 
      adminCharges: 100, netAmount: 13400, leftCarry: 0, rightCarry: 0, 
      flushPair: 1 
    },
    { 
      id: 12, sno: 12, memberId: 'MB003', name: 'JANE SMITH', 
      fromDate: '23/02/2024', toDate: '23/02/2024', 
      left: 8000, right: 12000, leftPrev: 500, rightPrev: 500, 
      totalLeft: 8500, totalRight: 12500, matching: 8500, 
      matchingAmount: 8500, totalAmount: 7650, tds: 850, 
      adminCharges: 50, netAmount: 7600, leftCarry: 0, rightCarry: 4000, 
      flushPair: 0 
    },
  ];

  const [bonusData, setBonusData] = useState(initialBonusData);

  // Filter data based on filter criteria
  const filteredData = useMemo(() => {
    return bonusData.filter(item => {
      const matchesMemberId = !filters.memberId || 
        item.memberId.toLowerCase().includes(filters.memberId.toLowerCase()) ||
        item.name.toLowerCase().includes(filters.memberId.toLowerCase());
      
      const matchesAmount = !filters.amount || 
        item.matchingAmount.toString().includes(filters.amount) ||
        item.totalAmount.toString().includes(filters.amount) ||
        item.netAmount.toString().includes(filters.amount);
      
      // Date filtering
      let matchesDate = true;
      if (filters.fromDate) {
        const [day, month, year] = item.fromDate.split('/');
        const itemDate = new Date(`${year}-${month}-${day}`);
        const fromDate = new Date(filters.fromDate);
        matchesDate = matchesDate && itemDate >= fromDate;
      }
      
      if (filters.toDate) {
        const [day, month, year] = item.fromDate.split('/');
        const itemDate = new Date(`${year}-${month}-${day}`);
        const toDate = new Date(filters.toDate);
        matchesDate = matchesDate && itemDate <= toDate;
      }

      return matchesMemberId && matchesAmount && matchesDate;
    });
  }, [bonusData, filters]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page on submit
    console.log('Filters applied:', filters);
  };

  const clearFilters = () => {
    setFilters({
      memberId: 'MYBYOOTEAS',
      amount: '',
      fromDate: '',
      toDate: ''
    });
    setCurrentPage(1);
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Membersvise Matching Bonus</h1>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-semibold text-gray-700">Member Id</h2>
            <p className="text-xl font-bold text-blue-600">MYBYOOTEAS</p>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Filtered By | Member Id is {filters.memberId || 'All'}
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            {/* Member ID Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Member ID
              </label>
              <input
                type="text"
                value={filters.memberId}
                onChange={(e) => handleFilterChange('memberId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter member ID"
              />
            </div>

            {/* Amount Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={filters.amount}
                onChange={(e) => handleFilterChange('amount', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter amount"
              />
            </div>

            {/* From Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={filters.fromDate}
                onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* To Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={filters.toDate}
                onChange={(e) => handleFilterChange('toDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                Submit
              </button>
            </div>
          </form>

          {/* Filter Actions */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Showing {filteredData.length} of {bonusData.length} records
            </div>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Table Section with Horizontal Scroll */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden overflow-x-scroll">
          <div className="overflow-x-scroll">
            <table className="min-w-max divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    SNo
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    MemberId
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    From Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    To Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Left
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Right
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Left Prev
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Right Prev
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Total Left
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Total Right
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Matching
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Matching Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Total Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    TDS
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Admin Charges
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Net Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Left Carry
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Right Carry
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Flush Pair
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.sno}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.memberId}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.fromDate}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.toDate}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.left)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.right)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.leftPrev)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.rightPrev)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.totalLeft)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.totalRight)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.matching)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.matchingAmount)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.totalAmount)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.tds)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.adminCharges)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.netAmount)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.leftCarry)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r">
                      {formatNumber(item.rightCarry)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {formatNumber(item.flushPair)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => paginate(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => paginate(page)}
                  className={`px-3 py-1 border rounded-md text-sm font-medium ${
                    currentPage === page
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </nav>
          </div>
        )}

        {/* Bottom Section */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} entries
              </span>
            </div>
            <div className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchingBonus;