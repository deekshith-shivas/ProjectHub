import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const config = await db.systemConfig.findMany();
    // Convert array to object for easier consumption
    const configObj = config.reduce((acc: any, item: any) => {
      acc[item.key] = item.value;
      return acc;
    }, {});
    return NextResponse.json(configObj);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch config" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { key, value, group } = body;
    
    const updated = await db.systemConfig.upsert({
      where: { key },
      update: { value },
      create: { key, value, group: group || "general" }
    });
    
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update config" }, { status: 500 });
  }
}
