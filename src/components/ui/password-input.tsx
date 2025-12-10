import { Eye, EyeOff } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface PasswordInputProps
	extends React.InputHTMLAttributes<HTMLInputElement> {
	showToggle?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
	({ className, showToggle = true, ...props }, ref) => {
		const [showPassword, setShowPassword] = React.useState(false);
		const togglePasswordVisibility = () => setShowPassword(!showPassword);

		return (
			<div className="relative">
				<Input
					type={showPassword ? "text" : "password"}
					className={cn("pr-10", className)}
					ref={ref}
					{...props}
				/>
				{showToggle && (
					<Button
						type="button"
						variant="ghost"
<<<<<<< HEAD
						size="icon"
						className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
						onClick={togglePasswordVisibility}
					>
						{showPassword ? (
							<EyeOff className="h-4 w-4" />
						) : (
							<Eye className="h-4 w-4" />
						)}
=======
						size="icon-xl"
						className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
						onClick={togglePasswordVisibility}
					>
						{showPassword ? <EyeOff /> : <Eye />}
>>>>>>> 6ea16c05459c554feb26561411d45925d436a2db
						<span className="sr-only">
							{showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
						</span>
					</Button>
				)}
			</div>
		);
	},
);

PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
