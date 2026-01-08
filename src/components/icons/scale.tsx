import type { SVGProps } from "react";

interface ChatIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const ScaleIcon = ({
	width = 24,
	height = 24,
	className,
	...props
}: ChatIcon) => {
	const useGradient = !className || !className.includes("text-");

	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			{...props}
		>
			{useGradient && (
				<defs>
					<linearGradient
						id="gradient-scale"
						gradientTransform="rotate(282.61)"
						x1="-9.16%"
						y1="0%"
						x2="110.7%"
						y2="100%"
					>
						<stop offset="0%" stopColor="#E90D33" />
						<stop offset="100%" stopColor="#FF6C85" />
					</linearGradient>
				</defs>
			)}
			<path
				d="M17.2502 1.5H6.75024C5.35831 1.50149 4.02382 2.05509 3.03958 3.03933C2.05533 4.02358 1.50173 5.35807 1.50024 6.75V17.25C1.50173 18.6419 2.05533 19.9764 3.03958 20.9607C4.02382 21.9449 5.35831 22.4985 6.75024 22.5H17.2502C18.6422 22.4985 19.9767 21.9449 20.9609 20.9607C21.9452 19.9764 22.4988 18.6419 22.5002 17.25V6.75C22.4988 5.35807 21.9452 4.02358 20.9609 3.03933C19.9767 2.05509 18.6422 1.50149 17.2502 1.5ZM18.9476 9.84375L17.3857 11.6817C17.2021 11.8994 16.9733 12.0744 16.7151 12.1946C16.4569 12.3147 16.1756 12.3771 15.8909 12.3773C15.5215 12.3769 15.1597 12.2733 14.846 12.0783C14.1795 11.6667 13.1445 11.1759 12.0012 11.1759C10.8579 11.1759 9.8229 11.6667 9.15634 12.0783C8.75604 12.3291 8.27872 12.427 7.81201 12.3542C7.34531 12.2813 6.92054 12.0426 6.61571 11.6817L5.0529 9.84375C4.65202 9.37547 4.4497 8.76923 4.48901 8.15404C4.52832 7.53886 4.80615 6.9633 5.26337 6.54984C6.56837 5.36156 8.79634 3.945 12.0002 3.945C15.2042 3.945 17.4321 5.36156 18.7371 6.54984C19.1943 6.9633 19.4722 7.53886 19.5115 8.15404C19.5508 8.76923 19.3485 9.37547 18.9476 9.84375Z"
				fill={useGradient ? "url(#gradient-scale)" : "currentColor"}
			/>
		</svg>
	);
};

export default ScaleIcon;
