import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import App from "./App"
import { SitePage } from "@/components/site/site-page"

const IntranetApp = lazy(() => import("./intranet/intranet-app"))

export default function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/propiedades" element={<SitePage />} />
        <Route
          path="/intranet/*"
          element={
            <Suspense>
              <IntranetApp />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
