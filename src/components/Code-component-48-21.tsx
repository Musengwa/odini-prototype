import { useState } from "react";
import { Bell, Check, X, Clock, MapPin, CreditCard, Gift, Star, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { BottomNavbar } from "./BottomNavbar";

interface Notification {
  id: string;
  type: 'booking' | 'reminder' | 'promotion' | 'review' | 'message';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  actionLabel?: string;
  imageUrl?: string;
}

interface NotificationsPageProps {
  onNavigate: (page: string) => void;
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your visit to Paradise Beach Resort has been confirmed for Jan 15, 2025',
      time: '2 minutes ago',
      isRead: false,
      actionLabel: 'View Details',
      imageUrl: 'https://images.unsplash.com/photo-1680096025643-d41f6aeff989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcmVzb3J0fGVufDF8fHx8MTc1NzIzMTY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Upcoming Visit Reminder',
      message: 'Don\'t forget your reservation at Electric Pulse Nightclub tomorrow at 10 PM',
      time: '1 hour ago',
      isRead: false,
      actionLabel: 'Set Reminder'
    },
    {
      id: '3',
      type: 'promotion',
      title: '🎉 Special Offer',
      message: 'Get 30% off your next booking at any verified venue this weekend!',
      time: '3 hours ago',
      isRead: true,
      actionLabel: 'Browse Deals'
    },
    {
      id: '4',
      type: 'message',
      title: 'New Message',
      message: 'Paradise Beach Resort: "Thank you for your booking! Here are some tips for your visit..."',
      time: '5 hours ago',
      isRead: false,
      actionLabel: 'Reply'
    },
    {
      id: '5',
      type: 'review',
      title: 'Review Request',
      message: 'How was your experience at The Garden Restaurant & Bar? Share your feedback!',
      time: '1 day ago',
      isRead: true,
      actionLabel: 'Write Review',
      imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGluaW5nfGVufDF8fHx8MTc1NzE4Nzg0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '6',
      type: 'booking',
      title: 'Payment Processed',
      message: 'Payment of $450 for Safari Adventure Experience has been successfully processed',
      time: '2 days ago',
      isRead: true,
      actionLabel: 'View Receipt'
    },
    {
      id: '7',
      type: 'promotion',
      title: 'New Venues Added',
      message: 'Check out 15 new verified venues in your area, including rooftop bars and luxury spas',
      time: '3 days ago',
      isRead: true,
      actionLabel: 'Explore'
    },
    {
      id: '8',
      type: 'reminder',
      title: 'Rate Your Recent Visits',
      message: 'Help others discover great places by rating your recent visits to 3 venues',
      time: '1 week ago',
      isRead: true,
      actionLabel: 'Rate Now'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return <MapPin className="w-5 h-5 text-green-500" />;
      case 'reminder':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'promotion':
        return <Gift className="w-5 h-5 text-purple-500" />;
      case 'review':
        return <Star className="w-5 h-5 text-yellow-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-indigo-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const handleNotificationAction = (notification: Notification) => {
    markAsRead(notification.id);
    
    // Handle different action types
    switch (notification.type) {
      case 'message':
        onNavigate('chat');
        break;
      case 'booking':
      case 'review':
        // Could navigate to booking details or review page
        console.log('Navigate to details for:', notification.title);
        break;
      case 'promotion':
        onNavigate('search');
        break;
      default:
        console.log('Action for:', notification.actionLabel);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6" />
            <h1>Notifications</h1>
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white border-0 text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="text-primary"
            >
              Mark all read
            </Button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Bell className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="mb-2">No notifications</h3>
            <p className="text-muted-foreground">You're all caught up!</p>
          </div>
        ) : (
          notifications.map((notification, index) => (
            <Card
              key={notification.id}
              className={`transition-colors ${
                !notification.isRead ? 'bg-accent/50' : ''
              }`}
            >
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className={`truncate ${!notification.isRead ? 'font-medium' : ''}`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-6 h-6"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                      {notification.message}
                    </p>
                    
                    {notification.imageUrl && (
                      <div className="mb-3">
                        <img
                          src={notification.imageUrl}
                          alt=""
                          className="w-full h-32 object-cover rounded-md"
                        />
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification.time}
                      </span>
                      
                      <div className="flex gap-2">
                        {!notification.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs h-auto py-1 px-2"
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Mark read
                          </Button>
                        )}
                        
                        {notification.actionLabel && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleNotificationAction(notification)}
                            className="text-xs h-auto py-1 px-3"
                          >
                            {notification.actionLabel}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              
              {index < notifications.length - 1 && <Separator />}
            </Card>
          ))
        )}
      </div>

      <BottomNavbar currentPage="notifications" onNavigate={onNavigate} />
    </div>
  );
}