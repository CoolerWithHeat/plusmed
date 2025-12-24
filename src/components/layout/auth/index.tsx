import { Link } from "react-router-dom";
import { Logo } from "@/components/common/logo";
import { LanguageSelector } from "@/components/layout/language-selector";

interface AuthLayoutProps {
	children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
	return (
		<div className="w-full min-h-screen bg-background flex justify-between">
			<img
				src={"/images/login-thumbnail.png"}
				alt="login-thumbnail"
				className="hidden xl:block w-full h-screen object-cover"
			/>
			<div className="w-full min-h-screen flex flex-col border justify-center items-center relative px-4 md:px-0 ">
				<div className="p-4 py-6 flex justify-between items-center fixed w-full xl:w-1/2 top-0 backdrop-blur-sm">
					<Link to={"/"}>
						<Logo />
					</Link>
					<LanguageSelector className="justify-start" />
				</div>
				{children}
			</div>
		</div>
	);
};

export default AuthLayout;
