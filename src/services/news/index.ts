import type { ApiResponse } from "@/api-response";
import type { News, NewsListParams } from "@/types/news";
import { useQuery } from "@tanstack/react-query";
import { getHeaderLanguage } from "../../utils/get-accept-language";
import { apiConfig } from "../axios";

export class NewsAPI {
	public static async fetchNewsIdList(): Promise<ApiResponse<Array<string>>> {
		const response = await apiConfig.get("/news/idList");
		return response.data;
	}

	public useGetNewsIdList() {
		return useQuery<ApiResponse<Array<string>>>({
			queryKey: ["news-id-list"],
			queryFn: () => NewsAPI.fetchNewsIdList(),
			staleTime: 30 * 60 * 1000,
		});
	}

	public static async fetchNewsList(
		params: NewsListParams = {},
	): Promise<ApiResponse<{ object: Array<News>; totalElements: number }>> {
		console.log("Fetching news list with params:", params);
		console.log("Current language:", getHeaderLanguage());

		const response = await apiConfig.request({
			url: `/news/list/common?page=${params.page}&offset=${params.offset}`,
			method: "GET",
			headers: {
				language: getHeaderLanguage(),
			},
		});
		return response.data;
	}

	public useGetNewsList(params: NewsListParams = {}) {
		return useQuery<ApiResponse<{ object: Array<News>; totalElements: number }>>({
			queryKey: ["news-list", params.page, params.offset],
			queryFn: () => NewsAPI.fetchNewsList(params),
			staleTime: 5 * 60 * 1000,
		});
	}

	public static async fetchCommonNewsList(
		params: NewsListParams = {},
	): Promise<ApiResponse<{ object: Array<News> }>> {
		const response = await apiConfig.get("/news/list/common", { params });
		return response.data;
	}

	public useGetCommonNewsList(params: NewsListParams = {}) {
		return useQuery<ApiResponse<{ object: Array<News> }>>({
			queryKey: ["common-news-list", params.page, params.offset],
			queryFn: () => NewsAPI.fetchCommonNewsList(params),
			staleTime: 5 * 60 * 1000,
		});
	}

	public static async getUniqNews(params: { id: string }) {
		const response = await apiConfig.get("/news/get/common", { params });
		return response.data;
	}

	public useGetUniqNewsQuery(params: { id: string }) {
		return useQuery<ApiResponse<News>>({
			queryKey: ["news-uniq", params.id],
			queryFn: () => NewsAPI.getUniqNews(params),
			staleTime: 5 * 60 * 1000, // 5 minutes cache
			enabled: !!params.id,
		});
	}
}
