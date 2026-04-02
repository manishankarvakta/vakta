import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const plugins = await prisma.plugin.findMany({
      orderBy: { created_at: "desc" },
    });
    return NextResponse.json(plugins);
  } catch (error) {
    console.error("Plugins fetch error:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const plugin = await prisma.plugin.create({
      data: body,
    });
    return NextResponse.json(plugin);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}
