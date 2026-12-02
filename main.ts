import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[E0,E1,E2,E3,E4,E5,E6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const th=e=>{throw e;};
const NR=/^\s*([+-]?[\d.]+)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):th(E1))(NR.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+v.toPrecision(15)*1;
const toB=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:th(E1))(v.toUpperCase());
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x?.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t<0?o>=0:o<=0)f=k;else break;}return f;};
const TK=/\s*("[^"]*"|[\w$.:]+|<>|<=|>=|.)/y;
let T=[],i=0,C={};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const B=(o,l,r)=>()=>bn(o,l(),r());
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=m=>{let a=pc();while((BP[T[i]]||0)>m){const o=T[i++];a=B(o,a,ex(BP[o]));}return a;};
const un=()=>{if(T[i]=='-'||T[i]=='+'){const o=T[i++],f=un();return()=>o=='+'?f():-toN(f())||0;}return pr();};
const pc=()=>{let a=un();while(T[i]=='%'){i++;const f=a;a=()=>toN(f())/100;}return a;};
const pr=()=>{const t=T[i++];
if(t[0]=='"')return()=>t.slice(1,-1);
if(t[0]>='0'&&t[0]<='9')return()=>+t;
if(/\d/.test(t)){const[u,v]=t.replaceAll('$','').split(':'),a=at(u),b=at(v||u),q=[a[0],a[1],b[0],b[1]],f=v?()=>th(E1):()=>cv(a[0],a[1]);f.q=q;return f;}
if(t=='('){const a=ex(0);i++;return a;}
if(T[i]=='('){i++;const a=[];for(;T[i]!=')';){a.push(ex(0));if(T[i]==',')i++;}i++;const f=FN[t];return f?()=>f(a):()=>th(E3);}
return()=>t=='TRUE'?true:t=='FALSE'?false:th(E3);};
function P(s){T=[];TK.lastIndex=0;let m;while(TK.lastIndex<s.length&&(m=TK.exec(s)))T.push(m[1]);i=0;return ex(0);}
const bn=(o,a,b)=>{if(o=='&')return toT(a)+toT(b);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const d=ord(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}const x=toN(a),y=toN(b);if(o=='/')return y?x/y:th(E0);if(o=='^'){if(!x)return y?y<0?th(E0):0:th(E5);const p=Math.pow(x,y);return Number.isNaN(p)?th(E5):p;}return{'+':x+y,'-':x-y,'*':x*y}[o];};
const cv=(c,r)=>{const x=C[r*32+c];if(!x)return null;const f=x[0];if(!f){const v=x[1];if(v&&v.e)throw v;return v;}if(f===1)throw E6;x[0]=1;try{x[1]=f()}catch(e){x[1]=e;}x[0]=0;if(x[1]==null)x[1]=0;const v=x[1];if(v&&v.e)throw v;return v;};
const cs=(c,r)=>{try{return cv(c,r)}catch(e){return e;}};
const co=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(s?cs(c,r):cv(c,r));return o;};
const nums=a=>{const o=[];for(const t of a)if(t.q)for(const v of co(t.q))typeof v=='number'&&o.push(v);else o.push(toN(t()));return o;};
const g2=a=>{const v=a[0]();if(v==null)throw E4;const q=a[1].q;if(!q)throw E1;return[v,q];};
const Y=t=>{try{return t()}catch(e){return e;}};
const R=(a,f)=>{const x=nums(a);return x.length?x.reduce(f):0;};
const FN={
SUM:a=>R(a,(s,y)=>s+y),
AVERAGE:a=>{const x=nums(a);return x.length?x.reduce((s,y)=>s+y,0)/x.length:th(E0);},
MIN:a=>R(a,(s,y)=>s<y?s:y),
MAX:a=>R(a,(s,y)=>s>y?s:y),
COUNT:a=>{let n=0;for(const t of a){const q=t.q;if(q){for(const v of co(q,1))if(typeof v=='number')n++;}else{const v=Y(t);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))n++;}}return n;},
IF:a=>toB(a[0]())?a[1]():a.length===3?a[2]():false,
VLOOKUP:a=>{const[v,q]=g2(a),c=~~toN(a[2]()),p=a.length===4?toB(a[3]()):true;if(c<1)throw E1;if(c>q[2]-q[0]+1)throw E2;const k=look(v,co([q[0],q[1],q[0],q[3]],1),p?1:0);return k<0?th(E4):cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=a[0].q;if(!q)throw E1;let r=~~toN(a[1]());let c=1;if(a.length===3)c=~~toN(a[2]());else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw E1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw E2;return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const[v,q]=g2(a);let t=1;if(a.length===3)t=Math.sign(~~toN(a[2]()));if(q[1]!==q[3]&&q[0]!==q[2])throw E4;const k=look(v,co(q,1),t);return k<0?th(E4):k+1;},
CONCAT:a=>{let s='';for(const t of a){const q=t.q;for(const v of q?co(q):[t()])s+=toT(v);}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>toT(a[0]()).length,
DATE:a=>{const[y,m,d]=a.map(t=>~~toN(t()));if(y<1900||y>9999)throw E5;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?th(E5):s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const sd=(a,l)=>{const t=toT(a[0]()),n=a.length===2?~~toN(a[1]()):1;if(n<0)throw E1;return l?t.slice(0,n):t.slice(-n||t.length);};
const pt=(a,k)=>{const n=Math.floor(toN(a[0]()));if(n<61||n>2958465)throw E5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const fm=v=>typeof v=='string'?'"'+v+'"':typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
const V=(c,r)=>{try{return fm(cv(c,r))}catch(e){return e.e}};
function W(text){
C={};const F=[];
for(const line of text.trim().split('\n')){
const t=line.indexOf('\t'),s=line.slice(t+1),rf=line.slice(0,t),[c,r]=at(rf),k=r*32+c;
if(s[0]=='='){C[k]=[P(s.slice(1))];F.push([rf,c,r]);}
else C[k]=[0,s[0]=="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:s=='TRUE'?true:s=='FALSE'?false:s];
}
return F.map(x=>x[0]+'\t'+V(x[1],x[2])).join('\n')+'\n';
}
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));}
