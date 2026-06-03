"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { COD, loadingOrder, RAZORPAY, REZOR_PAY_KEY_ID } from "@/constant";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { toast } from "sonner";
import NavBar2 from "@/components/navBars/NavBar2"; ;
import FullScreenLoader from "@/components/Loader";
import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";
import Script from "next/script";

export default function PaymentPage() {
    const [orderData, setOrderData] = useState(loadingOrder);
    const { orderId } = useParams();
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const { setLoading } = useCart();

    const router = useRouter();

    const getOrderDetails = async () => {
        setLoading(true);
        try {
            const response = await fetch(`/api/getOrderDetails?orderId=${orderId}`);
            const data = await response.json();
            if (response.ok) {
                setOrderData(data.order);
            } else {
                console.error("Error fetching order details:", data.message);
            }
        } catch (error) {
            console.error("Error fetching order details:", error);
        } finally {
            setLoading(false);
        }
    };


    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true); // Already loaded
                return;
            }

            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };


    // const handlerFunction = async (response, userId, orderId) => {
    //     console.log("Payment response:", response);
    //     const res = await fetch("/api/verifyPayment", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({ ...response, userId, orderId }),
    //     });
    //     const result = await res.json();
    //     console.log("Payment verification result:", result);
    //     if (result.success) {
    //         toast.success("Payment successful. Order placed.");
    //         router.push(`/profile/${userId}/${orderId}`);
    //     } else {
    //         toast.error("Payment verification failed. Please contact support.");
    //     }
    // }



    const handlePlaceOrder = async () => {
        // payment();
        if (paymentMethod === COD) {
            setLoading(true);
            try {
                const user = await fetch("/api/getUserData");

                if (!user.ok) {
                    toast.error("Please login to place the order.");
                    return;
                }
                const userData = await user.json();
                if (!userData.success) {
                    toast.error("Please login to place the order.");
                    return;
                }
                const response = await fetch(`/api/placeOrder`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        orderId,
                        paymentMethod,
                        userId: userData.user.id,
                        phone: userData.user.number,
                    }),
                });
                const data = await response.json();
                if (data.success) {
                    toast.success(data.message || "Order placed successfully.");
                    getOrderDetails()
                    // router.push(`/profile/${userData?.user?.id}/${orderId}`, undefined, { shallow: true });
                    router.replace(`/profile/${userData?.user?.id}/${orderId}`);
                } else {
                    toast.error(data.message || "Error placing order. Please try again.");
                }
            } catch (error) {
                toast.error("Error placing order. Please try again.");
                console.error("Error placing order:", error);
            } finally {
                setLoading(false);
            }
        } else if (paymentMethod === RAZORPAY) {
            try {
                setLoading(true);
                const user = await fetch("/api/getUserData");

                if (!user.ok) {
                    toast.error("Please login to place the order.");
                    return;
                }
                const userData = await user.json();
                if (!userData.success) {
                    toast.error("Please login to place the order.");
                    return;
                }
                const response = await fetch(`/api/placeOrder`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        orderId,
                        paymentMethod,
                        userId: userData.user.id,
                        phone: userData.user.number,
                    }),
                });
                const data = await response.json();
                if (data.success) {
                    setLoading(false);
                    const { order } = data;
                    const options = {
                        key: REZOR_PAY_KEY_ID,
                        key_id: REZOR_PAY_KEY_ID,
                        amount: order.amount,
                        currency: order.currency,
                        name: 'Soul stich',
                        description: 'Test Transaction',
                        order_id: order.id,
                        prefill: {
                            contact: userData?.user.number,
                        },
                        theme: {
                            color: '#F37254'
                        },
                        handler: async (response) => {
                            setLoading(true);
                            try {
                                const res = await fetch("/api/verifyPayment", {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify({ ...response, userId: userData?.user?.id, orderId }),
                                });
                                const result = await res.json();
                                if (result.success) {
                                    toast.success("Payment successful. Order placed.");
                                    router.replace(`/profile/${userData?.user?.id}/${orderId}`);
                                    // router.push(`/profile/${userData?.user?.id}/${orderId}`, undefined, { shallow: true });
                                } else {
                                    toast.error("Payment verification failed. Please contact support.");
                                }
                            } catch (error) {
                                console.error("Error verifying payment:", error);
                                toast.error("Payment verification failed. Please contact support.");
                            } finally {
                                setLoading(false);
                            }
                        },
                        modal: {
                            ondismiss: function () {
                                console.log("❌ Payment popup closed by user");
                                toast.error("Payment popup closed");
                            }
                        },
                    };

                    try {
                        const rzp = new Razorpay(options);

                        rzp.on('payment.failed', function (response) {
                            console.error("Payment failed:", response.error);
                            toast.error("Payment failed. Reason: " + response.error.description);
                            toast.error("Payment failed. Please try again.");
                        });

                        rzp.open();
                    } catch (error) {
                        console.error("Error in payment:", error);
                        toast.error("Payment failed. Please try again.");
                    }

                } else {
                    toast.error(data.message || "Error placing order. Please try again.");
                }
            } catch (error) {
                toast.error(error.message || "Error placing order. Please try again.");
                console.error("Error placing order:", error);
            } finally {
                setLoading(false);
            }
        }
    }


    const payment = async function payNow() {
        const amount = 1;

        const response = await fetch('/api/testDelete/payTest', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ amount, currency: 'INR', receipt: 'receipt#1', notes: {} })
        });

        const order = await response.json();
        const options = {
            key: "rzp_test_tjWCGMN7tsToVx",
            key_id: "rzp_test_tjWCGMN7tsToVx",
            amount: order.amount,
            currency: order.currency,
            name: 'Acme Corp',
            description: 'Test Transaction',
            order_id: order.order.id,
            prefill: {
                name: 'Sounak Hazra',
                email: 'hazrasounak87@gmail.com',
                contact: '9874675791'
            },
            theme: {
                color: '#F37254'
            },
            handler: async function (response) {
                // const data = {
                //     razorpayPaymentId: response.razorpay_payment_id,
                //     razorpayOrderId: response.razorpay_order_id,
                //     razorpaySignature: response.razorpay_signature,
                // };
                const res = await fetch("/api/verifyPayment", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(response),
                });
                const result = await res.json();
            },
            modal: {
                ondismiss: function () {
                    console.log("❌ Payment popup closed by user");
                    alert("Payment popup closed");
                }
            },
        };




    }

    useEffect(() => {
        loadRazorpayScript()
        getOrderDetails();
    }, [orderId]);

    return (
        <>
            <NavBar2 />
            <FullScreenLoader />
            <div className="min-h-screen px-4 py-10 flex flex-col items-center" style={{ background: 'var(--bg-main)' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-3xl rounded-3xl shadow-2xl p-8 md:p-10 space-y-10"
                    style={{ background: 'var(--bg-secondary)' }}
                >
                    <motion.h2
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-3xl font-extrabold text-center tracking-tight"
                        style={{ color: 'var(--text-main)' }}
                    >
                        Order Summary
                    </motion.h2>

                    {/* Shipping Address */}
                    <div className="space-y-2 text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                        <h3 className="text-lg font-semibold mb-2 border-b pb-2" style={{ borderColor: 'var(--border-light)' }}>Shipping Details</h3>
                        <p><strong>Name:</strong> {orderData.shippingAddress.name}</p>
                        <p><strong>Phone:</strong> {orderData.shippingAddress.phone}</p>
                        <p><strong>Address:</strong> {orderData.shippingAddress.street}, {orderData.shippingAddress.city}, {orderData.shippingAddress.state} - {orderData.shippingAddress.zip}, {orderData.shippingAddress.country}</p>
                    </div>

                    {/* Product List */}
                    <div className="space-y-8">
                        <h3 className="text-lg font-semibold border-b pb-2" style={{ color: 'var(--text-main)', borderColor: 'var(--border-light)' }}>Your Items</h3>
                        {orderData.products.length > 0 && orderData.products.map((product, index) => (
                            <motion.div
                                key={product._id?._id || index}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 * index }}
                                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border rounded-2xl p-4 hover:shadow-lg transition"
                                style={{
                                    borderColor: 'var(--border-mid)',
                                    background: 'var(--bg-tertiary)'
                                }}
                            >
                                {/* Product image */}
                                <Image
                                    width={96}
                                    height={96}
                                    quality={40}
                                    loader={imageLoader}
                                    src={product?._id?.images[0]}
                                    priority
                                    alt={product._id.title}
                                    className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-xl border mx-auto sm:mx-0"
                                    style={{ borderColor: 'var(--border-light)' }}
                                />

                                {/* Details */}
                                <div className="flex-1 space-y-1 text-center sm:text-left">
                                    <h4 className="font-semibold text-base sm:text-lg line-clamp-2" style={{ color: 'var(--text-main)' }}>
                                        {product._id.title}
                                    </h4>

                                    <p className="hidden xs:block text-xs sm:text-sm line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                                        {product._id.description}
                                    </p>

                                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                                      {product?.size && <><strong>Size:</strong> {product.size} &nbsp;|&nbsp;</>} {product?.color && <>&nbsp; <strong>Color:</strong> {product?.color?.trim()}</>}
                                    </p>

                                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        <strong>Qty:</strong> {product.quantity}
                                    </p>

                                    {/* Price Info */}
                                    <div className="flex justify-center sm:justify-start items-center gap-1 sm:gap-2 flex-wrap mt-0.5 sm:mt-1">
                                        <span className="text-[10px] sm:text-xs font-medium line-through" style={{ color: 'var(--text-muted)' }}>
                                            ₹{product._id.mrp}
                                        </span>

                                        <span className="text-[10px] sm:text-xs font-semibold px-1.5 py-0.5 rounded-full"
                                            style={{ color: 'var(--success)', background: 'var(--bg-overlay)' }}>
                                            {product._id.off}% OFF
                                        </span>

                                        <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--info)' }}>
                                            ₹{product._id.price}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Total Amount */}
                    <div className="flex justify-between items-center text-xl font-bold border-t pt-6"
                        style={{ borderColor: 'var(--border-light)', color: 'var(--text-main)' }}>
                        <span>Total Amount</span>
                        <span>₹{orderData.totalAmount}</span>
                    </div>

                    <div className="space-y-4">
                        <label className="text-base font-semibold" style={{ color: 'var(--text-main)' }}>Select Payment Method</label>

                        <div className="flex flex-col gap-3 my-3">
                            {/* Razorpay Option */}
                            <button
                                type="button"
                                onClick={() => setPaymentMethod(RAZORPAY)}
                                className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl transition w-full
              ${paymentMethod === RAZORPAY ? 'shadow-md' : ''}`}
                                style={{
                                    border: `2px solid ${paymentMethod === RAZORPAY ? 'var(--border-inverse)' : 'var(--border-light)'}`,
                                    background: paymentMethod === RAZORPAY ? 'var(--bg-tertiary)' : 'var(--bg-secondary)'
                                }}
                            >
                                <img src="/icons/razoepay.svg" alt="Razorpay" className="w-[80px] h-[80px]" />
                                <div className="flex flex-col text-left w-full">
                                    <p className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>Online payment options</p>
                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                        Pay via <span className="font-semibold">UPI</span>, <span className="font-semibold">Cards</span>, <span className="font-semibold">Wallets</span>, and more
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        {['upi', 'visa', 'mastercard', 'googlepay', 'phonepe'].map((icon) => (
                                            <img key={icon} src={`/icons/${icon}.svg`} alt={icon} className="h-5" />
                                        ))}
                                    </div>
                                </div>
                            </button>

                            {/* Cash on Delivery Option */}
                            <button
                                type="button"
                                onClick={() => setPaymentMethod(COD)}
                                className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl transition w-full
              ${paymentMethod === COD ? 'shadow-md' : ''}`}
                                style={{
                                    border: `2px solid ${paymentMethod === COD ? 'var(--border-inverse)' : 'var(--border-light)'}`,
                                    background: paymentMethod === COD ? 'var(--bg-tertiary)' : 'var(--bg-secondary)'
                                }}
                            >
                                <img src="/icons/cashondelivery.png" width={80} height={20} alt="" />
                                <div className="flex flex-col text-left w-full">
                                    <p className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>Cash on Delivery</p>
                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Pay with cash when your order is delivered</p>
                                    <p className="mt-2 text-[10px] italic" style={{ color: 'var(--text-soft)' }}>Note: Please prepare exact change if possible</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Place Order Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex justify-center"
                    >
                        <Button
                            disabled={orderData.confimedByUser}
                            onClick={handlePlaceOrder}
                            className="w-44 font-bold py-3 rounded-full transition-all duration-300"
                            style={{
                                background: orderData.confimedByUser ? 'var(--btn-disabled-bg)' : 'var(--btn-bg)',
                                color: orderData.confimedByUser ? 'var(--btn-disabled-text)' : 'var(--btn-text)',
                                border: `1px solid var(--btn-border)`
                            }}
                        >
                            {orderData.confimedByUser ? "Order Confirmed" : "Place Order"}
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="beforeInteractive" />
        </>
    );
}
