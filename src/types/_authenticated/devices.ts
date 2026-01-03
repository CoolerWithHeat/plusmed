import type { ClientFetcherEnum } from "../../enums/client-fetcher-type";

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
}

export interface IDeviceCheckRes {
	platform: ClientFetcherEnum;
	appVersion: string;
	hardwareInfo: string;
	clientOS: string;
	userAgent: string;
	verified: boolean;
	deleted: boolean;
}
