import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const changePasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    otp: z.string().length(6, "OTP must be 6 digits"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

export default function ChangePasswordForm() {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [isGeneratingOTP, setIsGeneratingOTP] = useState(false);
  const [otpExpiryTime, setOtpExpiryTime] = useState<number | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const otpIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
      otp: "",
    },
  });

  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setIsGeneratingOTP(true);

    setTimeout(() => {
      setOtpSent(true);
      setIsGeneratingOTP(false);
      setValue("otp", otp);

      const expiryTime = Date.now() + 2 * 60 * 1000;
      setOtpExpiryTime(expiryTime);

      toast(`Your OTP is ${otp} (valid for 2 minutes)`);
    }, 1000);
  };

  useEffect(() => {
    if (otpExpiryTime) {
      otpIntervalRef.current = setInterval(() => {
        const timeLeft = otpExpiryTime - Date.now();

        if (timeLeft <= 0) {
          clearInterval(otpIntervalRef.current!);
          setOtpExpiryTime(null);
          setOtpSent(false);
          setValue("otp", "");
          toast("Your OTP has expired. Please generate a new one.");
        }
      }, 1000);
    }

    return () => {
      if (otpIntervalRef.current) {
        clearInterval(otpIntervalRef.current);
      }
    };
  }, [otpExpiryTime, setValue]);

  const formatTimeLeft = () => {
    if (!otpExpiryTime) return "00:00";

    const timeLeft = otpExpiryTime - Date.now();
    if (timeLeft <= 0) return "00:00";

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const onSubmit = async (data: ChangePasswordFormData) => {
    // Check if OTP is expired
    if (otpExpiryTime && Date.now() > otpExpiryTime) {
      toast("Your OTP has expired. Please generate a new one.");
      return;
    }

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In real implementation, call your API here
      console.log("Password change data:", {
        ...data,
        otp: "******", // Don't log actual OTP in production
      });

      toast.success("Password changed successfully!");

      reset();
      setOtpSent(false);
      setOtpExpiryTime(null);
    } catch (error) {
      toast.error("Failed to change password. Please try again.");
    }
  };

  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  // Password strength indicator
  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, label: "", color: "" };

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const strength = [
      { label: "Very Weak", color: "bg-red-500" },
      { label: "Weak", color: "bg-orange-500" },
      { label: "Fair", color: "bg-yellow-500" },
      { label: "Good", color: "bg-blue-500" },
      { label: "Strong", color: "bg-green-500" },
    ][score] || { label: "Very Weak", color: "bg-red-500" };

    return { score, ...strength };
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Change Password</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold">Change Password</h2>
            <p className="text-sm text-gray-500">
              Update your password. An OTP will be sent to your registered
              email.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showPassword.new ? "text" : "password"}
                  {...register("newPassword")}
                  className={errors.newPassword ? "border-red-500" : ""}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7 px-2"
                  onClick={() =>
                    setShowPassword((prev) => ({ ...prev, new: !prev.new }))
                  }
                >
                  {showPassword.new ? "Hide" : "Show"}
                </Button>
              </div>

              {/* Password Strength Indicator */}
              {newPassword && (
                <div className="space-y-1">
                  <div className="flex h-2 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`${getPasswordStrength(newPassword).color} transition-all duration-300`}
                      style={{
                        width: `${(getPasswordStrength(newPassword).score / 5) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Strength: {getPasswordStrength(newPassword).label}
                  </p>
                </div>
              )}

              {errors.newPassword && (
                <p className="text-sm text-red-500">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showPassword.confirm ? "text" : "password"}
                  {...register("confirmPassword")}
                  className={errors.confirmPassword ? "border-red-500" : ""}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7 px-2"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      confirm: !prev.confirm,
                    }))
                  }
                >
                  {showPassword.confirm ? "Hide" : "Show"}
                </Button>
              </div>

              {newPassword && confirmPassword && (
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-3 h-3 rounded-full ${newPassword === confirmPassword ? "bg-green-500" : "bg-red-500"}`}
                  />
                  <span
                    className={`text-xs ${newPassword === confirmPassword ? "text-green-600" : "text-red-600"}`}
                  >
                    {newPassword === confirmPassword
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </span>
                </div>
              )}

              {errors.confirmPassword && (
                <p className="text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="otp">Verification OTP</Label>
                  {otpSent && otpExpiryTime && (
                    <span className="text-sm font-medium text-red-600">
                      Expires in: {formatTimeLeft()}
                    </span>
                  )}
                </div>

                <div className="flex space-x-2">
                  <Input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={6}
                    placeholder="Enter 6-digit OTP"
                    {...register("otp")}
                    className={errors.otp ? "border-red-500" : ""}
                    disabled={!otpSent}
                  />
                  <Button
                    type="button"
                    onClick={generateOTP}
                    disabled={
                      isGeneratingOTP ||
                      ((otpSent &&
                        otpExpiryTime &&
                        Date.now() < otpExpiryTime) as boolean)
                    }
                    variant={otpSent ? "outline" : "default"}
                  >
                    {isGeneratingOTP ? (
                      <>
                        <span className="animate-spin mr-2">⟳</span>
                        Sending...
                      </>
                    ) : otpSent ? (
                      "Resend OTP"
                    ) : (
                      "Get OTP"
                    )}
                  </Button>
                </div>

                {errors.otp && (
                  <p className="text-sm text-red-500">{errors.otp.message}</p>
                )}

                <p className="text-xs text-gray-500">
                  A 6-digit OTP will be sent to your registered email. Valid for
                  2 minutes.
                </p>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex space-x-2 pt-2">
              <DialogClose asChild>
                <Button type="button" variant="outline" className="flex-1">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                disabled={
                  isSubmitting ||
                  !otpSent ||
                  ((otpExpiryTime && Date.now() > otpExpiryTime) as boolean)
                }
                className="flex-1"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin mr-2">⟳</span>
                    Changing...
                  </>
                ) : (
                  "Change Password"
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
