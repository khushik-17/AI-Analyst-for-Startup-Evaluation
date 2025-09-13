
type Claim = {claim_id:string; metric_type:string; value:number; currency?:string; period?:string; confidence?:number; source?:any};
export default function ClaimsTable({rows}:{rows:Claim[]}){
  return (
    <div className="overflow-auto">
      <table className="min-w-full text-sm">
        <thead><tr className="text-left text-gray-600">
          <th className="py-2 pr-4">Metric</th>
          <th className="py-2 pr-4">Value</th>
          <th className="py-2 pr-4">Period</th>
          <th className="py-2 pr-4">Confidence</th>
          <th className="py-2">Source</th>
        </tr></thead>
        <tbody>
          {rows?.map(r=>(
            <tr key={r.claim_id} className="border-t">
              <td className="py-2 pr-4 font-medium">{r.metric_type}</td>
              <td className="py-2 pr-4">{r.currency?'$':''}{r.value?.toLocaleString()}</td>
              <td className="py-2 pr-4">{r.period||'—'}</td>
              <td className="py-2 pr-4">{r.confidence? Math.round(r.confidence*100)+'%':'—'}</td>
              <td className="py-2">{r.source? (r.source.doc_id + (r.source.page?` p.${r.source.page}`:'')) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
