// src/pages/client-dashboard/patient-info/_components/drug-search-input.tsx
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import { useDebouncedValue } from "@/hooks/use-debounced.value";
import { cn } from "@/lib/utils";
import { DrugsAPI } from "@/services/drugs";
import type { Drug } from "@/types/drugs";
import { Check, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Control, Controller, type FieldError } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { PrescriptionFormData } from "../prescription-schema";

const { useFetchDrugsList } = new DrugsAPI();

interface DrugSearchInputProps {
    control: Control<PrescriptionFormData>;
    onDrugSelect: (drugName: string) => void;
    selectedDrug: string;
    isPending?: boolean;
    error?: FieldError;
}

export function DrugSearchInput({
    control,
    onDrugSelect,
    selectedDrug,
    isPending = false,
    error,
}: DrugSearchInputProps) {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
    const [drugs, setDrugs] = useState<Drug[]>([]);
    const [isFetching, setIsFetching] = useState<boolean>(false);
    const searchContainerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    // Store a ref to track if we should skip the next API call
    const skipNextFetchRef = useRef<boolean>(false);

    const [debouncedSearchQuery] = useDebouncedValue(
        searchQuery,
        500,
        { leading: false }
    );

    const { mutateAsync: fetchDrugs } = useFetchDrugsList();

    useEffect(() => {
        // If we should skip this fetch (after drug selection), reset the flag and return
        if (skipNextFetchRef.current) {
            skipNextFetchRef.current = false;
            return;
        }

        // Only fetch if there's a search query
        if (debouncedSearchQuery.trim()) {
            setIsFetching(true);
            fetchDrugs({ name: debouncedSearchQuery })
                .then((res) => {
                    setDrugs(res.data.object || []);
                    setIsSearchOpen(true);
                })
                .catch(() => {
                    setDrugs([]);
                    setIsSearchOpen(false);
                })
                .finally(() => {
                    setIsFetching(false);
                });
        } else {
            setDrugs([]);
            setIsSearchOpen(false);
            setIsFetching(false);
        }
    }, [debouncedSearchQuery, fetchDrugs]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                searchContainerRef.current &&
                !searchContainerRef.current.contains(event.target as Node) &&
                searchInputRef.current !== event.target
            ) {
                setIsSearchOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleDrugSelect = (drugName: string) => {
        // Set the flag to skip the next fetch
        skipNextFetchRef.current = true;
        
        // Update the search query to show the selected drug
        setSearchQuery(drugName);
        
        // Call the parent handler
        onDrugSelect(drugName);
        
        // Close the dropdown
        setIsSearchOpen(false);
        // Focus back to input
        setTimeout(() => {
            searchInputRef.current?.focus();
        }, 10);
    };

    const handleClearSearch = () => {
        setSearchQuery("");
        onDrugSelect("");
        setDrugs([]);
        setIsSearchOpen(false);
        skipNextFetchRef.current = false; // Reset skip flag
        searchInputRef.current?.focus();
    };

    const handleSearchSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (drugs.length > 0 && searchQuery.trim()) {
            // Select the first drug if available
            handleDrugSelect(drugs[0].name);
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        
        // If user starts typing after selection, clear the form value
        if (selectedDrug && value !== selectedDrug) {
            onDrugSelect("");
        }
        
        // Reset skip flag when user types
        skipNextFetchRef.current = false;
    };

    const handleSearchFocus = () => {
        if (drugs.length > 0 || searchQuery.trim()) {
            setIsSearchOpen(true);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Escape") {
            setIsSearchOpen(false);
        }
    };

    const handleAddonClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isPending || isFetching) {
            e.preventDefault();
            return;
        }
        
        if (searchQuery) {
            handleClearSearch();
        } else {
            handleSearchSubmit();
        }
    };

    return (
        <div className="space-y-2 relative" ref={searchContainerRef}>
            <div className="relative">
                <form onSubmit={handleSearchSubmit} className="w-full">
                    <InputGroup
                        variant="filled"
                        className={cn(
                            "w-full bg-white py-6 rounded-xl",
                            error && "border-red-500 border-2"
                        )}
                        onClick={() => setIsSearchOpen(true)}
                    >
                        <InputGroupInput
                            ref={searchInputRef}
                            variant="filled"
                            placeholder={t("dashboard.prescriptions.drug-name-placeholder") || "Search for a drug"}
                            value={searchQuery}
                            onChange={handleSearchChange}
                            onFocus={handleSearchFocus}
                            onKeyDown={handleKeyDown}
                            className="pr-10 py-6 rounded-xl"
                            disabled={isPending || isFetching}
                        />
                        <InputGroupAddon
                            aria-disabled={isPending || isFetching}
                            onClick={handleAddonClick}
                            className={cn(
                                "cursor-pointer",
                                (isPending || isFetching) && "cursor-not-allowed opacity-50"
                            )}
                        >
                            {isPending || isFetching ? (
                                <div className="h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
                            ) : searchQuery ? (
                                <X className="h-4 w-4" />
                            ) : (
                                <Search className="h-4 w-4" />
                            )}
                        </InputGroupAddon>
                    </InputGroup>
                </form>

                {/* Search Results Dropdown */}
                {isSearchOpen && drugs.length > 0 && (
                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto shadow-sm">
                        <div className="p-1">
                            {drugs.map((drug) => (
                                <div
                                    key={drug.id}
                                    className={cn(
                                        "flex items-center justify-between px-3 py-2.5 cursor-pointer rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors",
                                        selectedDrug === drug.name && "bg-gray-100 dark:bg-gray-700"
                                    )}
                                    onClick={() => handleDrugSelect(drug.name)}
                                >
                                    <div className="flex items-center gap-2">
                                        {/* <Check
                                            className={cn(
                                                "h-4 w-4 flex-shrink-0",
                                                selectedDrug === drug.name ? "opacity-100" : "opacity-0"
                                            )}
                                        /> */}
                                        <span className="text-sm truncate">{drug.name}</span>
                                    </div>
                                    {drug.description && (
                                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[150px] ml-2">
                                            {drug.description}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* No results message */}
                {isSearchOpen && searchQuery && drugs.length === 0 && !isFetching && (
                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                            {t("common.no-results")}
                        </p>
                    </div>
                )}

                {/* Loading indicator in dropdown */}
                {isSearchOpen && isFetching && (
                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
                        <div className="flex items-center justify-center gap-2">
                            <div className="h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {t("common.loading")}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Hidden field for form validation */}
            <Controller
                control={control}
                name="drugName"
                render={({ field }) => (
                    <input type="hidden" {...field} value={selectedDrug} />
                )}
            />
        </div>
    );
}