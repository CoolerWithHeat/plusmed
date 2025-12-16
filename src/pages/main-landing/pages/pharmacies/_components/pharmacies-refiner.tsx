import { Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { useEffect } from "react";

type PharmaciesRefinerProps = {
	onSearch: (query: string) => void;
};

export default function PharmaciesRefiner({ onSearch }: PharmaciesRefinerProps) {
	const { t } = useTranslation();
	const [searchQuery, setSearchQuery] = useState<string>("");

	// Use debounced value for search query
	const [debouncedSearchQuery] = useDebouncedValue(
		searchQuery,
		500,
		{ leading: false },
	);

	// Effect to trigger search when debounced value changes
	useEffect(() => {
		onSearch(debouncedSearchQuery);
	}, [debouncedSearchQuery, onSearch]);

	function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
		setSearchQuery(event.target.value);
	}

	function handleSearchSubmit(event?: React.FormEvent) {
		event?.preventDefault();
		onSearch(searchQuery);
	}

	function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		if (event.key === "Enter") {
			handleSearchSubmit();
		}
	}

	return (
		<div className="flex flex-col md:flex-row justify-between w-full">
			<form
				onSubmit={handleSearchSubmit}
				className="w-fit max-w-full"
			>
				<InputGroup variant="filled">
					<InputGroupInput
						variant="filled"
						placeholder={t("landing-parts.pharmacies.search-pharmacy") || "Search pharmacy"}
						value={searchQuery}
						onChange={handleSearchChange}
						onKeyDown={handleKeyDown}
					/>
					<InputGroupAddon onClick={handleSearchSubmit}>
						<Search className="cursor-pointer" />
					</InputGroupAddon>
				</InputGroup>
			</form>
		</div>
	);
}
