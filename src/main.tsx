import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Toaster } from "sonner"

import "./index.css"
import Root from "./Root.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
    <Toaster position="top-right" richColors closeButton />
  </StrictMode>
)
