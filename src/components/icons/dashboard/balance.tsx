import type { SVGProps } from "react";

interface DashboardBalanceIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const DashboardBalanceIcon = ({
	width = 20,
	height = 20,
	...props
}: DashboardBalanceIcon) => {
	return (
		<div>
			<svg
				width={width}
				height={height}
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				{...props}
			>
				<rect
					x="18.3333"
					y="2.5"
					width="15"
					height="16.6667"
					rx="4"
					transform="rotate(90 18.3333 2.5)"
					stroke="currentColor"
					stroke-width="1.5"
				/>
				<circle cx="5.00008" cy="14.1673" r="0.833333" fill="currentColor" />
				<path
					d="M1.66659 5.83398L18.3333 5.83398L18.3333 9.16732L1.66659 9.16732L1.66659 5.83398Z"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</div>
	);
};

export default DashboardBalanceIcon;
