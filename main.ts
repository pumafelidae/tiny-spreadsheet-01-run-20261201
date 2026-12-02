import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[E0,E1,E2,E3,E4,E5,E6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const th=e=>{throw e;};
const toN=v=>{let n=+v;if(typeof v=='string'&&v.endsWith('%'))n=+v.slice(0,-1)/100;if(n!==n||v==='')th(E1);return n;};
const toT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+v.toPrecision(15)*1;
const toB=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:v=='TRUE'?true:v=='FALSE'?false:th(E1);
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const look=(v,l,t)=>t?l.findLastIndex(x=>x<=v):l.indexOf(v);
const pw=(a,b)=>{a=toN(a);b=toN(b);if(!a)return b?b<0?th(E0):0:th(E5);const p=Math.pow(a,b);return p!==p?th(E5):p;};
const TK=/\s*("[^"]*"|[\w$.:]+|<>|<=|>=|.)/g;
let T=[],i=0,C={},SC,SL;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const B=(o,l,r)=>o=='&'?'(T('+l+')+T('+r+'))':o=='/'?'(N('+l+')/(N('+r+')||th(E0)))':o=='^'?'pw('+l+','+r+')':(BP[o]||0)==1?'(K('+l+','+r+')'+(o=='='?'==':o=='<>'?'!=':o)+'0)':'(N('+l+')'+o+'N('+r+'))';
const ex=m=>{let a;
if(T[i]=='-'||T[i]=='+'){const o=T[i++];a=o=='+'?ex(6):'(-N('+ex(6)+'))';}
else a=pr();
while(T[i]=='%'){i++;a='(N('+a+')/100)';}
while((BP[T[i]]||0)>m){const o=T[i++];a=B(o,a,ex(BP[o]));}
return a;};
const pr=()=>{const t=T[i++];
if(t[0]=='"')return '"'+t.slice(1,-1).replaceAll('""','\\"')+'"';
if(t[0]>='0'&&t[0]<='9')return t;
if(/\d/.test(t)){const[u,v]=t.replace(/\$/g,'').split(':'),a=at(u),b=at(v||u);
if(v){if(a[0]<=SC[0]&&SC[0]<=b[0]&&a[1]<=SC[1]&&SC[1]<=b[1])SL=1;return '['+a+','+b+']';}
if(a[0]==SC[0]&&a[1]==SC[1])SL=1;return 'G('+a+')';}
if(t=='('){const a=ex(0);i++;return '('+a+')';}
if(T[i]=='('){i++;const a=[];for(;T[i]!=')';){a.push('()=>'+ex(0));if(T[i]==',')i++;}i++;return FN[t]?'F.'+t+'(['+a+'])':'th(E3)';}
return t=='TRUE'?'true':t=='FALSE'?'false':'th(E3)';};
function J(s,c,r){T=[...s.matchAll(TK)].map(m=>m[1]);i=0;SC=[c,r];SL=0;return ex(0);}
const cv=(c,r)=>{const x=C[r*32+c];if(!x)return null;const f=x[0];if(f==1)throw E6;if(f){x[0]=1;try{x[1]=f()}catch(e){x[1]=e}x[0]=0}const v=x[1];if(v&&v.e)throw v;return v;};
const cs=(c,r)=>{try{return cv(c,r)}catch(e){return e;}};
const co=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(s?cs(c,r):cv(c,r));return o;};
const nums=a=>a.flatMap(t=>{const v=t();return Array.isArray(v)?co(v).filter(x=>typeof x=='number'):[toN(v)];});
const g2=a=>{const v=a[0]();if(v==null)throw E4;const q=a[1]();if(!Array.isArray(q))throw E1;return[v,q];};
const R=(a,f)=>{const x=nums(a);return x.length?x.reduce(f):0;};
const FN={
SUM:a=>R(a,(s,y)=>s+y),
AVERAGE:a=>{const x=nums(a);return x.length?x.reduce((s,y)=>s+y,0)/x.length:th(E0);},
MIN:a=>R(a,(s,y)=>s<y?s:y),
MAX:a=>R(a,(s,y)=>s>y?s:y),
COUNT:a=>{let n=0;for(const t of a){let v;try{v=t()}catch(e){v=e}if(Array.isArray(v)){for(const x of co(v,1))x===+x&&n++;}else if(v===+v||typeof v=='boolean'||(typeof v=='string'&&v!==''&&+v==+v))n++;}return n;},
IF:a=>toB(a[0]())?a[1]():a.length===3?a[2]():!1,
VLOOKUP:a=>{const[v,q]=g2(a),c=~~toN(a[2]()),p=a.length===4?toB(a[3]()):true;if(c<1)throw E1;if(c>q[2]-q[0]+1)throw E2;const k=look(v,co([q[0],q[1],q[0],q[3]],1),p);return k<0?th(E4):cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=a[0]();if(!Array.isArray(q))throw E1;let r=~~toN(a[1]()),c=a.length===3?~~toN(a[2]()):1;if(a.length===2&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw E1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw E2;return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const[v,q]=g2(a);let t=1;if(a.length===3)t=~~toN(a[2]());if(q[1]!==q[3]&&q[0]!==q[2])throw E4;const k=look(v,co(q,1),t);return k<0?th(E4):k+1;},
CONCAT:a=>{let s='';for(const t of a){const v=t();for(const x of Array.isArray(v)?co(v):[v])s+=toT(x);}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>toT(a[0]()).length,
DATE:a=>{const[y,m,d]=a.map(t=>~~toN(t()));if(y<1900||y>9999)throw E5;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?th(E5):s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const sd=(a,l)=>{const t=toT(a[0]()),n=a.length===2?~~toN(a[1]()):1;if(n<0)throw E1;return l?t.slice(0,n):t.slice(-n||t.length);};
const pt=(a,k)=>{const n=~~toN(a[0]());if(n<61||n>2958465)throw E5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const fm=v=>typeof v=='string'?'"'+v+'"':typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
const V=(c,r)=>{try{return fm(cv(c,r))}catch(e){return e.e}};
const mk=js=>{const f=new Function('G','N','T','K','F','th','E0','E3','pw','return('+js+')');return()=>f(cv,toN,toT,ord,FN,th,E0,E3,pw);};
function W(text){
C={};const F=[];
for(const line of text.trim().split('\n')){
const p=line.split('\t'),s=p[1],rf=p[0],[c,r]=at(rf),k=r*32+c;
if(s[0]=='='){const js=J(s.slice(1),c,r);C[k]=SL?[0,E6]:[mk(js)];F.push([rf,c,r]);}
else C[k]=[0,s[0]=="'"?s.slice(1):+s==s?+s:s=='TRUE'?true:s=='FALSE'?false:s];
}
return F.map(x=>x[0]+'\t'+V(x[1],x[2])).join('\n')+'\n';
}
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));}
