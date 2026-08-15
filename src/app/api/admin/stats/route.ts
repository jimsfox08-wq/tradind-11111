import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

// Cache
let cache: { data: any; ts: number } | null = null;
const CACHE_TTL = 30_000;

export async function GET() {
  try {
    if (cache && Date.now() - cache.ts < CACHE_TTL) {
      return NextResponse.json(cache.data);
    }

    const [totalUsers, totalPosts, totalComments, totalLikes, users] = await Promise.all([
      db.appUser.count(),
      db.post.count(),
      db.comment.count(),
      db.like.count(),
      db.appUser.findMany({
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, role: true, createdAt: true },
      }),
    ]);

    const data = {
      stats: { totalUsers, totalPosts, totalComments, totalLikes },
      users: users.map((u) => ({ id: u.id, name: u.name, role: u.role, createdAt: u.createdAt })),
    };

    cache = { data, ts: Date.now() };
    return NextResponse.json(data);
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
