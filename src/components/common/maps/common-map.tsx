import React, { useState } from "react";
import { Map, Placemark, YMaps } from "react-yandex-maps";

type Coordinates = [number, number];

interface CommonMapProps {
  width: string | number;              // e.g., "100%" or 500
  height: string | number;             // e.g., "400px" or 400
  center: Array<number>;                 // map center
  placeMark?: Array<number>;             // placemark for non-selectable mode
  isSelectable?: boolean;              // enable selecting coordinates by click
  setLocation?: (coords: Coordinates) => void; // callback for selected coordinates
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
    if (isSelectable && setLocation) {
      const coordinates: Coordinates = event.get("coords") as Coordinates;
      setMarkCoord(coordinates);
      setLocation(coordinates);
    }
  };

  return (
    <YMaps>
      <Map
        defaultState={{
          center: center,
          zoom: 16,
          controls: ["zoomControl", "fullscreenControl"],
        }}
        modules={["control.ZoomControl", "control.FullscreenControl"]}
        width={width}
        height={height}
        onClick={onSelectLocation}
      >
        {!isSelectable && placeMark && <Placemark defaultGeometry={placeMark} />}
        {isSelectable && markCoord && <Placemark geometry={markCoord} key={markCoord.join(",")} />}
      </Map>
    </YMaps>
  );
};

export default CommonMap;
