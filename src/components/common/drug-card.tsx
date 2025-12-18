import { cn } from "@/lib/utils"
import { Card } from "../ui/card"
import type { Drug } from "@/types/drugs"
import { useNavigate } from "react-router-dom"

const DragCard = ({ variant = "row", data, category }: { variant?: "row" | "col", data?: Drug, category: string }) => {
    const navigate = useNavigate()

    console.log(data);
    
    return (
        <Card tabIndex={0} className={cn(
            variant === "row" ? "col-span-3 h-[150px] grid grid-cols-7 p-4 items-center" : "h-[13rem] col-span-1 flex flex-col p-4 items-center space-y-4", 
            "hover:border-primary focus:ring-2 focus:ring-primary user-select-none cursor-pointer"
            )} onClick={() => navigate(`/medicine/${category}/${data?.slug}`)}>
            <div className={cn(variant === "row" ? "w-25 h-25 col-span-2" : "w-20 h-20")}>
                <img src={data?.imageUrl} alt={data?.name} className={cn(variant === "row" ? "object-cover" : "w-full h-full object-contain")} />
            </div>
            <div className={cn(variant === "row" ?  'col-span-5 space-y-1' : 'w-full space-y-2')}>
                <h3 className="text-lg font-semibold text-wrap line-clamp-2">{data?.name}</h3>
                <ul className={variant === "row" ? "space-y-1" : "hidden"}>
                    <li className="flex items-center ">
                        <b className="text-sm font-semibold text-nowrap">Страна производитель:</b>
                        <span className="text-sm line-clamp-1">{data?.producerCountry}</span>
                    </li>
                    <li className="flex items-start">
                        <b className="text-sm font-semibold text-nowrap">Активное вещество: </b>
                        <span className="text-sm line-clamp-1">{data?.activeIngredient ? data?.activeIngredient : '-' }</span>
                    </li>
                    <li className="flex items-center">
                        <b className="text-sm font-semibold">Категория:</b>
                        <span className="text-sm line-clamp-1">{data?.category}</span>
                    </li>
                </ul>
            </div>
        </Card>
    )
}

export default DragCard