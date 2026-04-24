import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const rules = await db.automationRule.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(rules);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch rules" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, trigger, action, target } = body;
    
    const newRule = await db.automationRule.create({
      data: { name, trigger, action, target: target || "all" }
    });
    
    return NextResponse.json(newRule);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create rule" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, isActive } = await req.json();
    const updated = await db.automationRule.update({
      where: { id },
      data: { isActive }
    });
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: "Failed to update rule" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await db.automationRule.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
