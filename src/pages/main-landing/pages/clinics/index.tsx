import { Search } from "lucide-react";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { ClinicsAPI } from "@/services/clinics";
import { useClinicsStore } from "./_store/clinics-store";
import ClinicsInfo from "./clinics-info";

const { useFetchClinicsBySearch } = new ClinicsAPI();

export default function Clinics() {
	const { setClinics } = useClinicsStore();

	const abortControllerRef = useRef<AbortController | null>(null);
	const { page, take } = usePagination();

	const [searchTerm, setSearchTerm] = useState<string | undefined>(undefined);

	// Effective search term
	const effectiveSearch = searchTerm === undefined ? "" : searchTerm;
	const deferredQuery = useDeferredValue(effectiveSearch);

	const { mutateAsync, data, error, isSuccess, isPending } =
		useFetchClinicsBySearch();

	useEffect(() => {
		const controller = new AbortController();
		abortControllerRef.current = controller;

		// Fetch clinics when search term or pagination changes
		const fetchClinics = async () => {
			try {
				await mutateAsync({
					search: deferredQuery,
					page: page || initialPaginationParams.page,
					pageSize: take || initialPaginationParams.pageSize,
					partner: false,
				});
			} catch (err) {
				// Ignore abort errors
				if (err instanceof DOMException && err.name === "AbortError") {
					return;
				}
				// Handle other errors
				console.error("Failed to fetch clinics:", err);
			}
		};

		fetchClinics();

		// Abort the previous request
		return () => {
			controller.abort();
		};
	}, [deferredQuery, page, take, mutateAsync]);

	useEffect(() => {
		// Cleanup the abort controller
		return () => {
			if (abortControllerRef.current) {
				abortControllerRef.current.abort();
			}
		};
	}, []);

	// Update store when data is successfully fetched
	useEffect(() => {
		if (isSuccess && data?.object) {
			setClinics(data.object);
		}
	}, [isSuccess, data, setClinics]);

	// if (isPending) {
	// 	return (
	// 		<div className="container mx-auto py-8">
	// 			<div className="flex justify-center items-center h-64">
	// 				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
	// 			</div>
	// 		</div>
	// 	);
	// }

	if (error) {
		return (
			<div className="container mx-auto py-8">
				<div className="bg-red-50 border border-red-200 rounded-lg p-4">
					<h3 className="text-red-800 font-medium">Xatolik yuz berdi</h3>
					<p className="text-red-600 mt-1">
						{error instanceof Error ? error.message : "Noma'lum xatolik"}
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="container mx-auto py-8 space-y-8">
			<p>Bosh sahifa - Klinikalar</p>
			<h2 className="text-xl font-montserrat font-semibold">Barcha klinikalar</h2>

			<div className="relative w-[324px]">
				<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
				<Input
					placeholder="Klinika qidirish"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
				/>
			</div>

			<ClinicsInfo />

			<RatePagination total={data?.totalPages as number} />
		</div>
	);
}
