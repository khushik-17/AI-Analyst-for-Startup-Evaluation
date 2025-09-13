
import express from "express";
import cors from "cors";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 8787;
const TMP = "/mnt/data/deallens_runtime_full";
fs.mkdirSync(TMP,{recursive:true});
const upload = multer({ dest: path.join(TMP,"uploads") });

// Upload
app.post("/upload", upload.array("files"), (req,res)=>{
  const companyId = req.body.companyId || "demo";
  const analysisId = uuidv4().slice(0,8);
  const base = path.join(TMP,"analyses",analysisId);
  fs.mkdirSync(base,{recursive:true});
  const files = (req.files||[]).map(f=>({original:f.originalname, path:f.path}));
  fs.writeFileSync(path.join(base,"summary.json"), JSON.stringify({analysisId, companyId, status:"uploaded", files},null,2));
  setTimeout(()=>{
    const sum = JSON.parse(fs.readFileSync(path.join(base,"summary.json"),"utf-8"));
    sum.status = "ready_for_vectorize";
    fs.writeFileSync(path.join(base,"summary.json"), JSON.stringify(sum,null,2));
  }, 1200);
  res.json({ok:true, analysisId});
});

// Summary
app.get("/analysis/:id/summary",(req,res)=>{
  const p = path.join(TMP,"analyses", req.params.id, "summary.json");
  if(!fs.existsSync(p)) return res.json({status:"unknown"});
  res.json(JSON.parse(fs.readFileSync(p,"utf-8")));
});

// Claims
app.post("/analyze/claims",(req,res)=>{
  const {analysisId} = req.body;
  const base = path.join(TMP,"analyses", analysisId);
  const claims=[
    {"claim_id":"c1","metric_type":"MRR","value":60000,"currency":"USD","period":"2025-08","confidence":0.82,"source":{"doc_id":"deck_v1","page":7}},
    {"claim_id":"c2","metric_type":"ARR","value":1600000,"currency":"USD","period":"2025","confidence":0.65,"source":{"doc_id":"deck_v1","page":8}},
    {"claim_id":"c3","metric_type":"TAM","value":2500000000,"currency":"USD","method":"top_down","confidence":0.45,"source":{"doc_id":"deck_v1","page":5}},
    {"claim_id":"c4","metric_type":"churn_m","value":0.02,"period":"TTM","confidence":0.6,"source":{"doc_id":"call_a"}}
  ];
  fs.writeFileSync(path.join(base,"claims.json"), JSON.stringify(claims,null,2));
  res.json({ok:true, claims});
});
app.get("/analysis/:id/claims",(req,res)=>{
  const p = path.join(TMP,"analyses", req.params.id, "claims.json");
  res.json(fs.existsSync(p)?JSON.parse(fs.readFileSync(p,"utf-8")):[]);
});

// Benchmarks
app.post("/analyze/benchmarks",(req,res)=>{
  const {analysisId} = req.body;
  const base = path.join(TMP,"analyses", analysisId);
  const benchmarks = {signals:{news_mentions_90d:2, github_pushes_30d:0, patent_count:0, trend_slope_12m:0.05}, comparisons:{competitor_avg_pushes:15, sector_trend_slope_12m:0.02}, notes:["Used sector-level keywords; no first-party repo found."]};
  fs.writeFileSync(path.join(base,"benchmarks.json"), JSON.stringify(benchmarks,null,2));
  res.json({ok:true, benchmarks});
});
app.get("/analysis/:id/benchmarks",(req,res)=>{
  const p = path.join(TMP,"analyses", req.params.id, "benchmarks.json");
  res.json(fs.existsSync(p)?JSON.parse(fs.readFileSync(p,"utf-8")):{});
});

// Risks
app.post("/analyze/risk",(req,res)=>{
  const {analysisId} = req.body;
  const base = path.join(TMP,"analyses", analysisId);
  const claims = fs.existsSync(path.join(base,"claims.json"))? JSON.parse(fs.readFileSync(path.join(base,"claims.json"),"utf-8")):[];
  const risks=[];
  const mrr = claims.find(c=>c.metric_type==="MRR")?.value;
  const arr = claims.find(c=>c.metric_type==="ARR")?.value;
  if(mrr && arr){
    const implied = mrr*12;
    const diff = Math.abs(arr-implied)/implied;
    if(diff>0.25) risks.push({risk_id:"r_arr_mismatch",severity:"high",explanation:`ARR ${arr.toLocaleString()} vs implied ${implied.toLocaleString()}`,evidence:["c1","c2"]});
  }
  risks.push({risk_id:"r_inflated_tam",severity:"medium",explanation:"TAM stated top-down; bottoms-up missing",evidence:["c3"]});
  const penalty = Math.min(20, risks.length*5);
  const payload = {risks, risk_penalty: penalty};
  fs.writeFileSync(path.join(base,"risks.json"), JSON.stringify(payload,null,2));
  res.json({ok:true, ...payload});
});
app.get("/analysis/:id/risks",(req,res)=>{
  const p = path.join(TMP,"analyses", req.params.id, "risks.json");
  res.json(fs.existsSync(p)?JSON.parse(fs.readFileSync(p,"utf-8")):{risks:[], risk_penalty:0});
});

// Memo + Score
app.post("/analyze/memo",(req,res)=>{
  const {analysisId} = req.body;
  const base = path.join(TMP,"analyses", analysisId);
  const memo = {score:72, verdict:"Advance to diligence", memo_html:"<h1>DealLens Memo</h1><p>Summary... (citations)</p>"};
  fs.writeFileSync(path.join(base,"memo.json"), JSON.stringify(memo,null,2));
  res.json({ok:true, memo});
});
app.get("/analysis/:id/memo",(req,res)=>{
  const p = path.join(TMP,"analyses", req.params.id, "memo.json");
  res.json(fs.existsSync(p)?JSON.parse(fs.readFileSync(p,"utf-8")):{});
});

app.get("/analysis/:id/score",(req,res)=>{
  const {id}=req.params;
  const p = path.join(TMP,"analyses", id, "memo.json");
  let memo = fs.existsSync(p)? JSON.parse(fs.readFileSync(p,"utf-8")):{score:70, verdict:"Track"};
  fs.writeFileSync(p, JSON.stringify(memo,null,2));
  res.json(memo);
});

app.get("/analysis/:id/pdf",(req,res)=>{
  res.setHeader("Content-Type","text/plain");
  res.send("PDF export placeholder. In cloud, generate HTML->PDF and return GCS signed URL.");
});

app.listen(PORT, ()=>console.log("Backend on http://localhost:"+PORT));
