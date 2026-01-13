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
import { Separator } from "~/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar"
import { AuthContext } from "~/contexts/AuthContext"
import api from "~/lib/api"
import { getShipmentsCountForStatus } from "~/lib/utils"

export default function DashboardPage() {

  const { token, user } = useContext(AuthContext)

  if (!token) {
    return <Navigate to="/" />
  }

  const { isLoading, isError, data } = useQuery({
    queryKey: ["shipments"],
    queryFn: async () => {
      const userApi = user === "seller" ? api.seller.getSellerShipments : api.partner.getPartnerShipments
      const {data} = await userApi()

      return data
    }
  })

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <h1>Oops! Something went wrong.</h1>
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
      <AppSidebar currentRoute="Dashboard" />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <h2>Dashboard</h2>
        </header>
        
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          { isLoading || !data ? <Loading/> : (
            <>
              <div className="grid auto-rows-min gap-4 md:grid-cols-4">
                <NumberLabel value={data.length} label="Total Shipments" />
                <NumberLabel value={getShipmentsCountForStatus(data, ShipmentStatus.Placed)} label="Placed" />
                <NumberLabel value={getShipmentsCountForStatus(data, ShipmentStatus.InTransit)} label="In Transit" />
                <NumberLabel value={getShipmentsCountForStatus(data, ShipmentStatus.Delivered)} label="Delivered" />
              </div>
              

              <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min p-5">
                <div className="grid auto-rows-min gap-4 md:grid-cols-4">
                  {data.map((shipment) => (
                    <div key={shipment.id} className="col-span-4 md:col-span-1">
                      <ShipmentCard shipment={shipment} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

      </SidebarInset>
    </SidebarProvider>
  )
}

function NumberLabel({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center md:items-start gap-2 flex-grow border border-border/50 rounded-xl p-4">
      <span className="text-xl font-bold">{value}</span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  )
}
