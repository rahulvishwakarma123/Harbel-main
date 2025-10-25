import { useState } from "react";

const MatchingTeam = () => {
  const [memberCode, setMemberCode] = useState("MYBYOOTEAS");
  const [position, setPosition] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [activeDate, setActiveDate] = useState("02/12/2023");
  const [pack, setPack] = useState("Stand");
  const [statusFilter, setStatusFilter] = useState("All");
  const [level, setLevel] = useState("1");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const teamMembers = [
    // Upper section data (1-13)
    // { site: "1.", memberId: "BT640390", name: "Company 1", mobileNo: "101", positionId: "MYBYOOTEAS", positionName: "MOHMMAD MOJAMMIL", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 22:54:29", package: "Standard", status: "Active", level: "1" },
    // { site: "2.", memberId: "BT243394", name: "TSF", mobileNo: "107", positionId: "BT645637", positionName: "BYS", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:06:28", package: "Standard", status: "Active", level: "1" },
    // { site: "3.", memberId: "BT857427", name: "SHAHNAJ KHATOON", mobileNo: "7991155264", positionId: "BT986890", positionName: "VINITA TOPPO", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:10:52", package: "Standard", status: "Active", level: "1" },
    // { site: "4.", memberId: "BT224164", name: "Sp4", mobileNo: "119", positionId: "BT173335", positionName: "ASRAFUL DEWAN", position: "LEFT", state: "", city: "", doi: "22/11/2023", activeDate: "22/11/2023 23:15:36", package: "Standard", status: "Active", level: "1" },
    // { site: "5.", memberId: "BT762724", name: "JULIUS VALENTIN", mobileNo: "8789098018", positionId: "BT774944", positionName: "20", position: "LEFT", state: "Jharkhand", city: "RANCHI", doi: "22/11/2023", activeDate: "22/11/2023 23:18:54", package: "Standard", status: "Active", level: "1" },
    // { site: "6.", memberId: "BT293471", name: "AJAY KUMAR SINGH", mobileNo: "8709268611", positionId: "BT830611", positionName: "25", position: "LEFT", state: "Jharkhand", city: "Ranchi", doi: "22/11/2023", activeDate: "22/11/2023 23:22:36", package: "Standard", status: "Active", level: "1" },
    // { site: "7.", memberId: "BT488118", name: "BABITA DEVI", mobileNo: "240", positionId: "BT722270", positionName: "30", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:33:45", package: "Standard", status: "Active", level: "1" },
    // { site: "8.", memberId: "BT257136", name: "Sp8", mobileNo: "246", positionId: "BT657680", positionName: "MUKESH SAIN", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:48:08", package: "Standard", status: "Active", level: "1" },
    // { site: "9.", memberId: "BT860852", name: "Sp9", mobileNo: "252", positionId: "BT571504", positionName: "50", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 11:55:32", package: "Standard", status: "Active", level: "1" },
    // { site: "10.", memberId: "BT865271", name: "Sp10", mobileNo: "260", positionId: "BT248319", positionName: "45", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:05:06", package: "Standard", status: "Active", level: "1" },
    // { site: "11.", memberId: "BT552870", name: "Sp11", mobileNo: "271", positionId: "BT840068", positionName: "55", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:25:05", package: "Standard", status: "Active", level: "1" },
    // { site: "12.", memberId: "BT149847", name: "Sp11", mobileNo: "280", positionId: "BT614983", positionName: "60", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:39:22", package: "Standard", status: "Active", level: "1" },
    // { site: "13.", memberId: "BT392667", name: "Sp13", mobileNo: "290", positionId: "BT143030", positionName: "65", position: "LEFT", state: "", city: "", doi: "23/11/2023", activeDate: "23/11/2023 12:47:39", package: "Standard", status: "Active", level: "1" },
    
    // Lower section data (10-20+)
    // { site: "10.", memberId: "BS871607", name: "SANJAY KUMAR SINGH", mobileNo: "", positionId: "BS748268", positionName: "Captain Captain", position: "", state: "", city: "", doi: "11/02/2024", activeDate: "13/02/2024 16:48:39", package: "Starter", status: "Active", level: "3" },
    // { site: "11.", memberId: "", name: "", mobileNo: "", positionId: "BS898208", positionName: "PARWEZ ANTTER", position: "", state: "", city: "", doi: "", activeDate: "", package: "", status: "InActive", level: "3" },
    // { site: "12.", memberId: "BT422461", name: "BY2", mobileNo: "", positionId: "BT640390", positionName: "Company 1", position: "", state: "", city: "", doi: "22/11/2023", activeDate: "", package: "", status: "InActive", level: "3" },
    // { site: "13.", memberId: "BT894387", name: "MD. SALIM ANSARI", mobileNo: "", positionId: "BT640390", positionName: "Company 1", position: "", state: "Jharkhand", city: "Ranchi", doi: "22/11/2023", activeDate: "12/09/2024 20:43:18", package: "Starter", status: "Active", level: "4" },
    // { site: "14.", memberId: "BS986450", name: "Arpan devi", mobileNo: "", positionId: "BS871607", positionName: "SANJAY KUMAR SINGH", position: "", state: "", city: "", doi: "18/02/2024", activeDate: "18/02/2024 16:03:27", package: "Starter", status: "Active", level: "4" },
    // { site: "15.", memberId: "BS620901", name: "A21", mobileNo: "", positionId: "BS748268", positionName: "Captain Captain", position: "", state: "", city: "", doi: "11/02/2024", activeDate: "13/02/2024 16:49:06", package: "Starter", status: "Active", level: "4" },
    // { site: "16.", memberId: "BS520435", name: "Payal singh", mobileNo: "", positionId: "BS341406", positionName: "Pankaj kumar", position: "", state: "", city: "", doi: "11/09/2024", activeDate: "", package: "", status: "InActive", level: "4" },
    // { site: "17.", memberId: "BS159672", name: "ISHRAT JAHAN", mobileNo: "", positionId: "BS898208", positionName: "PARWEZ ANTTER", position: "", state: "Jharkhand", city: "Ranchi", doi: "14/02/2024", activeDate: "29/02/2024 11:01:02", package: "Starter", status: "Active", level: "4" },
    // { site: "18.", memberId: "BS172649", name: "NUZHAT PARWEEN", mobileNo: "", positionId: "BS881596", positionName: "Khalid Ahmad khan", position: "", state: "Jharkhand", city: "Ranchi", doi: "17/02/2024", activeDate: "18/02/2024 17:25:41", package: "Starter", status: "Active", level: "4" },
    // { site: "19.", memberId: "BS353846", name: "Rajesh Kumar", mobileNo: "", positionId: "BS341406", positionName: "Pankaj kumar", position: "", state: "", city: "", doi: "11/09/2024", activeDate: "", package: "", status: "InActive", level: "4" },
    // { site: "20.", memberId: "BS429633", name: "DADA", mobileNo: "", positionId: "BS748268", positionName: "Captain Captain", position: "", state: "", city: "", doi: "20/10/2025", activeDate: "", package: "", status: "InActive", level: "4" },
    // { site: "21.", memberId: "B5464205", name: "HIDAYATULLAH WASTI", mobileNo: "", positionId: "BS172649", positionName: "NUZHAT PARWEEN", position: "", state: "", city: "", doi: "19/02/2024", activeDate: "19/02/2024 15:50:39", package: "Starter", status: "Active", level: "5" }
  ];


//   Filter members based on status and level
  
  const filteredMembers = teamMembers.filter(member => {
    if (statusFilter !== "All" && member.status !== statusFilter) return false;
    if (level !== "" && member.level !== level) return false;
    return true;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentMembers = filteredMembers.slice(startIndex, startIndex + itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page when filters change
    console.log({ memberCode, position, fromDate, toDate, activeDate, activeTime, pack, statusFilter, level });
  };

  const getStatusBadge = (status) => {
    if (status === "Active") {
      return "bg-green-100 text-green-800";
    } else if (status === "InActive") {
      return "bg-red-100 text-red-800";
    }
    return "bg-gray-100 text-gray-800";
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // First page
    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
        >
          1
        </button>
      );
      if (startPage > 2) {
        buttons.push(<span key="ellipsis1" className="px-2">...</span>);
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-1 border border-gray-300 rounded ${
            currentPage === i ? "bg-blue-600 text-white" : "hover:bg-gray-100"
          }`}
        >
          {i}
        </button>
      );
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(<span key="ellipsis2" className="px-2">...</span>);
      }
      buttons.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
        >
          {totalPages}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">List of Sponsor Team</h1>
        </div>

        {/* Main Filter Form */}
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

         {/* Additional Filters */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Active Date</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={activeDate}
                  onChange={(e) => setActiveDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="DD/MM/YYYY"
                />
                {/* <input
                  type="text"
                  value={activeTime}
                  onChange={(e) => setActiveTime(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="HH:MM:SS"
                /> */}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pack</label>
              <select
                value={pack}
                onChange={(e) => setPack(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Stand">Stand</option>
                <option value="Starter">Starter</option>
                <option value="Standard">Standard</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="InActive">InActive</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
          </div>
        </div>

        {/* Horizontal Line */}
        <div className="border-t border-gray-300 mb-6"></div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg mb-6">
          <table className="min-w-full text-xs">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">SNo.</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">MemberId</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Member</th>
                {/* <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Mobile No.</th> */}
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Sponser Code</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Sponser Name</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Position Id</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">State</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">City</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">DOJ</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Active Date</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Package</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Status</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">Level</th>
              </tr>
            </thead>
            <tbody>
              {currentMembers.map((member, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.site}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300 font-medium">{member.memberId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.name}</td>
                  {/* <td className="px-3 py-2 border-b border-r border-gray-300">{member.mobileNo}</td> */}
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.positionId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.positionName}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.positionId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.state}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.city}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.doi}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.activeDate}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{member.package}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(member.status)}`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 border-b border-gray-300 text-center">{member.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredMembers.length)} of {filteredMembers.length} records
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              FIRST
            </button>
            
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              PREV
            </button>

            {renderPaginationButtons()}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              NEXT
            </button>
            
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              LAST
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchingTeam;