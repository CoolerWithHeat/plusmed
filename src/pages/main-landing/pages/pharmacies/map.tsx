import CommonMap from "@/components/common/maps/common-map";
import { mapConfig } from "@/config/map-config";
import type { PharmacyLocation } from "@/types/pharmacies";

interface MapProps {
	pharmacyInfo: PharmacyLocation;
}

export default function Map({ pharmacyInfo }: MapProps) {
	const getCoordination = () => {
		if (
			!pharmacyInfo?.locationCoordinates ||
			(pharmacyInfo.locationCoordinates as number[]).length === 0
		) {
			return mapConfig.officeCoordinates;
		} else {
			return [
				pharmacyInfo.locationCoordinates[0],
				pharmacyInfo.locationCoordinates[1],
			];
		}
	};

	const coordinates = getCoordination() as number[];

	return (
		<div className="w-full h-[270px] rounded-lg border border-[#aeadad80] overflow-hidden">
			<CommonMap 
				width="100%"
				height="270px"
				center={coordinates}
				placeMark={coordinates}
			/>
		</div>
	);
}
