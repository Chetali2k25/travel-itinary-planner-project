import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ShareView() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);
  useEffect(() => {
    axios.get(`http://localhost:4000/api/share/${tripId}`).then(r => setTrip(r.data));
  }, [tripId]);

  if (!trip) return <div>Loading share view...</div>;
  return (
    <div className="max-w-2xl">
      <h1>{trip.destination} (share view)</h1>
      {trip.activities.map(a => <div key={a.id} className="border p-2 my-1">{a.activity.name} — Day {a.dayNumber}</div>)}
    </div>
  );
}
