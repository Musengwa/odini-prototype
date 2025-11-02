import { CategoryCard } from "./CategoryCard";

interface SearchCategory {
  id: string;
  title: string;
  imageUrl: string;
}

interface CategoryGridProps {
  title: string;
  categories: SearchCategory[];
  onCategoryClick: (category: SearchCategory) => void;
}

export function CategoryGrid({ title, categories, onCategoryClick }: CategoryGridProps) {
  return (
    <div className="px-4 pb-8">
      <h2 className="mb-4 px-2">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            imageUrl={category.imageUrl}
            onClick={() => onCategoryClick(category)}
          />
        ))}
      </div>
    </div>
  );
}