import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useVerifycationExpired } from "@/hooks/use-verification-expired";
import { VerifyOtpService } from "@/services/auth/otp";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import { handleVerifyOtpSubmitUtil } from "@/utils/auth";
import { setAuthToken } from "@/utils/token-service";
import { type IOtpValidationSchema, verifyOtpSchema } from "./otp/schema";

const { useVerifyOtp, useResetOtp } = new VerifyOtpService();
const { clear, saveUserInfo } = new TempRegisteredUserStorage();

const VerfyOtp = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {
    auth: { setAccessToken },
  } = useAuthStore();

  const { timeLeft, isExpired, restart } = useVerifycationExpired(150);

  const form = useForm<IOtpValidationSchema>({
    mode: "onSubmit",
    resolver: zodResolver(verifyOtpSchema(t)),
  });

  const { mutateAsync, isPending } = useVerifyOtp();
  const { mutateAsync: resetOtpMutateAsync, isPending: pendingVerification } =
    useResetOtp();

  const tempRegisterData =
    localStorage.getItem("tempRegistredUser") &&
    JSON.parse(localStorage.getItem("tempRegistredUser") as string);

  const mobileNumber = tempRegisterData?.mobilePhoneNumber;

  async function onVerifyOtpSubmit(values: IOtpValidationSchema) {
    await handleVerifyOtpSubmitUtil(values, {
      mutateAsync,
      mobileNumber,
      navigate,
      setAuthToken,
      setAccessToken,
      saveUserInfo,
      clear,
    });
  }

  async function onResetOtpSubmit() {
    try {
      await resetOtpMutateAsync(
        {
          mobileNumber: mobileNumber,
          recaptchaToken: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
        },
        {
          onError: (error) => {
            console.log(error);
          },
        },
      );

      restart();
      toast.success(t("auth.verfy_otp.code_resent"));
    } catch {
      toast.error(t("auth.verfy_otp.resend_failed"));
    }
  }

  const [descriptionStart, descriptionEnd] = t("auth.verfy_otp.text", {
    returnObjects: true,
  }) as string[];

  return (
    <PageWrapper className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
      <h3 className="text-xl font-semibold leading-6">
        {t("auth.verfy_otp.title")}
      </h3>
      <p className="text-xs font-medium text-foreground">
        {descriptionStart}{" "}
        <span className="text-primary">
          {mobileNumber.replace(mobileNumber.slice(0, 9), "***")}
        </span>{" "}
        {descriptionEnd}
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onVerifyOtpSubmit)}>
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem className="flex flex-col items-center mb-5">
                <FormControl className="mb-5">
                  <InputOTP
                    maxLength={6}
                    value={field.value}
                    onChange={field.onChange}
                  >
                    <InputOTPGroup className="space-x-1">
                      <InputOTPSlot index={0} className="rounded-md border-l" />
                      <InputOTPSlot index={1} className="rounded-md border-l" />
                      <InputOTPSlot index={2} className="rounded-md border-l" />
                      <InputOTPSlot index={3} className="rounded-md border-l" />
                      <InputOTPSlot index={4} className="rounded-md border-l" />
                      <InputOTPSlot index={5} className="rounded-md border-l" />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>

                <FormMessage className="text-sm font-medium" />
              </FormItem>
            )}
          />
          <p className="text-center text-sm">
            {t("auth.verfy_otp.expatriateTime")} <strong>{timeLeft}</strong>
          </p>
          <div className="space-y-2 mt-6">
            <Button
              onClick={() => navigate("")}
              size={"xl"}
              className="w-full rounded-xl text-base font-semibold"
              type="submit"
              isLoading={isPending}
            >
              {t("auth.verfy_otp.verify_button")}
            </Button>
          </div>
        </form>
        {isExpired && (
          <Button
            size={"xl"}
            className="w-full rounded-xl text-base font-semibold"
            variant={"ghost"}
            onClick={() => onResetOtpSubmit()}
            type={"button"}
            isLoading={pendingVerification}
          >
            {t("auth.verfy_otp.resend_code")}
          </Button>
        )}
      </Form>
    </PageWrapper>
  );
};

export default VerfyOtp;
