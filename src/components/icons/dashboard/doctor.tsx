import type { SVGProps } from "react";

interface DoctorIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const DoctorIcon = ({ width = 20, height = 20, ...props }: DoctorIcon) => {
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
				<path
					d="M9.16675 1.66602V3.33268"
					stroke="currentColor"
					stroke-width="1.66667"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M4.16675 1.66602V3.33268"
					stroke="currentColor"
					stroke-width="1.66667"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M4.16675 2.5H3.33341C2.89139 2.5 2.46746 2.67559 2.1549 2.98816C1.84234 3.30072 1.66675 3.72464 1.66675 4.16667V7.5C1.66675 8.82608 2.19353 10.0979 3.13121 11.0355C4.0689 11.9732 5.34067 12.5 6.66675 12.5C7.99283 12.5 9.2646 11.9732 10.2023 11.0355C11.14 10.0979 11.6667 8.82608 11.6667 7.5V4.16667C11.6667 3.72464 11.4912 3.30072 11.1786 2.98816C10.866 2.67559 10.4421 2.5 10.0001 2.5H9.16675"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M6.66675 12.5C6.66675 13.8261 7.19353 15.0979 8.13121 16.0355C9.0689 16.9732 10.3407 17.5 11.6667 17.5C12.9928 17.5 14.2646 16.9732 15.2023 16.0355C16.14 15.0979 16.6667 13.8261 16.6667 12.5V10"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M16.6667 9.99935C17.5871 9.99935 18.3333 9.25316 18.3333 8.33268C18.3333 7.41221 17.5871 6.66602 16.6667 6.66602C15.7462 6.66602 15 7.41221 15 8.33268C15 9.25316 15.7462 9.99935 16.6667 9.99935Z"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</div>
	);
};

export default DoctorIcon;
