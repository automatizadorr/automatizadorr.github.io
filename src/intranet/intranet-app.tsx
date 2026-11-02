import { Navigate, Route, Routes } from "react-router-dom"
import { Loader2 } from "lucide-react"

import { AuthProvider, useAuth } from "@/intranet/auth"
import { IntranetLayout } from "@/intranet/layout"
import LoginPage from "@/intranet/login"

import DashboardPage from "@/intranet/dashboard"
import LeadsPage from "@/intranet/leads-page"
import PropertiesPage from "@/intranet/properties-page"
import { ContentPage } from "@/intranet/content-page"

function Protected({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-primary text-primary-foreground">
        <Loader2 className="size-8 animate-spin" aria-hidden="true" />
      </div>
    )
  }
  if (!session) return <Navigate to="/intranet/login" replace />
  return <>{children}</>
}

export default function IntranetApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route
          element={
            <Protected>
              <IntranetLayout />
            </Protected>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="propiedades" element={<PropertiesPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="contenido" element={<ContentPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/intranet" replace />} />
      </Routes>
    </AuthProvider>
  )
}
