import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, CarouselItem } from "@/components"
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel"
import DragCard from "@/components/common/drug-card"
import PageWrapper from "@/components/common/page-wrapper"
import { Badge } from "@/components/ui/badge"
import { initialPaginationParams } from "@/constants/pagination"
import { DrugsAPI } from "@/services/drugs"
import { formatDateLocal } from "@/utils/date-format"
import { MoveRight } from "lucide-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useParams } from "react-router-dom"

const { useFetchDrugInfo, useFetchDrugsList } = new DrugsAPI()

function ProductDrugDetailPage () {
    const { t } = useTranslation()
    const { drugId, category } = useParams()
    
    const { data: drugInfo } = useFetchDrugInfo({slug: drugId as string})
   
    const activeIngredientArr = drugInfo?.data.activeIngredient?.trim()?.split(", ")
    const { data: drugs, mutateAsync } = useFetchDrugsList()

    useEffect(() => {
        mutateAsync({
            categorySlug: category as string,
            limit: initialPaginationParams.pageSize,
            page: initialPaginationParams.page,
        })
    }, [drugId])
    
    return (
        <PageWrapper className="min-h-screen bg-background">
            <div className="container space-y-4 mx-auto py-8">
                <div className="flex flex-col gap-4">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/medicines">
									{t("navigationLinks.medicines")}
								</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href={`/medicines/${category}`}>
									{category}
								</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								{drugInfo?.data?.name}
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
                    <div className="flex justify-between">
                        <h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
                            {drugInfo?.data?.name}
                        </h1>
                        <Badge variant={"secondary"} className="text-xl">{t("landing-parts.medicine.last-updated")}: {formatDateLocal(drugInfo?.data.lastUpdatedDate as string)}</Badge>
                    </div>
				</div>
                <div className="grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-3 h-80">
                        <img src={drugInfo?.data?.imageUrl} alt={drugInfo?.data?.name} className="w-full h-full object-contain"/>
                    </div>
                    <div className="col-span-9">
                        <ul className="space-y-2">
                            <li className="flex items-center gap-x-2">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.category")}: </b>
                                <span>{drugInfo?.data?.category}</span>
                            </li>
                            <li className="flex items-center gap-x-2">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.country")}: </b>
                                <span>{drugInfo?.data?.producerCountry}</span>
                            </li>
                            <li className="flex items-start gap-x-2 flex-wrap">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.activeIngredient")}: </b>
                                <div className="flex flex-wrap gap-2">
                                    {
                                        activeIngredientArr?.map(ingr => (
                                            <Badge key={ingr} className="text-sm">{ingr}</Badge>
                                        ))
                                    }
                                </div>
                                {/* <span>{drugInfo?.data?.activeIngredient ? drugInfo?.data?.activeIngredient : '-' }</span> */}
                            </li>
                            <li className="flex items-center gap-x-2">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.manufacturer")}: </b>
                                <span>{drugInfo?.data?.producerCompany ? drugInfo?.data?.producerCompany : '-' }</span>
                            </li>
                            <li className="flex items-center gap-x-2">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.code_atx")}: </b>
                                {/* <span></span> */}
                                <Badge variant={"outline"} className="text-sm">{drugInfo?.data?.atxCode ? drugInfo?.data?.atxCode : '-' }</Badge>
                            </li>
                            <li className="flex items-center gap-x-2">
                                <b className="font-semibold text-nowrap">{t("landing-parts.medicine.package")}: </b>
                                <span className="">---</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="w-full space-y-4">
					<h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
						{t("landing-parts.pages.drugs.newDrugs")}
					</h1>
					<AutoInfiniteCarousel>
						{drugs?.data?.object?.slice(0, 20)?.map((drug) => (
							<CarouselItem key={drug.id} className="pl-1 basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
								<DragCard data={drug} key={drug.id} variant="col" category={category as string}/>
							</CarouselItem>
						))}
					</AutoInfiniteCarousel>
				</div>
            </div>
        </PageWrapper>
    )
}

export default ProductDrugDetailPage