import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { AppointmentRefinerDrawer } from "./refiner";

export const AppointmentFilterPanel = ({
  cancelDebouncedSearch,
  setSearchQuery,
  searchQuery,
}: {
  debouncedSearchQuery: string;
  cancelDebouncedSearch: () => void;
  setSearchQuery: (value: string) => void;
  searchQuery: string;
}) => {
  const { t } = useTranslation();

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
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSearchSubmit}
        className="flex items-center justify-between gap-2 w-full pr-1"
      >
        <InputGroup variant="filled" className="w-full max-w-md">
          <InputGroupInput
            variant="filled"
            placeholder={t(
              "dashboard.appointments.search_placeholder",
              "Search by doctor name..."
            )}
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
          />
          <InputGroupAddon onClick={handleSearchSubmit}>
            <Search role="button" className="cursor-pointer" />
          </InputGroupAddon>
        </InputGroup>
        <AppointmentRefinerDrawer isLoading={false} />
      </form>
    </div>
  );
};
