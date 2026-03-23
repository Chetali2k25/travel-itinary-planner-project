import { CheckCircle2, Circle, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const ActivityCard = ({ activity, isSelected, onToggle }) => {
  const categoryColors = {
    adventure: "bg-primary text-primary-foreground",
    culture: "bg-secondary text-secondary-foreground",
    food: "bg-accent text-accent-foreground",
    nature: "bg-muted text-muted-foreground",
    relaxation: "bg-primary/80 text-primary-foreground",
  };

  return (
    <Card
      className={`cursor-pointer transition-all shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] ${
        isSelected ? "ring-2 ring-primary bg-primary/5" : ""
      }`}
      onClick={() => onToggle(activity.id)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="pt-1">
            {isSelected ? (
              <CheckCircle2 className="h-5 w-5 text-primary" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground" />
            )}
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-base leading-tight">{activity.name}</h3>

              {/* Category Badge */}
              <Badge
                className={categoryColors[activity.category.toLowerCase()] || "bg-muted"}
              >
                {activity.category}
              </Badge>

              {/* Cost Badge */}
              <Badge className="bg-green-100 text-green-800">
                💰 ₹{activity.cost ?? 0}
              </Badge>
            </div>

            {activity.description && (
              <p className="text-sm text-muted-foreground">{activity.description}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{activity.duration} mins</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{activity.location}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ActivityCard;
