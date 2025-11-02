import { Dialog, DialogContent } from "./ui/dialog";
import { Button } from "./ui/button";
import { X, Trash2, Heart, Share, MapPin } from "lucide-react";
import { Separator } from "./ui/separator";

interface ActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemTitle: string;
  itemId: string;
}

export function ActionsModal({ isOpen, onClose, itemTitle, itemId }: ActionsModalProps) {
  const handleAction = (action: string) => {
    console.log(`${action} action for:`, itemTitle);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xs mx-auto p-0 gap-0">
        <div className="flex items-center justify-between p-4 pb-2">
          <h3 className="truncate mr-2">{itemTitle}</h3>
          <Button variant="ghost" size="icon" onClick={onClose} className="flex-shrink-0">
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="px-4 pb-4">
          <div className="space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start h-auto py-3 px-3"
              onClick={() => handleAction('remove')}
            >
              <Trash2 className="w-4 h-4 mr-3" />
              Remove
            </Button>
            
            <Button
              variant="ghost"
              className="w-full justify-start h-auto py-3 px-3"
              onClick={() => handleAction('favorite')}
            >
              <Heart className="w-4 h-4 mr-3" />
              Add to favorites
            </Button>
            
            <Button
              variant="ghost"
              className="w-full justify-start h-auto py-3 px-3"
              onClick={() => handleAction('share')}
            >
              <Share className="w-4 h-4 mr-3" />
              Share
            </Button>
            
            <Separator className="my-2" />
            
            <Button
              variant="ghost"
              className="w-full justify-start h-auto py-3 px-3"
              onClick={() => handleAction('makeTrip')}
            >
              <MapPin className="w-4 h-4 mr-3" />
              Make trip
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}