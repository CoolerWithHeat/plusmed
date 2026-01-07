/** @format */

import { AxiosError } from "axios";
import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DrugsAPI } from "@/services/drugs";

export interface DrugCategoryItem {
  id: number;
  name: string;
  slug: string;
}

export type DrugCategoryKey = "for_what" | "from_what" | "how_works";

export interface DrugCategoriesData {
  [key: string]: DrugCategoryItem[];
  for_what: DrugCategoryItem[];
  from_what: DrugCategoryItem[];
  how_works: DrugCategoryItem[];
}

const splitIntoColumns = (items: DrugCategoryItem[], numColumns: number) => {
  const totalItems = items.length;
  const chunkSize = Math.ceil(totalItems / numColumns);
  const columns: DrugCategoryItem[][] = Array.from(
    { length: numColumns },
    (_, i) => {
      const start = i * chunkSize;
      const end = start + chunkSize;
      return items.slice(start, end);
    }
  );
  return columns;
};

const { useGetDrugCategories } = new DrugsAPI();

function Drugs() {
  const { t } = useTranslation();

  const { data: categoriesData, isPending, error } = useGetDrugCategories();

  const drugData = categoriesData?.data as DrugCategoriesData | undefined;

  if (isPending) {
    return (
      <PageWrapper className="min-h-screen bg-background">
        <div className="container mx-auto space-y-4">
          <div className="flex flex-col items-start gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                <BreadcrumbItem className="text-sm text-foreground">
                  {t("navigationLinks.medicines")}
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-semibold text-2xl">
              {t("landing-parts.pages.drugs.title")}
            </h1>
          </div>

          <div className="w-full space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="grid grid-cols-12 gap-5" key={i}>
                <div className="col-span-12 h-5 w-56 bg-gray-200 dark:bg-gray-600 rounded-md py-3" />
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div className="col-span-3 space-y-4" key={idx + i}>
                    {Array.from({ length: 10 }).map((_, id) => (
                      <div
                        className="h-4 w-64 bg-gray-200 dark:bg-gray-600 rounded-md py-2"
                        key={idx + id}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </PageWrapper>
    );
  }

  if ((error as unknown as AxiosError) instanceof AxiosError) {
    throw new Error("An error occurred !");
  }

  const sections: { key: DrugCategoryKey; title: string }[] = [
    { key: "for_what", title: t("landing-parts.pages.drugs.label1") },
    { key: "from_what", title: t("landing-parts.pages.drugs.label2") },
    { key: "how_works", title: t("landing-parts.pages.drugs.label3") },
  ];

  const NUM_COLUMNS = 4;

  if (!isPending && drugData) {
    return (
      <PageWrapper className="min-h-screen bg-background my-10">
        <div className="container mx-auto space-y-4 mb-20">
          <div className="flex flex-col items-start gap-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="text-sm text-foreground">
                  <BreadcrumbLink href="/">
                    {t("navigationLinks.home")}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <MoveRight size={12} />
                <BreadcrumbItem className="text-sm text-foreground">
                  {t("navigationLinks.medicines")}
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-semibold text-2xl">
              {t("landing-parts.pages.drugs.title")}
            </h1>
          </div>
          {sections.map(({ key, title }) => {
            const currentItems = drugData[key] || [];

            const columns = splitIntoColumns(currentItems, NUM_COLUMNS);

            return (
              <div key={key}>
                <h2 className="text-xl font-semibold mb-4">{title}</h2>

                <div className="flex justify-between gap-8">
                  {columns.map((columnItems, colIndex) => (
                    <div
                      key={colIndex}
                      className="flex flex-col text-[rgba(0,13,36,1)] space-y-2 flex-1 min-w-0"
                    >
                      {columnItems.map((item) => (
                        <div
                          key={item.id}
                          className="text-sm hover:underline text-[rgba(22,82,188,1)] whitespace-nowrap overflow-hidden text-ellipsis"
                        >
                          <Link to={`/medicines/${item.slug}`}>
                            {item.name}
                          </Link>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </PageWrapper>
    );
  }
}

export default Drugs;
