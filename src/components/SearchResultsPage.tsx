import { useState, useEffect } from "react";
import { SearchHeader } from "./SearchHeader";
import { PinterestGrid } from "./PinterestGrid";
import { RelatedSearches } from "./RelatedSearches";
import { FilterModal } from "./FilterModal";
import { getSearchResults } from "../data/searchResults";
import { BottomNavbar } from "./BottomNavbar";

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

interface FilterState {
  budgetRange: [number, number];
  proximity: number;
  verificationStatus: {
    verified: boolean;
    unverified: boolean;
  };
  amenities: {
    parking: boolean;
    wifi: boolean;
    petFriendly: boolean;
    accessibility: boolean;
    familyFriendly: boolean;
    outdoor: boolean;
    indoor: boolean;
    food: boolean;
  };
}

interface SearchResultsPageProps {
  initialQuery: string;
  onBackToHome: () => void;
  onSearchChange: (query: string) => void;
  onNavigate: (page: string) => void;
  onCardClick: (item: SearchResult) => void;
}

export function SearchResultsPage({ initialQuery, onBackToHome, onSearchChange, onNavigate, onCardClick }: SearchResultsPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    budgetRange: [0, 500],
    proximity: 25,
    verificationStatus: {
      verified: false,
      unverified: false
    },
    amenities: {
      parking: false,
      wifi: false,
      petFriendly: false,
      accessibility: false,
      familyFriendly: false,
      outdoor: false,
      indoor: false,
      food: false
    }
  });

  // Get search results based on query
  const searchResults = getSearchResults(searchQuery);

  // Filter results based on search query and filters
  const filteredResults = searchResults.filter(result => {
    // Text search filter
    const matchesSearch = result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         result.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Budget filter
    const matchesBudget = result.price >= filters.budgetRange[0] && 
                         (filters.budgetRange[1] === 500 ? true : result.price <= filters.budgetRange[1]);
    
    // Verification filter
    const matchesVerification = (!filters.verificationStatus.verified && !filters.verificationStatus.unverified) ||
                               (filters.verificationStatus.verified && result.isVerified) ||
                               (filters.verificationStatus.unverified && !result.isVerified);
    
    return matchesSearch && matchesBudget && matchesVerification;
  });

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearchChange(value);
  };

  const handleFilterClick = () => {
    setIsFilterOpen(true);
  };

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleRelatedSearchClick = (search: string) => {
    setSearchQuery(search);
    onSearchChange(search);
  };

  // Update search query when initial query changes
  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SearchHeader
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onFilterClick={handleFilterClick}
      />
      
      <main className="flex-1 flex flex-col">
        <PinterestGrid results={filteredResults} onCardClick={onCardClick} />
      </main>

      <RelatedSearches
        currentSearch={searchQuery}
        onSearchClick={handleRelatedSearchClick}
      />

      <BottomNavbar currentPage="search" onNavigate={onNavigate} />

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={filters}
      />
    </div>
  );
}