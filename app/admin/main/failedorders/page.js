"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CANCELLED_ORDER, COD, } from "@/constant";
import { Loader } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";

const OrdersPage = () => {
  const [requiredOrders, setRequiredOrders] = useState([]);
  const [orderStatus, setOrderStatus] = useState(CANCELLED_ORDER);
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
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Failed Orders</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requiredOrders.map((order) => (
            <div key={order._id} className="border rounded-2xl shadow-md p-6">

              <div className="flex gap-4 p-3 bg-white rounded-lg shadow-sm">
                <div className="w-24 h-32 shrink-0 relative rounded-md overflow-hidden bg-gray-100">
                  <Image
                    loader={imageLoader}
                    src={
                      order?.products?.[0]?._id?.images?.[0] ||
                      "/productSample/productSample1.png"
                    }
                    alt={order?.products?.[0]?._id?.title || "Product"}
                    fill
                    className="object-contain"
                    quality={40}
                    priority
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {order?.products?.[0]?._id?.title || "Unknown Product"}
                  </h2>

                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">Size:</span>{" "}
                    {order?.products?.[0]?.size || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Color:</span>{" "}
                    {order?.products?.[0]?.color?.trim() || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Quantity:</span>{" "}
                    {order?.products?.[0]?.quantity || 1}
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
                  {order?.shippingAddress?.street || "N/A"},{" "}
                  {order?.shippingAddress?.city || "N/A"},{" "}
                  {order?.shippingAddress?.state || "N/A"},{" "}
                  {order?.shippingAddress?.zip || "N/A"},{" "}
                  {order?.shippingAddress?.country || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Total Amount:</span> ₹{order?.totalAmount || 0}
                </p>
                <p>
                  <span className="font-medium">Payment Method:</span>{" "}
                  {order?.paymentMethod?.toUpperCase() || "N/A"}
                </p>
                {
                  order?.paymentStatus !== COD && order?.refundId &&
                  <p>
                    <span className="font-medium">RfundId:</span>{" "}
                    {order?.refundId || "N/A"}
                  </p>
                }
                {
                  order?.paymentStatus !== COD && order?.onlinePaymentId &&
                  <p>
                    <span className="font-medium">Payment Id:</span>{" "}
                    {order?.onlinePaymentId || "N/A"}
                  </p>
                }

                <p>
                  <span className="font-medium">Payment Method:</span>{" "}
                  {order?.paymentMethod?.toUpperCase() || "N/A"}
                </p>

                {
                  order?.paymentMethod !== COD &&
                  <p className="font-bold text-[var(--error)]">
                    <span >Cancled By:</span>{" "}
                    {order?.cancledByUser ? "This order is cancled by user check rezorpay dashboard to trac refund or payment" : "This order is cancled by admin check rezorpay dashboard to trac refund or payment"}
                  </p>
                }
                {
                  order?.paymentMethod === COD &&
                  <p className="font-bold text-[var(--error)]">
                    <span className="font-medium">Cancled By:</span>{" "}
                    {order?.cancledByUser ? "This order is cancled by user." : "This order is cancled by admin."}
                  </p>
                }

              </div>

              <div className="mt-4">
                <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">
                  Failed
                </span>
              </div>
            </div>
          ))}
        </div>
      )
      }
    </div >
  );
};

export default OrdersPage;
