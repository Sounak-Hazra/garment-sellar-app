"use client";

import React, { useCallback, useEffect, useState } from "react";
import { DELIVERED_ORDER, RETURNED_ORDER } from "@/constant";
import { Loader } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";

const OrdersPage = () => {
  const [requiredOrders, setRequiredOrders] = useState([]);
  const [orderStatus, setOrderStatus] = useState(RETURNED_ORDER);
  const [loading, setLoading] = useState(false);

  const getOrders = useCallback(async () => {
    try {
      setLoading(true);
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
      setLoading(false);
    }
  }, [orderStatus]);

  useEffect(() => {
    getOrders();
  }, [getOrders]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Delivered Orders</h1>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-60">
          <Loader className="animate-spin h-8 w-8 text-orange-500" />
        </div>
      ) : requiredOrders.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          No orders found for selected status.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {requiredOrders.map((order) => (
            <div key={order._id} className="border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 bg-white">
              <div className="flex items-start gap-4">
                <div className="min-w-[100px] min-h-[100px] relative">
                  <Image
                    loader={imageLoader}
                    src={order?.products?.[0]?._id?.images?.[0] || "/productSample/productSample1.png"}
                    alt={order?.products?.[0]?._id?.title || "Product"}
                    width={100}
                    height={100}
                    className="rounded-xl object-contain w-full h-full"
                    quality={40}
                  />
                </div>

                <div className="flex-1 space-y-1">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                    {order?.products?.[0]?._id?.title || "Unknown Product"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Size: {order?.products?.[0]?.size || "N/A"} | Color: {order?.products?.[0]?.color?.trim() || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Quantity: {order?.products?.[0]?.quantity || 1}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-1 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Customer:</span>{" "}
                  {order?.shippingAddress?.name || "N/A"} ({order?.shippingAddress?.phone || "N/A"})
                </p>
                <p>
                  <span className="font-medium">Address:</span>{" "}
                  {[order?.shippingAddress?.street, order?.shippingAddress?.city, order?.shippingAddress?.state, order?.shippingAddress?.zip, order?.shippingAddress?.country].filter(Boolean).join(", ") || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Total Amount:</span> ₹{order?.totalAmount || 0}
                </p>
                <p>
                  <span className="font-medium">Payment Method:</span>{" "}
                  {order?.paymentMethod?.toUpperCase() || "N/A"}
                </p>
                {
                  order?.onlinePaymentId &&
                  <span className={`text-sm `}>
                    Payment ID : {order.onlinePaymentId}
                  </span>
                }
              </div>

              <div className="mt-4">
                <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">
                  Returned
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

  );
};

export default OrdersPage;
