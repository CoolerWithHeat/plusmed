module.exports = {
	plusmed: {
		input: "http://192.168.1.4:8082/v3/api-docs",
		output: {
			client: "react-query",
			target: "./src/services/generated/query-hooks-plus-med.ts",
			override: {
				mutator: {
					path: "./src/services/utils/fetcher-plus-med.ts",
					name: "fetcherPlusMed",
				},
			},
			headers: {
				Authorization:
					"Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiIrOTk4OTk4OTUwMzAzIiwiaWF0IjoxNzY1NTE3MjU1LCJleHAiOjEwMTc2NTUxNzI1NX0.-obUOFriLa4SAPUzWddiGViBDMOBvgxjgpcRTyZZJHJP_QL4K5Xt51dSEHygnecwFGftHZyoa8gFH4V1b-_8CQ",
			},
			query: {
				useSuspenseQuery: true,
				useMutation: true,
				useQuery: true,
				options: {
					staleTime: 10 * 60 * 1000, // 10 minutes
				},
			},
		},
	},
};
