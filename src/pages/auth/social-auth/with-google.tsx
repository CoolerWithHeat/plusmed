import { StatusCodeEnum } from "@/enums/status-code";
import { AuthProvider } from "@/services/auth/providers";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import { setAuthToken } from "@/utils/token-service";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const { useLoginWithGoogleProvider } = new AuthProvider();
const { saveUserInfo } = new TempRegisteredUserStorage();;

const WithGoogle = () => {
	const { mutateAsync } = useLoginWithGoogleProvider();
	const navigate = useNavigate();
	const { auth: { setUser, user } } = useAuthStore();

	return (
		<div className="google-auth-wrapper" style={{
			'--google-font-family': 'Mont Sans, sans-serif',
			'--google-font-weight': '500',
			'--google-border-radius': '8px',
		} as React.CSSProperties}>
			<style>{`
				.google-auth-wrapper div[role="button"] {
					font-family: var(--google-font-family, 'Mont Sans') !important;
					font-weight: var(--google-font-weight, 400) !important;
					border-radius: var(--google-border-radius, 4px) !important;
					box-shadow: var(--google-box-shadow, none) !important;
				}
				
				.google-auth-wrapper span {
					font-family: var(--google-font-family) !important;
					font-weight: var(--google-font-weight) !important;
					letter-spacing: 0.3px !important;
				}
			`}</style>

			<GoogleLogin
				onSuccess={({ credential }) => {
					if (!credential) return;

					mutateAsync({
						idToken: credential,
						provider: "google",
					}, {
						onSuccess: (res) => {
							if (res?.statusName === StatusCodeEnum.user_logged_in) {
								navigate("/");
								toast?.success(res?.message);
								setAuthToken(res?.data?.token);
								setUser({ ...res?.data, role: 'patient' });
								saveUserInfo({ ...res?.data, role: 'patient' });
							}
						},
						onError: (error) => {
							toast?.error(error?.message || "Google login failed");
						}
					});
				}}
				onError={() => console.error("Google login error")}
				useOneTap={false}
				theme="outline"
				text="signin_with"
				size="large"
				width="100%"
				ux_mode="popup"
				i18nIsDynamicList={true}
				logo_alignment="center"
			/>
		</div>
	);
};

export default WithGoogle;