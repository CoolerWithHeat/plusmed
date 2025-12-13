import { Dot } from "lucide-react";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@/components";
import { Showcase } from "../card-overview";

const InputOTPShowcases = () => {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center ">
			<Showcase title="Default" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup>
						<InputOTPSlot index={0} />
						<InputOTPSlot index={1} />
						<InputOTPSlot index={2} />
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup>
						<InputOTPSlot index={3} />
						<InputOTPSlot index={4} />
						<InputOTPSlot index={5} />
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Without Separator" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup>
						<InputOTPSlot index={0} />
						<InputOTPSlot index={1} />
						<InputOTPSlot index={2} />
						<InputOTPSlot index={3} />
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Separated" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup className="space-x-1 md:space-x-2">
						<InputOTPSlot index={0} className="rounded-md border-l" />
						<InputOTPSlot index={1} className="rounded-md border-l" />
						<InputOTPSlot index={2} className="rounded-md border-l" />
						<InputOTPSlot index={3} className="rounded-md border-l" />
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Separated 2" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup className="space-x-1">
						<InputOTPSlot index={0} className="rounded-md border-l" />
						<InputOTPSlot index={1} className="rounded-md border-l" />
						<InputOTPSlot index={2} className="rounded-md border-l" />
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup className="space-x-1">
						<InputOTPSlot index={3} className="rounded-md border-l" />
						<InputOTPSlot index={4} className="rounded-md border-l" />
						<InputOTPSlot index={5} className="rounded-md border-l" />
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Secondary" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup className="space-x-1 md:space-x-2">
						<InputOTPSlot
							index={0}
							className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
						/>
						<InputOTPSlot
							index={1}
							className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
						/>
						<InputOTPSlot
							index={2}
							className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
						/>
						<InputOTPSlot
							index={3}
							className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
						/>
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Custom Separator" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup>
						<InputOTPSlot index={0} />
						<InputOTPSlot index={1} />
						<InputOTPSlot index={2} />
					</InputOTPGroup>
					<div className="text-muted-foreground">
						<Dot className="h-4 w-4 md:h-5 md:w-5" />
					</div>
					<InputOTPGroup>
						<InputOTPSlot index={3} />
						<InputOTPSlot index={4} />
						<InputOTPSlot index={5} />
					</InputOTPGroup>
				</InputOTP>
			</Showcase>

			<Showcase title="Inner Shadow" size="sm">
				<InputOTP maxLength={6}>
					<InputOTPGroup className="space-x-1 md:space-x-2">
						<InputOTPSlot
							index={0}
							className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
						/>
						<InputOTPSlot
							index={1}
							className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
						/>
						<InputOTPSlot
							index={2}
							className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
						/>
						<InputOTPSlot
							index={3}
							className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
						/>
					</InputOTPGroup>
				</InputOTP>
			</Showcase>
		</div>
	);
};

export default InputOTPShowcases;
