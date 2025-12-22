import { Card, CardContent } from "@/components";
import { cn } from "@/lib/utils";
import type { Doctor } from "@/types/doctor";
import { Star } from "lucide-react";
import { memo } from "react";

export const SpecialistCard = memo(({ specialist }: { specialist: Doctor }) => {
    
    return (
        <Card onClick={() => {}} className={cn("col-span-3 select-none", "flex items-center flex-row gap-4 p-4 rounded-xl shadow-sm border border-gray-200")}>
            <div className="h-24 w-24">
                <img
                    src={specialist?.profileImageUrl}
                    alt={specialist?.fullName}
                    className="w-full h-full rounded-xl object-cover"
                />
            </div>
            <CardContent className="p-0 flex-1">
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-lg font-semibold line-clamp-1" title={specialist?.fullName}>{specialist?.fullName || "John Doe"}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                        <span>{specialist?.rating ? specialist?.rating?.toFixed(1) : "4.8"}</span>
                        <Star className="w-4 h-4 text-primary" fill="currentColor"/>
                    </div>
                </div>
                <hr className="my-2"/>
                <div className="space-y-1">
                    <p className="text-gray-500 text-sm">{specialist?.speciality?.[0]}</p>
                    <p className="text-lg font-medium">
                        <b>{specialist?.fee ? specialist?.fee?.toLocaleString() : "500,0000"}</b> 
                        <span className="text-sm">{"  "}so’m / daqiqa</span>
                    </p>
                </div>
            </CardContent>
        </Card>
    )
});