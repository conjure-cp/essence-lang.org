import { EssencePlayground } from "@/components/EssencePlayground"
import { TooltipProvider } from "@/components/ui/tooltip"

export const metadata = { title: "Playground" }

export default function Playground() {
  return (
    <main className="min-h-0 flex-1">
      <TooltipProvider>
        <EssencePlayground initialModel={"find x : int(1..5)\nsuch that x * x = 9"} />
      </TooltipProvider>
    </main>
  )
}
