"use client"

import { usePathname } from "next/navigation"

const tabs = [
  { label: "Home", href: "/", fullWidth: false },
  { label: "Playground", href: "/playground/", fullWidth: true },
  { label: "Contributors", href: "/contributors/", fullWidth: false },
]

export function Navigation() {
  const pathname = usePathname()
  const current = tabs.find(tab => tab.href === pathname)
  const width = current?.fullWidth ? "w-full" : "mx-auto max-w-3xl"

  return (
    <nav aria-label="Main" className="shrink-0 border-b bg-gray-50">
      <div className={`${width} flex flex-wrap items-center px-2 py-2 text-sm sm:gap-2 sm:px-3 sm:text-base`}>
        {tabs.map(({ label, href }) => (
          <a key={href} href={href}
            aria-current={current?.href === href ? "page" : undefined}
            className="px-1.5 py-2 text-neutral-600 last:ml-auto hover:text-black aria-[current=page]:font-semibold aria-[current=page]:text-black sm:px-2">
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
