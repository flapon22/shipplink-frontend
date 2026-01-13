import { useQuery } from "@tanstack/react-query"
import { ShipmentStatus } from "client"
import { useContext } from "react"
import { Navigate } from "react-router"
import { AppSidebar } from "~/components/app-sidebar"
import Loading from "~/components/loading"
import ShipmentCard from "~/components/shipment-card"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb"
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Separator } from "~/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar"
import { AuthContext } from "~/contexts/AuthContext"
import api from "~/lib/api"
import { getShipmentsCountForStatus } from "~/lib/utils"

export default function AccountPage() {

  const { token, user, logout } = useContext(AuthContext)

  if (!token) {
    return <Navigate to="/" />
  }

  const { isLoading, isError, data } = useQuery({
    queryKey: ["account"],
    queryFn: async () => {
      const getUserProfile = user === "seller" ? api.seller.getSeller : api.partner.getPartner
      const {data} = await getUserProfile()

      return data
    }
  })

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <h1>Error loading account user account.</h1>
          <p>Try reloading the page or signing out and back in.</p>
        </div>
      </div>
    )
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar currentRoute="Account" />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <h2>Account</h2>
        </header>
        
        <div className="flex flex-1 flex-col gap-4 p-4">
          { isLoading || !data ? <Loading/> : (
        
            <div className="flex flex-col border border-neutral-300/40 p-5 rounded-lg space-y-6 max-w-[400px]">
                <div className="space-y-1">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={data?.name ?? "..."} readOnly />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" value={data?.email ?? "..."} readOnly />
                </div>
                <Button className="w-min self-end" onClick={logout}>Log Out</Button>
            </div>
            
          )}
        </div>

      </SidebarInset>
    </SidebarProvider>
  )
}

