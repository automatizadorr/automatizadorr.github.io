import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { Building2, LayoutDashboard, LogOut, Users, Settings } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/intranet/auth"

const links = [
  { to: "/intranet", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/intranet/propiedades", label: "Propiedades", icon: Building2, end: false },
  { to: "/intranet/leads", label: "Leads", icon: Users, end: false },
  { to: "/intranet/contenido", label: "Contenido web", icon: Settings, end: false },
]

export function IntranetLayout() {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()
  const email = session?.user?.email ?? ""

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="flex w-60 shrink-0 flex-col bg-primary text-primary-foreground">
        <div className="flex items-center gap-3 px-5 py-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent font-display text-lg font-bold text-accent-foreground">
            F
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm font-bold tracking-wide">Fontevilla</p>
            <p className="text-[0.7rem] uppercase opacity-70">Intranet</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-accent text-accent-foreground shadow-md" : "opacity-80 hover:bg-white/10 hover:opacity-100"
                }`
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-2 border-t border-white/15 p-4">
          <p className="truncate text-xs opacity-70" title={email}>
            {email}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => signOut().then(() => navigate("/intranet/login"))}
          >
            <LogOut className="size-4" aria-hidden="true" />
            Salir
          </Button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        <Outlet />
      </main>
    </div>
  )
}
