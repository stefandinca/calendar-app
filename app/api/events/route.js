import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req) {
  const url = new URL(req.url);
  const publicView = url.searchParams.get("public") === "true";

  const events = await prisma.event.findMany();

  if (publicView) {
    // Remove details, only send start/end for public
    const blocked = events.map((e) => ({
      start: e.start,
      end: e.end,
      title: "Blocked",
    }));
    return new Response(JSON.stringify(blocked), { status: 200 });
  }

  return new Response(JSON.stringify(events), { status: 200 });
}

export async function POST(req) {
  const body = await req.json();
  const { title, start, end } = body;

  const event = await prisma.event.create({
    data: { title, start: new Date(start), end: new Date(end) },
  });

  return new Response(JSON.stringify(event), { status: 201 });
}

export async function PUT(req) {
  const body = await req.json();
  const { id, title, start, end } = body;

  const event = await prisma.event.update({
    where: { id: parseInt(id) },
    data: { title, start: new Date(start), end: new Date(end) },
  });

  return new Response(JSON.stringify(event), { status: 200 });
}

export async function DELETE(req) {
  const body = await req.json();
  const { id } = body;

  await prisma.event.delete({ where: { id: parseInt(id) } });

  return new Response("Deleted", { status: 204 });
}
