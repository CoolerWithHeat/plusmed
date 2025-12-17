import { cn } from "@/lib/utils"
import { Card } from "../ui/card"
import type { Drug } from "@/types/drugs"

const DragCard = ({ variant = 'row', data }: { variant?: "row" | "col", data?: Drug }) => {
    return (
        <Card className={cn("col-span-3 h-[150px] grid grid-cols-7 p-4 items-center")}>
            <div className={"col-span-2"}>
                <img src={data?.imageUrl} alt={data?.name} className="w-25 h-25 object-cover" />
            </div>
            <div className={'col-span-5 space-y-2'}>
                <h3 className="text-lg font-semibold text-wrap line-clamp-2">{data?.name}</h3>
                <ul className="">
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