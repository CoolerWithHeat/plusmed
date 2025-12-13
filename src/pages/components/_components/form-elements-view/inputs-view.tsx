import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "lucide-react";
import { type ChangeEventHandler, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Button, Form, Input, Label, Textarea } from "@/components";
import { Showcase } from "../card-overview";
import type { schemaType } from "./schema";

import { InputWithForm } from "./usege-with-hook-form";

interface InputShowcasesProps {
	form: UseFormReturn<schemaType>;
	onSubmit: (data: schemaType) => void;
}

const InputShowcases = ({ form, onSubmit }: InputShowcasesProps) => {
	const [showPassword, setShowPassword] = useState(false);

	const togglePasswordVisibility = () => {
		setShowPassword(!showPassword);
	};

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center ">
			<Showcase title="Default" size="sm">
				<Input type="email" placeholder="Email" className="max-w-xs w-full" />
			</Showcase>

			<Showcase title="Disabled" size="sm">
				<Input
					type="email"
					placeholder="Email"
					disabled
					className="max-w-xs w-full"
				/>
			</Showcase>

			<Showcase title="With label" size="sm">
				<div className="w-full max-w-xs">
					<Label htmlFor="email" className="text-sm md:text-base">
						Email
					</Label>
					<Input id="email" type="email" placeholder="Email" className="mt-1" />
				</div>
			</Showcase>

			<Showcase title="With button" size="sm">
				<div className="w-full max-w-xs flex flex-col sm:flex-row items-center gap-2">
					<Input type="email" placeholder="Email" className="flex-1" />
					<Button className="shadow w-full sm:w-auto">Subscribe</Button>
				</div>
			</Showcase>

			<Showcase title="With adornments" size="sm">
				<div className="w-full max-w-xs space-y-2">
					<div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2">
						<MailIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
						<Input
							type="email"
							placeholder="Email"
							className="border-0 focus-visible:ring-0 shadow-none"
						/>
					</div>
					<div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring px-2">
						<LockIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
						<Input
							type={showPassword ? "text" : "password"}
							placeholder="Password"
							className="border-0 focus-visible:ring-0 shadow-none"
						/>
						<button type="button" onClick={togglePasswordVisibility} className="ml-2">
							{showPassword ? (
								<EyeOffIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
							) : (
								<EyeIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
							)}
						</button>
					</div>
					<Button className="w-full">Log In</Button>
				</div>
			</Showcase>

			<Showcase title="With helper text" size="sm">
				<div className="w-full max-w-xs space-y-1.5">
					<Label htmlFor="email-address" className="text-sm md:text-base">
						Email Address
					</Label>
					<Input id="email-address" type="email" placeholder="Email" />
					<p className="text-xs md:text-sm text-muted-foreground">
						We'll never share your email with anyone else.
					</p>
				</div>
			</Showcase>

			<Showcase title="With error message" size="sm">
				<div className="w-full max-w-xs space-y-1.5">
					<Label
						htmlFor="email-address"
						className="text-sm md:text-base text-destructive"
					>
						Email Address
					</Label>
					<Input
						id="email-address"
						type="email"
						placeholder="Email"
						className="border-destructive focus-visible:ring-destructive"
					/>
					<p className="text-xs md:text-sm text-destructive">
						This email is invalid.
					</p>
				</div>
			</Showcase>

			<Showcase title="With form" size="sm">
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="space-y-4 w-full max-w-xs"
					>
						<InputWithForm<schemaType>
							name="email"
							title="Email"
							placeholder="Enter your email"
						/>
						<Button type="submit" className="w-full">
							Submit
						</Button>
					</form>
				</Form>
			</Showcase>

			<Showcase title="File input" size="sm">
				<div className="w-full max-w-xs">
					<Label htmlFor="picture" className="text-sm md:text-base">
						Profile Picture
					</Label>
					<Input id="picture" type="file" className="mt-1 file:pt-0.5" />
				</div>
			</Showcase>
		</div>
	);
};

export default InputShowcases;

export const TextareaShowcases = () => {
	const [message, setMessage] = useState<string>();

	const handleChange: ChangeEventHandler<HTMLTextAreaElement> = (e) => {
		setMessage(e.target.value);
	};

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center ">
			<Showcase title="Default" size="sm">
				<Textarea placeholder="Type your message here." className="min-w-[250px]" />
			</Showcase>

			<Showcase title="With background" size="sm">
				<Textarea
					placeholder="Type your message here."
					className="bg-muted shadow-none min-w-[250px]"
				/>
			</Showcase>

			<Showcase title="Disabled" size="sm">
				<Textarea
					placeholder="Type your message here."
					disabled
					className="min-w-[250px]"
				/>
			</Showcase>

			<Showcase title="With label" size="sm">
				<div className="w-full flex flex-col gap-2 min-w-[250px]">
					<Label htmlFor="message" className="text-sm md:text-base">
						Message
					</Label>
					<Textarea id="message" placeholder="Type your message here." />
				</div>
			</Showcase>

			<Showcase title="Rows" size="sm">
				<Textarea
					placeholder="Type your message here."
					rows={8}
					className="min-w-[250px]"
				/>
			</Showcase>

			<Showcase title="With helper text" size="sm">
				<div className="w-full flex flex-col gap-2 min-w-[250px]">
					<Label htmlFor="message" className="text-sm md:text-base">
						Message
					</Label>
					<Textarea id="message" placeholder="Type your message here." />
					<p className="text-xs md:text-sm text-muted-foreground">
						Your message will be copied to the support team.
					</p>
				</div>
			</Showcase>

			<Showcase title="Controlled" size="sm">
				<Textarea
					value={message}
					onChange={handleChange}
					placeholder="Type your message here."
					className="min-w-[250px]"
				/>
			</Showcase>
		</div>
	);
};
