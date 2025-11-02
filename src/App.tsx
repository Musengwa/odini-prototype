import { useState } from "react";
import { SearchHeader } from "./components/SearchHeader";
import { CategoryGrid } from "./components/CategoryGrid";
import { FilterModal } from "./components/FilterModal";
import { SearchResultsPage } from "./components/SearchResultsPage";
import { DetailPage } from "./components/DetailPage";
import { PaymentPage } from "./components/PaymentPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { ChatPage } from "./components/ChatPage";
import { BottomNavbar } from "./components/BottomNavbar";
import { SearchResult, getSearchResults } from "./data/searchResults";

interface SearchCategory {
  id: string;
  title: string;
  imageUrl: string;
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

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'search' | 'detail' | 'payment' | 'notifications' | 'chat' | 'explore' | 'favorites' | 'profile'>('home');
  const [selectedItem, setSelectedItem] = useState<SearchResult | null>(null);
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

  const visitsForYou: SearchCategory[] = [
    {
      id: "nightlife",
      title: "Night life",
      imageUrl: "https://images.unsplash.com/photo-1682344439128-c1ae6f8d4c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMGxpZmUlMjBjaXR5JTIwbGlnaHRzfGVufDF8fHx8MTc1NzE0ODcwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "art",
      title: "Art",
      imageUrl: "https://images.unsplash.com/photo-1533158388470-9a56699990c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMHBhaW50aW5nfGVufDF8fHx8MTc1NzA5MzgzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "food",
      title: "Food",
      imageUrl: "https://images.unsplash.com/photo-1687686515394-5f5b7d50b01b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwY3Vpc2luZXxlbnwxfHx8fDE3NTcxNDg3MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "travel",
      title: "Travel",
      imageUrl: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3MTQ4NzA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "fashion",
      title: "Fashion",
      imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGV8ZW58MXx8fHwxNzU3MDYzMTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "mountains",
      title: "Mountains",
      imageUrl: "https://images.unsplash.com/photo-1736010755349-27be14cd2c7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbnMlMjBuYXR1cmV8ZW58MXx8fHwxNzU3MTUwMTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "coffee",
      title: "Coffee",
      imageUrl: "https://images.unsplash.com/photo-1697379607691-acf51e365497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjYWZlfGVufDF8fHx8MTc1NzE1MDEwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "books",
      title: "Books",
      imageUrl: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHJlYWRpbmd8ZW58MXx8fHwxNzU3MDcwMDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "fitness",
      title: "Fitness",
      imageUrl: "https://images.unsplash.com/photo-1618688862225-ac941a9da58f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dHxlbnwxfHx8fDE3NTcxMzE5NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "music",
      title: "Music",
      imageUrl: "https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnR8ZW58MXx8fHwxNzU3MTUwMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const popularVisitsToday: SearchCategory[] = [
    {
      id: "nearme",
      title: "Near me",
      imageUrl: "https://images.unsplash.com/photo-1731082154898-2e63df0f2a42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXAlMjBsb2NhdGlvbiUyMHBpbnxlbnwxfHx8fDE3NTcwODkxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "popular",
      title: "Trending",
      imageUrl: "https://images.unsplash.com/photo-1729215459766-538d1f06cfe2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZGluZyUyMHBvcHVsYXJ8ZW58MXx8fHwxNzU3MTQ4NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "homedecor",
      title: "Home decor",
      imageUrl: "https://images.unsplash.com/photo-1724861233646-0f469e9ee27f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTcwMzE4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "photography",
      title: "Photography",
      imageUrl: "https://images.unsplash.com/photo-1622319977720-9949ac28adc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYXxlbnwxfHx8fDE3NTcxNDg3MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "shopping",
      title: "Shopping",
      imageUrl: "https://images.unsplash.com/photo-1531152369337-1d0b0b9ef20d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMHN0cmVldHxlbnwxfHx8fDE3NTcxNTAxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "beach",
      title: "Beach",
      imageUrl: "https://images.unsplash.com/photo-1647962431451-d0fdaf1cf21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldHxlbnwxfHx8fDE3NTcwNzU1MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "cityscape",
      title: "City life",
      imageUrl: "https://images.unsplash.com/photo-1493134799591-2c9eed26201a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NTcwNzYxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "garden",
      title: "Garden",
      imageUrl: "https://images.unsplash.com/photo-1625720375970-137907e1de41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBmbG93ZXJzfGVufDF8fHx8MTc1NzE1MDExN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "technology",
      title: "Technology",
      imageUrl: "https://images.unsplash.com/photo-1646766360897-34c92cb6545a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZ2FkZ2V0c3xlbnwxfHx8fDE3NTcxNDgxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "livingstone",
      title: "Livingstone",
      imageUrl: "https://images.unsplash.com/photo-1755195602030-2260f5b40c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZpbmdzdG9uZSUyMHdhdGVyZmFsbHxlbnwxfHx8fDE3NTcxNDg3MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    // If there's a search query and we're on home, go to search results
    if (value.trim() && currentPage === 'home') {
      setCurrentPage('search');
    }
    // If search is cleared and we're on search results, go back to home
    if (!value.trim() && currentPage === 'search') {
      setCurrentPage('home');
    }
  };

  const handleFilterClick = () => {
    setIsFilterOpen(true);
  };

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    console.log("Filters applied:", newFilters);
  };

  const handleCategoryClick = (category: SearchCategory) => {
    console.log("Category clicked:", category.title);
    setSearchQuery(category.title);
    setCurrentPage('search');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSearchQuery("");
  };

  const handleCardClick = (item: SearchResult) => {
    setSelectedItem(item);
    setCurrentPage('detail');
  };

  const handleMakeVisit = () => {
    setCurrentPage('payment');
  };

  const handlePaymentComplete = () => {
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    setCurrentPage('home');
    setSelectedItem(null);
    setSearchQuery("");
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as any);
    if (page === 'home') {
      setSearchQuery("");
      setSelectedItem(null);
    }
  };

