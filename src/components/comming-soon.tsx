import { Telescope } from "lucide-react";

export function ComingSoon() {
	return (
		<div className="h-[calc(100vh-250px)] w-full">
			<div className="m-auto flex h-full w-full flex-col items-center justify-center gap-6">
				<Telescope size={40} />
				<h1 className="text-2xl leading-tight font-bold">Coming Soon!</h1>
				<p className="text-muted-foreground text-center text-sm">
					This page has not been created yet. <br />
					Stay tuned though!
				</p>
			</div>
		</div>
	);
}
