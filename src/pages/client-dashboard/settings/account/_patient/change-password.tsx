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
import { useTranslation } from "react-i18next";
import { SettingsService } from "../../../../../services/_authenticated/settings";
import { useAuthStore } from "../../../../../stores/auth-store";

const changePasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "passwordMinLength")
      .regex(/[A-Z]/, "passwordUppercase")
      .regex(/[a-z]/, "passwordLowercase")
      .regex(/[0-9]/, "passwordNumber")
      .regex(/[^A-Za-z0-9]/, "passwordSpecialChar"),
    confirmPassword: z.string().min(1, "confirmPasswordRequired"),
    otp: z.string().length(6, "otpLength"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "passwordsDontMatch",
    path: ["confirmPassword"],
  });

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

const { useChangePassword } = new SettingsService();

export default function ChangePasswordForm() {
  const { t } = useTranslation();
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
    mutateAsync: changePasswordAsync,
    isPending: isChangePasswordPending,
  } = useChangePassword();

  const {
    auth: { user },
  } = useAuthStore();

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

  // Custom error message translator
  const getErrorMessage = (errorCode: string) => {
    if (errorCode === "passwordMinLength") {
      return t("auth.changePassword.validation.passwordMinLength", { min: 8 });
    }
    if (errorCode === "passwordUppercase") {
      return t("auth.changePassword.validation.passwordUppercase");
    }
    if (errorCode === "passwordLowercase") {
      return t("auth.changePassword.validation.passwordLowercase");
    }
    if (errorCode === "passwordNumber") {
      return t("auth.changePassword.validation.passwordNumber");
    }
    if (errorCode === "passwordSpecialChar") {
      return t("auth.changePassword.validation.passwordSpecialChar");
    }
    if (errorCode === "confirmPasswordRequired") {
      return t("auth.changePassword.validation.confirmPasswordRequired");
    }
    if (errorCode === "passwordsDontMatch") {
      return t("auth.changePassword.validation.passwordsDontMatch");
    }
    if (errorCode === "otpLength") {
      return t("auth.changePassword.validation.otpLength", { length: 6 });
    }
    return errorCode;
  };

  const generateOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setIsGeneratingOTP(true);

    setTimeout(() => {
      setOtpSent(true);
      setIsGeneratingOTP(false);
      setValue("otp", otp);

      const expiryTime = Date.now() + 2 * 60 * 1000;
      setOtpExpiryTime(expiryTime);

      toast(t("auth.changePassword.messages.otpGenerated", { otp }));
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
          toast(t("auth.changePassword.messages.otpExpired"));
        }
      }, 1000);
    }

    return () => {
      if (otpIntervalRef.current) {
        clearInterval(otpIntervalRef.current);
      }
    };
  }, [otpExpiryTime, setValue, t]);

  const formatTimeLeft = () => {
    if (!otpExpiryTime) return "00:00";

    const timeLeft = otpExpiryTime - Date.now();
    if (timeLeft <= 0) return "00:00";

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const onSubmit = async (data: ChangePasswordFormData) => {
    if (otpExpiryTime && Date.now() > otpExpiryTime) {
      toast(t("auth.changePassword.messages.otpExpired"));
      return;
    }

    try {
      await changePasswordAsync(
        {
          mobileNumber: user?.mobileNumber as string,
          password: data.newPassword,
          otp: data.otp,
        },
        {
          onSuccess: () => {
            toast.success(t("auth.changePassword.messages.passwordChanged"));

            reset();
            setOtpSent(false);
            setOtpExpiryTime(null);
          },
          onError: (err) => {
            console.error(err);
            toast.error(t("auth.changePassword.messages.failedToChange"));
          },
        },
      );
    } catch (error) {
      toast.error(t("auth.changePassword.messages.failedToChange"));
    }
  };

  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, label: "", color: "" };

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const strengthLabels = [
      t("auth.changePassword.veryWeak"),
      t("auth.changePassword.weak"),
      t("auth.changePassword.fair"),
      t("auth.changePassword.good"),
      t("auth.changePassword.strong"),
    ];

    const strengthColors = [
      "bg-red-500",
      "bg-orange-500",
      "bg-yellow-500",
      "bg-blue-500",
      "bg-green-500",
    ];

    return {
      score,
      label: strengthLabels[score] || t("auth.changePassword.veryWeak"),
      color: strengthColors[score] || "bg-red-500",
    };
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          {t("auth.changePassword.changePassword")}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold">
              {t("auth.changePassword.dialog.title")}
            </h2>
            <p className="text-sm text-gray-500">
              {t("auth.changePassword.dialog.description")}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="newPassword">
                {t("auth.changePassword.newPassword")}
              </Label>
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
                  {showPassword.new
                    ? t("auth.changePassword.hide")
                    : t("auth.changePassword.show")}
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
                    {t("auth.changePassword.strength")}:{" "}
                    {getPasswordStrength(newPassword).label}
                  </p>
                </div>
              )}

              {errors.newPassword && (
                <p className="text-sm text-red-500">
                  {getErrorMessage(errors.newPassword.message!)}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                {t("auth.changePassword.confirmPassword")}
              </Label>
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
                  {showPassword.confirm
                    ? t("auth.changePassword.hide")
                    : t("auth.changePassword.show")}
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
                      ? t("auth.changePassword.messages.passwordsMatch")
                      : t("auth.changePassword.messages.passwordsDoNotMatch")}
                  </span>
                </div>
              )}

              {errors.confirmPassword && (
                <p className="text-sm text-red-500">
                  {getErrorMessage(errors.confirmPassword.message!)}
                </p>
              )}
            </div>

            <div className="space-y-3 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="otp">
                    {t("auth.changePassword.verificationOTP")}
                  </Label>
                  {otpSent && otpExpiryTime && (
                    <span className="text-sm font-medium text-red-600">
                      {t("auth.changePassword.expiresIn")}: {formatTimeLeft()}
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
                    placeholder={t("auth.changePassword.validation.otpLength", {
                      length: 6,
                    })}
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
                        {t("auth.changePassword.sending")}
                      </>
                    ) : otpSent ? (
                      t("auth.changePassword.resend")
                    ) : (
                      t("auth.changePassword.generateOTP")
                    )}
                  </Button>
                </div>

                {errors.otp && (
                  <p className="text-sm text-red-500">
                    {getErrorMessage(errors.otp.message!)}
                  </p>
                )}

                <p className="text-xs text-gray-500">
                  {t("auth.changePassword.otpInstructions")}
                </p>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex space-x-2 pt-2">
              <DialogClose asChild>
                <Button type="button" variant="outline" className="flex-1">
                  {t("auth.changePassword.cancel")}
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
                    {t("auth.changePassword.saving")}
                  </>
                ) : (
                  t("auth.changePassword.changePassword")
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
