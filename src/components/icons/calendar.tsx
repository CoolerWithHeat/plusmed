import type { SVGProps } from "react";

interface CalendarIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const CalendarIcon = ({ width = 28, height = 28, ...props }: CalendarIcon) => {
	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path
				d="M21 18C21 20.2091 19.2091 22 17 22H7C4.79086 22 3 20.2091 3 18V9.75H21V18ZM8 14C7.44772 14 7 14.4477 7 15C7 15.5523 7.44772 16 8 16C8.55228 16 9 15.5523 9 15C9 14.4477 8.55228 14 8 14ZM12 14C11.4477 14 11 14.4477 11 15C11 15.5523 11.4477 16 12 16C12.5523 16 13 15.5523 13 15C13 14.4477 12.5523 14 12 14ZM16 14C15.4477 14 15 14.4477 15 15C15 15.5523 15.4477 16 16 16C16.5523 16 17 15.5523 17 15C17 14.4477 16.5523 14 16 14ZM16 1.25C16.4142 1.25 16.75 1.58579 16.75 2V3.5H17C19.2091 3.5 21 5.29086 21 7.5V8.25H3V7.5C3 5.29086 4.79086 3.5 7 3.5H7.25V2C7.25 1.58579 7.58579 1.25 8 1.25C8.41421 1.25 8.75 1.58579 8.75 2V3.5H15.25V2C15.25 1.58579 15.5858 1.25 16 1.25Z"
				fill="#E90D33"
			/>
		</svg>
	);
};

export default CalendarIcon;
