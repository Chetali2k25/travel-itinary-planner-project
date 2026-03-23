import prisma from "../db/index.js";

const getSharedTrip = async(req, res) =>{
  const tripId = Number(req.params.tripId);
  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: { activities: { include: { activity: true } } }
  });
  if (!trip) return res.status(404).json({ message: "Not found" });
  res.json(trip);
}

export { getSharedTrip };