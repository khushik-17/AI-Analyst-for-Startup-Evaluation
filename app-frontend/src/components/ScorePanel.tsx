
import { useState } from 'react';
export default function ScorePanel({analysisId}:{analysisId:string}){
  const [w,setW]=useState({market:25,traction:25,team:20,tech:20});
  async function recompute(){
    const qs = new URLSearchParams(Object.entries(w).map(([k,v])=>[k,String(v)]));
    await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/analysis/${analysisId}/score?`+qs.toString());
    alert('Score recomputed with your weights (refresh Memo section).');
  }
  return (
    <div className="bg-white rounded-2xl p-4 shadow border">
      <div className="grid md:grid-cols-4 gap-3">
        {Object.entries(w).map(([k,v])=>(
          <label key={k} className="text-sm">
            <div className="flex justify-between"><span className="capitalize">{k}</span><span>{v}</span></div>
            <input type="range" min={0} max={40} value={v} onChange={e=>setW({...w,[k]:parseInt(e.target.value)})} className="w-full"/>
          </label>
        ))}
      </div>
      <button onClick={recompute} className="mt-3 px-3 py-2 rounded-lg bg-black text-white">Apply Weights</button>
    </div>
  )
}
