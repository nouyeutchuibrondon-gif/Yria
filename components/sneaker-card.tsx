import { Card } from "@/components/ui/card"
import Image from "next/image"

const SneakerCard = ({ sneaker }: any) => {
    return (
        <Card className="card-pop hover:scale-[1.02] transition-transform duration-200">
            <div className="relative w-full h-48">
                {sneaker?.image ? (
                    <Image src={sneaker.image} alt={sneaker.name} fill className="object-cover rounded-t-md" />
                ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">No image</div>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold">{sneaker?.name ?? 'Unknown'}</h3>
                <p className="text-sm text-muted-foreground">{sneaker?.brand ?? 'Brand'}</p>
            </div>
        </Card>
    )
}

export {SneakerCard}