import type { SVGProps } from "react";

interface DocumentsIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const DocumentsIcon = ({
	width = 20,
	height = 20,
	...props
}: DocumentsIcon) => {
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
					d="M6.66667 5.83268H10M6.66667 9.16602H13.3333M6.66667 12.4993H13.3333M4.16667 1.66602H15.8333C16.7538 1.66602 17.5 2.41221 17.5 3.33268V15.9613C17.5 17.1156 16.3549 17.9204 15.2688 17.5294L13.9673 17.0609C13.5607 16.9145 13.113 16.9318 12.7189 17.1092L10.6839 18.0249C10.249 18.2206 9.75101 18.2206 9.31606 18.0249L7.28115 17.1092C6.88699 16.9318 6.43934 16.9145 6.03267 17.0609L4.7312 17.5294C3.6451 17.9204 2.5 17.1156 2.5 15.9613V3.33268C2.5 2.41221 3.24619 1.66602 4.16667 1.66602Z"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
				/>
			</svg>
		</div>
	);
};

export default DocumentsIcon;
