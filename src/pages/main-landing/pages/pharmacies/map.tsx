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
			!Array.isArray(pharmacyInfo.locationCoordinates) ||
			pharmacyInfo.locationCoordinates.length < 2 ||
			typeof pharmacyInfo.locationCoordinates[0] !== "number" ||
			typeof pharmacyInfo.locationCoordinates[1] !== "number" ||
			Number.isNaN(pharmacyInfo.locationCoordinates[0]) ||
			Number.isNaN(pharmacyInfo.locationCoordinates[1]) ||
			pharmacyInfo.locationCoordinates[0] === 0 ||
			pharmacyInfo.locationCoordinates[1] === 0
		) {
			return mapConfig.officeCoordinates;
		}
		return [
			pharmacyInfo.locationCoordinates[0],
			pharmacyInfo.locationCoordinates[1],
		];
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
