 export interface IDevice {
  tokenDate: string; 
  country: string;
  appVersion: string | null;
  hardwareInfo: string | null;
  city: string;
  ip: string;
  browser: string;
  userAgent: string;
  clientOS: string | null;
  id: number;
};