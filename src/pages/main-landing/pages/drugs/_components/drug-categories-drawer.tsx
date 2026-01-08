import { Tags } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import type { DrugCategoriesData, DrugCategoryItem, DrugCategoryKey } from "..";
import DrugCategories from "./drug-categories";

export function DrugCategoriesDrawer({
	sections,
	categories,
}: {
	sections: { key: DrugCategoryKey; title: string }[];
	categories: DrugCategoriesData;
}) {
	return (
		<Drawer>
			<DrawerTrigger asChild className="inline-block md:hidden">
				<Button variant="outline" className="inline-flex p-2.5">
					<Tooltip>
						<TooltipTrigger asChild>
							<Tags className="size-5" />
						</TooltipTrigger>
						<TooltipContent>
							<p>Categories</p>
						</TooltipContent>
					</Tooltip>
				</Button>
			</DrawerTrigger>
			<DrawerContent className="h-[75vh] my-0 overflow-y-auto after:hidden">
				<div className="mx-auto max-w-sm">
					<DrugCategories
						title={sections[0].title}
						categories={categories?.for_what as DrugCategoryItem[]}
					/>
					<DrugCategories
						title={sections[1].title}
						categories={categories?.from_what as DrugCategoryItem[]}
					/>
					<DrugCategories
						title={sections[2].title}
						categories={categories?.how_works as DrugCategoryItem[]}
					/>
					<div className="pb-20"></div>
				</div>
			</DrawerContent>
		</Drawer>
	);
}
