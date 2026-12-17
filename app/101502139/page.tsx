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
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">A little playground</p>
          <h1 className="text-4xl font-semibold tracking-tight text-primary">Mercan Firat</h1>
          <p>Mercan Firat is a Toronto-based UX/UI designer.</p>
        </div>

        <a className={buttonVariants({ variant: "secondary" })} target="_blank" href="https://www.tumblr.com/" type="button">
         Visit Website
        </a>

        <MyChart />
        <MyComponent />
       

      </div>
    </main>
  )
}
