import { useState } from "react";

const SponsorTeam = () => {
  const [memberCode, setMemberCode] = useState("MYBYOOTEAS");
  const [position, setPosition] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const teamMembers = [
    { site: "17.", memberId: "BS164297", name: "Rakesh", mobileNo: "6383929929", positionId: "85199632", positionName: "Md. Khustar ansari", position: "LEFT", state: "West Bengal", city: "Durgapur", doi: "29/01/2025", activeDate: "29/01/2025 17:10:28", package: "Starter", status: "Active" },
    { site: "18.", memberId: "BS199632", name: "Test25", mobileNo: "8737383838", positionId: "ssrsi6", positionName: "Test25", position: "LEFT", state: "", city: "", doi: "03/02/2025", activeDate: "03/02/2025 10:50:24", package: "Starter", status: "Active" },
    { site: "19.", memberId: "BS714516", name: "Test 2", mobileNo: "8900000998", positionId: "28772137", positionName: "Test 2", position: "LEFT", state: "", city: "", doi: "05/02/2025", activeDate: "05/02/2025 18:09:58", package: "Starter", status: "Active" },
    { site: "20.", memberId: "BS772137", name: "Test3", mobileNo: "786512345", positionId: "25575045", positionName: "Test3", position: "LEFT", state: "", city: "", doi: "29/05/2025", activeDate: "", package: "Starter", status: "InActive" },
    // Previous data
    { site: "1.", memberId: "BT640390", name: "Company 1", mobileNo: "101", positionId: "MYBYOOTEAS", positionName: "MOHMMAD MOJAMMIL", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 22:54:29", package: "Standard", status: "Active" },
    { site: "2.", memberId: "BT243394", name: "TSF", mobileNo: "107", positionId: "BT645637", positionName: "BYS", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:06:28", package: "Standard", status: "Active" },
    { site: "3.", memberId: "BT857427", name: "SHAHNAJ KHATOON", mobileNo: "7991155264", positionId: "BT986890", positionName: "VINITA TOPPO", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:10:52", package: "Standard", status: "Active" },
    { site: "4.", memberId: "BT224164", name: "Sp4", mobileNo: "119", positionId: "BT173335", positionName: "ASRAFUL DEWAN", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:15:36", package: "Standard", status: "Active" },
    { site: "5.", memberId: "BT762724", name: "JULIUS VALENTIN", mobileNo: "8789098018", positionId: "BT774944", positionName: "20", position: "LEFT", state: "Jharkhand", city: "RANCHI", doi: "22/11/2023", activeDate: "22/11/2023 23:18:54", package: "Standard", status: "Active" },
    { site: "6.", memberId: "BT293471", name: "AJAY KUMAR SINGH", mobileNo: "8709268611", positionId: "BT830611", positionName: "25", position: "LEFT", state: "Jharkhand", city: "Ranchi", doi: "22/11/2023", activeDate: "22/11/2023 23:22:36", package: "Standard", status: "Active" },
    { site: "7.", memberId: "BT488118", name: "BABITA DEVI", mobileNo: "240", positionId: "BT722270", positionName: "30", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:33:45", package: "Standard", status: "Active" },
    { site: "8.", memberId: "BT257136", name: "Sp8", mobileNo: "246", positionId: "BT657680", positionName: "MUKESH SAIN", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:48:08", package: "Standard", status: "Active" },
    { site: "9.", memberId: "BT860852", name: "Sp9", mobileNo: "252", positionId: "BT571504", positionName: "50", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:55:32", package: "Standard", status: "Active" },
    { site: "10.", memberId: "BT865271", name: "Sp10", mobileNo: "260", positionId: "BT248319", positionName: "45", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:05:06", package: "Standard", status: "Active" },
    { site: "11.", memberId: "BT552870", name: "Sp11", mobileNo: "271", positionId: "BT840068", positionName: "55", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:25:05", package: "Standard", status: "Active" },
    { site: "12.", memberId: "BT149847", name: "Sp11", mobileNo: "280", positionId: "BT614983", positionName: "60", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:39:22", package: "Standard", status: "Active" },
    { site: "13.", memberId: "BT392667", name: "Sp13", mobileNo: "290", positionId: "BT143030", positionName: "65", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:47:39", package: "Standard", status: "Active" },
    // Additional inactive members
    { site: "14.", memberId: "BS882233", name: "Inactive User 1", mobileNo: "9998887777", positionId: "11223344", positionName: "Inactive Sponsor", position: "LEFT", state: "Delhi", city: "New Delhi", doi: "15/01/2025", activeDate: "15/01/2025 12:00:00", package: "Starter", status: "InActive" },
    { site: "15.", memberId: "BS445566", name: "Inactive User 2", mobileNo: "8887776666", positionId: "55667788", positionName: "Test Inactive", position: "LEFT", state: "Maharashtra", city: "Mumbai", doi: "20/02/2025", activeDate: "20/02/2025 14:30:00", package: "Standard", status: "InActive" },
    { site: "16.", memberId: "BS778899", name: "Inactive User 3", mobileNo: "7776665555", positionId: "99001122", positionName: "Demo Inactive", position: "LEFT", state: "Karnataka", city: "Bangalore", doi: "10/03/2025", activeDate: "10/03/2025 09:15:00", package: "Starter", status: "InActive" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission with date filters
    console.log({ memberCode, position, fromDate, toDate });
  };

  const getStatusBadge = (status) => {
    if (status === "Active") {
      return "bg-green-100 text-green-800";
    } else if (status === "InActive") {
      return "bg-red-100 text-red-800";
    }
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">List of Sponsor Team</h1>
        </div>

        {/* Filter Form */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-300">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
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
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="ALL">ALL</option>
                  <option value="LEFT">LEFT</option>
                  <option value="RIGHT">RIGHT</option>
                </select>
              </div>
            </div>

            {/* Date Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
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

        {/* Horizontal Line */}
        <div className="border-t border-gray-300 mb-6"></div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg">
          <table className="min-w-full text-xs">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">SNo.</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">MemberId</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Name</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Mobile No.</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position Id</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position Name</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">State</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">City</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">DOJ</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Active Date</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Package</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.site}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300 font-medium">{member.memberId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.name}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.mobileNo}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.positionId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.positionName}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.position}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.state}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.city}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.doi}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.activeDate}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.package}</td>
                  <td className="px-3 py-2 border-b border-gray-300">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(member.status)}`}>
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {teamMembers.length} records
        </div>
      </div>
    </div>
  );
};

export default SponsorTeam;