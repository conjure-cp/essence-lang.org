"use client"

import { useEffect, useState } from "react"
import CodeMirror, { EditorView } from "@uiw/react-codemirror"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Model } from "@/lib/model"
import { AASRunner } from "@/lib/runners/aas"
import { WASMRunner } from "@/lib/runners/wasm"

type Example = { label: string; model: string; parameters: string }

const extensions = [EditorView.lineWrapping]

export function ExamplePlayground({ examples }: { examples: Example[] }) {
  const [example, setExample] = useState(examples[0])
  const [model, setModel] = useState(example.model)
  const [parameters, setParameters] = useState(example.parameters)
  const [tab, setTab] = useState("model")
  const [runnerType, setRunnerType] = useState("local")
  const [local] = useState(() => new WASMRunner())
  const [running, setRunning] = useState(false)
  const [output, setOutput] = useState("")

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (runnerType === "local" && !running && !connection?.saveData) return local.prepare()
  }, [local, runnerType, running])

  function load(next: Example) {
    const edited = model !== example.model || parameters !== example.parameters
    if (edited && !window.confirm("Discard your edits to the model and parameters?")) return
    setExample(next)
    setModel(next.model)
    setParameters(next.parameters)
    setTab("model")
    setOutput("")
    if (next.parameters) setRunnerType("local")
  }

  async function run() {
    if (runnerType === "remote" && parameters.trim()) {
      setOutput("Select Local to run a model with an Essence parameter file.")
      return
    }
    setRunning(true)
    setOutput("")
    try {
      const input = new Model(model, parameters)
      const runner = runnerType === "local" ? local : new AASRunner()
      await runner.solve(input, "minion")
      setOutput(JSON.stringify(input.getSolutions()) || input.getError() || "No solutions found")
    } catch (error) {
      setOutput(String(error))
    } finally {
      setRunning(false)
    }
  }

  return (
    <ResizablePanelGroup orientation="vertical">
      <ResizablePanel defaultSize="75%">
        <Tabs value={tab} onValueChange={setTab} className="m-2 h-[calc(100%-1rem)] rounded-xl bg-secondary p-3">
          <div className="flex flex-wrap items-center gap-1 text-sm sm:gap-2">
            <label className="flex min-w-0 items-center gap-2">
              Examples
              <select
                className="h-8 min-w-0 rounded-lg border bg-background px-2"
                value={example.label}
                disabled={running}
                onChange={e => load(examples[e.target.selectedIndex])}
              >
                {examples.map(({ label }) => <option key={label}>{label}</option>)}
              </select>
            </label>
            <TabsList variant="line">
              <TabsTrigger value="model">Model</TabsTrigger>
              <TabsTrigger value="parameters">Parameters</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <CopyButton content={tab === "model" ? model : parameters} />
              <select
                aria-label="Runner"
                className="h-8 rounded-lg border bg-background px-2"
                value={runnerType}
                disabled={running}
                onChange={e => setRunnerType(e.target.value)}
              >
                <option value="local">Local</option>
                <option value="remote">Remote</option>
              </select>
              <Button onClick={run} disabled={running}>{running ? "Running…" : "Run"}</Button>
            </div>
          </div>
          <TabsContent value="model" className="min-h-0 overflow-hidden rounded-lg">
            <CodeMirror key={example.label} className="h-full" height="100%"
              extensions={extensions} value={model} onChange={setModel} />
          </TabsContent>
          <TabsContent value="parameters" className="min-h-0 overflow-hidden rounded-lg">
            <CodeMirror key={example.label} className="h-full" height="100%"
              extensions={extensions} value={parameters} onChange={setParameters} />
          </TabsContent>
        </Tabs>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="25%">
        <section className="m-2 flex h-[calc(100%-1rem)] flex-col gap-2 rounded-xl bg-secondary p-3 text-sm">
          <h2 className="font-medium">Output</h2>
          <pre role="status" className="flex-1 overflow-auto rounded-lg bg-background p-2 whitespace-pre-wrap">
            {output}
          </pre>
        </section>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
