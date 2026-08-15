import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name } = await req.json();

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Nom requis" }, { status: 400 });
    }

    const trimmedName = name.trim();

    // Check if user already exists
    const existing = await db.appUser.findUnique({ where: { name: trimmedName } });
    if (existing) {
      return NextResponse.json({ error: "Ce nom est déjà utilisé" }, { status: 409 });
    }

    // Generate random 6-digit CODE
    const code = String(Math.floor(100000 + Math.random() * 900000));

    const user = await db.appUser.create({
      data: {
        name: trimmedName,
        code: code, // ICI password -> code
        role: "user",
      },
    });

    return NextResponse.json({
      user: { id: user.id, name: user.name, code: user.code, role: user.role }, // ICI password -> code
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}