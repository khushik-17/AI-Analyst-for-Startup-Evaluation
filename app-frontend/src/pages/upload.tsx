
import { useState } from "react";

export default function Upload(){
  const [files,setFiles] = useState<FileList|null>(null);
  const [status,setStatus] = useState<string>("");
  const [company,setCompany] = useState("demo-startup");
  async function onSubmit(){
    if(!files) return;
    setStatus("Uploading...");
    const form = new FormData();
    Array.from(files).forEach(f=>form.append("files", f));
    form.append("companyId", company);
    const res = await fetch(process.env.NEXT_PUBLIC_BACKEND_BASE_URL + "/upload", {method:"POST", body: form});
    const data = await res.json();
    setStatus(`Uploaded. Analysis ID: ${data.analysisId}. Redirecting...`);
    window.location.href = `/analysis/${data.analysisId}`;
  }
  return (
    <main className="space-y-4">
      <h2 className="text-2xl font-semibold">Upload Founder Materials</h2>
      <label className="block text-sm">Company ID
        <input value={company} onChange={e=>setCompany(e.target.value)} className="border rounded-lg px-3 py-2 block mt-1"/>
      </label>
      <input type="file" multiple onChange={e=>setFiles(e.target.files)} className="block"/>
      <button onClick={onSubmit} className="px-4 py-2 rounded-xl bg-black text-white">Upload & Start</button>
      <p className="text-sm text-gray-600">{status}</p>
      <p className="text-xs text-gray-500">Tip: use recent seed/Series A decks from SlideShare or TechCrunch teardowns.</p>
    </main>
  )
}
