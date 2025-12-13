import type { SVGProps } from "react";

interface MenuIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const MenuIcon = ({ width = 32, height = 32, ...props }: MenuIcon) => {
	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 32 32"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path
				d="M9.33301 10.667H15.9997M9.33301 16.0003H22.6663M15.9997 21.3337H22.6663"
				stroke="#000D24"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</svg>
	);
};

export default MenuIcon;
