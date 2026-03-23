import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/Navbar";
import TripCard from "../components/TripCard";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, MapPin } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
const API_SERVER_URL = import.meta.env.VITE_API_SERVER_URL;

const UserTrips = () => {

  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);


 useEffect(() => {
  const fetchTrips = async () => {
    try {
      const response = await axios.get(`${API_SERVER_URL}/trips`);
      setTrips(response.data);
    } catch (error) {
      console.error("Error fetching trips:", error);
    }
  };

  fetchTrips();
}, []);


  const handleTripClick = (tripId) => {
    navigate(`/activities/${tripId}`);
  };
  
  // Add under other hooks/state:
const handleDeleteTrip = async (tripId, destination) => {
  const ok = window.confirm(`Are you sure you want to delete ${destination} trip?`);
  if (!ok) return;

  try {
    await axios.delete(`${API_SERVER_URL}/trips/${tripId}`);
    setTrips((prev) => prev.filter((t) => t.id !== tripId));
    toast.success(`${destination} Trip deleted successfully`);
  } catch (error) {
    console.error("Error deleting trip:", error);
    alert("Failed to delete trip. Please try again.");
  }
};

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Your Trips
              </h1>
              <p className="text-muted-foreground">
                Select a trip to add activities and create your itinerary
              </p>
            </div>
            <Button onClick={() => navigate("/")} className="bg-gray-200 cursor-pointer">
              <Plus className="h-4 w-4 mr-2" />
              New Trip
            </Button>
          </div>

          {/* Trips Grid */}
          {trips.length === 0 ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <MapPin className="h-16 w-16 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No trips yet</h3>
                <p className="text-muted-foreground">
                  Create your first trip to get started
                </p>
                <Button onClick={() => navigate("/")} className="bg-green-600 cursor-pointer">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Trip
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {trips.map((trip) => (
                <TripCard
                  trip={trip}
                  onClick={handleTripClick}
                  onDelete={() => handleDeleteTrip(trip.id, trip.destination)}
                />

              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserTrips;
