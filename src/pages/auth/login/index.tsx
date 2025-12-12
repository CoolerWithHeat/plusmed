import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import GenderSelect from "@/components/common/gender-select";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { PhoneInput } from "@/components/ui/phone-input";
import WithAppleId from "../social-auth/with-app-store";
import WithGoogle from "../social-auth/with-google";

export default function LoginPage() {
	const { t } = useTranslation();
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	return (
		<div className="max-w-350 mx-auto p-0 flex flex-col space-y-3 mt-20 xl:mt-0">
			<h3 className="text-lg font-bold">{t("auth.login.title")}</h3>
			<p className="text-sm font-semibold text-[#000D24B2]">
				{t("auth.login.text")}
			</p>
			<PhoneInput className="h-11" />
			<PasswordInput
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				placeholder={t("auth.login.inputPlaceholder")}
				className="w-full h-11"
			/>
			<Button
				size={"xl"}
				className="w-full rounded-xl text-base font-semibold  !mt-6 "
			>
				{t("auth.login.loginButton")}
			</Button>
			<Button
				onClick={() => navigate("/auth/sign-up")}
				variant={"outline"}
				size={"xl"}
				className="rounded-xl text-foreground text-base font-medium"
			>
				{t("auth.login.createAccaunt")}
			</Button>
			<div className="flex justify-between items-center text-[#000D24B2] text-base font-normal">
				<span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
				{t("auth.login.or")}
				<span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
			</div>
			<WithGoogle />
			<WithAppleId />
			<GenderSelect />
		</div>
	);
}
