"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const UserProfile = ({ user, orders }) => {

    const { id } = useParams()

    const [userData, setUserData] = useState({});

    const getUserData = async () => {
        const res = await fetch("/api/user/getUserData", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await res.json();
        if (data.success) {
            setUserData(data.user);
        } else {
            console.error("Failed to fetch user data");
        }
    }

    useEffect(() => {
        getUserData();
    }, []);

  return (
    // <div className="max-w-7xl mx-auto p-6">
    //   {/* User Info */}
    //   <div className="bg-white shadow-md rounded-2xl p-6 mb-10 text-center">
    //     <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
    //     <p className="text-gray-600">Phone: {user.phone}</p>
    //     {/* Add email if you have */}
    //     {/* <p className="text-gray-600">Email: {user.email}</p> */}
    //   </div>

    //   {/* Order History */}
    //   <h2 className="text-2xl font-semibold mb-6">Order History</h2>
    //   <div className="grid gap-6 md:grid-cols-2">
    //     {orders.map((order) => (
    //       <div key={order._id} className="border rounded-2xl shadow-md p-6">
    //         <div className="flex items-center gap-4">
    //           <img
    //             src={order.products[0]._id.images[0]}
    //             alt={order.products[0]._id.title}
    //             className="w-24 h-24 object-cover rounded-xl"
    //           />
    //           <div>
    //             <h2 className="text-lg font-semibold">{order.products[0]._id.title}</h2>
    //             <p className="text-gray-600 text-sm">
    //               Quantity: {order.products[0].quantity} | Size: {order.products[0].size} | Color: {order.products[0].color.trim()}
    //             </p>
    //           </div>
    //         </div>

    //         <div className="mt-4 space-y-1 text-sm text-gray-700">
    //           <p><span className="font-medium">Total Amount:</span> ₹{order.totalAmount}</p>
    //           <p><span className="font-medium">Payment Method:</span> {order.paymentMethod.toUpperCase()}</p>
    //           <p><span className="font-medium">Payment Status:</span> {order.paymentStatus}</p>
    //           <p><span className="font-medium">Order Status:</span> {order.orderStatus}</p>
    //         </div>

    //         {/* Status Badges */}
    //         <div className="mt-4">
    //           {order.orderStatus === "delivered" ? (
    //             <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
    //               Delivered
    //             </span>
    //           ) : (
    //             <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
    //               {order.orderStatus}
    //             </span>
    //           )}
    //         </div>
    //       </div>
    //     ))}
    //   </div>
      // </div>
      
      <></>
  );
};

export default UserProfile;
