"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ORDER_STATUSES, PENDING_ORDER } from "@/constant";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  Truck,
  Package,
  CreditCard,
  CalendarDays,
  FolderX,
  Loader
} from "lucide-react";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";

const OrdersPage = () => {
  const [requiredOrders, setRequiredOrders] = useState([]);
  const [orderStatus, setOrderStatus] = useState(PENDING_ORDER);
  const [loading, setLoading] = useState(false);
  const [deliveryPartnerPhones, setDeliveryPartnerPhones] = useState({});

  const getOrders = useCallback(async (lodable = true) => {
    try {
      if (lodable) {
        setLoading(true);
      }
      const response = await fetch(`/api/admin/getAllTypesOrders?orderStatus=${orderStatus}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      if (data.success) {
        setRequiredOrders(data.orders);
      } else {
        setRequiredOrders([]);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      if (lodable) {
        setLoading(false);
      }
    }
  }, [orderStatus]);

  const handlePackeged = async (orderId) => {
    try {
      const currentOrder = requiredOrders.find((order) => order._id === orderId);
      const filteredOrders = requiredOrders.filter((order) => order._id !== orderId);
      setRequiredOrders(filteredOrders);
      const response = await fetch("/api/admin/changeOrderStatus/packageOrder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, deliveryPartnerNumber: deliveryPartnerPhones[orderId] || "" }),
      });

      const data = await response.json();
      if (data.success) {
        toast.success(data.message || "Order moved to packeged successfully");
      } else {
        setRequiredOrders((prev) => [...prev, currentOrder]);
        toast.error(data.message || "Failed to ship order");
      }
    } catch (error) {
      toast.error("Error shipping order");
      console.error("Error:", error);
    } finally {
    }
  };

  const handleReject = async (orderId) => {
    try {
      setLoading(true);
      const response = await fetch("/api/admin/changeOrderStatus/rejectorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("Order rejected successfully");
        getOrders();
      } else {
        toast.error(data.message || "Failed to reject order");
      }
    } catch (error) {
      console.error("Error rejecting order:", error);
      toast.error("Something went wrong while rejecting order");
    } finally {
      setLoading(false);
    }
  }

  const deleteUselessProducts = async () => {
    try {
      const res = await fetch("/api/deleteUselessOrders", {
        method: "DELETE"
      })

      const data = await res.json()

      if (!data.success) {
        throw new Error(data.message || "Deletion failed try again letter.")
      }

      getOrders();

    } catch (error) {
      toast(error.message || "Deletion failed try again letter.");
      console.log(error)
    }
  }

  useEffect(() => {
    getOrders();
  }, [getOrders]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-gray-800 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text">
          Pending Orders
        </h1>

        <button onClick={deleteUselessProducts} className="absolute right-2 bg-red-500 hover:bg-red-700 px-2 py-1 rounded-md text-white font-semibold text-xs ">
          Delete useless orders
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-60">
          <Loader className="animate-spin h-8 w-8 text-orange-500" />
        </div>
      ) : requiredOrders.length === 0 ? (
        <div className="text-center mt-20 space-y-4">
          <FolderX className="w-12 h-12 text-gray-400 mx-auto" />
          <p className="text-gray-500 font-medium">No orders found for selected status</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requiredOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              <div className="p-6 flex flex-col justify-between h-full">
                {/* Header */}
                <div className="mb-4 border-b pb-4 border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 mx-2 text-white text-xs px-2 py-1 rounded-md">
                          #{order._id}
                        </span>
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        <CalendarDays className="inline w-4 h-4 mr-1" />
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${order.orderStatus === "delivered" ? "bg-green-100 text-green-800" :
                      order.orderStatus === "shipped" ? "bg-blue-100 text-blue-800" :
                        order.orderStatus === "processing" ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                      }`}>
                      {order.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="mb-6">
                  <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-500" />
                    Shipping Details
                  </h3>
                  <div className="text-sm text-gray-600 space-y-1 bg-gray-50 p-3 rounded-lg">
                    <p className="font-medium">{order.shippingAddress?.name || "N/A"}</p>
                    <p>{order.shippingAddress?.street}, {order.shippingAddress?.city}</p>
                    <p>{order.shippingAddress?.state}, {order.shippingAddress?.zip}</p>
                    <p>{order.shippingAddress?.country}</p>
                    <p className="text-blue-600">📞 {order.shippingAddress?.phone || "N/A"}</p>
                  </div>
                </div>

                {/* Products */}
                <div className="mb-6">
                  <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-500" />
                    Products
                  </h3>

                  {/* Scrollable container with max height */}
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {order.products?.map((item, idx) => (
                      <div
                        key={item._id?._id || idx}
                        className="flex gap-4 items-center bg-white p-3 rounded-lg border border-gray-100 hover:translate-x-1 transition-transform"
                      >
                        <div className="w-20 h-20 relative rounded-md overflow-hidden border border-gray-200">
                          <Image
                            loader={imageLoader}
                            src={item._id?.images?.[0] || "/productSample/productSample1.png"}
                            alt={item._id?.title || "Product"}
                            fill
                            className="object-cover"
                            quality={30}
                            priority
                          />
                        </div>

                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{item._id?.title}</p>
                          <div className="flex gap-2 text-sm text-gray-500">
                            <span>Size: {item.size}</span>
                            <span>•</span>
                            <span>Color: {item.color}</span>
                          </div>
                          <div className="flex gap-2 text-sm text-gray-500">
                            <span>Qty: {item.quantity}</span>
                            <span>•</span>
                            <span>₹{item._id?.price}</span>
                          </div>
                          <div className="flex gap-2 text-sm text-gray-500">
                            <span>Sku ID: {item._id?.skuId}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Payment & Total */}
                <div className="mt-auto border-t pt-4 border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        <CreditCard className="inline w-4 h-4 mr-1" />
                        {order.paymentMethod?.toUpperCase()}
                      </p>
                      <p className={`text-sm ${order.paymentStatus === "paid" ? "text-green-600" :
                        order.paymentStatus === "pending" ? "text-yellow-600" :
                          "text-red-600"
                        }`}>
                        {order.paymentStatus}
                      </p>
                      {
                        order?.onlinePaymentId &&
                        <span className={`text-sm `}>
                          Payment ID : {order.onlinePaymentId}
                        </span>
                      }

                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Total Amount</p>
                      <p className="text-xl font-bold text-orange-600">₹{order.totalAmount}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-all"
                      onClick={() => handlePackeged(order._id)}
                    >
                      Move to Packeged
                    </button>
                    <button
                      className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 px-4 rounded-lg font-medium transition-all"
                      onClick={() => handleReject(order._id)}
                    >
                      Reject
                    </button>
                  </div>
                  <div className="relative w-full mt-3 max-w-md">
                    <input
                      type="number"
                      id="deliveryPartnerPhone"
                      value={deliveryPartnerPhones[order._id] || ""}
                      onChange={(e) => setDeliveryPartnerPhones(prev => ({
                        ...prev,
                        [order._id]: e.target.value
                      }))}
                      className="peer w-full px-4 pt-6 pb-2 text-base border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder=" "
                    />
                    <label
                      htmlFor="deliveryPartnerPhone"
                      className="absolute left-4 top-2 text-sm text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-blue-500"
                    >
                      Delivery Partner Phone
                    </label>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
