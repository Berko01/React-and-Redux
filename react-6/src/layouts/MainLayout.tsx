import { Outlet } from "react-router-dom"
import ThemeToggle from "@/components/theme/ThemeToggle"

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10">
        <div className="mb-8 flex justify-end">
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
