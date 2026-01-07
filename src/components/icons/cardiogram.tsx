import type { SVGProps } from "react";

interface ChatIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const CardiogramIcon = ({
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
						id="gradient-cardiogram"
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
				d="M13.376 15.416C13.5151 15.6247 13.7492 15.75 14 15.75C14.2508 15.75 14.4849 15.6247 14.624 15.416L16.4014 12.75H20.5674C20.5177 12.8078 20.4673 12.8658 20.415 12.9219L13.5303 20.3193C12.6852 21.2272 11.3148 21.2272 10.4697 20.3193L3.58398 12.9219C3.5318 12.8658 3.48222 12.8077 3.43262 12.75H8C8.25075 12.75 8.48493 12.6247 8.62402 12.416L10 10.3525L13.376 15.416ZM12.7646 4.70215C14.8772 2.43255 18.3024 2.43279 20.415 4.70215C22.0631 6.47277 22.4262 9.10195 21.5029 11.25H16C15.7493 11.25 15.5151 11.3754 15.376 11.584L14 13.6484L10.624 8.58398C10.4849 8.37537 10.2507 8.25001 10 8.25C9.74927 8.25 9.51508 8.37538 9.37598 8.58398L7.59863 11.25H2.49707C1.5738 9.10198 1.93599 6.47278 3.58398 4.70215C5.69661 2.43243 9.12273 2.43243 11.2354 4.70215L12 5.52441L12.7646 4.70215Z"
				fill={useGradient ? "url(#gradient-cardiogram)" : "currentColor"}
			/>
		</svg>
	);
};

export default CardiogramIcon;
