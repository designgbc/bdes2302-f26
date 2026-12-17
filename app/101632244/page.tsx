"use client"

import styles from "./theme.module.css"
import { buttonVariants } from "@/components/ui/button"
import { MyChart } from "./chart"
import { MyComponent } from "./component"

export default function Page() {
  return (
    <main className={`${styles.theme} flex min-h-screen items-center justify-center bg-background p-6 text-foreground`}>
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">UX & Interaction Designer</p>
          <h1 className="text-4xl font-semibold tracking-tight text-primary">Giorgia Gai</h1>
          <p>Creating curious, human-centred digital experiences.</p>
        </div>

        <a className={buttonVariants({ variant: "secondary" })} target="_blank" href="https://assets.htmlcats.com/data/79776e6e-ac76-11f1-96cf-f23c9549c23d/Iceberg%20_Project/index.html?v=0" type="button">
          About Me
        </a>

        <MyChart />
        <MyComponent />

      </div>
    </main>
  )
}
