import React, { useState } from 'react';

const WalletTransactions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWallet, setSelectedWallet] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const transactionsPerPage = 10;

  // Sample data matching your image structure
  const transactions = [
    { id: 1, date: '23/10/2025', details: 'Mentorship Bonus on 23/10/2025 TO 23/10/2025', deposit: 271.75, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 2, date: '23/10/2025', details: 'Additional Bonus on 23/10/2025 TO 23/10/2025', deposit: 1102, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 3, date: '23/10/2025', details: 'Matching Bonus on 23/10/2025 TO 23/10/2025', deposit: 1102, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 4, date: '22/10/2025', details: 'Shopping Purchase - Electronics', deposit: 0, withdrawal: 5223, wallet: 'shopping', type: 'purchase' },
    { id: 5, date: '22/10/2025', details: 'Additional Bonus on 22/10/2025 TO 22/10/2025', deposit: 5223, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 6, date: '22/10/2025', details: 'Mentorship Bonus on 22/10/2025 TO 22/10/2025', deposit: 741.9, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 7, date: '21/10/2025', details: 'Repurchase Order #R78945', deposit: 0, withdrawal: 410.55, wallet: 'repurchase', type: 'purchase' },
    { id: 8, date: '21/10/2025', details: 'Additional Bonus on 21/10/2025 TO 21/10/2025', deposit: 2976, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 9, date: '21/10/2025', details: 'Matching Bonus on 21/10/2025 TO 21/10/2025', deposit: 2976, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 10, date: '20/10/2025', details: 'Shopping Purchase - Fashion', deposit: 0, withdrawal: 3436, wallet: 'shopping', type: 'purchase' },
    { id: 11, date: '20/10/2025', details: 'Additional Bonus on 20/10/2025 TO 20/10/2025', deposit: 3436, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 12, date: '20/10/2025', details: 'Mentorship Bonus on 20/10/2025 TO 20/10/2025', deposit: 68.5, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 13, date: '19/10/2025', details: 'Repurchase Order #R78944', deposit: 0, withdrawal: 440.65, wallet: 'repurchase', type: 'purchase' },
    { id: 14, date: '19/10/2025', details: 'Additional Bonus on 19/10/2025 TO 19/10/2025', deposit: 5372, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 15, date: '19/10/2025', details: 'Matching Bonus on 19/10/2025 TO 19/10/2025', deposit: 5372, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 16, date: '18/10/2025', details: 'Matching Bonus on 18/10/2025 TO 18/10/2025', deposit: 1287, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 17, date: '18/10/2025', details: 'Additional Bonus on 18/10/2025 TO 18/10/2025', deposit: 1287, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 18, date: '17/10/2025', details: 'Shopping Purchase - Home Appliances', deposit: 0, withdrawal: 3894, wallet: 'shopping', type: 'purchase' },
    { id: 19, date: '17/10/2025', details: 'Mentorship Bonus on 17/10/2025 TO 17/10/2025', deposit: 590.75, withdrawal: 0, wallet: 'earned', type: 'bonus' },
    { id: 20, date: '17/10/2025', details: 'Matching Bonus on 17/10/2025 TO 17/10/2025', deposit: 3894, withdrawal: 0, wallet: 'earned', type: 'bonus' },
  ];

  // Filter transactions based on selected filters
  const filteredTransactions = transactions.filter(transaction => {
    const walletFilter = selectedWallet === 'all' || transaction.wallet === selectedWallet;
    
    // Date range filtering (simplified - you can implement actual date logic)
    const dateFilter = dateRange === 'all' || 
                      (dateRange === 'today' && transaction.date === '23/10/2025') ||
                      (dateRange === 'week' && ['23/10/2025', '22/10/2025', '21/10/2025', '20/10/2025'].includes(transaction.date)) ||
                      (dateRange === 'month' && transaction.date);
    
    return walletFilter && dateFilter;
  });

  // Calculate totals for filtered transactions
  const totalDeposit = filteredTransactions.reduce((sum, transaction) => sum + transaction.deposit, 0);
  const totalWithdrawal = filteredTransactions.reduce((sum, transaction) => sum + transaction.withdrawal, 0);

  // Pagination calculations
  const indexOfLastTransaction = currentPage * transactionsPerPage;
  const indexOfFirstTransaction = indexOfLastTransaction - transactionsPerPage;
  const currentTransactions = filteredTransactions.slice(indexOfFirstTransaction, indexOfLastTransaction);
  const totalPages = Math.ceil(filteredTransactions.length / transactionsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const renderPaginationButtons = () => {
    const buttons = [];
    
    // Previous button
    buttons.push(
      <button
        key="prev"
        onClick={() => currentPage > 1 && paginate(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 mx-1 border rounded ${
          currentPage === 1 
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
            : 'bg-white text-gray-700 hover:bg-gray-50'
        }`}
      >
        &lt;
      </button>
    );

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => paginate(i)}
          className={`px-3 py-1 mx-1 border rounded ${
            currentPage === i
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          {i}
        </button>
      );
    }

    // Next button
    buttons.push(
      <button
        key="next"
        onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 mx-1 border rounded ${
          currentPage === totalPages
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 hover:bg-gray-50'
        }`}
      >
        &gt;
      </button>
    );

    return buttons;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Wallet Transactions(s)</h1>
              {/* <div className="flex flex-wrap gap-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
                  Earned Wallet
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">
                  Shopping Wallet
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-sm">
                  Repurchase Wallet
                </span>
              </div> */}
            </div>
            
            {/* Filter Section */}
            <div className="mt-4 lg:mt-0">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Wallet Type Filter */}
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-gray-700">Wallet:</label>
                  <select 
                    value={selectedWallet}
                    onChange={(e) => {
                      setSelectedWallet(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Wallets</option>
                    <option value="earned">Earned Wallet</option>
                    <option value="shopping">Shopping Wallet</option>
                    <option value="repurchase">Repurchase Wallet</option>
                  </select>
                </div>

                {/* Date Range Filter */}
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-gray-700">Date:</label>
                  <select 
                    value={dateRange}
                    onChange={(e) => {
                      setDateRange(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                  </select>
                </div>

                {/* Reset Filters Button */}
                <button
                  onClick={() => {
                    setSelectedWallet('all');
                    setDateRange('all');
                    setCurrentPage(1);
                  }}
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Current Balance */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <p className="text-gray-600">Track your wallet transactions and bonuses</p>
            <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
              <span className="text-green-800 font-semibold text-lg">
                Current Balance: $ 422181.44/-
              </span>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="px-4 py-3 text-left font-semibold text-sm">Site</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm">Tru. Date</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm">Details</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm">Deposit</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm">Withdrawl</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentTransactions.length > 0 ? (
                  currentTransactions.map((transaction, index) => (
                    <tr 
                      key={transaction.id} 
                      className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    >
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {indexOfFirstTransaction + index + 1}.
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{transaction.date}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{transaction.details}</td>
                      <td className="px-4 py-3 text-sm text-green-600 font-medium">
                        {transaction.deposit > 0 ? transaction.deposit.toLocaleString() : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-red-600 font-medium">
                        {transaction.withdrawal > 0 ? transaction.withdrawal.toLocaleString() : '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                      No transactions found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
              {/* Total Row */}
              {currentTransactions.length > 0 && (
                <tfoot className="bg-gray-100">
                  <tr>
                    <td colSpan="3" className="px-4 py-3 text-right font-semibold text-gray-800">
                      TOTAL
                    </td>
                    <td className="px-4 py-3 text-green-600 font-semibold">
                      {totalDeposit.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-red-600 font-semibold">
                      {totalWithdrawal.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          {/* Pagination */}
          {currentTransactions.length > 0 && (
            <div className="border-t border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing {indexOfFirstTransaction + 1} to {Math.min(indexOfLastTransaction, filteredTransactions.length)} of {filteredTransactions.length} entries
                </div>
                <div className="flex items-center space-x-1">
                  {renderPaginationButtons()}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>All transactions are recorded in real-time. Contact support for any discrepancies.</p>
        </div>
      </div>
    </div>
  );
};

export default WalletTransactions;