import type { SVGProps } from "react";

interface FacebookIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const FacebookIcon = ({ width = 24, height = 24, ...props }: FacebookIcon) => {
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
				fillRule="evenodd"
				clipRule="evenodd"
				d="M22.5005 12.0645C22.5005 6.26602 17.7989 1.56445 12.0005 1.56445C6.20205 1.56445 1.50049 6.26602 1.50049 12.0645C1.50049 17.3051 5.33955 21.649 10.3599 22.4374V15.1006H7.69314V12.0645H10.3599V9.75117C10.3599 7.12008 11.9278 5.66555 14.326 5.66555C15.4749 5.66555 16.6767 5.87086 16.6767 5.87086V8.45508H15.3521C14.0485 8.45508 13.6406 9.26414 13.6406 10.0957V12.0645H16.5525L16.0875 15.1006H13.6411V22.4384C18.6614 21.6504 22.5005 17.3065 22.5005 12.0645Z"
				fill="#E90D33"
			/>
		</svg>
	);
};

export default FacebookIcon;
