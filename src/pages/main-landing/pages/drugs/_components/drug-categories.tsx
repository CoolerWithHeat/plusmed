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
		<div>
			<h3 className="text-gray-500 sticky -top-0 bg-white py-3 font-semibold text-lg">{title}</h3>
			<ul className="space-y-4">
				{categories?.map((c) => (
					<li key={c.id} className="">
						<Link
							className="inline-flex w-full hover:cursor-pointer hover:text-primary"
							to={`/medicines/${c.slug}`}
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
