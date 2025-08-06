import { Sidebar } from "@/components/ui/sidebar"
import { MainContent } from "@/components/ui/main-content"

export default function Home() {
  return (
    <main className="flex h-screen w-screen overflow-hidden">
      <Sidebar />
      <MainContent />
    </main>
  )
}
