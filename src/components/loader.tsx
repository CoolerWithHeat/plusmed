import { cn } from "@/lib/utils";
import { Spinner } from "./ui/spinner";

interface FullScreenLoaderProps {
	readonly children?: React.ReactNode;
	readonly className?: string;
}

export function FullScreenLoader(props: FullScreenLoaderProps) {
	return (
		<div
			className={cn(
				"p-5 flex flex-col m-auto justify-center items-center max-w-80 w-full min-h-screen",
				props.children && "min-h-full",
				props.className,
			)}
		>
			<Spinner />
		</div>
	);
}
