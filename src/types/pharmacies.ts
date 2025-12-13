export type PharmacyLocation = {
    id: number;
    name: string;
    address: string;
    phone: string;
    landmark: string;
    mode: string;
    locationType: string | null;
    locationCoordinates: [number, number]; // Tuple for [latitude, longitude]
    phoneAsList: string[];
    status: boolean;
    slug: string;
    url: string;
    meta_title: string;
    meta_description: string;
    regionId: number;
    lastUpdatedDate: string; // Could also use Date type if parsing
    verify: boolean;
}