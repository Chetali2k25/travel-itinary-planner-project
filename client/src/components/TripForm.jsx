import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { toast } from "sonner";

import axios from "axios";
const API_SERVER_URL = import.meta.env.VITE_API_SERVER_URL;


const TripForm = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!destination || !startDate || !endDate) {
      alert("Missing Information: Please fill in all fields");
      return;
    }
  
    if (new Date(startDate) > new Date(endDate)) {
      alert("Invalid Dates: End date must be after start date");
      return;
    }
  
    try {
      const { data: createdTrip } = await axios.post(`${API_SERVER_URL}/trips`, {
        destination,
        startDate,
        endDate,
      });
  
      toast.success("Trip created successfully!");

      // Go to activities for the new trip, or redirect to your trips page if you prefer
      navigate(`/activities/${createdTrip.id}`);
    } catch (error) {
      console.error("Error creating trip:", error);
      toast.error("Failed to create trip. Please try again.");
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Plan Your Adventure</CardTitle>
        <CardDescription>
          Where will your next journey take you?
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="destination" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Destination
            </Label>
            <Input
              id="destination"
              type="text"
              placeholder="e.g., Bali, Indonesia"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="text-base"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="text-base"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer bg-green-600"
            size="lg"
          >
            Create Trip
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TripForm;
