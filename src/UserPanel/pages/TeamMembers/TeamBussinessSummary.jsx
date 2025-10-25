import { useState } from "react";

const TeamBussinessSummary = () => {
  const [memberCode, setMemberCode] = useState("MYBYOOTEAS");

  const businessData = [
    { sno: "1.", memberId: "MYBYOOTEAS", name: "MOHMMAD MOJAMMIL", currentBV: "14394", totalBV: "14394" },
    { sno: "2.", memberId: "BT640390", name: "Company 1", currentBV: "27185179", totalBV: "27185179" },
    { sno: "3.", memberId: "BS748268", name: "Captain Captain", currentBV: "23027881", totalBV: "23027881" }
  ];

  // Calculate totals
  const totals = {
    currentBV: "50227454",
    totalBV: "50227454"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ memberCode });
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">List of Position Team Business</h1>
        </div>

        {/* Filter Form */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-300">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Member Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={memberCode}
                onChange={(e) => setMemberCode(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">SNo</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">MembersId</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Current BY</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-300">Total BY</th>
              </tr>
            </thead>
            <tbody>
              {businessData.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{item.sno}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300 font-medium">{item.memberId}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{item.name}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{item.currentBV}</td>
                  <td className="px-4 py-3 border-b border-gray-300">{item.totalBV}</td>
                </tr>
              ))}
              
              {/* Total Row */}
              <tr className="bg-gray-200 font-semibold">
                <td className="px-4 py-3 border-t border-r border-gray-300"></td>
                <td className="px-4 py-3 border-t border-r border-gray-300">TOTAL</td>
                <td className="px-4 py-3 border-t border-r border-gray-300"></td>
                <td className="px-4 py-3 border-t border-r border-gray-300">{totals.currentBV}</td>
                <td className="px-4 py-3 border-t border-gray-300">{totals.totalBV}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {businessData.length} records
        </div>
      </div>
    </div>
  );
};

export default TeamBussinessSummary;