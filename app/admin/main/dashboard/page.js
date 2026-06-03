"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PAID } from "@/constant";

const Dashboard = () => {
  const [report, setReport] = useState(null);

  const getDashboardData = async () => {
    try {
      const res = await fetch("/api/admin/reports", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      if (data.success) {
        setReport(data);
      } else {
        toast.error(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-100 w-full">
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="w-full p-6 bg-white shadow flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button className="relative">
              <span className="absolute top-0 right-0 bg-red-500 rounded-full w-2 h-2"></span>
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405M19 13V7a2 2 0 00-2-2H7a2 2 0 00-2 2v6M7 17h5"
                />
              </svg>
            </button>
            <span className="font-medium">Admin</span>
          </div>
        </header>

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="p-6 space-y-6"
        >
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {report && (
              <>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
                  <h2 className="text-gray-500 text-sm">Revenue</h2>
                  <p className="text-2xl font-bold mt-2">
                    ₹{report.totalOrdersRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
                  <h2 className="text-gray-500 text-sm">Orders</h2>
                  <p className="text-2xl font-bold mt-2">{report.totalOrders}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
                  <h2 className="text-gray-500 text-sm">Products</h2>
                  <p className="text-2xl font-bold mt-2">{report.totalProducts}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
                  <h2 className="text-gray-500 text-sm">Users</h2>
                  <p className="text-2xl font-bold mt-2">{report.totalUsers}</p>
                </div>
              </>
            )}
          </div>

          {/* Recent Orders Table */}
          {report?.recentOrders && report.recentOrders.length > 0 ? (
            <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
              <h2 className="text-lg font-bold mb-4">Recent Orders</h2>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-gray-500 text-sm border-b">
                    <th className="p-2">Order ID</th>
                    <th className="p-2">Customer</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Payment</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {report.recentOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="hover:bg-gray-100 text-sm transition"
                    >
                      <td className="p-2 font-mono text-gray-700">
                        {order._id.slice(-6).toUpperCase()}
                      </td>
                      <td className="p-2">{order?.shippingAddress?.name}</td>
                      <td className="p-2">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </td>
                      <td className="p-2 uppercase">{order?.paymentMethod}</td>
                      <td className="p-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            order?.paymentStatus === PAID
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order?.paymentStatus}
                        </span>
                      </td>
                      <td className="p-2">
                        {new Date(order?.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
              No recent orders found.
            </div>
          )}
        </motion.main>
      </div>
    </div>
  );
};

export default Dashboard;
