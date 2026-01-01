import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { Map, Placemark, YMaps, type YMapsProps } from "react-yandex-maps";

type Coordinates = [number, number];

interface CommonMapProps {
	width: string | number;
	height: string | number;
	center: Coordinates;
	placeMark?: Coordinates;
	isSelectable?: boolean;
	setLocation?: (coords: Coordinates) => void;
}

interface YMapInstance {
	controls: {
		add(control: string, options?: ControlOptions): void;
		remove(control: string): void;
	};
}

interface ControlOptions {
	size?: "small" | "large" | "auto";
	float?: "left" | "right" | "none";
	position?: {
		top?: string | number;
		right?: string | number;
		bottom?: string | number;
		left?: string | number;
	};
}

const CommonMap: React.FC<CommonMapProps> = ({
	width,
	height,
	center,
	placeMark,
	isSelectable = false,
	setLocation,
}) => {
	const [markCoord, setMarkCoord] = useState<Coordinates | null>(null);
	const [mapInstance, setMapInstance] = useState<YMapInstance | null>(null);

	const onSelectLocation = (event: YMapsProps) => {
		if (!isSelectable || !setLocation) return;

		const coordinates = event.get("coords") as Coordinates;
		setMarkCoord(coordinates);
		setLocation(coordinates);
	};

	const handleMapInstance = useCallback((instance: YMapInstance | null) => {
		if (instance) {
			setMapInstance(instance);
		}
	}, []);

	useEffect(() => {
		if (mapInstance) {
			try {
				mapInstance.controls.remove("zoomControl");
				mapInstance.controls.remove("fullscreenControl");

				mapInstance.controls.add("zoomControl", {
					size: "small",
					position: {
						right: "10px",
						top: "100px",
					},
				});

				// Add fullscreen control
				mapInstance.controls.add("fullscreenControl", {
					position: {
						right: "10px",
						top: "200px",
					},
				});
			} catch (error) {
				console.error("Error adding map controls:", error);
			}
		}
	}, [mapInstance]);

	return (
		<YMaps query={{ apikey: "b9e0ee9d-bfd1-4044-b7df-e043795fd893" }}>
			<Map
				// @ts-expect-error
				instanceRef={handleMapInstance as unknown as React.RefObject<unknown>}
				defaultState={{
					center,
					zoom: 16,
				}}
				width={width}
				height={height}
				onClick={onSelectLocation}
				modules={["control.ZoomControl", "control.FullscreenControl"]}
			>
				{!isSelectable && placeMark && <Placemark geometry={placeMark} />}
				{isSelectable && markCoord && <Placemark geometry={markCoord} />}
			</Map>
		</YMaps>
	);
};

export default CommonMap;
