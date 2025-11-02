import { useState, useEffect, useRef } from "react";
import { Send, ArrowLeft, MoreVertical, Bot } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { BottomNavbar } from "./BottomNavbar";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
  quickReplies?: string[];
}

interface ChatPageProps {
  onNavigate: (page: string) => void;
  onBack?: () => void;
}

export function ChatPage({ onNavigate, onBack }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your travel assistant. I can help you with bookings, recommendations, and answer any questions about your visits. How can I help you today?",
      isBot: true,
      timestamp: new Date(Date.now() - 60000),
      quickReplies: ["Find restaurants", "My bookings", "Need help", "Popular places"]
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): { content: string; quickReplies?: string[] } => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('booking') || message.includes('reservation')) {
      return {
        content: "I can help you with your bookings! You have 2 upcoming reservations:\n\n• Paradise Beach Resort - Jan 15, 2025\n• Electric Pulse Nightclub - Tomorrow at 10 PM\n\nWould you like to modify or cancel any of these?",
        quickReplies: ["View details", "Cancel booking", "Modify booking", "New booking"]
      };
    } else if (message.includes('restaurant') || message.includes('food') || message.includes('dining')) {
      return {
        content: "Great choice! I found some amazing restaurants near you:\n\n🍽️ The Garden Restaurant & Bar (4.5★)\n🍕 Italian Bistro Downtown (4.7★)\n🍜 Fusion Kitchen (4.3★)\n\nWould you like to see more details or make a reservation?",
        quickReplies: ["View menu", "Book table", "Show more", "Price range"]
      };
    } else if (message.includes('help') || message.includes('support')) {
      return {
        content: "I'm here to help! Here are some things I can assist you with:\n\n• Finding and booking venues\n• Managing your reservations\n• Getting recommendations\n• Providing directions and contact info\n• Answering questions about amenities\n\nWhat specific help do you need?",
        quickReplies: ["Booking issues", "Payment help", "Find venues", "Account settings"]
      };
    } else if (message.includes('popular') || message.includes('trending')) {
      return {
        content: "Here are the most popular places right now:\n\n🔥 Skyline Rooftop Lounge (4.6★) - City views\n🎵 Jazz & Blues Underground (4.4★) - Live music\n🏖️ Paradise Beach Resort (4.8★) - Luxury stay\n\nThese venues are trending and have great reviews!",
        quickReplies: ["Book now", "Save to favorites", "Show more", "Filter by price"]
      };
    } else if (message.includes('price') || message.includes('cost') || message.includes('budget')) {
      return {
        content: "I can help you find places within your budget! What's your price range?\n\n💰 Budget-friendly ($0-$50)\n💳 Mid-range ($51-$150)\n💎 Premium ($151-$300)\n🏆 Luxury ($300+)",
        quickReplies: ["Under $50", "$50-$150", "$150-$300", "Over $300"]
      };
    } else if (message.includes('location') || message.includes('near') || message.includes('where')) {
      return {
        content: "I can show you places near your location! Currently showing venues within 25km of your area. Would you like to:\n\n📍 Expand search radius\n🗺️ Search specific neighborhood\n🚗 Filter by distance",
        quickReplies: ["Expand radius", "Downtown area", "Nearby only", "All locations"]
      };
    } else if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
      return {
        content: "Hello there! 👋 I'm excited to help you discover amazing places and manage your visits. What are you looking for today?",
        quickReplies: ["Find restaurants", "Book entertainment", "My reservations", "Browse popular"]
      };
    } else if (message.includes('thank') || message.includes('thanks')) {
      return {
        content: "You're very welcome! I'm always here to help make your experiences better. Is there anything else you'd like to know about?",
        quickReplies: ["Find more places", "Check bookings", "Get recommendations", "All done"]
      };
    } else {
      return {
        content: "I understand you're asking about that! While I'm getting better at understanding all questions, I'm specialized in helping with:\n\n• Venue recommendations and bookings\n• Managing your reservations\n• Finding places by category or budget\n\nHow can I help you with your next visit?",
        quickReplies: ["Find venues", "My bookings", "Get recommendations", "Talk to human"]
      };
    }
  };

  const sendMessage = async (content: string, isQuickReply = false) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      isBot: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText("");

    // Show typing indicator
    setIsTyping(true);
    
    // Simulate bot thinking time
    await new Promise(resolve => setTimeout(resolve, isQuickReply ? 800 : 1500));
    
    setIsTyping(false);

    // Add bot response
    const botResponse = getBotResponse(content);
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: botResponse.content,
      isBot: true,
      timestamp: new Date(),
      quickReplies: botResponse.quickReplies
    };
    
    setMessages(prev => [...prev, botMessage]);
  };

  const handleSendMessage = () => {
    sendMessage(inputText);
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply, true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b">
        <div className="flex items-center gap-3 p-4">
          {onBack && (
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Bot className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h2 className="leading-tight">Travel Assistant</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-muted-foreground">Online</span>
            </div>
          </div>
          
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`flex gap-2 max-w-[85%] ${message.isBot ? 'flex-row' : 'flex-row-reverse'}`}>
              {message.isBot && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`flex flex-col ${message.isBot ? 'items-start' : 'items-end'}`}>
                <div
                  className={`px-4 py-2 rounded-2xl whitespace-pre-line ${
                    message.isBot
                      ? 'bg-muted text-foreground rounded-tl-sm'
                      : 'bg-primary text-primary-foreground rounded-tr-sm'
                  }`}
                >
                  {message.content}
                </div>
                
                <span className="text-xs text-muted-foreground mt-1">
                  {formatTime(message.timestamp)}
                </span>
                
                {/* Quick Replies */}
                {message.quickReplies && (
                  <div className="flex flex-wrap gap-2 mt-2 max-w-full">
                    {message.quickReplies.map((reply, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent transition-colors text-xs py-1 px-2"
                        onClick={() => handleQuickReply(reply)}
                      >
                        {reply}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-2 max-w-[85%]">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              
              <div className="bg-muted px-4 py-2 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-background p-4">
        <div className="flex gap-2 items-end">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            size="icon"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <BottomNavbar currentPage="chat" onNavigate={onNavigate} />
    </div>
  );
}