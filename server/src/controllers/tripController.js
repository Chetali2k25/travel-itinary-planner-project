import prisma from "../db/index.js";


//  Create a new trip
//  body: { destination, startDate, endDate }
 
const createTrip = async(req, res) =>{
  try {
    const { destination, startDate, endDate } = req.body;
    if (!destination || !startDate || !endDate) {
      return res.status(400).json({ message: "Missing fields" });
    }
    const trip = await prisma.trip.create({
      data: {
        destination,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });
    res.status(201).json(trip);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}


const getTrips = async(req, res) => {
  const trips = await prisma.trip.findMany();
  res.json(trips);
}

const deleteTrip = async (req, res) => {
  try {
    const id = String(req.params.id);
    await prisma.itineraryActivity.deleteMany({ where: { tripId: id } });
    await prisma.trip.delete({ where: { id } });
    return res.status(204).send();
  } catch (err) {
    if (err?.code === "P2025") {
      return res.status(404).json({ message: "Trip not found" });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const getTripById= async(req, res) => {
   const { id } = req.params;
  try {
    const trip = await prisma.trip.findUnique({
      where: { id: String(id) },
      include: {
        activities: {
          include: { activity: true }, // joins ItineraryActivity -> Activity
        },
      },
    });

    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json(trip);
  } catch (err) {
    console.error("Error fetching trip:", err);
    res.status(500).json({ message: "Failed to fetch trip" });
  }
};

export { createTrip, getTrips, getTripById, deleteTrip };