import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import { RatePagination } from "@/components/ui/rate-pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { NewsAPI } from "@/services/news";
import { formatDateLocal } from "@/utils/date-format";

const { useGetNewsList } = new NewsAPI();

export default function NewsPage() {
	const { page, take } = usePagination();

	const navigate = useNavigate();

	const {
		data: newsData,
		isLoading,
		error,
	} = useGetNewsList({
		offset: Number(take),
		page: Number(page),
	});

	if (isLoading) {
		return <FullScreenLoader />;
	}

	if (error instanceof AxiosError) {
		throw new Error(error?.response?.data?.message || "An error occupted !");
	}

	return (
		<PageWrapper>
			<div className="container mx-auto">
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
					{newsData?.data?.object.map((news) => (
						<Card
							onClick={() => navigate(`/news/${news.id}`)}
							key={news.id}
							className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer border border-border"
						>
							<div className="relative aspect-[4/3] overflow-hidden">
								<img
									src={news.imageUrl || "/placeholder.svg"}
									alt={news.title}
									style={{ width: '100%', height: '100%', objectFit: 'cover' }}
								/>
							</div>
							<CardContent className="p-4">
								<h3 className="font-medium text-sm leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
									{news.title}
								</h3>
								<p className="text-xs text-muted-foreground">
									{formatDateLocal(news.createdDate as string)}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>

			<RatePagination total={newsData?.totalPages as number} />
		</PageWrapper>
	);
}
