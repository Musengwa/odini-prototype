import { useMemo } from "react";
import { PinterestCard } from "./PinterestCard";

interface SearchResult {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  rating: number;
  isVerified: boolean;
  location: string;
  date?: string;
  isEvent?: boolean;
}

interface PinterestGridProps {
  results: SearchResult[];
  onCardClick?: (item: SearchResult) => void;
}

export function PinterestGrid({ results, onCardClick }: PinterestGridProps) {
  // Generate random heights for Pinterest-style masonry layout
  const resultsWithHeights = useMemo(() => {
    return results.map(result => ({
      ...result,
      height: Math.floor(Math.random() * (400 - 280 + 1)) + 280 // Random height between 280-400px
    }));
  }, [results]);

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-muted-foreground mb-2">No results found</div>
        <div className="text-sm text-muted-foreground">Try adjusting your search or filters</div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {resultsWithHeights.map((result) => (
          <PinterestCard
            key={result.id}
            id={result.id}
            title={result.title}
            imageUrl={result.imageUrl}
            price={result.price}
            rating={result.rating}
            isVerified={result.isVerified}
            location={result.location}
            date={result.date}
            isEvent={result.isEvent}
            height={result.height}
            onCardClick={() => onCardClick?.(result)}
          />
        ))}
      </div>
    </div>
  );
}