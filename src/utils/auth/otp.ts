export function handleVerifyOtpSubmitUtil(
  values: { otp: string },
  deps: {
    mutateAsync: any;
    mobileNumber: string;
    toast: any;
    navigate: (path: string) => void;
    setAuthToken: (t: string) => void;
    setAccessToken: (t: string) => void;
    saveUserInfo: (d: any) => void;
    clear: () => void;
    isReset?: boolean
  },
): { isSend: boolean } {
  const {
    mutateAsync,
    mobileNumber,
    toast,
    navigate,
    setAuthToken,
    setAccessToken,
    saveUserInfo,
    clear,
  } = deps;

  mutateAsync(
    {
      mobileNumber,
      otp: values.otp,
      recaptchaToken: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
    },
    {
      onSuccess: (res: any) => {
        if (res.statusName === "user_wrong_otp") {
          toast.warning(res.message || "Wrong OTP code!");
          return { isSend: false };
        }

        if (res.statusName === "user_logged_in") {
          setAuthToken(res.data.token);
          setAccessToken(res.data.token);
          saveUserInfo(res.data);
          clear();
          toast.success(res.message || "Successfully login!");
          navigate("/dashboard/general");
        }
      },
    },
  );

  return { isSend: true };
}
