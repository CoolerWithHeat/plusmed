import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { Search } from "lucide-react"
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ProfesionFilter } from "./profesion-filter";
import { RefinerDrawer } from "./refiner";

const { useFetchDoctorsByFilter } = new DoctorsAPI();

export const SpecialistFilter = ({ debouncedSearchQuery, cancelDebouncedSearch, setSearchQuery, searchQuery }: { debouncedSearchQuery: string; cancelDebouncedSearch: () => void; setSearchQuery: (value: string) => void, searchQuery: string }) => {
    const { t } = useTranslation();
    const { addQueryParams, queryParams } = useQueryParamUtils();

    const { mutateAsync } = useFetchDoctorsByFilter()

    // Memoize today to avoid recreating on every render
    const today = useMemo(() => new Date(), []);

    const selectedProfession = queryParams.profession || "";

    useEffect(() => {
        console.log(debouncedSearchQuery, " --- get debounce search doctor");

        mutateAsync({
            name: debouncedSearchQuery,
            pageSize: "18",
            isOnline: queryParams.consultation === "online" ? true : null,
            minFee: queryParams.priceFrom ? Number(queryParams.priceFrom) : 0,
            maxFee: queryParams.priceTo ? Number(queryParams.priceTo) : null,
            experience: queryParams.experience ? Number(queryParams.experience) : 0,
            rating: queryParams.rating ? Number(queryParams.rating) : 0,
            sort: queryParams.sort ? Number(queryParams.sort) : 1,
            date: queryParams?.date
                ? formatDateDDMMYYYY(new Date(queryParams?.date))
                : formatDateDDMMYYYY(today),
            page: "1",
            specialityCode: queryParams.profession?.trim().length ? [queryParams.profession] : [],
        });
    }, [debouncedSearchQuery, queryParams, today, mutateAsync]);

    function onValueChange(value: string) {
        if (value === "__clear__") {
            addQueryParams({ profession: undefined });
        } else {
            addQueryParams({ profession: value });
        }
    }

    function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
        const value = event.target.value;
        setSearchQuery(value);
    }

    function handleSearchSubmit(event?: React.FormEvent) {
        event?.preventDefault();
        cancelDebouncedSearch();
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            handleSearchSubmit();
        }
    }

    return (
        <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full"
        >
            <InputGroup
                variant="filled"
                aria-disabled={true}
                className="w-fit max-w-full"
            >
                <InputGroupInput
                    variant="filled"
                    placeholder={
                        t("landing-parts.specialists.search-doctor") ||
                        "Shifokor qidirish"
                    }
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onKeyDown={handleKeyDown}
                />
                <InputGroupAddon aria-disabled={true} onClick={handleSearchSubmit}>
                    <Search role="button" />
                </InputGroupAddon>
            </InputGroup>
            <div className="flex items-center gap-3 flex-shrink-0">
                <ProfesionFilter
                    value={selectedProfession}
                    defaultValue={queryParams.profession}
                    onValueChange={(value) => onValueChange(value)}
                />
                <RefinerDrawer isLoading={false} />
            </div>
        </form>
    )
}