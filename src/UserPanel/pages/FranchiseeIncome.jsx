import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";
import PageLoader from "../../Component/PageLoader";
import { allPackages, buyPackage } from "../../api/user.api";

const FranchiseePackages = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [buying, setBuying] = useState(false);

  const fetchPlans = async () => {
    if (!token) return;
    setLoading(true);

    try {
      const res = await allPackages(1, 100);
      console.log("Fetched Plans:", res);

      if (res?.success && res.plans) {
        const formattedPlans = res.plans.map((plan) => ({
          id: plan._id,
          name: plan.name,
          amount: plan.amount,
          description: plan.description,
          isActive: plan.isActive,
          createdAt: new Date(plan.createdAt).toLocaleDateString(),
        }));
        setPlans(formattedPlans);
      } else {
        setPlans([]);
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
    fetchPlans();
  }, [token]);

  const handleBuyNow = async (planId) => {
    if (!token) {
      navigate("/login");
      return;
    }

    setBuying(true);
    try {
      const payload = { planId }; // Your backend expects { planId }
      const res = await buyPackage(payload);

      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "Package Purchased!",
          text: res?.message || "Your package has been purchased successfully.",
        });
        fetchPlans(); // Optionally refetch plans to update status
      } else {
        Swal.fire({
          icon: "error",
          title: "Purchase Failed",
          text: res?.message || "Something went wrong, try again.",
        });
      }
    } catch (error) {
      console.error("Buy Error:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to complete purchase.",
      });
    } finally {
      setBuying(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-5">
      <h1 className="text-2xl font-bold mb-4">Franchisee Packages</h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <PageLoader />
        </div>
      ) : plans.length === 0 ? (
        <p className="text-center text-gray-500">No Plans Found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between border-t-4 border-green-500 hover:shadow-xl transition"
            >
              <div className="mb-4">
                <h2 className="text-xl font-bold mb-2">{plan.name}</h2>
                <p className="text-gray-700 mb-2">{plan.description}</p>
                <p className="text-lg font-semibold">₹{plan.amount}</p>
                <p
                  className={`mt-1 font-medium ${
                    plan.isActive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {plan.isActive ? "Active" : "Inactive"}
                </p>
              </div>
              <button
                onClick={() => handleBuyNow(plan.id)}
                disabled={buying}
                className={`mt-auto bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition ${
                  buying ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {buying ? "Processing..." : "Buy Now"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FranchiseePackages;
