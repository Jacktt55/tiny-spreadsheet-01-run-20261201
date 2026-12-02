import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},NE={e:'#NUM!'},NA={e:'#N/A'},RE={e:'#REF!'},CE={e:'#CIRC!'},ME={e:'#NAME?'};
const X=v=>v&&v.e;
const H=v=>{if(X(v))throw v;return v;};
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
const N=v=>{if(v===undefined)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(X(v))throw v;const t=v.trim();if(!NR.test(t))throw VE;return parseFloat(t)/(t.endsWith('%')?100:1);};
const T=v=>v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v===undefined?false:typeof v=='number'?v!==0:X(v)?H(v):(v=v.toLowerCase())==='true'?true:v==='false'?false:H(VE);
const cv=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function ps(s){
const ts=[...s.matchAll(TK)];
let i=0;
const op=v=>ts[i]&&ts[i][5]===v;
const bn=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
const pr=()=>{
const t=ts[i++];
if(!t)return['x'];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const g=t[3].replaceAll('$','').split(':').map(x=>[x[0].toUpperCase().charCodeAt(0)-64,+x.slice(1)]),a=g[0],b=g[1]||a;return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],!g[1]];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['x'];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
if(t[5]==='('){const e=cm();i++;return e;}
return['x'];
};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<=<>=');
return cm();
}
function wb(text){
const C=new Map(),O=[];
const K=(c,r)=>r*32+c,ky=s=>K(s.charCodeAt(0)-64,+s.slice(1));
for(const l of text.split('\n')){
if(!l)continue;
const[r,s]=l.split('\t'),x={};
if(s[0]==='='){x.a=ps(s.slice(1));O.push(r);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(ky(r),x);
}
const ak=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(K(c,r));return o;};
const rf=(n,o)=>{if(!Array.isArray(n))return;if(n[0]==='g'){for(const k of ak(n[1])){const y=C.get(k);if(y&&y.a)o.push(k);}return;}for(const c of n)rf(c,o);};
const E2=new Map();
for(const[k,x]of C){if(!x.a)continue;const o=[];rf(x.a,o);E2.set(k,o);}
const CY=new Set();
for(const k of E2.keys()){const s=new Set(),st=[k];while(st.length){const y=st.pop();if(s.has(y))continue;s.add(y);for(const j of E2.get(y)||[])if(j===k)CY.add(k);else st.push(j);}}
const getK=k=>{const x=C.get(k);if(!x)return;if(CY.has(k))return CE;if(!('v'in x)){try{x.v=ev(x.a)}catch(e){x.v=e;}}return x.v;};
const ar=(a,n,m)=>{if(a.length<n||a.length>(m??1/0))throw VE;};
const RK={number:0,string:1,boolean:2};
const cc=(a,b)=>{const x=typeof a,y=typeof b;if(x!==y)return RK[x]-RK[y];if(x=='string'){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const Cp=(a,b,o)=>{a??=df(b);b??=df(a);const c=cc(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;};
const Ar=(o,a,b)=>{a=N(a);b=N(b);let r;if(o==='/'){if(!b)throw DE;r=a/b;}else if(o==='^'){if(!a){if(!b)throw NE;if(b<0)throw DE;}r=Math.pow(a,b);if(Number.isNaN(r))throw NE;}else r=o==='+'?a+b:o==='-'?a-b:a*b;return Number.isFinite(r)?r||0:H(NE);};
const Z=n=>Math.trunc(N(H(ev(n))));
const rg=t=>{if(t[0]!=='g')throw VE;return t[1];};
const lk=(v,l,t)=>{const y=typeof v;let f=-1;for(const[k,x]of l.entries()){if(X(x)||typeof x!==y)continue;const d=cc(v,x);if(!t){if(!d)return k;}else if(t>0?d>=0:d<=0)f=k;else break;}return f;};
const ag=(a,m)=>{ar(a,1);let s=0,c=0,mn=Infinity,mx=-Infinity;const ad=v=>{if(m<2){s+=v;if(!Number.isFinite(s))throw NE;}c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(const g of a){if(g[0]==='g'){for(const k of ak(g[1])){const v=H(getK(k));if(typeof v=='number')ad(v);}}else ad(N(H(ev(g))));}return m===0?s||0:m===1?c?s/c||0:H(DE):m===2?c?mn:0:c?mx:0;};
const lr=(a,l)=>{ar(a,1,2);const s=T(H(ev(a[0]))),n=a.length===2?Z(a[1]):1;if(n<0)throw VE;return l?s.slice(0,n):n?s.slice(-n):'';};
const ym=(a,k)=>{ar(a,1,1);const s=Z(a[0]);if(s<61||s>2958465)throw NE;return cv(s-25569)[k];};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{ar(a,1);let n=0;for(const g of a){if(g[0]==='g'){for(const k of ak(g[1]))if(typeof getK(k)=='number')n++;}else{let v;try{v=ev(g)}catch(e){v=e}if(!X(v)&&(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NR.test(v.trim()))))n++;}}return n;},
IF:a=>{ar(a,2,3);return B(H(ev(a[0])))?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{ar(a,3,4);const v=H(ev(a[0]));if(v===undefined)throw NA;const q=rg(a[1]),c=Z(a[2]),ap=a.length===4?B(H(ev(a[3]))):true;if(c<1)throw VE;if(c>q[2]-q[0]+1)throw RE;const k=lk(v,ak([q[0],q[1],q[0],q[3]]).map(getK),ap?1:0);if(k<0)throw NA;return getK((q[1]+k)*32+q[0]+c-1);},
INDEX:a=>{ar(a,2,3);const q=rg(a[0]),h=q[3]-q[1]+1,w=q[2]-q[0]+1;let r=Z(a[1]),c=a.length===3?Z(a[2]):1;if(a.length<3&&h===1&&w>1){c=r;r=1;}if(r<1||c<1)throw VE;if(r>h||c>w)throw RE;return getK((q[1]+r-1)*32+q[0]+c-1);},
MATCH:a=>{ar(a,2,3);const v=H(ev(a[0]));if(v===undefined)throw NA;const q=rg(a[1]),h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(h>1&&w>1)throw NA;const k=lk(v,ak(q).map(getK),a.length===3?Math.sign(Z(a[2])):1);if(k<0)throw NA;return k+1;},
CONCAT:a=>{ar(a,1);let s='';for(const g of a){if(g[0]==='g'){for(const k of ak(g[1]))s+=T(H(getK(k)));}else s+=T(H(ev(g)));}return s;},
LEFT:a=>lr(a,1),RIGHT:a=>lr(a,0),
LEN:a=>{ar(a,1,1);return T(H(ev(a[0]))).length;},
DATE:a=>{ar(a,3,3);const y=Z(a[0]),m=Z(a[1]),d=Z(a[2]);if(y<1900||y>9999)throw NE;const t=y*12+m-1,yy=Math.floor(t/12),s=Date.UTC(yy,t-yy*12,1)/864e5+d-1+25569;return s>=61&&s<=2958465?s:H(NE);},
YEAR:a=>ym(a,0),MONTH:a=>ym(a,1),DAY:a=>ym(a,2),
};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='x')throw ME;
if(k==='g'){if(!n[2])throw VE;return H(getK(n[1][1]*32+n[1][0]));}
if(k==='p')return N(H(ev(n[1])))/100;
if(k==='n'){const v=H(ev(n[2]));return n[1]==='+'?v:-N(v)||0;}
if(k==='f'){const f=F[n[1]];if(!f)throw ME;return f(n[2]);}
const a=H(ev(n[2])),b=H(ev(n[3])),o=n[1];
if(o==='&')return T(a)+T(b);
if(o[0]==='='||o[0]==='<'||o[0]==='>')return Cp(a,b,o);
return Ar(o,a,b);
}
const fm=v=>v===undefined?'0':X(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+(v||0);
return O.map(r=>`${r}\t${fm(getK(ky(r)))}\n`).join('');
}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
