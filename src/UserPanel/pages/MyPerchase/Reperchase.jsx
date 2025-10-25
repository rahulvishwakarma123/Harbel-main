import { useState } from "react";
import { Eye, Download } from "lucide-react";

const SelfRepurchase = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const repurchases = [
    { action: "○", site: "1.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "8370", transactionDate: "09/10/2025", amount: "1038.15", bvPoints: "500" },
    { action: "○", site: "2.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "8060", transactionDate: "21/09/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "3.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "7770", transactionDate: "30/08/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "4.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "7527", transactionDate: "29/07/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "5.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "7320", transactionDate: "05/06/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "6.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "6699", transactionDate: "31/03/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "7.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "6265", transactionDate: "27/02/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "8.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "5884", transactionDate: "30/01/2025", amount: "999.7", bvPoints: "500" },
    { action: "○", site: "9.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "4589", transactionDate: "27/09/2024", amount: "2100", bvPoints: "900" },
    { action: "○", site: "10.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "4588", transactionDate: "27/09/2024", amount: "1400", bvPoints: "600" },
    { action: "○", site: "11.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "4587", transactionDate: "27/09/2024", amount: "700", bvPoints: "300" },
    { action: "○", site: "12.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "FM1589", transactionDate: "14/05/2025", amount: "4645", bvPoints: "2790" },
    { action: "○", site: "13.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "FM1379", transactionDate: "29/04/2025", amount: "275", bvPoints: "171" },
    { action: "○", site: "14.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "FM1113", transactionDate: "17/04/2025", amount: "700", bvPoints: "466" },
    { action: "○", site: "15.", memberId: "MYSYOOTEAS", name: "МОНИМАЛ МОДАМИЦ.", invokeNo: "FM1086", transactionDate: "17/04/2025", amount: "250", bvPoints: "156" }
  ];

  const filteredRepurchases = repurchases.filter(repurchase =>
    repurchase.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repurchase.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repurchase.invokeNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">List of Self Repurchase</h1>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by Member ID, Name, or Invoke No..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Search
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Action</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Site</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">MemberId</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">InvokeNo</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Transaction Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Amount</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-300">BVPoints</th>
              </tr>
            </thead>
            <tbody>
              {filteredRepurchases.map((repurchase, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    <div className="flex items-center gap-2">
                      <button className="w-6 h-6 flex items-center justify-center border border-gray-400 rounded text-gray-600 hover:bg-gray-100">
                        <Eye className="h-3 w-3" />
                      </button>
                      <button className="w-6 h-6 flex items-center justify-center border border-gray-400 rounded text-gray-600 hover:bg-gray-100">
                        <Download className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{repurchase.site}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300 font-medium">{repurchase.memberId}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{repurchase.name}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{repurchase.invokeNo}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{repurchase.transactionDate}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">{repurchase.amount}</td>
                  <td className="px-4 py-3 border-b border-gray-300">{repurchase.bvPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No Results */}
        {filteredRepurchases.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No repurchase records found.</p>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredRepurchases.length} of {repurchases.length} records
        </div>
      </div>
    </div>
  );
};

export default SelfRepurchase;