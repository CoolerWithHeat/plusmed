import type {
	ColumnFiltersState,
	OnChangeFn,
	PaginationState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type SearchRecord = Record<string, unknown>;

type UseTableUrlStateParams = {
	pagination?: {
		pageKey?: string;
		pageSizeKey?: string;
		defaultPage?: number;
		defaultPageSize?: number;
	};
	globalFilter?: {
		enabled?: boolean;
		key?: string;
		trim?: boolean;
	};
	columnFilters?: Array<
		| {
				columnId: string;
				searchKey: string;
				type?: "string";
				// Optional transformers for custom types
				serialize?: (value: unknown) => unknown;
				deserialize?: (value: unknown) => unknown;
		  }
		| {
				columnId: string;
				searchKey: string;
				type: "array";
				serialize?: (value: unknown) => unknown;
				deserialize?: (value: unknown) => unknown;
		  }
	>;
};

type UseTableUrlStateReturn = {
	// Global filter
	globalFilter?: string;
	onGlobalFilterChange?: OnChangeFn<string>;
	// Column filters
	columnFilters: ColumnFiltersState;
	onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
	// Pagination
	pagination: PaginationState;
	onPaginationChange: OnChangeFn<PaginationState>;
	// Helpers
	ensurePageInRange: (
		pageCount: number,
		opts?: { resetTo?: "first" | "last" },
	) => void;
};

// Helper function to parse URL search params into an object
function parseSearchParams(searchString: string): SearchRecord {
	const params = new URLSearchParams(searchString);
	const result: SearchRecord = {};

	params.forEach((value, key) => {
		// Try to parse numbers
		if (!Number.isNaN(Number(value)) && value.trim() !== "") {
			result[key] = Number(value);
		}
		// Try to parse arrays (assuming comma-separated values)
		else if (value.includes(",")) {
			const arrayValue = value
				.split(",")
				.map((v) => v.trim())
				.filter((v) => v !== "");
			result[key] = arrayValue;
		}
		// Keep as string
		else {
			result[key] = value;
		}
	});

	return result;
}

// Helper function to convert object to URL search params
function toSearchParams(obj: SearchRecord): string {
	const params = new URLSearchParams();

	Object.entries(obj).forEach(([key, value]) => {
		if (value === undefined || value === null || value === "") {
			return;
		}

		if (Array.isArray(value)) {
			if (value.length > 0) {
				params.set(key, value.join(","));
			}
		} else if (typeof value === "number" || typeof value === "string") {
			params.set(key, String(value));
		}
		// Add support for boolean if needed
		else if (typeof value === "boolean") {
			params.set(key, String(value));
		}
	});

	return params.toString();
}

export function useTableUrlState(
	params: UseTableUrlStateParams,
): UseTableUrlStateReturn {
	const navigate = useNavigate();
	const { search: searchString } = useLocation();

	// Parse search params once
	const searchParams = useMemo(
		() => parseSearchParams(searchString),
		[searchString],
	);

	const {
		pagination: paginationCfg,
		globalFilter: globalFilterCfg,
		columnFilters: columnFiltersCfg = [],
	} = params;

	const pageKey = paginationCfg?.pageKey ?? ("page" as string);
	const pageSizeKey = paginationCfg?.pageSizeKey ?? ("pageSize" as string);
	const defaultPage = paginationCfg?.defaultPage ?? 1;
	const defaultPageSize = paginationCfg?.defaultPageSize ?? 10;

	const globalFilterKey = globalFilterCfg?.key ?? ("filter" as string);
	const globalFilterEnabled = globalFilterCfg?.enabled ?? true;
	const trimGlobal = globalFilterCfg?.trim ?? true;

	// Build initial column filters from the current search params
	const initialColumnFilters: ColumnFiltersState = useMemo(() => {
		const collected: ColumnFiltersState = [];
		for (const cfg of columnFiltersCfg) {
			const raw = searchParams[cfg.searchKey];
			const deserialize = cfg.deserialize ?? ((v: unknown) => v);
			if (cfg.type === "string") {
				const value = (deserialize(raw) as string) ?? "";
				if (typeof value === "string" && value.trim() !== "") {
					collected.push({ id: cfg.columnId, value });
				}
			} else {
				// default to array type
				const value = (deserialize(raw) as unknown[]) ?? [];
				if (Array.isArray(value) && value.length > 0) {
					collected.push({ id: cfg.columnId, value });
				}
			}
		}
		return collected;
	}, [columnFiltersCfg, searchParams]);

	const [columnFilters, setColumnFilters] =
		useState<ColumnFiltersState>(initialColumnFilters);

	const pagination: PaginationState = useMemo(() => {
		const rawPage = searchParams[pageKey];
		const rawPageSize = searchParams[pageSizeKey];
		const pageNum = typeof rawPage === "number" ? rawPage : defaultPage;
		const pageSizeNum =
			typeof rawPageSize === "number" ? rawPageSize : defaultPageSize;
		return { pageIndex: Math.max(0, pageNum - 1), pageSize: pageSizeNum };
	}, [searchParams, pageKey, pageSizeKey, defaultPage, defaultPageSize]);

	const onPaginationChange: OnChangeFn<PaginationState> = (updater) => {
		const next = typeof updater === "function" ? updater(pagination) : updater;
		const nextPage = next.pageIndex + 1;
		const nextPageSize = next.pageSize;

		const newParams = { ...searchParams };
		newParams[pageKey] = nextPage <= defaultPage ? undefined : nextPage;
		newParams[pageSizeKey] =
			nextPageSize === defaultPageSize ? undefined : nextPageSize;

		navigate({ search: toSearchParams(newParams) }, { replace: false });
	};

	const [globalFilter, setGlobalFilter] = useState<string | undefined>(() => {
		if (!globalFilterEnabled) return undefined;
		const raw = searchParams[globalFilterKey];
		return typeof raw === "string" ? raw : "";
	});

	const onGlobalFilterChange: OnChangeFn<string> | undefined =
		globalFilterEnabled
			? (updater) => {
					const next =
						typeof updater === "function" ? updater(globalFilter ?? "") : updater;
					const value = trimGlobal ? next.trim() : next;
					setGlobalFilter(value);

					const newParams = { ...searchParams };
					newParams[pageKey] = undefined;
					newParams[globalFilterKey] = value ? value : undefined;

					navigate({ search: toSearchParams(newParams) }, { replace: false });
				}
			: undefined;

	const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = (updater) => {
		const next = typeof updater === "function" ? updater(columnFilters) : updater;
		setColumnFilters(next);

		const newParams = { ...searchParams };
		newParams[pageKey] = undefined;

		for (const cfg of columnFiltersCfg) {
			const found = next.find((f) => f.id === cfg.columnId);
			const serialize = cfg.serialize ?? ((v: unknown) => v);
			if (cfg.type === "string") {
				const value =
					typeof found?.value === "string" ? (found.value as string) : "";
				newParams[cfg.searchKey] =
					value.trim() !== "" ? serialize(value) : undefined;
			} else {
				const value = Array.isArray(found?.value)
					? (found!.value as unknown[])
					: [];
				newParams[cfg.searchKey] = value.length > 0 ? serialize(value) : undefined;
			}
		}

		navigate({ search: toSearchParams(newParams) }, { replace: false });
	};

	const ensurePageInRange = (
		pageCount: number,
		opts: { resetTo?: "first" | "last" } = { resetTo: "first" },
	) => {
		const currentPage = searchParams[pageKey];
		const pageNum = typeof currentPage === "number" ? currentPage : defaultPage;
		if (pageCount > 0 && pageNum > pageCount) {
			const newParams = { ...searchParams };
			newParams[pageKey] = opts.resetTo === "last" ? pageCount : undefined;

			navigate({ search: toSearchParams(newParams) }, { replace: true });
		}
	};

	return {
		globalFilter: globalFilterEnabled ? (globalFilter ?? "") : undefined,
		onGlobalFilterChange,
		columnFilters,
		onColumnFiltersChange,
		pagination,
		onPaginationChange,
		ensurePageInRange,
	};
}
