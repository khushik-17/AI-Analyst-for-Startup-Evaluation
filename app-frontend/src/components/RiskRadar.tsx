
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

type Risk = {risk_id:string; severity:'low'|'medium'|'high'; explanation:string};
const sevScore = (s:string)=> s==='high'?100: s==='medium'?60:30;

export default function RiskRadar({risks}:{risks:Risk[]}){
  const byType = risks?.map(r=>({ metric:r.risk_id.replace('r_',''), score: sevScore(r.severity) })) || [];
  return (
    <div className="w-full h-80 bg-white rounded-2xl shadow border">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={byType}>
          <PolarGrid />
          <PolarAngleAxis dataKey="metric" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.5} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
