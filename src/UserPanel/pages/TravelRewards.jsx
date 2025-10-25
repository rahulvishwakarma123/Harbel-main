import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Pagination from "../../Component/Pagination";
import PageLoader from "../../Component/PageLoader";
import { travelHistory } from "../../api/user.api";

const TravelRewards = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [data, setData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 5;

  // Fetch travel rewards data from API
  const fetchData = async (page) => {
    if (!token) return;
    setLoading(true);

    try {
      const res = await travelHistory(page, itemsPerPage);
      console.log("Fetched Data:", res);

      if (res?.success && res.history) {
        const formattedData = res.history.map((item) => ({
          userId: item.userId || "-",
          rewardName: item.rewardName || "-",
          rewardDetails: item.rewardDetails || "-",
          achievedDays: item.achievedDays || 0,
          achievedDirects: item.achievedDirects || 0,
          date: new Date(item.date).toLocaleDateString(),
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
      <h1 className="text-2xl font-bold mb-4">Travel Rewards</h1>

      <div className="bg-white p-3 rounded-lg shadow-md text-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b text-center">User ID</th>
                <th className="py-2 px-4 border-b text-center">Reward Name</th>
                <th className="py-2 px-4 border-b text-center">Reward Details</th>
                <th className="py-2 px-4 border-b text-center">Achieved Days</th>
                <th className="py-2 px-4 border-b text-center">Achieved Directs</th>
                <th className="py-2 px-4 border-b text-center">Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-4">Loading...</td>
                </tr>
              ) : data.length > 0 ? (
                data.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="py-2 px-4 border-b text-center">{row.userId}</td>
                    <td className="py-2 px-4 border-b text-center">{row.rewardName}</td>
                    <td className="py-2 px-4 border-b text-center">{row.rewardDetails}</td>
                    <td className="py-2 px-4 border-b text-center">{row.achievedDays}</td>
                    <td className="py-2 px-4 border-b text-center">{row.achievedDirects}</td>
                    <td className="py-2 px-4 border-b text-center">{row.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 py-4">No Data Found</td>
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

export default TravelRewards;
