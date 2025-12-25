import { Link } from "react-router-dom";
import type { DrugCategoryItem } from "..";

const DrugCategories = ({
	title,
	categories,
}: {
	title: string;
	categories: DrugCategoryItem[];
}) => {
	return (
		<div className="">
			<h3 className="text-gray-500 sticky -top-0 bg-background py-3 font-semibold text-lg">
				{title}
			</h3>
			<ul className="">
				{categories?.map((c) => (
					<li key={c.id} className="">
						<Link
							className="inline-block w-full hover:cursor-pointer hover:text-primary text-nowrap"
							to={`/medicines/${c.slug}`}
							title={c?.name}
						>
							{c.name}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
};

export default DrugCategories;
