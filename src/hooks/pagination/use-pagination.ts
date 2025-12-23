import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const usePagination = () => {
	const navigate = useNavigate();
	const location = useLocation();

	const searchParams = useMemo(
		() => new URLSearchParams(location.search),
		[location.search],
	);

	const queryParams = useMemo(
		() => Object.fromEntries(searchParams.entries()),
		[searchParams],
	);

	const addQueryParams = useCallback(
		(params: Record<string, string | number | undefined> = {}): void => {
			const newParams = new URLSearchParams(searchParams);
			Object.entries(params).forEach(([key, value]) => {
				if (value !== undefined && value !== "") {
					newParams.set(key, String(value));
				} else {
					newParams.delete(key);
				}
			});
			navigate(`?${newParams.toString()}`, { replace: true });
		},
		[searchParams, navigate],
	);

	const page = queryParams.page || "1";
	const take = queryParams.take || queryParams.size || "20";

	const setPage = useCallback(
		(value: string) => addQueryParams({ page: value }),
		[addQueryParams],
	);

	const setRowsPerPage = useCallback(
		(value: string) => {
			addQueryParams({ take: value, page: "1" });
		},
		[addQueryParams],
	);

	return {
		page,
		take,
		setPage,
		setRowsPerPage,
	};
};

export { usePagination };
