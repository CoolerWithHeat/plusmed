import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { PhoneInput } from "@/components/ui/phone-input";
import WithAppleId from "../social-auth/with-app-store";
import WithGoogle from "../social-auth/with-google";

export default function SignUpPage() {
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	const { t } = useTranslation();
	return (
		<div className="max-w-350 xl:w-full mx-auto p-0 flex flex-col space-y-3 mt-20">
			<h3 className="text-[20px] font-bold">{t("auth.register.title")}</h3>
			<p className="text-sm font-semibold text-foreground">
				{t("auth.register.text")}
			</p>
			<label className="space-y-1">
				<span className="text-sm w-full my-2">{t("auth.register.inputPhone")}</span>
				<PhoneInput className="h-11" />
			</label>
			<label className="w-full space-y-1">
				<span className="text-sm w-full">{t("auth.register.inputPassword")}</span>
				<PasswordInput
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					placeholder={t("auth.register.inputPlaceholder")}
					className="w-full h-11"
				/>
			</label>
			<Button
				onClick={() => navigate("/auth/verfy-sms")}
				size={"xl"}
				className="w-full rounded-xl text-base font-semibold  !mt-6 "
			>
				{t("auth.register.createAccaunt")}
			</Button>
			<Button
				onClick={() => navigate("/auth/login")}
				variant={"outline"}
				size={"xl"}
				className="rounded-xl text-foreground text-base font-medium"
			>
				{t("auth.register.loginButton")}
			</Button>
			<div className="flex justify-between items-center text-[#000D24B2] text-base font-normal">
				<span className="block h-px rounded-lg w-[45%] bg-[rgba(0,13,36,0.08)]"></span>
				{t("auth.register.or")}
				<span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
			</div>
			<WithGoogle />
			<WithAppleId />

			<Link
				to={"/auth/by-doctor"}
				className="text-center hover:underline transition-all mt-1"
			>
				Shifakor sifatida
			</Link>
		</div>
	);
}
