module.exports = {
  plusmed: {
    input: {
      target: "./src/openapi/plusmed.openapi.json",
    },
    output: {
      client: "react-query",
      target: "./src/services/generated/query-hooks-plus-med.ts",
      override: {
        mutator: {
          path: "./src/services/utils/fetcher-plus-med.ts",
          name: "fetcherPlusMed",
        },
      },
      query: {
        useQuery: true,
        useMutation: true,
        useSuspenseQuery: true,
        options: {
          staleTime: 10 * 60 * 1000,
        },
      },
    },
  },
};
