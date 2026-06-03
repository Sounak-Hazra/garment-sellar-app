"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const FullScreenLoader = dynamic(() => import("@/components/Loader"), {
  ssr: false,
});

export default function Login() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleSendOtp = async () => {
    if (!phone) {
      toast.error("Please enter your phone number.");
      return;
      }
      
      try {
        const res = await fetch("/api/admin/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        });
          
          const data = await res.json();
          
          if (!data.success) {
            toast.error(data.error || "Failed to send OTP.");
            return;
          }

          router.push(`/admin/verifyOtp/${phone}`);

      } catch (error) {
        toast.error("Something went wrong. Please try again.");
        console.error("Error sending OTP:", error);
      }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <FullScreenLoader />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay:  0.1 }}
        className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-semibold text-gray-800">Login</h1>
          <p className="text-sm text-gray-500">
            Welcome back Admin! Please login to your account.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>

        <Button
          onClick={handleSendOtp}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm py-2"
        >
          Send OTP
        </Button>

        {/* Optional: Link to register */}
        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link href="/signup" className="text-gray-800 font-medium hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
