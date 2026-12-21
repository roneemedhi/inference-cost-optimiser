export const CONFIG={
 "name": "Inference Cost Optimiser",
 "repo": "inference-cost-optimiser",
 "tag": "Cut inference spend without hurting quality",
 "live": "https://inferencecost.productbyronee.me/",
 "fields": [
  {
   "k": "requests",
   "l": "Requests per day",
   "t": "number",
   "mn": 100,
   "mx": 1000000,
   "st": 100,
   "d": 20000,
   "u": "",
   "o": []
  },
  {
   "k": "tokens",
   "l": "Tokens per request",
   "t": "number",
   "mn": 100,
   "mx": 20000,
   "st": 100,
   "d": 2500,
   "u": "",
   "o": []
  },
  {
   "k": "price",
   "l": "Price per 1M tokens USD",
   "t": "number",
   "mn": 0,
   "mx": 100,
   "st": 0.5,
   "d": 8,
   "u": "",
   "o": []
  },
  {
   "k": "cache",
   "l": "Cache hit %",
   "t": "range",
   "mn": 0,
   "mx": 90,
   "st": 5,
   "d": 25,
   "u": 50,
   "o": []
  },
  {
   "k": "small",
   "l": "Routed to small model %",
   "t": "range",
   "mn": 0,
   "mx": 90,
   "st": 5,
   "d": 30,
   "u": 50,
   "o": []
  },
  {
   "k": "quality",
   "l": "Quality floor %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 85,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "requests": 20000,
  "tokens": 2500,
  "price": 8,
  "cache": 25,
  "small": 30,
  "quality": 85
 },
 "chips": [
  "inference economics",
  "prompt caching",
  "model routing",
  "KV cache",
  "latency budget",
  "cost per task"
 ]
}
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const monthly=v.requests*v.tokens*30/1e6*v.price;const saved=monthly*(v.cache/100*.8+v.small/100*.5);const score=Math.round(clamp(40+v.cache*.4+v.small*.3,5,98));
const rows=[['Current monthly','$'+Math.round(monthly).toLocaleString(),'Baseline',''],['Cache saving','$'+Math.round(monthly*v.cache/100*.8).toLocaleString(),v.cache+'% hit','Prompt + semantic cache'],['Routing saving','$'+Math.round(monthly*v.small/100*.5).toLocaleString(),v.small+'% small model','Quality floor '+v.quality+'%'],['Optimised monthly','$'+Math.round(monthly-saved).toLocaleString(),'After plan','Verify with evals']];
const recs=['Cache stable prompts and repeated answers first.','Route simple tasks to small models, keep quality floor with evals.','Track cost per successful outcome, alert on budget.'];
return {score,verdict:'Save about $'+Math.round(saved).toLocaleString()+'/month',kpis:[['Monthly now','$'+Math.round(monthly).toLocaleString()],['Saving','$'+Math.round(saved).toLocaleString()],['Optimised','$'+Math.round(monthly-saved).toLocaleString()]],series:[['Cache',v.cache],['Small model',v.small],['Quality floor',v.quality]],rows,recs}
}
