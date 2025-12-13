import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const usePagination = () => {
	const navigate = useNavigate();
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
				newParams.set(key, String(value));
			});
			navigate(`?${newParams.toString()}`);
		},
		[searchParams, navigate],
	);

	const page = queryParams.page || '0';
	const take = queryParams.take || '10';

	const setPage = (value: string) => addQueryParams({ page: value });

	const setRowsPerPage = (value: string) => {
		addQueryParams({ take: value, page: '0' });
	};

	return {
		page,
		take,
		setPage,
		setRowsPerPage,
	};
};

export { usePagination };