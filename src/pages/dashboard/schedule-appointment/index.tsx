import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { H2 } from "@/components/typography";
import { cn } from "@/lib/utils";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { SpecialistCard } from "./_components/specialist-card";
import { SpecialistFilter } from "./_components/filter";
import PageWrapper from "@/components/common/page-wrapper";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import type { Doctor } from "@/types/doctor";

const { useFetchDoctorsByFilterInfiniteScroll } = new DoctorsAPI();

export default function ScheduleAppointmentPage() {
	const { t } = useTranslation();
	const loadMoreRef = useRef<HTMLDivElement | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
		searchQuery,
		500,
		{ leading: false }
	);

	const { queryParams } = useQueryParamUtils()

	const filters = useMemo(
		() => ({
			name: debouncedSearchQuery,
			pageSize: 18,
			page: 1,
			isOnline: null,
			minFee: 0,
			maxFee: null,
			experience: 0,
			rating: 0,
			sort: 1,
			date: formatDateDDMMYYYY(new Date()),
			specialityCode: queryParams.profession ? [queryParams.profession] : [],
		}),
		[debouncedSearchQuery, queryParams.profession]
	);

	const {
		data,
		fetchNextPage,
		hasPreviousPage,
		fetchStatus,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
	} = useFetchDoctorsByFilterInfiniteScroll(filters);

	useEffect(() => {
		if (!loadMoreRef.current) return;
		
		const observer = new IntersectionObserver(
			(entries) => {
				console.log(entries, entries[0].isIntersecting, hasNextPage, hasPreviousPage, " --- intersection observer entries --- ");
				
				const first = entries[0];
				if (first.isIntersecting && hasNextPage && !isFetchingNextPage) {
					console.log(fetchStatus, " --- fetch status --- ");
					fetchNextPage();
				}
			},
			{
				root: null,
				rootMargin: "0px",
				threshold: 0,
			}
		);

		observer.observe(loadMoreRef.current);

		return () => {
			observer.disconnect();
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	const doctors = data?.pages.flatMap((page) => page.doctorList) ?? [];

	return (
		<PageWrapper className="relative">
			<div id={"page__header__"} className="space-y-4">
				<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
					{t("dashboard.schedule-appointment")}
				</H2>
				<SpecialistFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} debouncedSearchQuery={debouncedSearchQuery} cancelDebouncedSearch={cancelDebouncedSearch} />
			</div>
			<div id="page__main__" className={cn("sticky top-0 left-0 w-full", "grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 mt-4")}>
				{
					!isLoading && doctors?.map((specialist) => (
						<SpecialistCard key={specialist?.id} specialist={specialist as Doctor} />
					))
				}
				{
					isLoading && (
						<div className={cn("col-span-3 md:col-span-6 lg:col-span-9", "flex justify-center items-center")}>
							<p className="text-gray-500">{t("common.loading")}...</p>
						</div>
					)
				}
				<div
					ref={loadMoreRef}
					className="col-span-3 md:col-span-6 lg:col-span-9 h-10"
				/>
			</div>
		</PageWrapper>
	);
}
