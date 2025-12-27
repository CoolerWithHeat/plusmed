import CommonMap from "@/components/common/maps/common-map";
import { mapConfig } from "@/config/map-config";
import type { Clinic } from "@/types/clinic";

interface ClinicDetailsMapProps {
  clinicInfo: Clinic;
}

export default function ClinicDetailsMap({
  clinicInfo,
}: ClinicDetailsMapProps) {
  const getCoordination = () => {
    if (
      !clinicInfo?.locationCoordinates ||
      (clinicInfo.locationCoordinates as number[]).length === 0
    ) {
      return mapConfig.officeCoordinates;
    } else {
      return [
        clinicInfo.locationCoordinates[0],
        clinicInfo.locationCoordinates[1],
      ];
    }
  };

  const coordinates = getCoordination() as number[];

  return (
    <div className="rounded-lg overflow-hidden">
      <CommonMap
        width="100%"
        height="290px"
        center={coordinates}
        placeMark={coordinates}
      />
    </div>
  );
}
