import { PrismaClient } from '@prisma/client'

// Create a singleton PrismaClient to avoid exhausting database connections
// and to improve performance in a Next.js dev environment with HMR.
declare global {
    // allow global var for Prisma client across hot-reloads in dev
    // eslint-disable-next-line no-var
    var __prisma: PrismaClient | undefined
}

const prisma: PrismaClient = (global as any).__prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') (global as any).__prisma = prisma

export default prisma