  const handleDetailBack = () => {
    setCurrentPage('search');
  };

  const handlePaymentBack = () => {
    setCurrentPage('detail');
  };

  const allCategories = [...visitsForYou, ...popularVisitsToday];

  const filteredVisitsForYou = searchQuery
    ? visitsForYou.filter(category =>
        category.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : visitsForYou;

  const filteredPopularVisits = searchQuery
    ? popularVisitsToday.filter(category =>
        category.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : popularVisitsToday;

  // Show payment page
  if (currentPage === 'payment' && selectedItem) {
    return (
      <PaymentPage
        item={selectedItem}
        onBack={handlePaymentBack}
        onPaymentComplete={handlePaymentComplete}
      />
    );
  }

  // Show detail page
  if (currentPage === 'detail' && selectedItem) {
    const allResults = getSearchResults(selectedItem.category);
    const relatedItems = allResults.filter(item => item.id !== selectedItem.id).slice(0, 4);
    
    return (
      <DetailPage
        item={selectedItem}
        relatedItems={relatedItems}
        onBack={handleDetailBack}
        onMakeVisit={handleMakeVisit}
      />
    );
  }

  // Show search results page if we have a search query or are on search page
  if (currentPage === 'search') {
    return (
      <SearchResultsPage
        initialQuery={searchQuery}
        onBackToHome={handleBackToHome}
        onSearchChange={handleSearchChange}
        onNavigate={handleNavigate}
        onCardClick={handleCardClick}
      />
    );
  }

  // Show notifications page
  if (currentPage === 'notifications') {
    return (
      <NotificationsPage onNavigate={handleNavigate} />
    );
  }

  // Show chat page
  if (currentPage === 'chat') {
    return (
      <ChatPage onNavigate={handleNavigate} />
    );
  }

  // Show placeholder pages for other nav items
  if (currentPage === 'explore') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pb-20">
        <h1>Explore Page</h1>
        <p className="text-muted-foreground">Coming soon...</p>
        <BottomNavbar currentPage="explore" onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentPage === 'favorites') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pb-20">
        <h1>Favorites Page</h1>
        <p className="text-muted-foreground">Coming soon...</p>
        <BottomNavbar currentPage="favorites" onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentPage === 'profile') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pb-20">
        <h1>Profile Page</h1>
        <p className="text-muted-foreground">Coming soon...</p>
        <BottomNavbar currentPage="profile" onNavigate={handleNavigate} />
      </div>
    );
  }

  // Show home page
  return (
    <div className="min-h-screen bg-background pb-20">
      <SearchHeader
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onFilterClick={handleFilterClick}
      />
      
      <main className="pb-safe pt-6 bg-[rgba(112,7,61,0)]">
        {!searchQuery ? (
          <>
            <CategoryGrid
              title="Visits for you"
              categories={visitsForYou}
              onCategoryClick={handleCategoryClick}
            />
            <CategoryGrid
              title="Popular visits today"
              categories={popularVisitsToday}
              onCategoryClick={handleCategoryClick}
            />
          </>
        ) : (
          <>
            {filteredVisitsForYou.length > 0 && (
              <CategoryGrid
                title="Visits for you"
                categories={filteredVisitsForYou}
                onCategoryClick={handleCategoryClick}
              />
            )}
            {filteredPopularVisits.length > 0 && (
              <CategoryGrid
                title="Popular visits today"
                categories={filteredPopularVisits}
                onCategoryClick={handleCategoryClick}
              />
            )}
          </>
        )}
      </main>

      <BottomNavbar currentPage="home" onNavigate={handleNavigate} />

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={filters}
      />
    </div>
  );
}