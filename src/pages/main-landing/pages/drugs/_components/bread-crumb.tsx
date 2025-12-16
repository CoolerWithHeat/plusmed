/** @format */

import { MoveRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components";
import { useTranslation } from "react-i18next";

const BreadcrumbDrugs = () => {
  const { t } = useTranslation();

  return (
    <div className=''>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className='text-sm text-foreground'>
            <BreadcrumbLink href='/'>
              {t("landing-parts.pages.drugs.breadcrumb.prevTitle")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <MoveRight size={15} />
          <BreadcrumbItem className='text-sm text-foreground'>
            <BreadcrumbLink href='/medicines'>
              {t("landing-parts.pages.drugs.breadcrumb.title")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          {/* <MoveRight size={12} />
					<BreadcrumbItem className="text-sm text-foreground">
						<BreadcrumbLink href="#">Dr. Azamat Kadir</BreadcrumbLink>
					</BreadcrumbItem> */}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default BreadcrumbDrugs;
