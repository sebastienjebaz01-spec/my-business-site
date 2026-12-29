import { MongoClient } from "mongodb";

let client: MongoClient | null = null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const visitDate = String(body.visit_date ?? "");
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

    if (
      name.length < 2 || name.length > 80 ||
      !/^[0-9+ ]{10,15}$/.test(phone) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(visitDate) || visitDate < today
    ) {
      return Response.json({ error: "Invalid details" }, { status: 400 });
    }

    client ??= new MongoClient(process.env.MONGODB_URI!);
    await client.db("clinique").collection("bookings").insertOne({
      name, phone, visitDate, createdAt: new Date(),
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not save" }, { status: 500 });
  }
}
