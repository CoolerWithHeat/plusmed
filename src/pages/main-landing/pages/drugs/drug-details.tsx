import { AxiosError } from "axios";
import { HomeIcon, MoveRight, Pill, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  Card,
  CarouselItem,
} from "@/components";
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel";
import DragCard from "@/components/common/drug-card";
import PageWrapper from "@/components/common/page-wrapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { DrugsAPI } from "@/services/drugs";
import type { DrugCategoriesData, DrugCategoryItem, DrugCategoryKey } from ".";
import DrugCategories from "./_components/drug-categories";
import { DrugCategoriesDrawer } from "./_components/drug-categories-drawer";
import { RefinerDrawer } from "./_components/refiner";

const { useFetchDrugsList, useGetDrugCategories } = new DrugsAPI();

export default function DrugDetails() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const { queryParams } = useQueryParamUtils();

  const [querySearch, setQuerySearch] = useState<string>(queryParams.search);

  const { take, page } = usePagination();

  const { data, error, mutateAsync, isPending } = useFetchDrugsList();
  const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
    querySearch,
    500,
    { leading: false }
  );

  useEffect(() => {
    mutateAsync({
      categorySlug: queryParams.search ? "" : slug,
      name: debouncedSearchQuery || queryParams.search,
      sort: queryParams.sort as "1" | "2",
      producerCompany: queryParams.producerCompany,
      producerCountry: queryParams.producerCountry,
      limit: take || initialPaginationParams.pageSize,
      page: page || initialPaginationParams.page,
    });
  }, [slug, mutateAsync, debouncedSearchQuery, queryParams, page, take]);

  const { data: categories, error: cError } = useGetDrugCategories();

  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  if ((cError as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }
  const drugData = categories?.data as DrugCategoriesData | undefined;
  const { for_what, from_what, how_works } = drugData ?? {};

  const categoriesList = useMemo(
    () => [...(for_what ?? []), ...(from_what ?? []), ...(how_works ?? [])],
    [for_what, from_what, how_works]
  );

  const currentCategory = useMemo(() => {
    const categoryItem = categoriesList.find((item) => item.slug === slug);
    return categoryItem?.name ?? "";
  }, [categoriesList, slug]);

  const sections: { key: DrugCategoryKey; title: string }[] = [
    { key: "for_what", title: t("landing-parts.pages.drugs.label1") },
    { key: "from_what", title: t("landing-parts.pages.drugs.label2") },
    { key: "how_works", title: t("landing-parts.pages.drugs.label3") },
  ];

  const onChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value.trim().length) {
      setQuerySearch("");
    }
    setQuerySearch(value);
  };

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  function handleSearchSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    setQuerySearch("");
    cancelDebouncedSearch();
  }

  if (isPending) {
    return (
      <PageWrapper className="min-h-screen bg-background space-y-4">
        <div className="container mx-auto space-y-4 ">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList className="flex-nowrap">
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/medicines">
                    {t("navigationLinks.medicines")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="h-5 w-56 bg-gray-200 dark:bg-gray-600 rounded-md py-4" />
          </div>
          <form className="flex items-center justify-between w-full">
            <InputGroup
              variant="filled"
              aria-disabled={true}
              className="w-fit max-w-full"
            >
              <InputGroupInput
                disabled={false}
                variant="filled"
                placeholder={
                  t("landing-parts.pages.drugs.searchTitle") ||
                  "Shifokor qidirish"
                }
                value={querySearch}
                onChange={onChangeValue}
                onKeyDown={handleKeyDown}
              />
              <InputGroupAddon aria-disabled={true}>
                <Search className="cursor-not-allowed" />
              </InputGroupAddon>
            </InputGroup>
            <RefinerDrawer isLoading={false} />
          </form>

          <div className="grid grid-cols-7 items-start gap-4">
            <Card className="col-span-12 md:col-span-7 lg:col-span-5 rounded-full overflow-x-auto flex flex-row px-5 py-3 lg:hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div
                  className="h-3 w-[120px] bg-gray-200 dark:bg-gray-600 rounded-sm py-2 sm:py-2 px-10"
                  key={idx}
                />
              ))}
            </Card>
            <div className="col-span-12 md:col-span-7 lg:col-span-5">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {Array.from({ length: 18 }).map((_, idx) => (
                  <Card
                    key={idx}
                    className="h-[150px] grid p-2 py-0 sm:py-2 items-center border col-span-1 grid-cols-7 sm:grid-cols-7 lg:grid-cols-7"
                  >
                    <div
                      className={cn(
                        "col-span-2 h-25 w-25 bg-gray-200 dark:bg-gray-600 rounded-md p-12",
                        "sm:col-span-1 md:col-span-2"
                      )}
                    />
                    <div className="col-span-5 space-y-2 ml-2">
                      <div className="h-4 w-56 sm:w-48 bg-gray-200 dark:bg-gray-600 rounded-sm py-3 mb-3 sm:mb-2" />
                      <div className="h-3 w-56 sm:w-48 bg-gray-200 dark:bg-gray-600 rounded-sm py-1 sm:py-2" />
                      <div className="h-3 w-56 sm:w-48 bg-gray-200 dark:bg-gray-600 rounded-sm py-1 sm:py-2" />
                      <div className="h-3 w-56 sm:w-48 bg-gray-200 dark:bg-gray-600 rounded-sm py-1 sm:py-2" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            <div className="hidden lg:block md:col-span-2 border  h-[97.5vh] overflow-y-auto rounded-lg mb-10">
              <div className="sticky top-0 px-4 space-y-4">
                <div className="h-5 w-25 bg-gray-200 dark:bg-gray-600 rounded-md py-4 mt-5" />
                {Array.from({ length: 25 }).map((_, idx) => (
                  <div
                    className="h-3 w-25 bg-gray-200 dark:bg-gray-600 rounded-md py-2"
                    key={idx}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="min-h-screen bg-background space-y-4">
      <div className="container mx-auto space-y-4 py-8">
        <div className="flex flex-col gap-4">
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap">
              <BreadcrumbLink href="/">
                <span className="hidden md:inline-block">
                  {t("navigationLinks.home")}
                </span>
                <HomeIcon className="inline-block md:hidden size-4" />
              </BreadcrumbLink>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/medicines">
                  {t("navigationLinks.medicines")}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground line-clamp-1">
                {currentCategory}
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1
            className={"text-foreground text-xl font-semibold font-montserrat "}
          >
            {currentCategory}
          </h1>
        </div>
        <form className="flex items-center justify-between gap-2 w-full">
          <InputGroup
            variant="filled"
            aria-disabled={true}
            className="w-fit max-w-full"
          >
            <InputGroupInput
              disabled={false}
              variant="filled"
              placeholder={
                t("landing-parts.pages.drugs.searchTitle") ||
                "Shifokor qidirish"
              }
              value={querySearch}
              onChange={onChangeValue}
              onKeyDown={handleKeyDown}
            />
            <InputGroupAddon aria-disabled={true}>
              <Search className="cursor-not-allowed" />
            </InputGroupAddon>
          </InputGroup>
          <div className="flex justify-end items-center gap-3 flex-shrink-0">
            <DrugCategoriesDrawer
              categories={drugData as DrugCategoriesData}
              sections={sections}
            />
            <RefinerDrawer isLoading={false} />
          </div>
        </form>

        <div className="grid grid-cols-7 items-start gap-4">
          <div className="col-span-12 md:col-span-7 lg:col-span-5">
            {data?.data?.object?.length === 0 ? (
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon icon={<Pill className="size-6" />} />
                <EmptyPlaceholder.Title>
                  {t("landing-parts.pages.drugs.no-drugs")}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {t("landing-parts.pages.drugs.no-drugs-description")}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {data?.data?.object?.map((drug) => (
                    <DragCard
                      data={drug}
                      key={drug.id}
                      variant="row"
                      category={slug as string}
                    />
                  ))}
                </div>
                <RatePagination total={data?.data?.object?.length} />
              </>
            )}
          </div>
          <div className="hidden lg:block md:col-span-2 border h-[97.5vh] overflow-y-auto overflow-x-hidden rounded-lg">
            <div className="px-4">
              <DrugCategories
                title={sections[0].title}
                categories={drugData?.for_what as DrugCategoryItem[]}
              />
              <DrugCategories
                title={sections[1].title}
                categories={drugData?.from_what as DrugCategoryItem[]}
              />
              <DrugCategories
                title={sections[2].title}
                categories={drugData?.how_works as DrugCategoryItem[]}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full px-10">
        <h1
          className={"text-foreground text-xl font-semibold font-montserrat "}
        >
          {t("landing-parts.pages.drugs.newDrugs")}
        </h1>
        {!data?.data?.object || data?.data?.object?.length === 0 ? (
          <EmptyPlaceholder className="h-[300px]">
            <EmptyPlaceholder.Icon icon={<Pill className="size-6" />} />
            <EmptyPlaceholder.Title>
              {t("landing-parts.pages.drugs.no-new-drugs")}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {t("landing-parts.pages.drugs.no-new-drugs-description")}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <AutoInfiniteCarousel
            dataLength={data?.data?.object?.length || 0}
            className={{ content: "py-8" }}
          >
            {data?.data?.object?.slice(0, 20)?.map((drug) => (
              <CarouselItem
                key={drug.id}
                className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6 space-x-0"
              >
                <DragCard
                  data={drug}
                  key={drug.id}
                  variant="col"
                  category={slug as string}
                />
              </CarouselItem>
            ))}
          </AutoInfiniteCarousel>
        )}
      </div>
    </PageWrapper>
  );
}
