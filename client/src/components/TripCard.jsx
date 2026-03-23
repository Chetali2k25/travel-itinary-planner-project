import { Calendar, MapPin, Trash2 } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { toast } from "sonner";

const TripCard = ({trip, onClick, onDelete}) => {
  
  return (
    <Card
      className="relative border border-border transition-all hover:shadow-lg"
      onClick={() => onClick(trip.id)}
    >
      {/* Delete Icon Button */}
      <button
         onClick={(e) => {
          e.stopPropagation();
          onDelete?.(trip.id);
         }}
        className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition cursor-pointer"
        title="Delete Trip"
      >
        <Trash2 className="h-5 w-5" />
      </button>

      <CardContent className="p-6">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            {trip.destination}
          </h3>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">
              {new Date(trip.startDate).toLocaleDateString()} -{" "}
              {new Date(trip.endDate).toLocaleDateString()}
            </span>
          </div>

          <div className="pt-2">
            <Button
              variant="outline"
              className="w-full bg-blue-50 hover:bg-blue-100 cursor-pointer"
            >
              Add Activities
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TripCard;
