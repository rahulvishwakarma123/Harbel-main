import React, { useState, useMemo } from 'react';

const MonthlyPerchaseBonus = () => {
  const [filters, setFilters] = useState({
    memberId: '',
    amount: '',
    fromDate: '',
    toDate: '',
    level: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // Show 10 items per page

  // Generate large dummy data (100 records) with Mentorship Bonus structure
  const generateDummyData = () => {
    const names = [
      'NOMINALO NOJAMNIA', 'JOHN DOE', 'JANE SMITH', 'MIKE JOHNSON', 'SARAH WILSON',
      'DAVID BROWN', 'EMMA DAVIS', 'ROBERT TAYLOR', 'LISA ANDERSON', 'KEVIN MARTIN',
      'AMANDA CLARK', 'BRIAN ROBINSON', 'NANCY LEWIS', 'STEVEN WALKER', 'PATRICIA HALL'
    ];
    
    const mentorshipLevels = [
      'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 
      'Level 6', 'Level 7', 'Level 8', 'Level 9', 'Level 10',
      'Platinum', 'Diamond', 'Gold', 'Silver', 'Bronze'
    ];
    
    const data = [];
    for (let i = 1; i <= 100; i++) {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLevel = mentorshipLevels[Math.floor(Math.random() * mentorshipLevels.length)];
      const levelBonus = Math.floor(Math.random() * 50000) + 1000;
      const tdsAmount = Math.floor(levelBonus * 0.1);
      const adminAmount = Math.floor(levelBonus * 0.05);
      const upgrade = Math.floor(Math.random() * 5000);
      const netAmount = levelBonus - tdsAmount - adminAmount - upgrade;
      
      // Generate random dates in 2024
      const randomDay = Math.floor(Math.random() * 28) + 1;
      const randomMonth = Math.floor(Math.random() * 12) + 1;
      const fromDate = `${randomDay.toString().padStart(2, '0')}/${randomMonth.toString().padStart(2, '0')}/2024`;
      
      // To date is 7-30 days after from date
      const toDateDay = randomDay + Math.floor(Math.random() * 23) + 7;
      const toDateMonth = randomMonth + (toDateDay > 30 ? 1 : 0);
      const toDateDayAdjusted = toDateDay > 30 ? toDateDay - 30 : toDateDay;
      const toDate = `${toDateDayAdjusted.toString().padStart(2, '0')}/${toDateMonth.toString().padStart(2, '0')}/2024`;

      data.push({
        id: i,
        sno: i,
        memberId: `MB${i.toString().padStart(5, '0')}`,
        name: randomName,
        fromDate: fromDate,
        toDate: toDate,
        levelBonus: levelBonus,
        tdsAmount: tdsAmount,
        adminAmount: adminAmount,
        upgrade: upgrade,
        netAmount: netAmount,
        level: randomLevel
      });
    }
    return data;
  };

  const [bonusData, setBonusData] = useState(generateDummyData());

  // Filter data based on filter criteria
  const filteredData = useMemo(() => {
    return bonusData.filter(item => {
      const matchesMemberId = !filters.memberId || 
        item.memberId.toLowerCase().includes(filters.memberId.toLowerCase()) ||
        item.name.toLowerCase().includes(filters.memberId.toLowerCase());
      
      const matchesAmount = !filters.amount || 
        item.levelBonus.toString().includes(filters.amount) ||
        item.netAmount.toString().includes(filters.amount);
      
      const matchesLevel = !filters.level || 
        item.level.toLowerCase().includes(filters.level.toLowerCase());
      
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

      return matchesMemberId && matchesAmount && matchesLevel && matchesDate;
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
    setCurrentPage(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      memberId: '',
      amount: '',
      fromDate: '',
      toDate: '',
      level: ''
    });
    setCurrentPage(1);
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Pagination functions
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  // Generate page numbers for pagination with ellipsis
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages are less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate start and end of visible pages
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      // Adjust if we're at the beginning
      if (currentPage <= 3) {
        endPage = 4;
      }
      
      // Adjust if we're at the end
      if (currentPage >= totalPages - 2) {
        startPage = totalPages - 3;
      }
      
      // Add ellipsis after first page if needed
      if (startPage > 2) {
        pages.push('...');
      }
      
      // Add middle pages
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      // Add ellipsis before last page if needed
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const mentorshipLevels = [
    'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 
    'Level 6', 'Level 7', 'Level 8', 'Level 9', 'Level 10',
    'Platinum', 'Diamond', 'Gold', 'Silver', 'Bronze'
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Mentorship Bonus</h1>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-semibold text-gray-700">Mentorship Bonus Distribution</h2>
            <p className="text-sm text-gray-600">View and manage all mentorship bonus transactions with level-based rewards</p>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Filtered By {filters.memberId && `| Member: ${filters.memberId}`}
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

            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level
              </label>
              <select
                value={filters.level}
                onChange={(e) => handleFilterChange('level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Levels</option>
                {mentorshipLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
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
          </form>

          {/* Submit Button */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Found {filteredData.length} records out of {bonusData.length} total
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
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    SNo.
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Member Id
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    From Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    To Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Level Bonus
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    TDS Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Admin Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r whitespace-nowrap">
                    Upgrade Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Net Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.sno}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      <span className="font-medium text-blue-600">{item.memberId}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.fromDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r">
                      {item.toDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold border-r">
                      ₹{formatNumber(item.levelBonus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 border-r">
                      ₹{formatNumber(item.tdsAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600 border-r">
                      ₹{formatNumber(item.adminAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-purple-600 border-r">
                      ₹{formatNumber(item.upgrade)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-bold">
                      ₹{formatNumber(item.netAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enhanced Pagination Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Page Info */}
            <div className="text-sm text-gray-600">
              Showing <span className="font-semibold">{indexOfFirstItem + 1}</span> to{" "}
              <span className="font-semibold">{Math.min(indexOfLastItem, filteredData.length)}</span> of{" "}
              <span className="font-semibold">{filteredData.length}</span> entries
              {filters.memberId && (
                <span className="ml-2 text-blue-600">(Filtered)</span>
              )}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center space-x-1">
              {/* First Page Button */}
              <button
                onClick={goToFirstPage}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="First Page"
              >
                «
              </button>

              {/* Previous Button */}
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Previous Page"
              >
                ‹
              </button>

              {/* Page Numbers */}
              {getPageNumbers().map((page, index) => (
                <button
                  key={index}
                  onClick={() => typeof page === 'number' ? goToPage(page) : null}
                  disabled={page === '...'}
                  className={`px-3 py-2 text-sm border transition-colors ${
                    page === '...'
                      ? 'border-gray-300 text-gray-500 cursor-default'
                      : currentPage === page
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              {/* Next Button */}
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Next Page"
              >
                ›
              </button>

              {/* Last Page Button */}
              <button
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Last Page"
              >
                »
              </button>
            </div>

            {/* Page Size and Info */}
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Page <span className="font-semibold">{currentPage}</span> of{" "}
                <span className="font-semibold">{totalPages}</span>
              </div>
              <div className="text-xs text-gray-400">
                {itemsPerPage} per page
              </div>
            </div>
          </div>

          {/* Quick Page Jump */}
          {totalPages > 1 && (
            <div className="mt-4 flex justify-center">
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-600">Go to page:</span>
                <input
                  type="number"
                  min="1"
                  max={totalPages}
                  value={currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) {
                      goToPage(page);
                    }
                  }}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span className="text-gray-500">of {totalPages}</span>
              </div>
            </div>
          )}
        </div>

        {/* Summary Section */}
        <div className="mt-4 bg-white rounded-lg shadow-md p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                ₹{formatNumber(filteredData.reduce((sum, item) => sum + item.levelBonus, 0))}
              </div>
              <div className="text-sm text-green-800">Total Level Bonus</div>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                ₹{formatNumber(filteredData.reduce((sum, item) => sum + item.tdsAmount, 0))}
              </div>
              <div className="text-sm text-red-800">Total TDS</div>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                ₹{formatNumber(filteredData.reduce((sum, item) => sum + item.adminAmount, 0))}
              </div>
              <div className="text-sm text-orange-800">Total Admin Charges</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                ₹{formatNumber(filteredData.reduce((sum, item) => sum + item.upgrade, 0))}
              </div>
              <div className="text-sm text-purple-800">Total upgrade</div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                ₹{formatNumber(filteredData.reduce((sum, item) => sum + item.netAmount, 0))}
              </div>
              <div className="text-sm text-blue-800">Net Payout</div>
            </div>
          </div>
          
          {/* Level Distribution Stats */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-amber-50 rounded-lg">
              <div className="text-xl font-bold text-amber-600">
                {new Set(filteredData.map(item => item.level)).size}
              </div>
              <div className="text-sm text-amber-800">Active Levels</div>
            </div>
            <div className="p-3 bg-teal-50 rounded-lg">
              <div className="text-xl font-bold text-teal-600">
                {filteredData.filter(item => item.level.includes('Level')).length}
              </div>
              <div className="text-sm text-teal-800">Level Bonuses</div>
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg">
              <div className="text-xl font-bold text-indigo-600">
                {filteredData.filter(item => !item.level.includes('Level')).length}
              </div>
              <div className="text-sm text-indigo-800">Premium Bonuses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyPerchaseBonus;