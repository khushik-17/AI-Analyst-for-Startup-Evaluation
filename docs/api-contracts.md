
POST /upload → {analysisId}
GET  /analysis/:id/summary
POST /analyze/claims → {claims[]}
GET  /analysis/:id/claims
POST /analyze/benchmarks → {signals, comparisons}
GET  /analysis/:id/benchmarks
POST /analyze/risk → {risks[], risk_penalty}
GET  /analysis/:id/risks
POST /analyze/memo → {score, verdict, memo_html}
GET  /analysis/:id/memo
GET  /analysis/:id/score?market=..&traction=..&team=..&tech=..
GET  /analysis/:id/pdf
