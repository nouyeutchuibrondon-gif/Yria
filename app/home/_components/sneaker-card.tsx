// avoid per-card DB calls - the parent should pass relations
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent } from "@/components/ui/card";
import { Sneaker } from "@prisma/client";
import { SneakerWithRelations } from "@/actions/sneakers"
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { redirect } from "next/navigation";

interface SneakerCardProp {
    sneaker: SneakerWithRelations
}

const SneakerCard : React.FC<SneakerCardProp> = ({sneaker}) => {
    const sneaker_images = sneaker.sneaker_images ?? []
    const brand = sneaker.brand
    return (
        <Card>
            <CardContent className="flex flex-col gap-5 p-1">
                <AspectRatio ratio={1/1}>
                    <Image src={sneaker_images[0].image} alt="sneaker image" fill className="rounded-md object-cover"/>
                </AspectRatio>
                <div className="flex flex-col">
                    <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
                        {sneaker.name}
                    </h3>
                    <div className="flex flex-row gap-4">
                        {brand && (
                            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
                                {brand.name}
                            </code>
                        )}
                        <Badge>{sneaker.price} XAF</Badge>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export {SneakerCard}