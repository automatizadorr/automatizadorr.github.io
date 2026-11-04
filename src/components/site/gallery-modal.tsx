import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Property } from "@/data/properties"

interface GalleryModalProps {
  property: Property
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GalleryModal({ property, open, onOpenChange }: GalleryModalProps) {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % property.gallery.length)
  const prev = () => setCurrent((c) => (c - 1 + property.gallery.length) % property.gallery.length)

  if (!property.tourEnabled) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="h-full w-full max-w-none border-none bg-black p-0">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 z-50 text-white hover:bg-white/20"
          onClick={() => onOpenChange(false)}
        >
          <X className="size-5" />
        </Button>

        <div className="relative flex h-full w-full items-center justify-center">
          <img
            src={property.gallery[current]}
            alt={`${property.title} - Imagen ${current + 1}`}
            className="h-full max-h-[90vh] w-auto object-contain"
          />

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
            onClick={prev}
          >
            <ChevronLeft className="size-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
            onClick={next}
          >
            <ChevronRight className="size-6" />
          </Button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
            {current + 1} / {property.gallery.length}
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {property.gallery.map((_, i) => (
            <button
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-4 bg-white" : "w-2 bg-white/50 hover:bg-white/75"
              }`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}