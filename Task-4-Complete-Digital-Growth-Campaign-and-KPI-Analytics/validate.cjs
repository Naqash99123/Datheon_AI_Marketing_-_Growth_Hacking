const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = f => fs.readFileSync(path.join(__dirname,f),"utf8");
const lines = read("campaign_data.csv").trim().split(/\r?\n/);
const cols = lines[0].split(",");
const rows = lines.slice(1).map(l=>l.split(",").map((v,i)=>i?Number(v):v));
assert.equal(rows.length,5);
for(const r of rows){assert.equal(r.length,9);assert(r.slice(1).every(v=>Number.isFinite(v)&&v>=0));assert(r[3]<=r[1]);assert(r[4]<=r[2]&&r[5]<=r[4]&&r[6]<=r[5]&&r[7]<=r[6]);}
const html=read("index.html");
const match=html.match(/const rows=(\[\[.*?\]\]), cols=(\[.*?\]);/);
assert(match,"Embedded dashboard rows not found");assert.deepEqual(JSON.parse(match[1]),rows);assert.deepEqual(JSON.parse(match[2]),cols);
const total=rows.reduce((a,r)=>a.map((v,i)=>v+r[i+1]),Array(8).fill(0));
assert.deepEqual(total,[10000,7200,6210,800,460,286,100,75000]);
const [s,u,e,l,g,v,p,c]=total;
assert.equal((e/s*100).toFixed(1),"62.1");assert.equal((v/g*100).toFixed(2),"62.17");assert.equal(c/p,750);assert.equal((300*.75/.10)/(c/p),3);
const slides=JSON.parse(read("slides.json"));assert.equal(slides.length,12);assert(JSON.stringify(slides).includes("24 hours"));assert(!JSON.stringify(slides).includes("7-day plan creation"));
console.log("PASS: CSV, dashboard snapshot, funnel, CAC/LTV, and 12-slide deck checks.");
