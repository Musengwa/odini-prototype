import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { X, DollarSign, MapPin, ShieldCheck, Star } from "lucide-react";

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

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterState) => void;
  initialFilters: FilterState;
}

export function FilterModal({ isOpen, onClose, onApplyFilters, initialFilters }: FilterModalProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const handleBudgetChange = (value: number[]) => {
    setFilters(prev => ({
      ...prev,
      budgetRange: [value[0], value[1]]
    }));
  };

  const handleProximityChange = (value: number[]) => {
    setFilters(prev => ({
      ...prev,
      proximity: value[0]
    }));
  };

  const handleVerificationChange = (key: keyof FilterState['verificationStatus'], checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      verificationStatus: {
        ...prev.verificationStatus,
        [key]: checked
      }
    }));
  };

  const handleAmenityChange = (key: keyof FilterState['amenities'], checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [key]: checked
      }
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterState = {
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
    };
    setFilters(resetFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    
    // Check if budget is not default
    if (filters.budgetRange[0] !== 0 || filters.budgetRange[1] !== 500) count++;
    
    // Check if proximity is not default
    if (filters.proximity !== 25) count++;
    
    // Check verification status
    if (filters.verificationStatus.verified || filters.verificationStatus.unverified) count++;
    
    // Check amenities
    const activeAmenities = Object.values(filters.amenities).filter(Boolean).length;
    if (activeAmenities > 0) count++;
    
    return count;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[85vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="flex items-center gap-2">
            Filters
            {getActiveFilterCount() > 0 && (
              <Badge variant="secondary" className="text-xs">
                {getActiveFilterCount()}
              </Badge>
            )}
          </DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Budget Range */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <Label>Budget Range</Label>
            </div>
            <div className="px-3">
              <Slider
                value={filters.budgetRange}
                onValueChange={handleBudgetChange}
                max={500}
                min={0}
                step={10}
                className="w-full"
              />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-muted-foreground">${filters.budgetRange[0]}</span>
                <span className="text-sm text-muted-foreground">${filters.budgetRange[1]}+</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Proximity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Label>Proximity</Label>
            </div>
            <div className="px-3">
              <Slider
                value={[filters.proximity]}
                onValueChange={handleProximityChange}
                max={100}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-muted-foreground">1km</span>
                <span className="text-sm font-medium">{filters.proximity}km</span>
                <span className="text-sm text-muted-foreground">100km</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Verification Status */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              <Label>Verification Status</Label>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="verified"
                  checked={filters.verificationStatus.verified}
                  onCheckedChange={(checked) => handleVerificationChange('verified', !!checked)}
                />
                <Label htmlFor="verified" className="flex items-center gap-2">
                  Verified places
                  <ShieldCheck className="h-3 w-3 text-green-500" />
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="unverified"
                  checked={filters.verificationStatus.unverified}
                  onCheckedChange={(checked) => handleVerificationChange('unverified', !!checked)}
                />
                <Label htmlFor="unverified">Include unverified places</Label>
              </div>
            </div>
          </div>

          <Separator />

          {/* Amenities */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-muted-foreground" />
              <Label>Amenities</Label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries({
                parking: "Parking",
                wifi: "WiFi",
                petFriendly: "Pet Friendly",
                accessibility: "Accessible",
                familyFriendly: "Family Friendly",
                outdoor: "Outdoor Seating",
                indoor: "Indoor Seating",
                food: "Food Available"
              }).map(([key, label]) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={key}
                    checked={filters.amenities[key as keyof FilterState['amenities']]}
                    onCheckedChange={(checked) => handleAmenityChange(key as keyof FilterState['amenities'], !!checked)}
                  />
                  <Label htmlFor={key} className="text-sm leading-none">
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6 border-t">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}