/* eslint-disable react-hooks/rules-of-hooks */
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse, PaginatedResponse } from "@/api-response";
import type { Doctor, GetDoctorsResponse } from "@/types/doctor";
import { formatToYYYYMMDD } from "@/utils/date-format";
import { getAuthToken } from "@/utils/token-service";
import { apiConfig } from "../axios";

interface IFetchDoctorsBySearchParams {
	date: string;
	experience: number;
	isOnline: boolean | null;
	maxFee: number | null;
	minFee: number | null;
	name: string;
	page: string | number;
	pageSize: string | number;
	rating: number;
	sort: number;
	specialityCode: Array<string>;
}

interface IFetchDoctorsFindOne {
	id: string;
	date: string;
}

interface IFetchDoctorFeedbacksParams {
	doctorId: number;
	page: string;
	size: string;
	isPublic: boolean;
	rating?: number;
}

interface DoctorFeedbackRaw {
	id?: number;
	patient_name: string;
	feedback_text: string;
	rating: number;
	createdDate: string;
}

interface DoctorFeedbacksApiResponse {
	count: number;
	feedbacks: DoctorFeedbackRaw[];
}

export interface DoctorFeedback {
	id: number;
	patientName: string;
	comment: string;
	rating: number;
	createdDate: string;
}

export interface DoctorFeedbacksResponse {
	feedbacks: DoctorFeedback[];
	totalElements: number;
}

interface DoctorAvailabilityParams {
	doctorId: string;
	date: string;
}

export interface TariffCard {
	id: number;
	name: string;
	timeName: string;
	description: string;
	price: number;
	duration: number;
}

export class DoctorsAPI {
	public static async fetchDoctors(
		params: Partial<IFetchDoctorsBySearchParams>,
	): Promise<GetDoctorsResponse> {
		const response = await apiConfig.post(`/common/searchDoctor`, params);
		return response.data;
	}

	public useFetchDoctorsByFilter() {
		return useMutation({
			mutationKey: ["doctors-get-all"],
			mutationFn: (params: Partial<IFetchDoctorsBySearchParams>) =>
				DoctorsAPI.fetchDoctors(params),
		});
	}

	public useFetchDoctorsByFilterInfiniteScroll(
		filters: Partial<IFetchDoctorsBySearchParams>,
	) {
		return useInfiniteQuery({
			queryKey: ["doctors-get-all-infinite", filters],
			queryFn: ({ pageParam }) => {
				return DoctorsAPI.fetchDoctors({
					...filters,
					page: pageParam,
				});
			},
			getNextPageParam: (lastPage, allPages) => {
				const currentPage = allPages.length;
				const totalPages: number = lastPage.totalPages || 1;

				if (currentPage < totalPages) {
					return currentPage + 1;
				}

				return null;
			},
			initialPageParam: 1,
		});
	}

	public static async getDoctorInfo(
		params: IFetchDoctorsFindOne,
	): Promise<ApiResponse<Doctor>> {
		const response = await apiConfig.get(`/common/getDoctor`, { params });
		return response.data;
	}

	public useFetchDoctorInfo(params: IFetchDoctorsFindOne) {
		return useQuery<ApiResponse<Doctor>>({
			queryKey: ["doctor-info", params],
			enabled: !!params.id,
			queryFn: () => DoctorsAPI.getDoctorInfo(params),
		});
	}

	public static async getDoctorFeedbacks(
		params: IFetchDoctorFeedbacksParams,
	): Promise<DoctorFeedbacksResponse> {
		const response = await apiConfig.post("/patient/getDoctorFeedbacks", params);
		const apiData: DoctorFeedbacksApiResponse = response.data?.data;

		if (!apiData) {
			return { feedbacks: [], totalElements: 0 };
		}

		return {
			feedbacks: apiData.feedbacks.map((feedback, index) => ({
				id: feedback.id || index,
				patientName: feedback.patient_name,
				comment: feedback.feedback_text,
				rating: feedback.rating,
				createdDate: feedback.createdDate,
			})),
			totalElements: apiData.count,
		};
	}

	public useFetchDoctorFeedbacks(params: IFetchDoctorFeedbacksParams) {
		return useQuery<DoctorFeedbacksResponse>({
			queryKey: ["doctor-feedbacks", params],
			enabled: !!params.doctorId,
			queryFn: () => DoctorsAPI.getDoctorFeedbacks(params),
		});
	}

	public static async submitDoctorRating(params: {
		doctorId: number;
		rating: number;
		comment?: string;
	}): Promise<void> {
		await apiConfig.post("/patient/submitFeedback", params);
	}

	public useSubmitDoctorRating() {
		return useMutation({
			mutationKey: ["submit-doctor-rating"],
			mutationFn: (params: {
				doctorId: number;
				rating: number;
				comment?: string;
			}) => DoctorsAPI.submitDoctorRating(params),
		});
	}

	public static async getDoctorAvailability(params: DoctorAvailabilityParams) {
		const selectedDate = formatToYYYYMMDD(params.date);
		const response = await apiConfig.get("/patient/availability", {
			params: { ...params, date: selectedDate },
		});
		return response.data;
	}

	public useFetchDoctorAvailability(params: DoctorAvailabilityParams) {
		return useQuery({
			queryKey: ["doctor-availability", { params }],
			queryFn: () => DoctorsAPI.getDoctorAvailability(params),
		});
	}

	public static async getDoctorDefinitionsList(params: {
		specialityCode: string[];
	}) {
		const response = await apiConfig.post(
			"/common/getDoctorsDefinitionsList",
			params,
		);
		return response.data;
	}

	public static async getTariffCards(
		doctorId: string | number,
	): Promise<ApiResponse<unknown>> {
		const response = await apiConfig.get(`/doctor/getDoctorDefinitionList`, {
			params: { doctorId },
		});
		return response.data;
	}

	public useFetchTariffCards(doctorId: string | number) {
		return useQuery({
			queryKey: ["doctor-tariff-cards", doctorId],
			enabled:
				doctorId !== undefined &&
				doctorId !== null &&
				doctorId !== "" &&
				!!getAuthToken(),
			queryFn: () => DoctorsAPI.getTariffCards(doctorId),
		});
	}

	public static async getFavouriteDoctors(): Promise<Doctor[]> {
		const params = {
			page: 1,
			pageSize: 500,
			isFavourite: true,
		};

		const response = await apiConfig.post(`/common/searchDoctor`, params);
		return response.data?.doctorList || [];
	}

	public useFetchFavouriteDoctors() {
		return useQuery({
			queryKey: ["favourite-doctors"],
			queryFn: () => DoctorsAPI.getFavouriteDoctors(),
		});
	}

	public static async getLeaders(
		pageSize = 10,
		page = 1,
	): Promise<PaginatedResponse<Doctor>> {
		const response = await apiConfig.get(
			`/doctor/getLeaders?size=${pageSize}&page=${page}`,
		);
		return response.data;
	}

	public useFetchLeaders(pageSize = 10, page = 1, enabled = true) {
		return useQuery({
			queryKey: ["leader-doctors", pageSize, page],
			queryFn: () => DoctorsAPI.getLeaders(pageSize, page),
			enabled: enabled,
		});
	}

	public static async getMyDoctors() {
		const response = await apiConfig.get("/patient/getDoctors");
		return response.data;
	}

	public useGetMyDoctors() {
		return useQuery({
			queryKey: ["get-myDoctors"],
			queryFn: () => DoctorsAPI.getMyDoctors(),
		});
	}
}
