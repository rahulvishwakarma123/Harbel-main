import React from 'react';

const Reward = () => {
  const rewardsData = [
    { id: 1, nextPair: 15000, reward: 'Electric Kettle', achieveDate: '19/12/2024' },
    { id: 2, nextPair: 50000, reward: 'Mixer Grinder', achieveDate: '19/12/2024' },
    { id: 3, nextPair: 100000, reward: '10000 Cash', achieveDate: '19/12/2024' },
    { id: 4, nextPair: 500000, reward: '30000 Cash', achieveDate: '19/12/2024' },
    { id: 5, nextPair: 1000000, reward: '75000 Cash', achieveDate: '19/12/2024' },
    { id: 6, nextPair: 5000000, reward: '3.5 Lakh', achieveDate: '12/08/2025' },
    { id: 7, nextPair: 10000000, reward: '7.5 Lakh', achieveDate: 'Pending' },
    { id: 8, nextPair: 25000000, reward: '20 Lakh', achieveDate: 'Pending' },
    { id: 9, nextPair: 50000000, reward: '35 Lakh', achieveDate: 'Pending' },
    { id: 10, nextPair: 100000000, reward: '75 Lakh', achieveDate: 'Pending' }
  ];

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="max-w-full mx-auto p-4">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        List of Rewards Achieved
      </h2>
      
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-lg shadow-lg">
        <table className="w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">SNo</th>
              <th className="px-6 py-4 text-left font-semibold">NextPair</th>
              <th className="px-6 py-4 text-left font-semibold">Reward</th>
              <th className="px-6 py-4 text-left font-semibold">Achieve Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rewardsData.map((reward) => (
              <tr 
                key={reward.id}
                className={`hover:bg-blue-50 transition-colors ${
                  reward.achieveDate === 'Pending' ? 'bg-yellow-50' : ''
                }`}
              >
                <td className="px-6 py-4 text-gray-700">{reward.id}.</td>
                <td className="px-6 py-4 text-gray-800 font-medium">
                  {formatNumber(reward.nextPair)}
                </td>
                <td className="px-6 py-4 text-gray-700">{reward.reward}</td>
                <td className={`px-6 py-4 font-medium ${
                  reward.achieveDate === 'Pending' ? 'text-red-500' : 'text-gray-700'
                }`}>
                  {reward.achieveDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {rewardsData.map((reward) => (
          <div
            key={reward.id}
            className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${
              reward.achieveDate === 'Pending' 
                ? 'border-yellow-400 bg-yellow-50' 
                : 'border-blue-500'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-lg font-bold text-gray-800">#{reward.id}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                reward.achieveDate === 'Pending'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-green-100 text-green-600'
              }`}>
                {reward.achieveDate}
              </span>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-gray-600 text-sm">Next Pair:</span>
                <p className="font-semibold text-gray-800">{formatNumber(reward.nextPair)}</p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Reward:</span>
                <p className="font-semibold text-blue-600">{reward.reward}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reward;