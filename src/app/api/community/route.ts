import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

// Simple in-memory cache
let cache: { data: any; ts: number } | null = null;
const CACHE_TTL = 60_000; // 60 seconds

export async function GET() {
  try {
    // Return cached data if fresh
    if (cache && Date.now() - cache.ts < CACHE_TTL) {
      return NextResponse.json(cache.data);
    }

    // Simplified: just get users and recent posts (fewer queries)
    const [users, recentPosts] = await Promise.all([
      db.appUser.findMany({
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, role: true, createdAt: true },
      }),
      db.post.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          authorName: true,
          content: true,
          category: true,
          createdAt: true,
          _count: { select: { likes: true, comments: true } },
        },
      }),
    ]);

    // Simple stats (no extra queries - just count from what we have)
    const members = users.map((u) => ({
      id: u.id,
      name: u.name,
      role: u.role,
      createdAt: u.createdAt,
      stats: { posts: 0, comments: 0, likes: 0 }, // Simplified - no per-user stats
    }));

    const data = {
      members,
      discussions: recentPosts.map((p) => ({
        id: p.id,
        authorName: p.authorName,
        content: p.content.substring(0, 120),
        category: p.category,
        commentCount: p._count.comments,
        likeCount: p._count.likes,
        createdAt: p.createdAt,
      })),
      totalMembers: users.length,
    };

    cache = { data, ts: Date.now() };
    return NextResponse.json(data);
  } catch (error) {
    console.error('Community API error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
