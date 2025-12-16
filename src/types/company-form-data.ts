/** @format */

export interface CompanyFormData {
  organizationType: string;
  name: string;
  heading?: string;
  address: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
  mode: "online" | "offline" | "hybrid" | string;
  phone: string;
  email: string;
  inn?: string;
  ogrn?: string;
  legalName?: string;
  detail?: string;
  logo?: File;
}
