import vector from "@/assets/vector-half.svg";
import { Button } from "@/components";
import { H1 } from "@/components/typography";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  createOtpExpireTime,
  useVerifycationExpired,
} from "@/hooks/use-verification-expired";
import { cn } from "@/lib/utils";
import { authSchema, type AuthSchemaType } from "@/pages/auth/login/schema";
import {
  verifyOtpSchema,
  type IOtpValidationSchema,
} from "@/pages/auth/otp/schema";
import { AuthService } from "@/services/auth/log-in";
import { VerifyOtpService } from "@/services/auth/otp";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { handleLoginSubmitUtil, handleVerifyOtpSubmitUtil } from "@/utils/auth";
import { setAuthToken } from "@/utils/token-service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "../../../../stores/auth-store";
import HeroStats from "./hero-stats";

const styles = {
  container: "h-full flex flex-col justify-center xl:mt-0 mt-10",
  vector: "absolute -left-3 top-14 lg:h-700 h-500",
  heroImage: "absolute right-0 top-20 xl:h-580",
  contentWrapper:
    "lg:space-y-28 space-y-10 flex flex-col justify-center items-center overflow-hidden relative",
  textSection: "flex flex-col items-start text-left w-full gap-5 max-w-2xl",
  title: "text-primary font-bold min-w-400 !leading-tight",
  description:
    "font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat max-w-xl",
  button:
    "border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium",
};

const { usePatientLogin, useCheckPhoneNumber, useDoctorLogin } =
  new AuthService();
const { useVerifyOtp, useResetOtp } = new VerifyOtpService();

const { save, clear, saveUserInfo } = new TempRegisteredUserStorage();

