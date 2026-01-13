import { useQuery } from "@tanstack/react-query"
import { ShipmentStatus } from "client"
import { useContext } from "react"
import { Navigate } from "react-router"
import { AppSidebar } from "~/components/app-sidebar"
import Loading from "~/components/loading"
import ShipmentCard from "~/components/shipment-card"
import { SubmitShipmentForm } from "~/components/submit-shipment-form"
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

export default function SubmitShipmentPage() {

  const { token, user, logout } = useContext(AuthContext)

  if (!token) {
    return <Navigate to="/" />
  }


  if (user !== "seller") {
    return <Navigate to="/dashboard" />
  }



  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar currentRoute="Submint Shipment" />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <h2>Submint Shipment</h2>
        </header>

        <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min p-5">
          <div className="flex flex-1 flex-col gap-4 p-4 max-w-[600px]">
            <SubmitShipmentForm />
          </div>
        </div>
        

      </SidebarInset>
    </SidebarProvider>
  )
}

