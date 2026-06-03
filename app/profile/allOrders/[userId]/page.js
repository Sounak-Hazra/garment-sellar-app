"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiMapPin, FiShoppingBag, FiClock } from "react-icons/fi";

const stagger = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const cardHover = {
  hover: {
    scale: 1.02,
    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08)"
  }
};

const UserProfile = () => {
  const { userId } = useParams();
  const [userData, setUserData] = useState(null);
  const [orders, setOrders] = useState([]);
  const { setLoading, loading } = useCart();

  const getUserData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/user/getUserData?id=${userId}`);
      const data = await res.json();

      if (data.success) {
        setUserData(data.user);
        setOrders(data.orders || []);
      } else {
        console.error("Failed to fetch user data");
      }
    } catch (error) {
      console.error("Error fetching user data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      getUserData();
    }
  }, [userId]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-700';
      case 'shipped':
        return 'bg-blue-100 text-blue-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (!userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-main)]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text-main)]">Loading...</h1>
          <p className="mt-4 text-[var(--text-muted)]">Please wait while we fetch your data.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 font-sans text-[var(--text-main)] bg-[var(--bg-main)] min-h-screen">
      {loading ? (
        <div className="animate-pulse space-y-8 py-12">
          <div className="h-12 bg-[var(--bg-secondary)] rounded-full w-1/4 mb-8"></div>
          <div className="space-y-4">
            <div className="h-6 bg-[var(--bg-secondary)] rounded w-1/3"></div>
            <div className="h-4 bg-[var(--bg-secondary)] rounded w-1/2"></div>
          </div>
        </div>
      ) : (
        <main className="space-y-12 py-12 ">
          <motion.section initial="initial" animate="animate" variants={stagger} className="space-y-8">
            <motion.div variants={fadeInUp}>
              <div className="bg-[var(--bg-tertiary)] rounded-2xl p-8 shadow-[var(--shadow-medium)] border-[var(--border-light)]">
                <div className="flex items-center gap-6">
                  <div className="bg-[var(--bg-secondary)] p-4 rounded-2xl">
                    <FiUser className="w-8 h-8 text-[var(--text-muted)]" />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-main)]">
                      {userData?.name || "Guest User"}
                    </h1>
                    <p className="flex items-center gap-2 mt-2 text-sm md:text-base text-[var(--text-muted)]">
                      <FiMapPin className="flex-shrink-0" />
                      {userData?.address?.length ? `${userData.address[0].city}, ${userData.address[0].country}` : "No address available"}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {userData?.address?.length > 0 && (
              <motion.div variants={fadeInUp}>
                <div className="bg-[var(--bg-tertiary)] rounded-2xl p-6 shadow-[var(--shadow-medium)] border-[var(--border-light)]">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 flex items-center gap-3 text-[var(--text-main)]">
                    <FiMapPin className="text-[var(--text-muted)]" />
                    Saved Addresses
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {userData.address.map((addr) => (
                      <motion.div key={addr._id} variants={fadeInUp} className="p-4 bg-[var(--bg-secondary)] rounded-xl border-l-4 border-[var(--border-mid)]">
                        <div className="flex items-start gap-3">
                          <span className="bg-[var(--bg-tertiary)] text-[var(--text-muted)] p-2 rounded-lg">
                            <FiMapPin className="w-5 h-5" />
                          </span>
                          <div>
                            <h3 className="font-medium text-base md:text-lg text-[var(--text-main)]">{addr.alias}</h3>
                            <p className="text-sm md:text-base text-[var(--text-muted)] mt-1">
                              {addr.street}<br />{addr.city}, {addr.state} {addr.zip}<br />{addr.country}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    </div>
                    
                    <span>
                      <Link href={`/addNewUserAddress/${userId}`} className="text-sm md:text-base text-[var(--info)] hover:underline mt-4 block"> + Add more addresses </Link>
                    </span>
                </div>
              </motion.div>
            )}
          </motion.section>

          <motion.section initial="initial" animate="animate" variants={stagger} className="space-y-8">
            <motion.h2 variants={fadeInUp} className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--text-main)] flex items-center gap-3">
              <FiShoppingBag className="text-[var(--text-muted)]" />
              Order History
            </motion.h2>

            <AnimatePresence>
              {orders.length === 0 ? (
                <motion.div variants={fadeInUp} className="text-center py-12 bg-[var(--bg-tertiary)] rounded-2xl shadow-[var(--shadow-medium)] border-[var(--border-light)]">
                  <p className="text-sm md:text-base text-[var(--text-muted)]">No orders found</p>
                </motion.div>
              ) : (
                <motion.section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {orders.map(order => (
                    <motion.article
                      key={order._id}
                      variants={fadeInUp}
                      whileHover="hover"
                      className="group"
                    >
                      <Link href={`/profile/${userId}/${order._id}`}>
                        <motion.div
                          variants={cardHover}
                          className="bg-[var(--bg-tertiary)] rounded-2xl shadow-[var(--shadow-medium)] border-[var(--border-light)] transition-all duration-300 cursor-pointer p-4 sm:p-5 lg:p-6"
                        >
                          <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-[var(--bg-secondary)] text-[var(--text-muted)] px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                                  #{order._id.slice(-6)}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(order.orderStatus)}`}>
                                  {order.orderStatus}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${order.paymentStatus === 'completed'
                                    ? 'bg-[var(--success)/20] text-[var(--success)]'
                                    : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                                  }`}>
                                  {order.paymentStatus}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-[var(--text-muted)] flex items-center gap-1.5">
                                <FiClock className="flex-shrink-0" />
                                {new Date(order.date).toLocaleDateString('en-US', {
                                  year: 'numeric', month: 'short', day: 'numeric'
                                })}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-[var(--info)]">
                                ₹{order.totalAmount?.toLocaleString()}
                              </p>
                              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                                {order.products.length} items
                              </p>
                            </div>
                          </div>

                          <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
                            {order?.products.length > 0 && order.products?.map((prod, idx) => (
                              <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="flex-shrink-0 relative w-24 sm:w-28 lg:w-32 aspect-[3/5] rounded-xl overflow-hidden bg-[var(--bg-secondary)]"
                              >
                                {
                                  prod?.product?.images?.[0] ?
                                    <Image
                                      // loader={imageLoader}
                                      src={prod?.product?.images?.[0] || '/productSample/productSample1.png'}
                                      alt={"Product Image"}
                                      fill
                                      className="object-cover"
                                    /> :
                                    <Image
                                      loader={imageLoader}
                                      src={'/productSample/productSample1.png'}
                                      alt={"Product Image"}
                                      fill
                                      className="object-cover"
                                    />
                                }

                                <Image
                                  loader={imageLoader}
                                  src={prod?.product?.images?.[0] || '/productSample/productSample1.png'}
                                  alt={prod?.product?.title}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-dark)]/25 to-transparent" />
                                <div className="absolute bottom-0 inset-x-0 p-1.5 sm:p-2">
                                  <p className="text-[10px] sm:text-xs font-medium text-[var(--text-main)] truncate">
                                    {prod?.product?.title}
                                  </p>
                                  <p className="text-[10px] sm:text-xs text-[var(--text-main)]">
                                    ₹{prod?.product?.price?.toLocaleString()}
                                  </p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </Link>
                    </motion.article>
                  ))}
                </motion.section>
              )}
            </AnimatePresence>
          </motion.section>
        </main>
      )}
    </div>
  );
};

export default UserProfile;
