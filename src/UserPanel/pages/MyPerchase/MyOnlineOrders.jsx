import { useState } from "react";
import { Search, Calendar } from "lucide-react";

const MyOnlineOrders = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [orderNo, setOrderNo] = useState("");
  const [orderStatus, setOrderStatus] = useState("");

  const orders = [
    { site: "1.", orderId: "8370", orderDate: "09/10/2025", amount: "1285.71", taxAmount: "64.29", netBill: "1350", charges: "0", netPayable: "1038.15", actualBill: "1350", youssave: "0", bvPoints: "500", status: "ORDERED", type: "MONTHLY PURCHASE" },
    { site: "2.", orderId: "8060", orderDate: "21/09/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "3.", orderId: "7770", orderDate: "30/08/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "4.", orderId: "7527", orderDate: "29/07/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "5.", orderId: "7320", orderDate: "05/06/2025", amount: "1160.72", taxAmount: "139.28", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "6.", orderId: "6699", orderDate: "31/03/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "7.", orderId: "6265", orderDate: "27/02/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "8.", orderId: "5884", orderDate: "30/01/2025", amount: "1300", taxAmount: "0", netBill: "1300", charges: "0", netPayable: "999.7", actualBill: "1300", youssave: "0", bvPoints: "500", status: "DELIVERED", type: "MONTHLY PURCHASE" },
    { site: "9.", orderId: "4589", orderDate: "27/09/2024", amount: "2678.52", taxAmount: "321.48", netBill: "3000", charges: "0", netPayable: "2100", actualBill: "3000", youssave: "0", bvPoints: "900", status: "DELIVERED", type: "RE PURCHASE" },
    { site: "10.", orderId: "4588", orderDate: "27/09/2024", amount: "1785.68", taxAmount: "214.32", netBill: "2000", charges: "0", netPayable: "1400", actualBill: "2000", youssave: "0", bvPoints: "600", status: "DELIVERED", type: "RE PURCHASE" },
    { site: "11.", orderId: "4587", orderDate: "27/09/2024", amount: "892.84", taxAmount: "107.16", netBill: "1000", charges: "0", netPayable: "700", actualBill: "1000", youssave: "0", bvPoints: "300", status: "DELIVERED", type: "RE PURCHASE" },
    { site: "12.", orderId: "1001", orderDate: "23/11/2023", amount: "3125", taxAmount: "375", netBill: "3500", charges: "0", netPayable: "3500", actualBill: "3500", youssave: "0", bvPoints: "2500", status: "DELIVERED", type: "FIRST PURCHASE" }
  ];

  // Calculate totals
  const totals = {
    amount: "18728.47",
    taxAmount: "1221.53",
    netBill: "19950",
    charges: "0",
    netPayable: "15736.05",
    actualBill: "19950",
    youssave: "0",
    bvPoints: "8300"
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Order History</h1>
        </div>

        {/* Filters Section */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Date</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Order No</label>
              <input
                type="text"
                placeholder="Enter Order No."
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">By Order Status</label>
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">All Status</option>
                <option value="ORDERED">ORDERED</option>
                <option value="DELIVERED">DELIVERED</option>
              </select>
            </div>
          </div>
          
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2">
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Site</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">OrderId</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">OrderDate</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Amount</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">TaxAmount</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">NetBill</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Charges</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">NetPayable</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">ActualBill</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Youssave</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">BVPoints</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-r border-gray-300">Status</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">Type</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.site}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.orderId}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.orderDate}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.amount}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.taxAmount}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.netBill}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.charges}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.netPayable}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.actualBill}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.youssave}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">{order.bvPoints}</td>
                  <td className="px-3 py-2 border-b border-r border-gray-300">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === "DELIVERED" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 border-b border-gray-300">{order.type}</td>
                </tr>
              ))}
              
              {/* Total Row */}
              <tr className="bg-gray-200 font-semibold">
                <td className="px-3 py-2 border-t border-r border-gray-300">TOTAL</td>
                <td className="px-3 py-2 border-t border-r border-gray-300"></td>
                <td className="px-3 py-2 border-t border-r border-gray-300"></td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.amount}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.taxAmount}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.netBill}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.charges}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.netPayable}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.actualBill}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.youssave}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300">{totals.bvPoints}</td>
                <td className="px-3 py-2 border-t border-r border-gray-300"></td>
                <td className="px-3 py-2 border-t border-gray-300"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyOnlineOrders;