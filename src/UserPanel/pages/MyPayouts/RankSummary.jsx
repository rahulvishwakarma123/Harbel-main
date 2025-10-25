import React from 'react';

const RankSummary = () => {
  const rankData = [
    { id: 1, requiredBV: 25000, activeBV: 25000, rank: 'Supervisor', achieveDate: '29/02/2024' },
    { id: 2, requiredBV: 125000, activeBV: 125000, rank: 'Manager', achieveDate: '29/02/2024' },
    { id: 3, requiredBV: 150000, activeBV: 150000, rank: 'Sr. Manager', achieveDate: '29/02/2024' },
    { id: 4, requiredBV: 200000, activeBV: 200000, rank: 'Director', achieveDate: '29/02/2024' },
    { id: 5, requiredBV: 500000, activeBV: 500000, rank: 'Sr. Director', achieveDate: '13/03/2024' },
    { id: 6, requiredBV: 1000000, activeBV: 1000000, rank: 'Ex. Director', achieveDate: '23/04/2024' },
    { id: 7, requiredBV: 3000000, activeBV: 3000000, rank: 'Crown Director', achieveDate: '11/07/2024' },
    { id: 8, requiredBV: 5000000, activeBV: 5000000, rank: 'Double C.D', achieveDate: '17/02/2025' },
    { id: 9, requiredBV: 10000000, activeBV: 10000000, rank: 'U.C.D', achieveDate: '08/09/2025' },
    { id: 10, requiredBV: 10000000, activeBV: 2580041, rank: 'Chairman', achieveDate: 'Pending' }
  ];

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const isPending = (date) => date === 'Pending';
  const isAchieved = (requiredBV, activeBV) => activeBV >= requiredBV;

  return (
    <div className="max-w-full mx-auto p-4">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Rank Summary
      </h2>
      
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-lg">
        <table className="w-full bg-white rounded-lg">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left font-bold">SNo</th>
              <th className="px-4 py-3 text-left font-bold">Required BV</th>
              <th className="px-4 py-3 text-left font-bold">Active BV</th>
              <th className="px-4 py-3 text-left font-bold">Rank</th>
              <th className="px-4 py-3 text-left font-bold">Achieve Date</th>
            </tr>
          </thead>
          <tbody>
            {rankData.map((rank) => (
              <tr 
                key={rank.id}
                className={`border-b hover:bg-gray-50 ${
                  isPending(rank.achieveDate) ? 'bg-yellow-50' : ''
                }`}
              >
                <td className="px-4 py-3 font-semibold">{rank.id}.</td>
                <td className="px-4 py-3 font-bold text-gray-800">
                  {formatNumber(rank.requiredBV)}
                </td>
                <td className={`px-4 py-3 font-bold ${
                  isAchieved(rank.requiredBV, rank.activeBV) ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {formatNumber(rank.activeBV)}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 rounded text-sm font-bold ${
                    isPending(rank.achieveDate) 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {rank.rank}
                  </span>
                </td>
                <td className={`px-4 py-3 font-semibold ${
                  isPending(rank.achieveDate) ? 'text-red-500' : 'text-gray-700'
                }`}>
                  {rank.achieveDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {rankData.map((rank) => (
          <div
            key={rank.id}
            className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${
              isPending(rank.achieveDate) 
                ? 'border-yellow-400 bg-yellow-50' 
                : 'border-green-400'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-lg font-bold text-gray-800">#{rank.id}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                isPending(rank.achieveDate)
                  ? 'bg-red-100 text-red-600'
                  : 'bg-green-100 text-green-600'
              }`}>
                {rank.achieveDate}
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Rank:</span>
                <span className="font-bold text-purple-600">{rank.rank}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Required BV:</span>
                <span className="font-bold text-gray-800">{formatNumber(rank.requiredBV)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Active BV:</span>
                <span className={`font-bold ${
                  isAchieved(rank.requiredBV, rank.activeBV) ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {formatNumber(rank.activeBV)}
                </span>
              </div>
              
              <div className="pt-2">
                <div className={`w-full bg-gray-200 rounded-full h-2 ${
                  isPending(rank.achieveDate) ? 'bg-yellow-200' : ''
                }`}>
                  <div 
                    className={`h-2 rounded-full ${
                      isAchieved(rank.requiredBV, rank.activeBV) 
                        ? 'bg-green-500 w-full' 
                        : 'bg-blue-500'
                    }`}
                    style={{
                      width: isAchieved(rank.requiredBV, rank.activeBV) 
                        ? '100%' 
                        : `${(rank.activeBV / rank.requiredBV) * 100}%`
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1 text-right">
                  {Math.min(Math.round((rank.activeBV / rank.requiredBV) * 100), 100)}% Complete
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RankSummary;