const Hero = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const [modalType, setModalType] = useState<"login_modal" | "verify_modal">(
    "login_modal",
  );

  const { timeLeft, isExpired, restart } = useVerifycationExpired(150); // 1.5 minutes

  const {
    auth: { isAuthenticated, setAccessToken, setUser },
  } = useAuthStore();

  const loginSchemaInstance = authSchema(t);

  const translations = {
    title: t("landing-parts.hero.title"),
    description: t("landing-parts.hero.description"),
    cta: t("landing-parts.hero.cta"),
  };

  const loginForm = useForm<AuthSchemaType>({
    mode: "onSubmit",
    resolver: zodResolver(loginSchemaInstance),
  });

  const verifyOtpForm = useForm<IOtpValidationSchema>({
    mode: "onSubmit",
    resolver: zodResolver(verifyOtpSchema(t)),
  });

  const { mutateAsync: patientLoginMutation, isPending } = usePatientLogin();
  const { mutateAsync: doctorLoginMutation } = useDoctorLogin();
  const { mutateAsync: checkPhoneNumber, isPending: checkPhoneNumberPending } =
    useCheckPhoneNumber();
  const { mutateAsync: resetOtpMutateAsync } = useResetOtp();

  const { mutateAsync, isPending: isVerifyOtpPending } = useVerifyOtp();

  function onBookCall() {
    if (!isAuthenticated) {
      setOpen(true);
      return;
    }
    navigate("/dashboard/doctors");
  }

  async function onResetOtpSubmit() {
    try {
      await resetOtpMutateAsync({
        mobileNumber: mobileNumber,
        recaptchaToken: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
      });

      restart();
      toast.success(t("auth.verfy_otp.code_resent"));
    } catch {
      toast.error(t("auth.verfy_otp.resend_failed"));
    }
  }

  const [descriptionStart, descriptionEnd] = t("auth.verfy_otp.text", {
    returnObjects: true,
  }) as string[];

  const tempRegisterData =
    localStorage.getItem("tempRegistredUser") &&
    JSON.parse(localStorage.getItem("tempRegistredUser") as string);

  const mobileNumber = tempRegisterData?.mobilePhoneNumber;

  async function onLoginSubmit(values: AuthSchemaType) {
    await handleLoginSubmitUtil(values, {
      checkPhoneNumber,
      patientLoginMutation,
      doctorLoginMutation,
      navigate,
      save,
      setModalType,
      createOtpExpireTime: () =>
        createOtpExpireTime({ durationInSeconds: 150 }),
    });
  }

  function onVerifyOtpSubmit(values: IOtpValidationSchema) {
    handleVerifyOtpSubmitUtil(values, {
      mutateAsync,
      mobileNumber,
      navigate,
      setAuthToken,
      setAccessToken,
      saveUserInfo,
      clear,
      setUser,
    });
  }

  const isLoading = checkPhoneNumberPending || isPending;

  return (
    <>
      <div className={cn(styles.container, "xl:h-[850px]")}>
        <img
          src={vector}
          alt="Decorative vector background"
          className={cn(styles.vector, "hidden xl:block")}
        />

        <img
          src="/images/hero.png"
          alt="Hero statistics visualization"
          className={cn(styles.heroImage, "xl:w-600 2xl:w-800 hidden xl:block")}
        />

        <div className={styles.contentWrapper}>
          <div className="container mx-auto flex items-center justify-between">
            <div className={styles.textSection}>
              <H1 className={styles.title}>{translations.title}</H1>

              <p className={styles.description}>{translations.description}</p>

              <img
                src="/images/hero.png"
                alt="Hero statistics visualization"
                className={cn(
                  "xl:h-580 md:hidden block ml-10",
                  "max-w-full h-auto",
                )}
              />

              <div className="mt-3" />
              <div className="flex justify-center md:justify-start w-full">
                <Button
                  className="border border-primary rounded-full bg-primary uppercase h-[60px] max-h-[60px] font-montserrat font-semibold text-base px-8"
                  onClick={onBookCall}
                >
                  {t("landing-parts.hero.cta")}
                </Button>
              </div>
            </div>
          </div>
          <HeroStats />
        </div>
      </div>
      <Dialog open={open} onOpenChange={() => setOpen(false)}>
        {modalType === "login_modal" && (
          <DialogContent className="sm:max-w-[440px] p-0 gap-0 bg-background">
            <DialogHeader className="px-8 pt-8 pb-6 space-y-3">
              <DialogDescription className="text-center text-gray-600 text-base leading-relaxed">
                {t("auth.modal.description")}
              </DialogDescription>
            </DialogHeader>
            <div className="px-8 pb-8 space-y-4">
              <Form {...loginForm}>
                <form
                  onSubmit={loginForm.handleSubmit(onLoginSubmit)}
                  className="space-y-2"
                >
                  <FormField
                    name="mobileNumber"
                    control={loginForm.control}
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
              </Form>
            </div>
          </DialogContent>
        )}
        {modalType === "verify_modal" && (
          <DialogContent className="sm:max-w-[440px] p-0 gap-0 bg-background">
            <DialogHeader className="px-8 pt-8 pb-6 space-y-3">
              <DialogDescription className="text-center text-gray-600 text-base leading-relaxed space-y-2">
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
              </DialogDescription>
            </DialogHeader>

            <div className="px-8 pb-8 space-y-4">
              <Form {...verifyOtpForm}>
                <form onSubmit={verifyOtpForm.handleSubmit(onVerifyOtpSubmit)}>
                  <FormField
                    control={verifyOtpForm.control}
                    name="otp"
                    render={({ field }) => (
                      <FormItem className="flex flex-col items-center">
                        <InputOTP
                          maxLength={6}
                          value={field.value}
                          onChange={field.onChange}
                        >
                          <InputOTPGroup className="space-x-1">
                            <InputOTPSlot
                              index={0}
                              className="rounded-md border-l"
                            />
                            <InputOTPSlot
                              index={1}
                              className="rounded-md border-l"
                            />
                            <InputOTPSlot
                              index={2}
                              className="rounded-md border-l"
                            />
                            <InputOTPSlot
                              index={3}
                              className="rounded-md border-l"
                            />
                            <InputOTPSlot
                              index={4}
                              className="rounded-md border-l"
                            />
                            <InputOTPSlot
                              index={5}
                              className="rounded-md border-l"
                            />
                          </InputOTPGroup>
                        </InputOTP>

                        <FormMessage className="text-sm font-medium" />
                      </FormItem>
                    )}
                  />
                  <p className="text-center text-sm">
                    {t("auth.verfy_otp.expatriateTime")}{" "}
                    <strong>{timeLeft}</strong>
                  </p>
                  <div className="space-y-2 !mt-5">
                    <Button
                      size={"xl"}
                      className="w-full rounded-xl text-base font-semibold "
                      disabled={isExpired}
                    >
                      {t("auth.verfy_otp.verify_button")}
                    </Button>
                    {isExpired && (
                      <Button
                        size={"xl"}
                        className="w-full rounded-xl text-base font-semibold "
                        variant={"ghost"}
                        disabled={isVerifyOtpPending}
                        isLoading={isVerifyOtpPending}
                        onClick={() => onResetOtpSubmit()}
                        type={"button"}
                      >
                        {t("auth.verfy_otp.resend_code")}
                      </Button>
                    )}
                  </div>
                </form>
              </Form>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};

export default Hero;
