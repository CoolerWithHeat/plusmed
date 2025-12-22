import { AxiosError } from "axios";
import { AuthLoginStatusCodeEnum } from "@/enums/auth";

export async function handleLoginSubmitUtil(
  values: { mobileNumber: string },
  deps: {
    checkPhoneNumber: any;
    patientLoginMutation: any;
    doctorLoginMutation: any;
    navigate: (path: string) => void;
    toast: any;
    save: (data: any) => void;
    setModalType: (v: "login_modal" | "verify_modal") => void;
    createOtpExpireTime: () => string;
  },
) {
  const {
    checkPhoneNumber,
    patientLoginMutation,
    doctorLoginMutation,
    navigate,
    toast,
    save,
    setModalType,
    createOtpExpireTime,
  } = deps;

  try {
    const otpTimeToken = createOtpExpireTime(); // 1.5 minutes expiration

    const checkRes = await checkPhoneNumber({
      mobileNumber: values.mobileNumber,
    });

    if (checkRes.isInvalidNumber) {
      toast.error("Invalid phone number");
      return;
    }

    if (!checkRes.isRegistered) {
      toast.error("User not registered");
      navigate("/auth/sign-up");
      return;
    }

    save({
      mobilePhoneNumber: values.mobileNumber,
      registeredDate: otpTimeToken,
    });

    const loginFn = checkRes.isPatient
      ? patientLoginMutation
      : doctorLoginMutation;

    const result = await loginFn({
      mobileNumber: values.mobileNumber,
    });

    if (result.statusName === AuthLoginStatusCodeEnum.user_not_registered) {
      toast.error(result.message || "User not registered");
      navigate("/auth/register");
      return;
    }

    if (
      result.statusName === AuthLoginStatusCodeEnum.user_device_not_verified
    ) {
      toast.success(result.message || "Device not verified");
      setModalType("verify_modal");
    }
  } catch (err) {
    if (err instanceof AxiosError) {
      console.error(err.response?.data);
    }
    toast.error("Failed to login");
  }
}
