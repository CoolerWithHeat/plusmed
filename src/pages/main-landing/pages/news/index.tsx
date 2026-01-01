import { AxiosError } from "axios";
import { MoveRight, Newspaper } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { FullScreenLoader } from "@/components/loader";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { NewsAPI } from "@/services/news";

const { useGetNewsList } = new NewsAPI();

export default function NewsPage() {
  const { t } = useTranslation();
  const { page, take } = usePagination();

  const { data, isLoading, error } = useGetNewsList({
    offset: Number(take),
    page: Number(page),
  });

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  return (
    <PageWrapper className="my-7">
      <div className="container mx-auto  space-y-4 mb-20 ">
        <div className="">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/">
                  {t("navigationLinks.home")}
                </BreadcrumbLink>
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
        <h2 className="text-foreground text-xl font-semibold font-montserrat ">
          {t("navigationLinks.news")}
        </h2>

        {!data?.data?.object || data.data.object.length === 0 ? (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* News cards will be displayed here when implemented */}
            {data.data.object.map((news) => (
              <div
                key={news.id}
                className="overflow-hidden border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  {news.imageUrl && (
                    <img
                      src={news.imageUrl}
                      alt={news.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-sm leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
                    {news.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {new Date(news.createdDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
