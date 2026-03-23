import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sparkles, AlertCircle, Loader2 } from "lucide-react"; // ✅ Added loader icon
import NavBar from "../components/Navbar";
import ActivityCard from "../components/ActivityCard";
import { Button } from "../components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { toast } from "sonner";
import axios from "axios";

const API_SERVER_URL = import.meta.env.VITE_API_SERVER_URL;

const Activities = () => {
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [currentTrip, setCurrentTrip] = useState(null);
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // ✅ Loading state added
  const { tripId } = useParams();
  const navigate = useNavigate();

  // ✅ Load trip + activities
  useEffect(() => {
    const run = async () => {
      try {
        const tripRes = await axios.get(`${API_SERVER_URL}/trips/${tripId}`);
        setCurrentTrip(tripRes.data);

        const actRes = await axios.get(`${API_SERVER_URL}/activities`, {
          params: { destination: tripRes.data.destination },
        });
        setActivities(actRes.data);
        console.log("Fetched activities:", actRes.data);
      } catch (err) {
        console.error("Failed to load trip/activities:", err);
        toast.error("Unable to load trip or activities. Please try again.");
      }
    };

    run();
  }, [tripId, navigate]);

  // ✅ Toggle selection
  const handleToggleActivity = (id) => {
    setSelectedActivities((prev) =>
      prev.includes(id)
        ? prev.filter((actId) => actId !== id)
        : [...prev, id]
    );
  };

  // ✅ Generate itinerary
  const handleGenerateItinerary = async () => {
    if (!currentTrip) {
      toast.error("Please create a trip first");
      navigate("/");
      return;
    }

    const start = new Date(currentTrip.startDate);
    const end = new Date(currentTrip.endDate);
    if (isNaN(start) || isNaN(end)) {
      toast.error("Invalid trip dates");
      return;
    }

    const dayCount = Math.max(
      1,
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
    );

    if (!Array.isArray(selectedActivities) || selectedActivities.length < dayCount) {
      toast.error(`Please select at least ${dayCount} activities.`);
      return;
    }

    setIsLoading(true);
    try {
      await axios.post(`${API_SERVER_URL}/schedule/${tripId}/generate`, {
        activityIds: selectedActivities,
      });

      toast.success("Itinerary generated successfully!");
      navigate(`/itinerary/${tripId}`);
    } catch (error) {
      console.error("❌ Error generating itinerary:", error);

      const message =
        error.response?.data?.message ||
        (error.request
          ? "Network error — please check your connection."
          : "Failed to generate itinerary. Please try again.");

      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Choose Your Activities
            </h1>
            <p className="text-muted-foreground">
              Select the activities you'd like to experience on your trip
            </p>
          </div>

          {/* Trip Info Alert */}
          {currentTrip && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Trip to {currentTrip.destination}</AlertTitle>
              <AlertDescription>
                {new Date(currentTrip.startDate).toLocaleDateString()} -{" "}
                {new Date(currentTrip.endDate).toLocaleDateString()}
              </AlertDescription>
            </Alert>
          )}

          {/* Selected Count + Top Action */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {selectedActivities.length}{" "}
              {selectedActivities.length === 1 ? "activity" : "activities"} selected
            </p>
            {selectedActivities.length > 0 && (
              <Button
                onClick={handleGenerateItinerary}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                disabled={isLoading} // ✅ Disable when loading
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Itinerary
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Activities Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {activities.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>No activities found</AlertTitle>
                <AlertDescription>
                  There are no activities available for this destination.
                </AlertDescription>
              </Alert>
            ) : (
              activities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  isSelected={selectedActivities.includes(activity.id)}
                  onToggle={handleToggleActivity}
                />
              ))
            )}
          </div>

          {/* Bottom Sticky Action */}
          {selectedActivities.length > 0 && (
            <div className="sticky bottom-6 flex justify-center">
              <Button
                onClick={handleGenerateItinerary}
                size="lg"
                className="shadow-lg flex items-center gap-2 bg-green-600 hover:bg-green-700"
                disabled={isLoading} // ✅ Prevent duplicates
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating Itinerary...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate Itinerary ({selectedActivities.length})
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Activities;
