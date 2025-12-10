import { Link, Outlet } from "react-router-dom";
import { Logo } from "@/components/common/logo";
import { LanguageSelector } from "@/components/layout/language-selector";
import loginImage from "/public/images/login-image1.png";

const LoginLayout = () => {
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
					<LanguageSelector className="justify-center" />
				</div>
				<Outlet />
			</div>
		</div>
	);
};

export default LoginLayout;
