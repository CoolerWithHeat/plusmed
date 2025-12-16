import type { SVGProps } from "react";

interface RecipeIcon extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
}

const RecipeIcon = ({ width = 20, height = 20, ...props }: RecipeIcon) => {
	return (
		<div>
			<svg
				width={width}
				height={height}
				viewBox="0 0 21 21"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				{...props}
			>
				<path
					d="M12.9443 16.3973L14.457 17.6073C14.8176 17.8958 15.3414 17.8493 15.6455 17.5018L18.1221 14.6713M4.31472 7.1244C5.40704 7.29357 6.62554 7.57481 7.76657 8.01605M10.3555 5.22479V18.1232C10.1487 18.1232 9.94202 18.0615 9.7659 17.9381C7.93323 16.6539 5.36124 16.0719 3.44686 15.8556C2.49941 15.7485 1.72583 14.9571 1.72583 13.9809V4.25983C1.72583 3.28369 2.49941 2.49251 3.44686 2.59957C5.36124 2.81589 7.93323 3.39785 9.7659 4.68205C10.1181 4.92886 10.5928 4.92886 10.945 4.68205C12.7777 3.39785 15.3497 2.81589 17.2641 2.59957C18.2115 2.49251 18.9851 3.28369 18.9851 4.25983V12.0824M4.31472 10.5763C4.86657 10.6617 5.45064 10.7758 6.04064 10.9246"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</div>
	);
};

export default RecipeIcon;
