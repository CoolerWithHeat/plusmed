export type IClinicSlug = string[];

export type Clinic =  {
  id: number;
  name: string;
  address: string;
  phone: string;
  phoneAsList: string[];
  detail: string | null;
  direction: string | null;
  discount: string | null;
  locationLink: string | null;
  status: boolean;
  landmark: string | null;
  mode: string;
  url: string | null;
  meta_title: string;
  meta_description: string;
  slug: string;
  description: string;
  distance: number | null;
  duration: number | null;
  partner: boolean;
  lastUpdatedDate: string;
  heading: string | null;
  email: string | null;
  inn: string | null;
  ogrn: string | null;
  legalName: string | null;
  logoUrl: string | null;
  organizationType: string | null;
  locationCoordinates: [number | null, number | null];
}
