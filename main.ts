import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[E0,E1,E2,E3,E4,E5,E6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const isE=v=>v&&typeof v=='object';
const th=e=>{throw e;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?th(v):typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):th(E1))(NR.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v.toPrecision(15)*1;
const toB=v=>typeof v=='boolean'?v:isE(v)?th(v):v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:th(E1))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t<0?o>=0:o<=0)f=k;else break;}return f;};
const EP=-25569;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const ts=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);const op=v=>ts[i]?.[5]===v;const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a;};const pr=()=>{const t=ts[i++];if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[p[0],p[1],q[0],q[1]],p===q];}if(t[4]){const w=t[4].toUpperCase();if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:E3];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}const e=cm();i++;return e;};const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:pr();const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};const cm=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm();}
function W(text){
const C=new Map(),F=[];
for(const line of text.trim().split('\n')){const t=line.indexOf('\t'),rf=line.slice(0,t),s=line.slice(t+1),[c,r]=at(rf),x={rf,c,r};if(s[0]==='='){x.a=P(s.slice(1));F.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x);}
const cv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.s)return E6;if(x.v===undefined){x.s=1;try{x.v=ev(x.a);if(x.v==null)x.v=0;}catch(e){x.v=e;}x.s=0;}return x.v;};
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const n of a)for(const v of n[0]==='g'?co(n[1]):[toN(ev(n))]){if(isE(v))throw v;if(typeof v=='number')o.push(v);}return o;};
const wh=v=>Math.trunc(v);
const bn=(o,a,b)=>{if(o==='&')return toT(a)+toT(b);if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(isE(a))return a;if(isE(b))return b;const d=ord(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}const x=toN(a),y=toN(b);if(o==='/')return y===0?E0:x/y;if(o==='^'){if(x===0)return y===0?E5:y<0?E0:0;const p=Math.pow(x,y);return Number.isNaN(p)?E5:p;}return{'+':x+y,'-':x-y,'*':x*y}[o];};
const ev=n=>{const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?cv(n[1][0],n[1][1]):th(E1);if(k==='n')return n[1]==='+'?ev(n[2]):-toN(ev(n[2]))||0;if(k==='p')return toN(ev(n[1]))/100;if(k==='f'){const f=FN[n[1]];if(!f)throw E3;return f(n[2]);}return bn(n[1],ev(n[2]),ev(n[3]));};
const g2=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E4;return a[1][0]==='g'?[v,a[1][1]]:E1;};
const FN={
SUM:a=>nums(a).reduce((s,y)=>s+y,0),
AVERAGE:a=>{const x=nums(a);return x.length?x.reduce((s,y)=>s+y,0)/x.length:E0;},
MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const t of a){const g=t[0]==='g';for(const v of g?co(t[1]):[ev(t)])if(typeof v=='number'||(!g&&(typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))))n++;}return n;},
IF:a=>{const c=toB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const r=g2(a);if(r.e)return r;const[v,q]=r,col=wh(toN(ev(a[2]))),ap=a.length===4?toB(ev(a[3])):true;if(col<1)return E1;if(col>q[2]-q[0]+1)return E2;const k=look(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E4:cv(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(a[0][0]!=='g')return E1;const q=a[0][1];let row=wh(toN(ev(a[1]))),col=1;if(a.length===3)col=wh(toN(ev(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return E1;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E2;return cv(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const r=g2(a);if(r.e)return r;const[v,q]=r;let t=1;if(a.length===3){t=wh(toN(ev(a[2])));t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return E4;const k=look(v,co(q),t);return k<0?E4:k+1;},
CONCAT:a=>{let s='';for(const t of a)for(const v of t[0]==='g'?co(t[1]):[ev(t)])s+=toT(v);return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>toT(ev(a[0])).length,
DATE:a=>{const p=a.map(t=>wh(toN(ev(t))));const[y,m,d]=p;if(y<1900||y>9999)return E5;const mo=y*12+m-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1-EP;return s<61||s>2958465?E5:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const sd=(a,l)=>{const t=toT(ev(a[0])),n=a.length===2?wh(toN(ev(a[1]))):1;if(n<0)return E1;return l?t.slice(0,n):t.slice(-n||t.length);};
const pt=(a,k)=>{let n=Math.floor(toN(ev(a[0])));if(n<61||n>2958465)return E5;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const fm=v=>isE(v)?v.e:typeof v=='string'?'"'+v+'"':typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
return F.map(x=>x.rf+'\t'+fm(cv(x.c,x.r))).join('\n')+'\n';
}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
