import { useState } from "react";
import { MoreHorizontal, Star, ShieldCheck, MapPin, Calendar } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ActionsModal } from "./ActionsModal";

interface PinterestCardProps {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  rating: number;
  isVerified: boolean;
  location: string;
  date?: string;
  isEvent?: boolean;
  height: number;
  onCardClick?: () => void;
}

export function PinterestCard({
  id,
  title,
  imageUrl,
  price,
  rating,
  isVerified,
  location,
  date,
  isEvent = false,
  height,
  onCardClick
}: PinterestCardProps) {
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const handleActionsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsActionsOpen(true);
  };

  const handleCardClick = () => {
    onCardClick?.();
  };

  return (
    <>
      <div 
        className="group cursor-pointer break-inside-avoid mb-4"
        onClick={handleCardClick}
        style={{ height: `${height}px` }}
      >
        <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
          {/* Image Container */}
          <div className="relative flex-1 min-h-0">
            {isImageLoading && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
              onLoad={() => setIsImageLoading(false)}
              onError={() => setIsImageLoading(false)}
            />
            
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
            
            {/* Verification Badge - Top Right */}
            {isVerified && (
              <div className="absolute top-2 right-2">
                <Badge className="bg-green-500/90 text-white border-0 backdrop-blur-sm">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
            )}
            
            {/* Actions Button - Top Right (when not verified) */}
            <Button
              variant="ghost"
              size="icon"
              className={`absolute top-2 ${isVerified ? 'right-20' : 'right-2'} w-8 h-8 bg-white/80 hover:bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity`}
              onClick={handleActionsClick}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            
            {/* Price - Bottom Left */}
            <div className="absolute bottom-2 left-2">
              <Badge className="bg-white/90 text-black border-0 backdrop-blur-sm">
                ZMW {price}
              </Badge>
            </div>
            
            {/* Rating - Bottom Right */}
            <div className="absolute bottom-2 right-2">
              <Badge className="bg-white/90 text-black border-0 backdrop-blur-sm flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                {rating.toFixed(1)}
              </Badge>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-3 space-y-2 flex-shrink-0">
            <h3 className="line-clamp-2 leading-snug">{title}</h3>
            
            <div className="space-y-1">
              {isEvent && date && (
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Calendar className="w-3 h-3" />
                  <span>{date}</span>
                </div>
              )}
              
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ActionsModal
        isOpen={isActionsOpen}
        onClose={() => setIsActionsOpen(false)}
        itemTitle={title}
        itemId={id}
      />
    </>
  );
}