import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "sonner"
import { MotionConfig } from "motion/react"
import "@fontsource-variable/inter"
import "@fontsource-variable/playfair-display"

import "./index.css"
import Root from "./Root.tsx"

const queryClient = new QueryClient()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <Root />
      </QueryClientProvider>
      <Toaster position="top-right" richColors closeButton />
    </MotionConfig>
  </StrictMode>
)