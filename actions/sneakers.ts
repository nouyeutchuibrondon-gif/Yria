"use server"

import { Brand, Sneaker, Sneaker_Image } from "@prisma/client"
import prisma from "@/lib/prisma"

let _sneakersCache: { ts: number; data: Sneaker[] } | null = null

export async function getSneakers (opts?: { limit?: number, refresh?: boolean }): Promise<Array<Sneaker>> {
    const limit = opts?.limit ?? 50
    const refresh = opts?.refresh ?? false

    // return cached result for short time in dev to avoid repeated DB queries
    if (!refresh && _sneakersCache && Date.now() - _sneakersCache.ts < 5_000) {
        return _sneakersCache.data
    }

    const sneakers = await prisma.sneaker.findMany({ take: limit })
    _sneakersCache = { ts: Date.now(), data: sneakers }
    return sneakers
}

// Fetch sneakers including brand and first image to avoid N+1 queries

export type SneakerWithRelations = Sneaker & {
    brand?: Brand | null
    sneaker_images?: Sneaker_Image[]
}

export async function getSneakersWithRelations(opts?: { limit?: number, refresh?: boolean }): Promise<SneakerWithRelations[]> {
    const limit = opts?.limit ?? 50
    const refresh = opts?.refresh ?? false

    if (!refresh && _sneakersCache && Date.now() - _sneakersCache.ts < 5_000) {
        // _sneakersCache.data currently contains Sneaker[], but it's OK to return it as any in cache-hit;
        return _sneakersCache.data as unknown as SneakerWithRelations[]
    }

    const sneakers = await prisma.sneaker.findMany({
        take: limit,
        include: {
            brand: true,
            sneaker_images: { take: 1 },
        },
    })

    _sneakersCache = { ts: Date.now(), data: sneakers as unknown as Sneaker[] }
    return sneakers as SneakerWithRelations[]
}


export async function createSneaker (brand: Brand, name: string, price: number): Promise<Sneaker> {
    const sneaker =  await prisma.sneaker.create({
        data: {
            brand_id: brand.id,
            name: name,
            price: price,
        }
    })
    return sneaker
}

export async function getSneaker (id: string): Promise<Sneaker|null> {
    const sneaker =  await prisma.sneaker.findUnique({
        where: {
            id: id,
        }
    })
    return sneaker
}

export async function updateSneaker (id: string, brand: Brand, name: string, price: number): Promise<Sneaker> {
    const sneaker =  await prisma.sneaker.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            price: price,
            brand_id: brand.id
        }
    })
    return sneaker
}

export async function deleteSneaker (id: string): Promise<boolean> {
    await prisma.sneaker.delete({
        where: {
            id: id,
        }
    })
    return true
}