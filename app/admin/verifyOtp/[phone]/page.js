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
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

export default function VerifyOtpPage() {
  const { phone } = useParams();
  const [otp, setOtp] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [timer, setTimer] = useState(20);

  const { setLoading } = useCart()

  const router = useRouter();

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
    if (otp.length !== 4) {
      toast.error("Please enter the full 4-digit OTP");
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

      router.push("/admin/main");

    } catch (error) {
      toast.error("Something went wrong");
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-semibold text-gray-800">Verify OTP</h1>
          <p className="text-sm text-gray-500">OTP sent to <span className="font-medium">{phone}</span></p>
        </div>

        <div className="flex justify-center">
          <InputOTP
            maxLength={4}
            value={otp}
            onChange={(value) => setOtp(value)}
            className="gap-3"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          onClick={handleVerify}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm py-2"
        >
          Verify OTP
        </Button>
        <Button
          variant="outline"
          disabled={!canResend}
          onClick={handleResendOtp}
          className="w-full text-gray-700 border-gray-300 disabled:opacity-50"
        >
          {canResend ? "Resend OTP" : `Resend in ${timer}s`}
        </Button>
      </div>
    </div>
  );
}
