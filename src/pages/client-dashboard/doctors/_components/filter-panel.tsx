import { Search } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { ProfesionRefiner } from "./profesion-refiner";
import { RefinerDrawer } from "./refiner";

export const SpecialistFilterPanel = ({
  cancelDebouncedSearch,
  setSearchQuery,
  searchQuery,
}: {
  cancelDebouncedSearch: () => void;
  setSearchQuery: (value: string) => void;
  searchQuery: string;
}) => {
  const { t } = useTranslation();
  const { addQueryParams, queryParams } = useQueryParamUtils();

  const selectedProfessions = useMemo(() => {
    if (!queryParams.profession) return [];
    try {
      const decoded = decodeURIComponent(queryParams.profession);
      return decoded
        .split(",")
        .filter(Boolean)
        .map((s) => s.trim());
    } catch (error) {
      console.error("Error decoding profession param:", error);
      return [];
    }
  }, [queryParams.profession]);

  function onValueChange(values: string[]) {
    if (values.length === 0) {
      addQueryParams({ profession: undefined });
    } else {
      // Store multiple values as comma-separated string
      addQueryParams({ profession: values.join(",") });
    }
  }

  function handleClearAll() {
    addQueryParams({ profession: undefined });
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
    <div className="flex flex-col gap-4 ">
      <form
        onSubmit={handleSearchSubmit}
        className="flex items-center justify-between gap-2 w-full pr-1"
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
        <RefinerDrawer isLoading={false} />
      </form>
      <ProfesionRefiner
        value={selectedProfessions}
        defaultValue={[]}
        onValueChange={onValueChange}
        onClearAll={handleClearAll}
      />
    </div>
  );
};
