/* eslint-disable react-hooks/rules-of-hooks */
import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import type { News, NewsListParams } from "@/types/news";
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
	): Promise<ApiResponse<Array<News>>> {
		const response = await apiConfig.get("/news/list", { params });
		return response.data;
	}

	public useGetNewsList(params: NewsListParams = {}) {
		return useQuery<ApiResponse<Array<News>>>({
			queryKey: ["news-list", params.page, params.offset],
			queryFn: () => NewsAPI.fetchNewsList(params),
			staleTime: 5 * 60 * 1000,
		});
	}

	public static async fetchCommonNewsList(
		params: NewsListParams = {},
	): Promise<ApiResponse<Array<News>>> {
		const response = await apiConfig.get("/news/list/common", { params });
		return response.data;
	}

	public useGetCommonNewsList(params: NewsListParams = {}) {
		return useQuery<ApiResponse<Array<News>>>({
			queryKey: ["common-news-list", params.page, params.offset],
			queryFn: () => NewsAPI.fetchCommonNewsList(params),
			staleTime: 5 * 60 * 1000,
		});
	}
}
