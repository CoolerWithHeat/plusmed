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
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
import { AuthLoginStatusCodeEnum } from "@/enums/auth";
import { AuthService } from "@/services/auth/log-in";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { getCurrentTimeForOTP } from "@/utils/otp-utils";
import WithAppleId from "../social-auth/with-app-store";
import WithGoogle from "../social-auth/with-google";
import { type LoginSchemaType, loginSchema } from "./schema";

const { usePatientLogin, useCheckPhoneNumber } =
  new AuthService();

const { save } = new TempRegisteredUserStorage();

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const loginSchemaInstance = loginSchema(t);
  const { mutateAsync: patientLoginMutation, isPending } = usePatientLogin();
//   const { mutateAsync: doctorLoginMutation } = useDoctorLogin();
  const { mutateAsync: checkPhoneNumber, isPending: checkPhoneNumberPending } =
    useCheckPhoneNumber();

  const form = useForm<LoginSchemaType>({
    mode: "onChange",
    resolver: zodResolver(loginSchemaInstance),
  });

  async function onSubmit(values: LoginSchemaType) {
    try {
      const checkPhoneNumberRes = await checkPhoneNumber({
        mobileNumber: values.mobileNumber,
      });

      // Check on the invalid phone number
      if (checkPhoneNumberRes.isInvalidNumber) {
        toast.error("Invalid phone number");
        return;
      }

      if (!checkPhoneNumberRes.isRegistered) {
        toast.error("User not registered");
        navigate("/auth/sign-up");
        return;
      }

      const otpTimeToken = getCurrentTimeForOTP();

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

      console.log("Patient login result:", result);

      // Save to local storage
      save({
        mobilePhoneNumber: values.mobileNumber as string,
        registeredDate: otpTimeToken,
      });

      if (result.statusName === AuthLoginStatusCodeEnum.user_not_registered) {
        toast.error(result.message || "User not registered");
        return;
      }

      if (
        result.statusName === AuthLoginStatusCodeEnum.user_device_not_verified
      ) {
        toast.success(result?.message || "Device not verified");
        navigate("/auth/verify-sms");
      }

      // if (checkPhoneNumberRes.isPatient) {

      // } else {
      // 	// Handle non-patient case
      // 	console.log("Doctor login started");
      // 	const result = await doctorLoginMutation({
      // 		mobileNumber: values.mobileNumber,
      // 	});
      // 	console.log("Doctor login result:", result);
      // }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Failed to login");
    }
  }

  const isLoading = checkPhoneNumberPending || isPending;

  return (
    <div className="max-w-350 mx-auto p-0 flex flex-col space-y-3 mt-20 xl:mt-0">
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
    </div>
  );
}
