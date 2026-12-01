import fs from'node:fs';
let _m,_u;
const ER=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'],
thr=e=>{throw e},E=i=>thr({s:ER[i]}),ok=v=>v?.s?thr(v):v,
T=v=>v===null?0:v?.s?1:v===!!v?4:v===+v?2:3,
OPS=[/<>|<=|>=|[=<>]/y,/&/y,/[+-]/y,/[*/]/y,/\^/y],
RQ=/"([^"]|"")*"/y,RN=/\d+(\.\d+)?/y,RW=/[A-Za-z_][A-Za-z0-9_.]*/y,
RR=/\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])/y,
RS=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
{min,max,floor,trunc,sign,pow}=Math,pk=(c,r)=>(c<<10)|r,xy=s=>[s.charCodeAt(0)-65,+s.slice(1)],
N=v=>ok(v)===null?0:v===+v?v:v===!!v?+v:(_m=RS.exec(v))?+_m[1]/(_m[2]?100:1):E(0),
S=v=>(ok(v),v===null?'':v===!!v?(v?'TRUE':'FALSE'):v===+v?(v?''+Number(v.toPrecision(15)):'0'):v),
B=v=>(ok(v),v===!!v?v:v===null?!1:v===+v?!!v:(_u=v.toUpperCase())==='TRUE'?!0:_u==='FALSE'?!1:E(0)),
I=v=>trunc(N(v)),F=x=>Number.isFinite(x)?x:E(2),df=x=>T(x)===2?0:T(x)===3?'':!1;
function cp(s){
let p=0,m,ws=()=>{while(s[p]<=' ')p++},
ch=c=>(ws(),c.includes(s[p])?s[p++]:''),
eat=r=>(ws(),r.lastIndex=p,(m=r.exec(s))?(p=r.lastIndex,m):0),
atom=()=>{
if(ch('(')){let e=bin(0);return ch(')'),e}
if(eat(RQ))return['v',m[0].slice(1,-1).replaceAll('""','"')];
if(eat(RN))return['v',+m[0]];
if(eat(RR)){let[a,b]=m[0].replaceAll('$','').split(':'),[c1,r1]=xy(a),[c2,r2]=b?xy(b):[c1,r1];return[b?'g':'r',min(c1,c2),min(r1,r2),max(c1,c2),max(r1,r2)]}
let w=eat(RW)[0].toUpperCase();
if(ch('(')){let a=[];if(!ch(')')){do a.push(bin(0));while(ch(','));ch(')')}return['f',w,a]}
return w==='TRUE'?['v',!0]:w==='FALSE'?['v',!1]:['?'];
},
un=()=>ch('+-')?['u'+s[p-1],un()]:atom(),
pct=()=>{let n=un();while(ch('%'))n=['%',n];return n},
bin=l=>{if(l>4)return pct();let a=bin(l+1);while(eat(OPS[l]))a=[m[0],a,bin(l+1)];return a};
return bin(0);
}
function cmp(a,b){
a===null&&(a=df(b));b===null&&(b=df(a));
let ta=T(a),tb=T(b);
if(ta!==tb)return ta<tb?-1:1;
ta===3&&(a=a.toLowerCase(),b=b.toLowerCase());
return+(a>b)-(a<b);
}
function go(txt){
let M=new Map(),Q=[],A=new Map();
for(let ln of txt.split(/\r?\n/))if(ln){
let[ref,s]=ln.split('\t'),[c,r]=xy(ref),id=pk(c,r),ast=0,v,e;
if(s[0]==='=')e=s.slice(1),ast=A.get(e)??A.set(e,cp(e)).get(e);
else v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
let x={id,c,r,ref,ast,v};M.set(id,x);ast&&Q.push(x);
}
let wk=(n,o,k=n[0])=>k==='r'||k==='g'?Q.map(x=>x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4]&&o.add(x)):k==='f'?n[2].map(a=>wk(a,o)):n[1]?.pop&&(wk(n[1],o),n[2]?.pop&&wk(n[2],o));
for(let x of Q)wk(x.ast,x.dp=new Set());
for(let u of Q){let v=new Set(),q=[...u.dp];while(q.length){let w=q.pop();if(w===u){u.v={s:ER[6]};break}v.has(w)||(v.add(w),w.dp.forEach(y=>q.push(y)))}}
let get=id=>{let x=M.get(id);if(!x)return null;if(x.v===undefined)try{let r=ev(x.ast);x.v=r===null?0:r}catch(e){e?.s||thr(e);x.v=e}return x.v},
val=id=>ok(get(id)),rc=n=>n[0]==='g'||n[0]==='r'?n.slice(1):0,rq=n=>rc(n)||E(0),
ln=(a,lo,hi=lo)=>(a.length<lo||a.length>hi)&&E(0),
sc=([c1,r1,c2,r2])=>{let o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(get(pk(c,r)));return o},
ns=a=>{let xs=[];for(let x of a){let q=rc(x);if(q)for(let v of sc(q))ok(v),T(v)===2&&xs.push(v);else xs.push(N(ev(x)))}return xs},
sm=a=>a.reduce((s,x)=>s+x,0),
lk=(v,l,m)=>{let tv=T(v),b=-1;for(let i=0;i<l.length;i++){let x=l[i];if(T(x)!==tv)continue;let c=cmp(x,v);if(!m){if(!c)return i}else if(m>0?c<=0:c>=0)b=i;else break}return b},
sd=(a,l)=>{ln(a,1,2);let t=S(ev(a[0])),n=a[1]?I(ev(a[1])):1;n<0&&E(0);return l?t.slice(0,n):n?t.slice(-n):''},
dp=(a,k)=>{ln(a,1);let s=floor(N(ev(a[0])));!(s>=61&&s<=2958465)&&E(2);let d=new Date((s-25569)*864e5);return k?k<2?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()},
FN={__proto__:null,
SUM:a=>F(sm(ns(a))),
AVERAGE:a=>(a=ns(a)).length?F(sm(a)/a.length):E(3),
MIN:a=>(a=ns(a)).length?a.reduce((m,x)=>x<m?x:m):0,
MAX:a=>(a=ns(a)).length?a.reduce((m,x)=>x>m?x:m):0,
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q)for(let v of sc(q))T(v)===2&&n++;else try{let v=ev(x);v!==null&&(N(v),n++)}catch(e){e?.s||thr(e)}}return n},
IF:a=>(ln(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP:a=>{ln(a,3,4);let v=ev(a[0]);v===null&&E(1);let[c1,r1,c2,r2]=rq(a[1]),c=I(ev(a[2])),ap=a[3]?B(ev(a[3])):1;c<1&&E(0);c>c2-c1+1&&E(4);let k=lk(v,sc([c1,r1,c1,r2]),!!ap);return k<0?E(1):val(pk(c1+c-1,r1+k))},
INDEX:a=>{ln(a,2,3);let[c1,r1,c2,r2]=rq(a[0]),r=I(ev(a[1])),c=a[2]?I(ev(a[2])):1;!a[2]&&r1===r2&&c2>c1&&(c=r,r=1);(r<1||c<1)&&E(0);(r>r2-r1+1||c>c2-c1+1)&&E(4);return val(pk(c1+c-1,r1+r-1))},
MATCH:a=>{ln(a,2,3);let v=ev(a[0]);v===null&&E(1);let q=rq(a[1]),t=a[2]?sign(I(ev(a[2]))):1;q[1]!==q[3]&&q[0]!==q[2]&&E(1);let k=lk(v,sc(q),t);return k<0?E(1):k+1},
CONCAT:a=>a.map((x,q)=>((q=rc(x))?sc(q):[ev(x)]).map(S).join('')).join(''),
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>(ln(a,1),S(ev(a[0])).length),
DATE:a=>{ln(a,3);let[y,m,d]=a.map(x=>I(ev(x))),s=y>=1900&&y<=9999?Date.UTC(y,m-1,d)/864e5+25569:0;return s>=61&&s<=2958465?s:E(2)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2),
},
ev=(n,k=n[0])=>{
if(k==='v')return n[1];
if(k==='r')return val(pk(n[1],n[2]));
if(k==='g')E(0);
if(k==='?')E(5);
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):E(5);
let a=ev(n[1]);
if(k==='u+')return a;
if(k==='u-')return(a=N(a))?-a:0;
if(k==='%')return F(N(a)/100);
if(k==='&')return S(a)+S(ev(n[2]));
if('=<>'.includes(k[0]))return k.includes('<=>'[cmp(a,ev(n[2]))+1]);
let x=N(a),y=N(ev(n[2]));
return F(k==='+'?x+y:k==='-'?x-y:k==='*'?x*y:k==='/'?(y?x/y:E(3)):!x&&!y?E(2):!x&&y<0?E(3):pow(x,y));
},
fm=v=>v?.s||(T(v)===4?(v?'TRUE':'FALSE'):T(v)===3?JSON.stringify(v):v?''+v:'0');
return Q.map(c=>`${c.ref}\t${fm(get(c.id))}\n`).join('');
}
const{MAKEFUN_INPUT_DIR:I0='/input',MAKEFUN_OUTPUT_DIR:O0='/output'}=process.env;
for(const id of fs.readdirSync(I0).sort())
fs.mkdirSync(`${O0}/${id}`,{recursive:true}),fs.writeFileSync(`${O0}/${id}/values.txt`,go(fs.readFileSync(`${I0}/${id}/workbook.txt`,'utf8')));
