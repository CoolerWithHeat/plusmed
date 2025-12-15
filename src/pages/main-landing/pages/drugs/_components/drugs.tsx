/** @format */

import { DrugsAPI } from "@/services/drugs";
import { Link } from "react-router-dom";
import BreadcrumbDrugs from "./bread-crumb";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

interface DrugCategoryItem {
  id: number;
  name: string;
  slug: string;
}

type DrugCategoryKey = "for_what" | "from_what" | "how_works";

interface DrugCategoriesData {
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

const DrugsComponent = () => {
  const drugsApi = new DrugsAPI();
  const { t } = useTranslation();

  const { data: categoriesData, isLoading } = drugsApi.useGetDrugCategories();

  console.log(categoriesData, "data");

  if (isLoading) {
    return <div className='p-6'>Loading...</div>;
  }

  const drugData = categoriesData?.data as DrugCategoriesData | undefined;

  if (!drugData) {
    return <div className='p-6'>No data available</div>;
  }

  const sections: { key: DrugCategoryKey; title: any }[] = [
    { key: "for_what", title: t("landing-parts.pages.drugs.label1") },
    { key: "from_what", title: t("landing-parts.pages.drugs.label2") },
    { key: "how_works", title: t("landing-parts.pages.drugs.label3") },
  ];

  const NUM_COLUMNS = 4;

  return (
    <div className='p-6 space-y-8'>
      <div className='flex flex-col items-start gap-4'>
        <div>
          <BreadcrumbDrugs />
        </div>
        <div>
          <h1 className='font-semibold text-xl'>
            {t("landing-parts.pages.drugs.title")}
          </h1>
        </div>
        <div>
          <InputGroup variant='filled' className='w-fit'>
            <InputGroupInput
              variant='filled'
              placeholder={t("landing-parts.pages.drugs.searchTitle")}
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </div>
      </div>
      {sections.map(({ key, title }) => {
        const currentItems = drugData[key] || [];

        const columns = splitIntoColumns(currentItems, NUM_COLUMNS);

        return (
          <div key={key}>
            <h2 className='text-2xl font-semibold mb-4'>{title}</h2>

            <div className='flex justify-between gap-8'>
              {columns.map((columnItems, colIndex) => (
                <div
                  key={colIndex}
                  className='flex flex-col text-[rgba(0,13,36,1)] space-y-2 flex-1 min-w-0'>
                  {columnItems.map((item) => (
                    <div
                      key={item.id}
                      className='text-sm text-[rgba(22,82,188,1)] whitespace-nowrap overflow-hidden text-ellipsis'>
                      <Link to={`/medicines/${item.slug}`}>{item.name}</Link>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DrugsComponent;
