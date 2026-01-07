import type { SVGProps } from "react";

interface ChatIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const RuleIcon = ({
	width = 24,
	height = 24,
	className,
	...props
}: ChatIcon) => {
	const useGradient = !className || !className.includes("text-");

	return (
		<svg
			width={width ?? "24"}
			height={height ?? "24"}
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			{...props}
		>
			{useGradient && (
				<defs>
					<linearGradient
						id="gradient-rule"
						x1="0%"
						y1="0%"
						x2="100%"
						y2="100%"
						gradientTransform="rotate(282.61)"
					>
						<stop offset="0%" stopColor="#E90D33" />
						<stop offset="100%" stopColor="#FF6C85" />
					</linearGradient>
				</defs>
			)}
			<path
				fill={useGradient ? "url(#gradient-rule)" : "currentColor"}
				d="M15.1182 2.64551C15.9792 1.78467 17.3754 1.78458 18.2363 2.64551L21.3545 5.76367C22.2154 6.62465 22.2153 8.0208 21.3545 8.88184L20.3252 9.91016L18.7666 8.35156C18.4738 8.05885 17.9989 8.05887 17.7061 8.35156C17.4133 8.64442 17.4133 9.11925 17.7061 9.41211L19.2646 10.9717L17.207 13.0283L15.6484 11.4697C15.3556 11.177 14.8808 11.177 14.5879 11.4697C14.2952 11.7626 14.2952 12.2374 14.5879 12.5303L16.1465 14.0889L14.0889 16.1465L12.5303 14.5879C12.2374 14.2951 11.7626 14.295 11.4697 14.5879C11.177 14.8808 11.177 15.3556 11.4697 15.6484L13.0283 17.207L10.9717 19.2646L9.41211 17.7061C9.11921 17.4133 8.64441 17.4132 8.35156 17.7061C8.05896 17.9989 8.05888 18.4738 8.35156 18.7666L9.91016 20.3252L8.88184 21.3545C8.0208 22.2153 6.62465 22.2154 5.76367 21.3545L2.64551 18.2363C1.78458 17.3754 1.78467 15.9792 2.64551 15.1182L15.1182 2.64551Z"
			/>
		</svg>
	);
};

export default RuleIcon;
