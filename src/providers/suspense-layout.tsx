import { cn } from "@/lib/utils";
import { Suspense, type ReactNode } from "react";
import { Outlet } from "react-router";
import { Spinner } from "../components/ui";

interface Props {
	readonly children?: ReactNode;
}

function SuspenseLayout(props: Props) {
	return (
		<Suspense
			fallback={
				<div
					className={cn(
						"p-5 flex flex-col m-auto justify-center items-center max-w-80 w-full min-h-screen",
						props.children && "min-h-full",
					)}
				>
					<Spinner />
				</div>
			}
		>
			{props.children ?? <Outlet />}
		</Suspense>
	);
}

export { SuspenseLayout };
