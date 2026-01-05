import {
  AlertCircleIcon,
  HomeIcon,
  Link as LinkIcon,
  MoveRight,
  Pill,
} from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import {
  Alert,
  AlertDescription,
  AlertTitle,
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
import { Badge } from "@/components/ui/badge";
import { initialPaginationParams } from "@/constants/pagination";
import { cn } from "@/lib/utils";
import { DrugsAPI } from "@/services/drugs";
import { formatDateLocal } from "@/utils/date-format";
import DrugInstructionAccordion from "./_components/drug-instruction-accordion";

const { useFetchDrugInfo, useFetchDrugsList, useGetNewDrugs } = new DrugsAPI();

function ProductDrugDetailPage() {
  const { t } = useTranslation();
  const { drugId, category } = useParams();

  const { data: drugInfo } = useFetchDrugInfo({ slug: drugId as string });

  const activeIngredientArr = drugInfo?.data.activeIngredient
    ?.trim()
    ?.split(", ");
  const { data: drugs, mutateAsync, isPending } = useFetchDrugsList();

  useEffect(() => {
    mutateAsync({
      categorySlug: category as string,
      limit: initialPaginationParams.pageSize,
      page: initialPaginationParams.page,
    });
  }, [drugId]);

  const { data: newDrugs } = useGetNewDrugs({ slug: category });

  // skeleton loader
  if (isPending) {
    return (
      <PageWrapper className="min-h-screen bg-background">
        <div className="container space-y-4 mx-auto py-8">
          <div className="flex flex-col gap-4">
            <Breadcrumb>
              <BreadcrumbList>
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
              </BreadcrumbList>
            </Breadcrumb>
            <div
              className={
                "flex flex-col items-center gap-2 md:flex-row justify-between"
              }
            >
              <div className="h-5 w-64 bg-gray-200 dark:bg-gray-600 rounded-md py-4" />
              <div className="h-3 w-48 bg-gray-200 dark:bg-gray-600 rounded-md py-3" />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-12 md:col-span-3 h-80 bg-gray-200 dark:bg-gray-600 rounded-lg" />
            <div className="col-span-12 md:col-span-9 space-y-4">
              <div className="h-5 w-96 md:w-64 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
              <div className="h-5 w-96 md:w-56 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
              <div className="h-5 w-96 md:w-72 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
              <div className="h-5 w-96 md:w-56 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
              <div className="h-5 w-96 md:w-60 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
              <div className="h-5 w-96 md:w-64 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
            </div>
          </div>
        </div>
        <div className="w-full px-10">
          <div className="h-5 w-56 bg-gray-200 dark:bg-gray-600 rounded-md py-4" />
          <AutoInfiniteCarousel dataLength={6}>
            {Array.from({ length: 10 })?.map((_, idx) => (
              <CarouselItem
                key={idx}
                className="pl-10 basis-full sm:basis-1/2 lg:basis-1/6"
              >
                <Card className="h-[13rem] col-span-1 flex flex-col p-4 items-center space-y-4">
                  <div className="w-20 h-20 bg-gray-200 dark:bg-gray-600 rounded-md py-4" />
                  <div className="space-y-2">
                    <div className="w-48 h-2 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
                    <div className="w-48 h-2 bg-gray-200 dark:bg-gray-600 rounded-md py-2" />
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </AutoInfiniteCarousel>
        </div>
      </PageWrapper>
    );
  }

  const instructions = drugInfo?.data?.instructions?.map(({ title, body }) => {
    const formatedBody = body?.replaceAll("\n", " ").trim();
    return { title, body: body ? formatedBody : null };
  });

  // main render picture
  return (
    <PageWrapper className="min-h-screen bg-background">
      <div className="container space-y-4 mx-auto py-8">
        <div className="flex flex-col gap-4">
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap">
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/">
                  <span className="hidden md:inline-block">
                    {t("navigationLinks.home")}
                  </span>
                  <HomeIcon className="inline-block md:hidden size-4" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink href="/medicines">
                  {t("navigationLinks.medicines")}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <MoveRight size={12} />
              <BreadcrumbItem className="text-sm text-foreground">
                <BreadcrumbLink
                  href={`/medicines/${category}`}
                  className="text-nowrap"
                >
                  {drugInfo?.data?.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div
            className={cn(
              "flex justify-between items-center",
              "flex-col md:flex-row"
            )}
          >
            <h1
              className={
                "text-foreground text-xl md:text-2xl font-semibold font-montserrat line-clamp-1"
              }
            >
              {drugInfo?.data?.name}
            </h1>
            <Badge variant={"secondary"} className="text-sm text-gray-500">
              {t("landing-parts.medicine.last-updated")}:{" "}
              {formatDateLocal(drugInfo?.data.lastUpdatedDate as string)}
            </Badge>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 md:col-span-3 h-80">
            <img
              src={drugInfo?.data?.imageUrl}
              alt={drugInfo?.data?.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="col-span-12 md:col-span-9">
            <ul className="space-y-2">
              <li className="flex items-center gap-x-2 justify-between md:justify-normal">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.category")}:{" "}
                </b>
                <span className="text-sm">{drugInfo?.data?.category}</span>
              </li>
              <li className="flex items-center gap-x-2 justify-between md:justify-normal">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.country")}:{" "}
                </b>
                <span className="text-sm">
                  {drugInfo?.data?.producerCountry}
                </span>
              </li>
              <li className="flex items-start gap-x-2 justify-between md:justify-normal flex-wrap">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.activeIngredient")}:{" "}
                </b>
                <div className="flex flex-wrap gap-2">
                  {activeIngredientArr?.map((ingr) => (
                    <Badge
                      key={ingr}
                      variant={"destructive"}
                      className="text-xs px-2"
                    >
                      {ingr}
                    </Badge>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-x-2 justify-between md:justify-normal">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.manufacturer")}:{" "}
                </b>
                <span className="text-sm">
                  {drugInfo?.data?.producerCompany
                    ? drugInfo?.data?.producerCompany
                    : "-"}
                </span>
              </li>
              <li className="flex items-center gap-x-2 justify-between md:justify-normal">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.code_atx")}:{" "}
                </b>
                <Badge variant={"outline"} className="!px-2">
                  {drugInfo?.data?.atxCode ? drugInfo?.data?.atxCode : "-"}
                </Badge>
              </li>
              <li className="flex items-center gap-x-2 justify-between md:justify-normal">
                <b className="font-medium text-nowrap text-sm font-montserrat">
                  {t("landing-parts.medicine.package")}:{" "}
                </b>
                <span className="text-sm">---</span>
              </li>
              <li>
                <Link
                  className="inline-flex items-center gap-x-1 group"
                  to={drugInfo?.data?.address as string}
                  target="_blank"
                >
                  {/* <Badge variant={"secondary"} className="!px-2 space-x-2">
									</Badge> */}
                  <b className="font-semibold text-nowrap text-sm font-montserrat">
                    {t("layout.footer.address")}
                  </b>
                  <LinkIcon className="opacity-0 size-4 group-hover:opacity-100" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="inline-block w-full mt-8">
          <Alert className="border-none bg-amber-600/10 text-amber-600 justify-start dark:bg-amber-400/10 dark:text-amber-400">
            <AlertCircleIcon className="size-10 text-orange-300" />
            <AlertTitle className="w-full font-semibold">
              {t("landing-parts.pages.drugs.alerts.warning.title")}
            </AlertTitle>
            <AlertDescription className="w-full text-amber-600">
              {t("landing-parts.pages.drugs.alerts.warning.message")}
            </AlertDescription>
          </Alert>
        </div>
        <DrugInstructionAccordion
          data={instructions as { title: string; body: string }[]}
        />
      </div>
      <div className="w-full px-4 md:px-6 lg:px-8 xl:px-10">
        <h1
          className={"text-foreground text-xl font-semibold font-montserrat "}
        >
          {t("landing-parts.pages.drugs.sameDrugs")}
        </h1>
        {drugs?.data?.object?.length === 0 ? (
          <EmptyPlaceholder className="h-[300px]">
            <EmptyPlaceholder.Icon icon={<Pill className="size-6" />} />
            <EmptyPlaceholder.Title>
              {t("landing-parts.pages.drugs.no-similar-drugs")}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {t("landing-parts.pages.drugs.no-similar-drugs-description")}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <AutoInfiniteCarousel dataLength={drugs?.data?.object.length || 0}>
            {drugs?.data?.object?.slice(0, 20)?.map((drug) => (
              <CarouselItem
                key={drug.id}
                className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6 space-x-0"
              >
                <DragCard
                  data={drug}
                  key={drug.id}
                  variant="col"
                  category={category as string}
                />
              </CarouselItem>
            ))}
          </AutoInfiniteCarousel>
        )}
      </div>

      <div className="w-full px-4 md:px-6 lg:px-8 xl:px-10">
        <h1
          className={"text-foreground text-xl font-semibold font-montserrat "}
        >
          {t("landing-parts.pages.drugs.newDrugs")}
        </h1>
        {!newDrugs?.data || newDrugs?.data.length === 0 ? (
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
          <AutoInfiniteCarousel dataLength={newDrugs?.data.length || 0}>
            {newDrugs?.data?.map((drug) => (
              <CarouselItem
                key={drug.id}
                className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6 space-x-0"
              >
                <DragCard
                  data={drug}
                  key={drug.id}
                  variant="col"
                  category={category as string}
                />
              </CarouselItem>
            ))}
          </AutoInfiniteCarousel>
        )}
      </div>
    </PageWrapper>
  );
}

export default ProductDrugDetailPage;
