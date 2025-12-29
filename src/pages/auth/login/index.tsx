import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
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
import WithAppleId from "../social-auth/with-app-store";
import WithGoogle from "../social-auth/with-google";
import { type AuthSchemaType, authSchema } from "./schema";

const { usePatientLogin, useCheckPhoneNumber, useDoctorLogin } =
  new AuthService();

const { save } = new TempRegisteredUserStorage();

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const loginSchemaInstance = authSchema(t);
  const { mutateAsync: patientLoginMutation, isPending } = usePatientLogin();
  const { mutateAsync: doctorLoginMutation } = useDoctorLogin();
  const { mutateAsync: checkPhoneNumber, isPending: checkPhoneNumberPending } =
    useCheckPhoneNumber();

  const form = useForm<AuthSchemaType>({
    mode: "onChange",
    resolver: zodResolver(loginSchemaInstance),
  });

  async function onSubmit(values: AuthSchemaType) {
    try {
      const otpTimeToken: number = createOtpExpireTime({
        durationInSeconds: 150,
      });
      const checkPhoneNumberRes = await checkPhoneNumber({
        mobileNumber: values.mobileNumber,
      });

      // Check on the invalid phone number
      if (checkPhoneNumberRes.isInvalidNumber) {
        toast.error(t("auth.login.invalidPhoneNumber"));
        return;
      }

      if (!checkPhoneNumberRes.isRegistered) {
        toast.error(t("auth.login.userNotRegistered"));
        navigate("/auth/sign-up");
        return;
      }

      if (checkPhoneNumberRes.isPatient) {
        console.log(otpTimeToken);

        const result = await patientLoginMutation(
          {
            mobileNumber: values.mobileNumber,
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
          mobilePhoneNumber: values.mobileNumber as string,
          registeredDate: otpTimeToken,
          expireDate: otpTimeToken,
          isPatient: checkPhoneNumberRes.isPatient,
        });

        if (result.statusName === StatusCodeEnum.user_not_registered) {
          toast.error(result.message || t("auth.login.userNotRegistered"));
          navigate("/auth/register");
          return;
        }

        if (result.statusName === StatusCodeEnum.user_device_not_verified) {
          toast.success(result?.message || t("auth.login.deviceNotVerified"));
          navigate("/auth/verify-sms");
        }
      } else {
        save({
          mobilePhoneNumber: values.mobileNumber as string,
          registeredDate: otpTimeToken,
          isPatient: checkPhoneNumberRes.isPatient,
        });
        const result = await doctorLoginMutation(
          {
            mobileNumber: values.mobileNumber,
          },
          {
            onError: (err) => {
              if (err instanceof AxiosError) {
                if (
                  err.response?.data?.statusName ===
                  StatusCodeEnum.internal_error
                ) {
                  toast.error(
                    err.response?.data?.error ||
                      t("auth.login.doctorNotRegistered")
                  );

                  return;
                }
              }
            },
          }
        );

        if (result.statusName === StatusCodeEnum.user_not_registered) {
          toast.error(result.message || t("auth.login.doctorNotRegistered"));
          navigate("/auth/register");
          return;
        }

        if (result.statusName === StatusCodeEnum.user_device_not_verified) {
          toast.success(result?.message || t("auth.login.deviceNotVerified"));
          // login bganda otiw kk.
          navigate("/auth/verify-sms");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(t("auth.login.failedToLogin"));
    }
  }

  const isLoading = checkPhoneNumberPending || isPending;

  return (
    <PageWrapper className="max-w-350 mx-auto p-0 flex flex-col space-y-3 mt-20 xl:mt-0">
      <h3 className="text-lg font-bold">{t("auth.login.title")}</h3>
      <p className="text-sm font-semibold text-foreground">
        {t("auth.login.text")}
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
            className="w-full rounded-xl text-base font-semibold  !mt-6 "
            disabled={isLoading}
            isLoading={isLoading}
          >
            {t("auth.login.loginButton")}
          </Button>
        </form>
        <Button
          onClick={() => navigate("/auth/sign-up")}
          variant={"outline"}
          size={"xl"}
          className="rounded-xl text-foreground text-base font-medium"
        >
          {t("auth.login.createAccaunt")}
        </Button>

        <div className="flex justify-between items-center text-foreground text-base font-normal">
          <span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
          {t("auth.login.or")}
          <span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
        </div>
        <WithGoogle />
        <WithAppleId />
      </Form>
    </PageWrapper>
  );
}
