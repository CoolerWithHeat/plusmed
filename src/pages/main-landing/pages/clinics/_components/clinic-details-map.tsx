import CommonMap from "@/components/common/maps/common-map";
import { mapConfig } from "@/config/map-config";
import type { Clinic } from "@/types/clinic";

interface ClinicDetailsMapProps {
  clinicInfo: Clinic;
}

export default function ClincDetailsMap({ clinicInfo }: ClinicDetailsMapProps) {
  const getCoordination = () => {
    if (
      !clinicInfo?.locationCoordinates ||
      (clinicInfo.locationCoordinates as number[]).length === 0
    ) {
      return mapConfig.officeCoordinates;
    } else {
      return [
        clinicInfo?.locationCoordinates[0],
        clinicInfo?.locationCoordinates[1],
      ];
    }
  };

  return (
    <CommonMap
      width="100%"
      height="400px"
      center={getCoordination() as Array<number>}
      placeMark={getCoordination() as Array<number>}
    />
  );
}
