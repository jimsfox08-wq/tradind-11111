import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { postId, userId, user } = await req.json();

    if (!postId || !userId) {
      return NextResponse.json({ error: 'Données manquantes' }, { status: 400 });
    }

    const like = await db.like.create({
      data: { postId, userId, user: user || '' },
    });

    return NextResponse.json({ like });
  } catch (error: unknown) {
    const prismaError = error as { code?: string };
    if (prismaError.code === 'P2002') {
      return NextResponse.json({ error: 'Déjà liké' }, { status: 409 });
    }
    console.error('Like error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { postId, userId } = await req.json();

    if (!postId || !userId) {
      return NextResponse.json({ error: 'Données manquantes' }, { status: 400 });
    }

    await db.like.deleteMany({
      where: { postId, userId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Unlike error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
