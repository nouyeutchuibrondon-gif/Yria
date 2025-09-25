"use server"

import { Brand } from "@prisma/client"
import prisma from "@/lib/prisma";

export async function getBrands (): Promise<Array<Brand>> {
    const brands = await prisma.brand.findMany()
    return brands
 }

export async function createBrand (name:string): Promise<Brand> {
    const newBrand = await prisma.brand.create({
        data: {
            name: name,
        }
    })
    return newBrand;
}

export async function getBrand(id: number): Promise<Brand|null> {
    const brand = await prisma.brand.findUnique({
        where: {
            id: id,
        }
    })
    return brand
}

export async function updateBrand (id: number, name: string): Promise<Brand|null> {
    const brand = await prisma.brand.update({
        where: {
            id: id,
        },
        data: {
            name: name,
        }
    })
    return brand
}

export async function deleteBrand (id: number): Promise<boolean> {
    await prisma.brand.delete({
        where: {
            id: id,
        }
    })

    return true
}