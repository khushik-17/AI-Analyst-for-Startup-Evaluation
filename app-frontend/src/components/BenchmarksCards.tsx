
type Bench = {signals:{news_mentions_90d:number; github_pushes_30d:number; patent_count:number; trend_slope_12m:number}, comparisons?:any};
const fmt=(n:number)=> (n==null?'—': new Intl.NumberFormat().format(n));
export default function BenchmarksCards({data}:{data:Bench}){
  const s=data?.signals||{} as any;
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <div className="bg-white rounded-2xl p-4 shadow border">
        <div className="text-sm text-gray-500">News (90d)</div>
        <div className="text-2xl font-semibold">{fmt(s.news_mentions_90d)}</div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow border">
        <div className="text-sm text-gray-500">GitHub Pushes (30d)</div>
        <div className="text-2xl font-semibold">{fmt(s.github_pushes_30d)}</div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow border">
        <div className="text-sm text-gray-500">Patents</div>
        <div className="text-2xl font-semibold">{fmt(s.patent_count)}</div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow border">
        <div className="text-sm text-gray-500">Trend Slope (12m)</div>
        <div className="text-2xl font-semibold">{s.trend_slope_12m>0? '+' : ''}{s.trend_slope_12m?.toFixed(2)}</div>
      </div>
    </div>
  )
}
