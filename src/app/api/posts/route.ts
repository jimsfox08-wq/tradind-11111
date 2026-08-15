import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory cache for GET
let cache: { data: any; ts: number } | null = null;
const CACHE_TTL = 10_000; // 10 seconds

export async function GET() {
  try {
    // Return cached data if fresh
    if (cache && Date.now() - cache.ts < CACHE_TTL) {
      return NextResponse.json(cache.data);
    }

    const posts = await db.post.findMany({
      include: {
        likes: true,
        comments: true,
      },
      orderBy: [
        { pinned: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    const data = { posts };
    cache = { data, ts: Date.now() };

    return NextResponse.json(data);
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { authorId, authorName, content, imageUrl, videoUrl, category, pinned } = await req.json();

    if (!authorId || !content) {
      return NextResponse.json({ error: 'Données manquantes' }, { status: 400 });
    }

    // Verify admin
    const user = await db.appUser.findUnique({ where: { id: authorId } });
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Accès refusé - admin uniquement' }, { status: 403 });
    }

    const post = await db.post.create({
      data: {
        authorId,
        authorName: authorName || user.name,
        content,
        imageUrl: imageUrl || null,
        videoUrl: videoUrl || null,
        category: category || 'Général',
        pinned: pinned || false,
      },
      include: {
        likes: true,
        comments: true,
      },
    });

    // Invalidate cache on new post
    cache = null;

    return NextResponse.json({ post });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
