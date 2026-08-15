import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    // No query logging in production to reduce memory/CPU overhead
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
