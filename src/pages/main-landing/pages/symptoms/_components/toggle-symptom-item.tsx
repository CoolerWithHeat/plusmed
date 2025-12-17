import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

interface LinkItem {
  slug: string;
  label: string;
}

interface CategoryItem {
  letter: string;
  links: LinkItem[];
}

interface CommonToggleProps {
  list: CategoryItem[];
}

export default function CommonToggle({ list }: CommonToggleProps) {
  const [expandedCategories, setExpandedCategories] = useState<{
    [key: string]: boolean;
  }>({});

  const toggleCategory = (letter: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [letter]: !prev[letter],
    }));
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {list.map((item) => {
        const isExpanded = expandedCategories[item.letter] || false;
        const visibleLinks = isExpanded ? item.links : item.links.slice(0, 8);

        return (
          <li key={item.letter} className="list-none flex flex-col gap-2">
            <div className="flex  justify-between items-center mr-6">
              <h5 className="text-lg font-semibold">{item.letter}</h5>
              {isExpanded && (
                <Button
                  variant="outline"
                  className="!bg-transparent border-none text-base font-semibold p-0 hover:text-red-600 text-red-500 mr-6"
                  onClick={() => toggleCategory(item.letter)}
                >
                  Закрыт
                </Button>
              )}
            </div>

            <div className="flex flex-col  gap-2">
              {visibleLinks.map ((link) => (
                <Link
                  key={link.slug}
                  to={`/symptoms/${link.slug}`}
                  className="text-blue-600 hover:underline flex"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {!isExpanded && item.links.length > 8 && (
              <div className="mt-auto">
                <Button
                  variant="outline"
                  className="!bg-transparent border-none text-base font-semibold p-0"
                  onClick={() => toggleCategory(item.letter)}
                >
                  Показать еще ({item.links.length - 8})
                </Button>
              </div>
            )}
          </li>
        );
      })}
    </div>
  );
}
