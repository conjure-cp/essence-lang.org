import { readFileSync } from "node:fs"
import { join } from "node:path"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ExamplePlayground } from "./example-playground"

export const metadata = { title: "Playground" }

function example(label: string, name: string, withParameters = false) {
  const path = join(process.cwd(), "app/playground/examples", name)
  return {
    label,
    model: readFileSync(path + ".essence", "utf8"),
    parameters: withParameters ? readFileSync(path + ".param", "utf8") : "",
  }
}

const examples = [
  example("Subset sum", "subset-sum"),
  example("Subset sum (with parameters)", "subset-sum-with-parameters", true),
  example("A little arithmetic", "arithmetic"),
  example("SEND + MORE = MONEY", "send-more-money"),
  example("Graph colouring", "graph-colouring"),
  example("N-Queens", "n-queens"),
  example("Magic square", "magic-square"),
  example("Knapsack", "knapsack"),
  { label: "Start from scratch", model: "", parameters: "" },
]

export default function Playground() {
  return (
    <main className="min-h-0 flex-1">
      <TooltipProvider>
        <ExamplePlayground examples={examples} />
      </TooltipProvider>
    </main>
  )
}
