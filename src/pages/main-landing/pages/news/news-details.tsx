import { MoveRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { NewsAPI } from "@/services/news";

const { useGetNewsList } = new NewsAPI();

export default function NewsDetails() {
	const { t } = useTranslation();
	const { id } = useParams<{ id: string }>() as { id: string };

	const { page, take } = usePagination();

	const { data } = useGetNewsList({
		offset: Number(take),
		page: Number(page),
	});

	const newsItem = useMemo(() => {
		if (!data?.data?.object) return null;
		return data.data.object.find((news) => news.id === Number(id)) || null;
	}, [data, id]);

	console.log(data?.data?.object);

	const htmlContent = newsItem?.body;

	return (
		<PageWrapper className="min-h-screen bg-background">
			<div className="container mx-auto">
				<div className="*:my-2">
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
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								{newsItem?.title}
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</div>

				<h1 className="text-4xl font-bold text-[oklch(0.4_0.15_265)] mb-8 text-center">
					{newsItem?.content}
				</h1>

				<div className="grid md:grid-cols-2 gap-8 items-start">
					<div className="relative aspect-[4/3] overflow-hidden rounded-lg">
						<img
							src={newsItem?.imageUrl || "/placeholder.svg"}
							alt={newsItem?.title || "Yangilik rasmi"}
							className="object-cover"
						/>
					</div>
					<div className="space-y-6">
						<div>
							<h2 className="text-xl font-semibold mb-4">{newsItem?.title}</h2>
							<p className="text-muted-foreground leading-relaxed whitespace-pre-line">
								{newsItem?.content}
							</p>
						</div>

						<div dangerouslySetInnerHTML={{ __html: htmlContent as string }} />
					</div>
				</div>
			</div>
		</PageWrapper>
	);
}
