import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
import { StatusCodeEnum } from "@/enums/status-code";
import { createOtpExpireTime } from "@/hooks/use-verification-expired";
import { AuthService } from "@/services/auth/log-in";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { type AuthSchemaType, authSchema } from "../login/schema";
import WithAppleId from "../social-auth/with-app-store";
import WithGoogle from "../social-auth/with-google";

const { save } = new TempRegisteredUserStorage();

const { useCheckPhoneNumber, usePatientLogin } = new AuthService();

export default function SignUpPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const registerSchemaInstance = authSchema(t);

  const form = useForm<AuthSchemaType>({
    mode: "onSubmit",
    resolver: zodResolver(registerSchemaInstance),
  });

  const { mutateAsync: checkPhoneNumber } = useCheckPhoneNumber();
  const { mutateAsync: patientLoginMutation, isPending } = usePatientLogin();

  async function onSubmit(value: AuthSchemaType) {
    try {
      const checkPhoneNumberRes = await checkPhoneNumber({
        mobileNumber: value.mobileNumber,
      });

      if (checkPhoneNumberRes.isInvalidNumber) {
        toast.error(t("auth.register.invalidPhoneNumber"));
        return;
      }

      if (checkPhoneNumberRes.isRegistered) {
        toast.warning(t("auth.register.userAlreadyHasAccount"));
        navigate("/auth/login");
        return;
      }

      const otpTimeToken: number = createOtpExpireTime({
        durationInSeconds: 150,
      });

      const result = await patientLoginMutation(
        {
          mobileNumber: value.mobileNumber,
        },
        {
          onError: (err) => {
            if (err instanceof AxiosError) {
              console.error(err);
            }
          },
        }
      );

      save({
        mobilePhoneNumber: value.mobileNumber as string,
        registeredDate: otpTimeToken,
        expireDate: otpTimeToken,
        isPatient: false,
      });

      if (result.statusName === StatusCodeEnum.too_many_send_opts) {
        toast.warning(result.message || t("auth.register.tooManySendRequests"));
        return;
      }

      if (result.statusName === StatusCodeEnum.user_not_registered) {
        toast.success(result?.message || t("auth.register.deviceNotVerified"));
        // login bganda otiw kk.
        navigate("/auth/verify-sms");
      }
    } catch (error) {
      console.error("Register error:", error);
      toast.error(t("auth.register.registerError"));
    }
  }

  return (
    <PageWrapper className="max-w-350 xl:w-full mx-auto p-0 flex flex-col space-y-3 mt-20">
      <h3 className="text-lg font-bold">{t("auth.register.title")}</h3>
      <p className="text-sm font-medium text-foreground">
        {t("auth.register.text")}
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
          <FormField
            name="mobileNumber"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-sans font-semibold text-foreground">
                  {t("auth.login.inputPhone")}
                </FormLabel>
                <FormControl>
                  <PhoneInput
                    variant="outline"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size={"xl"}
            className="w-full rounded-xl text-base font-semibold  !mt-6"
            disabled={isPending}
            isLoading={isPending}
          >
            {t("auth.register.registerButton")}
          </Button>
        </form>
        <Button
          onClick={() => navigate("/auth/login")}
          variant={"outline"}
          size={"xl"}
          className="rounded-xl text-foreground text-base font-medium"
        >
          {t("auth.register.loginButton")}
        </Button>
        <div className="flex justify-between items-center text-foreground text-base font-normal">
          <span className="block h-px rounded-lg w-[45%] bg-[rgba(0,13,36,0.08)]"></span>
          {t("auth.register.or")}
          <span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
        </div>
        <div className="space-y-2 w-full">
          <WithGoogle />
          <WithAppleId />

          <Link
            to={"/auth/by-doctor"}
            className="text-center hover:underline transition-all block pt-5 font-semibold font-sans text-sm"
          >
            {t("auth.register.registerAcDoctor")}
          </Link>
        </div>
      </Form>
    </PageWrapper>
  );
}
