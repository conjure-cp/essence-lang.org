import type { ReactNode } from "react"
import { Navigation } from "./navigation"
import "./site.css"

export const metadata = {
  title: { default: "Essence & Conjure", template: "%s · Essence & Conjure" },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex h-dvh flex-col">
        <Navigation />
        {children}
        <script async src="https://conjure-cp.github.io/rtd-goatcounter.js" />
      </body>
    </html>
  )
}
