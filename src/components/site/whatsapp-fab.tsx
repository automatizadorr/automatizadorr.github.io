import { IAIndicatorIcon, WhatsAppIcon } from "@/components/site/whatsapp"

const WHATSAPP_URL = "https://wa.me/12029087457"

export function WhatsAppFab() {
  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2">
      {/* IA 24/7 Assistant - brand navy + gold */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat IA 24/7 - Asistente Hunama IA - WhatsApp +1 202-9087457"
        className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#00214A] px-3 py-2 text-[#F5EFE0] font-semibold text-sm shadow-lg ring-1 ring-[#B00911]/40 hover:bg-[#00214A]/90 hover:scale-105 transition-all duration-300"
      >
        <IAIndicatorIcon className="size-4 text-[#C9A227]" />
        <WhatsAppIcon className="size-4 text-[#25D366]" />
        <span className="hidden md:inline">IA 24/7</span>
      </a>

      {/* WhatsApp regular */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  )
}