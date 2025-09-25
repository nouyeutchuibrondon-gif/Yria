import { getSneakersWithRelations } from "@/actions/sneakers"
import { NavBar } from "@/components/nav-bar"
import { HomePage } from "@/app/home/_components/home-page"


export default async function Page () {
    const sneakers = await getSneakersWithRelations({ limit: 50 })
    return (
        <div className="flex flex-col gap-8 min-h-screen bg-background">
            <div>
                <NavBar mode="home"/>
            </div>
            <div className="my-20 px-4 lg:px-20">
                <HomePage sneakers={sneakers as any} />
            </div>
        </div>
    )
}