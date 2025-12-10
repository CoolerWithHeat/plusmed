import {
	motion,
	type Transition,
	type UseInViewOptions,
	useInView,
	type Variant,
} from "framer-motion";
import type React from "react";
import { type ReactNode, useRef, useState } from "react";

export type InViewProps = {
	children: ReactNode;
	variants?: {
		hidden: Variant;
		visible: Variant;
	};
	transition?: Transition;
	viewOptions?: UseInViewOptions;
	as?: React.ElementType;
	once?: boolean;
	layout?: boolean;
	className?: string;
};

const defaultVariants = {
	hidden: { opacity: 0 },
	visible: { opacity: 1 },
};

export function InView({
	children,
	variants = defaultVariants,
	transition,
	viewOptions,
	as = "div",
	once,
	layout,
	className,
}: InViewProps) {
	const ref = useRef(null);
	const isInView = useInView(ref, viewOptions);

	const [isViewed, setIsViewed] = useState(false);

	const MotionComponent = motion[as as keyof typeof motion] as typeof as;

	return (
		<MotionComponent
			ref={ref}
			initial="hidden"
			onAnimationComplete={() => {
				if (once) setIsViewed(true);
			}}
			animate={isInView || isViewed ? "visible" : "hidden"}
			variants={variants}
			transition={transition}
			layout={layout}
			className={className}
		>
			{children}
		</MotionComponent>
	);
}
