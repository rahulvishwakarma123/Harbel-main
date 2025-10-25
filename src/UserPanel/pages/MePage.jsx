
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Pagination from "../../Component/Pagination";
import PageLoader from "../../Component/PageLoader";
import { getLevelIncomeDistribution } from "../../api/user.api";

const MePage = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [data, setData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 5;

  // Fetch data from API
  const fetchData = async (page) => {
    if (!token) return;
    setLoading(true);

    try {
      const res = await getLevelIncomeDistribution(page, itemsPerPage);
      console.log("Fetched Data:", res); // log response

      if (res?.success && res.history) {
        const formattedData = res.history.map((item) => ({
          userId: item.fromUser?._id || "-",
          userName: item.fromUser?.name || "-",
          email: item.fromUser?.email || "-",
          level: item.level,
          incomeAmount: item.incomeAmount,
          packageAmount: item.packageAmount,
          date: new Date(item.createdAt).toLocaleDateString(),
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
      <h1 className="text-2xl font-bold mb-4">Level Income Distribution</h1>

      <div className="bg-white p-3 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b text-center">User ID</th>
                <th className="py-2 px-4 border-b text-center">Name</th>
                <th className="py-2 px-4 border-b text-center">Email</th>
                <th className="py-2 px-4 border-b text-center">Level</th>
                <th className="py-2 px-4 border-b text-center">Income</th>
                <th className="py-2 px-4 border-b text-center">Package</th>
                <th className="py-2 px-4 border-b text-center">Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-4">
                    Loading...
                  </td>
                </tr>
              ) : data.length > 0 ? (
                data.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="py-2 px-4 border-b text-center">{row.userId}</td>
                    <td className="py-2 px-4 border-b text-center">{row.userName}</td>
                    <td className="py-2 px-4 border-b text-center">{row.email}</td>
                    <td className="py-2 px-4 border-b text-center">{row.level}</td>
                    <td className="py-2 px-4 border-b text-center">₹{row.incomeAmount}</td>
                    <td className="py-2 px-4 border-b text-center">₹{row.packageAmount}</td>
                    <td className="py-2 px-4 border-b text-center">{row.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 py-4">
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

export default MePage;
