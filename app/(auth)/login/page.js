"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// Dynamically import FullScreenLoader to avoid SSR issues
const FullScreenLoader = dynamic(() => import("@/components/Loader"), {
  ssr: false,
});

export default function Login() {
  const [phone, setPhone] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setLoading } = useCart();
  const redirect = searchParams.get("redirect") || "/buy";

  const handleSendOtp = async () => {
    setLoading(true);
    if (!phone) {
      toast.error("Please enter your phone number.");
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to send OTP");
      }
      toast.success("OTP sent successfully!");
      router.replace(`/verifyOtp/${phone}?redirect=${encodeURIComponent(redirect)}`);
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");
      console.error("Error sending OTP:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] px-4">
      <FullScreenLoader />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full max-w-sm bg-[var(--bg-main)] rounded-2xl shadow-[var(--shadow-medium)] p-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <h1 className="text-xl font-semibold !text-[var(--text-main)]">Login</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Welcome back! Please login to your account.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 text-sm text-[var(--input-text)] bg-[var(--input-bg)] border-[var(--input-border)] placeholder-[var(--input-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--input-focus-border)]"
          />
        </div>

        <Button
          onClick={handleSendOtp}
          className="w-full bg-[var(--btn-bg)] hover:bg-[var(--btn-hover-bg)] text-[var(--btn-text)] rounded-lg text-sm py-2"
        >
          Send OTP
        </Button>

        <p className="text-center text-sm text-[var(--text-muted)]">
          Don't have an account?{" "}
          <Link
            href={`/signup?redirect=${encodeURIComponent(redirect)}`}
            className="text-[var(--link-color)] font-medium hover:underline hover:text-[var(--link-hover)]"
          >
            Register
          </Link>
        </p>
      </motion.div>
    </div>

  );
}
