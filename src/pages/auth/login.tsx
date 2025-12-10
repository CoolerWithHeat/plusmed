import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/common/logo";
import AppleIcon from "@/components/icons/apple-icon";
import GoogleIcon from "@/components/icons/google";
import { LanguageSelector } from "@/components/layout/language-selector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { PhoneInput } from "@/components/ui/phone-input";
import loginImage from "../../../public/images/login-image1.png";

export default function LoginPage() {
	const [password, setPassword] = useState("");

	return (
		<div className="w-full min-h-screen bg-background flex justify-between ">
			<img
				src={loginImage}
				alt=""
				className="hidden xl:block w-full h-screen object-cover"
			/>
			<div className="w-full h-screen flex flex-col border justify-center items-center relative px-4 md:px-0">
				<div className="p-4 py-6 flex justify-between items-center w-full absolute top-0">
					<Link to={"/"}>
						<Logo />
					</Link>
					<LanguageSelector />
				</div>
				<div className="max-w-[360px] mx-auto p-0 flex flex-col space-y-3">
					<h3 className="text-[20px] font-bold">Kirish</h3>
					<p className="text-[14px] font-semibold text-[#000D24B2]">
						Tadiqlash uchun telefon raqamingiz va parolni kiriting
					</p>
					<PhoneInput className="h-11" />
					<PasswordInput
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Parolni kiriting"
						className="w-full h-11"
					/>
					<Input placeholder="xxxx" type="password" className="border-brand-blue" />
					<Button
						size={"xl"}
						className="w-full rounded-[12px] text-base font-semibold  !mt-6 "
					>
						Login
					</Button>
					<Button
						variant={"outline"}
						size={"xl"}
						className=" rounded-[12px] text-[#000D24] text-[16px] font-medium"
					>
						Create an account
					</Button>
					<div className="flex justify-between items-center text-[#000D24B2] text-[16px] font-normal">
						<span className="block h-px rounded-lg w-[45%] bg-[#000D2414]"></span>
						or
						<span className="block h-[1px] rounded-lg w-[45%] bg-[#000D2414]"></span>
					</div>
					<Button
						variant={"outline"}
						size={"xl"}
						className="!bg-white rounded-[12px] text-[#000D24] text-[16px] font-medium"
					>
						<GoogleIcon width={50} height={50} /> Continue with Google
					</Button>
					<Button
						variant={"outline"}
						size={"xl"}
						className="!bg-background rounded-[12px] text-[#000D24] text-[16px] font-medium"
					>
						<AppleIcon width={29} height={29} /> Continue with Apple
					</Button>
				</div>
			</div>
		</div>
	);
}
