import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function OTP() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Enter verification code</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          We sent a 6-digit code to your email or phone
        </p>
      </div>

      <div className="flex justify-center">
        <InputOTP maxLength={6} value={value} onChange={setValue}>
          <InputOTPGroup>
            {Array.from({ length: 6 }).map((_, i) => (
              <InputOTPSlot
                key={i}
                index={i}
                className="h-12 w-12 rounded-xl border text-lg"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>

      <Button
        className="w-full rounded-xl bg-accent hover:bg-accent/90"
        disabled={value.length < 6}
        onClick={() => {
          toast.success("Code verified");
          navigate("/auth/reset-password");
        }}
      >
        Verify code
      </Button>

      <Button
        variant="outline"
        className="w-full rounded-xl"
        onClick={() => toast.info("A new code has been sent")}
      >
        Resend code
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link to="/auth/login" className="text-accent hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
