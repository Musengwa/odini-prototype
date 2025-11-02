import { Home, Search, Heart, User, Bell, MessageCircle } from "lucide-react";

interface BottomNavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function BottomNavbar({ currentPage, onNavigate }: BottomNavbarProps) {
  const navItems = [
    { id: 'search', icon: Home, label: 'Home' },
    { id: 'home', icon: Search, label: 'Search' },
    { id: 'notifications', icon: Bell, label: 'Alerts' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#C67f85]/20 z-50">
      <div className="flex items-center justify-around h-16 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-2 transition-colors ${
                isActive 
                  ? 'text-[#8f4151]' 
                  : 'text-[#C67f85] hover:text-[#8f4151]'
              }`}
            >
              <Icon className={`h-5 w-5 mb-1 ${isActive ? 'fill-[#8f4151]' : ''}`} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}