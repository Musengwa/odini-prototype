import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";

interface RelatedSearch {
  id: string;
  title: string;
}

interface RelatedSearchesProps {
  currentSearch: string;
  onSearchClick: (search: string) => void;
}

export function RelatedSearches({ currentSearch, onSearchClick }: RelatedSearchesProps) {
  // Generate related searches based on current search
  const getRelatedSearches = (query: string): RelatedSearch[] => {
    const baseSearches = [
      "restaurants", "hotels", "attractions", "events", "nightlife", 
      "museums", "parks", "shopping", "cafes", "bars", "concerts",
      "tours", "activities", "entertainment", "dining"
    ];

    // Filter out current search and add some context-specific ones
    const filtered = baseSearches.filter(search => 
      !query.toLowerCase().includes(search.toLowerCase())
    );

    // Add some query-specific related searches
    const contextual = [];
    if (query.toLowerCase().includes('food') || query.toLowerCase().includes('restaurant')) {
      contextual.push("fine dining", "street food", "brunch", "delivery");
    } else if (query.toLowerCase().includes('art')) {
      contextual.push("galleries", "exhibitions", "sculptures", "paintings");
    } else if (query.toLowerCase().includes('music')) {
      contextual.push("live music", "jazz bars", "festivals", "vinyl shops");
    } else if (query.toLowerCase().includes('night')) {
      contextual.push("clubs", "late night", "rooftop bars", "dancing");
    }

    const combined = [...contextual, ...filtered].slice(0, 12);
    
    return combined.map((title, index) => ({
      id: `related-${index}`,
      title
    }));
  };

  const relatedSearches = getRelatedSearches(currentSearch);

  return (
    <div className="border-t bg-card">
      <ScrollArea className="w-full">
        <div className="flex gap-2 px-4 py-3 pb-20">
          {relatedSearches.map((search) => (
            <Badge
              key={search.id}
              variant="secondary"
              className="cursor-pointer hover:bg-accent transition-colors px-3 py-1.5 capitalize whitespace-nowrap flex-shrink-0"
              onClick={() => onSearchClick(search.title)}
            >
              {search.title}
            </Badge>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}