import { useState } from "react";
import { ArrowLeft, Star, MapPin, Clock, Phone, Globe, Heart, Share, MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Card, CardContent } from "./ui/card";
import { Slider } from "./ui/slider";
import { Textarea } from "./ui/textarea";
import { SearchResult } from "../data/searchResults";
import { PinterestCard } from "./PinterestCard";

interface DetailPageProps {
  item: SearchResult;
  relatedItems: SearchResult[];
  onBack: () => void;
  onMakeVisit: () => void;
}

export function DetailPage({ item, relatedItems, onBack, onMakeVisit }: DetailPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [userRating, setUserRating] = useState([5]);
  const [reviewText, setReviewText] = useState("");
  const [isFavorited, setIsFavorited] = useState(false);

  const allImages = [item.imageUrl, ...item.additionalImages];

  const handleSubmitReview = () => {
    console.log("Review submitted:", { rating: userRating[0], text: reviewText });
    setReviewText("");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorited(!isFavorited)}
            >
              <Heart className={`h-5 w-5 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={allImages[currentImageIndex]}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Image indicators */}
        {allImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {allImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Price and Rating Overlay */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-white/90 text-black border-0">
            ZMW {item.price}
          </Badge>
          {item.isVerified && (
            <Badge className="bg-green-500/90 text-white border-0">
              Verified
            </Badge>
          )}
        </div>
        
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-black border-0 flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            {item.rating.toFixed(1)} ({item.reviewCount})
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Title and Location */}
        <div>
          <h1 className="mb-2">{item.title}</h1>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{item.address}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">{item.description}</p>

        {/* Contact Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{item.openingHours}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{item.phoneNumber}</span>
          </div>
          {item.website && (
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-primary">{item.website}</span>
            </div>
          )}
        </div>

        <Separator />

        {/* Amenities */}
        <div>
          <h3 className="mb-3">Amenities</h3>
          <div className="flex flex-wrap gap-2">
            {item.amenities.map((amenity, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {amenity}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Rating Input */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <h3>Rate this place</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Your rating:</span>
                <div className="flex items-center gap-2">
                  <Slider
                    value={userRating}
                    onValueChange={setUserRating}
                    max={5}
                    min={1}
                    step={1}
                    className="w-24"
                  />
                  <span className="text-sm font-medium">{userRating[0]}/5</span>
                </div>
              </div>
              <Textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience..."
                rows={3}
              />
              <Button onClick={handleSubmitReview} size="sm">
                Submit Review
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Make Visit Button */}
        <Button onClick={onMakeVisit} className="w-full h-12" size="lg">
          Make Visit - zmw {item.price}
        </Button>

        <Separator />

        {/* Related Places */}
        <div>
          <h3 className="mb-4">You may also like these</h3>
          <div className="grid grid-cols-2 gap-3">
            {relatedItems.slice(0, 4).map((relatedItem) => (
              <PinterestCard
                key={relatedItem.id}
                id={relatedItem.id}
                title={relatedItem.title}
                imageUrl={relatedItem.imageUrl}
                price={relatedItem.price}
                rating={relatedItem.rating}
                isVerified={relatedItem.isVerified}
                location={relatedItem.location}
                date={relatedItem.date}
                isEvent={relatedItem.isEvent}
                height={200}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}