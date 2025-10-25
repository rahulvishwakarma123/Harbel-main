import { useState } from "react";

const TeamSummary = () => {
  const [memberCode, setMemberCode] = useState("MYBYOOTEAS");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const positionTeam = [
    {
      site: "1",
      memberId: "87640390",
      name: "Company 1",
      positionId: "MYBYOOTEAS",
      positionName: "MOHMMAD MOJAMMIL",
      activeDate: "09/01/2024 18:12:52",
      status: "",
      points: ""
    },
    {
      site: "2",
      memberId: "ssr4szes",
      name: "Captain Captain",
      positionId: "MYBYOOTEAS",
      positionName: "MOHMMAD MOJAMMIL",
      activeDate: "04/10/2025 18:14:26",
      status: "Active",
      points: "16300"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ memberCode, fromDate, toDate });
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">List of Position Team</h1>
        </div>

        {/* Filter Section */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-300">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Member Code
                </label>
                <input
                  type="text"
                  value={memberCode}
                  onChange={(e) => setMemberCode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date From
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Site</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">MemberId</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position Id</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Active Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-300">Points</th>
              </tr>
            </thead>
            <tbody>
              {positionTeam.map((member, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{member.site}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">@</span>
                      <span className="font-medium">{member.memberId}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{member.name}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{member.positionId}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{member.positionName}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{member.activeDate}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    {member.status && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {member.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-300 font-semibold">
                    {member.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {positionTeam.length} records
        </div>
      </div>
    </div>
  );
};

export default TeamSummary;