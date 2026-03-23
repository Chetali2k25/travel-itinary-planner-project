import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const activities = [
    { name: "Louvre Museum", category: "Museum", duration: 180, location: "1st arrondissement", latitude: 48.8606, longitude: 2.3376, cost: 25 },
      { name: "Eiffel Tower", category: "Sightseeing", duration: 120, location: "Champ de Mars", latitude: 48.8584, longitude: 2.2945, cost: 30 },
      { name: "Notre-Dame", category: "Sightseeing", duration: 90, location: "Île de la Cité", latitude: 48.8530, longitude: 2.3499, cost: 20 },
      { name: "Seine River Cruise", category: "Experience", duration: 60, location: "Seine", latitude: 48.8566, longitude: 2.3522, cost: 18 },
      { name: "Montmartre Walk", category: "Walking", duration: 120, location: "Montmartre", latitude: 48.8867, longitude: 2.3431, cost: 0 },
      { name: "Shillong", category: "Sightseeing", duration: 480, location: "Police Bazar", latitude: 48.8049, longitude: 2.1204, cost: 0 },
      { name: "Cherrapunji", category: "Nature", duration: 480, location: "Nohkalikai Falls", latitude: 48.7262, longitude: 2.1704, cost: 10 },
      { name: "Mawsynram", category: "Nature", duration: 480, location: "Living Root Bridges", latitude: 48.7320, longitude: 2.1804, cost: 5 },
      { name: "Dawki", category: "Adventure", duration: 480, location: "Umngot River", latitude: 48.7430, longitude: 2.1904, cost: 15 },
      { name: "Laitlum Canyons", category: "Hiking", duration: 480, location: "Laitlum", latitude: 48.7520, longitude: 2.2004, cost: 0 },
      { name: "Elephant Falls", category: "Nature", duration: 240, location: "Cherrapunji", latitude: 48.7620, longitude: 2.2104, cost: 5 },
      { name: "Lady Hydari Park", category: "Relaxation", duration: 120, location: "Lady Hydari Park", latitude: 48.7720, longitude: 2.2204, cost: 2 },
      { name: "Ward's Lake", category: "Relaxation", duration: 120, location: "Ward's Lake", latitude: 48.7820, longitude: 2.2304, cost: 2 },
      { name: "Shillong Golf Course", category: "Sports", duration: 180, location: "Shillong Golf Course", latitude: 48.7920, longitude: 2.2404, cost: 10 },
      { name: "Bara Bazaar", category: "Shopping", duration: 90, location: "Bara Bazaar", latitude: 48.8020, longitude: 2.2504, cost: 0 },
      { name: "Shillong Peak", category: "Sightseeing", duration: 60, location: "Shillong Peak", latitude: 48.8220, longitude: 2.2704, cost: 5 },
      { name: "Seven wonder Falls", category: "Nature", duration: 240, location: "Shillong", latitude: 48.7620, longitude: 2.2104, cost: 5 },
      { name: "Airplane Museum", category: "Museum", duration: 90, location: "Shillong", latitude: 48.8320, longitude: 2.2804, cost: 3 },
      { name: "Don Bosco Museum", category: "Museum", duration: 120, location: "Shillong", latitude: 48.8420, longitude: 2.2904, cost: 5 },
      { name: "Mawphlang Sacred Forest", category: "Nature", duration: 180, location: "Mawphlang", latitude: 48.8520, longitude: 2.3004, cost: 8 },
      { name: "Nongriat Village", category: "Cultural", duration: 240, location: "Nongriat", latitude: 48.8620, longitude: 2.3104, cost: 5 },
      { name: "Sohra Market", category: "Shopping", duration: 90, location: "Cherrapunji", latitude: 48.8720, longitude: 2.3204, cost: 0 },
      { name: "Mawlynnong Village", category: "Cultural", duration: 240, location: "Mawlynnong", latitude: 48.8820, longitude: 2.3304, cost: 3 },
  ];

  for (const a of activities) {
    await prisma.activity.upsert({
      where: { name: a.name },
      update: {},
      create: a
    });
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
