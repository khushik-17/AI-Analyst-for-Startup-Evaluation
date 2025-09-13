
import { useRouter } from "next/router";
import useSWR from "swr";
import Card from "../../components/Card";
import ClaimsTable from "../../components/ClaimsTable";
import BenchmarksCards from "../../components/BenchmarksCards";
import RiskRadar from "../../components/RiskRadar";
import ScorePanel from "../../components/ScorePanel";

const fetcher = (u:string)=>fetch(u).then(r=>r.json());

export default function Analysis(){
  const router = useRouter();
  const { id } = router.query as {id:string};
  const base = process.env.NEXT_PUBLIC_BACKEND_BASE_URL!;
  const {data:summary} = useSWR(id?`${base}/analysis/${id}/summary`:null, fetcher, {refreshInterval:2500});
  const {data:claims} = useSWR(id?`${base}/analysis/${id}/claims`:null, fetcher);
  const {data:bench} = useSWR(id?`${base}/analysis/${id}/benchmarks`:null, fetcher);
  const {data:risks} = useSWR(id?`${base}/analysis/${id}/risks`:null, fetcher);
  const {data:memo} = useSWR(id?`${base}/analysis/${id}/memo`:null, fetcher);
  return (
    <main className="space-y-6">
      <Card title={`Analysis #${id||""}`}>
        <div className="text-sm text-gray-600">Status: {summary?summary.status:"..."}</div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Claims">
          <ClaimsTable rows={claims||[]} />
        </Card>
        <Card title="Benchmarks">
          <BenchmarksCards data={bench||{signals:{}}} />
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Risk Radar">
          <RiskRadar risks={(risks?.risks)||[]} />
          {(risks?.risks||[]).length>0 && (
            <ul className="mt-3 list-disc pl-5 text-sm text-gray-700">
              {risks.risks.map((r:any)=>(<li key={r.risk_id}><b>{r.severity.toUpperCase()}</b>: {r.explanation}</li>))}
            </ul>
          )}
        </Card>
        <Card title="Scoring">
          <ScorePanel analysisId={id||'demo'} />
        </Card>
      </div>

      <Card title="Memo">
        <div className="flex items-center gap-3 mb-3">
          <a className="px-3 py-2 rounded-lg border" href={`${base}/analysis/${id}/pdf`} target="_blank" rel="noreferrer">Download PDF</a>
        </div>
        <pre className="bg-slate-50 p-4 rounded-xl border overflow-auto text-sm">{memo?JSON.stringify(memo,null,2):"..."}</pre>
      </Card>
    </main>
  )
}
