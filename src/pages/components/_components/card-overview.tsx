/** @format */

interface ShowCaseProps {
	title: string;
	children: React.ReactNode;
	elementClassName?: string;
	titleClassName?: string;
	size?: 'sm' | 'md' | 'lg' 
}

export const Showcase = ({
	title,
	children,
	elementClassName,
	titleClassName,
}: ShowCaseProps) => (
	<div
		className={`border w-[30%] rounded-xl bg-card shadow-sm p-8 flex flex-col gap-5 items-center justify-center text-center`}
	>
		<h3 className={`text-xl font-semibold ${titleClassName}`}>{title}</h3>
		<div className={`flex justify-center ${elementClassName}`}>{children}</div>
	</div>
);
