// Generate an editable PowerPoint using PptxGenJS.
const pptxgen = require('pptxgenjs');
const slides = require('./slides.json');
const pptx = new pptxgen(); pptx.layout='LAYOUT_WIDE';
pptx.author='Naqash Naveed'; pptx.subject='Datheon Task 4 — illustrative case study'; pptx.title='StudyPilot AI | Growth campaign & KPI analytics';
const palette={bg:'0B1427',card:'172841',ink:'F1F6FF',muted:'A9B9D0',accent:'67E9BD',line:'30435F'};
const data=[["Paid social (Meta)",4000,2900,2300,280,140,84,28,32000],["Paid search",2000,1500,1300,180,100,65,25,21000],["Organic search",1800,1300,1170,126,81,49,16,9000],["Campus / referral",1400,1000,1000,140,98,63,21,7000],["Direct / other",800,500,440,74,41,25,10,6000]];
const sources='[Sources]\nhttps://support.google.com/analytics/answer/12195621\nhttps://support.google.com/analytics/answer/12922540\nhttps://support.google.com/analytics/answer/9267735\n[/Sources]';
const text=(s,t,x,y,w,h,opt={})=>s.addText(t,{x,y,w,h,fontFace:'Aptos',fontSize:15,color:palette.ink,margin:0,breakLine:false,fit:'shrink',...opt});
const base='https://github.com/Naqash99123/Datheon_AI_Marketing_-_Growth_Hacking/tree/main/Task-4-Complete-Digital-Growth-Campaign-and-KPI-Analytics';
for(let i=0;i<slides.length;i++){const d=slides[i],s=pptx.addSlide();s.background={color:palette.bg};
text(s,d.section,.55,.32,12.2,.25,{fontSize:11,bold:true,color:palette.accent,charSpacing:1.5});
text(s,d.title,.55,.77,12.2,.82,{fontSize:32,bold:true});
text(s,d.lead,.55,1.72,12.2,.62,{fontSize:16,color:palette.muted});
if(d.sub)text(s,d.sub,.55,2.42,12.2,.28,{fontSize:12,color:palette.muted});
let top=d.sub?2.95:2.62, bottom=5.95;
if(d.funnel){const max=d.funnel[0][1];d.funnel.forEach(([l,v],j)=>{let y=top+j*.43;text(s,l,.57,y,1.3,.25,{fontSize:13});s.addShape(pptx.ShapeType.rect,{x:1.95,y:y+.04,w:Math.max(.09,6.8*v/max),h:.15,line:{color:palette.accent,transparency:100},fill:{color:palette.accent}});text(s,v.toLocaleString('en-US'),9.1,y,1.6,.25,{fontSize:13,bold:true});});top+=2.35;}
if(d.table){const r=[['Channel','Sessions','Paid','Cost PKR','CAC PKR'],...data.map(a=>[a[0],a[1].toLocaleString('en-US'),String(a[7]),a[8].toLocaleString('en-US'),Math.round(a[8]/a[7]).toLocaleString('en-US')])];s.addTable(r,{x:.55,y:top,w:12.2,h:3.05,colW:[4,2.05,1.5,2.25,2.4],border:{type:'solid',pt:.5,color:palette.line},fill:{color:palette.card},color:palette.ink,fontFace:'Aptos',fontSize:13,margin:.12,rowH:.42,autoFit:false});}
if(d.cards){let n=d.cards.length,ncol=n===3?3:n===5?3:n===6?3:2; if(d.funnel)ncol=4;let nr=Math.ceil(n/ncol),w=(12.2-(ncol-1)*.16)/ncol,h=Math.min(1.55,(bottom-top-(nr-1)*.14)/nr);
d.cards.forEach(([a,b],j)=>{let x=.55+(j%ncol)*(w+.16),y=top+Math.floor(j/ncol)*(h+.14);s.addShape(pptx.ShapeType.roundRect,{x,y,w,h,rectRadius:.13,line:{color:palette.line,pt:.5},fill:{color:palette.card}});text(s,a,x+.17,y+.11,w-.34,.36,{fontSize:d.funnel?15:19,bold:true,color:palette.accent});text(s,b,x+.17,y+.5,w-.34,Math.max(.18,h-.59),{fontSize:d.funnel?11:14,color:palette.ink});});}
s.addShape(pptx.ShapeType.line,{x:.55,y:6.05,w:12.2,h:0,line:{color:palette.line,pt:1}});text(s,d.take,.55,6.15,12.2,.65,{fontSize:13,color:palette.ink});
text(s,'SIMULATED CASE STUDY  |  DATHEON AI  |  NAQASH NAVEED',.55,7.05,10,.18,{fontSize:9,color:palette.muted});
text(s,String(i+1).padStart(2,'0')+' / '+slides.length,11.3,7.02,1.45,.25,{fontSize:10,align:'right',color:palette.accent});
if(i===slides.length-1){text(s,'Open repository dashboard files',.55,6.83,7,.20,{fontSize:10,color:palette.accent,hyperlink:{url:base}});}
s.addNotes('All figures are simulated, not observed. '+(i===8?sources:'Internal case-study context: Tasks 1 and 2; illustrative campaign_data.csv.'));
}
pptx.writeFile({fileName:'Task-4-Executive-Growth-Review.pptx',compression:true});
