import { AxiosError } from "axios";
import { MoveRight, Newspaper } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	Card,
	CardContent,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { RatePagination } from "@/components/ui/rate-pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { NewsAPI } from "@/services/news";
import { formatDateLocal } from "@/utils/date-format";

const { useGetNewsList } = new NewsAPI();

export default function NewsPage() {
	const { t } = useTranslation();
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

	if ((error as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}

	const hasNews = newsData?.data?.object && newsData.data.object.length > 0;

	return (
		<PageWrapper>
			<div className="container mx-auto py-8 space-y-4">
				<div className="">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/news">
									{t("navigationLinks.news")}
								</BreadcrumbLink>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</div>
				<h2 className="text-foreground text-xl font-semibold font-montserrat">
					{t("navigationLinks.news")}
				</h2>

				{!hasNews ? (
					<EmptyPlaceholder>
						<EmptyPlaceholder.Icon
							icon={<Newspaper className="w-8 h-8 text-muted-foreground" />}
						/>
						<EmptyPlaceholder.Title>
							{t("common.emptyStates.news.title")}
						</EmptyPlaceholder.Title>
						<EmptyPlaceholder.Description>
							{t("common.emptyStates.news.description")}
						</EmptyPlaceholder.Description>
					</EmptyPlaceholder>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
						{newsData.data.object.map((news) => (
							<Card
								onClick={() => navigate(`/news/${news.id}`)}
								key={news.id}
								className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer border border-border"
							>
								<div className="relative aspect-[4/3] overflow-hidden">
									<img
										src={news.imageUrl || "/placeholder.svg"}
										alt={news.title}
										style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
				)}
			</div>

			{hasNews && <RatePagination total={newsData?.totalPages as number} />}
		</PageWrapper>
	);
}
