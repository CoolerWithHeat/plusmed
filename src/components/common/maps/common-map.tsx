import type React from "react";
import { useState } from "react";
import { Map, Placemark, YMaps } from "react-yandex-maps";

type Coordinates = [number, number];

interface CommonMapProps {
  width: string | number;
  height: string | number;
  center: Coordinates;
  placeMark?: Coordinates;
  isSelectable?: boolean;
  setLocation?: (coords: Coordinates) => void;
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

  const onSelectLocation = (event: any) => {
    if (!isSelectable || !setLocation) return;

    const coordinates = event.get("coords") as Coordinates;
    setMarkCoord(coordinates);
    setLocation(coordinates);
  };

  return (
    <YMaps query={{ apikey: "b9e0ee9d-bfd1-4044-b7df-e043795fd893" }}>
      <Map
        state={{
          center,
          zoom: 16,
        }}
        width={width}
        height={height}
        onClick={onSelectLocation}
        modules={["control.ZoomControl", "control.FullscreenControl"]}
        controls={["zoomControl", "fullscreenControl"]}
      >
        {!isSelectable && placeMark && (
          <Placemark geometry={placeMark} />
        )}

        {isSelectable && markCoord && (
          <Placemark geometry={markCoord} />
        )}
      </Map>
    </YMaps>
  );
};

export default CommonMap;
