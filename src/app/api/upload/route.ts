import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'Fichier requis' }, { status: 400 });
    }

    // Generate a unique filename to avoid collisions
    const ext = file.name.includes('.') ? '.' + file.name.split('.').pop() : '.png';
    const filename = `uploads/${randomUUID()}${ext}`;

    // Upload to Vercel Blob storage
    const blob = await put(filename, file, {
      access: 'public',
      contentType: file.type || 'image/png',
    });

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
