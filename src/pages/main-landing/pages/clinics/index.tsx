import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { ClinicsAPI } from "@/services/clinics";
import { useClinicsStore } from "./_store/clinics-store";
import ClinicsInfo from "./clinics-info";

const { useFetchClinicsBySearch } = new ClinicsAPI();

export default function Clinics() {
	const [searchQuery, setSearchQuery] = useState("");
	const { clinics, setClinics } = useClinicsStore();
	
	const { 
		mutateAsync, 
		data, 
		error,
		isSuccess, 
    isPending
	} = useFetchClinicsBySearch();

	// Single useEffect for fetching
	useEffect(() => {
		const fetchData = async () => {
			try {
				await mutateAsync({ search: searchQuery });
			} catch (err) {
				console.error("Error fetching clinics:", err);
			}
		};
		
		// Add a small debounce for search
		const timer = setTimeout(() => {
			fetchData();
		}, 300); // 300ms debounce
		
		return () => clearTimeout(timer);
	}, [searchQuery, mutateAsync]);

	// Update store when data is successfully fetched
	useEffect(() => {
		if (isSuccess && data?.object) {
			setClinics(data.object);
		}
	}, [isSuccess, data, setClinics]);

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchQuery(e.target.value);
	};

	if (isPending) {
		return (
			<div className="container mx-auto py-8">
				<div className="flex justify-center items-center h-64">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
				</div>
			</div>
		);
	}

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

  console.log(clinics, 'clinics')

	return (
		<div className="container mx-auto py-8 space-y-8">
			<p>Bosh sahifa - Klinikalar</p>
			<h2 className="text-xl font-montserrat font-semibold">Barcha klinikalar</h2>

			<div className="relative w-[324px]">
				<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
				<Input
					placeholder="Klinika qidirish"
					value={searchQuery}
					onChange={handleSearchChange}
					className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
				/>
			</div>

			<ClinicsInfo />
		</div>
	);
}