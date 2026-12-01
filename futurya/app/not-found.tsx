import Link from 'next/link'
import { Dumbbell } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-24 px-4 text-center">
        <div className="max-w-md mx-auto">
          <div className="h-16 w-16 mx-auto mb-6 rounded-2xl bg-[#d4a843]/10 flex items-center justify-center">
            <Dumbbell className="h-8 w-8 text-[#d4a843]" />
          </div>
          <h1 className="text-7xl font-bold tracking-tight mb-4">404</h1>
          <p className="text-xl text-neutral-300 mb-8">
            Questa pagina non esiste.<br />
            <span className="text-[#d4a843]">Ma il tuo percorso sì.</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#d4a843] text-black font-semibold hover:bg-[#e8c06b] transition-all"
            >
              Torna alla Home
            </Link>
            <Link
              href="/#test"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#d4a843] text-[#d4a843] font-semibold hover:bg-[#d4a843]/10 transition-all"
            >
              Fai il Test
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
