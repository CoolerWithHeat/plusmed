import { type ReactNode, Suspense } from "react";
import { Outlet } from "react-router";
import { FullScreenLoader } from "@/components/loader";

interface Props {
	readonly children?: ReactNode;
}

function SuspenseLayout(props: Props) {
	return (
		<Suspense fallback={<FullScreenLoader />}>
			{props.children ?? <Outlet />}
		</Suspense>
	);
}

export { SuspenseLayout };
