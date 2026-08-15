import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, code } = await req.json();

    if (!name || !code) {
      return NextResponse.json({ error: "Nom et code requis" }, { status: 400 });
    }

    const user = await db.appUser.findFirst({ 
      where: { 
        name: name.trim(),
        code: code 
      } 
    });

    if (!user) {
      return NextResponse.json({ error: "Nom ou code Incorrect" }, { status: 401 });
    }

    return NextResponse.json({
      user: { id: user.id, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
