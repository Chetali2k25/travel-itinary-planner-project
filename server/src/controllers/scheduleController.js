import prisma from "../db/index.js";

/**
 * Simple schedule generator:
 * - Accepts selected activity IDs in body (activityIds: [1,2,3])
 * - Splits them by number of days of the trip, round-robin
 */
const generateSchedule = async(req, res) => {
  const { tripId } = req.params;
  const { activityIds } = req.body;

  if (!activityIds || activityIds.length === 0) {
    return res.status(400).json({ message: "No activities selected" });
  }

  try {
    // 1️⃣ Get trip details
    const trip = await prisma.trip.findUnique({
      where: { id: String(tripId) },
    });

    if (!trip) {
      return res.status(404).json({ message: "Trip not found!!" });
    }

    // 2️⃣ Calculate trip length (days)
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    const dayCount = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    // 3️⃣ Fetch all activities
    const activities = await prisma.activity.findMany({
      where: { id: { in: activityIds } },
    });

    // 4️⃣ Distribute activities evenly
    const schedule = [];
    activities.forEach((activity, index) => {
      const dayNumber = (index % dayCount) + 1;
      schedule.push({
        tripId: trip.id,
        activityId: activity.id,
        dayNumber,
        notes: "Auto-generated itinerary activity",
      });
    });

    // 5️⃣ Delete previous itinerary if re-generating
    await prisma.itineraryActivity.deleteMany({
      where: { tripId: trip.id },
    });

    // 6️⃣ Insert all scheduled activities
    const created = await prisma.itineraryActivity.createMany({
      data: schedule,
    });

    res.json({
      message: "Itinerary generated successfully",
      count: created.count,
      tripDays: dayCount,
    });
  } catch (err) {
    console.error("Error generating itinerary:", err);
    res.status(500).json({ message: "Failed to generate itinerary" });
  }
}

export { generateSchedule };
