import { cn } from "@/lib/utils";
import { Spinner } from "../ui/spinner";

export const Loader = ({ className }: { className?: string }) => {
	return (
		<div
			className={cn(
				"absolute inset-0 flex items-center justify-center bg-background bg-opacity-70 flex-col gap-2",
				className,
			)}
		>
			<Spinner />
		</div>
	);
};
