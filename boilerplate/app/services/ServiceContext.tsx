import { createContext, useContext, ReactNode } from "react"

import { Services } from "./Services"

const ServiceContext = createContext<Services | null>(null)

export function ServiceProvider({
  children,
  services,
}: {
  children: ReactNode
  services: Services
}) {
  return <ServiceContext.Provider value={services}>{children}</ServiceContext.Provider>
}

export function useServices() {
  const context = useContext(ServiceContext)
  if (!context) throw new Error("useServices must be used within ServiceProvider")
  return context
}
