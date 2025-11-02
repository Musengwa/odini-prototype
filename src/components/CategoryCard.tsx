import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CategoryCardProps {
  title: string;
  imageUrl: string;
  onClick?: () => void;
}

export function CategoryCard({ title, imageUrl, onClick }: CategoryCardProps) {
  return (
    <div 
      className="group cursor-pointer rounded-2xl overflow-hidden bg-card shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
      onClick={onClick}
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-medium text-lg capitalize leading-tight">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
}