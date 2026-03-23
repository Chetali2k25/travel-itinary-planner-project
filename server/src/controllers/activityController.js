// server/src/controllers/activityController.js
import prisma from "../db/index.js";

const listActivities = async (req, res) => {
  const { destination } = req.query;

  if (!destination) {
    return res.status(400).json({ message: "destination query param required" });
  }

  try {
    const allActivities = await prisma.activity.findMany();
    // console.log("All activities:", allActivities);
    const destLower = destination.toLowerCase().trim();
    const filtered = allActivities.filter((a) => {
      const loc = a.location?.toLowerCase().trim() || "";
      const nm = a.name?.toLowerCase().trim() || "";
      return loc.includes(destLower) || nm.includes(destLower);
    });

    res.json(filtered);
  } catch (err) {
    console.error("Error fetching activities:", err);
    res.status(500).json({ message: "Failed to fetch activities" });
  }
};


const importActivities = async (req, res) => {
  try {
    const arr = req.body;
    if (!Array.isArray(arr)) {
      return res.status(400).json({ message: "Array expected" });
    }
    const created = await prisma.$transaction(
      arr.map((a) => prisma.activity.create({ data: a }))
    );
    return res.status(201).json({ created: created.length });
  } catch (err) {
    console.error("Error importing activities:", err);
    return res.status(500).json({ message: "Error importing" });
  }
};

export { listActivities, importActivities };