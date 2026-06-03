"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import FullScreenLoader from "@/components/Loader";

export default function VerifyOtpPage() {
  const { phone } = useParams();
  const searchParams = useSearchParams();
  const [otp, setOtp] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [timer, setTimer] = useState(20); // 2 minutes countdown

  const router = useRouter();
  const { setLoading } = useCart();
  const redirect = searchParams.get("redirect") || "/buy";


  const intervalRef = useRef(null);

  function addTimerToResend() {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    addTimerToResend();
    return () => clearInterval(intervalRef.current);
  }, []);

  const showDemoOtp = async () => {
    try {
      const res = await fetch("/api/demoOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (data.success && data.otp) {
        toast.success(`${data.message} OTP: ${data.otp}`, {
          duration: 8000,
        });
      }
    } catch (error) {
      console.error("Failed to fetch demo OTP:", error);
    }
  };

  useEffect(() => {
    if (phone) {
      showDemoOtp();
    }
  }, [phone]);

  const handleVerify = async () => {
    setLoading(true);
    if (otp.length !== 4) {
      toast.error("Please enter the full 4-digit OTP");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/verifyOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.error || "Verification failed");
        return;
      }

      toast.success("OTP Verified Successfully");
      router.replace(redirect)
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true)
    try {
      const data = await fetch("/api/resendOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone })
      })

      const res = await data.json()

      if (res.success) {
        toast.success(res.message || "Otp resend successfully.")
        setCanResend(false)
        setTimer(20)
        addTimerToResend()
        await showDemoOtp()
      } else {
        throw new Error(res.message || "Otp resending failed")
      }
    } catch (error) {
      toast.error(error.message || "Otp resending failed.")
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] px-4 py-12">
  <FullScreenLoader />

  <div className="w-full max-w-sm bg-[var(--bg-secondary)] rounded-2xl shadow-[0_0_10px_rgba(255,255,255,0.1)] p-8 space-y-6">
    <div className="text-center space-y-2">
      <h1 className="text-xl font-semibold text-white">Verify OTP</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        OTP sent to <span className="font-medium text-white">{phone}</span>
      </p>
    </div>

    <div className="flex justify-center mt-4 mb-6">
      <InputOTP
        maxLength={4}
        value={otp}
        onChange={(value) => setOtp(value)}
        className="gap-3"
      >
        <InputOTPGroup>
          {[0, 1, 2, 3].map((i) => (
            <InputOTPSlot
              key={i}
              index={i}
              className="border border-[var(--border)] bg-transparent rounded-md w-12 h-12 text-center text-lg text-white focus:border-white focus:ring-2 focus:ring-white/30"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>

    <Button
      onClick={handleVerify}
      className="w-full bg-white hover:bg-gray-200 text-black font-semibold rounded-lg text-sm py-2 transition"
    >
      Verify OTP
    </Button>

    <Button
      variant="outline"
      disabled={!canResend}
      onClick={handleResendOtp}
      className="w-full border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:text-black hover:border-white transition disabled:opacity-50"
    >
      {canResend ? "Resend OTP" : `Resend in ${timer}s`}
    </Button>
  </div>
</div>

  );
}
