/** @format */

import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type QueryParamsType = Record<string, string>;

export const useQueryParamUtils = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const fullLocationPathNameWithQueryParams = `${location.pathname}${location.search}`;

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );

  const queryParams: QueryParamsType = useMemo(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams]
  );

  const addQueryParams = useCallback(
    (params: Record<string, string | number | undefined> = {}): void => {
      const newParams = new URLSearchParams(searchParams);
      Object.entries(params).forEach(([key, value]) => {
        newParams.set(key, String(value));
      });
      navigate(`?${newParams.toString()}`);
    },
    [searchParams, navigate]
  );

  const removeQueryParams = useCallback(
    (...key: Array<string>): void => {
      const newParams = new URLSearchParams(searchParams);
      key.forEach((item) => {
        newParams.delete(item);
      });
      navigate(`?${newParams.toString()}`);
    },
    [searchParams, navigate]
  );

  const setQueryParams = useCallback(
    (key: string, query: string | undefined) => {
      if (!query) {
        // Implement remove query param when query is equal ''
        navigate(`${location.pathname}`);
      } else {
        // Implement add query param when query is not equal ''
        const searchParams = new URLSearchParams();
        searchParams.set(key, query);
        navigate(`${location.pathname}?${searchParams.toString()}`);
      }
    },
    []
  );

  const clearQueryParams = useCallback(() => {
    navigate(`${location.pathname}`);
  }, [navigate, location.pathname]);

  return {
    queryParams,
    addQueryParams,
    location,
    setQueryParams,
    removeQueryParams,
    fullLocationPathNameWithQueryParams,
    clearQueryParams,
  };
};
