import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear previous test events
  await prisma.event.deleteMany();

  const today = new Date();
  const events = [];

  // Create test events for the next 14 days (skip weekends)
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    if (day === 0 || day === 6) continue; // skip weekends

    // Lighter schedule some days (only 1 event)
    const eventsCount = i % 3 === 0 ? 1 : 3; // every 3rd day lighter

    for (let j = 0; j < eventsCount; j++) {
      const startHour = 9 + j * 2; // 2-hour blocks starting 9am
      const start = new Date(date);
      start.setHours(startHour, 0, 0, 0);

      const end = new Date(start);
      end.setHours(startHour + 2);

      events.push({
        title: `Event ${i + 1}-${j + 1}`,
        start,
        end,
      });
    }
  }

  await prisma.event.createMany({ data: events });
  console.log("Seeded test events!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
