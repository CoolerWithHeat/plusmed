import { ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { NewsAPI } from "@/services/news";

const { useGetNewsList } = new NewsAPI();

export default function NewsDetails() {
	const { id } = useParams<{ id: string }>() as { id: string };

	const { page, take } = usePagination();

	const { data } = useGetNewsList({
		offset: Number(take),
		page: Number(page),
	});

	const newsItem = useMemo(() => {
		if (!data || !data.data?.object) return null;
		return data.data.object.find((news) => news.id === Number(id)) || null;
	}, [data, id]);

	const htmlContent = newsItem?.body;

	return (
		<PageWrapper className="min-h-screen bg-background">
			<div className="container mx-auto">
				<nav className="flex items-center gap-2 text-sm mb-8 text-muted-foreground">
					<Link to="/" className="hover:text-foreground transition-colors">
						Bosh sahifa
					</Link>
					<ChevronRight className="h-4 w-4" />
					<Link to="/" className="hover:text-foreground transition-colors">
						Yangiliklar
					</Link>
					<ChevronRight className="h-4 w-4" />
					<span className="text-foreground">{newsItem?.title}</span>
				</nav>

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
