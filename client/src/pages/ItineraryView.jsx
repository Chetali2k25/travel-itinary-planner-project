import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/Navbar";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CalendarDays, ArrowLeft } from "lucide-react";

const API_SERVER_URL = import.meta.env.VITE_API_SERVER_URL;

export default function ItineraryView() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🧩 Fetch trip details + itinerary
  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await axios.get(`${API_SERVER_URL}/trips/${tripId}`);
        setTrip(res.data);
      } catch (err) {
        console.error("Error fetching itinerary:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [tripId]);

  // 🧠 Group activities by dayNumber
  const groupedByDay = useMemo(() => {
    if (!trip?.activities) return {};
    return trip.activities.reduce((acc, item) => {
      const day = item.dayNumber || 1;
      if (!acc[day]) acc[day] = [];
      acc[day].push(item);
      return acc;
    }, {});
  }, [trip]);

  if (loading) return <div className="p-6 text-center">Loading itinerary...</div>;
  if (!trip) return <div className="p-6 text-center">Trip not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">{trip.destination}</h1>
            <p className="text-muted-foreground">
              {new Date(trip.startDate).toLocaleDateString()} –{" "}
              {new Date(trip.endDate).toLocaleDateString()}
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
        </div>

        {/* Itinerary Section */}
        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
          <CalendarDays className="h-5 w-5" /> Your Itinerary
        </h2>

        {trip.activities.length === 0 ? (
          <Card className="p-6 text-center text-muted-foreground">
            No itinerary generated yet. Go back and generate one.
          </Card>
        ) : (
          Object.entries(groupedByDay).map(([day, items]) => (
            <Card key={day} className="p-4 mb-4 shadow-sm">
              <h3 className="text-lg font-semibold mb-3">Day {day}</h3>
              {items.map((it) => (
                <div
                  key={it.id}
                  className="flex justify-between items-center border-b py-2 last:border-none"
                >
                  <div>
                    <p className="font-medium">{it.activity.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {it.activity.category} • {it.activity.duration} mins
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">{it.activity.location}</p>
                </div>
              ))}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
