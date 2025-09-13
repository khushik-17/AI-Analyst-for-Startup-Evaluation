
import Link from "next/link";
export default function Home(){
  return (
    <main className="space-y-4">
      <h2 className="text-3xl font-semibold">AI analyst for startup evaluation</h2>
      <p className="text-gray-600">Upload a founder deck and a short call, then get a cited memo, risk radar, and a tunable score.</p>
      <div className="flex gap-3">
        <Link className="px-4 py-2 rounded-xl bg-black text-white" href="/upload">Upload your files</Link>
        <Link className="px-4 py-2 rounded-xl border" href="/analysis/demo">Try Sample Company</Link>
      </div>
    </main>
  )
}
