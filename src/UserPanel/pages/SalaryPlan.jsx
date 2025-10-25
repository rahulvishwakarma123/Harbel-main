// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import Pagination from "../../Component/Pagination";
// // import PageLoader from "../../Component/PageLoader";
// // import { getSalary } from "../../api/user.api";
// // import { useSelector } from "react-redux";

// // const SalaryPlan = () => {
// //   const navigate = useNavigate();
// //   const { token } = useSelector((state) => state.auth); // ✅ Get token from Redux



// //   const [data, setData] = useState([]);
// //   const [totalItems, setTotalItems] = useState(0);
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [loading, setLoading] = useState(false);
// //   const itemsPerPage = 5;

// //   const fetchLevelIncomeData = async (page) => {
// //     try {
// //       setLoading(true);
// //       const res = await getSalary(page, itemsPerPage);
// //       if (res?.data) {
// //         setData(res.data);
// //         setTotalItems(res.total || res.data.length);
// //         console.log("✅ Data Loaded Successfully:", res.data);
// //       } else {
// //         setData([]);
// //         setTotalItems(0);
// //       }
// //     } catch (error) {
// //       console.error("❌ Fetch Error:", error);
// //       if (error?.msg === "Invalid or expired token") {
// //         localStorage.removeItem("persist:root");
// //         navigate("/login");
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     if (!token) {
// //       navigate("/login");
// //       return;
// //     }
// //     fetchLevelIncomeData(currentPage);
// //   }, [token, currentPage]);

// //   const totalPages = Math.ceil(totalItems / itemsPerPage);

// //   // const cards = [
// //   //   {
// //   //     title: "Total Income",
// //   //     value: "₹120,000",
// //   //     img: "https://img.icons8.com/3d-fluency/94/group--v2.png",
// //   //     color: "bg-gradient-to-r from-purple-400 via-pink-400 to-red-400",
// //   //   },
// //   //   {
// //   //     title: "Current Month Income",
// //   //     value: "₹25,000",
// //   //     img: "https://img.icons8.com/3d-fluency/94/group--v2.png",
// //   //     color: "bg-gradient-to-r from-blue-400 via-teal-400 to-green-400",
// //   //   },
// //   //   {
// //   //     title: "Today’s Earnings",
// //   //     value: "₹1,200",
// //   //     img: "https://img.icons8.com/3d-fluency/94/group--v2.png",
// //   //     color: "bg-gradient-to-r from-purple-400 via-pink-400 to-red-400",
// //   //   },
// //   //   {
// //   //     title: "Current Month PV",
// //   //     value: "₹300",
// //   //     img: "https://img.icons8.com/3d-fluency/94/group--v2.png",
// //   //     color: "bg-gradient-to-r from-blue-400 via-teal-400 to-green-400",
// //   //   },
// //   // ];

// //   return (
// //     <div className="flex flex-col gap-5 p-5">
// //       {/* Cards */}
// //       {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
// //         {cards.map((stat, index) => (
// //           <div
// //             key={index}
// //             className={`px-4 py-3 relative overflow-hidden text-white ${stat.color} border-2 border-white rounded-xl flex gap-2 justify-between items-center`}
// //           >
// //             <div className="space-y-2">
// //               <h4 className="text-lg font-bold">{stat.title}</h4>
// //               <h3 className="text-xl font-light">{stat.value}</h3>
// //             </div>
// //             <img src={stat.img} alt={stat.title} className="w-20 h-20" />
// //           </div>
// //         ))}
// //       </div> */}

// //       {/* Table */}
// //       <h1 className="text-2xl font-bold mb-4">Salary Plan</h1>

// //       <div className="bg-white p-3 rounded-lg text-sm shadow-md">
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full border">
// //             <thead className="bg-gray-100">
// //               <tr>
// //                 <th className="py-2 px-4 border-b text-center">User ID</th>
// //                 <th className="py-2 px-4 border-b text-center">Level</th>
// //                 <th className="py-2 px-4 border-b text-center">Amount</th>
// //                 <th className="py-2 px-4 border-b text-center">Description</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {loading ? (
// //                 <tr>
// //                   <td colSpan={4} className="text-center py-4">
// //                     Loading...
// //                   </td>
// //                 </tr>
// //               ) : data.length > 0 ? (
// //                 data.map((row, index) => (
// //                   <tr key={index} className="hover:bg-gray-50 transition">
// //                     <td className="py-2 px-4 border-b text-center">
// //                       {row.userId ?? "-"}
// //                     </td>
// //                     <td className="py-2 px-4 border-b text-center">
// //                       {row.level ?? "-"}
// //                     </td>
// //                     <td className="py-2 px-4 border-b text-center">
// //                       ₹{row.amount ?? 0}
// //                     </td>
// //                     <td className="py-2 px-4 border-b text-center">
// //                       {row.description ?? "-"}
// //                     </td>
// //                   </tr>
// //                 ))
// //               ) : (
// //                 <tr>
// //                   <td colSpan={4} className="text-center text-gray-500 py-4">
// //                     No Data Found
// //                   </td>
// //                 </tr>
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //       <Pagination
// //         totalPages={totalPages}
// //         currentPage={currentPage}
// //         onPageChange={setCurrentPage}
// //       />

// //       {/* Loader */}
// //       {loading && (
// //         <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
// //           <PageLoader />
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SalaryPlan;



// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import Pagination from "../../Component/Pagination";
// import PageLoader from "../../Component/PageLoader";
// import { getSalary } from "../../api/user.api";

// const SalaryPlan = () => {
//   const navigate = useNavigate();
//   const { token } = useSelector((state) => state.auth);

//   const [data, setData] = useState([]);
//   const [totalItems, setTotalItems] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const itemsPerPage = 5;

//   // Fetch data from API
//   const fetchData = async (page) => {
//     if (!token) return;
//     setLoading(true);

//     try {
//       const res = await getSalary(page, itemsPerPage);
//       console.log("Fetched Data:", res); // log response

//       if (res?.success && res.history) {
//         const formattedData = res.history.map((item) => ({
//           userId: item.fromUser?._id || "-",
//           userName: item.fromUser?.name || "-",
//           email: item.fromUser?.email || "-",
//           level: item.level,
//           incomeAmount: item.incomeAmount,
//           packageAmount: item.packageAmount,
//           date: new Date(item.createdAt).toLocaleDateString(),
//         }));

//         setData(formattedData);
//         setTotalItems(res.count || formattedData.length);
//       } else {
//         setData([]);
//         setTotalItems(0);
//       }
//     } catch (error) {
//       console.error("Fetch Error:", error);
//       if (error?.response?.data?.msg === "Invalid or expired token") {
//         localStorage.removeItem("persist:root");
//         navigate("/login");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData(currentPage);
//   }, [currentPage, token]);

//   const totalPages = Math.ceil(totalItems / itemsPerPage);

//   return (
//     <div className="flex flex-col gap-5 p-5">
//       <h1 className="text-2xl font-bold mb-4">Level Income Distribution</h1>

//       <div className="bg-white p-3 rounded-lg shadow-md">
//         <div className="overflow-x-auto">
//           <table className="min-w-full border">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="py-2 px-4 border-b text-center">User ID</th>
//                 <th className="py-2 px-4 border-b text-center">Name</th>
//                 <th className="py-2 px-4 border-b text-center">Email</th>
//                 <th className="py-2 px-4 border-b text-center">Level</th>
//                 <th className="py-2 px-4 border-b text-center">Income</th>
//                 <th className="py-2 px-4 border-b text-center">Package</th>
//                 <th className="py-2 px-4 border-b text-center">Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-4">
//                     Loading...
//                   </td>
//                 </tr>
//               ) : data.length > 0 ? (
//                 data.map((row, index) => (
//                   <tr key={index} className="hover:bg-gray-50 transition">
//                     <td className="py-2 px-4 border-b text-center">{row.userId}</td>
//                     <td className="py-2 px-4 border-b text-center">{row.userName}</td>
//                     <td className="py-2 px-4 border-b text-center">{row.email}</td>
//                     <td className="py-2 px-4 border-b text-center">{row.level}</td>
//                     <td className="py-2 px-4 border-b text-center">₹{row.incomeAmount}</td>
//                     <td className="py-2 px-4 border-b text-center">₹{row.packageAmount}</td>
//                     <td className="py-2 px-4 border-b text-center">{row.date}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="text-center text-gray-500 py-4">
//                     No Data Found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <Pagination
//         totalPages={totalPages}
//         currentPage={currentPage}
//         onPageChange={setCurrentPage}
//       />

//       {loading && (
//         <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
//           <PageLoader />
//         </div>
//       )}
//     </div>
//   );
// };

// export default SalaryPlan;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Pagination from "../../Component/Pagination";
import PageLoader from "../../Component/PageLoader";
import { getSalary } from "../../api/user.api";

const SalaryPlan = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [data, setData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 5;

  // Fetch salary data from API
  const fetchData = async (page) => {
    if (!token) return;
    setLoading(true);

    try {
      const res = await getSalary(page, itemsPerPage);
      console.log("Fetched Data:", res);

      if (res?.success && res.history) {
        const formattedData = res.history.map((item) => ({
          userId: item.userId || "-",
          action: item.action || "-",
          amount: item.amount || 0,
          date: new Date(item.date).toLocaleDateString(),
          daysGiven: item.daysGiven || 0,
          tenureDays: item.tenureDays || 0,
        }));

        setData(formattedData);
        setTotalItems(res.count || formattedData.length);
      } else {
        setData([]);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      if (error?.response?.data?.msg === "Invalid or expired token") {
        localStorage.removeItem("persist:root");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage, token]);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="flex flex-col gap-5 p-5">
      <h1 className="text-2xl font-bold mb-4">Salary Plan</h1>

      <div className="bg-white p-3 rounded-lg shadow-md text-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b text-center">User ID</th>
                <th className="py-2 px-4 border-b text-center">Action</th>
                <th className="py-2 px-4 border-b text-center">Amount</th>
                <th className="py-2 px-4 border-b text-center">Date</th>
                <th className="py-2 px-4 border-b text-center">Days Completed</th>
                <th className="py-2 px-4 border-b text-center">Tenure Days</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-4">
                    Loading...
                  </td>
                </tr>
              ) : data.length > 0 ? (
                data.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="py-2 px-4 border-b text-center">{row.userId}</td>
                    <td className="py-2 px-4 border-b text-center">{row.action}</td>
                    <td className="py-2 px-4 border-b text-center">₹{row.amount}</td>
                    <td className="py-2 px-4 border-b text-center">{row.date}</td>
                    <td className="py-2 px-4 border-b text-center">{row.daysGiven}</td>
                    <td className="py-2 px-4 border-b text-center">{row.tenureDays}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 py-4">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {loading && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
          <PageLoader />
        </div>
      )}
    </div>
  );
};

export default SalaryPlan;
