import { FullScreenLoader } from "@/components/loader";
import { type ReactNode, Suspense } from "react";
import { Outlet } from "react-router";

interface Props {
	readonly children?: ReactNode;
}

function SuspenseLayout(props: Props) {
	return (
		<Suspense
			fallback={
				<FullScreenLoader />
			}
		>
			{props.children ?? <Outlet />}
		</Suspense>
	);
}

export { SuspenseLayout };

