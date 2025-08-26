"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { LogOut } from "lucide-react"

export function AdminLogoutButton() {
    const router = useRouter()
    const { toast } = useToast()

    const handleLogout = async () => {
        try {
            const response = await fetch("/api/admin/logout", {
                method: "POST",
            })

            if (response.ok) {
                toast({
                    title: "Logged out",
                    description: "You have been successfully logged out",
                })
                router.push("/admin/login")
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to logout",
                })
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "An error occurred during logout",
            })
        }
    }

    return (
        <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
        </Button>
    )
}
