"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProgressBar from "@/components/progress/ProgressBar";
import { useParams } from "next/navigation";
import Footer from "@/components/Footer";
import NavBar2 from "@/components/navBars/NavBar2"; ;
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import { toast } from "sonner";
import { DISPATCHED_ORDER } from "@/constant";
import { Copy, Check } from "lucide-react"; // Add these imports

const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};


const OrderStatus = () => {
    const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const { setLoading } = useCart();
    const [copiedOrderId, setCopiedOrderId] = useState(null);

    const fetchOrder = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/getOrderDetails?orderId=${orderId}`, {
                method: "GET",
                cache: "no-store"
            });
            if (!res.ok) throw new Error("Failed to fetch order details");
            const data = await res.json();
            setOrder(data.order);
        } catch (error) {
            setOrder(null);
            console.log("Error fetching order details:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [orderId]);

    const callRefund = async (orderId) => {
        setLoading(true);
        try {
            const res = await fetch('/api/cancelOrderByUser', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ orderId })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to process refund");
            toast.success("Refund request sent successfully!");
            window.location.reload();
        } catch (error) {
            console.error("Error processing refund:", error);
            toast.error("Failed to process refund: " + (error.message || "Unknown error"));
        } finally {
            setLoading(false);
        }
    };
    const callReturn = async (orderId) => {
        setLoading(true);
        try {
            const res = await fetch('/api/returnOrder', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ orderId })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to process refund");
            toast.success("Return request sent successfully!");
            window.location.reload();
        } catch (error) {
            console.error("Error processing refund:", error);
            toast.error("Failed to process refund: " + (error.message || "Unknown error"));
        } finally {
            setLoading(false);
        }
    };

    if (!order) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="loader">Order not found</div>
            </div>
        );
    }

    return (
        <>
            {!order ? (
                <div className="flex flex-col gap-6 p-6 animate-pulse min-h-[50vh]">
                    <div className="h-8 w-1/2 bg-gray-300 rounded" />
                    <div className="h-32 bg-gray-200 rounded-xl" />
                    <div className="h-32 bg-gray-200 rounded-xl" />
                    <div className="h-32 bg-gray-200 rounded-xl" />
                </div>
            ) : (
                <motion.div
                    className="p-4 sm:p-6 font-sans min-h-screen"
                    style={{ background: 'var(--bg-main)' }}
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <div className="text-center mb-8" style={{ color: 'var(--text-main)' }}>
                        <motion.h1
                            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1"
                            style={{ color: 'var(--text-main)' }}
                        >
                            Order Details
                        </motion.h1>
                        <motion.h3
                            className="text-base sm:text-lg md:text-xl"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Order ID: #{order?._id?.slice(-6).toUpperCase()}
                        </motion.h3>
                    </div>

                    <div className="flex justify-center gap-5 flex-wrap">
                        {/* Left Box */}
                        <motion.div
                            className="w-full lg:w-[800px] space-y-4"
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                        >
                            {order?.isRefundable || order?.canclable && (
                                <div className="bg-blue-50 text-blue-700 border border-blue-200 p-3 rounded-md mb-4">
                                    <p className="text-sm">
                                        <span className="font-semibold">Good to know:</span> This order can be {order?.isRefundable ? "refunded" : "cancled"} within 24 hours.
                                        Want to cancel?
                                        <button
                                            onClick={() => callRefund(order?._id)}
                                            className="ml-1 px-2 py-1 rounded-md bg-red-200 text-red-700 hover:bg-red-300"
                                        >
                                            {order?.isRefundable ? "Request Refund" : "Cancel Order"}
                                        </button>
                                    </p>
                                </div>
                            )}
                            {order?.isReturnable && (
                                <div className="bg-blue-50 text-blue-700 border border-blue-200 p-3 rounded-md mb-4">
                                    <p className="text-sm">
                                        <span className="font-semibold">Good to know:</span> This order can be return within 15 days.
                                        Want to return?
                                        <button
                                            onClick={() => callReturn(order?._id)}
                                            className="ml-1 px-2 py-1 rounded-md bg-red-200 text-red-700 hover:bg-red-300"
                                        >
                                            {order?.isRefundable ? "Request Refund" : "Cancel Order"}
                                        </button>
                                    </p>
                                </div>
                            )}
                            {order?.products && order?.products?.map((product, index) => {
                                const productInfo = product?._id;
                                return (
                                    <Link key={`${productInfo?._id} + ${index}`} href={`/productPage/${order?.products?.[0]?._id?._id}`} >
                                        <motion.div
                                            className="flex justify-between items-center hover:shadow-xl shadow-md p-4 sm:p-5 rounded-2xl transition-transform duration-300 hover:scale-[1.02]"
                                            style={{
                                                background: 'var(--bg-secondary)',
                                                color: 'var(--text-main)',
                                                border: '1px solid var(--border-light)'
                                            }}
                                            whileHover={{ scale: 1.02 }}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <div className="max-w-[70%]">
                                                <h1 className="text-lg sm:text-xl font-bold">{productInfo?.title || "N/A"}</h1>
                                                <p
                                                    className="text-sm"
                                                    style={{ color: 'var(--text-muted)' }}
                                                >
                                                    {product?._id?.description?.slice(0, 50)}{product?._id?.description?.length > 50 ? "..." : "" || "NO DESCRIPTION"}
                                                </p>
                                                <p
                                                    className="text-sm sm:text-base mt-1"
                                                    style={{ color: 'var(--text-secondary)' }}
                                                >
                                                    Size: {product?.size} | Color: {product?.color}
                                                </p>
                                                <h2
                                                    className="text-sm sm:text-base font-medium mt-1"
                                                    style={{ color: 'var(--text-main)' }}
                                                >
                                                    ₹{productInfo?.price || "0"} x {product?.quantity}
                                                </h2>
                                            </div>
                                            {productInfo?.images?.[0] && (
                                                <img
                                                    src={productInfo.images[0]}
                                                    alt="Product"
                                                    className="h-[100px] sm:h-[120px] w-auto rounded-lg"
                                                    style={{ border: '1px solid var(--border-mid)' }}
                                                />
                                            )}
                                        </motion.div>
                                    </Link>
                                );
                            })}

                            <ProgressBar orderStatus={order?.orderStatus} />
                        </motion.div>

                        {/* Right Box */}
                        <motion.div
                            className="w-full lg:w-[400px] space-y-3"
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                        >
                            {/* Shipping Address */}
                            <div
                                className="rounded-2xl p-4 text-center shadow-md"
                                style={{
                                    background: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-light)'
                                }}
                            >
                                <h1
                                    className="text-sm sm:text-base md:text-lg rounded-lg p-2 mb-4 font-semibold tracking-wide"
                                    style={{
                                        background: 'var(--bg-tertiary)',
                                        color: 'var(--text-main)'
                                    }}
                                >
                                    Shipping Address
                                </h1>
                                <p className="text-base sm:text-lg font-medium" style={{ color: 'var(--text-main)' }}>
                                    {order?.shippingAddress?.name}
                                </p>
                                <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {order?.shippingAddress?.street}
                                </p>
                                <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {order?.shippingAddress?.city}, {order?.shippingAddress?.state} {order?.shippingAddress?.zip}
                                </p>
                                <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {order?.shippingAddress?.country}
                                </p>
                                <p className="text-sm sm:text-base mt-1">
                                    <span
                                        className="font-semibold"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        Phone:
                                    </span>{" "}
                                    <span style={{ color: 'var(--text-secondary)' }}>
                                        {order?.shippingAddress?.phone}
                                    </span>
                                </p>
                            </div>

                            {/* Price Details */}
                            <div
                                className="p-4 rounded-2xl shadow-md"
                                style={{
                                    background: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-light)'
                                }}
                            >
                                <h1
                                    className="text-base sm:text-lg md:text-xl text-center rounded-lg p-2 mb-4 font-semibold tracking-wide"
                                    style={{
                                        background: 'var(--bg-tertiary)',
                                        color: 'var(--text-main)'
                                    }}
                                >
                                    Price Details
                                </h1>
                                <ul className="text-sm sm:text-base flex flex-col space-y-2">
                                    {/* List items */}
                                    <li style={{ color: 'var(--text-main)' }}>
                                        <span className="font-semibold">Total Products:</span> {order?.products?.length}
                                    </li>
                                    <li style={{ color: 'var(--text-main)' }}>
                                        <span className="font-semibold">Total Amount:</span> ₹{order?.totalAmount}
                                    </li>
                                    <li style={{ color: 'var(--text-main)' }}>
                                        <span className="font-semibold">Payment Method:</span> {order?.paymentMethod?.toUpperCase()}
                                    </li>
                                    <li style={{ color: 'var(--text-main)' }}>
                                        <span className="font-semibold">Payment Status:</span>{" "}
                                        <span
                                            className="font-bold"
                                            style={{
                                                color: order?.paymentStatus?.toLowerCase() === "paid"
                                                    ? 'var(--success)'
                                                    : 'var(--error)'
                                            }}
                                        >
                                            {order?.paymentStatus?.toUpperCase()}
                                        </span>
                                    </li>
                                    {
                                        order?.deliveryPartner && order.orderStatus === DISPATCHED_ORDER && (
                                            <li style={{ color: 'var(--text-main)', position: 'relative' }}>
                                                <span className="font-semibold">Delivery Partner:</span> {order?.deliveryPartner}
                                                <button
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(order.deliveryPartner);
                                                        // Add visual feedback
                                                        setCopiedOrderId(order._id);
                                                        setTimeout(() => setCopiedOrderId(null), 2000);
                                                    }}
                                                    style={{
                                                        marginLeft: '8px',
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        padding: '4px'
                                                    }}
                                                >
                                                    {copiedOrderId === order._id ? (
                                                        <Check className="w-4 h-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="w-4 h-4 text-gray-500 hover:text-blue-500" />
                                                    )}
                                                </button>
                                            </li>
                                        )
                                    }
                                </ul>
                            </div>
                        </motion.div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
                            style={{
                                background: 'var(--success)',
                                color: 'var(--text-main)',
                                border: '1px solid var(--border-inverse)'
                            }}
                        >
                            <Link href={`/productPage/${order?.products?.[0]?._id?._id}`}>Reorder</Link>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2 rounded-xl font-semibold shadow-md transition-all text-sm sm:text-base"
                            style={{
                                background: 'var(--bg-tertiary)',
                                color: 'var(--text-main)',
                                border: '1px solid var(--border-light)'
                            }}
                        >
                            <Link href={`/profile/allOrders/${order.userId}`}>
                                Back to My Orders
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </>
    );
};

export default OrderStatus;
