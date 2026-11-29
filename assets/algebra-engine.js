/* MATARIUM algebra: exact rational arithmetic, bounded linear-expression parser. */
(function(root){
'use strict';
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Nie można dzielić przez zero.');if(d<0n){n=-n;d=-d}let g=gcd(n,d);n/=g;d/=g;if((n<0n?-n:n)>10n**18n||d>10n**18n)throw Error('Liczby są zbyt duże.');return [n,d]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>R(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),zero=a=>a[0]===0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],str=a=>a[1]===1n?String(a[0]):a.join('/');
const A=(a=0,b=0)=>[R(a),R(b)],plus=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],minus=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])],scale=(a,b)=>[mul(a[0],b),mul(a[1],b)],same=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
function times(a,b){if(!zero(a[0])&&!zero(b[0]))throw Error('W tym laboratorium używamy wyrażeń liniowych, bez x².');return zero(a[0])?scale(b,a[1]):scale(a,b[1])}
function parse(s){s=String(s).trim().replace(/−/g,'-').replace(/[,]/g,'.').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/:/g,'/').replace(/X/g,'x');if(!s||s.length>160)throw Error('Wpisz wyrażenie do 160 znaków.');let tokens=s.match(/\d+(?:\.\d+)?|x|[()+*/-]|\S/g)||[];if(tokens.length>100)throw Error('Wyrażenie jest zbyt długie.');let pos=0,peek=()=>tokens[pos],take=()=>tokens[pos++];
function atom(){let t=take();if(t==='('){let a=expr();if(take()!==')')throw Error('Brakuje nawiasu zamykającego.');return a}if(t==='x')return A(1);if(t&&/^\d+(?:\.\d+)?$/.test(t)){if(t.length>14)throw Error('Liczba jest zbyt długa.');let [w,f='']=t.split('.');return [R(0),R(BigInt(w+f),10n**BigInt(f.length))]}throw Error('Oczekiwano liczby, x lub nawiasu.')}
function unary(){if(peek()==='+'){take();return unary()}if(peek()==='-'){take();return scale(unary(),R(-1))}return atom()}
function term(){let a=unary();while(peek()==='*'||peek()==='/'||peek()==='x'||peek()==='('){let t=peek();if(t==='*'||t==='/')take();else t='*';let b=unary();if(t==='/'){if(!zero(b[0]))throw Error('Nie dzielimy przez wyrażenie z niewiadomą.');a=scale(a,div(R(1),b[1]))}else a=times(a,b)}return a}
function expr(){let a=term();while(peek()==='+'||peek()==='-'){let t=take(),b=term();a=t==='+'?plus(a,b):minus(a,b)}return a}
let a=expr();if(pos!==tokens.length)throw Error('Nie rozpoznano fragmentu: '+peek());return a}
function reduced(s){s=String(s).trim().replace(/−/g,'-').replace(/[,]/g,'.').replace(/[×·]/g,'*').replace(/\s+/g,'').replace(/X/g,'x');s=s.replace(/(^|[+-])\((-?\d+)\/(\d+)\)(\*?x)/g,(_,sign,n,d,x)=>{let negative=(sign==='-')!==(n[0]==='-');return (negative?'-':sign?'+':'')+'('+n.replace(/^-/,'')+'/'+d+')'+x});let term='(?:\\d+(?:\\.\\d+)?(?:/\\d+)?|\\(\\d+/\\d+\\))',variable='(?:'+term+'\\*?)?x(?:/\\d+)?',constant='(?:\\d+(?:\\.\\d+)?(?:/\\d+)?)',v=new RegExp('^[+-]?'+variable+'$'),c=new RegExp('^[+-]?'+constant+'$'),pieces=s.match(/[+-]?[^+-]+/g)||[];if(pieces.join('')!==s||pieces.length>2)return false;let seen=new Set();for(let x of pieces){let k=v.test(x)?'x':c.test(x)?'const':null;if(!k||seen.has(k))return false;let a=parse(x);if(k==='x'&&zero(a[0])||k==='const'&&zero(a[1])&&pieces.length>1)return false;seen.add(k)}return !!pieces.length}
function equation(s){let p=String(s).split('=');if(p.length!==2)throw Error('Równanie musi mieć dokładnie jeden znak =.');return [parse(p[0]),parse(p[1])]}
function solve(e){let [a,b]=minus(e[0],e[1]);return zero(a)?{kind:zero(b)?'all':'none'}:{kind:'one',x:div(neg(b),a)}}
function equivalent(e,f){let a=solve(e),b=solve(f);return a.kind===b.kind&&(a.kind!=='one'||eq(a.x,b.x))}
function affine(a){let [x,b]=a,s='';if(!zero(x)){s=eq(x,R(1))?'x':eq(x,R(-1))?'-x':(x[1]===1n?str(x):x[0]<0n?'-('+str(neg(x))+')':'('+str(x)+')')+'x'}if(!zero(b)||!s)s+=s?(b[0]<0n?' - '+str(neg(b)):' + '+str(b)):str(b);return s}
const equationText=e=>affine(e[0])+' = '+affine(e[1]);
function operate(e,op,v){if(op==='add')return e.map(a=>plus(a,v));if(op==='sub')return e.map(a=>minus(a,v));if(!zero(v[0]))throw Error('Mnożenie i dzielenie obu stron tylko przez liczbę.');if(zero(v[1]))throw Error('Nie wolno mnożyć ani dzielić obu stron przez zero.');if(op==='mul')return e.map(a=>scale(a,v[1]));if(op==='div')return e.map(a=>scale(a,div(R(1),v[1])));throw Error('Nieznane działanie.')}
root.MatariumAlgebra=Object.freeze({R,add,sub,mul,div,eq,str,zero,A,plus,minus,scale,same,parse,equation,solve,equivalent,affine,equationText,operate,reduced});
})(globalThis);
