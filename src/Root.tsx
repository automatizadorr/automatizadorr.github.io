import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import App from "./App"

const IntranetApp = lazy(() => import("./intranet/intranet-app"))

export default function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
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
