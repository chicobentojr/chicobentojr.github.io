(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var L=[`axe`,`pack`,`boots`,`rod`,`hunt`],he={axe:{name:`Machado`,icon:`axe`,cost:500,x:4,z:3},pack:{name:`Mochila`,icon:`pack`,cost:700,x:7.5,z:3},boots:{name:`Botas`,icon:`boot`,cost:600,x:4,z:6.5},rod:{name:`Pesca`,icon:`rod`,cost:800,x:-18.5,z:6},hunt:{name:`Caça`,icon:`bow`,cost:900,x:18.4,z:4.6}},be=1.2,Te=1.12,i={axe:[],pack:[],boots:[],rod:[],hunt:[]},a=(e,t)=>i[e][t]??=function(e,t){let n=he[e].cost*be**(t-1),r=10**Math.max(1,Math.floor(Math.log10(n))-1);return Math.round(n/r)*r}(e,t),o=(e,t)=>Math.round(e*Te**(t-1))+t-1,s=e=>e-1+Math.min(5,e-1);function c(e){let t=Math.min(e,10)-1,n=Math.max(0,e-10);return .222*t-.002*t**2+1.26*(1-1/(1+.15*n))}var l=[`iron`,`gear`,`pelt`],u={iron:`ferro`,gear:`engrenagens`,pelt:`peles`},d=[`iron`,`gear`,`pelt`],f=(e,t)=>e===`iron`?`${t} de ferro`:`${t} ${t===`1`?{gear:`engrenagem`,pelt:`pele`}[e]:p[e]}`,p={iron:`ferro`,gear:`engrenagens`,pelt:`peles`},m=[`nina`,`teo`,`davi`,`captain`],h={nina:`Nina`,teo:`Téo`,davi:`Davi`,captain:`Capitã`},g=e=>{let t=10**Math.max(1,Math.floor(Math.log10(e))-1);return Math.round(e/t)*t},_=e=>1+.3*Math.log(e),v=e=>e-1,y=e=>1+Math.floor(e/6),b=e=>e<.05?`menos de 0,1`:e.toLocaleString(`pt-BR`,{maximumFractionDigits:+(e<9.95)}),x=()=>({nina:1,teo:1,davi:1,captain:1}),S=()=>({axe:1,rod:1,hunt:1,pack:1,boots:1}),C=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),w=(e,t)=>t.x>=e.minX&&t.x<=e.maxX&&t.z>=e.minZ&&t.z<=e.maxZ;function T(e,t,n=()=>!0){let r=null,i=0;for(let a of e){if(!n(a))continue;let e=C(a,t);(!r||e<i)&&(r=a,i=e)}return r}function E(e,t,n,r=.75,i){let a=C(e,t);if(a<.01)return t;let o={x:(t.x-e.x)/a,z:(t.z-e.z)/a},s=null;for(let t of n){let n=(t.x-e.x)*o.x+(t.z-e.z)*o.z,i=(t.x-e.x)*-o.z+(t.z-e.z)*o.x;n<=0||n>=a||Math.abs(i)>=t.r+r-.15||s&&s.along<=n||(s={along:n,side:i,b:t})}if(!s)return t;let c=(s.b.r+r)*(s.side>0?-1:1),{b:l}=s,u=e=>({x:l.x-o.z*e+o.x*.8,z:l.z+o.x*e+o.z*.8});return i&&!w(i,u(c))&&w(i,u(-c))?u(-c):u(c)}var D=e=>e.map(({hp:e})=>({hp:e,back:0})),O=e=>l.includes(e);function k(e,{list:t},n,r){n.forEach((n,i)=>{n.hp>0||(n.back=Math.max(0,n.back-r),n.back===0&&C(t[i],e.player)>1.6&&(n.hp=t[i].hp))})}function A(e,{mat:t,list:n,reach:r,back:i},a,o){if(e.swing>0||ea(e)<=0)return;let s=T(n,e.player,e=>a[n.indexOf(e)].hp>0);if(!s||C(s,e.player)>r)return;let c=n.indexOf(s);if(e.swing=.42,a[c].hp--,e.player.moving||(e.player.angle=Math.atan2(s.x-e.player.x,s.z-e.player.z)),o.push({type:`dig`,mat:t,ore:c}),a[c].hp>0)return;a[c].back=i;let l=Math.min(s.amount,ea(e));for(let n=0;n<l;n++)e.bag.push(t);o.push({type:`ore`,mat:t,ore:c,count:l})}function j(e,t,n,r){if(n===`wolf`){r.push({type:`faint`,why:n,wreck:lo(e)}),Object.assign(e.player,{x:t.x,z:t.z});return}let{x:i,z:a}=e.player;e.bag.length&&e.sacks.push({x:i,z:a,items:e.bag}),e.bag=[],e.chest.phase===`carried`&&Object.assign(e.chest,{phase:`ground`,x:i,z:a,dropped:!0}),Object.assign(e.player,{x:t.x,z:t.z}),r.push({type:`faint`,why:n})}function M(e,t,n,r,i,a,o,s){if(n.moving=!1,n.phase===`lost`){if(!a||C(n,e.player)>2)return!1;n.phase=`following`,s.push({type:`found`,who:t})}else if(n.phase===`following`){if(C(n,e.player)>1.5&&io(e,n,oa(n,e.player),Sr(e).speed*1.1*o),C(n,r)>i)return!1;n.phase=`working`,s.push({type:`hire`,who:t})}else return!0;return!1}var N={minX:-6,maxX:20,minZ:-58,maxZ:-22},ee={minX:8,maxX:11,minZ:-23,maxZ:-16},P={x:9.5,z:-25},te={x:5.4,z:-26,r:.6},ne={x:6.6,z:-24.4},re={x:16.4,z:-48.6},ie={x:4.4,z:-24.9},F=[{x:3,z:-32,amount:1},{x:8.4,z:-33.5,amount:1},{x:15,z:-31.5,amount:1},{x:-2.4,z:-34.6,amount:1},{x:17.8,z:-36.4,amount:1},{x:5,z:-40.5,amount:2},{x:11.4,z:-41.6,amount:2},{x:-3.6,z:-43,amount:2},{x:18,z:-43.4,amount:2},{x:1.4,z:-50.6,amount:4},{x:8,z:-53,amount:4},{x:13.4,z:-52,amount:4},{x:-3.4,z:-55.6,amount:4},{x:18.2,z:-55.4,amount:4}].map(e=>({...e,hp:5})),ae={mat:`iron`,list:F,reach:1.9,back:45},I=[{x:12,z:-36.4,r:.9},{x:.6,z:-37.6,r:.9},{x:8.2,z:-45.6,r:1},{x:14.6,z:-47,r:.9},{x:-.6,z:-47.4,r:.9},{x:4.6,z:-56,r:.9},{x:11,z:-57,r:.8},{x:5.4,z:-36,r:.7}],e=[...I,...F.map(e=>({x:e.x,z:e.z,r:.7}))],oe=e=>e.z<=N.maxZ&&e.x>N.minX-1&&e.x<N.maxX+1,se=e=>!oe(e)||C(e,P)<6,ce=(e,t=e.player)=>Math.max(0,C(t,P)-6)/Sr(e).speed,le=e=>!se(e.player)&&e.flame<ce(e)*1.3+3.5,ue={minX:-60.5,maxX:-37.5,minZ:-13,maxZ:13},de={minX:-38.5,maxX:-34,minZ:-1.8,maxZ:1.8},fe={x:-39.5,z:0},pe={x:-56,z:-2.4},me=1.2,t=(e,t,n,r)=>({x:e,z:t,amount:n,hp:r}),ge=[t(-44.5,-5,1,4),t(-45.5,5.5,1,4),t(-43.5,9.8,1,4),t(-48,-2.6,1,4),t(-49.2,8,2,5),t(-48.4,-8,2,5),t(-51.5,3.2,2,5),t(-44.6,-10.4,2,5),t(-58.4,3.6,4,9),t(-56,9.4,4,9),t(-52,11.4,4,9)],_e={mat:`gear`,list:ge,reach:2.1,back:50},ve={x:-54,z:-8,turn:.42},ye=[{x:-59.8,z:-8.6,r:2.4},{x:-57.4,z:-10.6,r:2.7},{x:-54,z:-11.6,r:2.6},{x:-51.6,z:-11.6,r:1.7}],n=[...ye,{x:-57.6,z:-6.4,r:1.7},{x:-54.9,z:-7.6,r:1.9},{x:-52.2,z:-8.8,r:1.8},...ge.map(e=>({x:e.x,z:e.z,r:.65}))],R={x:-6.6,z:.9},xe={speed:3.4,load:5},Se={...ue,minX:ue.minX-1},Ce=e=>w(Se,e),z=e=>!Ce(e)||C(e,fe)<4||C(e,pe)<3,we=e=>e.ice.heat>me,B=e=>l.filter(t=>_i(e,t)).sort((t,n)=>e.mats[t]-e.mats[n])[0]??null,V={x:-25.4,z:-43.4},r=[{name:`Machado afiado`,effect:`Corta duas vezes mais rápido`,icon:`axe`,cost:20,x:4,z:3},{name:`Mochila maior`,effect:`Carrega 12`,icon:`pack`,cost:45,x:7.5,z:3},{name:`Botas de neve`,effect:`Anda mais rápido`,icon:`boot`,cost:90,x:4,z:6.5},{name:`Acender fogueira`,effect:`A estrada abriu!`,promise:`Abre a estrada para o lago`,icon:`fire`,cost:120,x:-8,z:4.5,opens:`lake`},{name:`Vara boa`,effect:`Pesca duas vezes mais rápido`,icon:`rod`,cost:160,x:-18.5,z:6},{name:`Trenó de costas`,effect:`Carrega 20`,icon:`pack`,cost:280,x:4,z:5},{name:`Machado da Nina`,effect:`A Nina corta em dobro`,icon:`ninaAxe`,cost:330,x:7.5,z:3},{name:`Segunda fogueira`,effect:`A floresta abriu!`,promise:`Abre a floresta escura`,icon:`fire`,cost:480,x:8.6,z:6.6,opens:`woods`},{name:`Seu arco`,effect:`Parado, você atira nas lebres`,icon:`bow`,cost:600,x:4,z:5},{name:`Tocha`,effect:`O urso hesita diante do fogo`,icon:`torch`,cost:660,x:7.5,z:3},{name:`Pescador`,effect:`O Davi pesca para você`,icon:`helper`,cost:900,x:-18.5,z:6,parts:1},{name:`Botas de pele`,effect:`Anda ainda mais rápido`,icon:`boot`,cost:1200,x:4,z:6.5},{name:`Mochila gigante`,effect:`Carrega 30`,icon:`pack`,cost:1600,x:7.5,z:3,parts:1},{name:`Arco do Téo`,effect:`O Téo traz o dobro`,icon:`teoBow`,cost:2e3,x:4,z:5,parts:1},{name:`Cabana`,effect:`Todos trabalham mais rápido`,icon:`hut`,cost:2600,x:3.4,z:6.4,parts:2},{name:`Terceira fogueira`,effect:`A fogueira acendeu!`,promise:`Aquece a floresta escura`,icon:`fire`,cost:3400,x:35,z:-6,parts:2},{name:`Passagem da mina`,effect:`A mina abriu!`,promise:`Abre o caminho para a mina`,icon:`pick`,cost:6e3,x:10.6,z:2.6,opens:`mine`},{name:`Trilha do navio`,effect:`O gelo abriu!`,promise:`Abre a trilha até o navio preso`,icon:`ship`,cost:14e3,x:-32.8,z:-3.4,opens:`ship`,needs:{iron:15}},{name:`Trilha dos lobos`,effect:`O vale abriu!`,promise:`Abre a trilha para o vale dos lobos`,icon:`paw`,cost:22e3,x:37.2,z:3.4,opens:`valley`,needs:{gear:18}},{name:`Trilha do farol`,effect:`A montanha abriu!`,promise:`Abre a subida até o velho farol`,icon:`beacon`,cost:48e3,x:-22,z:-6,opens:`peak`,needs:{pelt:20}},{name:`Alicerce do farol`,effect:`O farol tem base nova`,promise:`Refaz a base do farol`,icon:`beacon`,cost:5e4,...V,needs:{iron:40},goods:{log:90}},{name:`Torre do farol`,effect:`A torre está de pé`,promise:`Levanta a torre`,icon:`beacon`,cost:65e3,...V,needs:{gear:40},goods:{fish:90}},{name:`Lente do farol`,effect:`Falta só acender`,promise:`Põe a lente lá em cima`,icon:`beacon`,cost:85e3,...V,needs:{pelt:40},goods:{meat:90}},{name:`Luz do farol`,effect:`O farol acendeu!`,promise:`Acende o farol`,icon:`beacon`,cost:105e3,...V,needs:{iron:40,gear:40,pelt:40},goods:{log:60}}],Ee={minX:-37,maxX:-16.5,minZ:-50,maxZ:-12},et={minX:-27.3,maxX:-23.7,minZ:-13,maxZ:-8},tt={x:-25.4,z:-47,r:2},nt=[{x:-25.5,z:-17},{x:-31.5,z:-25},{x:-19.5,z:-28},{x:-30.5,z:-35.5},{x:-20,z:-38.5}],rt=e=>({x:e.x+(e===nt[0]?-2.9:0),z:e.z-(e===nt[0]?.6:2.3),r:.9}),it=[tt,{x:-25.4,z:-50,r:1.6},...nt.map(rt),{x:-25.4,z:-23.5,r:1.3},{x:-25.6,z:-31.6,r:1.5},{x:-36.2,z:-30.6,r:1.2},{x:-17.6,z:-33.4,r:1.1},{x:-36.2,z:-41.6,r:1.4},{x:-17.3,z:-21.8,r:1.2},{x:-17.2,z:-45.6,r:1.3}],at=.55,ot=.36,st={...Ee,maxZ:Ee.maxZ+.5},ct=e=>w(st,e),lt={minX:Ee.minX+.5,maxX:Ee.maxX-.5,minZ:Ee.minZ+.5,maxZ:Ee.maxZ},ut=(e,t)=>ct(e)?E(e,t,it,.75,lt):t,dt=e=>!ct(e)||nt.some(t=>C(t,e)<2.5)||C(e,V)<2.5,ft=e=>e.storm<9?`calm`:e.storm<11.6?`gust`:`storm`,pt=e=>ct(e.player)?ft(e)===`storm`?ot:at:1,mt=e=>ut(e.player,T([...nt,V],e.player)),ht={minX:43,maxX:71,minZ:-14,maxZ:14},gt={minX:39,maxX:44,minZ:-1.8,maxZ:1.8},_t={x:46.5,z:0},vt=4.3,yt={x:67.6,z:1},bt={x:-4.4,z:10.4},xt=[{x:53,z:-3.6},{x:58.6,z:1.4},{x:65,z:-1.6},{x:52.4,z:6},{x:59.6,z:-7.4},{x:64.4,z:7.2}],St=(e,t,n,r)=>({x:e,z:t,amount:n,hp:r}),Ct=[St(50.6,-5.2,1,3),St(60.8,3,1,3),St(50.2,7.4,1,3),St(62,-9,1,3),St(55.8,-1.2,2,4),St(66.6,9,2,4),St(57.2,-9.6,2,4),St(54.8,8.2,2,4),St(48.6,-11,4,7),St(68.4,-8.6,4,7),St(58.6,11.6,4,7),St(47.8,11,4,7)],wt={mat:`pelt`,list:Ct,reach:2,back:75},Tt=[...xt.map(e=>({...e,r:.3})),...Ct.map(e=>({x:e.x,z:e.z,r:.55}))],Et=[{x:57.4,z:7.4},{x:55.4,z:12},{x:64,z:-11},{x:53.6,z:-11.4}],en={sight:7.5,reach:.95,faster:.9,tire:6,rest:5,walk:2.2},tn=()=>Et.map((e,t)=>({...e,angle:t,moving:!1,mode:`roam`,clock:0,rest:0})),nn={...ht,maxX:ht.maxX+1},rn=e=>w(nn,e),an=e=>C(e,_t)<vt,on=e=>[_t,...xt.filter((t,n)=>e.posts[n]>0)],sn=(e,t)=>!rn(t)||on(e).some(e=>C(e,t)<4.3),cn=e=>rn(e.player)&&!sn(e,e.player)&&e.wolves.some(e=>e.mode!==`roam`),ln=[``,`k`,`mi`,`bi`,`tri`],un=/\$?\d[\d,]*(k|mi|bi|tri|[a-z]{2})?(?![a-zà-ú])/g,dn=new Intl.NumberFormat(`pt-BR`,{maximumFractionDigits:2,useGrouping:!1});function fn(e,t){let n=t(Math.min(e,1e300));if(n<1e3)return String(n);let r=Math.floor(Math.log10(n));10**(r+1)<=n&&r++,10**r>n&&r--;let i=t(n/10**(r-2));i===1e3&&(i=100,r++);let a=Math.floor(r/3);return dn.format(i/10**(2-r%3))+function(e){let t=e-ln.length;return t<0?ln[e]:String.fromCharCode(97+Math.floor(t/26),97+t%26)}(a)}var pn=e=>fn(e,Math.floor),mn=e=>fn(e,Math.ceil),hn={log:3,fish:12,meat:18,chest:250},gn={minX:-13,maxX:13,minZ:-17,maxZ:12.4},_n={minX:-35,maxX:-16,minZ:-9,maxZ:9},vn={minX:-17,maxX:-12,minZ:-1.8,maxZ:1.8},yn=[{x:-19.5,z:-3.6,fish:8},{x:-21.5,z:4,fish:8},{x:-24.8,z:-1,fish:8},{x:-27,z:5.2,fish:8},{x:-30,z:1.6,fish:8}],bn={minX:16,maxX:40,minZ:-11,maxZ:11},xn={minX:12,maxX:17,minZ:-1.8,maxZ:1.8},Sn=[{x:21,z:6},{x:22,z:-6.5},{x:26,z:2},{x:27,z:9},{x:29,z:-8.5},{x:33,z:1},{x:36,z:8},{x:37,z:-2}],Cn=[{x:19,z:-4,r:.4},{x:20.5,z:9.4,r:.4},{x:23.5,z:4.2,r:.4},{x:25,z:-9.6,r:.4},{x:25.8,z:-3.4,r:.4},{x:30,z:6,r:.4},{x:31.5,z:-5,r:.4},{x:34.5,z:4.6,r:.4},{x:38.4,z:2.4,r:.4},{x:33.5,z:10,r:.4}],wn={x:37.5,z:5.2},Tn=[{x:24.5,z:7.6},{x:31.5,z:-1.6},{x:23,z:-8.6},{x:36,z:7},{x:28.6,z:3.8},{x:34.6,z:-9.4},{x:30.8,z:9},{x:28.4,z:-2.4}],En={x:10,z:4.6},er={x:0,z:7.6,r:1.6},tr={x:-27.5,z:-6},nr={x:-3.45,z:-2.1,r:1.1},rr={x:-3.45,z:.6},ir={x:-.8,z:.6},ar={2:{x:-6.1,z:-4.5},3:{x:-1.8,z:-4.8},4:{x:1.2,z:-8.9},11:{x:-2,z:-6.7},12:{x:-.3,z:-7.7},14:{x:7.6,z:-5.9},20:{x:1.4,z:-10.8},21:{x:4.4,z:-13},29:{x:6.5,z:-15.7},30:{x:2.9,z:-14.2},38:{x:3.7,z:-16.6}},or=[{x:-8,z:7.6,r:1.2},{x:11.4,z:7.4,r:1.2},{x:37.4,z:-7.6,r:1.2}],sr=1.25,cr=1.25,lr=.5,ur=[...r],dr=.6,fr=.4,pr={speed:3.6,swing:.6,bag:6,reach:1.5,drop:{x:-1.6,z:-2.6}},mr={speed:4.4,bag:6,reach:.9,drop:{x:-1.3,z:-1.5}},hr={speed:3.8,every:.7,bag:6,reach:1.6,start:{x:-19.5,z:1},drop:{x:-5,z:-.3}},gr={wait:5,reach:1.3,slow:.8},_r={speed:4.4,sight:4,reach:1.15,back:7},vr={roam:1.7,chase:4.8,turn:2.2,alert:.8,reach:1.05,lose:10,tire:8,rest:5},yr=[{x:33,z:-4},{x:27.5,z:-5.5},{x:27,z:5.5},{x:34,z:7}],br=new Map(ur.map((e,t)=>[e.name,t])),xr=(e,t)=>e.bought>br.get(t);function Sr(e){let t=t=>xr(e,t),{pack:n,boots:r}=e.levels;return{damage:t(`Machado afiado`)?2:1,capacity:t(`Mochila gigante`)?30+s(n):t(`Trenó de costas`)?20:t(`Mochila maior`)?12:6,speed:(t(`Botas de pele`)?7.4+c(r):t(`Botas de neve`)?6.4:4.8)*(e.chest.phase===`carried`?gr.slow:1)*pt(e),fishEvery:t(`Vara boa`)?.3:.6,ninaDamage:t(`Machado da Nina`)?2:1,bearSight:t(`Tocha`)?5:6.5,bearAlert:t(`Tocha`)?2:vr.alert,teoBag:(t(`Arco do Téo`)?mr.bag*2:mr.bag)+v(e.crew.teo),ninaBag:pr.bag+v(e.crew.nina),daviBag:hr.bag+v(e.crew.davi),pace:t(`Cabana`)?1.35:1}}var Cr=e=>{let t=ur.findIndex(t=>t.opens===e);return e=>e.bought>t},wr=Cr(`lake`),Tr=Cr(`woods`),Er=Cr(`mine`),ei=Cr(`ship`),ti=Cr(`valley`),ni=Cr(`peak`),ri=e=>Math.max(0,e.bought-(ur.length-4)),ii={lake:wr,woods:Tr,mine:Er,ship:ei,valley:ti,peak:ni},ai=e=>ri(e)===4,oi=1.4,si=(e,t)=>Sr(e).pace*_(e.crew[t])*(e.tamer.phase===`working`?oi:1);function ci(e,t){let{ninaBag:n,teoBag:r,daviBag:i}=Sr(e),a={nina:n,teo:r,davi:i,captain:y(e.crew.captain)}[t];return function(e,t,n){let r=(_(t+1)/_(t)-1)*100,i=`${b(r)}% mais ${e===`nina`||e===`captain`?`rápida`:`rápido`}`;if(e!==`captain`){let a=`${n} → ${n+v(t+1)-v(t)}`,o=r<1?`leva ${a}`:`${i}, leva ${a}`;return e===`nina`?`${o}
tora dela 10% a mais`:o}let a=t+1;for(;y(a)===n;)a++;return`${i}, leva ${a===t+1?`${n} → ${y(a)}`:`${y(a)} no nível ${a}`}`}(t,e.crew[t],a)}var li=e=>xr(e,`Cabana`),ui=e=>e.earned,di={log:`axe`,fish:`rod`,meat:`hunt`},fi=(e,t)=>o(hn[t],e.levels[di[t]]),pi=(e,t,n)=>n===`nina`?Math.round(fi(e,t)*(1+.1*(e.crew.nina-1))):fi(e,t),mi=e=>o(hn.chest,e.levels.hunt),hi=e=>xr(e,`Terceira fogueira`),gi=(e,t)=>e.tiers[t]*10,_i=(e,t)=>l.includes(t)&&{iron:Er,gear:ei,pelt:ti}[t](e);function vi(e,t){for(let n of l){let r=(t.needs?.[n]??0)-e.mats[n];if(r>0)return{mat:n,amount:r}}return null}var yi=[`log`,`fish`,`meat`];function bi(e,t){for(let n of yi){let r=(t.goods?.[n]??0)-e.stock[n];if(r>0)return{good:n,amount:r}}return null}var xi=(e,t)=>!!t&&(t.parts>e.parts||vi(e,t)!==null||bi(e,t)!==null),Si=(e,t)=>`attr`in t?function(e,t){let n=Math.floor((t-1)/d.length);return{mat:d[(t-1)%d.length],amount:12*(n+1),money:g(a(e,t*10)*1.5)}}(t.attr,e.tiers[t.attr]):function(e){let t=Math.floor((e-1)/5),n=Math.floor(t/d.length);return{mat:d[t%d.length],amount:(4+(e-1)%5)*(n+1),money:g(2e3*1.3**(e-1))}}(e.crew[t.who]),Ci=(e,t)=>e.smith.phase===`working`&&(`attr`in t?e.levels[t.attr]>=gi(e,t.attr):e[t.who].phase===`working`),wi=e=>e.smith.phase===`working`&&C(e.player,ne)<1.5,Ti=(e,t)=>{let{name:n,x:r,z:i}=he[t];return{name:`${n} nível ${e.levels[t]+1}`,x:r,z:i,cost:a(t,e.levels[t]),paid:e.levelPaid[t],parts:0,attr:t}};function Ei(e){let t=ur[e.bought],n=t?{name:t.name,x:t.x,z:t.z,cost:t.cost,paid:e.paid,parts:t.parts??0,needs:t.needs,goods:t.goods}:null;if(!hi(e))return n;let r=n?n.cost-n.paid:1/0;if(n&&e.money+e.pile>=r)return n;let i=function(e){return hi(e)?L.filter(t=>e.levels[t]<gi(e,t)).map(t=>Ti(e,t)).sort((e,t)=>e.cost-e.paid-(t.cost-t.paid))[0]??null:null}(e),a=function(e){return e.smith.phase===`working`?[...L.map(e=>({attr:e})),...m.map(e=>({who:e}))].filter(t=>Ci(e,t)&&_i(e,Si(e,t).mat)).map(t=>{let{mat:n,amount:r,money:i}=Si(e,t),a=`attr`in t?`${he[t.attr].name} acima do nível ${gi(e,t.attr)}`:`${h[t.who]} nível ${e.crew[t.who]+1}`;return{...ne,name:a,cost:i,paid:0,parts:0,needs:{[n]:r},forge:t}}).sort((e,t)=>e.cost-t.cost)[0]??null:null}(e);return[i,a].filter(t=>!!t&&t.cost-t.paid<=r*(ni(e)?.4:ei(e)?.2:.12)).sort((e,t)=>e.cost-t.cost)[0]??n??i??a}var ea=e=>e.chest.phase===`carried`?0:Sr(e).capacity-e.bag.length,ta=e=>(ur[e.bought]?.parts??0)>e.parts,na=e=>ta(e)||vi(e,ur[e.bought]??{})!==null||bi(e,ur[e.bought]??{})!==null;function ra(){let e=function(e){return()=>(e=e*1664525+0x3c6ef35f>>>0)/2**32}(7),t=[];for(let n=0;n<5;n++)for(let r=0;r<8;r++)t.push({id:t.length,x:-11.2+r*3.2+(n%2?.8:-.4)+(e()-.5)*.9,z:-3-n*3+(e()-.5)*.9,size:.85+e()*.4,hp:4,regrow:0});for(let[e,n]of Object.entries(ar))Object.assign(t[+e],n);return{time:0,idle:0,quiet:0,player:{x:0,z:.5,angle:Math.PI,moving:!1},trees:t,drops:[],nextDrop:0,holes:yn.map(e=>({...e,refill:0})),nina:{...tr,phase:`lost`,angle:.8,moving:!1,logs:0,selling:!1,swing:0,tree:-1},teo:{...wn,phase:`lost`,angle:-.8,moving:!1,meat:0,selling:!1},davi:{...hr.start,phase:`lost`,angle:0,moving:!1,fish:0,cast:0,selling:!1},chest:{x:0,z:0,phase:`none`,wait:3,count:0,dropped:!1},parts:0,chests:0,extraChests:0,hares:Sn.map(e=>({...e,angle:0,moving:!1,back:0})),bear:{...yr[0],angle:0,moving:!1,mode:`roam`,clock:0,rest:0,stop:1},sacks:[],bag:[],pile:0,money:0,soldLogs:0,soldFish:0,soldMeat:0,soldByNina:0,soldByTeo:0,soldByDavi:0,tiers:S(),crew:x(),mats:{iron:0,gear:0,pelt:0},skins:[],skin:``,flame:24,ores:D(F),smith:{...re,phase:`lost`,angle:0,moving:!1},faints:0,mineAt:null,mineEnteredAt:null,smithAt:null,ice:{x:0,z:0,heat:0,hole:null},crates:D(ge),captain:{...pe,phase:`lost`,angle:.6,moving:!1,load:null,wait:0},sinks:0,shipAt:null,shipEnteredAt:null,captainAt:null,wolves:tn(),posts:xt.map(()=>0),racks:D(Ct),tamer:{...yt,phase:`lost`,angle:-1.6,moving:!1},bites:0,valleyAt:null,valleyEnteredAt:null,tamerAt:null,storm:0,cold:0,freezes:0,stock:{log:0,fish:0,meat:0},peakAt:null,peakEnteredAt:null,reserve:{at:0,left:480,played:null},mail:{opened:0,letters:[],spot:-1,last:-1,takenAt:null,searched:0},earned:0,moneyBy:{nina:0,teo:0,davi:0},levels:{axe:1,rod:1,hunt:1,pack:1,boots:1},levelPaid:{axe:0,rod:0,hunt:0,pack:0,boots:0},caught:0,spent:0,bought:0,paid:0,swing:0,clocks:{pick:0,sell:0,pay:0,fish:0,ninaSell:0,teoSell:0,daviSell:0,store:0,kindle:0,stand:0},firstSaleAt:null,openedAt:null,foundAt:null,hiredAt:null,wonAt:null,wonLevels:null,lakeEnteredAt:null,woodsAt:null,woodsEnteredAt:null,teoAt:null,daviAt:null,minute:{left:0,lake:0,forest:0,base:0,idle:0},after:{woods:0,lake:0,base:0},aim:0,bowAt:null,hunting:{before:{hares:0,seconds:0},after:{hares:0,seconds:0}}}}var{roomOf:ia,route:aa}=function(e){let t=Object.keys(e).reverse(),n=[0,3].flatMap(n=>t.flatMap(t=>{let{rect:r,door:i}=e[t];if(!i)return[];let a={name:t,minX:r.minX-n,maxX:r.maxX+n,minZ:r.minZ-n,maxZ:r.maxZ+n};return i.axis===`x`?i.side>0?a.minX=Math.max(a.minX,i.edge):a.maxX=Math.min(a.maxX,i.edge):i.side>0?a.minZ=Math.max(a.minZ,i.edge):a.maxZ=Math.min(a.maxZ,i.edge),[a]}));function r(e){for(let t of n)if(w(t,e))return t.name;return`base`}function i(t){let n=e[t].door;return n?[t,...i(n.parent)]:[t]}let a=new Map(t.map(e=>[e,i(e)])),o=(e,t)=>e.axis===`x`?{x:t,z:e.at}:{x:e.at,z:t},s=(e,t)=>Math.abs(t[e.axis===`x`?`z`:`x`]-e.at)<1.4;return{roomOf:r,route:function(n,i){let c=r(n),l=a.get(r(i)),u=l.indexOf(c),d=u>0?l[u-1]:null;for(let r of t){let t=e[r].door;if(!t||t.parent!==c||r===d)continue;let i=e[c].rect;if((t.axis===`x`?t.side>0?n.x>i.maxX:n.x<i.minX:t.side>0?n.z>i.maxZ:n.z<i.minZ)&&s(t,n))return o(t,t.near)}if(u===0)return i;if(d){let t=e[d].door;return o(t,s(t,n)?t.edge+t.side:t.near)}let f=e[c].door;return o(f,s(f,n)?f.near:f.edge+f.side*.5)}}}({base:{rect:gn,door:null},lake:{rect:_n,door:{parent:`base`,axis:`x`,side:-1,at:0,near:gn.minX+1,edge:_n.maxX}},woods:{rect:bn,door:{parent:`base`,axis:`x`,side:1,at:0,near:gn.maxX-1,edge:bn.minX}},mine:{rect:N,door:{parent:`base`,axis:`z`,side:-1,at:9.5,near:-1.9,edge:N.maxZ}},ship:{rect:ue,door:{parent:`lake`,axis:`x`,side:-1,at:0,near:_n.minX+1,edge:ue.maxX}},valley:{rect:ht,door:{parent:`woods`,axis:`x`,side:1,at:0,near:bn.maxX-1,edge:ht.minX}},peak:{rect:Ee,door:{parent:`lake`,axis:`z`,side:-1,at:-25.5,near:_n.minZ+1,edge:Ee.maxZ}}}),oa=(e,t)=>ut(e,aa(e,t)),sa=ia,ca=e=>ia(e)===`lake`,la=e=>ia(e)===`woods`,ua=e=>T(e.trees,e.player,e=>e.hp>0);function da(e,t,n,r){let i=Math.atan2(n.x-t.x,n.z-t.z)-e,a=Math.atan2(Math.sin(i),Math.cos(i));return e+Math.max(-vr.turn*r,Math.min(vr.turn*r,a))}var fa={iron:{inside:oe,best:function(e){let t=Sr(e).speed,n=se(e.player)?24:e.flame,r=F.map((e,t)=>({...e,i:t})).filter(r=>(r=>e.ores[r].hp>0&&C(e.player,F[r])/t+2.1+ce(e,F[r])*1.3+4.5<n)(r.i)),i=n=>n.amount/(C(e.player,n)/t+2+ce(e,n)*.4);return r.sort((e,t)=>i(t)-i(e))[0]??null},home:P,has:`A mina tem`,keep:`Perto dos lampiões o ferro fica guardado`,wait:`Os veios já voltam`},gear:{inside:Ce,best:function(e){let{speed:t}=Sr(e),n=n=>n.amount/(C(e.player,n)/t+n.hp*.42+1);return ge.filter((t,n)=>e.crates[n].hp>0).sort((e,t)=>n(t)-n(e))[0]??null},home:fe,has:`O navio tem`,keep:`Na margem firme as engrenagens ficam guardadas`,wait:`Outras caixas já aparecem`},pelt:{inside:rn,best:function(e){let{speed:t}=Sr(e),n=n=>n.amount/(C(e.player,n)/t+n.hp*.42+1.5),r=Ct.filter((t,n)=>e.racks[n].hp>0).sort((e,t)=>n(t)-n(e))[0];if(!r)return null;let i=T(xt,r);return e.posts[xt.indexOf(i)]>0||C(r,_t)<C(r,i)?r:i},home:_t,has:`O vale tem`,keep:`No acampamento as peles ficam guardadas`,wait:`Outras peles já secam`}},pa=(e,t,n)=>{let r=T(e.drops,e.player,e=>e.item===t);return r&&(!n||C(r,e.player)<C(n,e.player)+4)?r:n},ma={log:{text:`toras`,one:`tora`,kind:`chop`,find:e=>pa(e,`log`,ua(e))},fish:{text:`peixes`,one:`peixe`,kind:`fish`,find:e=>T(e.holes,e.player,e=>e.fish>0)},meat:{text:`pedaços de carne`,one:`pedaço de carne`,kind:`hunt`,find:e=>pa(e,`meat`,T(e.hares,e.player,e=>e.back<=0))}},ha=(e,t)=>`${mn(t)} ${t===1?ma[e].one:ma[e].text}`;function ga(e){let t=Ei(e),n=t?t.cost-t.paid:1/0,r=e.bag.reduce((t,n)=>t+(O(n)?0:fi(e,n)),0),i=e.bag.length>0&&C(e.player,rr)<2.75;if(e.bear.mode!==`roam`&&la(e.player))return{kind:`run`,text:`Urso! Corra!`,target:function(e){let t={x:gn.maxX-1,z:0},n=Sr(e).speed,r=vr.reach+2.3,i=(i,a,o=-1/0)=>{let s={x:e.player.x,z:e.player.z},c={x:e.bear.x,z:e.bear.z},l=C(c,s),u=e.bear.angle,d=e.bear.mode===`alert`?Sr(e).bearAlert-e.bear.clock:0,f=0;for(;f<4&&la(s);f+=.05){let e=f<a?{x:s.x+Math.sin(i),z:s.z+Math.cos(i)}:oa(s,t),p=C(s,e)||1;s.x+=(e.x-s.x)/p*n*.05,s.z+=(e.z-s.z)/p*n*.05;for(let e of Cn)Math.abs(e.x-s.x)<1&&eo(s,e,e.r+fr);if((s.x>bn.minX||Math.abs(s.z)>xn.maxZ)&&ao(bn,s,0),(d-=.05)<0?(u=da(u,c,s,.05),c.x+=Math.sin(u)*vr.chase*.05,c.z+=Math.cos(u)*vr.chase*.05):u=Math.atan2(s.x-c.x,s.z-c.z),(l=Math.min(l,C(c,s)))<vr.reach||Math.min(l,r)*20-f<=o)break}return{gap:l,cost:f+C(s,t)/n}};if(i(0,0).gap>vr.reach+.6)return oa(e.player,t);let a={score:-1/0,to:t};for(let t=0;t<16;t++){let n=t/16*Math.PI*2;for(let t of[.4,.9,1.6,4]){let{gap:o,cost:s}=i(n,t,a.score),c=Math.min(o,r)*20-s;c>a.score&&(a={score:c,to:{x:e.player.x+Math.sin(n)*4,z:e.player.z+Math.cos(n)*4}})}}return a.to}(e)};let a=oe(e.player);if(le(e))return{kind:`run`,text:`A tocha está acabando. Volte para a luz!`,target:P};if(ct(e.player)&&ft(e)!==`calm`)return dt(e.player)?{kind:`wait`,text:`A nevasca já passa. Aqui é quentinho`,target:mt(e)}:{kind:`run`,text:`Nevasca! Corra para o abrigo!`,target:mt(e)};if(cn(e))return{kind:`run`,text:`Lobos! Corra para a luz!`,target:function(e){let t=e.player,n=n=>{let r=C(n,t),i=e.wolves.filter(e=>e.mode!==`roam`).reduce((e,i)=>{let a=((i.x-t.x)*(n.x-t.x)+(i.z-t.z)*(n.z-t.z))/r,o=Math.sqrt(Math.max(0,C(i,t)**2-a**2));return e+(a>0&&a<r+2&&o<2.6?14:0)},0);return r-(n===_t||e.posts[xt.indexOf(n)]>0?vt:2.3)+i};return[_t,...xt].sort((e,t)=>n(e)-n(t))[0]}(e)};if(e.tamer.phase===`following`)return{kind:`escort`,text:`A Domadora quer ver a base`,target:rr};if(we(e))return{kind:`run`,text:`O gelo está rachando. Não fique parado!`,target:function(e){let t=T(ge,e.player,t=>e.crates[ge.indexOf(t)].hp>0);if(!t)return fe;if(C(t,e.player)>_e.reach+.8)return t;let n=Math.atan2(e.player.x-t.x,e.player.z-t.z)+1.7;return{x:t.x+Math.sin(n)*1.7,z:t.z+Math.cos(n)*1.7}}(e)};if(e.captain.phase===`following`)return{kind:`escort`,text:`A Capitã quer ver a base`,target:rr};if(e.smith.phase===`following`)return{kind:`escort`,text:`O Ferreiro quer voltar para a bigorna, na entrada`,target:ne};if(e.chest.phase===`carried`)return{kind:`escort`,text:`O baú pesa, mas a barraca paga $${pn(mi(e))}`,target:rr};if(e.teo.phase===`following`)return{kind:`escort`,text:`O Téo quer trabalho. A barraca precisa de gente`,target:rr};if(e.nina.phase===`following`)return{kind:`escort`,text:`A Nina está com frio. A barraca é quentinha`,target:rr};let o=Tr(e)&&e.teo.phase===`lost`&&(e.woodsEnteredAt===null||la(e.player));if(wr(e)&&e.nina.phase===`lost`&&!o)return ca(e.player)?{kind:`explore`,text:`Tem alguém no gelo!`,target:e.nina}:{kind:`explore`,text:`A estrada abriu. Tem alguém perdido no lago!`,target:{x:_n.maxX-1,z:0}};let s=e.bag.length>=Sr(e).capacity,c=s?null:T(e.sacks,e.player,()=>!0);if(c)return{kind:`regain`,text:`Sua carga ficou no chão`,target:c};if(e.chest.dropped&&!s)return{kind:`regain`,text:`O baú ficou no chão`,target:e.chest};if(Tr(e)&&e.teo.phase===`lost`)return la(e.player)?{kind:`explore`,text:`Tem alguém escondido ali!`,target:e.teo}:{kind:`explore`,text:`Outra estrada abriu. O que tem lá?`,target:{x:bn.minX+1,z:0}};if(Er(e)&&e.smith.phase===`lost`)return a?{kind:`explore`,text:`Alguém martela lá no fundo!`,target:e.smith}:{kind:`explore`,text:`A mina abriu. Quem está lá dentro?`,target:P};if(ei(e)&&e.captain.phase===`lost`)return Ce(e.player)?{kind:`explore`,text:`Tem alguém junto do navio!`,target:e.captain}:{kind:`explore`,text:`A trilha do navio abriu. Quem ficou lá?`,target:fe};if(ti(e)&&e.tamer.phase===`lost`)return rn(e.player)?{kind:`explore`,text:`Os lobos têm medo do fogo. Acenda as tochas`,target:function(e){let t=xt.findIndex((t,n)=>n<3&&e.posts[n]<8&&t.x>e.player.x-3);return t<0?e.tamer:xt[t]}(e)}:{kind:`explore`,text:`O vale dos lobos abriu. Tem alguém lá?`,target:_t};if(ni(e)&&e.peakEnteredAt===null)return{kind:`explore`,text:`A subida do farol abriu. O que sobrou dele?`,target:nt[0]};if(e.minute.left>0){if(s||i&&C(e.player,rr)<1.25)return{kind:`sell`,text:s?`A mochila está cheia`:`A barraca compra tudo isso`,target:rr};let r=`Explorar, pescar ou cortar?`;return t&&e.money>=n?r=`Já dá para comprar: ${t.name}.`:t&&e.money+e.pile>=n&&(r=`Tem dinheiro na barraca.`),{kind:`free`,text:`A Nina cuida da lenha. ${r}`,target:null}}let l=t&&vi(e,t),u=xi(e,t);if(t&&e.money>=n&&!u)return{kind:`buy`,text:`O dinheiro já dá para: ${t.name}`,target:t};if(l&&e.money+e.pile>=n*.6){let n=`${t.name} pede mais ${f(l.mat,`${l.amount}`)}`,r=fa[l.mat],i=r.inside(e.player);if(!i&&ea(e)<8)return{kind:`sell`,text:`A mochila está cheia`,target:rr};let a=e.bag.filter(e=>e===l.mat).length,o=ea(e)>0&&a<l.amount?r.best(e):null;return o?{kind:`ore`,text:`${n}. ${r.has}`,target:o}:a>0?{kind:`ore`,text:r.keep,target:r.home}:{kind:`ore`,text:`${n}. ${r.wait}`,target:i?r.home:null}}let d=t&&!l?bi(e,t):null;if(d&&e.money+e.pile>=n*.6){let n=e.bag.filter(e=>e===d.good).length;if(n>=d.amount||n>0&&(ea(e)<=0||i))return{kind:`sell`,text:`A barraca guarda isso para o farol`,target:rr};if(ea(e)<=0||i&&e.bag.some(e=>!O(e)))return{kind:`sell`,text:ea(e)<=0?`A mochila está cheia`:`A barraca compra tudo isso`,target:rr};let{kind:r,find:a}=ma[d.good],o=a(e);return{kind:r,text:`${t.name} pede mais ${ha(d.good,d.amount)}. ${o?`A barraca guarda o que você levar`:`Daqui a pouco tem mais`}`,target:o}}let p=u&&t.parts>e.parts?t.parts-e.parts:0,m=p?`${p>1?`Faltam ${p} peças`:`Falta 1 peça`} para ${t.name}.`:``,h=p>0&&!s&&!i&&e.chest.phase===`ground`?{kind:`chest`,text:`${m} Os baús da floresta têm`,target:e.chest}:null;if(h&&la(e.player))return h;let g=Math.max(1,n-e.money),_=ca(e.player)||la(e.player)?g:Math.min(Math.max(40,t?t.cost*.2:200),g);if(e.pile>0&&e.money<n&&!i&&(e.pile>=_||e.bag.length===0&&C(e.player,ir)<6&&e.pile>=Math.min(g,(t?.cost??1e3)*.05)))return{kind:`cash`,text:`Tem dinheiro na barraca`,target:ir};if(i||s||r>0&&!u&&r+e.money+e.pile>=n)return{kind:`sell`,text:s?`A mochila está cheia`:`A barraca compra tudo isso`,target:rr};if(h)return h;if(p>0&&e.money>=n&&e.teo.phase===`working`)return{kind:`wait`,text:`${m} Outro baú aparece logo.`,target:la(e.player)?null:{x:bn.minX+1,z:0}};let v=T(e.drops,e.player,t=>C(t,e.player)<(t.item===`meat`?8:4));if(v)return{kind:`pick`,text:v.item===`meat`?`Ficou carne no chão`:`Ficaram toras no chão`,target:v};let y=e.davi.phase===`working`;if(y&&e.chest.phase===`ground`)return{kind:`free`,text:`${t&&e.money+e.pile<n?`Faltam $${mn(n-e.money-e.pile)} para ${t.name}. `:``}Tem um baú de $${pn(mi(e))} na floresta.`,target:null};if(Tr(e)&&(y||!ca(e.player))){let t=e=>e.back<=0,n=T(e.hares,e.player,n=>t(n)&&C(n,e.bear)>Sr(e).bearSight+1.5)??T(e.hares,e.player,t);return n&&xr(e,`Seu arco`)?{kind:`hunt`,text:`Parado, seu arco acerta as lebres`,target:la(e.player)&&C(n,e.player)<5.6?{x:e.player.x,z:e.player.z}:n}:n?{kind:`hunt`,text:`As lebres fogem, mas você é mais rápido`,target:n}:{kind:`hunt`,text:`As lebres já voltam`,target:{x:26,z:-1}}}let b=wr(e)?T(e.holes,e.player,e=>e.fish>0):null;if(b)return{kind:`fish`,text:`Tem peixe nos buracos do gelo`,target:b};let x=ua(e);return x?{kind:`chop`,text:`As árvores dão lenha`,target:x}:{kind:`wait`,text:`As árvores já crescem de novo`,target:rr}}function _a(e,t,n=()=>!1){let r=[],{x:i,z:a}=e.player;Object.assign(e.player,va);for(let i=0;i<t&&!n();i+=.05)e.nina.phase===`working`&&ro(e,.05,r),e.teo.phase===`working`&&(oo(e,.05,r),so(e,.05,r)),e.davi.phase===`working`&&(no(e,.05),co(e,.05,r)),go(e,.05,r),r.length=0;Object.assign(e.player,{x:i,z:a})}var va={x:10,z:4.6};function ya(e,t,n,r){let i=r.length;e.time+=n,function(e,t,n){let r=e.player,{x:i,z:a}=t;Number.isFinite(i)&&Number.isFinite(a)||(i=a=0);let o=Math.hypot(i,a);if(r.moving=o>.05,r.moving){let t=Sr(e).speed*n/Math.max(1,o);r.x+=i*t,r.z+=a*t,r.angle=Math.atan2(i,a)}for(let t of e.trees)t.hp>0&&eo(r,t,1);for(let t of Ca(e))eo(r,t,t.r+fr);Ea(e,r)}(e,t,n),function(e,t,n){if(e.swing=Math.max(0,e.swing-t),e.swing>0||ea(e)<=0)return;let r=ua(e);if(!(!r||C(r,e.player)>1.75)&&(e.swing=.42,r.hp=Math.max(0,r.hp-Sr(e).damage),e.player.moving||(e.player.angle=Math.atan2(r.x-e.player.x,r.z-e.player.z)),n.push({type:`chop`,tree:r.id}),!(r.hp>0))){r.regrow=16,n.push({type:`fall`,tree:r.id});for(let t=0;t<3;t++){let n=t/3*Math.PI*2+r.id;e.drops.push({id:e.nextDrop++,item:`log`,x:r.x+Math.cos(n)*.6,z:r.z+Math.sin(n)*.6})}}}(e,n,r),function(e,t,n){no(e,t);let r=T(e.holes,e.player,e=>e.fish>0);to(e,`fish`,!!r&&C(r,e.player)<1.8&&ea(e)>0,Sr(e).fishEvery,t)&&r&&(r.fish--,e.bag.push(`fish`),n.push({type:`fish`,hole:e.holes.indexOf(r)}))}(e,n,r),ro(e,n,r),function(e,t,n){let r=function(e){if(!xr(e,`Seu arco`)||e.player.moving||!la(e.player))return null;let t=e.drops.filter(t=>t.item===`meat`&&C(t,e.player)<8).length;return ea(e)<=t?null:T(e.hares,e.player,t=>t.back<=0&&C(t,e.player)<6)}(e);if(e.aim=r?e.aim+t:0,r&&(e.player.angle=Math.atan2(r.x-e.player.x,r.z-e.player.z),!(e.aim<.5))){e.aim=0,r.back=_r.back,e.hunting.after.hares++,n.push({type:`shoot`,hare:e.hares.indexOf(r)});for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.drops.push({id:e.nextDrop++,item:`meat`,x:r.x+Math.cos(n)*.5,z:r.z+Math.sin(n)*.5})}}}(e,n,r),oo(e,n,r),so(e,n,r),co(e,n,r),function(e,t,n){let r=e.chest;if(r.phase===`none`){if(e.teo.phase!==`working`||(r.wait-=t)>0)return;Object.assign(r,{...Tn[r.count*3%Tn.length],phase:`ground`,wait:0}),r.count++,n.push({type:`chest`})}else if(r.phase===`ground`){if(C(r,e.player)>gr.reach)return;r.phase=`carried`,r.dropped=!1,n.push({type:`lift`})}else C(e.player,rr)<1.25&&(ta(e)||e.extraChests++,Object.assign(r,{phase:`none`,wait:gr.wait}),e.chests++,e.parts++,e.pile+=mi(e),e.earned+=mi(e),e.firstSaleAt??=e.time,n.push({type:`deliver`}))}(e,n,r),function(e,t,n){if(!Tr(e))return;let r=e.bear;r.moving=!1,r.clock+=t,r.rest=Math.max(0,r.rest-t);let i=C(r,e.player),a=(e,t=0)=>{r.mode=e,r.clock=0,r.rest=t};if(r.mode===`roam`){if(r.rest===0&&la(e.player)&&i<Sr(e).bearSight){a(`alert`),n.push({type:`roar`});return}C(r,yr[r.stop])<.6&&(r.stop=(r.stop+1)%yr.length),io(e,r,yr[r.stop],vr.roam*t)}else if(!la(e.player)||i>vr.lose||r.mode===`chase`&&r.clock>vr.tire)a(`roam`,vr.rest);else if(r.mode===`alert`)r.angle=Math.atan2(e.player.x-r.x,e.player.z-r.z),r.clock>Sr(e).bearAlert&&a(`chase`);else if(i<vr.reach){let t=lo(e);e.caught++,Object.assign(e.player,En),a(`roam`,vr.rest),n.push({type:`caught`,wreck:t})}else{let n=da(r.angle,r,e.player,t);io(e,r,{x:r.x+Math.sin(n),z:r.z+Math.cos(n)},vr.chase*t),r.angle=n}ao(bn,r,.8)}(e,n,r),Er(e)&&function(e,t,n){k(e,ae,e.ores,t),se(e.player)?e.flame=Math.min(24,e.flame+t*16):(e.mineEnteredAt??=e.time,e.flame=Math.max(0,e.flame-t),e.flame===0?(e.faints++,j(e,P,`dark`,n)):A(e,ae,e.ores,n))}(e,n,r),ei(e)&&function(e,t,n){let{ice:r}=e;k(e,_e,e.crates,t),r.hole&&(r.hole.left-=t)<=0&&(r.hole=null),Ce(e.player)?(e.shipEnteredAt??=e.time,z(e.player)?r.heat=0:(C(r,e.player)>1.3?Object.assign(r,{x:e.player.x,z:e.player.z,heat:0}):r.heat+=t,r.heat>=2.8?(r.hole={x:e.player.x,z:e.player.z,left:12},r.heat=0,e.sinks++,j(e,fe,`ice`,n)):A(e,_e,e.crates,n))):r.heat=0}(e,n,r),se(e.player)&&z(e.player)&&(!rn(e.player)||an(e.player))&&function(e,t,n){let r=e.bag.reduce((e,t,n)=>O(t)?n:e,-1);if(e.clocks.store=r>=0?e.clocks.store+t:0,e.clocks.store<.06)return;e.clocks.store=0;let[i]=e.bag.splice(r,1);e.mats[i]++,n.push({type:`store`,mat:i})}(e,n,r),function(e,t,n){let r=e.smith;M(e,`smith`,r,ne,4,Er(e),t,n)?C(r,ie)>.2?io(e,r,ie,3*t):r.angle=Math.atan2(te.x-r.x,te.z-r.z):r.phase===`working`&&(e.smithAt??=e.time)}(e,n,r),function(e,t,n){let r=e.captain;if(!M(e,`captain`,r,rr,3.2,ei(e),t,n)){r.phase===`working`&&(e.captainAt??=e.time);return}let i=r.load?R:fe;C(r,i)>.4?io(e,r,oa(r,i),xe.speed*si(e,`captain`)*t):r.load?(e.mats[r.load]+=y(e.crew.captain),n.push({type:`haul`,mat:r.load,count:y(e.crew.captain)}),r.load=null):(r.wait+=t,r.wait<xe.load||(r.wait=0,r.load=B(e)))}(e,n,r),ti(e)&&function(e,t,n){k(e,wt,e.racks,t),e.posts=e.posts.map(e=>Math.max(0,e-t));let r=rn(e.player);if(r){e.valleyEnteredAt??=e.time;let r=xt.findIndex(t=>C(t,e.player)<2.3);e.clocks.kindle=r>=0?e.clocks.kindle+t:0,r>=0&&e.clocks.kindle>.15&&(e.posts[r]===0&&n.push({type:`light`,post:r}),e.posts[r]=75),A(e,wt,e.racks,n)}(function(e,t,n,r){let i=n&&!sn(e,e.player),a=on(e);for(let[n,o]of e.wolves.entries()){o.moving=!1,o.clock+=t,o.rest=Math.max(0,o.rest-t);let s=(e,t=0)=>Object.assign(o,{mode:e,clock:0,rest:t});if(o.mode===`roam`){if(i&&o.rest===0&&C(o,e.player)<en.sight){s(`howl`),r.push({type:`howl`,wolf:n});let t=e.wolves[n^1];t.mode===`roam`&&t.rest===0&&Object.assign(t,{mode:`howl`,clock:0})}else C(o,Et[n])>.4&&io(e,o,Et[n],en.walk*t)}else if(!i||o.mode===`chase`&&o.clock>en.tire)s(`roam`,en.rest);else if(o.mode===`howl`)o.angle=Math.atan2(e.player.x-o.x,e.player.z-o.z),o.clock>1.3&&s(`chase`);else if(C(o,e.player)<en.reach){e.bites++;for(let t of e.wolves)Object.assign(t,{mode:`roam`,clock:0,rest:en.rest});j(e,_t,`wolf`,r);return}else io(e,o,e.player,Sr(e).speed*en.faster*t);for(let e of a){let t=C(o,e);t<4.3&&t>0&&Object.assign(o,{x:e.x+(o.x-e.x)/t*vt,z:e.z+(o.z-e.z)/t*vt})}o.x=Math.min(ht.maxX-.8,Math.max(ht.minX+.8,o.x)),o.z=Math.min(ht.maxZ-.8,Math.max(ht.minZ+.8,o.z))}})(e,t,r,n)}(e,n,r),function(e,t,n){let r=e.tamer;M(e,`tamer`,r,rr,3.2,ti(e),t,n)?C(r,bt)>.3&&io(e,r,bt,3*t):r.phase===`working`&&(e.tamerAt??=e.time)}(e,n,r),ni(e)&&function(e,t,n){if(!ct(e.player)){e.storm=0,e.cold=0;return}e.peakEnteredAt??=e.time;let r=ft(e);e.storm=(e.storm+t)%18.1;let i=ft(e);i===`gust`&&r===`calm`&&n.push({type:`gust`}),e.cold=i===`storm`&&!dt(e.player)?e.cold+t/4:Math.max(0,e.cold-t/1.2),e.cold<1||(e.cold=0,e.freezes++,j(e,nt[0],`cold`,n))}(e,n,r),e.wonAt===null&&ai(e)&&(e.wonAt=e.time,e.wonLevels=[...Object.values(e.levels),...Object.values(e.crew)].reduce((e,t)=>e+t-1,0),r.push({type:`win`})),function(e,t){let n=T(e.sacks,e.player,t=>C(t,e.player)<1.9),r=ea(e);if(!n||r<=0)return;let i=n.items.splice(0,r);e.bag.push(...i),n.items.length===0&&(e.sacks=e.sacks.filter(e=>e!==n)),t.push({type:`regain`,count:i.length})}(e,r),function(e,t,n){let r=ea(e)>0?e.drops.findIndex(t=>C(t,e.player)<1.9):-1;if(!to(e,`pick`,r>=0,.09,t))return;let[i]=e.drops.splice(r,1);e.bag.push(i.item),n.push({type:`pick`,drop:i})}(e,n,r),function(e,t,n){if(to(e,`sell`,e.bag.some(e=>!O(e))&&C(e.player,rr)<1.25,Math.min(.1,3/Sr(e).capacity),t)){let t=e.bag.reduce((e,t,n)=>O(t)?e:n,-1),r=e.bag.splice(t,1)[0];(ur[e.bought]?.goods?.[r]??0)>e.stock[r]?(e.stock[r]++,n.push({type:`stock`,item:r})):(uo(e,r),e.firstSaleAt??=e.time,n.push({type:`sell`,item:r}))}e.pile>0&&C(e.player,ir)<1.25&&(n.push({type:`cash`,amount:e.pile}),e.money+=e.pile,e.pile=0)}(e,n,r),function(e,t,n){let r=fo(e);if(r)return function(e,t,n,r){if(!mo(e,e.levels[t]<gi(e,t)&&e.money>0,n))return;let i=a(t,e.levels[t]),o=Math.min(e.money,i-e.levelPaid[t],Math.ceil(i/20));e.money-=o,e.spent+=o,e.levelPaid[t]+=o,r.push({type:`pay`,amount:o}),e.levelPaid[t]<i||(e.levelPaid[t]=0,e.levels[t]++,e.clocks.pay=-.6,r.push({type:`level`,attr:t,level:e.levels[t]}))}(e,r,t,n);let i=ur[e.bought];if(!mo(e,!!i&&e.money>0&&!na(e)&&ho(e),t)||!i)return;let o=Math.min(e.money,i.cost-e.paid,Math.ceil(i.cost/30));if(e.money-=o,e.spent+=o,e.paid+=o,n.push({type:`pay`,amount:o}),!(e.paid<i.cost)){e.paid=0,n.push({type:`buy`,index:e.bought}),e.bought++,e.parts-=i.parts??0;for(let t of l)e.mats[t]-=i.needs?.[t]??0;for(let t of yi)e.stock[t]-=i.goods?.[t]??0;i.name===`Seu arco`&&(e.bowAt=e.time),i.name===`Pescador`&&(e.davi.phase=`working`,e.daviAt=e.time,n.push({type:`hire`,who:`davi`})),i.opens&&(i.opens===`lake`?e.openedAt=e.time:i.opens===`woods`?e.woodsAt=e.time:i.opens===`mine`?e.mineAt=e.time:i.opens===`ship`?e.shipAt=e.time:i.opens===`valley`?e.valleyAt=e.time:e.peakAt=e.time,n.push({type:`open`,area:i.opens}))}}(e,n,r),go(e,n,r);let o=r.slice(i).some(e=>!ba.includes(e.type)&&!(`by`in e));e.quiet=e.player.moving||o?0:e.quiet+n,e.quiet>1&&(e.idle+=n),ca(e.player)&&(e.lakeEnteredAt??=e.time),la(e.player)&&(e.woodsEnteredAt??=e.time),function(e,t){la(e.player)&&(e.hunting[xr(e,`Seu arco`)?`after`:`before`].seconds+=t),e.teoAt!==null&&(e.after[la(e.player)?`woods`:ca(e.player)?`lake`:`base`]+=t);let n=e.minute;n.left<=0||(n.left=Math.max(0,n.left-t),e.quiet>1?n.idle+=t:e.player.x<gn.minX?n.lake+=t:e.player.z<-1.6?n.forest+=t:n.base+=t)}(e,n)}var ba=[`grow`,`cash`,`chest`,`roar`,`store`,`haul`,`light`,`howl`,`gust`],xa=[nr,...or,...yn.map(e=>({x:e.x,z:e.z,r:.8})),...Cn,...e,te,...n,...Tt,...it],Sa=[...xa,er],Ca=e=>li(e)?Sa:xa,wa=[],Ta=e=>wa[e.bought]??=[gn,...wr(e)?[vn,_n]:[],...Tr(e)?[xn,bn]:[],...Er(e)?[ee,N]:[],...ei(e)?[de,ue]:[],...ti(e)?[gt,ht]:[],...ni(e)?[et,Ee]:[]];function Ea(e,t){let n=Ta(e);if(n.some(e=>w(e,t)))return;let r=n.map(e=>({x:Math.min(e.maxX,Math.max(e.minX,t.x)),z:Math.min(e.maxZ,Math.max(e.minZ,t.z))}));Object.assign(t,T(r,{x:t.x,z:t.z},()=>!0))}function eo(e,t,n){if(Math.abs(e.x-t.x)>=n||Math.abs(e.z-t.z)>=n)return;let r=C(e,t);r>=n||(r<1e-6?e.z=t.z+n:(e.x=t.x+(e.x-t.x)/r*n,e.z=t.z+(e.z-t.z)/r*n))}function to(e,t,n,r,i){return e.clocks[t]=n?e.clocks[t]+i:0,e.clocks[t]<r?!1:(e.clocks[t]-=r,!0)}function no(e,t){e.holes.forEach((e,n)=>{e.fish>=yn[n].fish||(e.refill+=t,e.refill<5||(e.refill=0,e.fish++))})}function ro(e,t,n){let r=e.nina;if(r.moving=!1,r.swing=Math.max(0,r.swing-t),r.phase===`lost`){if(!wr(e)||C(r,e.player)>2)return;r.phase=`following`,e.foundAt=e.time,n.push({type:`found`,who:`nina`})}else if(r.phase===`following`){if(C(r,e.player)>1.5&&io(e,r,oa(r,e.player),Sr(e).speed*1.1*t),C(r,rr)>3.2)return;r.phase=`working`,e.hiredAt=e.time,e.minute.left=60,n.push({type:`hire`,who:`nina`})}else if(r.selling||r.logs>=Sr(e).ninaBag){if(r.selling=r.logs>0,C(r,pr.drop)>.3){io(e,r,pr.drop,pr.speed*si(e,`nina`)*t);return}if(!to(e,`ninaSell`,r.logs>0,.2,t))return;r.logs--,e.soldByNina++,uo(e,`log`,`nina`),n.push({type:`sell`,item:`log`,by:`nina`})}else{let i=e.trees[r.tree];if((!i||i.hp<=0)&&(i=T(e.trees,r,e=>e.hp>0)??void 0,r.tree=i?i.id:-1),!i)return;if(C(r,i)>pr.reach){io(e,r,i,pr.speed*si(e,`nina`)*t);return}if(r.angle=Math.atan2(i.x-r.x,i.z-r.z),r.swing>0||(r.swing=pr.swing/si(e,`nina`),i.hp=Math.max(0,i.hp-Sr(e).ninaDamage),n.push({type:`chop`,tree:i.id,by:`nina`}),i.hp>0))return;i.regrow=16,r.logs+=3,n.push({type:`fall`,tree:i.id,by:`nina`})}}function io(e,t,n,r){let i=C(t,n);if(i<1e-6)return;let a={x:(n.x-t.x)/i,z:(n.z-t.z)/i},o=Math.min(r,i);t.moving=!0,t.angle=Math.atan2(a.x,a.z),t.x+=a.x*o,t.z+=a.z*o;let s=(e,n)=>{let i=n+fr;if(Math.abs(t.x-e.x)>=i||C(t,e)>=i)return;eo(t,e,i);let o={x:(t.x-e.x)/i,z:(t.z-e.z)/i},s=a.x*-o.z+a.z*o.x>=0?1:-1;t.x+=-o.z*s*r,t.z+=o.x*s*r};for(let t of Ca(e))s(t,t.r);for(let t of e.trees)t.hp>0&&t!==n&&s(t,dr);Ea(e,t)}var ao=(e,t,n)=>{t.x=Math.min(e.maxX-n,Math.max(e.minX+n,t.x)),t.z=Math.min(e.maxZ-n,Math.max(e.minZ+n,t.z))};function oo(e,t,n){if(!Tr(e))return;let r=ea(e);e.hares.forEach((i,a)=>{if(i.moving=!1,i.back>0){i.back=Math.max(0,i.back-t),i.back===0&&C(Sn[a],e.player)<_r.sight&&(i.back=.5),i.back===0&&Object.assign(i,Sn[a]);return}let o=C(i,e.player);if(o<_r.reach&&r>0){i.back=_r.back;let t=Math.min(6,ea(e));for(let n=0;n<t;n++)e.bag.push(`meat`);e.hunting[xr(e,`Seu arco`)?`after`:`before`].hares++,n.push({type:`hunt`,hare:a,count:t});return}let s=o<_r.sight&&o>1e-6;!s&&C(i,Sn[a])<.5||(io(e,i,s?{x:i.x*2-e.player.x,z:i.z*2-e.player.z}:Sn[a],(s?_r.speed:1.5)*t),ao(bn,i,.6))})}function so(e,t,n){let r=e.teo,{teoBag:i,speed:a}=Sr(e),o=si(e,`teo`);if(r.moving=!1,r.phase===`lost`){if(!Tr(e)||C(r,e.player)>2)return;r.phase=`following`,n.push({type:`found`,who:`teo`})}else if(r.phase===`following`){if(C(r,e.player)>1.5&&io(e,r,oa(r,e.player),a*1.1*t),C(r,rr)>3.2)return;r.phase=`working`,e.teoAt=e.time,n.push({type:`hire`,who:`teo`})}else if(r.selling||r.meat>=i){if(r.selling=r.meat>0,C(r,mr.drop)>.3){io(e,r,oa(r,mr.drop),mr.speed*o*t);return}if(!to(e,`teoSell`,r.meat>0,.2,t))return;r.meat--,e.soldByTeo++,uo(e,`meat`,`teo`),n.push({type:`sell`,item:`meat`,by:`teo`})}else{let a=T(e.hares,r,t=>t.back<=0&&C(t,e.player)>_r.sight)??T(e.hares,r,e=>e.back<=0);if(!a)return;if(C(r,a)>mr.reach){io(e,r,oa(r,a),mr.speed*o*t);return}a.back=_r.back;let s=Math.min(6,i-r.meat);r.meat+=s,n.push({type:`hunt`,hare:e.hares.indexOf(a),count:s,by:`teo`})}}function co(e,t,n){let r=e.davi,i=si(e,`davi`);if(r.moving=!1,r.phase!==`working`)return;if(r.selling||r.fish>=Sr(e).daviBag){if(r.selling=r.fish>0,C(r,hr.drop)>.3){io(e,r,oa(r,hr.drop),hr.speed*i*t);return}if(!to(e,`daviSell`,r.fish>0,.2,t))return;r.fish--,e.soldByDavi++,uo(e,`fish`,`davi`),n.push({type:`sell`,item:`fish`,by:`davi`});return}let a=bi(e,ur[e.bought]??{})?.good===`fish`,o=t=>t.fish>(a?yn[e.holes.indexOf(t)].fish-1:0),s=T(e.holes,r,t=>o(t)&&(C(t,e.player)>2.8||C(t,r)<hr.reach+1))??T(e.holes,r,o);s&&(C(r,s)>hr.reach?io(e,r,oa(r,s),hr.speed*i*t):(r.angle=Math.atan2(s.x-r.x,s.z-r.z),r.cast+=t*i,r.cast<hr.every||(r.cast=0,s.fish--,r.fish++,n.push({type:`fish`,hole:e.holes.indexOf(s),by:`davi`}))))}function lo(e){let t=e.chest.phase===`carried`;if(!t&&e.bag.length===0)return null;let n={x:e.player.x,z:e.player.z,items:e.bag,chest:t};return e.bag=[],t&&Object.assign(e.chest,{phase:`none`,wait:gr.wait,dropped:!1}),n}function uo(e,t,n){let r=pi(e,t,n);t===`log`?e.soldLogs++:t===`fish`?e.soldFish++:e.soldMeat++,e.pile+=r,e.earned+=r,n&&(e.moneyBy[n]+=r)}function fo(e){return hi(e)&&L.find(t=>C(e.player,he[t])<1.25)||null}var po=e=>Math.min(1,e.clocks.stand/lr);function mo(e,t,n){return e.clocks.stand=t?hi(e)?e.player.moving?0:e.clocks.stand+n:lr:0,to(e,`pay`,e.clocks.stand>=lr,.05,n)}function ho(e){let t=ur[e.bought];return!!t&&!fo(e)&&C(e.player,t)<1.5625}function go(e,t,n){for(let r of e.trees)r.hp>0||(r.regrow-=t,r.regrow>0||C(r,e.player)<1.3||(r.hp=4,n.push({type:`grow`,tree:r.id})))}var _o=[`Se você achou esta mochila, a neve parou. Aqui ela não parava nunca. Deixei lenha seca debaixo da lona. Use sem pedir.`,`Hoje o farol piscou duas vezes e apagou. Meu pai subiu para ver. Disse que voltava antes da sopa.`,`Guardei a sopa dele. Congelou. Amanhã eu subo.`,`Não subi. O vento derrubou a torre de noite. Parecia uma árvore caindo, só que não acabava.`,`Procurei no meio das pedras o dia todo. Achei a lanterna dele, apagada e inteira. Ele não estava lá. Isso é bom. Acho que isso é bom.`,`Sem farol, um navio entrou pelo gelo e não saiu mais. A capitã desceu furiosa e perguntou quem cuidava da luz. Eu disse que era eu.`,`O ferreiro prometeu ferro novo para a torre. Desceu na mina com uma tocha só. Quem desce com uma tocha só demora.`,`Os lobos chegaram perto das casas. A moça dos cães foi conversar com eles. De noite, dá para ouvir os dois lados discutindo.`,`As casas foram esvaziando. Quem vai embora deixa a chave comigo. Tenho onze chaves e nenhuma visita.`,`Achei o caderno do meu pai. Na última folha ele escreveu: base, torre, lente, luz. Nessa ordem. Embaixo: “sozinho não dá”.`,`Virei a folha. Tinha mais uma linha: “a lente rachou, vou buscar outra do outro lado do mar”. Ele saiu antes de a torre cair. Só esqueceu de me avisar. É a cara dele.`,`Se ele volta de barco, precisa de luz para achar a praia. Então é isso. Alguém tem que acender o farol antes de ele chegar.`,`Espalhei minhas mochilas pelo caminho, com uma carta em cada. Se alguém vier, vai saber por onde começar. Levo só o machado. Vou atravessar o lago para pedir ajuda.`,`O gelo é mais liso do que parece, e está escurecendo. Vim de casaco amarelo, para ser fácil de achar. Se você me encontrar, me leve para um lugar quente. Eu sei cortar lenha. Nina`],vo=(e,...t)=>t.map(([t,n])=>({area:e,x:t,z:n})),yo=[...vo(`woods`,[20,2.5],[18.5,7],[20,-8]),...vo(`lake`,[-30,-6],[-18.5,-7],[-33,6.5]),...vo(`mine`,[13.5,-25],[-3,-27],[16.5,-28]),...vo(`ship`,[-40.5,-7],[-46,8],[-49,-1]),...vo(`valley`,[45.5,-6],[45.5,5],[50,2]),...vo(`peak`,[-21.5,-15],[-33.5,-18],[-28,-20])],bo=[`lake`,`woods`,`mine`,`ship`,`valley`,`peak`],xo={lake:`no lago`,woods:`na floresta escura`,mine:`na mina`,ship:`no navio`,valley:`no vale dos lobos`,peak:`no alto da montanha`},So=e=>`Uma mochila perdida apareceu ${xo[e]}`,Co=e=>yo[e.mail.spot]??null;function wo(e){let t=Co(e);return t&&{icon:`pack`,title:`Buscar a mochila ${xo[t.area]}`,items:[],ready:!1}}var To=e=>Co(e)!==null&&e.mail.searched>=120,Eo=e=>e.length<_o.length?e:[...e].sort((e,t)=>e-t);function es(e,t,n,r=Math.random){let i=e.mail;i.takenAt!==null&&(i.takenAt=Math.min(i.takenAt,t));let a=!1;i.spot<0&&e.nina.phase===`working`&&(i.takenAt===null||t-i.takenAt>=432e5)&&(i.spot=function(e){let{opened:t,last:n}=e.mail,r=t===0?[`woods`].filter(t=>ii[t](e)):bo.filter(t=>ii[t](e));if(r.length===0)return-1;let i=yo[n]?.area,a=r[t%r.length];a===i&&r.length>1&&(a=r[(t+1)%r.length]);let o=yo.map((e,t)=>e.area===a?t:-1).filter(e=>e>=0);return o[Math.floor(t/r.length)%o.length]}(e),a=i.spot>=0)&&(i.searched=0);let o=Co(e);return o?C(e.player,o)<1.3?{came:a,found:function(e,t,n){let r=e.mail,i=function(e,t){let n=_o.length-1;if(e.length===0)return 0;if(e.length>=n)return e.length===n?n:null;let r=_o.map((e,t)=>t).slice(1,n).filter(t=>!e.includes(t));return r[Math.floor(t()*r.length)]}(r.letters,n),a=i===null?null:i+1;i!==null&&(r.letters=[...r.letters,i]),Object.assign(r,{opened:r.opened+1,last:r.spot,spot:-1,takenAt:t,searched:0});let o=function(e){let t=l.filter(t=>_i(e,t)).sort((t,n)=>e.mats[t]-e.mats[n])[0];return t?(e.mats[t]+=10,{mat:t,gift:`+${f(t,`10`)}`}):(e.stock.log+=10,{mat:`log`,gift:`+10 de lenha, na barraca`})}(e);Object.assign(e.bear,{mode:`roam`,clock:0,rest:Math.max(e.bear.rest,3)});for(let t of e.wolves)Object.assign(t,{mode:`roam`,clock:0,rest:Math.max(t.rest,3)});e.ice.heat=0;let s={log:`lenha`,iron:`ferro`,gear:`engrenagens`,pelt:`peles`}[o.mat];return{number:a,text:i===null?`Desta vez não tem carta. Mas tem ${s}.`:_o[i],...o}}(e,t,r)}:(sa(e.player)===o.area&&(i.searched=Math.min(120,i.searched+n)),{came:a,found:null}):{came:a,found:null}}var ts=`survivor:relogio-teste`;function ns(e,t,n=Date.now){let r=0;try{t&&(r=Number(e.getItem(ts))||0)}catch{}function i(n){if(t){r=n;try{e.setItem(ts,String(n))}catch{}}}return{now:()=>n()+r,ahead:()=>r/36e5,skip:e=>i(r+e*36e5),reset:()=>i(0)}}var rs=e=>`<path d="M3 22c0-12 18-12 18 0z" fill="${e}" stroke="#fff" stroke-width="1.200"/><circle cx="12" cy="8.500" r="7" fill="${e}" stroke="#fff" stroke-width="1.200"/><circle cx="12" cy="9" r="4.600" fill="#f6ead8"/><circle cx="12" cy="9.300" r="3.200" fill="#e8b48c"/>`,is=(e,t)=>`<g transform="scale(.8)">${e}</g><g transform="translate(12 12) scale(.5)">${rs(t)}</g>`,as=`<g transform="rotate(35 12 12)"><rect x="10.800" y="1.500" width="2.800" height="21" rx="1.300" fill="#c08a55"/><path d="M11 3C5 2 2.500 6 3 12c2.500-2 5-2 8-1z" fill="#dfe7ef"/></g>`,os=`<path d="M6 2c13 2 13 18 0 20" fill="none" stroke="#c08a55" stroke-width="2.700" stroke-linecap="round"/><path d="M6 2v20" stroke="#fff" stroke-width="1.200"/><path d="M2 12h17" stroke="#dfe7ef" stroke-width="1.800"/><path d="M23 12l-5.500-3v6z" fill="#dfe7ef"/>`,ss={pause:`<rect x="5" y="4" width="5" height="16" rx="1.6" fill="#1d2a3a"/><rect x="14" y="4" width="5" height="16" rx="1.6" fill="#1d2a3a"/>`,play:`<path d="M7 4.5c0-1.200 1.300-2 2.400-1.400l11 7.500c1 .700 1 2.100 0 2.800l-11 7.500C8.300 21.500 7 20.700 7 19.500z" fill="#fff"/>`,install:`<path d="M4.5 7h15c1.500 0 2.300 1.700 1.300 2.800l-7.500 8.500c-.700.800-1.900.800-2.600 0L3.200 9.800C2.200 8.700 3 7 4.500 7z" fill="#fff"/>`,sound:`<path d="M3 9h4l6-5v16l-6-5H3z" fill="#1d2a3a"/><path d="M16.500 8.500a5 5 0 010 7M19 5.500a9 9 0 010 13" fill="none" stroke="#1d2a3a" stroke-width="2" stroke-linecap="round"/>`,restart:`<path d="M19 12a7 7 0 11-2.300-5.200" fill="none" stroke="#1d2a3a" stroke-width="2.600" stroke-linecap="round"/><path d="M20.500 2.500v6.500H14z" fill="#1d2a3a"/>`,talk:`<path d="M4 3.500h16a2 2 0 012 2v9.500a2 2 0 01-2 2h-8l-5 4.500V17H4a2 2 0 01-2-2V5.500a2 2 0 012-2z" fill="#1d2a3a"/><path d="M6.500 8.200h11M6.500 12.300h7" stroke="#fffaf2" stroke-width="2" stroke-linecap="round"/>`,progress:`<rect x="3.500" y="3.500" width="17" height="19" rx="2.500" fill="#fff" stroke="#1d2a3a" stroke-width="2"/><rect x="8" y="1" width="8" height="5" rx="1.600" fill="#1d2a3a"/><path d="M7 11l1.500 1.500L11 10M7 17l1.500 1.500L11 16" fill="none" stroke="#2f7d47" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.500 11.500h4M13.500 17.500h4" stroke="#1d2a3a" stroke-width="2" stroke-linecap="round"/>`,crew:`<circle cx="8.500" cy="8" r="4" fill="#f0b429"/><path d="M1.500 21c0-9 14-9 14 0z" fill="#f0b429"/><circle cx="17" cy="9.500" r="3.300" fill="#3f7d5a"/><path d="M12 21c0-8 11-8 11 0z" fill="#3f7d5a"/>`,money:`<rect x="1.500" y="5.500" width="21" height="13" rx="2.200" fill="#3f9b57"/><circle cx="12" cy="12" r="3.600" fill="#d6f0dc"/>`,coin:`<circle cx="12" cy="12" r="10.500" fill="#e9b83a"/><circle cx="12" cy="12" r="8" fill="none" stroke="#fff3c4" stroke-width="1.300"/><path d="M15.200 9c-.500-1.500-1.700-2.100-3.200-2.100-1.900 0-3.300.900-3.300 2.500 0 3.500 6.700 1.700 6.700 5.200 0 1.600-1.500 2.500-3.400 2.500-1.700 0-3-.700-3.500-2.300M12 5v14" fill="none" stroke="#7a5510" stroke-width="1.900" stroke-linecap="round"/>`,letter:`<rect x="2" y="5" width="20" height="14" rx="2" fill="#f6e7c4" stroke="#8a6414" stroke-width="1.6"/><path d="M3 6.500l9 7 9-7" fill="none" stroke="#8a6414" stroke-width="1.6"/>`,cloud:`<path d="M7 19a5 5 0 01-.6-9.960A6.500 6.500 0 0119 10.500 4.300 4.300 0 0118.500 19z" fill="#1f63a8"/><path d="M12.500 17v-5.500M10 13.500l2.500-2.500 2.500 2.500" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,options:`<path d="M3 7h18M3 17h18" stroke="#1d2a3a" stroke-width="2.400" stroke-linecap="round"/><circle cx="9" cy="7" r="3.200" fill="#fffaf2" stroke="#1d2a3a" stroke-width="2.200"/><circle cx="15" cy="17" r="3.200" fill="#fffaf2" stroke="#1d2a3a" stroke-width="2.200"/>`,clock:`<circle cx="12" cy="12" r="9.500" fill="#fff" stroke="#1d2a3a" stroke-width="2.200"/><path d="M12 6.500V12l3.800 2.500" fill="none" stroke="#1d2a3a" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`,heart:`<path d="M12 21.500C5 16 1.500 12.500 1.500 8.300A5.600 5.600 0 0112 5.600 5.600 5.600 0 0122.500 8.300C22.500 12.500 19 16 12 21.500z" fill="#c8372d"/>`,axe:as,ninaAxe:is(as,`#f0b429`),log:`<circle cx="12" cy="12" r="10" fill="#7b4a2a"/><circle cx="12" cy="12" r="7.300" fill="#e0b57e"/><circle cx="12" cy="12" r="3.700" fill="none" stroke="#b98750" stroke-width="1.600"/>`,fish:`<ellipse cx="10" cy="12" rx="8.700" ry="5.400" fill="#8fcbe8"/><path d="M16 12l7-5.700v11.400z" fill="#6fb3d6"/><circle cx="5.800" cy="10.800" r="1.300" fill="#1d2a3a"/>`,meat:`<g transform="rotate(40 12 12)"><g fill="#fff6e6" stroke="#7a4a35" stroke-width="1.300"><circle cx="9.800" cy="21" r="2.300"/><circle cx="14.200" cy="21" r="2.300"/><path d="M10.200 12v8h3.600v-8"/></g><ellipse cx="12" cy="7.600" rx="6.600" ry="7.300" fill="#b9432f"/><ellipse cx="12" cy="6.800" rx="4.600" ry="5" fill="#e58467"/><circle cx="12" cy="6.400" r="1.700" fill="#fff6e6"/></g>`,chest:`<path d="M2 11c0-9 20-9 20 0z" fill="#8a4f2a"/><rect x="2" y="11" width="20" height="9.500" rx="1.200" fill="#b8743f"/><path d="M5.500 5.500v15M18.500 5.500v15" stroke="#e9b83a" stroke-width="2.200"/><rect x="9.700" y="9" width="4.600" height="5.500" rx="1" fill="#e9b83a"/>`,part:`<path d="M12 1.500L22.500 12 12 22.500 1.500 12z" fill="#e9b83a"/><path d="M12 7l5 5-5 5-5-5z" fill="#8a6414"/>`,pick:`<path d="M4 21L16 7" stroke="#c08a55" stroke-width="3" stroke-linecap="round"/><path d="M6 3.500c7-1.500 14 3 15.500 13-3-5.500-7.500-9-15.500-13z" fill="#dfe7ef" stroke="#8fa3b8" stroke-width=".800"/>`,iron:`<path d="M3.500 18.500l3-8.500h11l3 8.500z" fill="#8fa3b8"/><path d="M6.500 10l2.500-3.500h6l2.500 3.500z" fill="#e3ebf3"/><path d="M3.500 18.500h17l-.900-2.600H4.400z" fill="#5f7389"/>`,gear:`<path d="M10 2h4l.6 2.700 2 .800 2.300-1.500 2.800 2.800-1.500 2.300.800 2L23 10v4l-2 .900-.800 2 1.500 2.300-2.800 2.800-2.300-1.500-2 .800L14 23h-4l-.600-2-2-.800-2.300 1.500-2.800-2.800 1.500-2.300-.800-2L1 14v-4l2-.900.800-2-1.500-2.300 2.800-2.800 2.300 1.500 2-.800z" fill="#d99a4e" stroke="#9a6224" stroke-width=".800"/><circle cx="12" cy="12" r="4" fill="#5f3a12"/>`,ship:`<path d="M2 14h20l-3.500 7H6z" fill="#8a5a34"/><path d="M2 14h20l-.800 1.800H2.900z" fill="#c08a55"/><path d="M11.200 1.500h1.600V14h-1.600z" fill="#c08a55"/><path d="M13.500 3l6.500 8.500h-6.500zM10.500 4.500v7H5z" fill="#eef3f8"/>`,pelt:`<path d="M12 1.500c1.800 0 2 2 3.800 2.200C18 4 20 2 21.500 4c1.300 2-2.700 3.600-2.700 7.200s4 4.800 2.700 6.900c-1.400 2.200-4-.200-5.700.800-1.500.900-1 4-3.800 4s-2.300-3.100-3.800-4c-1.700-1-4.300 1.400-5.700-.800-1.300-2.100 2.700-3.300 2.700-6.900S1.200 6 2.500 4C4 2 6 4 8.200 3.700 10 3.500 10.200 1.500 12 1.500z" fill="#a8754a" stroke="#6d4526" stroke-width="1"/><path d="M12 6c2.500 0 3.600 2.500 3.600 5.500S14.500 18 12 18s-3.600-3.500-3.600-6.500S9.500 6 12 6z" fill="#e3c39c"/>`,paw:`<ellipse cx="12" cy="16" rx="5.200" ry="4.500" fill="#c9cfdd"/><ellipse cx="5" cy="10.500" rx="2" ry="2.800" fill="#c9cfdd"/><ellipse cx="9.600" cy="6.500" rx="2" ry="3" fill="#c9cfdd"/><ellipse cx="14.400" cy="6.500" rx="2" ry="3" fill="#c9cfdd"/><ellipse cx="19" cy="10.500" rx="2" ry="2.800" fill="#c9cfdd"/>`,beacon:`<path d="M9 9h6l1.800 13H7.200z" fill="#eef3f8"/><path d="M8.600 12h6.800l.4 3H8.200zM7.800 18h8.400l.4 3H7.400z" fill="#c94b3a"/><path d="M9.300 5h5.400v4H9.300z" fill="#ffd24a"/><path d="M8.300 5L12 1.500 15.700 5z" fill="#c94b3a"/><path d="M8.300 5.500L1.500 3v7zM15.700 5.500L22.500 3v7z" fill="#ffe9a8"/>`,captain:`<circle cx="12" cy="14" r="7" fill="#f2c79b"/><path d="M4 11.500C4 5 20 5 20 11.500z" fill="#eef3f8"/><path d="M3.500 11.500h17l-1.500 2.800H5z" fill="#1d3557"/><circle cx="12" cy="8.700" r="1.500" fill="#f0b429"/>`,anvil:`<path d="M2 6h20v3c-3.500 0-6 1.500-6.500 4l1.500 4v2.500H6.500V17L8 13C7 10 4.500 9 2 8.500z" fill="#c3cfdb"/><path d="M2 6h20v1.700H2z" fill="#eef3f8"/><rect x="5" y="19" width="13.500" height="3" rx="1" fill="#a06a3c"/>`,pack:`<path d="M8 6c0-5.500 8-5.500 8 0" fill="none" stroke="#8a4d1f" stroke-width="2.200"/><rect x="4" y="5.500" width="16" height="17" rx="4.500" fill="#c9793a"/><rect x="7" y="13" width="10" height="6.500" rx="1.800" fill="#f0b266"/>`,boot:`<path d="M7 2h7.500v10l5.500 3c2 1 2 5 1 6.500H7z" fill="#b06a3c"/><rect x="5.800" y="1.500" width="10" height="4.500" rx="1.800" fill="#f6ead8"/><rect x="6" y="19.500" width="16" height="3" rx="1.200" fill="#4a2c17"/>`,rod:`<path d="M3 22L18 3" stroke="#c08a55" stroke-width="2.600" stroke-linecap="round"/><path d="M18 3c3 4 2 8 1.500 12" fill="none" stroke="#fff" stroke-width="1.300"/><path d="M19.500 15c0 3-4 3-3.500.500" fill="none" stroke="#dfe7ef" stroke-width="1.700"/><circle cx="8" cy="17.500" r="2.200" fill="#dfe7ef"/>`,bow:os,teoBow:is(os,`#3f7d5a`),torch:`<path d="M10 11h4l-1 12h-2z" fill="#9a6236"/><path d="M12 1c1 3 5 4 5 7.500a5 5 0 01-10 0C7 6 9 5 9 3c1 .500 2 1 2 2 .500-1 1.500-2 1-4z" fill="#ff9a2a"/><path d="M12 6c.500 1 2 1.500 2 3a2 2 0 01-4 0c0-1.500 1.500-2 2-3z" fill="#ffe28a"/>`,fire:`<path d="M12 .500c1 5 7 6.500 7 12.500a7 7 0 01-14 0c0-3.500 3-4.500 3-7.500 2 1 3 2 3 4 1-3 2-5 1-9z" fill="#ff9a2a"/><path d="M12 10.500c1 2 3 2.500 3 5a3 3 0 01-6 0c0-2.500 2-3 3-5z" fill="#ffe28a"/><path d="M3 21.500l18-3M3 18.500l18 3" stroke="#9a6236" stroke-width="2.600" stroke-linecap="round"/>`,hut:`<path d="M4 11h16v11H4z" fill="#b8743f"/><path d="M12 1.500L1.500 12.500h21z" fill="#c94f3a"/><rect x="9.500" y="14.500" width="5" height="7.500" fill="#ffd27a"/>`,helper:rs(`#3f78ad`),coat:`<path d="M8.500 2.500L2 6.500l1.500 7 3-.800V22h11v-9.300l3 .800 1.500-7-6.500-4c-1 2.200-6 2.200-7 0z" fill="#d9541e" stroke="#fff" stroke-width="1.200" stroke-linejoin="round"/><path d="M8.500 2.500c1 2.200 6 2.200 7 0l1 1.500c-1.500 3-7.500 3-9 0z" fill="#f6ead8"/><path d="M12 6.500V22M6.500 19.500h11" stroke="#8a3512" stroke-width="1.300"/>`},cs={nina:`ninaAxe`,teo:`teoBow`,davi:`helper`,captain:`captain`},ls=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24">${ss[e]}</svg>`)}`;function us(e){return Object.assign(document.createElement(`img`),{className:`icon`,src:ls(e),alt:``,draggable:!1})}function ds(e,t){e.dataset.icon!==t&&(e.dataset.icon=t,e.src=ls(t))}var fs=new Map;function ps(e){let t=fs.get(e);return t||fs.set(e,t=Object.assign(new Image,{src:ls(e)})),t.complete&&t.naturalWidth>0?t:null}var ms=e=>document.getElementById(e);function hs(e,t=``,n=``){return Object.assign(document.createElement(e),{textContent:t,className:n})}function gs({number:e,text:t,mat:n,gift:r}){ms(`paper-number`).textContent=e?`Carta ${e}`:`Bilhete`,ms(`paper-text`).textContent=t;let i=ms(`paper-gift`);i.hidden=!r,r&&n&&i.replaceChildren(us(n),hs(`span`,r)),ms(`close-paper`).textContent=r?`Guardar`:`Fechar`;let a=ms(`paper`);a.showModal(),a.scrollTop=0}var _s=e=>(ur[e.bought]??ur[ur.length-1]).cost/2,vs=[{id:`pinheiro`,name:`Pinheiro`,mats:100,money:1e5},{id:`noel`,name:`Papai Noel`,mats:200,money:2e5},{id:`lobo`,name:`Pele de lobo`,mats:600,money:2e6},{id:`lenhador`,name:`Lenhador`,mats:1500,money:8e6},{id:`viking`,name:`Viking`,mats:3500,money:25e6},{id:`mago`,name:`Mago`,mats:6e3,money:45e6},{id:`urso`,name:`Urso`,mats:1e4,money:75e6},{id:`neve`,name:`Boneco de neve`,mats:14e3,money:1e8},{id:`dragao`,name:`Dragão`,mats:19e3,money:14e7},{id:`farol`,name:`Farol`,mats:25100,money:2e8}],ys=[`base`,`lake`,`woods`,`mine`,`ship`,`valley`,`peak`],bs=({name:e,parts:t,needs:n,goods:r})=>xs(JSON.stringify([e,t,n,r]));function xs(e){let t=0;for(let n of e)t=Math.imul(t,31)+n.codePointAt(0)>>>0;return t}var Ss=e=>e===``?0:xs(e),Cs=[.01,1/75,.02,1/37,1/27,1/17,1/8,1/0],ws=Cs.indexOf(1/27)+1,Ts=()=>Object.fromEntries(ys.map(e=>[e,{time:Cs.map(()=>0),count:Cs.map(()=>0)}]));function Es(e){let t=!1;return{tick(n,r){let i=t&&n!==null&&n>0;if(t=n!==null,!i)return;let a=Cs.findIndex(e=>n<=e);e[r].time[a]+=Math.min(n,3),e[r].count[a]++}}}var ec=e=>e.reduce((e,t)=>e+t,0),tc=e=>Math.round(e*1e3)/1e3;function nc({time:e,count:t}){let n=ec(e);if(n<10)return null;let r=n/2,i=e.findIndex(e=>(r-=e)<=0),a=ec(e.slice(ws))/n;return{fps:t[i]/e[i],slow:a}}function rc(e){let t=nc({time:Cs.map((t,n)=>ec(ys.map(t=>e[t].time[n]))),count:Cs.map((t,n)=>ec(ys.map(t=>e[t].count[n])))});if(!t)return{fps:null,slowShare:null,worstPlace:null,worstFps:null,worstSlowShare:null};let n=ys.flatMap(t=>{let n=nc(e[t]);return n?[{place:t,...n}]:[]}),r=Math.max(...n.map(e=>e.slow)),i=n.filter(e=>e.slow>r-.03).sort((e,t)=>e.fps-t.fps)[0],a=n.some(e=>i.slow-e.slow>.03||i.fps<e.fps*.9)?i:null;return{fps:Math.round(t.fps),slowShare:tc(t.slow),worstPlace:a?.place??null,worstFps:a&&Math.round(a.fps),worstSlowShare:a&&tc(a.slow)}}var ic=`survivor:resultados`,ac=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,oc=`Alce.Coruja.Esquilo.Foca.Lebre.Lobo.Morsa.Pinguim.Raposa.Rena.Truta.Urso.Águia.Arminho.Bisão.Castor.Cervo.Cisne.Coelho.Corvo.Doninha.Falcão.Gaivota.Ganso.Gavião.Golfinho.Iaque.Leopardo.Lince.Lontra.Marmota.Narval.Orca.Panda.Pardal.Pelicano.Puma.Salmão.Texugo.Tigre`.split(`.`),sc=[`Alegre`,`Errante`,`Feliz`,`Feroz`,`Forte`,`Gentil`,`Polar`,`Valente`,`Veloz`,`Ágil`,`Amável`,`Audaz`,`Brilhante`,`Contente`,`Elegante`,`Fiel`,`Gigante`,`Hábil`,`Incrível`,`Invencível`,`Livre`,`Paciente`,`Radiante`,`Sagaz`,`Tenaz`];function cc(e=Math.random){let t=t=>t[Math.floor(e()*t.length)];return`${t(oc)} ${t(sc)}`}var lc=(e,t)=>e[t].phase===`working`?e.crew[t]:null;function uc({game:e,afterEnd:t,visits:n,days:r,awayMoney:i,progressOpens:a,progressTime:o,supportTaps:s,supportAsks:c,frames:l},u=null){let{minute:d,after:f,hunting:p}=e,m=ur[e.bought],h=rc(l);return{time:e.time,idle:e.idle,firstSaleAt:e.firstSaleAt,openedAt:e.openedAt,foundAt:e.foundAt,lakeEnteredAt:e.lakeEnteredAt,hiredAt:e.hiredAt,minuteLeft:d.left,minuteLake:d.lake,minuteForest:d.forest,minuteBase:d.base,minuteIdle:d.idle,soldLogs:e.soldLogs,soldByNina:e.soldByNina,soldFish:e.soldFish,soldByDavi:e.soldByDavi,soldMeat:e.soldMeat,soldByTeo:e.soldByTeo,woodsAt:e.woodsAt,woodsEnteredAt:e.woodsEnteredAt,teoAt:e.teoAt,hasBow:xr(e,`Seu arco`),haresBefore:p.before.hares,huntBefore:p.before.seconds,haresAfter:p.after.hares,huntAfter:p.after.seconds,caught:e.caught,chests:e.chests,extraChests:e.extraChests,afterWoods:f.woods,afterLake:f.lake,afterBase:f.base,daviAt:e.daviAt,hasDavi:e.davi.phase===`working`,earned:ui(e),awayMoney:i,mineAt:e.mineAt,mineEnteredAt:e.mineEnteredAt,smithAt:e.smithAt,faints:e.faints,iron:e.mats.iron,shipAt:e.shipAt,shipEnteredAt:e.shipEnteredAt,captainAt:e.captainAt,sinks:e.sinks,gears:e.mats.gear,valleyAt:e.valleyAt,valleyEnteredAt:e.valleyEnteredAt,tamerAt:e.tamerAt,bites:e.bites,pelts:e.mats.pelt,peakAt:e.peakAt,peakEnteredAt:e.peakEnteredAt,stages:ri(e),freezes:e.freezes,tiers:Object.values(e.tiers).reduce((e,t)=>e+t,0)-5,crew:Object.values(e.crew).reduce((e,t)=>e+t-1,0),levels:Object.values(e.levels).reduce((e,t)=>e+t,0),bought:e.bought,upgrades:ur.length,levelAxe:e.levels.axe,levelPack:e.levels.pack,levelBoots:e.levels.boots,levelRod:e.levels.rod,levelHunt:e.levels.hunt,crewNina:lc(e,`nina`),crewTeo:lc(e,`teo`),crewDavi:lc(e,`davi`),crewCaptain:lc(e,`captain`),wonLevels:e.wonLevels,skins:e.skins.length,skin:Ss(e.skin),wonAt:e.wonAt,afterEnd:t,visits:n,days:r.length,progressOpens:a,progressTime:o,...h,worstPlace:h.worstPlace&&ys.indexOf(h.worstPlace),quality:u&&u.quality,visitSlow:u&&rc(u.frames).slowShare,...function(){if(typeof screen>`u`)return{screenShort:null,screenLong:null,pixelRatio:null};let e=[screen.width,screen.height].map(Math.round);return{screenShort:Math.min(...e),screenLong:Math.max(...e),pixelRatio:Math.round(devicePixelRatio*100)/100}}(),account:u&&Number(u.linked===!0),hintsOff:u?.hintsOff??null,autoPin:u?.autoPin??null,supportTaps:s,supportAsks:c,packs:e.mail.opened,release:212,next:m?bs(m):null,nextCost:m?.cost??null,money:Math.floor(e.money),pile:Math.floor(e.pile),paid:Math.floor(e.paid),parts:e.parts,stockLogs:e.stock.log,stockFish:e.stock.fish,stockMeat:e.stock.meat}}var dc=()=>Array.from(crypto.getRandomValues(new Uint32Array(8)),e=>ac[e%31]).join(``),fc=e=>typeof e==`string`&&/^[A-Z2-9]{8}$/.test(e);function pc(e){let t=null;try{t=JSON.parse(e??`null`)}catch{}if(!t||typeof t.code!=`string`||!/^[A-Z2-9]{8}$/.test(t.code))return{code:dc(),nickname:``,asked:!1,on:t?.on!==!1,test:t?.test===!0,seq:0,run:0,sent:!1,apart:``,invite:``,from:``};let n=e=>Number.isSafeInteger(e)&&e>0?e:0,r=typeof t.nickname==`string`?t.nickname:``;return{code:t.code,nickname:r,asked:t.asked===!0||r!==``,on:t.on!==!1,test:t.test===!0,seq:n(t.seq),run:n(t.run),sent:t.sent===!0,apart:fc(t.apart)?t.apart:``,invite:fc(t.invite)?t.invite:``,from:fc(t.from)?t.from:``}}async function mc(e,t){let{ok:n}=await fetch(e,{method:`POST`,body:t,keepalive:!0,credentials:`omit`,referrerPolicy:`no-referrer`});return n}async function hc(e,t){let n=await fetch(e,{method:`POST`,body:t,credentials:`omit`,referrerPolicy:`no-referrer`,signal:AbortSignal.timeout(2500)});return{status:n.status,body:await n.json().catch(()=>null)}}var gc=`survivor:mensagem`;async function _c(e,t){return(await fetch(e,{method:`POST`,body:t,keepalive:!0,credentials:`omit`,referrerPolicy:`no-referrer`})).status}function vc({url:e,storage:t,results:n,release:r,demo:i=!1,post:a=_c,wait:o=15e3}){let s=e===``&&i,c={text:``},l=!0,u=!1;function d(){if(!l)return c;try{let e=JSON.parse(t.getItem(`survivor:mensagem`)??`null`);if(typeof e?.text==`string`){let t=e.tried;c={text:e.text,...typeof t?.text==`string`&&/^[A-Z2-9]{8}$/.test(t.id)&&typeof t.code==`string`?{tried:t}:{}}}}catch{}return c}function f(e){c=e;let n=JSON.stringify(c);try{t.setItem(gc,n),l=t.getItem(gc)===n}catch{l=!1}}return{active:n.kept&&(e!==``||s),pretend:s,draft:()=>d().text,write(e){let t=e.slice(0,500);t!==d().text&&f({...c,text:t})},note:()=>s?`Esta é uma prévia: nada é enviado.`:`${n.me().on?`Vão junto seu nome, a versão e o ponto do jogo em que você está.`:`Vão junto seu nome, a versão do jogo e um código que não leva aos seus resultados.`} A resposta não chega por aqui.`,async send(t,i){if(u)return`busy`;let c=t.slice(0,500);if(!/[^\s\p{C}]/u.test(c))return`empty`;let l=n.sender(),{tried:p}=d(),m=p?.text===c&&p.code===l.code?p.id:dc();f({text:c,tried:{text:c,id:m,code:l.code}});let h=JSON.stringify({v:1,id:m,...l,release:r,...l.linked?i:{place:null,next:null},text:c});u=!0;let g;try{let t=s?204:await Promise.race([a(new URL(`mensagens`,e).href,h),new Promise(e=>{g=setTimeout(e,o,0)})]);return t===204?(d().text===c&&f({text:``}),`sent`):t===409?`limit`:`failed`}catch{return`failed`}finally{clearTimeout(g),u=!1}}}}var yc={x:.73,z:10.55},bc=e=>e.wonAt!==null||e.skins.length>0,xc=e=>bc(e)&&C(e.player,yc)<1.6,Sc=(e,t)=>t===``||e.skins.includes(t);function Cc(e,t){let[n]=[...l].sort((t,n)=>e.mats[t]-e.mats[n]),r=t.mats-e.mats[n];return r>0?{mat:n,amount:r}:null}var wc=e=>vs.some(t=>!e.skins.includes(t.id));function Tc(e){let t=ur[e.bought];return[...t?[{key:`buy:${t.name}`,icon:t.icon,big:!0,x:t.x,z:t.z}]:[],...hi(e)?L.map(e=>({key:`level:${e}`,icon:he[e].icon,big:!1,x:he[e].x,z:he[e].z})):[],...bc(e)?[{key:`skins`,icon:`coat`,big:!1,x:yc.x,z:yc.z}]:[]]}var Ec=e=>Tc(e).filter(e=>e.key.startsWith(`level:`)).map(e=>e.key),el={side:72,flat:96},tl={side:56,flat:104},nl=(e,t,n)=>Math.min(n,Math.max(t,e));function rl(e,t,n,r=null){let i=new Map;for(let{offer:r,ray:a}of e){let e=(a.x<0?t.x-n.left:n.right-t.x)/Math.abs(a.x||1e-6),o=(a.y<0?t.y-n.top:n.bottom-t.y)/Math.abs(a.y||1e-6),s=e<=o?a.x<0?`left`:`right`:a.y<0?`top`:`bottom`,c=e<=o?t.y+a.y*e:t.x+a.x*o;i.set(s,[...i.get(s)??[],{offer:r,at:c}])}return[...i].map(([e,t])=>{let i=t.find(e=>e.offer.big)??t[0],a=e===`left`||e===`right`,[o,s]=a?[n.top+el.side,n.bottom-el.side]:[n.left+el.flat,n.right-el.flat],c=nl(i.at,o,s);if(r){let[t,i]=a?[r.y,Math.abs(r.x-n[e])]:[r.x,Math.abs(r.y-n[e])],l=a?tl.side:tl.flat;if(i<110&&Math.abs(t-c)<l){let e=t+(c>=t?l:-l);c=e>=o&&e<=s?e:t+(c>=t?-l:l)}}return{side:e,at:c,icon:i.offer.icon,more:t.length-1,big:i.offer.big}})}var il=5,al=`survivor:jogo`,ol=al,sl=()=>({game:ra(),days:[],visits:0,sawEnd:!1,afterEnd:0,lastActive:null,awayMoney:0,progressOpens:0,progressTime:0,supportTaps:0,supportSeen:0,supportAsks:0,frames:Ts(),seen:[],pin:``});function cl(e,t){return t===null?e===null||Number.isFinite(e):typeof t==`number`?Number.isFinite(e):Array.isArray(t)?Array.isArray(e)?t.length===0||e.length===t.length&&e.every((e,n)=>cl(e,t[n])):!1:typeof t==`object`?typeof e!=`object`||!e||Array.isArray(e)?!1:Object.entries(t).every(([t,n])=>cl(e[t],n)):typeof e==typeof t}function ll(e,t){return e.bought>t?(e.bought++,!0):(e.bought===t&&(e.money+=e.paid,e.spent-=e.paid,e.paid=0),!1)}function ul(e,t){if(t===void 0||typeof e==`number`&&!Number.isFinite(t))return e;if(e===null)return Number.isFinite(t)?t:null;if(typeof e!=`object`&&typeof t!=typeof e)return e;let n=e=>typeof e==`object`&&!!e&&!Array.isArray(e);return n(e)?n(t)?{...t,...Object.fromEntries(Object.entries(e).map(([e,n])=>[e,ul(n,t[e])]))}:e:t}var dl=e=>O(e)||e===`log`||e===`fish`||e===`meat`;function fl(e){var t,n,r,i,o,s,c,u,d,f;if(!e)return null;let p=JSON.parse(e);if(p?.version===1&&(p=(t=p,n=sl().game,r={...n,...t.game,clocks:{...n.clocks,...t.game?.clocks},wonAt:null},Tr(r)&&(r.woodsAt=r.time),{...t,version:2,game:r,sawEnd:!1,afterEnd:0})),p?.version===2&&(p=(i=p,o=sl().game,s={...o,...i.game,clocks:{...o.clocks,...i.game?.clocks}},ll(s,9)&&(s.davi.phase=`working`),{...i,version:3,game:s})),p?.version===3&&(p=(c=p,u={...sl().game,...c.game},u.drops=u.drops.map(e=>({...e,item:`log`})),ll(u,8),{...c,version:4,game:u})),p?.version===4&&(p=(d=p,f={...sl().game,...d.game},f.earned=f.soldLogs*hn.log+f.soldFish*hn.fish+f.soldMeat*hn.meat+f.chests*hn.chest,f.moneyBy={nina:f.soldByNina*hn.log,teo:f.soldByTeo*hn.meat,davi:f.soldByDavi*hn.fish},{...d,version:5,game:f})),p?.version===il&&p.game&&(p.game=function(e){let t=sl().game,n={...e};for(let r of`clocks.levels.levelPaid.moneyBy.reserve.tiers.crew.mats.flame.ores.smith.faints.mineAt.mineEnteredAt.smithAt.crates.captain.sinks.shipAt.shipEnteredAt.captainAt.tamer.bites.valleyAt.valleyEnteredAt.tamerAt.stock.freezes.peakAt.peakEnteredAt.wonLevels.mail`.split(`.`))Object.assign(n,{[r]:ul(t[r],e[r])});let r=e=>cl(e,{hp:0,back:0});for(let e of[`ores`,`crates`,`racks`])Array.isArray(n[e])&&n[e].length===t[e].length&&n[e].every(r)||(n[e]=t[e]);for(let e of[`ores`,`crates`,`racks`])n[e].forEach((n,r)=>{n.hp=Math.min(n.hp,t[e][r].hp),n.back=Math.min(n.back,60)});for(let e of[`smith`,`captain`,`tamer`])[`lost`,`following`,`working`].includes(n[e].phase)||Object.assign(n,{[e]:t[e]});n.clocks.stand=0,n.mail=function(e){let t=(e,t)=>Number.isInteger(e)&&e>=t,n=e=>t(e,-1)&&e<yo.length;if(!(t(e.opened,0)&&n(e.spot)&&n(e.last)&&(e.takenAt===null||Number.isFinite(e.takenAt))&&e.searched>=0))return ra().mail;let r=Math.min(e.opened,_o.length),i=_o.length-1;return Array.isArray(e.letters)&&e.letters.length===r&&new Set(e.letters).size===r&&e.letters.every((e,n)=>t(e,0)&&e<=i&&e===0==(n===0)&&e===i==(n===i))?e:{...e,letters:Array.from({length:r},(e,t)=>t)}}(n.mail),n.skins=Array.isArray(e.skins)?[...new Set(e.skins.filter(e=>typeof e==`string`&&e!==``))]:[],n.skin=n.skins.includes(e.skin)&&vs.some(t=>t.id===e.skin)?e.skin:``,n.ice=t.ice,n.wolves=t.wolves,n.storm=n.cold=0;for(let e of[`log`,`fish`,`meat`])n.stock[e]=Math.max(0,Math.floor(n.stock[e]));Array.isArray(n.posts)&&n.posts.length===t.posts.length&&n.posts.every(Number.isFinite)||(n.posts=t.posts),n.posts=n.posts.map(e=>Math.min(75,Math.max(0,e))),l.includes(n.captain.load)||(n.captain.load=null);let i=(e,t)=>Math.max(t,Math.floor(e));for(let e of L)n.tiers[e]=i(n.tiers[e],1);for(let e of m)n.crew[e]=i(n.crew[e],1);for(let e of l)n.mats[e]=i(n.mats[e],0);n.flame=Math.min(t.flame,Math.max(0,n.flame));for(let e of L)n.levels[e]=Math.min(gi(n,e),Math.max(1,Math.floor(n.levels[e]))),n.levelPaid[e]=Math.min(a(e,n.levels[e])-1,Math.max(0,n.levelPaid[e]));return n.reserve.left=Math.min(t.reserve.left,Math.max(0,n.reserve.left)),Number.isFinite(n.reserve.played)||(n.reserve.played=null),Number.isFinite(n.earned)||(n.earned=n.money+n.pile+n.spent),n}(p.game),p.game.wonAt!==null&&!ai(p.game)&&(Object.assign(p,{sawEnd:!1,afterEnd:0}),p.game.wonAt=p.game.wonLevels=null)),p){Number.isFinite(p.lastActive)||(p.lastActive=null);for(let e of[`awayMoney`,`progressOpens`,`progressTime`,`supportTaps`,`supportSeen`,`supportAsks`])Number.isFinite(p[e])||(p[e]=0)}p&&!(cl(p.frames,Ts())&&Object.values(p.frames).every(e=>[...e.time,...e.count].every(e=>e>=0&&e<1e12)))&&(p.frames=Ts()),p&&typeof p.pin!=`string`&&(p.pin=``);let h=Array.isArray(p?.seen)&&p.seen.every(e=>typeof e==`string`);if(p&&!h&&(p.seen=[]),p?.version!==il||!cl(p,sl()))return null;let{game:g,days:_,visits:v,sawEnd:y,afterEnd:b,lastActive:x,awayMoney:S,progressOpens:C,progressTime:w,supportTaps:T,supportSeen:E,supportAsks:D,frames:O,seen:k,pin:A}=p,j={id:0,x:0,z:0,item:``},M=g.bag.every(dl)&&g.sacks.every(e=>cl(e,{x:0,z:0,items:[]})&&e.items.every(dl))&&g.drops.every(e=>cl(e,j)&&dl(e.item))&&[g.nina,g.teo,g.davi].every(e=>[`lost`,`following`,`working`].includes(e.phase))&&[`none`,`ground`,`carried`].includes(g.chest.phase)&&[g.parts,g.chests,g.chest.count].every(e=>Number.isInteger(e)&&e>=0)&&[`roam`,`alert`,`chase`].includes(g.bear.mode)&&g.bear.stop in yr&&Number.isInteger(g.bought)&&g.bought>=0&&g.bought<=ur.length&&g.paid>=0&&g.paid<(ur[g.bought]?.cost??1)&&[`lost`,`following`,`working`].includes(g.smith.phase)&&[`lost`,`following`,`working`].includes(g.captain.phase)&&[`lost`,`following`,`working`].includes(g.tamer.phase)&&g.money>=0&&g.pile>=0&&_.every(e=>typeof e==`string`);return M&&ra().trees.forEach(({x:e,z:t,size:n},r)=>Object.assign(g.trees[r],{x:e,z:t,size:n})),M?{game:g,days:_,visits:v,sawEnd:y,afterEnd:b,lastActive:x,awayMoney:S,progressOpens:C,progressTime:w,supportTaps:T,supportSeen:E,supportAsks:D,frames:O,seen:h?k:Ec(g),pin:A}:null}var pl=e=>JSON.stringify({version:il,...e});function ml(e){try{return fl(e)}catch{return null}}function hl(e,t=()=>new Date){let n=!1,r=null;function i(){try{return e.getItem(ol)!==r}catch{return!1}}function a(e){let n=t(),r=[n.getFullYear(),n.getMonth()+1,n.getDate()].map(e=>String(e).padStart(2,`0`)).join(`-`);e.days.includes(r)||e.days.push(r)}return{played:a,stale:i,load(){let t=null;try{r=e.getItem(ol),t=fl(r)}catch{}return t??=sl(),a(t),t.visits++,t},store(t){if(n||i())return!1;let a=pl(t);try{return e.setItem(ol,a),e.getItem(ol)===a&&(r=a,!0)}catch{return!1}},wipe(){n=!0;try{e.removeItem(ol)}catch{}}}}var gl=`survivor:conta`,_l=()=>({owner:``,rev:-1,mark:``,epoch:0,sent:[],keep:!1,outbox:[],todo:{},email:``}),vl=(e=dc())=>({..._l(),device:e,secret:``,key:``,news:!1,kept:[],at:0,open:``,first:!1,prev:null,left:[],erasing:!1}),yl=({owner:e,rev:t,mark:n,epoch:r,sent:i,keep:a,outbox:o,todo:s,email:c})=>({owner:e,rev:t,mark:n,epoch:r,sent:i,keep:a,outbox:o,todo:s,email:c}),bl=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function xl(e){let t;try{t=JSON.parse(e??`null`)}catch{return null}if(!bl(t))return null;let n=vl();return Object.keys(n).every(e=>{let r=t[e];return e===`prev`?r===null||bl(r):Array.isArray(n[e])?Array.isArray(r)&&r.every(bl):bl(n[e])?bl(r):typeof r==typeof n[e]})?t:null}async function Sl(e,t,n){let r=await fetch(e,{method:`POST`,body:t,keepalive:n,credentials:`omit`,referrerPolicy:`no-referrer`,...n?{}:{signal:AbortSignal.timeout(1e4)}});return{status:r.status,body:await r.json().catch(()=>null)}}async function Cl(e){return[...new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e)))].map(e=>e.toString(16).padStart(2,`0`)).join(``)}var wl=e=>ui(e.game)>0||e.game.bought>0,Tl=e=>{let t=e===null?null:ml(e);return e===null||t!==null&&!wl(t)},El=({game:e,lastActive:t})=>({bought:e.bought,money:e.money,time:e.time,last:t});function eu(e=`Apagar e recomeçar`){let t=1/0,n=!0,r=1/0;return{open(){t=5,r=1/0},close(){t=1/0},front(e){n=e},tick(e){r+=e,n&&(t=Math.max(0,t-e))},ready:()=>t<=0,tap(){let e=t<=0&&r>=1.5;return r=0,e},label:()=>`${e}${t>0?` (${Math.ceil(Math.min(t,5))})`:``}`}}var tu=e=>e.length>1?`${e.slice(0,-1).join(`, `)} e ${e.at(-1)}`:e[0],nu=e=>document.getElementById(e),ru=(e,t)=>{e.textContent!==t&&(e.textContent=t)},iu=(e,t,n)=>`${e} ${e===1?t:n}`;function au(e){let t=Math.floor(e/60);return t<60?`${t} min`:`${Math.floor(t/60)}h${String(t%60).padStart(2,`0`)}`}function ou(e){let t=Math.floor(Math.max(0,e)/6e4);if(t<1)return`agora`;if(t<60)return`há ${iu(t,`minuto`,`minutos`)}`;let n=Math.floor(t/60);return n<24?`há ${iu(n,`hora`,`horas`)}`:`há ${iu(Math.floor(n/24),`dia`,`dias`)}`}function su(e,t){return e.linked?[`Minha conta`,e.waiting?`Conferindo…`:{offline:`Sem conexão: o jogo salva depois`,update:`Atualize o jogo para salvar`,refused:`Não deu para salvar na conta`,choice:`Há dois jogos: escolha um`,foreign:`Falta uma resposta sua`}[e.state]??(e.at?`Salvo ${ou(t-e.at)}`:`Conferindo…`)]:e.ended?[`Entrar de novo`,`Sua sessão terminou`]:[`Salvar na minha conta`,``]}var cu={"gave-up":`Você não entrou. Seu jogo continua salvo neste aparelho.`,unavailable:`A conta ainda não está disponível. Seu jogo continua salvo neste aparelho.`,failed:`Não deu para entrar. Seu jogo continua salvo neste aparelho.`},lu={offline:`Não deu para falar com a sua conta. Tente de novo com internet.`,choice:`Antes, escolha entre os dois jogos, na pausa.`,foreign:`Antes, responda à pergunta da pausa.`,ended:`Sua sessão terminou. Entre de novo.`,update:`Antes, atualize o jogo.`,refused:`Não deu para salvar. O jogo deste aparelho continua como estava.`,broken:`Este jogo não abre nesta versão. Ele continua guardado.`,later:`Tente de novo.`};function uu({ended:e},t){return e?[`Entre de novo`,`Seu jogo volta a ser salvo na conta.`]:t?[`Entre na sua conta`,`Seu jogo continua de onde parou.`]:[`Salve seu jogo`,`Entre e continue em qualquer aparelho.`]}function du({account:e,pretend:t,store:n,reload:r,changed:i}){let a=e.active||t,o=nu(`account`),s=nu(`games`),c=nu(`sure`),l=e=>ru(nu(`account-status`),e);function u(e,t,n=``){let r=Object.assign(document.createElement(`button`),{type:`button`,className:n,textContent:e});return r.addEventListener(`click`,t),r}function d(e,t,n){let r=document.createElement(`li`),i=document.createElement(`span`);i.className=`sr`,i.textContent=`${t}: `;let a=document.createElement(`span`);return a.append(i,n),r.append(us(e),a),r}let f=eu(`Apagar minha conta`),p=!1;function m(){p&&ru(nu(`sure-yes`),f.label()),nu(`sure-yes`).setAttribute(`aria-disabled`,String(p&&!f.ready()))}function h(e,t,n,r,i=!1){return ru(nu(`sure-title`),e),nu(`sure-text`).replaceChildren(...t.map(e=>Object.assign(document.createElement(`p`),{textContent:e}))),ru(nu(`sure-yes`),n),ru(nu(`sure-no`),r),nu(`sure-yes`).className=i?`danger-button`:`primary`,nu(`sure-no`).className=i?`primary`:``,nu(`sure-no`).parentElement.append(...i?[nu(`sure-no`),nu(`sure-yes`)]:[nu(`sure-yes`),nu(`sure-no`)]),c.returnValue=``,p=i,i&&f.open(),m(),c.showModal(),nu(i?`sure-no`:`sure-yes`).focus(),new Promise(e=>c.addEventListener(`close`,()=>e(c.returnValue===`yes`),{once:!0}))}function g(){let[t,n]=su(e.me(),Date.now());nu(`account-card`).hidden=!a,ru(nu(`card-title`),t),ru(nu(`card-note`),n),o.open&&v()}let _=!1;function v(){let t=e.me();nu(`account-out`).hidden=t.linked,nu(`account-in`).hidden=!t.linked,o.classList.toggle(`login`,!t.linked);let[n,r]=uu(t,nu(`hello`).open);ru(nu(`account-title`),t.linked?`Minha conta`:n),ru(nu(`account-lead`),r);for(let e of[`google`,`close-account`,`account-leave`,`account-erase`])nu(e).setAttribute(`aria-disabled`,String(_));nu(`account-tried`).hidden=!t.tried,ru(nu(`account-mail`),t.email),ru(nu(`account-saved`),su(t,Date.now())[1]),nu(`kept-games`).hidden=t.kept.length===0;let i=JSON.stringify([t.kept,_]);nu(`kept-games-list`).dataset.drawn!==i&&(nu(`kept-games-list`).dataset.drawn=i,nu(`kept-games-list`).replaceChildren(...t.kept.map(e=>{let t=document.createElement(`li`),n=document.createElement(`span`),r=document.createElement(`small`),i=e.tempo===null?`Jogo guardado`:`${iu(e.compras??0,`compra`,`compras`)}, ${au(e.tempo)} de jogo`;r.textContent=function(e,t){let n=Math.ceil((Date.parse(e)-t)/864e5);return n>1?`some em ${n} dias`:`some em menos de 1 dia`}(e.someEm,Date.now()),n.append(i,r);let a=u(`Recuperar`,()=>void S(e.id));return a.setAttribute(`aria-label`,`Recuperar: ${i}`),a.setAttribute(`aria-disabled`,String(_)),t.append(n,a),t})))}async function y(e,t){if(_)return null;_=!0,l(t),v();let n=await e().catch(()=>`offline`);return _=!1,l(n===`ok`||n===`replaced`?``:lu[n]??``),g(),i(),n===`replaced`&&r(),n}function b(e=``){l(e),o.open||o.showModal(),v(),o.scrollTop=0}function x(){return n()?!0:(l(`Este navegador não está guardando o jogo de agora. Nada mudou.`),!1)}async function S(t){!_&&await h(`Recuperar este jogo?`,[`O jogo de agora fica guardado no lugar dele por até 30 dias.`],`Recuperar`,`Voltar`)&&x()&&await y(()=>e.recover(t),`Recuperando…`)}function C(t,n,r){let i=document.createElement(`section`),a=Object.assign(document.createElement(`h2`),{textContent:t,id:`game-${r}`}),o=document.createElement(`ul`);o.append(d(`progress`,`Compras`,`${n.bought} de ${ur.length} compras`),d(`money`,`Dinheiro`,`$${pn(n.money)}`),d(`clock`,`Tempo de jogo`,au(n.time)));let c=Object.assign(document.createElement(`p`),{textContent:n.last===null?``:`Última vez: ${ou(Date.now()-n.last)}`}),l=u(`Continuar este`,async()=>{if(_)return;s.close();let t=await y(()=>e.choose(r),``);t&&E(t)});return l.setAttribute(`aria-describedby`,a.id),i.append(a,o,c,l),i}function w(){let t=e.conflict();t&&!s.open&&(nu(`games-list`).replaceChildren(C(`Neste aparelho`,t.device,`device`),C(`Na sua conta`,t.account,`account`)),nu(`games-full`).hidden=!e.me().full,s.showModal(),s.scrollTop=0,nu(`games-title`).focus())}async function T(){if(c.open)return;let t=await h(`Usar este jogo também nesta conta?`,[`O jogo deste aparelho é de outra conta. Se não quiser usar, você sai desta conta, e o jogo continua como estava.`],`Usar este jogo`,`Não usar e sair`);if(!t&&c.returnValue!==`no`)return;let n=await y(t?e.useHere:e.refuse,``);n&&E(n)}nu(`google`).addEventListener(`click`,async()=>{if(_)return;if(t&&!e.active)return l(`Esta é uma prévia: aqui ninguém entra.`);_=!0,l(`Abrindo o Google…`);let r=await e.begin();if(_=!1,!n())return l(`Este navegador não está guardando o jogo. Sem isso, não dá para entrar.`);location.assign(r)}),addEventListener(`pageshow`,e=>{e.persisted&&(_=!1,l(``),g())}),nu(`account-leave`).addEventListener(`click`,async()=>{!_&&await h(`Sair deste aparelho?`,[`Seu jogo fica salvo na conta. Este aparelho recomeça do zero.`],`Sair`,`Voltar`)&&x()&&await y(e.leave,`Salvando o jogo antes de sair…`)===`ok`&&r()}),nu(`account-erase`).addEventListener(`click`,async()=>{!_&&await h(`Apagar sua conta?`,[`Apagamos seu nome, seu e-mail e os jogos salvos na conta. O jogo deste aparelho continua aqui.`,`Seus resultados e mensagens ficam, com o apelido, mas sem ligação com a conta. Cópias de segurança antigas ainda podem ter seus dados.`],`Apagar minha conta`,`Manter minha conta`,!0)&&await y(e.erase,`Apagando…`)===`ok`&&l(`Conta apagada. O jogo deste aparelho continua aqui.`)}),nu(`close-account`).addEventListener(`click`,()=>{_||o.close()}),o.addEventListener(`cancel`,e=>{_&&e.preventDefault()}),nu(`account-card`).addEventListener(`click`,()=>{let{state:t}=e.me();t===`choice`&&e.conflict()?w():t===`foreign`?T():b()}),nu(`games-later`).addEventListener(`click`,()=>s.close()),nu(`sure-yes`).addEventListener(`click`,()=>{(!p||f.tap())&&c.close(`yes`)}),nu(`sure-no`).addEventListener(`click`,()=>c.close(`no`));function E(e){g(),i(),e===`replaced`?r():o.open||_||(e===`choice`?w():e===`foreign`&&T())}return{shown:a,open:b,refresh:g,settled:E,tick(e){c.open&&p&&(f.tick(e),m())},front:e=>f.front(e),above:()=>o.open||s.open||c.open,arrived(e){let t=cu[e];t?b(t):E(e)},dialogs:[o,s,c]}}var fu={captain:10,tamer:15},pu={iron:`ferro`,gear:`engrenagens`,pelt:`peles`},mu=[`chop`,`fish`,`hunt`,`shoot`,`pick`,`sell`,`cash`,`dig`,`store`,`stock`],hu=[`dig`,`store`],gu=[`stock`],_u={sell:[`sell`,`cash`],explore:[],escort:[],regain:[],chest:[],run:[],ore:hu},vu=[`lift`,`deliver`],yu=[`pay`,`buy`,`level`,`open`,`found`,`hire`,`regain`,`caught`,`forge`,`faint`],bu=[`run`,`escort`,`explore`,`regain`];function xu(e=!1){let t=e?5:0,n=0,r=0,i=null,a=null,o=!1;return(e,s,c,l=!1)=>{let u=function(e){let{kind:t,text:n,target:r}=ga(e);return{kind:t,text:n,target:r&&(e.bear.mode!==`roam`&&la(e.player)?r:oa(e.player,r))}}(e);n+=c,t=s.some(e=>e.type===`open`||e.type===`found`)?5:Math.max(0,t-c);let d=a?a.kind===`cash`?[`cash`]:a.kind===`chest`?vu:a.kind===`ore`?hu:a.kind===`gather`?gu:[]:[...vu,..._u[i??u.kind]??mu],p=s.some(e=>!(`by`in e&&e.by)&&(d.includes(e.type)||yu.includes(e.type)));i=u.kind,a=function(e){let{buy:t,cash:n}=Su(e),r=Ei(e);if(t&&r)return{kind:`buy`,text:`O dinheiro já dá para: ${r.name}`,target:oa(e.player,r)};if(n)return{kind:`cash`,text:`Tem dinheiro na barraca`,target:oa(e.player,ir)};let i=r&&vi(e,r);if(i&&e.money+e.pile>=r.cost-r.paid){let{has:t,home:n}=fa[i.mat];return{kind:`ore`,text:`${r.name} pede mais ${f(i.mat,mn(i.amount))}. ${t}`,target:oa(e.player,n)}}let a=r&&!i?bi(e,r):null;if(a&&e.money+e.pile>=r.cost-r.paid){let t=ma[a.good].find(e);return{kind:`gather`,text:`${r.name} pede mais ${ha(a.good,a.amount)}. ${t?`A barraca guarda o que você levar`:`Daqui a pouco tem mais`}`,target:t&&oa(e.player,t)}}return!r||!ta(e)||e.chest.phase!==`ground`||e.money+e.pile<r.cost-r.paid?null:{kind:`chest`,text:`${r.name} pede uma peça. Os baús da floresta têm`,target:oa(e.player,e.chest)}}(e);let m=Math.min(e.quiet,n);if(r=p||m>6||r>48?0:r+c,a&&u.kind===`escort`&&(r=Math.min(r,40)),!(o=u.kind===`run`||t>0||r>40||m>(o?1:6)))return null;if(l)return u.kind===`run`||u.kind===`wait`&&sa(e.player)===`peak`?u:null;if(a&&r>40&&!bu.includes(u.kind))return a;if(u.target||u.kind!==`free`)return u;let h=function(e){let{buy:t,cash:n}=Su(e),r=(t,n)=>Math.hypot(t.x-e.player.x,t.z-e.player.z)-Math.hypot(n.x-e.player.x,n.z-e.player.z);return t?Ei(e):n?ir:e.chest.phase===`ground`?e.chest:wr(e)&&e.holes.filter(e=>e.fish>0).sort(r)[0]||(e.trees.filter(e=>e.hp>0).sort(r)[0]??null)}(e);return{...u,target:h&&oa(e.player,h)}}}function Su(e){let t=Ei(e),n=t?t.cost-t.paid:1/0,r=e.money>=n&&!xi(e,t);return{sell:ea(e)<=0||e.nina.phase===`following`||e.teo.phase===`following`||e.captain.phase===`following`||e.tamer.phase===`following`,buy:r,big:r&&!t?.attr&&!t?.forge,cash:!r&&e.pile>0&&e.money+e.pile>=n&&!xi(e,t)}}function Cu(e,t){let{cost:n,paid:r}=Ti(e,t);return hi(e)&&e.levels[t]<gi(e,t)&&e.money>=n-r}function wu(e,t,n){let r=(e,n)=>`${e}: $${pn(o(n,t))} → $${pn(o(n,t+1))}`;if(e===`axe`)return r(`Tora`,hn.log);if(e===`rod`)return r(`Peixe`,hn.fish);if(e===`hunt`)return r(`Carne`,hn.meat);let i=Sr(n);return e===`pack`?`Carrega ${i.capacity} → ${i.capacity+s(t+1)-s(t)}`:`Anda ${((c(t+1)-c(t))/(7.4+c(t))*100).toLocaleString(`pt-BR`,{maximumSignificantDigits:2})}% mais rápido`}var Tu={log:`as toras`,fish:`os peixes`,meat:`a carne`},Eu=e=>hi(e)&&po(e)<1?`Pare aqui para comprar`:``;function ed(e){let t=fo(e);if(t){let n=e.levels[t];if(n>=gi(e,t))return{title:`${he[t].name} nível ${n}`,...function(e,t){let n=Si(e,{attr:t});return Er(e)?e.smith.phase===`working`?_i(e,n.mat)?{effect:`O Ferreiro abre os próximos`,need:`Leve ${f(n.mat,mn(n.amount))} e $${mn(n.money)}`}:{effect:`É o máximo por enquanto`,need:``}:{effect:`Alguém na mina sabe forjar`,need:``}:{effect:`É o máximo por enquanto`,need:``}}(e,t)};let{cost:r,paid:i}=Ti(e,t),a=r-i-e.money;return{title:`${he[t].name} nível ${n+1}`,effect:wu(t,n,e),need:a>0?`Faltam $${mn(a)}`:Eu(e)}}let n=ur[e.bought];if(!n||!ho(e))return null;let r=(n.parts??0)-e.parts,i=n.cost-e.paid-e.money,a=bi(e,n),o=a&&e.bag.includes(a.good),s=[...l.filter(t=>(n.needs?.[t]??0)>e.mats[t]).map(t=>f(t,mn(n.needs[t]-e.mats[t]))),...a&&!o?[`${ha(a.good,a.amount)} na barraca`]:[],...r>0?[r>1?`${r} peças dos baús`:`1 peça dos baús`]:[]];i>0&&(n.goods||s.length===0)&&s.push(`$${mn(i)}`);let c=s[0]?.startsWith(`1 `)?`Falta`:`Faltam`,u=s.length>1?`${s.slice(0,-1).join(`, `)} e ${s.at(-1)}`:s[0],d=o?`Leve ${Tu[a.good]} à barraca${u?`. Falta também: ${u}`:``}`:s.length>1?`Falta: ${u}`:s.length?`${c} ${s[0]}`:Eu(e);return{title:n.name,effect:n.promise??n.effect,need:d}}var td={base:`na base`,lake:`no lago, à esquerda da base`,woods:`na floresta escura, à direita da base`,mine:`na mina, acima da base`,ship:`no navio, depois do lago`,valley:`no vale dos lobos, depois da floresta`,peak:`no alto da montanha, acima do lago`},nd=`Com o Ferreiro, na entrada da mina, acima da base`,rd=e=>`Pague no círculo, ${td[sa(e)]}`,id=Math.atan2(4.5,10.5),ad=(e,t)=>sa(t)===sa(e.player)?`${function(e,t){let[n,r]=[t.x-e.x,t.z-e.z],i=n*Math.cos(id)-r*Math.sin(id),a=n*Math.sin(id)+r*Math.cos(id),o=Math.max(Math.abs(i),Math.abs(a));return[Math.abs(a)>o*.4&&(a<0?`acima`:`abaixo`),Math.abs(i)>o*.4&&(i<0?`à esquerda`:`à direita`)].filter(Boolean).join(` e `)}(e.player,t)||`bem perto`} de você`:td[sa(t)],od=`à barraca, na base`,sd={iron:`aos lampiões, na entrada da mina`,gear:`à margem firme, na entrada do navio`,pelt:`ao acampamento, na entrada do vale`},cd=(e,t)=>e.bag.filter(e=>e===t).length,ld={iron:`Quebre os veios da mina, acima da base`,gear:`Abra as caixas do navio, depois do lago`,pelt:`Pegue nos varais do vale dos lobos, depois da floresta`},ud={log:{name:`Lenha`,many:`Toras`,from:`Corte as árvores da base`,known:()=>!0},fish:{name:`Peixe`,many:`Peixes`,from:`Pesque no lago, à esquerda da base`,known:wr},meat:{name:`Carne`,many:`Carnes`,from:`Cace na floresta escura, à direita da base`,known:Tr}},dd=e=>e[0].toUpperCase()+e.slice(1);function fd(e,t,n,r,i){let a=r-n,o=a<=0;return{icon:e,name:t,have:n,amount:r,ok:o,where:o?``:`${a===1?`Falta`:`Faltam`} ${e===`money`?`$`:``}${mn(a)}. ${i}`}}function pd(e,t){let n=`Tem $${pn(e.pile)} esperando na barraca`,r=e.pile>=t-e.money?n:`Venda o que colher na barraca${e.pile>0?`. ${n}`:``}`;return fd(`money`,`Dinheiro`,e.money,t,r)}function md(e,t,n){let r=cd(e,t);return fd(t,dd(u[t]),e.mats[t],n,r>0?`Você tem ${r} na mochila: leve ${sd[t]}`:ld[t])}var hd=e=>({...e,ready:e.needs.every(e=>e.ok),warn:``}),gd=e=>Tr(e)&&(e.teo.phase===`working`||e.chests>0);function _d(e){let t=ur[e.bought];return t?hd({pin:`buy:${t.name}`,icon:t.icon,title:t.name,effect:t.promise??t.effect,where:rd(t),needs:[pd(e,t.cost-e.paid),...t.parts?[function(e,t){let n=e.chest.phase===`carried`?`Você tem um baú nas costas: leve ${od}`:e.chest.phase===`none`?`Outro baú aparece logo na floresta escura, à direita da base`:`Leve à barraca um baú da floresta escura, à direita da base`;return fd(`part`,`Peças de baú`,e.parts,t,n)}(e,t.parts)]:[],...l.filter(e=>t.needs?.[e]).map(n=>md(e,n,t.needs[n])),...yi.filter(e=>t.goods?.[e]).map(n=>function(e,t,n){let r=cd(e,t);return fd(t,ud[t].many,e.stock[t],n,r>0?`Você tem ${r} na mochila: leve ${od}`:`${ud[t].from}, e leve você mesmo à barraca`)}(e,n,t.goods[n]))]}):null}function vd(e,t){if(!hi(e)||e.levels[t]>=gi(e,t))return null;let n=Ti(e,t);return hd({pin:`level:${t}:${e.levels[t]+1}`,icon:he[t].icon,title:n.name,effect:wu(t,e.levels[t],e),where:rd(n),needs:[pd(e,n.cost-n.paid)]})}function yd(e,t){let{mat:n,amount:r,money:i}=Si(e,t);return!Ci(e,t)||!_i(e,n)?null:hd({...`attr`in t?{pin:`forge:${t.attr}:${gi(e,t.attr)}`,icon:he[t.attr].icon,title:`${he[t.attr].name} acima do nível ${gi(e,t.attr)}`,effect:`Abre mais dez níveis`}:{pin:`crew:${t.who}:${e.crew[t.who]+1}`,icon:cs[t.who],title:`${h[t.who]} nível ${e.crew[t.who]+1}`,effect:dd(ci(e,t.who))},where:nd,needs:[pd(e,i),md(e,n,r)]})}var bd=e=>[...L.map(t=>vd(e,t)),...[...L.map(e=>({attr:e})),...m.map(e=>({who:e}))].map(t=>yd(e,t))].filter(e=>e!==null);function xd(e,t){let[n,r,i]=t.split(`:`),a=L.find(e=>e===r),o=m.find(e=>e===r),s=n===`buy`?_d(e):n===`level`&&a&&i?vd(e,a):n===`forge`&&a?yd(e,{attr:a}):n===`crew`&&o?yd(e,{who:o}):null;return s?.pin===t?s:null}var Sd=e=>_d(e)?.pin??wd(e)[0]?.pin??``;function Cd(e,t,n,r=!1){let i=[...n].reverse().find(e=>e.type===`buy`||e.type===`level`||e.type===`forge`);if(!i)return t;let a=_d(e),o=t!==``&&xd(e,t)!==null;return o&&(a||!r)?t:a?a.pin:(i.type===`level`?vd(e,i.attr):i.type===`forge`?yd(e,i):null)?.pin??(o?t:Sd(e))}function wd(e,t=``){let n=_d(e),r=n?.needs[0];return bd(e).sort((e,t)=>Number(t.ready)-Number(e.ready)||e.needs[0].amount-t.needs[0].amount).filter((e,n)=>n<2||e.pin===t).map(t=>({...t,warn:n&&r?.ok&&t.ready&&e.money-t.needs[0].amount<r.amount?`Se pagar agora, falta dinheiro para ${n.title}`:``}))}function Td(e,t){if(!Ci(e,{who:t}))return null;let n=e.crew[t],{mat:r,amount:i,money:a}=Si(e,{who:t});if(!_i(e,r))return{level:n,gain:``,needs:[],ready:!1,hidden:!0,pin:``};let o=[md(e,r,i),pd(e,a)];return{level:n,gain:ci(e,t),needs:o,ready:o.every(e=>e.ok),hidden:!1,pin:`crew:${t}:${n+1}`}}var Ed={iron:`iron`,gear:`gear`,pelt:`pelt`},ef={nina:`no lago`,teo:`na floresta`,davi:`com o Pescador`,captain:`no navio`};function tf(e,t){let n=Si(e,t),r=_i(e,n.mat),i=r?e.mats[n.mat]:0,a=Ci(e,t),o=a?{mat:n.mat,have:i,amount:n.amount,money:n.money}:null,s=a&&r&&i>=n.amount&&e.money>=n.money;if(`attr`in t){let n=e.levels[t.attr],i=gi(e,t.attr);return{name:he[t.attr].name,level:n,filled:n-(i-10),pay:o,ready:s,unknown:a&&!r,note:a?`Abre até o nível ${i+10}`:`Suba até o ${i} no círculo do chão`}}let c=e.crew[t.who];return{name:h[t.who],level:c,filled:(c-1)%10+1,pay:o,ready:s,unknown:a&&!r,note:a?dd(ci(e,t.who)):`Você ainda não encontrou: ${ef[t.who]}`}}var nf=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function rf(e,t,...n){let r=document.createElement(e);return r.className=t,r.append(...n),r}var af=e=>e>=1e3?pn(e):e.toLocaleString(`pt-BR`,{maximumFractionDigits:1}),of=(e,t)=>`${af(e)} ${e===1?t.slice(0,-1):t}`;function sf(e,t=180){let{ninaDamage:n,ninaBag:r,teoBag:i,daviBag:a}=Sr(e),o=t>0?function(e,t){let n=structuredClone(e);_a(n,t);let r=r=>Math.round((n.moneyBy[r]-e.moneyBy[r])*60/t);return{nina:r(`nina`),teo:r(`teo`),davi:r(`davi`)}}(e,t):{nina:0,teo:0,davi:0},s=(e,t,n,r,i)=>({label:e,value:`${af(t)} ${r}`,...t===n?{}:{was:af(n),by:i}}),c=(t,n)=>s(`Velocidade`,n*si(e,t),n,`passos/s`,e.crew[t]>1?e.tamer.phase===`working`?`Cães e Ferreiro, nível ${e.crew[t]}`:`Ferreiro, nível ${e.crew[t]}`:e.tamer.phase===`working`?`Cães da Domadora`:`Cabana`),l=(t,n=``)=>e.crew[t]>1?`Ferreiro, nível ${e.crew[t]}`:n,u=[[`nina`,`Nina`,{sold:e.soldByNina,unit:`toras`,doing:()=>e.nina.selling?e.nina.moving?`Levando lenha para a barraca`:`Vendendo na barraca`:e.nina.moving?`Indo até uma árvore`:e.trees.some(e=>e.hp>0)?`Cortando lenha`:`Esperando as árvores crescerem`,lines:[s(`Corte`,4/n,4,`golpes por árvore`,`Machado da Nina`),c(`nina`,pr.speed),s(`Carga`,r,pr.bag,`toras`,l(`nina`))]}],[`teo`,`Téo`,{sold:e.soldByTeo,unit:`carnes`,doing:()=>e.teo.selling?e.teo.moving?`Levando carne para a barraca`:`Vendendo na barraca`:e.teo.moving?`Correndo atrás de lebres`:`Esperando as lebres voltarem`,lines:[c(`teo`,mr.speed),s(`Carga`,i,mr.bag,`carnes`,l(`teo`,`Arco do Téo`))]}],[`davi`,`Davi`,{sold:e.soldByDavi,unit:`peixes`,doing:()=>e.davi.selling?e.davi.moving?`Levando peixe para a barraca`:`Vendendo na barraca`:e.davi.moving?`Indo até um buraco no gelo`:e.holes.some(e=>e.fish>0)?`Pescando`:`Esperando os peixes voltarem`,lines:[c(`davi`,hr.speed),s(`Carga`,a,hr.bag,`peixes`,l(`davi`))]}]],d=u.filter(([t])=>e[t].phase===`working`).map(([e])=>o[e]),f=Math.max(...d),p=d.length>1&&d.filter(e=>e===f).length===1;return u.map(([t,n,r])=>{let{phase:i}=e[t];if(i===`lost`)return{who:null,name:`???`,doing:`Alguém que ainda não trabalha com você.`,sold:0,unit:``,money:0,perMinute:null,best:!1,lines:[]};let a=i===`working`;return{who:t,name:n,doing:a?r.doing():`Vindo com você`,sold:r.sold,unit:r.unit,money:e.moneyBy[t],perMinute:a?o[t]:null,best:a&&p&&o[t]===f,lines:r.lines}})}var cf={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},lf=`survivor:qualidade`,uf=[{ratio:2,shadows:!0},{ratio:1.5,shadows:!0},{ratio:1,shadows:!0},{ratio:1,shadows:!1}];function df(e,t=()=>devicePixelRatio){let n=0;try{let t=Number(e.getItem(lf));uf[t]&&(n=t)}catch{}let r=Math.max(0,n-1),i=1,a=0,o=0,s=!1,c=e=>`${Math.min(t(),uf[e].ratio)} ${uf[e].shadows}`;return{get level(){return r},tick(t){let l=s&&t!==null&&t>0;if(s=t!==null,!l)return!1;let u=Math.min(t,.25);if(i>0)return i-=u,!1;if(a+=u,t>.037037037037037035&&(o+=u),a<4)return!1;let d=o>a/2;a=o=0;let f=d?uf.findIndex((e,t)=>t>r&&c(t)!==c(r)):-1;return f>0&&(r=f,i=1),function(){if(n!==r){n=r;try{e.setItem(lf,String(r))}catch{}}}(),f>0}}}var ff=1e3,pf=1001,mf=1002,hf=1003,gf=1004,_f=1005,vf=1006,yf=1007,bf=1008,xf=1009,Sf=1010,Cf=1011,wf=1012,Tf=1013,Ef=1014,ep=1015,tp=1016,np=1017,rp=1018,ip=1020,ap=35902,op=35899,sp=1021,cp=1022,lp=1023,up=1026,dp=1027,fp=1028,pp=1029,mp=1030,hp=1031,gp=1033,_p=33776,vp=33777,yp=33778,bp=33779,xp=35840,Sp=35841,Cp=35842,wp=35843,Tp=36196,Ep=37492,em=37496,tm=37488,nm=37489,rm=37490,im=37491,am=37808,om=37809,sm=37810,cm=37811,lm=37812,um=37813,dm=37814,fm=37815,pm=37816,mm=37817,hm=37818,gm=37819,_m=37820,vm=37821,ym=36492,bm=36494,xm=36495,Sm=36283,Cm=36284,wm=36285,Tm=36286,Em=2300,eh=2301,th=2302,nh=2303,rh=2400,ih=2401,ah=2402,oh=3200,sh=`srgb`,ch=`srgb-linear`,lh=`linear`,uh=`srgb`,dh=7680,fh=35044,ph=2e3;function mh(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var hh={};function gh(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _h(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=_h(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=_h(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vh(...e){let t=e.join(` `);t in hh||(hh[t]=!0,H(...e))}var yh={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bh=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xh=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Sh=Math.PI/180,Ch=180/Math.PI;function wh(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xh[e&255]+xh[e>>8&255]+xh[e>>16&255]+xh[e>>24&255]+`-`+xh[t&255]+xh[t>>8&255]+`-`+xh[t>>16&15|64]+xh[t>>24&255]+`-`+xh[n&63|128]+xh[n>>8&255]+`-`+xh[n>>16&255]+xh[n>>24&255]+xh[r&255]+xh[r>>8&255]+xh[r>>16&255]+xh[r>>24&255]).toLowerCase()}function Th(e,t,n){return Math.max(t,Math.min(n,e))}function Eh(e,t,n){return(1-n)*e+n*t}function eg(e){return 2**Math.floor(Math.log2(e))}function tg(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Th(this.x,e.x,t.x),this.y=Th(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Th(this.x,e,t),this.y=Th(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Th(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Th(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ng=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Th(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ig.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ig.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Th(this.x,e.x,t.x),this.y=Th(this.y,e.y,t.y),this.z=Th(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Th(this.x,e,t),this.y=Th(this.y,e,t),this.z=Th(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Th(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rg.copy(this).projectOnVector(e),this.sub(rg)}reflect(e){return this.sub(rg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Th(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rg=new G,ig=new ng,ag=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vh(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(og.makeScale(e,t)),this}rotate(e){return vh(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(og.makeRotation(-e)),this}translate(e,t){return vh(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(og.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},og=new ag,sg=new ag().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cg=new ag().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lg=function(){let e={enabled:!0,workingColorSpace:ch,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ug(e.r),e.g=ug(e.g),e.b=ug(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=dg(e.r),e.g=dg(e.g),e.b=dg(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lh:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ch]:{primaries:t,whitePoint:r,transfer:lh,toXYZ:sg,fromXYZ:cg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sh},outputColorSpaceConfig:{drawingBufferColorSpace:sh}},[sh]:{primaries:t,whitePoint:r,transfer:uh,toXYZ:sg,fromXYZ:cg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sh}}}),e}();function ug(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function dg(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fg,pg=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fg===void 0&&(fg=mh(`canvas`)),fg.width=e.width,fg.height=e.height;let t=fg.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fg}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mh(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ug(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ug(t[e]/255)*255):t[e]=ug(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mg=0,hg=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=wh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gg(r[t].image)):e.push(gg(r[t]))}else e=gg(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gg(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var _g=0,vg=new G,yg=class e extends bh{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pf,i=pf,a=vf,o=bf,s=lp,c=xf,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=wh(),this.name=``,this.source=new hg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ag,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vg).x}get height(){return this.source.getSize(vg).y}get depth(){return this.source.getSize(vg).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ff:e.x-=Math.floor(e.x);break;case pf:e.x=e.x<0?0:1;break;case mf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ff:e.y-=Math.floor(e.y);break;case pf:e.y=e.y<0?0:1;break;case mf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yg.DEFAULT_IMAGE=null,yg.DEFAULT_MAPPING=300,yg.DEFAULT_ANISOTROPY=1;var bg=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Th(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Th(this.x,e.x,t.x),this.y=Th(this.y,e.y,t.y),this.z=Th(this.z,e.z,t.z),this.w=Th(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Th(this.x,e,t),this.y=Th(this.y,e,t),this.z=Th(this.z,e,t),this.w=Th(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Th(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xg=class extends bh{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vf,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bg(0,0,e,t),this.scissorTest=!1,this.viewport=new bg(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yg({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vf,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hg(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sg=class extends xg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cg=class extends yg{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hf,this.minFilter=hf,this.wrapR=pf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wg=class extends yg{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hf,this.minFilter=hf,this.wrapR=pf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tg=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Eg.setFromMatrixColumn(e,0).length(),i=1/Eg.setFromMatrixColumn(e,1).length(),a=1/Eg.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t_,e,n_)}lookAt(e,t,n){let r=this.elements;return a_.subVectors(e,t),a_.lengthSq()===0&&(a_.z=1),a_.normalize(),r_.crossVectors(n,a_),r_.lengthSq()===0&&(Math.abs(n.z)===1?a_.x+=1e-4:a_.z+=1e-4,a_.normalize(),r_.crossVectors(n,a_)),r_.normalize(),i_.crossVectors(a_,r_),r[0]=r_.x,r[4]=i_.x,r[8]=a_.x,r[1]=r_.y,r[5]=i_.y,r[9]=a_.y,r[2]=r_.z,r[6]=i_.z,r[10]=a_.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Eg.set(r[0],r[1],r[2]).length(),o=Eg.set(r[4],r[5],r[6]).length(),s=Eg.set(r[8],r[9],r[10]).length();i<0&&(a=-a),e_.copy(this);let c=1/a,l=1/o,u=1/s;return e_.elements[0]*=c,e_.elements[1]*=c,e_.elements[2]*=c,e_.elements[4]*=l,e_.elements[5]*=l,e_.elements[6]*=l,e_.elements[8]*=u,e_.elements[9]*=u,e_.elements[10]*=u,t.setFromRotationMatrix(e_),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ph,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ph,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Eg=new G,e_=new Tg,t_=new G(0,0,0),n_=new G(1,1,1),r_=new G,i_=new G,a_=new G,o_=new Tg,s_=new ng,c_=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Th(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Th(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Th(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Th(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Th(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Th(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s_.setFromEuler(this),this.setFromQuaternion(s_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};c_.DEFAULT_ORDER=`XYZ`;var l_=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},u_=0,d_=new G,f_=new ng,p_=new Tg,m_=new G,h_=new G,g_=new G,__=new ng,v_=new G(1,0,0),y_=new G(0,1,0),b_=new G(0,0,1),x_={type:`added`},S_={type:`removed`},C_={type:`childadded`,child:null},w_={type:`childremoved`,child:null},T_=!0,E_=!0,e1=class e extends bh{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=wh(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new c_,r=new ng,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tg},normalMatrix:{value:new ag}}),this.matrix=new Tg,this.matrixWorld=new Tg,this.matrixAutoUpdate=T_,this.matrixWorldAutoUpdate=E_,this.matrixWorldNeedsUpdate=!1,this.layers=new l_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return f_.setFromAxisAngle(e,t),this.quaternion.multiply(f_),this}rotateOnWorldAxis(e,t){return f_.setFromAxisAngle(e,t),this.quaternion.premultiply(f_),this}rotateX(e){return this.rotateOnAxis(v_,e)}rotateY(e){return this.rotateOnAxis(y_,e)}rotateZ(e){return this.rotateOnAxis(b_,e)}translateOnAxis(e,t){return d_.copy(e).applyQuaternion(this.quaternion),this.position.add(d_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v_,e)}translateY(e){return this.translateOnAxis(y_,e)}translateZ(e){return this.translateOnAxis(b_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(p_.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?m_.copy(e):m_.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),h_.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?p_.lookAt(h_,m_,this.up):p_.lookAt(m_,h_,this.up),this.quaternion.setFromRotationMatrix(p_),r&&(p_.extractRotation(r.matrixWorld),f_.setFromRotationMatrix(p_),this.quaternion.premultiply(f_.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x_),C_.child=e,this.dispatchEvent(C_),C_.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S_),w_.child=e,this.dispatchEvent(w_),w_.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),p_.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),p_.multiply(e.parent.matrixWorld)),e.applyMatrix4(p_),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x_),C_.child=e,this.dispatchEvent(C_),C_.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h_,e,g_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h_,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),T_}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),T_=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),E_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),E_=e}};e1.DEFAULT_UP=new G(0,1,0);var K=class extends e1{constructor(){super(),this.isGroup=!0,this.type=`Group`}},t1={type:`move`},n1=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r1={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},i1={h:0,s:0,l:0},a1={h:0,s:0,l:0};function o1(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var s1=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sh){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lg.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lg.workingColorSpace){return this.r=e,this.g=t,this.b=n,lg.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lg.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=Th(t,0,1),n=Th(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=o1(i,r,e+1/3),this.g=o1(i,r,e),this.b=o1(i,r,e-1/3)}return lg.colorSpaceToWorking(this,r),this}setStyle(e,t=sh){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sh){let n=r1[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ug(e.r),this.g=ug(e.g),this.b=ug(e.b),this}copyLinearToSRGB(e){return this.r=dg(e.r),this.g=dg(e.g),this.b=dg(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sh){return lg.workingToColorSpace(c1.copy(this),e),Math.round(Th(c1.r*255,0,255))*65536+Math.round(Th(c1.g*255,0,255))*256+Math.round(Th(c1.b*255,0,255))}getHexString(e=sh){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lg.workingColorSpace){lg.workingToColorSpace(c1.copy(this),t);let n=c1.r,r=c1.g,i=c1.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=lg.workingColorSpace){return lg.workingToColorSpace(c1.copy(this),t),e.r=c1.r,e.g=c1.g,e.b=c1.b,e}getStyle(e=sh){lg.workingToColorSpace(c1.copy(this),e);let t=c1.r,n=c1.g,r=c1.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(i1),this.setHSL(i1.h+e,i1.s+t,i1.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(i1),e.getHSL(a1),i1.s===0&&(i1.h=a1.h),a1.s===0&&(a1.h=i1.h);let n=Eh(i1.h,a1.h,t),r=Eh(i1.s,a1.s,t),i=Eh(i1.l,a1.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},c1=new s1;s1.NAMES=r1;var l1=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new s1(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},u1=class extends e1{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new c_,this.environmentIntensity=1,this.environmentRotation=new c_,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},d1=new G,f1=new G,p1=new G,m1=new G,h1=new G,g1=new G,_1=new G,v1=new G,y1=new G,b1=new G,x1=new bg,S1=new bg,C1=new bg,w1=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),d1.subVectors(e,t),r.cross(d1);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){d1.subVectors(r,t),f1.subVectors(n,t),p1.subVectors(e,t);let a=d1.dot(d1),o=d1.dot(f1),s=d1.dot(p1),c=f1.dot(f1),l=f1.dot(p1),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,m1)!==null&&m1.x>=0&&m1.y>=0&&m1.x+m1.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,m1)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,m1.x),s.addScaledVector(a,m1.y),s.addScaledVector(o,m1.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return x1.setScalar(0),S1.setScalar(0),C1.setScalar(0),x1.fromBufferAttribute(e,t),S1.fromBufferAttribute(e,n),C1.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(x1,i.x),a.addScaledVector(S1,i.y),a.addScaledVector(C1,i.z),a}static isFrontFacing(e,t,n,r){return d1.subVectors(n,t),f1.subVectors(e,t),d1.cross(f1).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return d1.subVectors(this.c,this.b),f1.subVectors(this.a,this.b),d1.cross(f1).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;h1.subVectors(r,n),g1.subVectors(i,n),v1.subVectors(e,n);let s=h1.dot(v1),c=g1.dot(v1);if(s<=0&&c<=0)return t.copy(n);y1.subVectors(e,r);let l=h1.dot(y1),u=g1.dot(y1);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(h1,a);b1.subVectors(e,i);let f=h1.dot(b1),p=g1.dot(b1);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(g1,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _1.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_1,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(h1,a).addScaledVector(g1,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T1=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(e0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(e0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=e0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,e0):e0.fromBufferAttribute(r,t),e0.applyMatrix4(e.matrixWorld),this.expandByPoint(e0);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),t0.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),t0.copy(e.boundingBox)),t0.applyMatrix4(e.matrixWorld),this.union(t0)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,e0),e0.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(c0),l0.subVectors(this.max,c0),n0.subVectors(e.a,c0),r0.subVectors(e.b,c0),i0.subVectors(e.c,c0),!p0(f0,n0,r0,i0,l0)))return!1;a0.subVectors(r0,n0),o0.subVectors(i0,r0),s0.subVectors(n0,i0);let t=[0,-a0.z,a0.y,0,-o0.z,o0.y,0,-s0.z,s0.y,a0.z,0,-a0.x,o0.z,0,-o0.x,s0.z,0,-s0.x,-a0.y,a0.x,0,-o0.y,o0.x,0,-s0.y,s0.x,0];return p0(t,n0,r0,i0,l0)?(u0.crossVectors(a0,o0),t=[u0.x,u0.y,u0.z],p0(t,n0,r0,i0,l0)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,e0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(e0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(E1[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),E1[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),E1[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),E1[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),E1[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),E1[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),E1[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),E1[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(E1)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},E1=[new G,new G,new G,new G,new G,new G,new G,new G],e0=new G,t0=new T1,n0=new G,r0=new G,i0=new G,a0=new G,o0=new G,s0=new G,c0=new G,l0=new G,u0=new G,d0=new G,f0=[1,0,0,0,1,0,0,0,1];function p0(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){d0.fromArray(e,a);let o=i.x*Math.abs(d0.x)+i.y*Math.abs(d0.y)+i.z*Math.abs(d0.z),s=t.dot(d0),c=n.dot(d0),l=r.dot(d0);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var m0=new G,h0=new W,g0=0,_0=class extends bh{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=ep,this.version=0,this._normalizationScale=e===void 0?void 0:tg(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)h0.fromBufferAttribute(this,t),h0.applyMatrix3(e),this.setXY(t,h0.x,h0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)m0.fromBufferAttribute(this,t),m0.applyMatrix3(e),this.setXYZ(t,m0.x,m0.y,m0.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)m0.fromBufferAttribute(this,t),m0.applyMatrix4(e),this.setXYZ(t,m0.x,m0.y,m0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)m0.fromBufferAttribute(this,t),m0.applyNormalMatrix(e),this.setXYZ(t,m0.x,m0.y,m0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)m0.fromBufferAttribute(this,t),m0.transformDirection(e),this.setXYZ(t,m0.x,m0.y,m0.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tg(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tg(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},v0=class extends _0{constructor(e,t,n){super(new Uint16Array(e),t,n)}},y0=class extends _0{constructor(e,t,n){super(new Uint32Array(e),t,n)}},b0=class extends _0{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=new T1,S0=new G,C0=new G,w0=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?x0.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;S0.subVectors(e,this.center);let t=S0.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(S0,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(C0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(S0.copy(e.center).add(C0)),this.expandByPoint(S0.copy(e.center).sub(C0)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T0=0,E0=new Tg,ev=new e1,tv=new G,nv=new T1,rv=new T1,iv=new G,av=new G,ov=new G,sv=class e extends bh{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=wh(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?y0:v0)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ag().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return E0.makeRotationFromQuaternion(e),this.applyMatrix4(E0),this}rotateX(e){return E0.makeRotationX(e),this.applyMatrix4(E0),this}rotateY(e){return E0.makeRotationY(e),this.applyMatrix4(E0),this}rotateZ(e){return E0.makeRotationZ(e),this.applyMatrix4(E0),this}translate(e,t,n){return E0.makeTranslation(e,t,n),this.applyMatrix4(E0),this}scale(e,t,n){return E0.makeScale(e,t,n),this.applyMatrix4(E0),this}lookAt(e){return ev.lookAt(e),ev.updateMatrix(),this.applyMatrix4(ev.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tv).negate(),this.translate(tv.x,tv.y,tv.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new b0(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new T1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nv.setFromBufferAttribute(n),this.morphTargetsRelative?(av.addVectors(this.boundingBox.min,nv.min),ov.addVectors(this.boundingBox.max,nv.max),this.boundingBox.expandByPoint(av),this.boundingBox.expandByPoint(ov)):(this.boundingBox.expandByPoint(nv.min),this.boundingBox.expandByPoint(nv.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new w0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(nv.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rv.setFromBufferAttribute(n),this.morphTargetsRelative?(av.addVectors(nv.min,rv.min),ov.addVectors(nv.max,rv.max),nv.expandByPoint(av),nv.expandByPoint(ov)):(nv.expandByPoint(rv.min),nv.expandByPoint(rv.max))}nv.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)iv.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(iv));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)iv.fromBufferAttribute(a,t),o&&(tv.fromBufferAttribute(e,t),iv.add(tv)),r=Math.max(r,n.distanceToSquared(iv))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _0(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _0(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)iv.fromBufferAttribute(e,t),iv.normalize(),e.setXYZ(t,iv.x,iv.y,iv.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _0(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cv=new G,lv=new G,uv=new ag,dv=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cv.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cv),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uv.getNormalMatrix(e),r=this.coplanarPoint(cv).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fv=0,pv=class extends bh{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=wh(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new s1(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dh,this.stencilZFail=dh,this.stencilZPass=dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new s1().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new dv().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mv=new G,hv=new G,gv=new G,_v=new G,vv=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mv)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mv.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mv.copy(this.origin).addScaledVector(this.direction,t),mv.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hv.copy(e).add(t).multiplyScalar(.5),gv.copy(t).sub(e).normalize(),_v.copy(this.origin).sub(hv);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gv),o=_v.dot(this.direction),s=-_v.dot(gv),c=_v.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hv).addScaledVector(gv,d),f}intersectSphere(e,t){if(e.radius<0)return null;mv.subVectors(e.center,this.origin);let n=mv.dot(this.direction),r=mv.dot(mv)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mv)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,F=k-P*A,ae=j-ee*N,I=M-P*N,L=ae*F-I*ie,oe=ne*I-re*ae,se=ie*re-F*ne;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=te*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yv=class extends pv{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new s1(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c_,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bv=new Tg,xv=new vv,Sv=new w0,Cv=new G,wv=new G,Tv=new G,Ev=new G,ey=new G,ty=new G,ny=new G,ry=new W,iy=new W,ay=new W,oy=new bg,sy=new bg,cy=new G,ly=new G,uy=class extends e1{constructor(e=new sv,t=new yv){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sy.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(oy.fromBufferAttribute(a[e],t),o?sy.addScaledVector(oy,r):sy.addScaledVector(oy.sub(n),r))}n.add(sy)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sv.copy(n.boundingSphere),Sv.applyMatrix4(i),xv.copy(e.ray).recast(e.near),Sv.containsPoint(xv.origin)===!1&&(xv.intersectSphere(Sv,Cv)===null||xv.origin.distanceToSquared(Cv)>(e.far-e.near)**2)||(bv.copy(i).invert(),xv.copy(e.ray).applyMatrix4(bv),(n.boundingBox===null||xv.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xv)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dy(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dy(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dy(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dy(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dy(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,wv),e.getVertexAttribute(`position`,c,Tv),e.getVertexAttribute(`position`,l,Ev);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ly.copy(s),ly.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ly);return c<n.near||c>n.far?null:{distance:c,point:ly.clone(),object:e}}(e,t,n,r,wv,Tv,Ev,cy);if(u){let t=new G;w1.getBarycoord(cy,wv,Tv,Ev,t),i&&(e.getVertexAttribute(`uv`,s,ry),e.getVertexAttribute(`uv`,c,iy),e.getVertexAttribute(`uv`,l,ay),u.uv=new W().addScaledVector(ry,t.x).addScaledVector(iy,t.y).addScaledVector(ay,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ry),e.getVertexAttribute(`uv1`,c,iy),e.getVertexAttribute(`uv1`,l,ay),u.uv1=new W().addScaledVector(ry,t.x).addScaledVector(iy,t.y).addScaledVector(ay,t.z)),o&&(e.getVertexAttribute(`normal`,s,ey),e.getVertexAttribute(`normal`,c,ty),e.getVertexAttribute(`normal`,l,ny),u.normal=new G().addScaledVector(ey,t.x).addScaledVector(ty,t.y).addScaledVector(ny,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};w1.getNormal(wv,Tv,Ev,n.normal),u.face=n,u.barycoord=t}return u}var fy=class extends yg{constructor(e=null,t=1,n=1,r,i,a,o,s,c=hf,l=hf,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},py=class extends _0{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},my=new Tg,hy=new Tg,gy=[],_y=new T1,vy=new Tg,yy=new uy,by=new w0,xy=class extends uy{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new py(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new T1),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,my),_y.copy(e.boundingBox).applyMatrix4(my),this.boundingBox.union(_y)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new w0),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,my),by.copy(e.boundingSphere).applyMatrix4(my),this.boundingSphere.union(by)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yy.geometry=this.geometry,yy.material=this.material,yy.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),by.copy(this.boundingSphere),by.applyMatrix4(n),e.ray.intersectsSphere(by)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,my),hy.multiplyMatrices(n,my),yy.matrixWorld=hy,yy.raycast(e,gy);for(let e=0,n=gy.length;e<n;e++){let n=gy[e];n.instanceId=i,n.object=this,t.push(n)}gy.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new py(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fy(new Float32Array(r*this.count),r,this.count,fp,ep));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sy=new w0,Cy=new W(.5,.5),wy=new G,Ty=class{constructor(e=new dv,t=new dv,n=new dv,r=new dv,i=new dv,a=new dv){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ph,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sy.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sy.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sy)}intersectsSprite(e){return Sy.center.set(0,0,0),Sy.radius=.7071067811865476+Cy.distanceTo(e.center),Sy.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sy)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wy.x=r.normal.x>0?e.max.x:e.min.x,wy.y=r.normal.y>0?e.max.y:e.min.y,wy.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wy)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ey=new Tg,e2=class e{constructor(){this.coordinateSystem=ph,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ey.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ty),n[e].setFromProjectionMatrix(Ey,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ty),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},t2=class extends yg{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},n2=class extends yg{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},r2=class extends yg{constructor(e,t,n=Ef,r,i,a,o=hf,s=hf,c,l=up,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},i2=class extends r2{constructor(e,t=Ef,n=301,r,i,a=hf,o=hf,s,c=up){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},a2=class extends yg{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},o2=class e extends sv{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new b0(c,3)),this.setAttribute(`normal`,new b0(l,3)),this.setAttribute(`uv`,new b0(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},s2=class e extends sv{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new b0(o,3)),this.setAttribute(`normal`,new b0(s,3)),this.setAttribute(`uv`,new b0(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},c2=class e extends sv{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new b0(a,3)),this.setAttribute(`normal`,new b0(o,3)),this.setAttribute(`uv`,new b0(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},l2=class e extends sv{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new b0(u,3)),this.setAttribute(`normal`,new b0(d,3)),this.setAttribute(`uv`,new b0(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},u2=class e extends l2{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},d2=class e extends sv{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new b0(i,3)),this.setAttribute(`normal`,new b0(i.slice(),3)),this.setAttribute(`uv`,new b0(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},f2=class e extends d2{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},p2=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Tg;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Th(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Th(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},m2=class extends p2{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},h2=class extends m2{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function g2(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _2=new G,v2=new G,y2=new g2,b2=new g2,x2=new g2,S2=class extends p2{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(v2.subVectors(n[0],n[1]).add(n[0]),s=v2);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_2.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_2),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),y2.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),b2.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),x2.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(y2.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),b2.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),x2.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(y2.calc(o),b2.calc(o),x2.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C2(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function w2(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function T2(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var E2=class extends p2{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(T2(e,n.x,r.x,i.x,a.x),T2(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},e4=class extends p2{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(T2(e,n.x,r.x,i.x,a.x),T2(e,n.y,r.y,i.y,a.y),T2(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},t4=class extends p2{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},n4=class extends p2{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r4=class extends p2{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(w2(e,n.x,r.x,i.x),w2(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},i4=class extends p2{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(w2(e,n.x,r.x,i.x),w2(e,n.y,r.y,i.y),w2(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},a4=class extends p2{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(C2(a,o.x,s.x,c.x,l.x),C2(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},o4=Object.freeze({__proto__:null,ArcCurve:h2,CatmullRomCurve3:S2,CubicBezierCurve:E2,CubicBezierCurve3:e4,EllipseCurve:m2,LineCurve:t4,LineCurve3:n4,QuadraticBezierCurve:r4,QuadraticBezierCurve3:i4,SplineCurve:a4}),s4=class extends p2{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new o4[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new o4[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},c4=class extends s4{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new t4(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new r4(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new E2(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new a4([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new m2(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},l4=class extends c4{constructor(e){super(e),this.uuid=wh(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new c4().fromJSON(n))}return this}};function u4(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=d4(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=d4(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(S4(o))}i.sort(v4);for(let e=0;e<i.length;e++)n=y4(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return p4(a,o,n,s,c,l,0),o}function d4(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=o3(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=o3(i/r|0,e[i],e[i+1],a);return a&&e3(a,a.next)&&(s3(a),a=a.next),a}function f4(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(e3(n,n.next)||E4(n.prev,n,n.next)===0)){if(s3(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function p4(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=x4(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?h4(e,r,i,a):m4(e))t.push(c.i,e.i,l.i),s3(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=g4(f4(e),t),p4(e,t,n,r,i,a,2)):o===2&&_4(e,t,n,r,i,a):p4(f4(e),t,n,r,i,a,1);break}}}function m4(e){let t=e.prev,n=e.next;if(E4(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&w4(r,o,i,s,a,c,p.x,p.y)&&E4(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h4(e,t,n,r){let i=e.prev,a=e.next;if(E4(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=x4(f,p,t,n,r),_=x4(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&w4(o,l,s,u,c,d,v.x,v.y)&&E4(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&w4(o,l,s,u,c,d,y.x,y.y)&&E4(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&w4(o,l,s,u,c,d,v.x,v.y)&&E4(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&w4(o,l,s,u,c,d,y.x,y.y)&&E4(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g4(e,t){let n=e;do{let r=n.prev,i=n.next.next;!e3(r,i)&&t3(r,n,n.next,i)&&i3(r,i)&&i3(i,r)&&(t.push(r.i,n.i,i.i),s3(n),s3(n.next),n=e=i),n=n.next}while(n!==e);return f4(n)}function _4(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&T4(o,e)){let s=a3(o,e);o=f4(o,o.next),s=f4(s,s.next),p4(o,t,n,r,i,a,0),p4(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function v4(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function y4(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(e3(e,n))return n;do{if(e3(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&C4(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);i3(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&b4(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=a3(n,e);return f4(r,r.next),f4(n,n.next)}function b4(e,t){return E4(e.prev,e,t.prev)<0&&E4(t.next,e,e.next)<0}function x4(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function S4(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function C4(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function w4(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&C4(e,t,n,r,i,a,o,s)}function T4(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&t3(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(i3(e,t)&&i3(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(E4(e.prev,e,t.prev)||E4(e,t.prev,t))||e3(e,t)&&E4(e.prev,e,e.next)>0&&E4(t.prev,t,t.next)>0)}function E4(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function e3(e,t){return e.x===t.x&&e.y===t.y}function t3(e,t,n,r){let i=r3(E4(e,t,n)),a=r3(E4(e,t,r)),o=r3(E4(n,r,e)),s=r3(E4(n,r,t));return!!(i!==a&&o!==s||i===0&&n3(e,n,t)||a===0&&n3(e,r,t)||o===0&&n3(n,e,r)||s===0&&n3(n,t,r))}function n3(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function r3(e){return e>0?1:e<0?-1:0}function i3(e,t){return E4(e.prev,e,e.next)<0?E4(e,t,e.next)>=0&&E4(e,e.prev,t)>=0:E4(e,t,e.prev)<0||E4(e,e.next,t)<0}function a3(e,t){let n=c3(e.i,e.x,e.y),r=c3(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function o3(e,t,n,r){let i=c3(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function s3(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function c3(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var l3=class{static triangulate(e,t,n=2){return u4(e,t,n)}},u3=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];d3(e),f3(n,e);let a=e.length;t.forEach(d3);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,f3(n,t[e]);let o=l3.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function d3(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function f3(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var p3=class e extends sv{constructor(e=new l4([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new b0(r,3)),this.setAttribute(`uv`,new b0(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?m3:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;u3.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];u3.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=u3.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=u3.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];F(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];F(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];F(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];F(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function F(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new o4[i.type]().fromJSON(i)),new e(r,t.options)}},m3={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},h3=class e extends d2{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},g3=class e extends d2{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_3=class e extends sv{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new b0(p,3)),this.setAttribute(`normal`,new b0(m,3)),this.setAttribute(`uv`,new b0(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},v3=class e extends sv{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new b0(s,3)),this.setAttribute(`normal`,new b0(c,3)),this.setAttribute(`uv`,new b0(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},y3=class e extends sv{constructor(e=new l4([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new b0(r,3)),this.setAttribute(`normal`,new b0(i,3)),this.setAttribute(`uv`,new b0(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;u3.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];u3.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=u3.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},b3=class e extends sv{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new b0(p,3)),this.setAttribute(`normal`,new b0(m,3)),this.setAttribute(`uv`,new b0(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},x3=class e extends sv{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new b0(c,3)),this.setAttribute(`normal`,new b0(l,3)),this.setAttribute(`uv`,new b0(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function S3(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(w3(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(w3(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function C3(e){let t={};for(let n=0;n<e.length;n++){let r=S3(e[n]);for(let e in r)t[e]=r[e]}return t}function w3(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function T3(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lg.workingColorSpace}var E3={clone:S3,merge:C3},e6=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t6=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,n6=class extends pv{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e6,this.fragmentShader=t6,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=S3(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new s1().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bg().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ag().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Tg().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},r6=class extends n6{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},i6=class extends pv{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new s1(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new s1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c_,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},a6=class extends pv{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},o6=class extends pv{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function s6(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function c6(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var l6=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},u6=class extends l6{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:i=e,o=2*t-n;break;case ah:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,s=2*n-t;break;case ah:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},d6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},f6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},p6=class extends l6{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=g6(n,t,g,y,r);i[p]=m6(x,o,_,b,m)}return i}};function m6(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function h6(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function g6(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=m6(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=h6(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _6=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=s6(t,this.TimeBufferType),this.values=s6(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:s6(e.times,Array),values:s6(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),c6(e.settings)&&(n.settings={inTangents:s6(e.settings.inTangents,Array),outTangents:s6(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new u6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new p6(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Em:t=this.InterpolantFactoryMethodDiscrete;break;case eh:t=this.InterpolantFactoryMethodLinear;break;case th:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Em;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return th;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;c6(this.settings)&&(v6(this.settings.inTangents,e),v6(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;c6(this.settings)&&(y6(this.settings.inTangents,e),y6(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===th,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,c6(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function v6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function y6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_6.prototype.ValueTypeName=``,_6.prototype.TimeBufferType=Float32Array,_6.prototype.ValueBufferType=Float32Array,_6.prototype.DefaultInterpolation=eh;var b6=class extends _6{constructor(e,t,n){super(e,t,n)}};b6.prototype.ValueTypeName=`bool`,b6.prototype.ValueBufferType=Array,b6.prototype.DefaultInterpolation=Em,b6.prototype.InterpolantFactoryMethodLinear=void 0,b6.prototype.InterpolantFactoryMethodSmooth=void 0;var x6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};x6.prototype.ValueTypeName=`color`;var S6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};S6.prototype.ValueTypeName=`number`;var C6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ng.slerpFlat(i,0,a,c-o,a,c,s);return i}},w6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new C6(this.times,this.values,this.getValueSize(),e)}};w6.prototype.ValueTypeName=`quaternion`,w6.prototype.InterpolantFactoryMethodSmooth=void 0;var T6=class extends _6{constructor(e,t,n){super(e,t,n)}};T6.prototype.ValueTypeName=`string`,T6.prototype.ValueBufferType=Array,T6.prototype.DefaultInterpolation=Em,T6.prototype.InterpolantFactoryMethodLinear=void 0,T6.prototype.InterpolantFactoryMethodSmooth=void 0;var E6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};E6.prototype.ValueTypeName=`vector`;var eb=class extends e1{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new s1(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tb=class extends eb{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(e1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new s1(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nb=new Tg,rb=new G,ib=new G,ab=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=xf,this.map=null,this.mapPass=null,this.matrix=new Tg,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ty,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new bg(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rb.setFromMatrixPosition(e.matrixWorld),t.position.copy(rb),ib.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ib),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nb,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nb)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ob=new G,sb=new ng,cb=new G,lb=class extends e1{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Tg,this.projectionMatrix=new Tg,this.projectionMatrixInverse=new Tg,this.coordinateSystem=ph,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ob,sb,cb),cb.x===1&&cb.y===1&&cb.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ob,sb,cb.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ob,sb,cb),cb.x===1&&cb.y===1&&cb.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ob,sb,cb.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ub=new G,db=new W,fb=new W,pb=class extends lb{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ch*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ch*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ub.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ub.x,ub.y).multiplyScalar(-e/ub.z),ub.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ub.x,ub.y).multiplyScalar(-e/ub.z)}getViewSize(e,t){return this.getViewBounds(e,db,fb),t.subVectors(fb,db)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mb=class extends ab{constructor(){super(new pb(90,1,.5,500)),this.isPointLightShadow=!0}},hb=class extends eb{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gb=class extends lb{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_b=class extends ab{constructor(){super(new gb(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vb=class extends eb{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(e1.DEFAULT_UP),this.updateMatrix(),this.target=new e1,this.shadow=new _b}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yb=-90,bb=1,xb=class extends e1{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pb(yb,bb,e,t);r.layers=this.layers,this.add(r);let i=new pb(yb,bb,e,t);i.layers=this.layers,this.add(i);let a=new pb(yb,bb,e,t);a.layers=this.layers,this.add(a);let o=new pb(yb,bb,e,t);o.layers=this.layers,this.add(o);let s=new pb(yb,bb,e,t);s.layers=this.layers,this.add(s);let c=new pb(yb,bb,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sb=class extends pb{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cb=RegExp(`[\\[\\]\\.:\\/]`,`g`),wb=`[^\\[\\]\\.:\\/]`,Tb=`((?:WC+[\\/:])*)`.replace(`WC`,wb),Eb=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wb),e8=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wb),t8=RegExp(`^`+Tb+`([^\\[\\]:\\/]+)?`+Eb+e8+`$`),n8=[`material`,`materials`,`bones`,`map`],r8=[`__proto__`,`constructor`,`prototype`],i8=class{constructor(e,t,n){let r=n||a8.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},a8=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cb,``)}static parseTrackName(e){let t=t8.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);n8.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r8.includes(r)||r8.includes(n.objectIndex)||r8.includes(i)||r8.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function o8(e,t,n,r){let i=function(e){switch(e){case xf:case Sf:return{byteLength:1,components:1};case wf:case Cf:case tp:return{byteLength:2,components:1};case np:case rp:return{byteLength:2,components:4};case Ef:case Tf:case ep:return{byteLength:4,components:1};case ap:case op:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case sp:return e*t;case fp:case pp:return e*t/i.components*i.byteLength;case mp:case hp:return e*t*2/i.components*i.byteLength;case cp:return e*t*3/i.components*i.byteLength;case lp:case gp:return e*t*4/i.components*i.byteLength;case _p:case vp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yp:case bp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sp:case wp:return Math.max(e,16)*Math.max(t,8)/4;case xp:case Cp:return Math.max(e,8)*Math.max(t,8)/2;case Tp:case Ep:case tm:case nm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case em:case rm:case im:case am:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case om:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case sm:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case cm:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case lm:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case um:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case dm:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fm:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pm:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case mm:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hm:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gm:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _m:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vm:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ym:case bm:case xm:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sm:case Cm:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wm:case Tm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}a8.Composite=i8,a8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},a8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},a8.prototype.GetterByBindingType=[a8.prototype._getValue_direct,a8.prototype._getValue_array,a8.prototype._getValue_arrayElement,a8.prototype._getValue_toArray],a8.prototype.SetterByBindingTypeAndVersioning=[[a8.prototype._setValue_direct,a8.prototype._setValue_direct_setNeedsUpdate,a8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_array,a8.prototype._setValue_array_setNeedsUpdate,a8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_arrayElement,a8.prototype._setValue_arrayElement_setNeedsUpdate,a8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_fromArray,a8.prototype._setValue_fromArray_setNeedsUpdate,a8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function s8(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function c8(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var l8={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},u8=class extends Sg{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new t2(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new o2(5,5,5),i=new n6({name:`CubemapFromEquirect`,uniforms:S3(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uy(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vf),new xb(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},d8=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xb(1,10,null),this._boxMesh=new uy(new o2(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=h8(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m8(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h8(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m8(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function f8(e,t,n){return new u8(e,{minFilter:bf,generateMipmaps:t,type:tp,colorSpace:ch,depthBuffer:n})}function p8(e,t,n){return new n6({name:e,uniforms:t,vertexShader:l8.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function m8(e){return p8(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function h8(e){return p8(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g8=256,_8=256,v8=512,y8=class{constructor(e){this._cubeMapGenerator=new d8(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(eg(6/i),16),g8),o=Math.min(2*a,_8),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=f8(a,!1,!1),n.texture.minFilter=vf);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p8(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eg(n),_8),v8);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=f8(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new s1(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ag},alphaMap:{value:null},alphaMapTransform:{value:new ag},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ag}},envmap:{envMap:{value:null},envMapRotation:{value:new ag},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ag}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ag}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ag},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ag},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ag},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ag}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ag}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ag}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new s1(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new s1(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ag},alphaTest:{value:0},uvTransform:{value:new ag}},sprite:{diffuse:{value:new s1(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ag},alphaMap:{value:null},alphaMapTransform:{value:new ag},alphaTest:{value:0}}},b8={basic:{uniforms:C3([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:l8.meshbasic_vert,fragmentShader:l8.meshbasic_frag},lambert:{uniforms:C3([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new s1(0)},envMapIntensity:{value:1}}]),vertexShader:l8.meshlambert_vert,fragmentShader:l8.meshlambert_frag},phong:{uniforms:C3([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new s1(0)},specular:{value:new s1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:l8.meshphong_vert,fragmentShader:l8.meshphong_frag},standard:{uniforms:C3([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new s1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:l8.meshphysical_vert,fragmentShader:l8.meshphysical_frag},toon:{uniforms:C3([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new s1(0)}}]),vertexShader:l8.meshtoon_vert,fragmentShader:l8.meshtoon_frag},matcap:{uniforms:C3([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:l8.meshmatcap_vert,fragmentShader:l8.meshmatcap_frag},points:{uniforms:C3([q.points,q.fog]),vertexShader:l8.points_vert,fragmentShader:l8.points_frag},dashed:{uniforms:C3([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:l8.linedashed_vert,fragmentShader:l8.linedashed_frag},depth:{uniforms:C3([q.common,q.displacementmap]),vertexShader:l8.depth_vert,fragmentShader:l8.depth_frag},normal:{uniforms:C3([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:l8.meshnormal_vert,fragmentShader:l8.meshnormal_frag},sprite:{uniforms:C3([q.sprite,q.fog]),vertexShader:l8.sprite_vert,fragmentShader:l8.sprite_frag},background:{uniforms:{uvTransform:{value:new ag},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:l8.background_vert,fragmentShader:l8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ag}},vertexShader:l8.backgroundCube_vert,fragmentShader:l8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:l8.cube_vert,fragmentShader:l8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:l8.equirect_vert,fragmentShader:l8.equirect_frag},distance:{uniforms:C3([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:l8.distance_vert,fragmentShader:l8.distance_frag},shadow:{uniforms:C3([q.lights,q.fog,{color:{value:new s1(0)},opacity:{value:1}}]),vertexShader:l8.shadow_vert,fragmentShader:l8.shadow_frag}};b8.physical={uniforms:C3([b8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ag},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ag},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ag},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ag},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ag},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ag},sheen:{value:0},sheenColor:{value:new s1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ag},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ag},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ag},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ag},attenuationDistance:{value:0},attenuationColor:{value:new s1(0)},specularColor:{value:new s1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ag},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ag},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ag}}]),vertexShader:l8.meshphysical_vert,fragmentShader:l8.meshphysical_frag};var x8={r:0,b:0,g:0},S8=new Tg,C8=new ag;C8.set(-1,0,0,0,1,0,0,0,1);function w8(e,t,n,r,i,a){let o=new s1(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new y8(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(x8,T3(e)),n.buffers.color.setClear(x8.r,x8.g,x8.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uy(new o2(1,1,1),new n6({name:`BackgroundCubeMaterial`,uniforms:S3(b8.backgroundCube.uniforms),vertexShader:b8.backgroundCube.vertexShader,fragmentShader:b8.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(S8.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(C8),l.material.toneMapped=lg.getTransfer(i.colorSpace)!==uh,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uy(new _3(2,2),new n6({name:`BackgroundMaterial`,uniforms:S3(b8.background.uniforms),vertexShader:b8.background.vertexShader,fragmentShader:b8.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lg.getTransfer(i.colorSpace)!==uh,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function T8(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function E8(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ex(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tx(e){let t=this,n=null,r=0,i=!1,a=!1,o=new dv,s=new ag,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nx=256,rx=3,ix=20,ax=256,ox=16,sx=3,cx=new G,lx=new s1,ux=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new d8(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cx}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lx));let h=new xb(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nx,eg(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=f8(e,!1,!1),n=Math.log2(e)-rx;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=f8(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p8(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ax}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=p8(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ox}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ox);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sx)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ax*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p8(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dx(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ux(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ux(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new u8(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fx(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vh(`WebGLRenderer: `+e+` extension not supported.`),t}}}function px(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?y0:v0)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mx(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function gx(e,t,n){let r=new WeakMap,i=new bg;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cg(h,p,m,u);g.type=ep,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _x(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vx={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yx(e,t,n,r,i,a){let o=new Sg(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new sv;u.setAttribute(`position`,new b0([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new b0([0,2,0,0,2,0],2));let d=new r6({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new uy(u,d),p=new gb(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sg(t,n,{type:tp,depthBuffer:!1,stencilBuffer:!1}),c=new Sg(t,n,{type:tp,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new r2(t,n),a===!0&&(l.format=dp,l.type=ip)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},lg.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vx[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bx=new yg,xx=new r2(1,1),Sx=new i2(1),Cx=new Cg,wx=new wg,Tx=new t2,Ex=[],e5=[],t5=new Float32Array(16),n5=new Float32Array(9),r5=new Float32Array(4);function i5(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ex[i];if(a===void 0&&(a=new Float32Array(i),Ex[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function a5(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function o5(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function s5(e,t){let n=e5[t];n===void 0&&(n=new Int32Array(t),e5[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function c5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a5(n,t))return;e.uniform2fv(this.addr,t),o5(n,t)}}function u5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(a5(n,t))return;e.uniform3fv(this.addr,t),o5(n,t)}}function d5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a5(n,t))return;e.uniform4fv(this.addr,t),o5(n,t)}}function f5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a5(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),o5(n,t)}else{if(a5(n,r))return;r5.set(r),e.uniformMatrix2fv(this.addr,!1,r5),o5(n,r)}}function p5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a5(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),o5(n,t)}else{if(a5(n,r))return;n5.set(r),e.uniformMatrix3fv(this.addr,!1,n5),o5(n,r)}}function m5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a5(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),o5(n,t)}else{if(a5(n,r))return;t5.set(r),e.uniformMatrix4fv(this.addr,!1,t5),o5(n,r)}}function h5(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function g5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a5(n,t))return;e.uniform2iv(this.addr,t),o5(n,t)}}function _5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a5(n,t))return;e.uniform3iv(this.addr,t),o5(n,t)}}function v5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a5(n,t))return;e.uniform4iv(this.addr,t),o5(n,t)}}function y5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function b5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a5(n,t))return;e.uniform2uiv(this.addr,t),o5(n,t)}}function x5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a5(n,t))return;e.uniform3uiv(this.addr,t),o5(n,t)}}function S5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a5(n,t))return;e.uniform4uiv(this.addr,t),o5(n,t)}}function C5(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function w5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?C5(xx):bx,n.setTexture2D(t||a,i)}function T5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wx,i)}function E5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?C5(Sx):Tx,n.setTextureCube(t||a,i)}function e7(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cx,i)}function t7(e,t){e.uniform1fv(this.addr,t)}function n7(e,t){let n=i5(t,this.size,2);e.uniform2fv(this.addr,n)}function r7(e,t){let n=i5(t,this.size,3);e.uniform3fv(this.addr,n)}function i7(e,t){let n=i5(t,this.size,4);e.uniform4fv(this.addr,n)}function a7(e,t){let n=i5(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function o7(e,t){let n=i5(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function s7(e,t){let n=i5(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function c7(e,t){e.uniform1iv(this.addr,t)}function l7(e,t){e.uniform2iv(this.addr,t)}function u7(e,t){e.uniform3iv(this.addr,t)}function d7(e,t){e.uniform4iv(this.addr,t)}function f7(e,t){e.uniform1uiv(this.addr,t)}function p7(e,t){e.uniform2uiv(this.addr,t)}function m7(e,t){e.uniform3uiv(this.addr,t)}function h7(e,t){e.uniform4uiv(this.addr,t)}function g7(e,t,n){let r=this.cache,i=t.length,a=s5(n,i),o;a5(r,a)||(e.uniform1iv(this.addr,a),o5(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?C5(xx):bx;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _7(e,t,n){let r=this.cache,i=t.length,a=s5(n,i);a5(r,a)||(e.uniform1iv(this.addr,a),o5(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wx,a[e])}function v7(e,t,n){let r=this.cache,i=t.length,a=s5(n,i),o;a5(r,a)||(e.uniform1iv(this.addr,a),o5(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?C5(Sx):Tx;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function y7(e,t,n){let r=this.cache,i=t.length,a=s5(n,i);a5(r,a)||(e.uniform1iv(this.addr,a),o5(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cx,a[e])}var b7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return c5;case 35664:return l5;case 35665:return u5;case 35666:return d5;case 35674:return f5;case 35675:return p5;case 35676:return m5;case 5124:case 35670:return h5;case 35667:case 35671:return g5;case 35668:case 35672:return _5;case 35669:case 35673:return v5;case 5125:return y5;case 36294:return b5;case 36295:return x5;case 36296:return S5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return T5;case 35680:case 36300:case 36308:case 36293:return E5;case 36289:case 36303:case 36311:case 36292:return e7}}(t.type)}},x7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return t7;case 35664:return n7;case 35665:return r7;case 35666:return i7;case 35674:return a7;case 35675:return o7;case 35676:return s7;case 5124:case 35670:return c7;case 35667:case 35671:return l7;case 35668:case 35672:return u7;case 35669:case 35673:return d7;case 5125:return f7;case 36294:return p7;case 36295:return m7;case 36296:return h7;case 35678:case 36198:case 36298:case 36306:case 35682:return g7;case 35679:case 36299:case 36307:return _7;case 35680:case 36300:case 36308:case 36293:return v7;case 36289:case 36303:case 36311:case 36292:return y7}}(t.type)}},S7=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},C7=/(\w+)(\])?(\[|\.)?/g;function w7(e,t){e.seq.push(t),e.map[t.id]=t}function T7(e,t,n){let r=e.name,i=r.length;for(C7.lastIndex=0;;){let a=C7.exec(r),o=C7.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){w7(n,l===void 0?new b7(s,e,t):new x7(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new S7(s),w7(n,e)),n=e}}}var E7=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);T7(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function e9(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var t9=37297,n9=0,r9=new ag;function i9(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var a9={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},o9=new G;function s9(e){return e!==``}function c9(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l9(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u9=/^[ \t]*#include +<([\w\d./]+)>/gm;function d9(e){return e.replace(u9,f9)}function f9(e,t){let n=l8[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d9(n)}var p9=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m9(e){return e.replace(p9,h9)}function h9(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g9(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _9={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v9={302:`ENVMAP_MODE_REFRACTION`},y9={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b9(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _9[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v9[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y9[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s9).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s9).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s9).join(`
`)).length>0&&(g+=`
`)):(h=[g9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s9).join(`
`),g=[g9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:l8.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=a9[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,l8.colorspace_pars_fragment,function(e,t){let n=function(e){lg._getMatrix(r9,lg.workingColorSpace,e);let t=`mat3( ${r9.elements.map(e=>e.toFixed(4))} )`;switch(lg.getTransfer(e)){case lh:return[t,`LinearTransferOETF`];case uh:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lg.getLuminanceCoefficients(o9),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${o9.x.toFixed(4)}, ${o9.y.toFixed(4)}, ${o9.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s9).join(`
`)),o=d9(o),o=c9(o,n),o=l9(o,n),s=d9(s),s=c9(s,n),s=l9(s,n),o=m9(o),s=m9(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=e9(i,i.VERTEX_SHADER,v),x=e9(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i9(i,b,`vertex`),n=i9(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new E7(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,t9)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=n9++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x9=0,S9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C9(e),t.set(e,n)),n}},C9=class{constructor(e){this.id=x9++,this.code=e,this.usedTimes=0}};function w9(e,t,n,r,i,a){let o=new l_,s=new S9,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=b8[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,Te=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lg.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ot.length-1:null,envMapSize:re?ot[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:V,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&lg.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&lg.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=b8[t];n=E3.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b9(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T9(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function eS(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tS(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E9),r.length>1&&r.sort(t||eS),i.length>1&&i.sort(t||eS)}}}function nS(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new tS,e.set(t,[i])):n>=r.length?(i=new tS,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function rS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new s1};break;case`SpotLight`:n={position:new G,direction:new G,color:new s1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new s1,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new s1,groundColor:new s1};break;case`RectAreaLight`:n={color:new s1,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var iS=0;function aS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function oS(e){let t=new rS,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Tg,o=new Tg;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(aS);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=iS++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function sS(e){let t=new oS(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function cS(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sS(e),t.set(n,[a])):r>=i.length?(a=new sS(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dS=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],fS=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],pS=new Tg,mS=new G,hS=new G;function gS(e,t,n){let r=new Ty,i=new W,a=new W,o=new bg,s=new a6,c=new o6,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new n6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:lS,fragmentShader:uS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new sv;m.setAttribute(`position`,new _0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new uy(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sg(i.x,i.y,{format:mp,type:tp,minFilter:vf,magFilter:vf,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new r2(i.x,i.y,ep),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=up,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hf,d.map.depthTexture.magFilter=hf}else l.isPointLight?(d.map=new u8(i.x),d.map.depthTexture=new i2(i.x,Ef)):(d.map=new Sg(i.x,i.y),d.map.depthTexture=new r2(i.x,i.y,Ef)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=up,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vf,d.map.depthTexture.magFilter=vf):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hf,d.map.depthTexture.magFilter=hf);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),mS.setFromMatrixPosition(l.matrixWorld),e.position.copy(mS),hS.copy(e.position),hS.add(dS[t]),e.up.copy(fS[t]),e.lookAt(hS),e.updateMatrixWorld(),n.makeTranslation(-mS.x,-mS.y,-mS.z),pS.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(pS,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sg(i.x,i.y,{format:mp,type:tp}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _S(e,t){let n=new function(){let t=!1,n=new bg,r=null,i=new bg(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yh[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new s1(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new bg().fromArray(P),re=new bg().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new s1(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function vS(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mh(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lh:lg.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=lg.getPrimaries(lg.workingColorSpace),r=o.colorSpace===``?null:lg.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===dp,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[ff]:e.REPEAT,[pf]:e.CLAMP_TO_EDGE,[mf]:e.MIRRORED_REPEAT},te={[hf]:e.NEAREST,[gf]:e.NEAREST_MIPMAP_NEAREST,[_f]:e.NEAREST_MIPMAP_LINEAR,[vf]:e.LINEAR,[yf]:e.LINEAR_MIPMAP_NEAREST,[bf]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vh(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=hf,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gf:hf),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=lg.getPrimaries(lg.workingColorSpace),r=o.colorSpace===``?null:lg.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===dp,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=o8(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=o8(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),L(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),L(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lg.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),L(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function yS(e,t){return{convert:function(n,r=``){let i,a=lg.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var bS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,SS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new a2(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new n6({vertexShader:bS,fragmentShader:xS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uy(new _3(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},CS=class extends bh{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new SS,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new pb;T.viewport=new bg;let E=new pb;E.viewport=new bg;let D=[T,E],O=new Sb,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new n1,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new n1,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new n1,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?dp:up,a=_.stencil?ip:Ef);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sg(d.textureWidth,d.textureHeight,{format:lp,type:xf,depthTexture:new r2(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sg(f.framebufferWidth,f.framebufferHeight,{format:lp,type:xf,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ch*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new s8;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new pb,o.layers.enable(n),o.viewport=new bg,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new a2,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},wS=new Tg,TS=new ag;TS.set(-1,0,0,0,1,0,0,0,1);function ES(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(TS),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,T3(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function eC(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var tC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nC=null,rC=class{constructor(e={}){let{canvas:t=function(){let e=mh(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xf}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gp,hp,pp]),g=new Set([xf,Ef,wf,ip,np,rp]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=sh;let j=0,M=0,N=null,ee=-1,P=null,te=new bg,ne=new bg,re=null,ie=new s1(0),F=0,ae=t.width,I=t.height,L=1,oe=null,se=null,ce=new bg(0,0,ae,I),le=new bg(0,0,ae,I),ue=!1,de=new Ty,fe=new e2,pe=!1,me=!1,he=new Tg,ge=new G,_e=new bg,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?L:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,V,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),U(`WebGLRenderer: `+e.message),e}function ht(){Se=new fx(R),Se.init(),ft=new yS(R,Se),Ce=new ex(R,Se,e,ft),z=new _S(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new hx(R),B=new T9,V=new vS(R,Se,z,B,Ce,ft,we),Te=new dx(T),Ee=new c8(R),pt=new T8(R,Ee),et=new px(R,Ee,we,pt),tt=new _x(R,et,Ee,pt,we),lt=new gx(R,Ce,V),ot=new tx(B),nt=new w9(T,Te,Se,Ce,pt,ot),rt=new ES(T,B),it=new nS,at=new cS(Se),ct=new w8(T,Te,z,tt,p,s),st=new gS(T,tt,Ce),mt=new eC(R,we,Ce,z),ut=new E8(R,Se,we),dt=new mx(R,Se,we),we.programs=nt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=it,T.shadowMap=st,T.state=z,T.info=we}m!==1009&&(w=new yx(m,t.width,t.height,o,r,i));let gt=new CS(T,R);function _t(e){e.preventDefault(),gh(`WebGLRenderer: Context Lost.`),E=!0}function vt(){gh(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),we.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.xr=gt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){gt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(te.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(ne.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),V.dispose(),B.dispose(),Te.dispose(),tt.dispose(),et.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:lg.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==P)){let t=e===P&&r.id===ee;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):on(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(nC===null&&(nC=new fy(tC,16,16,mp,tp),nC.name=`DFG_LUT`,nC.minFilter=vf,nC.magFilter=vf,nC.wrapS=pf,nC.wrapT=pf,nC.generateMipmaps=!1,nC.needsUpdate=!0),nC)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}E7.upload(R,sn(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(E7.upload(R,sn(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Ee.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=ot.init(this.clippingPlanes,me))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new s8;function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sg(1,1,{generateMipmaps:!0,type:e?tp:xf,minFilter:bf,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lg.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(F=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,F),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=E7.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=at.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,ph,t.reversedDepth),me=this.localClippingEnabled,pe=ot.init(this.clippingPlanes,me),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),pe===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);ye&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),ye&&ct.render(e),en(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),pe===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ce).multiplyScalar(L).round(),ne.copy(le).multiplyScalar(L).round(),re=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(re),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ln(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ln(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ph}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lg._getDrawingBufferColorSpace(e),t.unpackColorSpace=lg._getUnpackColorSpace()}},J=(e,t={})=>new i6({color:e,roughness:.95,flatShading:!0,...t}),Y={snow:J(0xe6eef6),path:J(0xc3a182),bark:J(8079914),cut:J(0xe0b57e),pine:J(3108706),pineLight:J(4622968),frost:J(0xf2f7fb),coat:J(0xd9541e),fur:J(0xf6ead8),skin:J(0xe8b48c),dark:J(2831942),steel:J(0xaebccb,{metalness:.4,roughness:.4}),wood:J(0xa8683c),cloth:J(2908042),rock:J(8885155),bill:J(4168535),billTop:J(8834964),parka:J(0xf0b429),ice:J(0xa9d3e6,{roughness:.35}),hole:new yv({color:1522258}),rim:J(0xeaf6fb),scale:J(0x9fd0ea,{roughness:.5}),meat:J(0xc4553f),bone:J(0xf4ead9),hare:J(0x9c7a5b),bear:J(5913899),snout:J(9069895),snag:J(4867152),gold:J(0xe9b83a,{metalness:.3,roughness:.5}),navy:J(3104140),beam:new yv({color:0xffdf7a,transparent:!0,opacity:.38,depthWrite:!1,side:2}),cue:new yv({color:0xffd257,transparent:!0,opacity:.2,depthWrite:!1,side:2}),moss:J(4160858),sack:J(0xb98a4e),dusk:J(0xa7b4cc),roof:J(9191214),glow:new yv({color:0xffd27a}),flame:new yv({color:0xffa630}),flameCore:new yv({color:0xffe28a}),arrow:new yv({color:0xffc21a,depthTest:!1,transparent:!0})};function X(e,t,n=0,r=0,i=0,a=!0){let o=new uy(e,t);return o.position.set(n,r,i),o.castShadow=a,o.receiveShadow=a,o}var Z=(e,t,n)=>new o2(e,t,n),iC=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),aC={points:72,step:.4,life:2.8,width:.85,alpha:.5},oC=J(0xc94b3a),sC=J(7766938),cC=new yv({color:0xffc070,transparent:!0,opacity:.3,depthWrite:!1}),lC=new yv({color:0xffb14a,transparent:!0,opacity:.85,depthWrite:!1}),uC=new yv({color:0xffe9a8,transparent:!0,opacity:.3,depthWrite:!1,side:2,fog:!1}),dC=new s1(0xe4ecf6);function fC(e){let t=new K,n=new uy(new c2(2.5,32).rotateX(-Math.PI/2),cC),r=new uy(new v3(2.41,2.5,40).rotateX(-Math.PI/2),lC);return n.position.y=.05,r.position.y=.06,t.add(n,r),t.position.set(e.x,0,e.z),t}function pC(e){let t=new K,n=X(Z(2.5,.14,2),Y.wood,0,1.05,-.1),r=X(Z(2.55,.12,2),Y.frost,0,1.18,-.17);n.rotation.x=r.rotation.x=-.75,t.add(n,r);for(let e of[-1.1,1.1])t.add(X(Z(.13,1.8,.13),Y.bark,e,.9,.55));let i=rt(e);t.position.set(i.x,0,i.z),t.rotation.y=Math.atan2(e.x-i.x,e.z-i.z);let a=new K;for(let e of[.4,1.9]){let t=X(new l2(.1,.1,.8,6).rotateZ(Math.PI/2),Y.bark,0,.1,0);t.rotation.y=e,a.add(t)}let o=new K;return o.add(X(new u2(.28,.85,7),Y.flame,0,.55,0,!1),X(new u2(.15,.5,7),Y.flameCore,.04,.45,.13,!1)),a.add(o),a.position.set(e.x+(i.x-e.x)*.45,0,e.z+(i.z-e.z)*.45),{group:[t,a],flame:o}}var mC=J(9191274),hC=J(7568272),gC=J(0xaab2c4),_C=J(0xb98a5a),vC=J(0xa8754a),yC=J(0xe3c39c),bC=new yv({color:0xffc070,transparent:!0,opacity:.34,depthWrite:!1}),xC=new yv({color:0xffc46a,transparent:!0,opacity:.75,depthWrite:!1}),SC=()=>{let e=X(new l2(.42,.42,.13,7).scale(1,1,.72),vC);return e.add(X(new l2(.26,.26,.15,7).scale(1,1,.72),yC)),e};function CC(e=hC,t=1){let n=new K,r=new K,i=new yv({color:0xffe14a});r.add(X(new h3(.5,1).scale(.72,.75,1.55),e,0,.88,0),X(new h3(.42,1).scale(.9,1,.8),gC,0,.95,.55));let a=new K;a.position.set(0,1.15,.85),a.add(X(new h3(.34,1),e),X(Z(.22,.18,.42),gC,0,-.1,.36),X(Z(.12,.1,.08),Y.dark,0,-.05,.56));let o=[];for(let t of[-1,1]){a.add(X(new u2(.12,.32,4),e,t*.18,.36,-.06),X(Z(.09,.08,.06),i,t*.14,.09,.32,!1));for(let n of[.45,-.5]){let i=X(Z(.16,.65,.18),e,t*.22,.32,n);o.push(i),r.add(i)}}let s=X(new u2(.17,.9,6).rotateX(-2.1),e,0,1.05,-1);return r.add(a,s),n.add(r),n.scale.setScalar(t),{root:n,body:r,head:a,legs:o}}function wC(e,t){let n=new K;n.position.set(e.x,0,e.z),n.rotation.y=.4+Math.sin(t*2.3)*.35;for(let e of[-.75,.75])n.add(X(new l2(.06,.08,1.5,5),Y.bark,e,.75,0));return n.add(X(Z(1.7,.09,.09),Y.bark,0,1.45,0)),{group:n,furs:Array.from({length:e.amount},(t,r)=>{let i=X(new l2(.34,.26,.09,7).rotateX(Math.PI/2).scale(e.amount>2?.62:1,1.5,1),r%2?yC:vC,e.amount===1?0:(r/(e.amount-1)-.5)*1.15,.95,.04);return n.add(i),i}),shake:0}}var TC=J(0xd99a4e,{metalness:.4,roughness:.4}),EC=(()=>{let e=new l4;for(let t=0;t<32;t++){let n=t/32*Math.PI*2,r=t%4<2?.42:.31;t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(r,0)}return e.holes.push(new c4().absarc(0,0,.13,0,Math.PI*2,!0)),new p3(e,{depth:.14,bevelEnabled:!1}).rotateX(-Math.PI/2)})(),ew=()=>X(EC,TC);function tw(e,t){let n=new K,r=.75+e.amount*.08;n.position.set(e.x,0,e.z),n.rotation.y=t*1.1;let i=new K;i.add(X(Z(r,r*.85,r),Y.wood,0,r*.42,0),X(Z(r*1.06,.1,r*1.06),Y.bark,0,r*.85,0));for(let t=0;t<e.amount;t++){let n=ew();n.scale.setScalar(.75),n.position.set(e.amount===1?0:Math.cos(t*2.1)*.24,r*.92+t*.11,e.amount===1?0:Math.sin(t*2.1)*.24),i.add(n)}let a=X(Z(r,.12,r),Y.bark,0,.06,0);return n.add(i,a),{group:n,full:i,broken:a,shake:0}}var nw=J(6975872),rw=J(0xffa45a,{emissive:9059336,metalness:.4,roughness:.35}),iw=J(5982788),aw=J(0xb9c6d4,{metalness:.5,roughness:.35}),ow=new l2(.2,.3,.24,4).rotateY(Math.PI/4).scale(1.35,1,.8),sw=()=>X(ow,aw);function cw(e,t){let n=new K,r=.75+e.amount*.07,i=X(new f2(r),nw,0,r*.5,0),a=new K;for(let t=0;t<4+e.amount*2;t++){let e=t*2.4,n=X(new g3(.17+t%3*.05),rw,Math.cos(e)*r*.72,r*.55+t%3*.26,Math.sin(e)*r*.72);n.rotation.set(t,t,0),a.add(n)}return n.position.set(e.x,0,e.z),n.rotation.y=t*1.3,n.add(i,a),{group:n,stone:i,gems:a,shake:0}}function lw(e,t){let n=new K;return n.position.set(e,0,t),n.add(X(Z(.14,2.2,.14),Y.bark,0,1.1,0),X(Z(.36,.44,.36),Y.glow,0,2.3,0,!1),X(Z(.46,.1,.46),Y.dark,0,2.56,0)),n}var uw={sky:new s1(0xc4d4e4),near:24,far:46},dw={sky:new s1(724760),near:17,far:31},fw=(e,t,n=9,r=e)=>new l2(r,e,t,n),pw=e=>new h3(e,1),mw=(e,t)=>new x3(e,t,6,12).rotateX(Math.PI/2),hw=(e,t,n,r,i,a,o=0,s=0,c=7)=>{let l=X(new u2(e,t,c),n,r,i,a);return l.rotation.set(o,0,s),l},gw=(e,t,n,r=.05,i=Y.dark)=>[-e,e].map(e=>X(pw(r),i,e,t,n)),_w=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,vw=[`coat`,`hem`,`hood`,`collar`,`face`],yw={pinheiro({add:e,colors:t,hide:n}){t(3108706,0xf2f7fb,8079914),n(`coat`,`hem`,`hood`,`collar`),e(hw(.72,.75,Y.pine,0,.85,0,0,0,9),hw(.6,.65,Y.pineLight,0,1.22,-.05,0,0,9),X(pw(.32),Y.pine,0,1.56,-.04),hw(.52,.6,Y.pine,0,2.02,-.05,0,0,9),hw(.36,.5,Y.pineLight,0,2.36,-.05,0,0,9),X(new g3(.16),Y.gold,0,2.68,-.05));for(let[t,n,r,i]of[[-.32,.78,.5,0xd23a2e],[.2,.72,.62,0xf2c21b],[-.05,1.1,.42,3117024],[.27,1.95,.33,0xd23a2e],[-.2,1.93,.37,0xf2c21b]])e(X(pw(.07),J(i),t,n,r))},noel({add:e,colors:t,widen:n}){let r=t(0xd11f2a,0xffffff,2106412),i=J(0xffffff);n(1.17),e(X(mw(.36,.1),i,0,1.8,-.04),hw(.34,.55,r,0,2.08,-.06,-.1,0,10),hw(.16,.42,r,.2,2.27,-.1,0,-1.9),X(pw(.12),i,.42,2.16,-.1)),e(X(new b3(.27,9,7).scale(1,1.15,.6),i,0,1.27,.36),X(Z(.34,.09,.1),i,0,1.49,.41),X(pw(.05),J(0xe88a72),0,1.57,.41),X(fw(.49,.12,9,.47),Y.dark,0,.82,0),X(Z(.2,.17,.06),Y.gold,0,.82,.48))},lobo({add:e,colors:t}){let n=t(8226708,0xe6ebf0,3883855);for(let t of[-.22,.22])e(hw(.14,.34,n,t,1.93,0,0,0,5),hw(.077,.24,Y.frost,t,1.92,.05,0,0,5));e(hw(.16,.75,n,0,.45,-.62,-2.2))},lenhador({add:e,colors:t}){t(0xb3292b,3811874,3494010);let n=J(3811874);for(let t of[.74,.98])e(X(fw(.455-(t-.5)*.17,.07),Y.dark,0,t,0));e(X(fw(.4,.3,9,.3),J(2830138),0,1.86,-.03),X(pw(.12),n,0,2.06,-.03),X(Z(.34,.24,.12),J(7028514),0,1.4,.36))},viking({add:e,colors:t}){t(7031344,0xb9a184,4864556);let n=J(0xe0a03a);e(X(new b3(.42,10,6,0,Math.PI*2,0,Math.PI/2),Y.steel,0,1.64,-.04),X(fw(.43,.08,10),Y.gold,0,1.67,-.04),hw(.1,.5,Y.bone,-.5,1.95,-.04,0,.45),hw(.1,.5,Y.bone,.5,1.95,-.04,0,-.45),hw(.22,.55,n,0,1.2,.36,Math.PI),X(Z(.36,.14,.12),n,0,1.43,.37),X(fw(.42,.1),Y.dark,0,.8,0),X(Z(.14,.14,.06),Y.gold,0,.8,.42))},mago({add:e,colors:t}){let n=t(4931488,0xf2c94c,2761559);e(X(fw(.6,.05,12),n,0,1.8,-.05),hw(.36,.85,n,0,2.22,-.08,-.12,0,10),X(fw(.37,.08,12),Y.gold,0,1.87,-.05),hw(.23,.75,Y.frost,0,1.12,.38,Math.PI+.1),X(Z(.32,.12,.1),Y.frost,0,1.45,.38));for(let[t,n,r]of[[-.12,2.1,.2],[.13,2.28,.1],[-.27,.8,.35],[.28,.98,.29]])e(X(new g3(.06),Y.gold,t,n,r))},urso({add:e,colors:t,widen:n}){let r=t(5913899,8017468,4402207);n(1.25);for(let t of[-.29,.29])e(X(pw(.15),r,t,1.88,-.02),X(pw(.08),Y.snout,t,1.89,.1));e(X(pw(.46),r,0,1.6,-.03),X(pw(.2),Y.snout,0,1.5,.42),X(pw(.08),Y.dark,0,1.56,.6),...gw(.17,1.7,.4),X(pw(.3),Y.snout,0,.92,.33))},neve({add:e,colors:t,hide:n}){t(0xf4f8fc,0xf4f8fc,4863014),n(...vw);let r=J(2106412),i=J(0xc63b3b);e(X(pw(.5),Y.frost,0,.78,0),X(pw(.4),Y.frost,0,1.52,0),hw(.07,.42,J(0xf07a1c),0,1.52,.55,Math.PI/2),...gw(.14,1.64,.35,.05,r),...[.68,.9].map(e=>X(pw(.05),r,0,e,.48))),e(X(mw(.33,.09),i,0,1.18,0),X(Z(.15,.4,.08),i,.18,1,.42),X(fw(.46,.05,12),r,0,1.86,0),X(fw(.29,.4,12),r,0,2.06,0),X(fw(.3,.08,12),i,0,1.92,0))},dragao({add:e,colors:t,hide:n}){let r=t(0xc4302b,0xf0b23c,8134429),i=J(0xf0b23c);n(`hood`,`collar`,`face`),e(X(pw(.42),r,0,1.6,0),X(Z(.42,.26,.42),r,0,1.48,.42),...gw(.1,1.58,.64,.035),hw(.09,.45,i,-.24,2.06,-.1,-.4,.25),hw(.09,.45,i,.24,2.06,-.1,-.4,-.25),X(pw(.27),i,0,.96,.24),...gw(.2,1.76,.34,.07,Y.flameCore),hw(.17,.85,r,-.35,.5,-.65,-2,.5));let a=new l4([[0,0],[.85,.75],[.95,.1],[.62,.2],[.5,-.2],[.28,0],[0,-.35]].map(([e,t])=>new W(e,t))),o=J(0xe8742c,{side:2});for(let t of[-1,1]){let n=X(new y3(a),o,t*.2,1.3,-.35);n.scale.x=t,n.rotation.y=t*.3,e(n)}},farol({add:e,colors:t,hide:n}){t(0xf6f1e6,0xf6f1e6,2831942),n(`coat`,`hem`,`hood`,`collar`);let r=J(0xd23a2e),i=J(0xf6f1e6),a=e=>new yv({color:0xffc93c,transparent:!0,opacity:e,depthWrite:!1,side:2});[0,1,2,3].forEach(t=>e(X(fw(.56-t*.06,.27,12,.5-t*.06),t%2?i:r,0,.6+t*.27,0))),e(X(fw(.6,.12,12),Y.dark,0,.46,0),X(pw(.3),i,0,1.55,-.03)),e(X(fw(.5,.08,12),Y.dark,0,1.86,0),X(mw(.49,.035),Y.gold,0,2.02,0),X(fw(.3,.46,12),Y.flameCore,0,2.13,0,!1));for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e(X(Z(.05,.46,.05),Y.gold,Math.sin(n)*.32,2.13,Math.cos(n)*.32))}e(X(fw(.36,.06,12),Y.gold,0,2.38,0),hw(.33,.28,r,0,2.55,0,0,0,12),X(pw(.08),Y.gold,0,2.73,0),X(pw(.62),a(.22),0,2.13,0,!1));let o=new K;o.position.y=2.13,o.rotation.y=1.1;let s=a(.75);s.vertexColors=!0;for(let e of[-1,1]){let t=new l2(.5,.12,2.4,12,1,!0),n=t.getAttribute(`position`);t.setAttribute(`color`,new b0(Array.from({length:n.count},(e,t)=>[1,1,1,.5-n.getY(t)/2.4]).flat(),4));let r=X(t,s,e*1.45,0,0,!1);r.rotation.z=-e*Math.PI/2,o.add(r)}_w||(o.children[0].onBeforeRender=()=>{o.rotation.y=performance.now()/900}),e(o)}},bw=new Set(Object.values(Y));function xw(e,t){let n=Object.hasOwn(yw,t)?yw[t]:null;if(!n)return()=>{};let r=new K,i=vw.map((t,n)=>e.body.children[n]),a=e.arm.children[0],o=e.legs.map(e=>e.children[0]),s=[...i,a,...o].map(e=>({m:e,material:e.material,visible:e.visible,scale:e.scale.clone()})),c=[],l=(e,...t)=>{let n=J(e);c.push(n);for(let e of t)e.material=n;return n},[u,d,f,p]=i;return n({add:(...e)=>{r.add(...e)},colors(e,t,n){return t!==void 0&&l(t,d,p),n!==void 0&&l(n,...o),l(e,u,f,a)},hide:(...e)=>{for(let t of e)i[vw.indexOf(t)].visible=!1},widen(e){for(let t of[u,d])t.scale.set(e,1,e)}}),e.body.add(r),()=>{e.body.remove(r);for(let{m:e,material:t,visible:n,scale:r}of s)e.material=t,e.visible=n,e.scale.copy(r);r.traverse(e=>{e instanceof uy&&(e.geometry.dispose(),bw.has(e.material)||e.material.dispose())});for(let e of c)e.dispose()}}var Sw=new G(4.5,13,10.5),Cw=20,ww=`Mochila cheia!`,Tw={go:.8,stay:1.5,back:.7},Ew={go:0,stay:1.5,back:.6},eT={captain:3.1,tamer:3.7,life:4.5,rise:.08},tT={lake:{x:-20.5,z:0},woods:{x:21.5,z:0},mine:{x:9.5,z:-24},ship:{x:-42.5,z:0},valley:{x:49,z:0},peak:{x:-25.5,z:-20}},nT=new Map;function rT(e){let t=nT.get(e);return t||(t=e.clone(),Object.assign(t,{transparent:!0,opacity:.3,depthWrite:!1}),nT.set(e,t)),t}var iT=new yv({color:1911354}),aT=new l2(.15,.15,.85,8).rotateZ(Math.PI/2),oT=Z(.5,.1,.28),sT=new g3(.24).scale(1.9,.62,.8),cT=new u2(.2,.28,4).rotateZ(-Math.PI/2).scale(1,1,.5);function lT(){let e=X(sT,Y.scale);return e.add(X(cT,Y.scale,-.5,0,0)),e}var uT=()=>X(aT,[Y.bark,Y.cut,Y.cut]),dT=new f2(.24).scale(1.35,.65,1),fT=new l2(.06,.06,.8,6).rotateZ(Math.PI/2);function pT(){let e=X(dT,Y.meat);return e.add(X(fT,Y.bone,.12,0,0)),e}var mT={log:uT,fish:lT,meat:pT,iron:sw,gear:ew,pelt:SC},hT={iron:F,gear:ge,pelt:Ct},gT={dark:`A tocha apagou!`,ice:`O gelo quebrou!`,wolf:`Os lobos te pegaram!`,cold:`Você congelou!`},_T=e=>new G(0,e%Cw*.26,-Math.floor(e/Cw)*.42),vT={plain:{fill:`rgba(29,42,58,.82)`,edge:`#fff`,width:12,dash:[44,22],outline:0},big:{fill:`#b36b00`,edge:`#ffd257`,width:20,dash:[],outline:4}},yT=new Map,bT=class{look;group=new K;canvas=document.createElement(`canvas`);texture;key=``;constructor(e,t=`plain`){this.look=t,this.canvas.width=this.canvas.height=384,this.texture=new n2(this.canvas),this.texture.colorSpace=sh,this.texture.anisotropy=4;let n=sr*2.3*(t===`big`?cr:1),r=X(new _3(n,n).rotateX(-Math.PI/2),new yv({map:this.texture,transparent:!0,depthWrite:!1}),0,.04,0,!1);this.group.add(r),this.group.position.set(e.x,0,e.z),this.group.rotation.y=Math.atan2(Sw.x,Sw.z)}draw(e,t,n,r){let i=[e,...t.map(e=>e.icon)].map(e=>e&&ps(e)),a=[e,...t.map(e=>`${e.icon??``}${e.text}`),n.toFixed(3),r,i.map(e=>e===null?0:1)].join(`|`);if(a===this.key)return;this.key=a;let o=this.canvas.getContext(`2d`);o.clearRect(0,0,384,384),o.beginPath(),o.arc(192,192,168,0,7);let s=vT[this.look];o.fillStyle=s.fill,o.fill(),o.save(),o.clip(),o.fillStyle=r,o.fillRect(0,384-360*n-(n?24:0),384,384),o.restore(),o.lineWidth=s.width,o.setLineDash(s.dash),o.strokeStyle=s.edge,o.stroke(),o.fillStyle=`#fff`,o.textBaseline=`middle`;let c=t.length-1,l=c>1?92:t.length===0?220:t.length===1?172:136,u=c>1?34:t.length===0?82:t.length===1?52:40;i[0]&&(s.outline&&o.drawImage(function(e,t,n,r){let i=`${e}|${n}|${r}`,a=yT.get(i);if(a)return a;a=document.createElement(`canvas`),a.width=a.height=n+r*2;let o=a.getContext(`2d`);for(let e=0;e<24;e++)o.drawImage(t,r+Math.cos(e/12*Math.PI)*r,r+Math.sin(e/12*Math.PI)*r,n,n);return o.globalCompositeOperation=`source-in`,o.fillStyle=`#fff`,o.fillRect(0,0,a.width,a.height),yT.set(i,a),a}(e,i[0],l,s.outline),192-l/2-s.outline,u-s.outline),o.drawImage(i[0],192-l/2,u,l,l)),t.forEach((e,n)=>{let r=n===t.length-1,a=r?t.length===1?272:c>1?300:280:c>1?160+Math.floor(n/2)*58:204,s=r||c<2||n%2==0&&n===c-1?192:n%2?266:118,l=r?c>1?60:70:c>1?40:48;o.font=`800 ${l}px system-ui, sans-serif`;let u=Math.min(c>1&&!r?88:224,o.measureText(e.text).width),d=i[n+1],f=e.icon?l+8:0;o.textAlign=`left`,d&&o.drawImage(d,s-(u+f)/2,a-l/2-2,l,l),o.fillText(e.text,s-(u+f)/2+f,a,u)}),this.texture.needsUpdate=!0}};function xT(e,t){let n=new K,r=new K,i=[-.17,.17].map(e=>{let t=new K;return t.position.set(e,.5,0),t.add(X(Z(.23,.5,.28),Y.dark,0,-.25,.02)),t});r.add(X(new l2(.3,.46,.8,9),e,0,.88,0)),r.add(X(new x3(.41,.09,6,12).rotateX(Math.PI/2),Y.fur,0,.55,0)),r.add(X(new h3(.37,1),e,0,1.55,-.04)),r.add(X(new x3(.26,.09,6,12),Y.fur,0,1.55,.24)),r.add(X(new b3(.25,9,7),Y.skin,0,1.55,.14));let a=new K;a.position.set(.4,1.1,.05),a.add(X(Z(.18,.18,.5),e,0,0,.2)),a.add(X(Z(.08,.95,.08),Y.bark,0,.25,.46));let o=X(Z(.08,.28,.36),Y.steel,0,.62,.6);a.add(o);let s=new K;s.position.set(0,.8,-.55);let c=Array.from({length:t},(e,t)=>{let n={log:uT(),fish:lT(),meat:pT(),iron:sw(),gear:ew(),pelt:SC()},r={group:new K,items:n};return r.group.position.copy(_T(t)),r.group.visible=!1,r.group.add(...Object.values(n)),s.add(r.group),r}),l=new K;return l.position.set(.4,1.1,.2),l.add(X(new l2(.03,.05,1.9,5).rotateX(Math.PI/2.6),Y.bark,0,.4,.75)),l.add(X(new l2(.012,.012,1.6,3),Y.frost,0,.05,1.55,!1)),l.visible=!1,r.add(l),r.add(a,s),n.add(r,...i),{root:n,body:r,legs:i,arm:a,blade:o,stack:s,slots:c,rod:l,stride:0,swing:1}}function ST(e,t,n){e.slots.forEach((e,r)=>{if(e.group.visible=r<t,r<t)for(let t of Object.keys(e.items))e.items[t].visible=t===n(r)})}function CT(e,t,n,r){e.root.position.set(t.x,0,t.z);let i=t.angle-e.root.rotation.y;e.root.rotation.y+=Math.atan2(Math.sin(i),Math.cos(i))*Math.min(1,r*14),e.stride=t.moving?e.stride+r*n*2.4:0,e.legs.forEach((t,n)=>{t.rotation.x=Math.sin(e.stride+n*Math.PI)*.7}),e.body.position.y=Math.abs(Math.sin(e.stride))*.08,e.swing=Math.min(1,e.swing+r/.32),e.arm.rotation.x=e.swing<1?Math.sin(e.swing*Math.PI)*1.5-.3:-.1}function wT(){let e=new K,t=new K;t.add(X(new h3(.34,1).scale(.8,.85,1.2),Y.hare,0,.36,0)),t.add(X(new h3(.22,1),Y.hare,0,.62,.36));for(let e of[-.09,.09])t.add(X(Z(.08,.42,.06),Y.hare,e,.95,.28));return t.add(X(new h3(.12,0),Y.frost,0,.42,-.44)),e.add(t),{root:e,body:t}}function TT(e,t){let n=new K;n.position.set(e.x,0,e.z),n.rotation.y=t*2.4,n.add(X(new l2(.1,.34,3.2,6),Y.snag,0,1.6,0));for(let[e,t,r]of[[1.7,.9,0],[2.2,-.8,1.2],[2.6,.7,2.6]]){let i=new K;i.position.y=e,i.rotation.set(0,r,t),i.add(X(new l2(.04,.09,1.2,5),Y.snag,0,.6,0)),n.add(i)}return n}function ET({positions:e,colors:t}){let n=new sv;n.setAttribute(`position`,new _0(e,3).setUsage(35048)),n.setAttribute(`color`,new _0(t,4).setUsage(35048)),n.setIndex(Array.from({length:aC.points-1},(e,t)=>[0,1,2,2,1,3].map(e=>t*2+e)).flat());let r=new uy(n,new yv({color:9414344,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return r.position.y=.035,r.frustumCulled=!1,r.visible=!1,r}function eE(){let e=new K;return e.add(X(new h3(.5,1).scale(1,.85,1),Y.sack,0,.42,0)),e.add(X(new u2(.24,.4,6),Y.sack,0,.98,0)),e}function tE(e){let t=new K;t.position.set(e.x,0,e.z);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;t.add(X(new f2(.3),Y.rock,Math.cos(n)*1.15,.15,Math.sin(n)*1.15))}for(let e=0;e<4;e++){let n=uT();n.scale.setScalar(1.7),n.position.y=.3+e*.12,n.rotation.y=e*Math.PI/4,t.add(n)}let n=new K;n.add(X(new u2(.75,2.2,7),Y.flame,0,1.5,0,!1)),n.add(X(new u2(.45,1.4,7),Y.flameCore,.1,1.15,.35,!1)),n.visible=!1;let r=new hb(0xff9a3c,0,22,1.4);return r.position.y=2.5,t.add(n,r),{group:t,flame:n,light:r}}var nE=e=>new uy(new l2(e*.75,e,7,16,1,!0),Y.cue),rE=()=>X(new u2(.12,.7,4).rotateX(Math.PI/2),Y.bark),iE=`survivor:atualizou`;function aE({release:e,load:t,storage:n,now:r=Date.now}){let i=-1/0,a=0,o=e=>Math.abs(r()-e)<6e5;return{async look(){if(!(e===null||o(i))){i=r();try{let e=(await t())?.release;Number.isInteger(e)&&(a=e)}catch{}}},ready:()=>e!==null&&a>e&&!function(){try{let e=JSON.parse(n.getItem(iE)??`null`);return!!e&&e.release>=a&&o(e.at)}catch{return!1}}(),async confirm(n=4e3){let o=new Promise((e,t)=>setTimeout(()=>t(Error(`demorou`)),n));try{let n=(await Promise.race([t(),o]))?.release;if(e!==null&&Number.isInteger(n)&&n>e)return!0}catch{}return i=r(),a=0,!1},trying(){try{n.setItem(iE,JSON.stringify({release:a,at:r()}))}catch{}}}}function oE(e,t){let n=t?.id??``;if(!t||e.skins.includes(n))return{name:t?.name??`Casaco laranja`,note:t?``:`O de sempre`,secret:!1,ready:e.skin!==n,action:e.skin===n?`Usando`:`Usar`};let r=Cc(e,t),i=t.money-e.money;return{name:`???`,note:r?`${r.amount===1?`Falta`:`Faltam`} ${f(r.mat,mn(r.amount))}`:i>0?`Faltam $${mn(i)}`:`Já dá para comprar`,secret:!0,ready:!r&&i<=0,action:null}}var sE=(e,t,n)=>e.action||!t?`${e.name}: ${e.action}`:`Roupa em segredo ${n}: ${mn(t.mats)} de cada material e $${mn(t.money)}. ${e.note}`,cE=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function lE(e,t,...n){let r=document.createElement(e);return r.className=t,r.append(...n),r}var uE=(e,t)=>e!==``&&t.wonAt!==null,dE=10800,fE=18e3,pE=e=>e<dE?0:1+Math.floor((e-dE)/fE),mE=(e,{game:t,sawEnd:n,supportSeen:r,supportTaps:i})=>uE(e,t)&&n&&i===0&&pE(t.time)>pE(r);function hE(e){e.supportTaps++,e.game.time+=.001}var gE=[{version:`v0.0.8`,items:[{icon:`pack`,text:`Surgiu uma mochila misteriosa na floresta`}]},{version:`v0.0.7`,items:[{icon:`log`,text:`A lenha da Nina vale mais a cada nível dela`},{icon:`options`,text:`Em Opções: desligue as dicas ou fixe sempre o próximo objetivo`},{icon:`crew`,text:`Convide um amigo com o seu link`}]},{version:`v0.0.6`,items:[{icon:`cloud`,text:`Salve seu jogo na sua conta e continue em outro aparelho`}]},{version:`v0.0.5`,items:[{icon:`coat`,text:`Acendeu o farol? Há dez roupas em segredo na porta da cabana.`}]},{version:`v0.0.4`,items:[{icon:`talk`,text:`Conte o que está achando do jogo, direto pela pausa`}]},{version:`v0.0.3`,items:[{icon:`money`,text:`Os círculos só cobram quando você para neles`}]}],_E=gE[0],vE=`survivor:novidades`;async function yE(e,t,n){let r=t.trim();if(n.touch&&n.share)try{return await n.share({title:`Survivor`,...r?{text:r}:{},url:e}),`shared`}catch(e){if(e.name===`AbortError`)return`cancelled`}try{return await n.copy(r?`${r}
${e}`:e),`copied`}catch{return`shown`}}function bE({link:e,device:t}){let n=null;return{open:()=>{n={url:e(),sending:!1}},close:()=>{n=null},async send(e){let r=n;if(!r||r.sending)return null;r.sending=!0;let i=await r.url;if(r!==n)return null;let a=await yE(i,e,t());return r.sending=!1,r===n?{said:a,url:i}:null}}}function xE(e,t){try{return e.getItem(t)===`on`}catch{return!1}}function SE(e,t,n){try{e.setItem(t,n?`on`:`off`)}catch{}}var CE=`survivor:som`;function wE(e){try{return e.getItem(CE)!==`off`}catch{return!0}}var TE=e=>/iPhone|iPad|iPod/.test(e.userAgent)||/Macintosh/.test(e.userAgent)&&e.maxTouchPoints>1,EE=e=>TE(e)&&!e.audioSession,eD=()=>typeof navigator>`u`?void 0:navigator.audioSession;function tD(e,{on:t=!0,session:n=eD()}={}){let r=null,i=0,a=0;function o(e,n,i,a,o,s=0){if(!t||!r||r.state!==`running`)return;let c=r.currentTime+s,l=r.createOscillator(),u=r.createGain();l.type=o,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(n,c+i),u.gain.setValueAtTime(a,c),u.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(u).connect(r.destination),l.start(c),l.stop(c+i)}function s(e){let t=performance.now();return i=t-a<600?Math.min(i+1,14):0,a=t,e*2**(i/12)}function c(e){try{n&&(n.type=e)}catch{}}function l(){r?.close().catch(()=>{}),r=null}function u(){if(t){c(`playback`);try{(r??=new AudioContext).state!==`running`&&r.resume().catch(()=>{})}catch{}}}for(let t of[`pointerup`,`touchend`,`click`,`mousedown`,`keydown`])e.addEventListener(t,u,{capture:!0,passive:!0});return e.addEventListener(`visibilitychange`,l),{toggle(){return(t=!t)?u():(l(),c(`auto`)),t},chop:()=>o(190,70,.09,.25,`triangle`),fall:()=>o(120,38,.3,.3,`triangle`),pick:()=>{let e=s(330);o(e,e*1.2,.08,.12,`sine`)},sell:()=>{let e=s(520);o(e,e*1.05,.09,.1,`triangle`)},fish:()=>{let e=s(440);o(e,e*1.6,.11,.12,`sine`)},open:()=>[262,330,392,523,659].forEach((e,t)=>o(e,e,.5,.12,`triangle`,t*.14)),found:()=>[440,587].forEach((e,t)=>o(e,e,.16,.13,`sine`,t*.12)),hunt:()=>{let e=s(300);o(e,e*1.8,.12,.13,`triangle`)},shoot:()=>{o(620,180,.1,.16,`triangle`),o(150,80,.1,.2,`sine`,.12)},roar:()=>{o(130,55,.7,.35,`sawtooth`),o(95,48,.8,.3,`square`,.05)},caught:()=>[330,262,196,131].forEach((e,t)=>o(e,e*.94,.24,.16,`triangle`,t*.13)),lift:()=>o(170,90,.18,.22,`triangle`),deliver:()=>[392,523,659,784].forEach((e,t)=>o(e,e,.24,.14,`triangle`,t*.09)),regain:()=>[392,523,659].forEach((e,t)=>o(e,e,.14,.13,`sine`,t*.08)),hire:()=>[392,494,587,784].forEach((e,t)=>o(e,e,.22,.13,`triangle`,t*.1)),cash:()=>{o(880,890,.09,.12,`sine`),o(1320,1330,.16,.12,`sine`,.07)},pay:()=>o(420,380,.04,.05,`square`),dig:()=>o(900,420,.06,.12,`square`),ore:()=>{o(520,180,.16,.2,`triangle`),o(1400,1100,.12,.08,`sine`,.05)},store:()=>{let e=s(380);o(e,e*1.1,.07,.1,`triangle`)},win:()=>[523,659,784,1047,1319].forEach((e,t)=>o(e,e,.7,.09,`triangle`,.4+t*.16)),gust:()=>{o(240,90,1.4,.1,`sawtooth`),o(520,180,1.2,.05,`sine`,.1)},stock:()=>o(520,660,.08,.07,`triangle`),howl:()=>o(330,620,.7,.09,`sine`),light:()=>o(300,700,.18,.08,`triangle`),haul:()=>o(880,1175,.12,.07,`triangle`),faint:()=>[294,220,165,110].forEach((e,t)=>o(e,e*.94,.28,.16,`sine`,t*.15)),forge:()=>{[0,.16,.32].forEach(e=>o(1250,700,.12,.14,`square`,e)),[523,784,1047].forEach((e,t)=>o(e,e,.24,.13,`triangle`,.45+t*.09))},dress:()=>[784,988,1319].forEach((e,t)=>o(e,e,.18,.12,`triangle`,t*.08)),level:()=>[659,880].forEach((e,t)=>o(e,e,.16,.13,`triangle`,t*.08)),buy:()=>[523,659,784,1047].forEach((e,t)=>o(e,e,.2,.13,`triangle`,t*.09))}}var Q=e=>document.getElementById(e);function nD(e,t){e.textContent!==t&&(e.textContent=t)}function $(e,t,...n){let r=document.createElement(e);return r.className=t,r.append(...n),r}var rD=e=>`$${pn(e)}`;function iD(e,t=``){let n=$(`li`,e.ok?`need ok`:`need`,us(e.icon),$(`span`,``,e.name),$(`b`,``,e.icon===`money`?`$${pn(e.have)}/$${mn(e.amount)}`:`${pn(e.have)}/${mn(e.amount)}`,$(`span`,`sr`,e.ok?`, completo`:`, falta`)));return e.where&&!t.includes(e.where)&&n.append($(`small`,``,e.where)),n}function aD(e,t){let n=$(`button`,`pin`);return n.type=`button`,n.dataset.pin=e,n.dataset.title=t,n}function oD(e,t=``){return $(`li`,e.ready?`card ready`:`card`,$(`div`,`head`,$(`span`,`face`,us(e.icon)),$(`div`,``,$(`h3`,``,e.title,...e.ready?[$(`span`,`best`,`Já dá para pagar`)]:[]),$(`p`,``,e.effect))),$(`ul`,`needs`,...[...e.needs].sort((e,t)=>Number(e.ok)-Number(t.ok)).map(e=>iD(e,t))),$(`p`,`where`,e.where),...e.warn?[$(`p`,`warn`,e.warn)]:[],aD(e.pin,e.title))}function sD(e){return $(`li`,``,us(e.icon),$(`div`,``,$(`b`,``,e.name),$(`small`,``,e.where),...e.note?[$(`small`,`note`,e.note[0].toUpperCase()+e.note.slice(1))]:[]),$(`b`,`count`,e.count))}function cD(e,...t){let n=e.up?.ready?$(`small`,`can`,`Pode melhorar`):$(`small`,``,e.doing),r=$(`details`,``,$(`summary`,``,$(`span`,`face`,us(e.icon)),$(`span`,`who`,$(`b`,``,e.name,...e.up?[$(`span`,`level`,`Nível ${e.up.level}`)]:[]),n),...e.rate?[$(`span`,`rate`,$(`b`,``,e.rate),$(`small`,``,`por minuto`))]:[]),...e.up?.ready?[$(`p`,``,e.doing)]:[],...t,...function(e,t){return e?e.hidden?[$(`p`,`up`,`O próximo nível pede algo que ninguém achou ainda.`)]:[$(`div`,`up`,$(`p`,``,`Nível ${e.level+1}, com o Ferreiro: ${e.gain}`),$(`ul`,`needs`,...e.needs.map(e=>iD(e))),aD(e.pin,`${t} nível ${e.level+1}`))]:[]}(e.up,e.name));return r.setAttribute(`name`,`ajudantes`),$(`li`,`crew`,r)}function lD(){try{return window.localStorage}catch{return{getItem:()=>null,setItem(){},removeItem(){}}}}var uD=new URLSearchParams(location.search),dD=`https://survivor-resultados.survivor-resultados.workers.dev/resultados`,fD=function(e){let t=e.trim();return/^https:\/\/livepix\.gg\/[\w.-]+\/?$/.test(t)?t:``}(`https://livepix.gg/chicobentojr`),pD=lD(),mD=function({url:e,storage:t,fresh:n=!1,author:r=null,dev:i=!1,invitedBy:a=null,played:o=!0,post:s=mc,ask:c=hc}){let l=pc(null),u=!1,d=null,f={};function p(){try{let e=t.getItem(ic);e!==null&&(l={...pc(e),...f})}catch{}return l}function m(e){l={...p(),...e};let n=JSON.stringify(l),r=!1;try{t.setItem(ic,n),r=t.getItem(ic)===n}catch{}return f=r?{}:{...f,...e},r}function h(e=Math.random){let t=p().nickname,n;do n=cc(e);while(n===t);return n}let g=fc(a)&&!o&&!p().from&&l.code!==a&&function(){try{return t.getItem(ic)===null}catch{return!1}}(),_=m({...r===null?{}:{test:r!==`nao`},...g?{from:a}:{},...n&&p().sent?{run:l.run+1,sent:!1}:{},...p().asked&&!l.nickname?{nickname:h()}:{}}),v=_&&e!==``,y=e=>[...e.replace(/\p{C}/gu,``).trim()].slice(0,24).join(``).trim();return{active:v,kept:_,asks:()=>_&&!p().asked,meet(e,t){let n=y(e);_&&(n||!p().asked)&&m({nickname:n||t,asked:!0})},me:p,sender(){let{on:e,code:t,nickname:n,test:r,apart:a}=p();return!e&&!a&&m({apart:dc()}),{code:e?t:l.apart,linked:e,nickname:n,test:r||i}},suggest:h,async invite(){let{on:t,code:n,invite:r}=p();if(!v||!t)return null;if(r)return r;try{let t=await c(new URL(`convite`,e).href,JSON.stringify({v:1,code:n,invite:dc()})),r=t.body?.invite;return t.status!==200||!fc(r)?null:(p().code===n&&m({invite:r}),r)}catch{return null}},setNickname:(e,t)=>void(_&&m({nickname:y(e)||t})),setOn:e=>void(v&&m({on:e})),adopt({on:e,code:t,run:n,seq:r,sent:i,nickname:a,taken:o}){let s=p(),c=t===null||t===s.code,l={on:e};c?t!==null&&Object.assign(l,{seq:Math.max(r,s.seq),run:Math.max(n,s.run),sent:n>s.run?i:s.sent||n===s.run&&i}):Object.assign(l,{code:t,run:n,seq:r,sent:i,invite:``,from:``}),a&&(!c||!s.asked||o)?Object.assign(l,{nickname:a,asked:!0}):o&&Object.assign(l,{nickname:``,asked:!1}),o&&(l.apart=``),Object.keys(l).some(e=>l[e]!==s[e])&&m(l)},restart:()=>void m({run:p().run+1,sent:!1}),forget(){m({...pc(null),on:p().on,test:l.test})},send:function(t,n=null){if(!v||u||t.game.time===0)return;let{code:r,nickname:a,on:o,test:c,run:l,seq:f,from:h}=p();if(!o||!a)return;let g={v:1,code:r,run:l,nickname:a,test:c||i,data:uc(t,n),...h?{invite:h}:{}},_=JSON.stringify(g);if(_===d||!m({seq:f+1,sent:!0}))return;d=_;let y=()=>{d===_&&(d=null)};try{s(e,JSON.stringify({...g,seq:f+1})).then(e=>{e||y()},y)}catch{y()}},close(){u=!0}}}({url:dD,storage:pD,fresh:ml(_D())===null,author:uD.get(`autor`),dev:!1,invitedBy:uD.get(`code`),played:_D()!==null}),hD=()=>!0,gD=function({url:e,storage:t,results:n,release:r,idle:i,post:a=Sl}){let o=e!==``&&n.kept&&typeof crypto<`u`&&!!crypto.subtle,s=r??0,c=JSON.parse(pl(sl())).version,l=`off`,u=null,d=null;function f(){try{return xl(t.getItem(gl))??vl()}catch{return vl()}}function p(e){try{return t.setItem(gl,JSON.stringify({...f(),...e})),!0}catch{return!1}}let m=()=>{try{return t.getItem(`survivor:jogo`)??pl(sl())}catch{return pl(sl())}},h=()=>ml(m())??sl(),g=(e,t=f().epoch)=>`${t}:${e}`,_=()=>{let e=f();return e.mark!==g(h().game.time,e.epoch)},v=()=>{let e=f(),[t,n]=e.mark.split(`:`);return e.mark&&Number(t)===e.epoch?Number(n):null},y=()=>{try{let e=t.getItem(al);return(v()??0)>0&&(e===null||!ml(e))}catch{return!1}},b=()=>({id:dc(),text:m(),release:s}),x=()=>[...f().outbox,b()].slice(-3);function S(e,t,n,r={}){let i=e.find(e=>e.owner===t),a=[...i?.outbox??[]];for(let e of n)a.some(t=>t.id===e.id)||a.push(e);let o={...i?.todo,...r.novidades===void 0?{}:{novidades:r.novidades},...r.enviar===!1?{enviar:!1}:{}};return!t||!a.length&&!Object.keys(o).length?e:[...e.filter(e=>e.owner!==t),{owner:t,outbox:a.slice(-3),todo:o}].slice(-3)}let C=()=>{let{first:e,prev:t}=f();return e&&t!==null};class w extends Error{state;constructor(e){super(e),this.state=e}}async function T(t,n,r,i=!1){let{key:o}=f(),s;if(!o)throw new w(`off`);try{s=await a(new URL(`conta/${t}`,e).href,JSON.stringify({chave:o,...n}),i)}catch{throw new w(`offline`)}if(f().key!==o)throw new w(`off`);if(r.includes(s.status)){if(s.status<400&&!bl(s.body))throw new w(`offline`);return t!==`apagar`&&f().erasing&&p({erasing:!1}),s}throw s.status===401?f().erasing?(L(),new w(`off`)):(I()||p({key:``,open:``}),new w(`ended`)):new w(s.status===426?`update`:s.status===400||s.status===413?`refused`:`offline`)}let E=async e=>{try{return l=await e()}catch(e){return e instanceof w?l=e.state:(console.error(e),l=`offline`)}};function D(e){if(f().todo.enviar!==void 0)return;let t=C();t&&ae(),e.jogador===null&&(e.enviar||t)?(n.adopt({on:e.enviar,code:dc(),run:0,seq:0,sent:!1,nickname:null,taken:t}),e.enviar&&p({todo:{...f().todo,jogador:n.me().code}})):n.adopt({on:e.enviar,code:e.jogador,run:e.partida,seq:e.envio,sent:e.enviado,nickname:e.apelido,taken:t})}function O(e){let{code:t}=n.me();D(e),n.me().code!==t&&n.restart(),p({prev:null})}let k=async()=>(await T(`ver`,{revisao:y()?-1:f().rev},[200])).body,A=()=>Object.keys(f().todo).length>0;async function j(e=!1){if(!A())return;let{todo:t}=f();await T(`opcoes`,t,[200],e),p({todo:Object.fromEntries(Object.entries(f().todo).filter(([e,n])=>t[e]!==n))})}async function M(){await j();for(let{id:e,text:t,release:n}of f().outbox)await T(`guardar`,{id:e,jogo:t,formato:JSON.parse(t).version,versao:n},[200,400,413]),p({outbox:f().outbox.filter(t=>t.id!==e)})}async function N(e=!1,t=0){let r=f(),i=m(),{time:a}=h().game,o=g(a,r.epoch),c=r.keep||a<(v()??0);if(new TextEncoder().encode(i).length>32768)return`refused`;let l=r.sent.find(e=>e.mark===o)?.id??dc();p({sent:[...r.sent.filter(e=>e.id!==l),{id:l,mark:o}].slice(-200)});let{status:u,body:d}=await T(`salvar`,{revisao:r.rev,gravacao:l,partida:n.me().run,jogo:i,formato:JSON.parse(i).version,versao:s,guardarAtual:c},[200,409],e);if(u===409)return P(d,t);let{revisao:_}=d;return _<f().rev?`ok`:(p({rev:_,mark:o,sent:[],keep:!1,first:!1,prev:null,open:``,at:Date.now()}),c&&!e?P(await k(),t):`ok`)}function ee(e,n,r=f().epoch){let i=ml(e);if(!i)return`broken`;try{if(t.setItem(al,e),t.getItem(`survivor:jogo`)!==e)return`refused`}catch{return`refused`}return p({rev:n,epoch:r,mark:g(i.game.time,r),sent:[],keep:!1,first:!1,prev:null,open:``,at:Date.now()}),`replaced`}async function P(e,t=0){if(e.jogo===null&&e.formato!==null&&e.revisao!==f().rev){if(t>2)throw new w(`offline`);return P(await k(),t+1)}if(p({email:e.email,kept:e.guardados,...f().todo.novidades===void 0?{news:e.novidades}:{}}),u=null,(e.formato??0)>c||(e.versao??0)>s)return`update`;let n=f();if(n.open===`foreign`&&Tl(e.jogo))return u=e,`foreign`;let r=n.sent.find(t=>t.id===e.gravacao);if(r)p({rev:e.revisao,mark:r.mark,sent:[],keep:!1,first:!1});else{let t=n.sent.find(t=>t.id===e.minha);t&&p({mark:t.mark,keep:!1,first:!1})}let a=async()=>{if(t>2)throw new w(`offline`);return await M(),N(!1,t+1)};return e.revisao===f().rev?(D(e),p({open:``}),y()&&e.jogo&&ml(e.jogo)?i()?ee(e.jogo,e.revisao):`later`:_()?a():(p({at:Date.now()}),`ok`)):e.jogo===null||!ml(e.jogo)||f().first&&_()&&!y()&&Tl(e.jogo)?(O(e),p({rev:e.revisao,mark:``,sent:[],keep:!Tl(e.jogo),open:``}),a()):_()&&!y()||e.revisao<f().rev?(p({open:`choice`}),u=e,`choice`):i()?(D(e),ee(e.jogo,e.revisao)):`later`}let te=e=>d??=E(e).then(async e=>{try{for(let e=0;e<3&&f().key&&A();e++)await j()}catch{}return e}).finally(()=>{d=null});function ne(){return!o||!f().key?Promise.resolve(l=f().owner?`ended`:`off`):te(async()=>(await M(),P(await k())))}async function re(e){for(;d;)await d;return te(e)}let ie=()=>!i()||_(),F=()=>{let{device:e,left:n}=f();u=null,l=`off`;try{t.setItem(gl,JSON.stringify({...vl(e),left:n}))}catch{}},ae=()=>{try{t.setItem(gc,JSON.stringify({text:``}))}catch{}};function I(){let{first:e,prev:t,epoch:n,owner:r,outbox:i,todo:a,left:o,erasing:s,device:c}=f();return!e||!t||n>0?!1:(u=null,l=`off`,p({...vl(c),...yl(t),left:s?o.filter(e=>e.owner!==t.owner):S(o.filter(e=>e.owner!==t.owner),r,i,a)}),!0)}function L(){I()||(F(),n.forget(),ae())}return{active:o,me(){let{key:e,owner:t,email:n,news:r,kept:i,outbox:a,at:s,secret:c,open:u}=f();return{linked:o&&e!==``,ended:o&&!e&&t!==``,email:n,news:r,kept:i,full:i.length+a.length>=3,at:s,state:l,waiting:d!==null,tried:c!==``,theirs:u===`foreign`}},holds:()=>o&&f().key!==``&&(f().open!==``||C()),taking:()=>o&&f().key!==``&&C(),conflict:()=>u?.jogo?{device:El(h()),account:El(ml(u.jogo))}:null,async begin(t=!1){let n=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replaceAll(`=`,``);p({secret:n});let r=new URL(`conta/entrar`,e);return r.searchParams.set(`segredo`,await Cl(n)),t&&r.searchParams.set(`novidades`,`1`),r.href},async arrive(t){let r=t.match(/^#conta=([\w-]+)$/)?.[1];if(!o||!r)return null;let{secret:i,device:s}=f();if(p({secret:``}),r===`desistiu`)return`gave-up`;if(r===`indisponivel`)return`unavailable`;if(r.length!==43||!i)return`failed`;let{code:c,on:l}=n.me(),u;try{u=await a(new URL(`conta/chave`,e).href,JSON.stringify({codigo:r,segredo:i,aparelho:s,jogador:l&&!f().owner?c:null,enviar:l||f().owner!==``}),!1)}catch{return`failed`}if(u.status!==200||!bl(u.body))return`failed`;let{chave:d,conta:m}=u.body,_=f(),v=h(),y=_.owner!==``&&_.email!==``&&_.email===m.email,b=_.left.find(e=>e.owner===m.conta);return(_.owner===m.conta?p({key:d}):p(y?{..._l(),outbox:_.outbox,key:d,owner:m.conta,kept:[],todo:l?{}:{enviar:!1},first:!0,prev:null,open:``,erasing:!1}:{..._l(),outbox:b?.outbox??[],todo:b?.todo??{},left:S(_.left.filter(e=>e.owner!==m.conta),_.owner,_.outbox,_.todo),key:d,owner:m.conta,kept:[],first:!0,mark:wl(v)?``:g(v.game.time,0),open:_.owner&&wl(v)&&Tl(m.jogo)?`foreign`:``,prev:_.owner?yl(_):null}))?re(async()=>!f().outbox.length&&!A()?P(m):(await M(),P(await k()))):`failed`},sync:ne,save(e=!1){let t=f();return o&&t.key&&e&&j(!0).catch(()=>{}),!o||!t.key||!_()?Promise.resolve(l):t.open?Promise.resolve(t.open):t.outbox.length||t.first?e?Promise.resolve(`offline`):ne():e?E(()=>N(!0)):te(()=>N())},choose(e){return re(async()=>{let t=u;if(!t?.jogo)return l;if(f().open!==`choice`)return P(await k());let{first:n}=f();if(e===`account`){if(!i())return`later`;let e=h(),{outbox:n}=f();if(wl(e)&&!p({outbox:x()}))return`refused`;D(t);let r=ee(t.jogo,t.revisao);return r===`replaced`?u=null:p({outbox:n}),r}return n?O(t):D(t),u=null,p({rev:t.revisao,mark:``,sent:[],keep:!0,first:!1,prev:null,open:``}),N()})},useHere:()=>re(async()=>u?f().open===`foreign`?(O(u),p({rev:u.revisao,mark:``,first:!1,open:``,prev:null}),u=null,N()):P(await k()):l),refuse:()=>re(async()=>f().open===`foreign`?(await T(`sair`,{},[200]),I()||F(),`ok`):P(await k())),restarted(){let e=f();if(!e.owner)return!0;let t=e.epoch+1,n=wl(h());return e.open===`foreign`&&e.prev?(u=null,p({epoch:t,mark:g(0,t),open:``,left:n?S(e.left,e.prev.owner,[...e.prev.outbox,b()]):e.left})):p({epoch:t,...n?{outbox:x()}:{}})},async recover(e){let t=await ne();return t===`ok`?re(async()=>{let{jogo:t}=(await T(`guardado`,{id:e},[200])).body,r=ml(t);if(!r)return`broken`;if(ie())return`later`;let i=pl(r),{rev:a,epoch:o}=f(),{status:l,body:u}=await T(`salvar`,{revisao:a,gravacao:dc(),partida:n.me().run+1,jogo:i,formato:c,versao:s,guardarAtual:!0,tirar:e},[200,409]);return l===409?P(u):ie()?`later`:(n.restart(),ee(i,u.revisao,o+1))}):t},async leave(){let e=await ne();return e!==`ok`&&e!==`replaced`?e:re(async()=>{if(!i())return`later`;if(await M(),_()||f().outbox.length||A())return`offline`;if(await T(`sair`,{},[200]),ie())return p({key:``,open:``}),`ended`;F();try{t.removeItem(al),t.removeItem(gc)}catch{}return n.forget(),`ok`})},erase:()=>re(async()=>{p({erasing:!0});try{await T(`apagar`,{},[200])}catch(e){if(e instanceof w&&e.state===`off`&&!f().key)return`ok`;throw e}return L(),`ok`}),setNews(e){p({news:e,todo:{...f().todo,novidades:e}})},setShare(e){if(C())return;n.setOn(e);let{jogador:t,...r}=f().todo;f().owner&&p({todo:{...r,enviar:e,...e?{jogador:n.me().code}:{}}})}}}({url:dD,storage:pD,results:mD,release:212,idle:()=>hD()});function _D(){try{return pD.getItem(al)}catch{return null}}var vD=e=>new Promise(t=>setTimeout(t,e,null));function yD(e){for(let e of document.querySelectorAll(`[data-icon]`))e.prepend(us(e.dataset.icon));let t=document.querySelector(`#load-chip img`),n=hl(pD),r=n.load(),i=r.game;i.bear.mode!==`roam`&&Object.assign(i.bear,{mode:`roam`,clock:0,rest:4});let a=Q(`field`),o=function(e,t,n){let r=new rC({canvas:e,antialias:!0});r.shadowMap.enabled=!0;let i=new u1;i.background=new s1(0xc4d4e4),i.fog=new l1(0xc4d4e4,24,46);let a=new pb(40,1,.1,80),o=new tb(0xdcebff,0x9a8f8a,1.9);i.add(o);let s=new vb(0xffe2bd,2.4);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),s.shadow.normalBias=.05,i.add(s,s.target);let c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=X(new _3(190,190).rotateX(-Math.PI/2),Y.snow);u.castShadow=!1;let d=X(new _3(82,2.6).rotateX(-Math.PI/2),Y.path,0,.03,0);d.castShadow=!1,i.add(u,d);let f=new f2(.75),p=[...function(){let e=[];for(let t=N.minX-1;t<=N.maxX+1;t+=1.7)e.push([t,N.minZ-1.4,1.5]),(t<7.2||t>11.8)&&e.push([t,N.maxZ+1.4,1.25]);for(let t=N.minZ;t<=N.maxZ;t+=1.7)e.push([N.minX-1.4,t,1.5],[N.maxX+1.4,t,1.5]);for(let t of[-19.4])e.push([7,t,1],[12,t,1]);return e}(),...function(){let e=[];for(let t=ue.minX-1;t<=ue.maxX+1;t+=1.6)e.push([t,ue.minZ-1.3,1.1],[t,ue.maxZ+1.3,1.1]);for(let t=ue.minZ;t<=ue.maxZ;t+=1.6)e.push([ue.minX-1.3,t,1.1]),Math.abs(t)>2.7&&e.push([ue.maxX+.6,t,1]);return e}(),...function(){let e=[];for(let t=ht.minX-1;t<=ht.maxX+1;t+=1.7)e.push([t,ht.minZ-1.4,1.25],[t,ht.maxZ+1.4,1.25]);for(let t=ht.minZ;t<=ht.maxZ;t+=1.7)e.push([ht.maxX+1.4,t,1.25]),Math.abs(t)>2.7&&e.push([ht.minX-.6,t,.95]);return e}(),...function(){let e=[];for(let t=Ee.minX-1;t<=Ee.maxX+1;t+=1.8)e.push([t,Ee.minZ-1.5,1.9]),(t<et.minX-1.3||t>et.maxX+1.3)&&e.push([t,Ee.maxZ+.5,1.1]);for(let t=Ee.minZ;t<=Ee.maxZ;t+=1.8)e.push([Ee.minX-1.5,t,1.6],[Ee.maxX+1.4,t,1.4]);return e}()],m=e=>Math.abs(e)<vn.maxZ+.9;for(let e=gn.minX-1;e<=gn.maxX+1;e+=1.4)(e<ee.minX-.6||e>ee.maxX+.6)&&p.push([e,gn.minZ-1.2]),p.push([e,gn.maxZ+1.2]);for(let e=gn.minZ;e<=gn.maxZ;e+=1.4)m(e)||p.push([gn.minX-1.2,e]),m(e)||p.push([gn.maxX+1.2,e]);for(let e=_n.minX-1;e<=_n.maxX+1;e+=1.4)Math.abs(e-nt[0].x)>2.7&&p.push([e,_n.minZ-1.2]),p.push([e,_n.maxZ+1.2]);for(let e=_n.minZ;e<=_n.maxZ;e+=1.4)m(e)||p.push([_n.minX-1.2,e]),m(e)||p.push([_n.maxX+.9,e]);for(let e=bn.minX-1;e<=bn.maxX+1;e+=1.4)p.push([e,bn.minZ-1.2],[e,bn.maxZ+1.2]);for(let e=bn.minZ;e<=bn.maxZ;e+=1.4)m(e)||p.push([bn.maxX+1.2,e]),m(e)||p.push([bn.minX-.9,e]);let g=new xy(f,Y.rock,p.length);g.castShadow=g.receiveShadow=!0;let _=new e1;p.forEach(([e,t,n=1],r)=>{_.position.set(e,.2,t),_.rotation.set(r*1.3,r*2.1,0),_.scale.setScalar((.8+r*37%10/18)*n),_.updateMatrix(),g.setMatrixAt(r,_.matrix)}),i.add(g,function(){let e=new K;e.position.set(nr.x,0,nr.z),e.add(X(Z(2.4,.9,.9),Y.wood,0,.45,0),X(Z(2.6,.12,1.1),Y.cut,0,.94,0));for(let t of[-1.15,1.15])e.add(X(Z(.12,2.3,.12),Y.bark,t,1.15,.45));let t=X(Z(2.8,.12,1.3),Y.cloth,0,2.3,.35);return t.rotation.x=.22,e.add(t),e}());let v=or.map(tE),y=xT(Y.coat,30),b={id:``,off:()=>{}},x=xT(Y.parka,6),S=xT(Y.navy,6);S.arm.visible=!1;let w=function(){let e=new K,t=new K;t.add(X(Z(1,.5,.66),Y.wood,0,.27,0)),t.add(X(new l2(.33,.33,1,8,1,!1,0,Math.PI).rotateZ(Math.PI/2),Y.bark,0,.52,0));for(let e of[-.36,.36])t.add(X(Z(.1,.56,.7),Y.gold,e,.28,0));t.add(X(Z(.2,.24,.1),Y.gold,0,.46,.35));let n=new uy(new l2(.34,.6,6,10,1,!0),Y.beam);return n.position.y=3,e.add(t,n),{root:e,body:t,beam:n}}(),T=function(){let e={x:0,z:0,angle:0,jumped:!1};return{start(t,n){Object.assign(e,{x:t.x,z:t.z,angle:n})},move(t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);if(e.jumped=a>4,e.jumped&&(r=-Math.sin(t.angle)*1.7,i=-Math.cos(t.angle)*1.7,a=1.7,e.angle=t.angle),a>1.7)r*=1.7/a,i*=1.7/a;else if(a<.95&&t.moving){let e=Math.atan2(r,i),o=iC(e,t.angle+Math.PI),s=e+Math.max(-9*n,Math.min(9*n,o)),c=Math.min(.95,a+4*n);r=Math.sin(s)*c,i=Math.cos(s)*c}return e.x=t.x+r,e.z=t.z+i,t.moving&&(e.angle+=iC(e.angle,Math.atan2(-r,-i))*Math.min(1,n*10)),e}}}(),E=!1,D=X(Z(.07,.07,1),Y.bark),O=function(){let e=new Float32Array(aC.points*6),t=new Float32Array(aC.points*8).fill(1),n=[],r=!1;return{positions:e,colors:t,count:()=>n.length,tick(i,a){if(!(a>0)||!i&&!n.length)return;for(let e of n)e.age+=a;for(;n.length&&n[0].age>=aC.life;)n.shift();let o=n.at(-1);if(!i)o&&(o.gap=!0),r=!1;else if(!r||!o)n.push({x:i.x,z:i.z,sx:0,sz:0,age:0,gap:!0}),r=!0;else{let e=i.x-o.x,t=i.z-o.z,r=Math.hypot(e,t);if(r>=aC.step){let a={sx:-t/r*(aC.width/2),sz:e/r*(aC.width/2)};o.gap&&Object.assign(o,a),n.push({x:i.x,z:i.z,...a,age:0,gap:!1})}}for(;n.length>aC.points;)n.shift();n.forEach((n,r)=>{e.set([n.x+n.sx,0,n.z+n.sz,n.x-n.sx,0,n.z-n.sz],r*6),t[r*8+3]=t[r*8+7]=n.gap?0:aC.alpha*Math.min(1,(1-n.age/aC.life)*1.5)})}}}(),k=ET(O);i.add(D,k);let A=function(){let e=document.createElement(`canvas`);e.width=384,e.height=352;let t=new n2(e);t.colorSpace=sh,t.anisotropy=4;let n=new K;n.rotation.y=Math.atan2(Sw.x,Sw.z);for(let e of[-.95,.95])n.add(X(Z(.12,1.9,.12),Y.bark,e,.95,-.35));let r=X(new _3(2.4,2.2),new yv({map:t}),0,1.9,0,!1);r.rotation.x=-.55,n.add(r);let i=``;return{root:n,draw:function(n){let r=n.map(([e])=>ps(e)),a=n.join(`|`)+r.map(e=>+!!e);if(a===i)return;i=a;let o=e.getContext(`2d`);o.fillStyle=`#fffaf2`,o.fillRect(0,0,384,352),o.strokeStyle=`#7b4a2a`,o.lineWidth=16,o.strokeRect(8,8,368,336),o.fillStyle=`#1d2a3a`,o.textBaseline=`middle`,o.font=`800 70px system-ui, sans-serif`,o.textAlign=`right`,n.forEach(([,e],t)=>{let i=176+(t-(n.length-1)/2)*78,a=r[t];a&&o.drawImage(a,34,i-37,74,74),o.fillText(`$${pn(e)}`,350,i+3,230)}),t.needsUpdate=!0}}}(),j=function(){let e=xT(Y.moss,12),t=X(new x3(.55,.05,5,10,Math.PI),Y.cut,.42,1.05,.35);return t.rotation.z=-Math.PI/2,e.body.add(t),e.arm.visible=!1,e}(),M=new K;M.position.set(.4,1.1,.42);let re=X(Z(.045,.98,.045),Y.bone,0,0,-.05,!1);M.add(X(new x3(.5,.045,5,12,Math.PI).rotateZ(-Math.PI/2).rotateY(-Math.PI/2),Y.bark),re),M.visible=!1,y.body.add(M);let ie=new K;ie.position.set(-.45,1.2,.35),ie.add(X(Z(.09,.8,.09),Y.bark),X(new u2(.17,.5,6),Y.flame,0,.6,0,!1)),y.body.add(ie);function ae(e,t,n){let r=new K;e.forEach(([e,t],n)=>{let i=X(f,Y.rock,e,.35,t);i.rotation.set(n,n*2,0),r.add(i)});let a=new uy(new _3(t.w,t.d).rotateX(-Math.PI/2),new yv({color:2373199,transparent:!0,depthWrite:!1,fog:!1}));return a.position.set(t.x,2.2,t.z),i.add(r,a),{gate:r,dark:a,opening:+!!n}}let se=e=>[0,1,2,3].map(t=>[e,-2.1+t*1.4]),ce={lake:ae(se(gn.minX-1.2),{x:gn.minX-19.4,z:0,w:34,d:40},wr(n)),woods:ae(se(gn.maxX+1.2),{x:gn.maxX+19.4,z:0,w:34,d:40},Tr(n)),mine:ae([7.7,9,10.3,11.5].map(e=>[e,gn.minZ-1.2]),{x:7,z:-41,w:40,d:43},ii.mine(n)),ship:ae(se(_n.minX-1.2),{x:-53.5,z:0,w:34,d:40},ii.ship(n)),valley:ae(se(bn.maxX+1.2),{x:61.5,z:0,w:39,d:42},ii.valley(n)),peak:ae([-27.4,-26.1,-24.8,-23.5].map(e=>[e,_n.minZ-1.2]),{x:-27,z:-32,w:26,d:42},ii.peak(n))},le=function(e,t,n){let r=new K,i=F.map(cw);r.add(...i.map(e=>e.group),function(){let e=new K;return e.position.set(te.x,0,te.z),e.rotation.y=.4,e.add(X(Z(.6,.55,.5),Y.bark,0,.28,0),X(Z(1.2,.32,.5),Y.dark,0,.72,0),X(Z(.7,.12,.54),Y.steel,0,.94,0)),e.add(X(Z(.42,.09,.16),Y.flame,.1,1.04,0,!1)),e}(),lw(3.4,-22.9),lw(12.3,-23.4)),I.forEach((e,t)=>{let n=X(new l2(e.r*.7,e.r,3.4,7),nw,e.x,1.7,e.z);n.rotation.y=t,r.add(n)});for(let e of[9.1,9.9])r.add(X(Z(.09,.08,16),Y.steel,e,.12,-33));for(let e=-25.6;e>-41;e-=1.15)r.add(X(Z(1.4,.07,.24),Y.bark,9.5,.05,e));let a=function(){let e=new K;e.add(X(Z(1.25,.7,1.6),Y.wood,0,.75,0),X(Z(1.35,.1,1.7),Y.steel,0,1.1,0));for(let t=0;t<7;t++)e.add(X(new g3(.3),t%2?nw:rw,(t%3-1)*.36,1.2,(t%4-1.5)*.36));for(let[t,n]of[[-.55,-.5],[.55,-.5],[-.55,.5],[.55,.5]])e.add(X(new l2(.24,.24,.12,10).rotateZ(Math.PI/2),Y.dark,t,.28,n));return e}();a.position.set(13.4,0,-26),a.rotation.y=.5,r.add(a),e.add(r);let o=new hb(0xffa14a,0,12,1.2),s=new hb(0xffb866,0,15,1.2);s.position.set(P.x,3,P.z),e.add(o,s);let c=0,l=1,u=e.fog;return{group:r,handle(e){e.type===`dig`&&e.mat===`iron`&&(i[e.ore].shake=1)},render(a,d,f,p){r.visible=p;let m=oe(a.player)?Math.min(1,Math.max(.55,(C(a.player,P)-3)/6)):0;(c+=(m-c)*Math.min(1,f*3))<.002&&(c=0),l+=(a.flame/24-l)*Math.min(1,f*4),t.intensity=1.9-1.62*c,n.intensity=2.4-2.3*c,e.background.lerpColors(uw.sky,dw.sky,c),u.color.copy(e.background),u.near=uw.near+(dw.near-uw.near)*c,u.far=uw.far+(dw.far-uw.far)*c;let h=1+Math.sin(d*13)*.04+Math.sin(d*29)*.03;return o.position.set(a.player.x+.3,2.7,a.player.z+.5),o.intensity=c*(9+36*l)*h,o.distance=6+9*l,s.intensity=p?c*34:0,i.forEach((e,t)=>{let n=a.ores[t];e.shake=Math.max(0,e.shake-f*5),e.group.rotation.z=Math.sin(d*50)*e.shake*.06,e.gems.visible=n.hp>0,e.gems.scale.setScalar(.6+.4*(n.hp/5)),e.stone.scale.setScalar(n.hp>0?1:.6)}),c}}}(i,o,s),de=X(new _3(2.6,23).rotateX(-Math.PI/2),Y.path,9.5,.025,-12.4);de.castShadow=!1;let me=xT(iw,0),_e=0,be=function(e){let t=new K,n=ge.map(tw),r=function(){let e=new K,t=new yv({color:2843267}),n=[];for(let r=0;r<4;r++)for(let i=0;i<9;i++){let a=new uy(new _3(.62-r*.07+.06,.13-r*.026).rotateX(-Math.PI/2),t),o=i/9*Math.PI*2,s=0,c=0;for(let e=0;e<=r;e++){let t=.62-e*.07;o+=Math.sin(i*7+e*3)*.5,e===r&&(a.position.set(s+Math.cos(o)*t/2,.05,c+Math.sin(o)*t/2),a.rotation.y=-o),s+=Math.cos(o)*t,c+=Math.sin(o)*t}e.add(a),n.push(a)}return{group:e,pieces:n}}(),i=new uy(new c2(1.15,11).rotateX(-Math.PI/2),Y.hole);i.position.y=.045;let a=(e,t,n)=>{let r=new uy(new c2(n,26).rotateX(-Math.PI/2),Y.snow);return r.position.set(e,.035,t),r.receiveShadow=!0,r};t.add(function(){let e=new K,t=new l4;t.moveTo(-5.4,0),t.quadraticCurveTo(-4.6,1.75,-1,1.8),t.lineTo(3.6,1.55),t.lineTo(3.9,-1.55),t.lineTo(-1,-1.8),t.quadraticCurveTo(-4.6,-1.75,-5.4,0);let n=(e,n)=>new p3(t,{depth:e,bevelEnabled:!1,curveSegments:10}).scale(n,n,1).rotateX(-Math.PI/2);e.add(X(n(1.7,.92),J(7028518)),X(n(.28,1),Y.bark,0,1.65,0),X(n(.1,.9),Y.wood,0,1.9,0)),e.add(X(Z(1.9,1.1,2.1),Y.wood,2.4,2.4,0),X(Z(2.2,.16,2.4),Y.frost,2.4,3,0));let r=J(0xe8e0cf,{side:2});for(let[t,n]of[[-2.6,3.4],[.1,4]])e.add(X(new l2(.1,.16,n,7),Y.bark,t,1.9+n/2,0),X(Z(.12,.12,3),Y.bark,t,1.4+n,0)),e.add(X(new _3(2.6,1.5).rotateY(Math.PI/2),r,t+.05,.6+n,0));return e.rotation.set(.12,ve.turn,.05),e.position.set(ve.x,-.3,ve.z),e}(),...n.map(e=>e.group),a(fe.x,fe.z,4),a(pe.x,pe.z,3),r.group,i);for(let[e,{x:n,z:r,r:i}]of ye.entries()){let a=X(new h3(i,1).scale(1,.5,1),Y.snow,n,0,r);a.rotation.y=e,t.add(a)}return e.add(t),{group:t,handle(e){e.type===`dig`&&e.mat===`gear`&&(n[e.ore].shake=1)},render(e,a,o,s){t.visible=s,n.forEach((t,n)=>{let r=e.crates[n].hp>0;t.shake=Math.max(0,t.shake-o*5),t.group.rotation.z=Math.sin(a*50)*t.shake*.08,t.full.visible=r,t.broken.visible=!r});let c=Math.ceil(Math.max(0,(e.ice.heat-.35)/(2.8-.35))*r.pieces.length);r.group.position.set(e.ice.x,0,e.ice.z),r.pieces.forEach((e,t)=>{e.visible=t<c}),i.visible=e.ice.hole!==null,e.ice.hole&&(i.position.x=e.ice.hole.x,i.position.z=e.ice.hole.z,i.scale.setScalar(Math.min(1,e.ice.hole.left/3)))}}}(i),R=X(new _3(20,2.6).rotateX(-Math.PI/2),Y.path,-44,.024,0);R.scale.x=.3,R.position.x=-37.5,R.castShadow=!1;let xe=function(e,t){let n=new K,r=nt.map(pC),i=function(){let e=new K,t=new K;t.add(X(new l2(1.75,2,.45,9),sC,0,.2,0)),[[-.7,.5,1.1],[.5,-.4,.7],[.9,.6,.5],[-.2,-.9,1.4]].forEach(([e,n,r],i)=>{let a=X(Z(.75,r,.7),sC,e,.4+r/2,n);a.rotation.y=i*1.3,t.add(a)});let n=new K;n.add(X(new l2(1.8,2.05,.9,12),Y.rock,0,.45,0),X(new l2(1.4,1.5,.35,12),Y.frost,0,1.05,0));let r=new K;for(let e=0;e<5;e++){let t=1.35-e*.13;r.add(X(new l2(t-.13,t,1.05,12),e%2?oC:Y.frost,0,1.7+e*1.05,0))}r.add(X(Z(.7,1.2,.2),Y.bark,0,1.7,1.27),X(new l2(1.05,1.05,.16,12),Y.dark,0,6.5,0));let i=new K,a=X(new l2(.55,.55,.85,10),Y.steel,0,7,0,!1);i.add(a,X(new u2(.9,.8,12),oC,0,7.8,0));let o=new K;for(let e of[0,Math.PI]){let t=new uy(new u2(1.9,15,20,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),uC);t.rotation.y=e,o.add(t)}o.position.y=7;let s=new hb(0xffd27a,0,34,1.2);return s.position.set(0,7,1.5),e.add(t,n,r,i,o,s),e.position.set(tt.x,0,tt.z),{root:e,ruin:t,parts:[n,r,i],glass:a,light:o,lamp:s}}(),a=new Set(nt.map(e=>`${rt(e).x},${rt(e).z}`));for(let[e,t]of it.entries()){if(t===tt||a.has(`${t.x},${t.z}`))continue;let r=X(new f2(t.r),sC,t.x,t.r*.35,t.z);r.rotation.set(e,e*2,0),n.add(r,X(new h3(t.r*.72,1).scale(1,.45,1),Y.frost,t.x,t.r*1.12,t.z))}n.add(...r.flatMap(e=>e.group),...[...nt,V].map(fC),i.root);let o=new xy(new o2(.75,.035,.035),new yv({color:0xffffff,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),420);o.frustumCulled=!1;let s=Array.from({length:420},(e,t)=>({x:t*7.31%26,y:t*3.77%10,z:t*5.93%26,v:.8+t*.37%.6}));e.add(n,o);let c=new e1,l=e.fog,u=0,d=0,f=0;return{render(a,p,m,h,g,_=0){n.visible=h;let v=ct(a.player),y=ft(a),b=v?y===`storm`?1:y===`gust`?.25+.35*((a.storm-9)/2.6):.08:0;if(u+=(b-u)*Math.min(1,m*2.5),o.visible=u>.02,o.visible){o.count=Math.ceil(420*Math.min(1,u+.05)*(t?.3:1));let n=t?2:6+u*14;for(let e=0;e<o.count;e++){let t=s[e];t.x-=n*t.v*m,t.y-=(1+u*3)*t.v*m;let r=(e,t)=>(e%t+t)%t;c.position.set(g.x-13+r(t.x-g.x,26),r(t.y,10),g.z-13+r(t.z-g.z,26)),c.rotation.z=.25,c.scale.x=.3+u,c.updateMatrix(),o.setMatrixAt(e,c.matrix)}o.instanceMatrix.needsUpdate=!0,l.color.lerp(dC,u*.8),e.background.lerp(dC,u*.8),l.near=24-13*u+_,l.far=46-17*u+_}if(!h)return u;let x=ri(a);f=Math.min(x,f<x-1?x:f+m*1.2),i.ruin.visible=f===0,i.parts.forEach((e,t)=>{e.visible=f>t,e.scale.y=Math.min(1,Math.max(.01,f-t))});let S=x>3;return i.light.visible=S,i.lamp.intensity=S?60:0,i.glass.material=S?Y.glow:Y.steel,d+=m*(t?0:.7),i.light.rotation.y=1.1+d,r.forEach((e,t)=>{e.flame.scale.y=1+Math.sin(p*9+t*2)*.12}),u}}}(i,c),Se=X(new _3(2.6,8).rotateX(-Math.PI/2),Y.path,nt[0].x,.024,-11);Se.castShadow=!1;let Ce=0,z=function(e){let t=new K,n=(e,n)=>{let r=new K;return r.add(new uy(new c2(vt,32).rotateX(-Math.PI/2),bC),new uy(new v3(vt-.1,vt,40).rotateX(-Math.PI/2),xC)),r.position.set(e,.05,n),t.add(r),r},r=xt.map(({x:e,z:r})=>{let i=new K;return i.add(X(new u2(.26,.8,7),Y.flame,0,0,0,!1),X(new u2(.14,.48,7),Y.flameCore,.03,-.05,.12,!1)),i.position.set(e,2,r),t.add(X(new l2(.08,.11,1.7,6),Y.bark,e,.85,r),X(new b3(.17,7,5),Y.dark,e,1.72,r),i),{flame:i,light:n(e,r)}});n(_t.x,_t.z);let i=X(new u2(.36,.95,7),Y.flame,_t.x+.4,.6,_t.z-2.9,!1),a=X(new u2(1.25,1.9,4),J(0xb98a5a),_t.x-1.5,.95,_t.z-3.3);a.rotation.y=.5,t.add(i,a,X(Z(1,.16,.2),Y.bark,_t.x+.4,.1,_t.z-2.9));let o=Ct.map(wC);t.add(...o.map(e=>e.group));let s=Array.from({length:4},()=>CC());return t.add(...s.map(e=>e.root)),e.add(t),{group:t,wolves:s,handle(e){e.type===`dig`&&e.mat===`pelt`&&(o[e.ore].shake=1)},render(e,n,a,c){t.visible=c,r.forEach((t,r)=>{let i=e.posts[r],a=i>0&&(i>8||Math.sin(n*9)>-.4);t.flame.visible=i>0,t.light.visible=a;let o=.55+i/75*.45;t.flame.scale.set(o,o*(1+Math.sin(n*12+r)*.14),o)}),i.scale.y=1+Math.sin(n*11)*.14,o.forEach((t,r)=>{t.shake=Math.max(0,t.shake-a*5),t.group.rotation.z=Math.sin(n*50)*t.shake*.05;for(let n of t.furs)n.visible=e.racks[r].hp>0}),s.forEach((t,r)=>{let i=e.wolves[r];t.root.position.set(i.x,0,i.z);let o=i.angle-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,a*12);let s=i.mode===`chase`?17:8;t.legs.forEach((e,t)=>{e.rotation.x=i.moving?Math.sin(n*s+t*1.9)*.6:0}),t.body.position.y=i.moving?Math.abs(Math.sin(n*s))*.12:0,t.head.rotation.x+=((i.mode===`howl`?-.95:0)-t.head.rotation.x)*Math.min(1,a*9)})}}}(i),we=X(new _3(4,2.6).rotateX(-Math.PI/2),Y.path,42.5,.024,0);we.castShadow=!1;let B=xT(mC,0),Te=function(){let e=new K;return{group:e,dogs:[-1,1].map(t=>{let n=CC(_C,.62),r={x:t*1.05,z:.25,turn:t*-.3};return n.root.position.set(r.x,0,r.z),n.root.rotation.y=r.turn,e.add(n.root),{...n,home:r}})}}(),at=0;B.arm.visible=!1,B.root.add(Te.group);let ot=xT(Y.navy,0),st=function(){let e=new K;for(let t of[-.38,.38])e.add(X(Z(.1,.1,1.7),Y.steel,t,.08,0));e.add(X(Z(.95,.12,1.4),Y.wood,0,.28,0));let t=new K;return t.add(X(Z(.7,.45,.8),Y.bark,0,.55,0)),e.add(t),e.position.z=-1.5,{group:e,load:t}}();ot.arm.visible=!1,ot.body.add(X(new l2(.5,.42,.2,10),Y.dark,0,1.92,-.04),X(new l2(.34,.4,.22,10),Y.frost,0,2.05,-.04)),ot.root.add(st.group);let lt=(e,t)=>{let n=X(new _3(e.maxX-e.minX+1,e.maxZ-e.minZ+1).rotateX(-Math.PI/2),t,(e.minX+e.maxX)/2,.02,(e.minZ+e.maxZ)/2);return n.castShadow=!1,n},ut=function(){let e=new K;e.position.set(er.x,0,er.z),e.rotation.y=Math.atan2(Sw.x,Sw.z);for(let t=0;t<5;t++)e.add(X(Z(2.6,.32,2),t%2?Y.wood:Y.bark,0,.18+t*.32,0));for(let t of[-1,1]){let n=X(Z(1.9,.14,2.5),Y.roof,t*.75,2.15,0);n.rotation.z=-t*.62,e.add(n)}return e.add(X(Z(.4,1,.4),Y.rock,.8,2.6,-.4)),e.add(X(Z(.6,1.1,.08),Y.dark,-.5,.6,1.02),X(Z(.55,.5,.08),Y.glow,.6,.95,1.02,!1)),e}(),dt=+!!li(n),pt=Sn.map(wT),mt=function(){let e=new K,t=new K;t.add(X(new h3(.95,1).scale(.9,.85,1.35),Y.bear,0,1.25,-.1)),t.add(X(new h3(.55,1),Y.bear,0,1.7,1.25)),t.add(X(Z(.42,.32,.45),Y.snout,0,1.55,1.75),X(Z(.18,.12,.1),Y.dark,0,1.68,1.98));for(let e of[-.36,.36])t.add(X(new h3(.2,0),Y.bear,e,2.15,1.1)),t.add(X(Z(.1,.12,.06),Y.dark,e*.62,1.86,1.74));let n=[[-.5,.75],[.5,.75],[-.5,-.85],[.5,-.85]].map(([e,t])=>{let n=new K;return n.position.set(e,.85,t),n.add(X(Z(.42,.9,.46),Y.bear,0,-.4,0)),n});return e.add(t,...n),{root:e,body:t,legs:n,stride:0}}(),gt=new K;gt.add(...pt.map(e=>e.root),mt.root,j.root,...Cn.map(TT));let yt=[],bt=yn.map(e=>{let t=new K;return t.position.set(e.x,0,e.z),t.add(X(new l2(.85,.85,.02,14),Y.hole,0,.05,0,!1)),t.add(X(new x3(.88,.12,5,14).rotateX(Math.PI/2),Y.rim,0,.07,0)),{group:t,shoal:Array.from({length:4},()=>{let e=lT();return e.scale.setScalar(.7),e.castShadow=!1,t.add(e),e})}});i.add(S.root,w.root,A.root,lt(_n,Y.ice),lt(bn,Y.dusk),lt(N,J(5660011)),lt(ue,Y.ice),lt(ht,J(8358832)),lt(Ee,J(0xd3deec)),Se,we,B.root,de,R,me.root,ot.root,ut,gt,x.root,...bt.map(e=>e.group));let St=new bT(rr),wt=new bT(ur[0],`big`),Tt=new bT(ne),Et=new bT(yc);i.add(Tt.group,Et.group);let en=L.map(e=>({attr:e,spot:new bT(he[e])}));i.add(...en.map(e=>e.spot.group),...v.map(e=>e.group),y.root,St.group,wt.group);let tn=new uy(new v3(sr*.93,sr*1.09,48,1,-Math.PI/2).rotateX(Math.PI/2),new yv({color:0xff7a1f,side:2,depthWrite:!1,transparent:!0}));tn.visible=!1,i.add(tn);let nn={sell:nE(1.1),buy:nE(1.1),cash:nE(.7)};i.add(...Object.values(nn));let an=n.trees.map(e=>{let t=function(e){let t=new K;t.add(X(new l2(.2,.28,1,7),Y.bark,0,.5,0));for(let e=0;e<3;e++){let n=1.15-e*.27,r=1.35+e*.78;t.add(X(new u2(n,1.25,8),e%2?Y.pineLight:Y.pine,0,r,0)),t.add(X(new u2(n*.52,.6,8),Y.frost,0,r+.36,0))}let n=new K;return n.add(t,X(new l2(.24,.3,.26,7),[Y.bark,Y.cut,Y.cut],0,.13,0)),n.scale.setScalar(e),{group:n,top:t,parts:t.children.map(e=>({mesh:e,solid:e.material})),hiding:!1,shake:0,falling:-1,fallAngle:0,grow:1}}(e.size);return t.group.position.set(e.x,0,e.z),t.group.rotation.y=e.id*1.7,e.hp<=0&&(t.falling=1),i.add(t.group),t}),on=new K;on.position.set(ir.x,0,ir.z);let sn=Array.from({length:40},(e,t)=>{let n=X(oT,[Y.bill,Y.bill,Y.billTop,Y.bill,Y.bill,Y.bill],t%4%2?.29:-.29,.06+Math.floor(t/4)*.11,t%4>1?.18:-.18);return n.visible=!1,on.add(n),n});i.add(on);let cn=new uy(new p3(new l4([[0,0],[.62,.72],[.24,.72],[.24,1.4],[-.24,1.4],[-.24,.72],[-.62,.72]].map(([e,t])=>new W(e,t))),{depth:.12,bevelEnabled:!1}),Y.arrow);cn.rotation.y=Math.atan2(Sw.x,Sw.z);let ln=X(new u2(.24,.6,3).rotateX(Math.PI/2),Y.arrow,0,.1,0,!1);cn.renderOrder=ln.renderOrder=10,i.add(cn,ln);let un=function(){let e=new K,t=J(9063711),n=J(0xb46a30),r=J(4860951),i=J(0xc8372d,{side:2}),a=new K,o=X(new s2(.4,.34,3,10),t,0,.58,0);o.scale.set(1.05,1,.78);let s=X(new b3(.42,10,6,0,Math.PI*2,0,Math.PI/2),n,0,.76,.03);s.scale.set(1.1,.8,.86);let c=X(new s2(.2,.14,3,8),n,0,.4,.31);c.scale.set(1.25,1,.6);let l=X(new l2(.19,.19,1.12,10),Y.moss,0,1.19,0);l.rotation.z=Math.PI/2,a.add(o,s,c,l);for(let e of[-.24,.24]){let t=X(new x3(.2,.035,5,14),r,e,1.19,0);t.rotation.y=Math.PI/2,a.add(t,X(Z(.08,.5,.05),r,e,.72,.33),X(Z(.11,.09,.07),Y.gold,e,.55,.34))}a.rotation.set(-.22,.45,.2),a.position.y=-.14;let u=X(new f2(.75),Y.snow,-.12,-.02,.18);u.scale.set(1.25,.34,1.05);let d=X(new l2(.05,.07,1.9,6),Y.bark,-.82,.85,-.2);d.rotation.z=.14;let f=X(new l2(.03,.04,.55,5),Y.bark,-.76,1.45,-.2);f.rotation.z=-.9;let p=new l4([[0,.18],[.75,.02],[.55,-.12],[.68,-.32],[0,-.16]].map(([e,t])=>new W(e,t)));e.add(a,u,d,f,X(new y3(p),i,-.92,1.66,-.18));let m=X(new l2(.55,.75,7,16,1,!0),Y.beam,0,3.5,0,!1);return e.add(m),{root:e,beam:m}}();i.add(un.root);let dn=new Map,fn=[],hn=[],xn=[],wn=0,Tn=0,En=0,tr=0,ar=0,lr=0,dr=null,fr=e=>{dr={area:e,at:tT[e],t:0,time:Tw}},pr=new G(n.player.x,0,n.player.z);function mr(e,t,n,r,a){let o=e===`bill`?X(oT,Y.bill):e===`arrow`?rE():mT[e]();o.position.copy(t),i.add(o),fn.push({mesh:o,from:t.clone(),to:n,t:0,length:r,done:a})}function hr(e,n,r=0,i=y,{life:a=1.5,rise:o=1.1,name:s=``}={}){let c=document.createElement(`span`);c.className=s,c.textContent=e,t.append(c),hn.push({el:c,height:n,speech:s===`speech`,life:a,rise:o,cash:r,who:i,t:0,width:c.offsetWidth})}function gr({x:e,z:t,items:n,chest:r},a){let o=r?Array.from({length:10},(e,t)=>X(Z(.55,.12,.26),t%3?Y.wood:Y.gold)):[],s=Array.from({length:Math.min(n.length,12)},(e,t)=>n[Math.floor(t*n.length/Math.min(n.length,12))]).flatMap(e=>[mT[e](),mT[e]()]);[...o,...s].forEach((n,r,a)=>{let s=r/a.length*Math.PI*2*3.7,c=1.6+r%4*.7,l=o.includes(n)?1:.62;n.position.set(e,.8+r%5*.25,t),n.scale.setScalar(l),i.add(n),xn.push({mesh:n,speed:ei.set(Math.cos(s)*c,3.2+r%3*1.1,Math.sin(s)*c).clone(),spin:ei.set(r%5,r*3%7,r*2%5).clone(),size:l,t:0})});let c=new e1;c.position.set(e,0,t),hr(a,2.4,0,{root:c}),dr={at:{x:e,z:t},t:0,time:Ew}}function _r(){let e=hn.find(e=>e.sold&&e.t<.8);if(!e){hr(``,3.2);for(let e of hn)e.cash&&(e.height=4.6);e=hn[hn.length-1],e.sold={},e.el.className=`sale`}return e}function vr(e,t){let n=(...e)=>{let t=document.createElement(`span`);return t.append(...e.map((e,t)=>t%2?e:us(e))),t},r=Object.entries(e.sold).map(([e,r])=>{if(e!==`nina`)return n(e,`$${pn(fi(t,e))} × ${r}`);let i=n(cs.nina,``,`log`,`$${pn(pi(t,`log`,`nina`))} × ${r}`);return i.className=`nina`,i});e.chest&&r.unshift(n(`chest`,`$${pn(mi(t))} +`,`part`,`1`)),e.t=Math.min(e.t,.2),e.el.replaceChildren(...r),e.width=e.el.offsetWidth}let yr=()=>{wn=Math.max(0,wn-1)},br=e=>y.root.position.clone().setY(e),Cr=e=>()=>y.stack.localToWorld(_T(Math.min(30,Math.max(1,e))-1));function Er(e,t,n){e.visible=t,e.position.set(n.x,3.5,n.z),e.scale.x=e.scale.z=c?1:1+Math.sin(En*4)*.1}let ei=new G,ti=document.createElement(`b`),ni=null;ti.className=`danger`,ti.innerHTML=`<i></i>`;let ai=document.createElement(`i`);ai.className=`cold`,t.append(ai);let oi=ti.appendChild(document.createTextNode(`Urso`));ti.hidden=!0,t.append(ti);let si=Object.fromEntries([`left`,`right`,`top`,`bottom`].map(e=>{let n=document.createElement(`b`);n.className=`news`,n.dataset.side=e,n.hidden=!0;let r=document.createElement(`img`);r.className=`icon`;let i=document.createTextNode(``);return n.append(r,i,document.createElement(`i`)),t.prepend(n),[e,{root:n,img:r,count:i}]})),ci=0,ui=-1/0,di=(e,t)=>(ei.set(e,0,t).project(a),{x:(ei.x+1)/2*innerWidth,y:(1-ei.y)/2*innerHeight,front:Math.abs(ei.z)<1}),vi=[];i.traverse(e=>{e instanceof hb&&vi.push(e)});let yi=new Ty,bi=new Tg,xi=new w0,Ci=new W(Sw.x,Sw.z).normalize(),wi=2;function ta(){r.setPixelRatio(Math.min(devicePixelRatio,wi)),r.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/Math.max(1,innerHeight),a.fov=a.aspect<1?54:40,a.updateProjectionMatrix(),a.aspect<1?A.root.position.set(-6.9,0,-1.7):A.root.position.set(-10,0,3)}let ra=null;return addEventListener(`resize`,ta),ta(),{setQuality(e){wi=e.ratio,s.castShadow=e.shadows,ta()},handle:function(e,t){for(let n of e){if(n.type===`chop`&&(an[n.tree].shake=1,(n.by?x:y).swing=0),n.type===`fall`){let e=t.trees[n.tree];an[n.tree].falling=0;let r=n.by?t.nina:t.player;an[n.tree].fallAngle=Math.atan2(e.x-r.x,e.z-r.z)-an[n.tree].group.rotation.y}if(n.type===`grow`&&Object.assign(an[n.tree],{falling:-1,grow:0}),n.type===`pick`&&(mr(n.drop.item,new G(n.drop.x,.2,n.drop.z),Cr(t.bag.length),.22,yr),wn++,ar=1),n.type===`fish`&&!n.by){let e=yn[n.hole];mr(`fish`,new G(e.x,.1,e.z),Cr(t.bag.length),.34,yr),wn++,ar=1}if(n.type===`hunt`&&!n.by){let e=t.hares[n.hare];for(let r=0;r<n.count;r++)mr(`meat`,new G(e.x,.4,e.z),Cr(t.bag.length-r),.24+r*.06,yr),wn++;ar=1}if(n.type===`shoot`){let e=t.hares[n.hare],r=new G(e.x,.3,e.z);mr(`arrow`,new G(t.player.x,1.2,t.player.z),()=>r,.14),y.swing=0}if(le.handle(n),be.handle(n),z.handle(n),n.type===`howl`&&hr(`Auuuu!`,2.6,0,{root:z.wolves[n.wolf].root}),n.type===`dig`&&(y.swing=0),n.type===`ore`){for(let e=0;e<n.count;e++){let r=hT[n.mat][n.ore];mr(n.mat,new G(r.x,.8,r.z),Cr(t.bag.length-e),.26+e*.07,yr),wn++}ar=1}if(n.type===`store`||n.type===`stock`){let e=n.type===`store`?n.mat:n.item;n.type===`stock`?mr(e,Cr(t.bag.length)(),()=>new G(nr.x,1.1,nr.z),.28):mr(e,Cr(t.bag.length)(),()=>oe(t.player)?new G(te.x,.9,te.z):new G(t.player.x,.1,t.player.z),.35);let r=hn.find(t=>t.stored&&t.what===e&&t.t<.8);if(r)r.stored++,r.t=Math.min(r.t,.3),r.el.lastChild.textContent=`+${r.stored}`;else{hr(``,3);let t=hn[hn.length-1];t.stored=1,t.what=e,t.el.className=`stored`,t.el.append(us(e),`+1`),t.width=t.el.offsetWidth}}if(n.type===`faint`){for(let e of hn)e.t=9;n.why===`wolf`&&n.wreck?gr(n.wreck,`Os lobos destruíram sua carga!`):hr(gT[n.why],3),wn=0}if(n.type===`forge`&&(me.swing=0,hr(`who`in n?`${h[n.who]}: nível ${t.crew[n.who]}!`:`${he[n.attr].name}: até o nível ${gi(t,n.attr)}!`,3),ar=2),n.type===`open`&&fr(n.area),n.type===`roar`&&hr(`GRRR!`,3.2,0,mt),n.type===`caught`){for(let e of hn)e.t=9;n.wreck?gr(n.wreck,`O urso destruiu sua carga!`):hr(`O urso te pegou!`,3),wn=0}if(n.type===`regain`&&(hr(`Carga recuperada!`,3),ar=1),n.type===`found`&&(n.who===`nina`?hr(`Oi! Eu sou a Nina.`,3,0,x):n.who===`teo`?hr(`Sou o Téo. Olha o urso!`,3,0,j):n.who===`smith`?hr(`Minha luz acabou. Me leva?`,3,0,me):n.who===`captain`?hr(`Terra firme, enfim!`,3,0,ot):hr(`Meus cães vão com você!`,3,0,B)),n.type===`hire`&&(n.who===`nina`?hr(`Deixa a lenha comigo!`,3,0,x):n.who===`teo`?hr(`Eu caço! Vi um baú por lá.`,3,0,j):n.who===`davi`?hr(`O peixe é comigo!`,3,0,S):n.who===`smith`?hr(`Traga ferro que eu forjo!`,3,0,me):n.who===`captain`?hr(`Meu trenó busca o resto!`,3,0,ot):hr(`Meus cães puxam a carga!`,3,0,B)),n.type===`sell`){let e=new G(ir.x,.4,ir.z),r=new G(nr.x,1.1,nr.z),i=n.by&&t[n.by],a=pi(t,n.item,n.by),o=i?new G(i.x,1.2,i.z):Cr(t.bag.length)();mr(n.item,o,()=>r,.28,()=>mr(`bill`,r,()=>e,.35,()=>{Tn-=a})),Tn+=a;let s=n.by===`nina`&&t.crew.nina>1&&Math.hypot(t.player.x-rr.x,t.player.z-rr.z)<4;if(!n.by||s){let e=_r(),r=n.by?`nina`:n.item;e.sold[r]=(e.sold[r]??0)+1,vr(e,t)}}if(n.type===`cash`){for(let e of hn)e.sold&&(e.t=9);for(let e=0;e<Math.min(8,n.amount/2);e++)mr(`bill`,new G(ir.x+(e%3-1)*.4,.3+e*.08,ir.z),()=>br(1.2),.2+e*.04);let e=hn.find(e=>e.cash>0&&e.t<.8);e?(e.cash+=n.amount,e.t=Math.min(e.t,.3),e.el.textContent=`+$${pn(e.cash)}`):hr(`+$${pn(n.amount)}`,2.6,n.amount)}if(n.type===`lift`||n.type===`sell`&&!n.by)for(let e of hn)e.el.textContent===ww&&(e.t=9);if(n.type===`lift`&&(hr(`Baú pesado!`,3.6),ar=1),n.type===`deliver`){let e=_r();e.chest=!0,vr(e,t)}if(n.type===`pay`){let e=fo(t),n=e?he[e]:ur[t.paid===0?t.bought-1:t.bought];n&&mr(`bill`,br(1),()=>new G(n.x,.1,n.z),.2)}if(n.type===`dress`){let e=vs.find(e=>e.id===n.id);n.bought&&e&&hr(`${e.name}!`,3.4),ar=2}n.type===`level`&&(hr(`${he[n.attr].name}: nível ${n.level}!`,3),ar=2),n.type===`buy`&&(hr(ur[n.index].effect,3),ar=2)}},render:function(e,t,n){En+=n;let o=e.player,u=Sr(e);e.skin!==b.id&&(b.off(),b={id:e.skin,off:xw(y,e.skin)}),CT(y,o,u.speed,n),CT(x,e.nina,3.6,n),y.blade.scale.setScalar(1+(e.bought>=1?.45:0)),tr+=((o.moving?-.16:0)-tr)*Math.min(1,n*6),ar=Math.max(0,ar-n*5);let d=Math.min(e.bag.length,e.bag.length-wn);ST(y,d,t=>e.bag[t]),y.slots.forEach((e,t)=>{t>=d||(e.group.position.z=_T(t).z+Math.sin(t%Cw*tr*.3)*.5+Math.sin(En*9+t*.5)*(o.moving?.012*t:0)*.5,e.group.scale.setScalar(t===d-1?1+Math.min(1,ar)*.35:1))});let f=e.nina.phase===`lost`;x.root.visible=ce.lake.opening>0,x.arm.visible=e.nina.phase===`working`,f?x.root.rotation.z=Math.sin(En*26)*.025:x.root.rotation.z=0,ST(x,e.nina.logs,()=>`log`);let p=le.render(e,En,n,ce.mine.opening>0);for(let t of Object.keys(ce)){let r=ce[t],i=ii[t](e),a=dr?.area===t&&dr.t<dr.time.go;i&&!a&&(r.opening=Math.min(1,r.opening+n/1.2)),r.gate.position.y=-r.opening*1.8,r.gate.visible=r.opening<1;let s=t===`mine`?.72*Math.max(0,1-p*2.2):0;r.dark.material.opacity=Math.max(s,.96*(1-r.opening)),r.dark.visible=r.dark.material.opacity>.01&&!(t===`mine`&&ct(o))}ai.style.opacity=String(Math.min(1,e.cold*1.1)),xe.render(e,En,n,ce.peak.opening>0,pr,Sw.length()*Ce*.55),Se.visible=ce.peak.opening>0,z.render(e,En,n,ce.valley.opening>0),we.visible=ce.valley.opening>0,B.root.visible=ce.valley.opening>.5,CT(B,e.tamer,3.4,n),B.root.rotation.z=e.tamer.phase===`lost`?Math.sin(En*26)*.025:0,Te.group.visible=e.tamer.phase!==`lost`,at+=(+(e.tamer.phase===`working`&&!e.tamer.moving&&!c)-at)*Math.min(1,n*2),Te.dogs.forEach((t,n)=>{let r=n===0?at:0,i=e.tamer.moving||r>.5,a=En*.9;t.root.position.set(t.home.x+(Math.sin(a)*1.55-t.home.x)*r,0,t.home.z+(Math.cos(a)*1.55-t.home.z)*r),t.root.rotation.y=r>.5?a+Math.PI/2:t.home.turn,t.legs.forEach((e,t)=>{e.rotation.x=i?Math.sin(En*12+t*1.9)*.6:0}),t.head.rotation.x=i?0:Math.sin(En*1.7+n*2)*.12}),be.render(e,En,n,ce.ship.opening>0),R.visible=ce.ship.opening>0,ot.root.visible=ce.ship.opening>.5,CT(ot,e.captain,3.4,n),ot.root.rotation.z=e.captain.phase===`lost`?Math.sin(En*26)*.025:0,st.group.visible=e.captain.phase===`working`,st.load.visible=e.captain.load!==null,de.visible=ce.mine.opening>0,me.root.visible=ce.mine.opening>.5,CT(me,e.smith,u.speed,n),me.root.rotation.z=e.smith.phase===`lost`?Math.sin(En*26)*.025:0,_e-=n,e.smith.phase===`working`&&!e.smith.moving&&_e<0&&(me.swing=0,_e=1.1),gt.visible=ce.woods.opening>0,CT(j,e.teo,4.4,n),j.root.rotation.z=e.teo.phase===`lost`?Math.sin(En*26)*.025:0,ST(j,e.teo.meat,()=>`meat`),ie.visible=xr(e,`Tocha`),S.root.visible=e.davi.phase===`working`,CT(S,e.davi,3.8,n),S.rod.visible=!e.davi.moving&&!e.davi.selling,ST(S,e.davi.fish,()=>`fish`);let m=e.chest,h=m.phase===`carried`;w.root.visible=m.phase!==`none`,w.beam.visible=!h,w.beam.scale.x=w.beam.scale.z=1+Math.sin(En*3)*.12,h&&!E&&T.start(m,w.root.rotation.y),E=h;let g=null;if(h){let e=T.move(o,n);w.root.position.set(e.x,0,e.z),w.root.rotation.set(0,e.angle,o.moving?Math.sin(En*10)*.035:0),e.jumped||(g=e);let t=ei.set(o.x-Math.sin(o.angle)*.35,.85+y.body.position.y,o.z-Math.cos(o.angle)*.35);D.position.set(e.x+Math.sin(e.angle)*.38,.42,e.z+Math.cos(e.angle)*.38),D.lookAt(t),D.scale.z=D.position.distanceTo(t),D.position.lerp(t,.5)}else w.root.position.set(m.x,0,m.z),w.root.rotation.set(0,.5,0);D.visible=h,O.tick(g,n),k.visible=O.count()>1,k.visible&&n>0&&(k.geometry.setDrawRange(0,(O.count()-1)*6),k.geometry.attributes.position.needsUpdate=k.geometry.attributes.color.needsUpdate=!0),A.draw([[`log`,fi(e,`log`)],...wr(e)?[[`fish`,fi(e,`fish`)]]:[],...Tr(e)?[[`meat`,fi(e,`meat`)]]:[],...e.teo.phase===`working`?[[`chest`,mi(e)]]:[]]),pt.forEach((t,n)=>{let r=e.hares[n];t.root.visible=r.back<=0,t.root.position.set(r.x,0,r.z),r.moving&&(t.root.rotation.y=r.angle),t.body.position.y=r.moving?Math.abs(Math.sin(En*13+n))*.4:0});let _=e.bear;mt.root.position.set(_.x,0,_.z);let C=_.angle-mt.root.rotation.y;mt.root.rotation.y+=Math.atan2(Math.sin(C),Math.cos(C))*Math.min(1,n*7),mt.stride+=_.moving?n*(_.mode===`chase`?13:5):0,mt.legs.forEach((e,t)=>{e.rotation.x=_.moving?Math.sin(mt.stride+(t%3?Math.PI:0))*.6:0});let N=_.mode===`alert`?-.5:0;for(mt.body.rotation.x+=(N-mt.body.rotation.x)*Math.min(1,n*10),dt=li(e)?Math.min(1,dt+n*2):0,ut.visible=dt>0,ut.scale.setScalar(Math.max(.01,dt));yt.length<e.sacks.length;){let e=eE();yt.push(e),i.add(e)}yt.forEach((t,n)=>{let r=e.sacks[n];t.visible=!!r,r&&t.position.set(r.x,0,r.z)});let ee=!1;bt.forEach(({shoal:t},n)=>{let r=e.holes[n];Math.hypot(r.x-o.x,r.z-o.z)<1.8&&r.fish>0&&ea(e)>0&&(ee=!0),t.forEach((e,t)=>{e.visible=t<Math.ceil(r.fish/2);let i=En*(1.1+t*.17)+t*1.6+n;e.position.set(Math.cos(i)*.45,.07,Math.sin(i)*.45),e.rotation.y=-i-Math.PI/2})}),y.rod.visible=ee;let P=xr(e,`Seu arco`)&&o.x>bn.minX&&!ee;M.visible=P,re.position.z=-.05-Math.min(1,e.aim/.5)*.3,y.arm.visible=!ee;for(let e of y.arm.children.slice(1))e.visible=!P;an.forEach((t,r)=>{let i=e.trees[r],a=i.x-o.x,s=i.z-o.z,c=a*Ci.x+s*Ci.y,l=Math.abs(a*Ci.y-s*Ci.x),u=c>.3&&c<4.2&&l<1.4;if(u!==t.hiding){t.hiding=u;for(let e of t.parts)e.mesh.material=u?rT(e.solid):e.solid}if(t.shake=Math.max(0,t.shake-n*4),t.grow=Math.min(1,t.grow+n*1.6),t.falling>=0){t.falling+=n;let e=Math.min(1,t.falling/.45);t.top.rotation.set(0,0,0),t.top.rotateOnAxis(ei.set(Math.cos(t.fallAngle),0,-Math.sin(t.fallAngle)),e*e*1.5),t.top.scale.setScalar(Math.max(.001,1-Math.max(0,t.falling-.4)*4)),t.top.visible=t.falling<.65}else t.top.visible=!0,t.top.rotation.set(0,0,Math.sin(En*45)*t.shake*.09),t.top.scale.setScalar(t.grow*(1-(1-i.hp/4)*.08))});for(let t of e.drops){if(dn.has(t.id))continue;let e=mT[t.item]();e.rotation.y=t.id,i.add(e),e.position.set(t.x,1.4,t.z),dn.set(t.id,e)}let te=new Set(e.drops.map(e=>e.id));for(let[e,t]of dn)t.position.y=Math.max(.15,t.position.y-n*5),te.has(e)||(i.remove(t),dn.delete(e));for(let e=fn.length-1;e>=0;e--){let t=fn[e];t.t+=n/t.length;let r=Math.min(1,t.t);t.mesh.position.lerpVectors(t.from,t.to(),r),t.mesh.position.y+=Math.sin(r*Math.PI)*1.1,t.mesh.rotation.y+=n*9,r<1||(i.remove(t.mesh),fn.splice(e,1),t.done?.())}for(let e=xn.length-1;e>=0;e--){let t=xn[e];t.t+=n,t.speed.y-=13*n,t.mesh.position.addScaledVector(t.speed,n),t.mesh.position.y<.12&&(t.mesh.position.y=.12,t.speed.set(t.speed.x*.5,Math.abs(t.speed.y)*.3,t.speed.z*.5),t.spin.multiplyScalar(.4)),t.mesh.rotation.x+=t.spin.x*n,t.mesh.rotation.y+=t.spin.y*n,t.mesh.rotation.z+=t.spin.z*n,t.mesh.scale.setScalar(t.size*Math.min(1,Math.max(.001,(1.6-t.t)*3))),t.t<1.6||(i.remove(t.mesh),xn.splice(e,1))}let ne=e.pile-Tn;sn.forEach((e,t)=>{e.visible=t<Math.ceil(ne/4)}),St.draw(`coin`,[],0,`#3f9b57`);let F=ur[e.bought];if(wt.group.visible=!!F,F){wt.group.position.set(F.x,0,F.z);let t=[`log`,`fish`,`meat`],n=F.parts?[{icon:`part`,text:`${Math.min(e.parts,F.parts)}/${F.parts}`}]:[];for(let t of l)F.needs?.[t]&&n.push({icon:t,text:`${pn(Math.min(e.mats[t],F.needs[t]))}/${F.needs[t]}`});for(let r of t)F.goods?.[r]&&n.unshift({icon:r,text:`${Math.min(e.stock[r],F.goods[r])}/${F.goods[r]}`});wt.draw(F.icon,[...n,{text:`$${mn(F.cost-e.paid)}`}],e.paid/F.cost,na(e)?`#6b7685`:`#d9541e`)}let ae=Su(e),I=(e,t=.1,n=0)=>e&&!c?1+Math.abs(Math.sin(En*3.5+n))*t:1;for(let{attr:t,spot:n}of en){if(n.group.visible=hi(e),!n.group.visible)continue;let{cost:r,paid:i}=Ti(e,t),a=e.levels[t]>=gi(e,t),o=a&&e.smith.phase===`working`?Si(e,{attr:t}):null,s=o&&_i(e,o.mat)?[{icon:`anvil`,text:`Nv ${e.levels[t]}`},{icon:o.mat,text:mn(o.amount)}]:[{text:`Nv ${e.levels[t]}`},{text:a?`máx`:`$${mn(r-i)}`}];n.draw(he[t].icon,s,a?0:i/r,`#d9541e`),n.group.scale.setScalar(I(Cu(e,t)))}Tt.group.visible=e.smith.phase===`working`,Tt.draw(`anvil`,[],0,`#d9541e`),Tt.group.scale.setScalar(I(ae.buy&&!!Ei(e)?.forge)),Et.group.visible=bc(e),Et.group.visible&&Et.draw(`coat`,[],0,`#d9541e`),Er(nn.sell,ae.sell,rr),Er(nn.cash,ae.cash,ir),Er(nn.buy,ae.big,F??rr),wt.group.scale.setScalar(I(ae.big,.05,Math.PI/2));let L=po(e);if(tn.visible=L>0,tn.visible){let t=fo(e),n=t?en.find(e=>e.attr===t).spot.group:wt.group;tn.position.set(n.position.x,.05,n.position.z),tn.rotation.y=n.rotation.y,tn.scale.copy(n.scale).multiplyScalar(t?1:cr),tn.geometry.setDrawRange(0,Math.ceil(L*48)*6)}v.forEach((t,n)=>{let r=[wr(e),Tr(e),hi(e)][n];t.flame.visible=r,t.light.intensity=r?16+Math.sin(En*11+n)*2.5+Math.sin(En*23)*1.5:0,t.flame.scale.set(1+Math.sin(En*9+n)*.07,1+Math.sin(En*13)*.12,1)});let oe=t?Math.hypot(t.x-o.x,t.z-o.z):0;if(cn.visible=oe>1,ln.visible=oe>3,t){let n=(t.x-o.x)/(oe||1),r=(t.z-o.z)/(oe||1),i=t===e.nina||t===e.teo||t===e.smith||t===e.captain||t===e.tamer?2.4:t===e.chest?1.5:t.z<-1.8?1.6:1.2;cn.position.set(t.x,i+Math.sin(En*5)*.2,t.z),ln.position.set(o.x+n*2.1,.12,o.z+r*2.1),ln.rotation.y=Math.atan2(n,r)}dr&&(dr.t+=n,dr.t>dr.time.go+dr.time.stay+dr.time.back&&(dr=null));let se=dr&&dr.t<dr.time.go+dr.time.stay?dr.at:o;pr.lerp(ei.set(se.x,0,se.z),1-Math.exp(-n*(dr?5:7))),Ce+=(+(!dr&&Math.hypot(o.x-V.x,o.z-V.z)<7)-Ce)*Math.min(1,n*2.5);let ue=Co(e);un.root.visible=ue!==null,ue&&un.root.position.set(ue.x,0,ue.z),un.beam.visible=To(e),a.position.copy(pr).addScaledVector(Sw,1+Ce*.55),a.lookAt(ei.copy(pr).setZ(pr.z-Ce*3)),a.updateMatrixWorld(),s.position.set(pr.x-9,16,pr.z+5),s.target.position.copy(pr),function(e){let t=rn(e.player),n=t?e.wolves.reduce((t,n)=>Math.hypot(n.x-e.player.x,n.z-e.player.z)+(n.mode===`roam`?99:0)<Math.hypot(t.x-e.player.x,t.z-e.player.z)+(t.mode===`roam`?99:0)?n:t):e.bear,r=(t?n.mode!==`roam`:e.player.x>=bn.minX&&e.player.x<=bn.maxX)&&Math.hypot(n.x-e.player.x,n.z-e.player.z)<15;ei.set(n.x,1.2,n.z).project(a);let i=Math.abs(ei.x)<.92&&ei.y>-.95&&(1-ei.y)/2*innerHeight>60;if(ti.hidden=!r||i,ni=null,ti.hidden)return;oi.data!==(t?`Lobo`:`Urso`)&&(oi.data=t?`Lobo`:`Urso`),ti.classList.toggle(`awake`,n.mode!==`roam`);let o=ei.x*innerWidth/2,s=-ei.y*innerHeight/2,c=Math.min((innerWidth/2-46)/Math.abs(o||1),(s<0?innerHeight/2-(innerHeight<520?110:150):innerHeight/2-40)/Math.abs(s||1));ni={x:innerWidth/2+o*c,y:innerHeight/2+s*c},ti.style.transform=`translate(${ni.x}px, ${ni.y}px) translate(-50%, -50%)`,ti.firstElementChild.style.rotate=`${Math.atan2(s,o)}rad`}(e),lr-=n,!h&&e.bag.length>=u.capacity&&lr<=0&&Math.hypot(o.x-rr.x,o.z-rr.z)>1.25&&(hr(ww,2.8),lr=2.5),e.bag.length<u.capacity&&(lr=0);for(let e=hn.length-1;e>=0;e--){let t=hn[e];t.t+=n,t.speech&&Math.hypot(t.who.root.position.x-o.x,t.who.root.position.z-o.z)>5.5&&(t.t=Math.max(t.t,t.life-.3));let r=t.width/2+8;ei.set(t.who.root.position.x,t.height+t.t*t.rise,t.who.root.position.z).project(a),t.el.style.transform=`translate(${Math.min(innerWidth-r,Math.max(r,(ei.x+1)/2*innerWidth))}px, ${(1-ei.y)/2*innerHeight}px) translate(-50%, ${t.sold?0:-50}%)`,t.el.style.opacity=String(Math.min(1,(t.life-t.t)*3)),t.t>t.life&&(t.el.remove(),hn.splice(e,1))}(function(){yi.setFromProjectionMatrix(bi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let e of vi)e.getWorldPosition(xi.center),xi.radius=e.distance,e.visible=e.intensity>0&&yi.intersectsSphere(xi)})(),r.render(i,a)},announce:function(e,t){let n=dr||Math.hypot(pr.x-e.player.x,pr.z-e.player.z)>4?[]:Tc(e).filter(e=>!t.includes(e.key)),r=[];if(n.length){let i={left:0,top:(performance.now()-ui>250&&(ui=performance.now(),ci=Math.max(0,...[...document.querySelectorAll(`.chips, #pin, #goal.on`)].map(e=>e.getBoundingClientRect().bottom))),ci),right:innerWidth,bottom:innerHeight};t.push(...n.filter(e=>{let t=di(e.x,e.z);return t.front&&t.x>i.left+8&&t.x<i.right-8&&t.y>i.top&&t.y<i.bottom-8}).map(e=>e.key)),n=n.filter(e=>!t.includes(e.key));let a=di(e.player.x,e.player.z);r=rl(n.map(t=>{let n=Math.hypot(t.x-e.player.x,t.z-e.player.z)||1,r=Math.min(1,4/n),i=di(e.player.x+(t.x-e.player.x)*r,e.player.z+(t.z-e.player.z)*r);return{offer:t,ray:{x:i.x-a.x,y:i.y-a.y}}}),a,i,ni)}for(let e of Object.keys(si)){let{root:t,img:n,count:i}=si[e],a=r.find(t=>t.side===e);if(t.hidden=!a,!a)continue;ds(n,a.icon);let o=a.more?`+${a.more}`:``;i.data!==o&&(i.data=o),t.classList.toggle(`big`,a.big),e===`left`||e===`right`?t.style.top=`${a.at}px`:t.style.left=`${a.at}px`,e===`top`&&(t.style.top=`${ci+8}px`)}},toWorld:function(e){let t=Math.atan2(Sw.x,Sw.z);return{x:e.x*Math.cos(t)+e.z*Math.sin(t),z:-e.x*Math.sin(t)+e.z*Math.cos(t)}},portrait:function(t,n,i){if(!ra){let e=new vb(0xffe2bd,2.4);e.position.set(4,8,7),ra={scene:new u1,camera:new pb(24,1,.1,50)},ra.scene.background=new s1(0xb9cbdd),ra.scene.add(new tb(0xdcebff,0x9a8f8a,1.9),e),ra.camera.position.set(0,2.6,7),ra.camera.lookAt(0,1.4,0)}let a=xT(Y.coat,0),o=xw(a,t);a.arm.visible=!1,a.root.rotation.y=.35,n&&a.root.traverse(e=>{e instanceof uy&&!Array.isArray(e.material)&&e.material.transparent&&(e.visible=!1)}),ra.scene.overrideMaterial=n?iT:null,ra.scene.add(a.root);let s=i.width,c=r.getPixelRatio();r.setViewport(0,0,s/c,s/c),r.setScissor(0,0,s/c,s/c),r.setScissorTest(!0),r.render(ra.scene,ra.camera),r.setScissorTest(!1),r.setViewport(0,0,innerWidth,innerHeight),i.getContext(`2d`).drawImage(e,0,e.height-s,s,s,0,0,s,s),ra.scene.remove(a.root),o(),a.root.traverse(e=>{e instanceof uy&&e.geometry.dispose()})},speak({who:e,text:t}){hr(t,eT[e],0,{captain:ot,tamer:B}[e],{...eT,name:`speech`})},sellSpot:St.group,board:A.root,touring:()=>dr!==null,show(e){fr(e),ce[e].opening=0}}}(a,Q(`floats`),i),s=df(lD());o.setQuality(uf[s.level]);let c=Ts(),d=xE(lD(),`survivor:sem-dicas`),g=xE(lD(),`survivor:objetivo-automatico`);g&&!r.pin&&i.time===0&&(r.pin=Sd(i));let _=``,v=tD(window,{on:wE(lD())}),y=function(e,t){let n=new Set,r=t.querySelector(`i`),i=null,a={x:0,y:0},o={x:0,z:0};function s(){i=null,o={x:0,z:0},t.hidden=!0}function c(){n.clear(),s()}e.addEventListener(`pointerdown`,n=>{n.button===0&&(s(),i=n.pointerId,e.setPointerCapture(n.pointerId),a={x:n.clientX,y:n.clientY},t.style.transform=`translate(${n.clientX}px, ${n.clientY}px)`,r.style.transform=``,t.hidden=!1)}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==i)return;let t=e.clientX-a.x,n=e.clientY-a.y,s=Math.hypot(t,n),c=s>46?46/s:1;r.style.transform=`translate(${t*c}px, ${n*c}px)`,o=s<6?{x:0,z:0}:{x:t*c/46,z:n*c/46}});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{e.pointerId===i&&s()});return e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{!(e.code in cf)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector(`dialog[open]`)||(e.preventDefault(),n.add(e.code))}),addEventListener(`keyup`,e=>n.delete(e.code)),addEventListener(`blur`,c),document.addEventListener(`visibilitychange`,c),{clear:c,touching:()=>i!==null||n.size>0,read(){if(o.x||o.z)return o;let e=0,t=0;for(let r of n)e+=cf[r][0],t+=cf[r][1];return{x:Math.sign(e),z:Math.sign(t)}}}}(a,Q(`stick`)),b=Q(`menu`),x=du({account:gD,pretend:!1,store:()=>n.store(r),reload:()=>{y.clear(),location.reload()},changed:()=>{D(),dr(),E()}}),S=0,w=vc({url:dD,storage:pD,results:mD,release:212,demo:!1});(uD.has(`autor`)||uD.has(`code`))&&history.replaceState(null,``,location.pathname);let T=()=>{!n.stale()&&!gD.holds()&&mD.send(r,{quality:s.level,frames:c,linked:gD.me().linked,hintsOff:d,autoPin:g})};function E(){Q(`open-talk`).hidden=!w.active||gD.taking()}function D(){let{on:e,test:t,nickname:n}=mD.me(),r=gD.taking();Q(`nickname-field`).hidden=!mD.kept||r,Q(`sharing`).hidden=!mD.active||r,nD(Q(`sharing-note`),`${e?`O jogo envia seu nome, seu progresso e dados de desempenho para o autor.`:`O jogo não envia mais seus resultados.`}${e&&t?` Este navegador está marcado como teste do autor.`:``}`),Q(`share`).checked=e,Q(`nickname`).value=n}TE(navigator)&&document.querySelector(`link[rel=manifest]`)?.remove();let O=function(e,t){let n=!1,r=[];function i(t){try{return e.setItem(vE,t),e.getItem(vE)===t}catch{return!1}}try{let a=e.getItem(vE)??``;n=a!==_E.version&&i(t?_E.version:a)&&!t;let o=gE.findIndex(e=>e.version===a);n&&o>0&&(r=gE.slice(1,o).map(e=>({version:e.version,...e.items[0]})))}catch{}return{waiting:()=>n,missed:()=>r,seen(){n=!1,i(_E.version)}}}(lD(),r.visits===1&&mD.asks()),k=Q(`whatsnew`),A=function(e,t){let n=null,r=e=>{n=e,t()};return e.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),r(e)}),e.addEventListener(`appinstalled`,()=>r(null)),{offered:()=>n!==null,async ask(){let e=n;if(e){r(null);try{await e.prompt()}catch{}}}}}(window,j);function j(){let e=A.offered();for(let t of[`install`,`install-now`,`app-box`])Q(t).hidden=!e;nD(Q(`close-whatsnew`),e?`Agora não`:`Continuar`),Q(`close-whatsnew`).classList.toggle(`primary`,!e)}function M(){Q(`pause`).classList.toggle(`fresh`,O.waiting()),Q(`pause`).setAttribute(`aria-label`,O.waiting()?`Pausa, com novidades`:`Pausa`)}nD(Q(`whatsnew-title`),`Novidades da ${_E.version}`),Q(`whatsnew-list`).replaceChildren(..._E.items.map(e=>$(`li`,``,us(e.icon),$(`span`,``,e.text)))),Q(`since`).hidden=O.missed().length===0,Q(`since-list`).replaceChildren(...O.missed().map(e=>$(`li`,``,us(e.icon),$(`span`,``,$(`small`,``,e.version),e.text)))),M();let re=aE({release:212,storage:lD(),load:async()=>(await fetch(`versao.json`,{cache:`no-store`})).json()}),ie=!1,ae=()=>ie&&!an&&Q(`menu-title`).textContent===`Pausa`&&re.ready();function se(){let e=ae();e&&nD(Q(`menu-lead`),`Tem versão nova do jogo. Seu progresso continua.`),nD(Q(`resume-label`),e?`Atualizar e continuar`:`Continuar`)}let ce=()=>re.look().then(()=>{b.open&&se()});function de(e,t){y.clear(),S=0,nD(Q(`menu-title`),e),Q(`friend`).hidden=e!==`Pausa`,nD(Q(`menu-lead`),t||(x.shown?``:`Seu jogo fica salvo neste navegador.`));let a=e!==`Pausa`;b.classList.toggle(`end`,a),nD(Q(`open-talk-label`),a?`Conte o que achou do jogo`:`Dar opinião`),a&&w.active?Q(`resume`).before(Q(`open-talk`)):Q(`open-progress`).after(Q(`open-talk`)),Q(`open-talk`).classList.toggle(`primary`,a),E(),Q(`support`).hidden=!uE(fD,i),Q(`resume`).classList.toggle(`primary`,!a||!w.active),D(),!(ie=n.store(r))&&!n.stale()&&nD(Q(`menu-lead`),`Este navegador não está guardando o jogo. Se você fechar a página, perde o que fez desde a última vez que ele salvou.`),se(),b.open||(me=!1,b.showModal()),a&&w.active&&Q(`open-talk`).focus(),document.hasFocus()&&ce(),T(),x.refresh(),ie&&!document.hidden&&(lt=Date.now(),gD.sync().then(_e))}let me=!1;function _e(e){let t=e===`choice`||e===`foreign`;if(t&&me)return x.refresh();e===`replaced`||b.open&&!b.classList.contains(`end`)&&!ot()?(me=t,x.settled(e)):x.refresh()}let be=Q(`away`),R=Q(`paper`);Q(`close-paper`).addEventListener(`click`,()=>R.close()),R.addEventListener(`close`,()=>y.clear());let xe=Q(`hello`),Se=Q(`talk`),z=Q(`thanks`),we=Q(`options`),Te=Q(`invite`),at=Q(`send-friend`),ot=()=>[Se,z,xe,we,Te,at,be,k,cn,tr,R].some(e=>e.open)||x.above(),st=!1,lt=Date.now(),ut=!1,dt=!1,pt=()=>gD.me().linked&&Date.now()-lt>5e3&&!n.stale();async function mt(){if(!st){if(pt()||ut&&gD.me().linked&&!n.stale()){if(ot()){ut=!0;return}ut=!1,st=!0,lt=Date.now();let e=gD.sync();e.then(_e);let t=setTimeout(()=>{Q(`opening`).hidden=b.open},300);try{await Promise.race([e,vD(3e3)])}finally{st=!1,clearTimeout(t),Q(`opening`).hidden=!0}}ut=!1,gt()}}function gt(){if(ut||pt())return b.open?void 0:void mt();if(R.open&&(dt=!0),st||be.open||k.open||xe.open||Se.open||z.open||R.open||x.above()||n.stale())return;let e=function(e,t){let{game:n,lastActive:r}=e;e.lastActive=t,n.reserve.at=Math.min(n.reserve.at,t);let i=r===null?0:(t-r)/1e3;if(!(i>=300))return null;let a=structuredClone(n),o=hi(n),s=o?1/0:_s(n),c=Math.max(pi(n,`log`,`nina`),fi(n,`fish`),fi(n,`meat`)),l=()=>a.pile+c>s,u=function(e,t,n){let r=e.reserve,i=hi(e)?Math.min(480,r.left+Math.max(0,t-r.at)/1e3*.011111111111111112):480,a=r.played===null?1/0:Math.max(0,e.time-r.played)*3,o=Math.min(n,a,hi(e)?i:1/0);return o<60?0:(e.reserve={at:t,left:Math.max(0,i-o),played:e.time},o)}(n,t,i);if(u===0)return null;let d=Math.min(u,o?300:1800);_a(a,d,l);let f=o?u/d*.375:1,p=(e,t,r,i)=>({who:e,name:t,unit:r,sold:Math.round(i*f),money:Math.round((a.moneyBy[e]-n.moneyBy[e])*f)}),m=[p(`nina`,`Nina`,`toras`,a.soldByNina-n.soldByNina),p(`teo`,`Téo`,`carnes`,a.soldByTeo-n.soldByTeo),p(`davi`,`Davi`,`peixes`,a.soldByDavi-n.soldByDavi)].filter(e=>e.sold>0),h=m.reduce((e,t)=>e+t.money,0),g=h===0&&n.pile>0&&[n.nina,n.teo,n.davi].some(e=>e.phase===`working`);if(h===0)return g?{crew:m,total:h,pile:n.pile,full:!0}:null;let _={nina:[`soldByNina`,`soldLogs`],teo:[`soldByTeo`,`soldMeat`],davi:[`soldByDavi`,`soldFish`]};for(let e of m){for(let t of _[e.who])n[t]+=e.sold;n.moneyBy[e.who]+=e.money}return n.pile+=h,n.earned+=h,e.awayMoney+=h,{crew:m,total:h,pile:n.pile,full:l()}}(r,Date.now());if(e){y.clear(),Q(`away-list`).replaceChildren(...e.crew.map(e=>$(`li`,``,$(`b`,``,e.name),$(`span`,``,`vendeu ${of(e.sold,e.unit)}`),$(`b`,``,rD(e.money))))),nD(Q(`away-total`),`${e.total===0?`A barraca já estava cheia. `:e.full?`A barraca encheu e o trabalho parou. `:``}Tem ${rD(e.pile)} esperando você na barraca.`);for(let e of[`progress`,`wipe`,`options`,`invite`,`send-friend`])Q(e).close();be.showModal(),n.store(r)}}hD=()=>st||b.open&&![Se,z,xe,we,at,be,k,cn,tr,R].some(e=>e.open),Q(`close-away`).addEventListener(`click`,()=>be.close()),be.addEventListener(`close`,()=>{b.open&&Q(`menu-title`).textContent===`Pausa`&&b.close()});let yt=()=>st||b.open||be.open||xe.open||k.open||R.open,St=()=>de(`Pausa`,``);for(let e of document.querySelectorAll(`.support-link`))fD&&(e.href=fD),e.addEventListener(`click`,()=>{hE(r),n.store(r),T(),Te.close()});function wt(){let e=mE(fD,r)&&!n.stale()&&!gD.holds();e&&(r.supportSeen=i.time,r.supportAsks++),St(),e&&(nD(Q(`invite-title`),`Você já jogou ${au(i.time)}!`),Te.showModal())}Q(`close-invite`).addEventListener(`click`,()=>Te.close()),Te.addEventListener(`close`,()=>{b.open&&!ot()&&_e(gD.me().state)}),Q(`pause`).addEventListener(`click`,()=>O.waiting()?(y.clear(),S=0,j(),Tt(),k.showModal(),Q(`read-news`).focus(),n.store(r),T(),void 0):wt());function Tt(){let e=Q(`read-news`).checked;for(let t of[`close-whatsnew`,`install-now`])Q(t).setAttribute(`aria-disabled`,String(!e))}let Et=()=>Q(`read-news`).checked;Q(`read-news`).addEventListener(`change`,Tt),k.addEventListener(`cancel`,e=>{Et()||e.preventDefault()}),k.addEventListener(`close`,()=>{if(!Et())return k.showModal();O.seen(),M(),gt()}),Q(`close-whatsnew`).addEventListener(`click`,()=>{Et()&&k.close()}),Q(`install-now`).addEventListener(`click`,async()=>{Et()&&(await A.ask(),k.close())}),Q(`install`).addEventListener(`click`,()=>void A.ask());let en=Q(`friend-text`),tn=bE({link:async()=>{let e=await mD.invite(),t=new URL(location.pathname,location.origin);return e&&t.searchParams.set(`code`,e),t.href},device:()=>({touch:matchMedia(`(pointer: coarse)`).matches,share:navigator.share?.bind(navigator),copy:async e=>navigator.clipboard.writeText(e)})}),nn=e=>Q(`friend-send`).setAttribute(`aria-disabled`,String(!e));Q(`friend`).addEventListener(`click`,()=>{tn.open(),nn(!0),en.value=`Oi! Tô me divertindo com um joguinho de sobreviver na neve e lembrei de você. Abre no navegador, sem instalar nada. Bora jogar?`,nD(Q(`friend-status`),``),at.classList.remove(`typing`,`tight`),at.showModal(),at.scrollTop=0}),at.addEventListener(`close`,()=>tn.close()),en.addEventListener(`input`,()=>nD(Q(`friend-status`),``)),Q(`friend-send`).addEventListener(`click`,async()=>{let e=en.value;nn(!1);let t=await tn.send(e);if(t){if(nn(!0),t.said===`shared`)return at.close();nD(Q(`friend-status`),t.said===`copied`?`✓ Copiado. Cole na conversa.`:t.said===`shown`?`Copie daqui: ${e.trim()} ${t.url}`:``)}}),Q(`close-friend`).addEventListener(`click`,()=>at.close()),addEventListener(`keydown`,e=>{e.key!==`Escape`||yt()||e.repeat||(e.preventDefault(),wt())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?yt()||St():(mt(),ce(),Co(i)&&(di=6)),document.hidden&&(n.store(r),T(),gD.save(!0))}),addEventListener(`blur`,()=>{yt()||St()}),addEventListener(`focus`,()=>{mt(),ce()});let an=!1;function on(){an||xe.open||!n.stale()||(an=!0,de(`Pausa`,`O jogo mudou em outra aba. Continue daqui com a versão mais nova.`))}addEventListener(`storage`,on),addEventListener(`focus`,on),b.addEventListener(`close`,()=>{n.stale()?location.reload():gt()}),addEventListener(`pageshow`,e=>{e.persisted&&(n.stale()?location.reload():mt())}),addEventListener(`pagehide`,()=>{n.store(r),T(),gD.save(!0)});let sn=!1;Q(`resume`).addEventListener(`click`,async()=>{if(sn)return;if(Q(`resume-label`).textContent===`Continuar`||!ae())return b.close();sn=!0;let e=await re.confirm();if(sn=!1,b.open&&!ot()){if(!e||!n.store(r))return b.close();re.trying(),location.reload()}});let cn=Q(`progress`),ln=function(e){let t=!1,n=!0;return{open(){t=!0,e.progressOpens++},close(){t=!1},front(e){n=e},tick(r){t&&n&&(e.progressTime+=r)}}}(r);for(let[e,t]of[[`blur`,!1],[`focus`,!0],[`pointerdown`,!0]])addEventListener(e,()=>{ln.front(t),ar.front(t),x.front(t)});cn.addEventListener(`close`,()=>{ln.close(),n.store(r)});let dn=[...cn.querySelectorAll(`[role=tab]`)],fn=e=>dn.forEach(t=>{let n=t===e;t.setAttribute(`aria-selected`,String(n)),t.tabIndex=n?0:-1,Q(t.getAttribute(`aria-controls`)).hidden=!n});function hn(){for(let e of cn.querySelectorAll(`button.pin`)){let t=e.dataset.pin===r.pin;e.classList.toggle(`on`,t),e.replaceChildren(t?wo(i)?`Fixado, volta depois da mochila ✓`:`Fixado na tela ✓`:`Fixar na tela`,$(`span`,`sr`,`: ${e.dataset.title}`))}}dn.forEach(e=>{e.addEventListener(`click`,()=>fn(e)),e.addEventListener(`keydown`,t=>{let n=dn.filter(e=>!e.hidden),r=n.indexOf(e),i={ArrowRight:r+1,ArrowLeft:r-1+n.length,Home:0,End:n.length-1}[t.key];if(i===void 0)return;t.preventDefault();let a=n[i%n.length];fn(a),a.focus()})}),cn.addEventListener(`click`,e=>{let t=e.target.closest(`button.pin`);if(!t)return;let n=t.dataset.pin;r.pin=r.pin===n?``:n,hn()}),Q(`open-progress`).addEventListener(`click`,()=>{var e;let t=function(e){let{kind:t,text:n,target:r}=ga(e),i=n.replace(/[.]$/,``);if(t===`run`||t===`wait`&&sa(e.player)===`peak`)return t===`wait`?`${i}, ao pé da fogueira ${td.peak}`:n;if(t===`escort`)return`${i}. ${e.smith.phase===`following`?`Leve até a bigorna, na entrada da mina`:`Leve ${od}`}`;if((t===`explore`||t===`regain`)&&r)return`${i}${/[?!]$/.test(i)?` Fica`:`. Está`} ${ad(e,r)}`;if(ea(e)<=0){let t=l.find(t=>cd(e,t)>0);return t?`A mochila está cheia. Leve ${sd[t]}`:`A mochila está cheia. Venda na barraca, na base`}let a=_d(e);if(!a)return`Suba os níveis que quiser, nos círculos da base ou com o Ferreiro`;if(a.ready)return`O dinheiro já dá para: ${a.title}. ${a.where}`;let[o,...s]=a.needs,c=s.find(e=>!e.ok&&/Você tem/.test(e.where));if(c)return`${a.title} pede ${c.name.toLowerCase()}. ${c.where.replace(/^.*?\. /,``)}`;if(!o.ok&&e.money+e.pile>=o.amount)return`Recolha o dinheiro na barraca, na base: ele paga ${a.title}`;let u=Ei(e);if(u&&u.name!==a.title){let t=`Falta muito para ${a.title}. No caminho`,n=u.forge?nd.toLowerCase().replace(`ferreiro`,`Ferreiro`):td[sa(u)];return`${t}, ${wd(e).some(e=>e.ready&&e.title===u.name)?`já dá para`:`junte para`}: ${u.name}, ${n}`}let d=s.find(e=>!e.ok),f=d&&e.money+e.pile>=o.amount*.6?d:o;return`${a.title} pede mais ${f.icon===`money`?`dinheiro`:f.name.toLowerCase()}. ${f.where}`}(i);nD(Q(`now`),t);let n=_d(i),a=wo(i);Q(`next-list`).replaceChildren(...a?[$(`li`,`card`,$(`h3`,`errand`,us(a.icon),a.title),$(`p`,``,`Encoste nela para abrir`))]:[],n?oD(n,t):$(`li`,`card`,$(`h3`,``,`O farol está aceso`),$(`p`,``,wc(i)?`A história terminou. Ainda há roupas em segredo na porta da cabana, e os níveis não têm fim.`:`A história terminou, e os níveis não têm fim.`)));let o=wd(i,r.pin);Q(`near`).hidden=o.length===0,Q(`near-list`).replaceChildren(...o.map(e=>oD(e)));let s=function(e){let t=[{kept:!0,icon:`money`,name:`Dinheiro`,count:`$${pn(e.money)}`,note:e.pile>0?`mais $${pn(e.pile)} na barraca`:``,where:`Venda o que colher na barraca`}];for(let n of yi.filter(t=>ud[t].known(e))){let r=cd(e,n),i=[r>0?`${r} na mochila`:``,!ai(e)&&e.stock[n]>0?`${e.stock[n]} na barraca para o farol`:``];t.push({kept:!1,icon:n,name:ud[n].name,count:`$${pn(fi(e,n))} cada`,where:ud[n].from,note:i.filter(Boolean).join(`, `)})}gd(e)&&(t.push({kept:!1,icon:`chest`,name:`Baú`,count:`$${pn(mi(e))} cada`,note:e.chest.phase===`carried`?`1 nas costas`:``,where:e.chest.phase===`none`?`Outro aparece logo na floresta escura`:`Procure o facho de luz na floresta escura`}),e.parts>0||ur.slice(e.bought).some(e=>e.parts))&&t.push({kept:!0,icon:`part`,name:`Peças`,count:`${e.parts}`,note:``,where:`Cada baú entregue na barraca traz uma`});for(let n of l.filter(t=>_i(e,t))){let r=cd(e,n);t.push({kept:!0,icon:n,name:dd(u[n]),count:pn(e.mats[n]),note:r>0?`mais ${r} na mochila, por guardar`:``,where:ld[n]})}return t}(i);Q(`kept-list`).replaceChildren(...s.filter(e=>e.kept).map(sD)),Q(`sold-list`).replaceChildren(...s.filter(e=>!e.kept).map(sD));let c=sf(i),d=Math.max(0,...c.map(e=>e.perMinute??0));Q(`crew-list`).replaceChildren(...c.map(e=>function(e,t,n){if(!e.who)return $(`li`,`crew unknown`,$(`span`,`face`,`?`),$(`span`,`who`,$(`b`,``,e.name),$(`small`,``,e.doing)));let r={icon:cs[e.who],name:e.name,doing:e.doing,up:n};if(e.perMinute===null)return cD(r,$(`p`,``,`Começa a trabalhar quando chegar à base.`));let i=$(`i`,`bar-fill`);i.style.inlineSize=`${t?e.perMinute/t*100:0}%`;let a=e.lines.map(e=>$(`div`,``,$(`dt`,``,e.label),$(`dd`,``,e.value,...e.was?[$(`span`,`was`,`antes ${e.was} · ${e.by}`)]:[])));return cD({...r,rate:rD(e.perMinute)},...e.best?[$(`p`,``,$(`span`,`best`,`Rende mais`))]:[],$(`div`,`bar-line`,i),$(`dl`,``,$(`div`,``,$(`dt`,``,`Já vendeu`),$(`dd`,``,`${of(e.sold,e.unit)}, ${rD(e.money)}`)),...a))}(e,d,e.who&&Td(i,e.who))),...(e=i,[{phase:e.captain.phase,icon:`captain`,name:`Capitã`,doing:`Traz materiais de trenó`,more:`Ela não vende: busca os materiais que você já descobriu.`,up:Td(e,`captain`)},{phase:e.tamer.phase,icon:`paw`,name:`Domadora`,doing:`Acelera todos os ajudantes`,more:`Ela não vende: os cães dela deixam todos mais rápidos.`,up:null}].filter(e=>e.phase!==`lost`).map(e=>cD({...e,doing:e.phase===`working`?e.doing:`Vindo com você`},$(`p`,``,e.more))))),hn(),Q(`tab-letters`).hidden=i.mail.opened===0,function(e){ms(`letter-list`).replaceChildren(...Eo(e).map(e=>{let t=_o[e],n=hs(`button`);n.type=`button`,n.append(hs(`b`,`Carta ${e+1}`),hs(`span`,t)),n.addEventListener(`click`,()=>gs({number:e+1,text:t}));let r=hs(`li`);return r.append(n),r}))}(i.mail.letters),fn(dn[0]),cn.showModal(),ln.open();for(let e of dn)Q(e.getAttribute(`aria-controls`)).scrollTop=0}),Q(`close-progress`).addEventListener(`click`,()=>cn.close());let xn=Q(`talk-text`);xn.maxLength=500,E(),w.pretend&&nD(Q(`thanks-lead`),`Esta é uma prévia: nada foi enviado.`);let wn=()=>nD(Q(`talk-count`),`${xn.value.length} de 500`);function Tn(){let e=window.visualViewport;if(e)for(let[t,n]of[[Se,xn],[at,en]]){if(!t.open)continue;let r=(document.activeElement===n||t.classList.contains(`typing`))&&e.scale<1.05&&e.height<innerHeight-100;t.classList.toggle(`typing`,r),t.classList.toggle(`tight`,r&&e.height<320),t.style.setProperty(`--seen`,`${e.height}px`),t.style.setProperty(`--seen-top`,`${e.offsetTop}px`)}}for(let e of[`resize`,`scroll`])window.visualViewport?.addEventListener(e,Tn);for(let e of[xn,en])e.addEventListener(`focus`,Tn);function En(e){xn.readOnly=e,Q(`send-talk`).setAttribute(`aria-disabled`,String(e)),nD(Q(`send-talk`),e?`Enviando…`:`Enviar`)}Q(`open-talk`).addEventListener(`click`,()=>{xn.value=w.draft(),wn(),nD(Q(`talk-note`),w.note()),nD(Q(`talk-status`),``),Se.showModal(),Se.scrollTop=0,Tn(),matchMedia(`(pointer: fine)`).matches&&xn.focus()}),xn.addEventListener(`input`,()=>{w.write(xn.value),nD(Q(`talk-status`),``),wn()}),Q(`send-talk`).addEventListener(`click`,async()=>{var e,t;nD(Q(`talk-status`),``),En(!0);let n=await w.send(xn.value,(e=i,t=ur[e.bought],{place:ys.indexOf(sa(e.player)),next:t?bs(t):null}));n!==`busy`&&(En(!1),Se.open&&(n===`sent`?(z.showModal(),Se.close()):(nD(Q(`talk-status`),{failed:`Não deu para enviar. Seu texto continua aqui: tente de novo daqui a pouco.`,limit:`Você já mandou 20 mensagens hoje. Seu texto fica guardado para amanhã.`,empty:`Escreva algo antes de enviar.`}[n]),n===`empty`&&xn.focus())))}),Q(`close-talk`).addEventListener(`click`,()=>Se.close()),Q(`close-thanks`).addEventListener(`click`,()=>{z.close(),b.close()}),z.addEventListener(`close`,()=>{b.open&&Q(`open-talk`).focus()});for(let e of[Se,z,...x.dialogs])e.addEventListener(`close`,gt);Q(`open-options`).addEventListener(`click`,()=>{D(),we.showModal(),we.scrollTop=0}),Q(`close-options`).addEventListener(`click`,()=>we.close()),Q(`have-account`).addEventListener(`click`,()=>x.open());let tr=Q(`wipe`),ar=eu();for(let e of[we,Te,at,be,k,cn,tr])e.addEventListener(`close`,()=>{(ut||pt())&&gt()});function lr(){nD(Q(`erase`),ar.label()),Q(`erase`).setAttribute(`aria-disabled`,String(!ar.ready()))}function dr(){let{linked:e,full:t,theirs:n}=gD.me();nD(Q(`wipe-note`),e?n?`O jogo de agora é de outra conta. Ele volta quando ela entrar neste aparelho.`:`Também recomeça nos seus outros aparelhos. O jogo de agora fica guardado por até 30 dias, em Minha conta.${t?` Como já há três guardados, o mais antigo sai.`:``}`:`Não dá para desfazer.`)}R.addEventListener(`close`,()=>{let e=dt;dt=!1,(e||ut)&&gt()}),Q(`restart`).addEventListener(`click`,()=>{dr();let e=function(e){let t=[...Object.values(e.levels),...Object.values(e.crew)].some(e=>e>1),n=e.money>=1?`$${pn(e.money)}`:``,r=[[`nina`,`Nina`],[`teo`,`Téo`],[`davi`,`Davi`],[`smith`,`Ferreiro`],[`captain`,`Capitã`],[`tamer`,`Domadora`]].filter(([t])=>e[t].phase!==`lost`).map(([,e])=>e);return[...e.bought>0?[{icon:`progress`,text:`${e.bought} de ${ur.length} compras`}]:[],...n||t?[{icon:`money`,text:t?n?`${n} e todos os níveis`:`Todos os níveis`:n}]:[],...e.skins.length?[{icon:`coat`,text:e.skins.length===1?`1 roupa`:`${e.skins.length} roupas`}]:[],...r.length?[{icon:`crew`,text:tu(r)}]:[],...e.mail.opened>0?[{icon:`letter`,text:`As cartas que você achou`}]:[]]}(i);nD(Q(`wipe-lead`),e.length?`Você volta ao começo e perde:`:`Você volta ao começo.`),Q(`wipe-list`).replaceChildren(...e.map(e=>$(`li`,``,us(e.icon),$(`span`,``,e.text)))),ar.open(),lr(),tr.showModal()}),tr.addEventListener(`close`,()=>ar.close()),Q(`keep`).addEventListener(`click`,()=>{tr.close(),b.close()}),Q(`erase`).addEventListener(`click`,()=>{if(ar.tap()){if(T(),n.store(r),n.stale())return location.reload();if(!gD.restarted())return nD(Q(`wipe-note`),`Nada foi apagado: este navegador está sem espaço para guardar o jogo de agora.`);mD.close(),n.wipe(),location.reload()}}),Q(`share`).addEventListener(`change`,()=>{gD.setShare(Q(`share`).checked),gD.sync().then(_e),D(),T()});let fr=Q(`nickname`);fr.maxLength=24;let pr=mD.suggest();function mr(e){Q(`sound`).checked=e}fr.addEventListener(`focus`,()=>{pr=mD.suggest()}),fr.addEventListener(`input`,()=>{gD.taking()||mD.setNickname(fr.value,pr)}),fr.addEventListener(`blur`,()=>{fr.value=mD.me().nickname}),fr.addEventListener(`change`,T),fr.addEventListener(`keydown`,e=>{e.key===`Enter`&&fr.blur()}),Q(`sound`).addEventListener(`change`,()=>{let e=v.toggle();(function(e,t){try{e.setItem(CE,t?`on`:`off`)}catch{}})(lD(),e),mr(e)}),mr(wE(lD()));let hr=Q(`tips`),gr=Q(`auto-pin`);hr.checked=!d,gr.checked=g,hr.addEventListener(`change`,()=>{d=!hr.checked,SE(lD(),`survivor:sem-dicas`,d),d&&(la=null),T()}),gr.addEventListener(`change`,()=>{g=gr.checked,SE(lD(),`survivor:objetivo-automatico`,g),g&&!(r.pin&&xd(i,r.pin))&&(r.pin=_=Sd(i)),n.store(r),T()}),Q(`silent`).hidden=!EE(navigator);let _r=l.map(e=>{let t=document.createElement(`p`),n=document.createElement(`span`),r=document.createElement(`b`);return t.className=`chip`,n.className=`sr`,n.textContent=u[e],t.append(us(e),n,r),Q(`mats`).append(t),{mat:e,chip:t,count:r}}),vr=[`log`,`fish`,`meat`].map(e=>{let t=$(`p`,`chip`,us(e),$(`span`,`sr`,{log:`Lenha`,fish:`Peixe`,meat:`Carne`}[e]),$(`b`,``));return Q(`mats`).append(t),{good:e,chip:t,count:t.lastElementChild}}),yr=``,br=[],Cr=e=>{br.push(...e),S=0},oi=function(e,t,n){let r=!1,i=(e,r)=>{let i=rf(`b`,``),a=rf(`small`,``),o=rf(`div`,`steps`,...Array.from({length:10},()=>rf(`i`,``))),s=us(`iron`),c=rf(`span`,``),l=rf(`span`,`cash`),d=rf(`button`,`pay`,rf(`span`,`mat`,s,c),l);return d.type=`button`,d.addEventListener(`click`,()=>{let r=function(e,t){let{mat:n,amount:r,money:i}=Si(e,t);return!wi(e)||!Ci(e,t)||!_i(e,n)||e.mats[n]<r||e.money<i?[]:(e.mats[n]-=r,e.money-=i,e.spent+=i,`attr`in t?e.tiers[t.attr]++:e.crew[t.who]++,[{type:`forge`,...t}])}(t,e);r.length&&n(r),u()}),{root:rf(`li`,`row`,rf(`span`,`face`,us(r)),rf(`div`,``,i,a,o),d),update(){let n=tf(t,e);nf(i,`${n.name} ${n.level}`),nf(a,n.unknown?`Pede ${p[n.pay.mat]}, que ninguém achou ainda`:n.note),[...o.children].forEach((e,t)=>e.classList.toggle(`on`,t<n.filled)),d.hidden=!n.pay||n.unknown,n.pay&&(ds(s,Ed[n.pay.mat]),nf(c,`${pn(n.pay.have)}/${mn(n.pay.amount)}`),nf(l,`$${mn(n.pay.money)}`),d.disabled=!n.ready,d.setAttribute(`aria-label`,`${n.name}: ${n.note}. ${f(n.pay.mat,mn(n.pay.amount))} e $${mn(n.pay.money)}`))}}},a={you:L.map(e=>i({attr:e},he[e].icon)),crew:m.map(e=>i({who:e},cs[e]))},o={you:rf(`ul`,``,...a.you.map(e=>e.root)),crew:rf(`ul`,``,...a.crew.map(e=>e.root))},s={you:rf(`button`,``,us(`axe`),`Você`),crew:rf(`button`,``,us(`crew`),`Ajudantes`)};function c(e){for(let t of[`you`,`crew`])o[t].hidden=t!==e,s[t].setAttribute(`aria-pressed`,String(t===e))}s.you.addEventListener(`click`,()=>c(`you`)),s.crew.addEventListener(`click`,()=>c(`crew`));let l=rf(`button`,`close`,`×`);l.setAttribute(`aria-label`,`Fechar`),l.addEventListener(`click`,()=>{r=!0,e.hidden=!0});for(let e of[s.you,s.crew,l])e.type=`button`;e.replaceChildren(rf(`div`,`tabs`,s.you,s.crew,l),o.you,o.crew),c(`you`);function u(){for(let e of[...a.you,...a.crew])e.update()}return{render(n){let i=wi(t);i||(r=!1);let a=i&&!r&&!n;if(a&&e.hidden){let e=e=>e.some(e=>tf(t,e).ready);c(!e(L.map(e=>({attr:e})))&&e(m.map(e=>({who:e})))?`crew`:`you`)}return e.hidden===a&&(e.hidden=!a),a&&u(),a}}}(Q(`sheet`),i,Cr),si=function(e,t,n,r){let i=!1,a=(e,i)=>{let a=e?.id??``,o=lE(`canvas`,``);o.width=o.height=160;let s=lE(`b`,``),u=lE(`small`,``),d=lE(`button`,``);d.type=`button`;let f=e?[lE(`span`,`mat`,...l.map(e=>us(e))),lE(`span`,``,`${mn(e.mats)} de cada`),lE(`span`,`cash`,`$${mn(e.money)}`)]:[];d.addEventListener(`click`,()=>{let n=e&&oE(t,e).secret?function(e,t){let n=vs.find(e=>e.id===t);if(!n||Sc(e,t)||!xc(e)||Cc(e,n)||e.money<n.money)return[];for(let t of l)e.mats[t]-=n.mats;return e.money-=n.money,e.spent+=n.money,e.skins.push(t),e.skin=t,[{type:`dress`,id:t,bought:!0}]}(t,a):function(e,t){return!Sc(e,t)||e.skin===t||!xc(e)?[]:(e.skin=t,[{type:`dress`,id:t,bought:!1}])}(t,a);n.length&&r(n),c()});let p=lE(`li`,`row`,lE(`span`,`face`,o),lE(`div`,``,s,u),d),m=``,h;return{update(){let n=oE(t,e);cE(s,n.name),cE(u,n.note),h!==n.action&&(h=n.action,d.className=n.action?`use`:`pay`,d.replaceChildren(...n.action?[n.action]:f)),d.classList.toggle(`on`,n.action===`Usando`),d.disabled=!n.ready&&!n.action,d.setAttribute(`aria-label`,sE(n,e,i))},paint(r,i){let{secret:s}=oE(t,e);if(m===String(s))return!1;let c=p.getBoundingClientRect();return c.bottom<r||c.top>i?!1:(n(a,s,o),m=String(s),!0)},root:p}},o=[null,...vs].map(a),s=lE(`button`,`close`,`×`);s.type=`button`,s.setAttribute(`aria-label`,`Fechar`),s.addEventListener(`click`,()=>{i=!0,e.hidden=!0}),e.replaceChildren(lE(`div`,`top`,lE(`h2`,``,`Roupas`),s),lE(`ul`,``,...o.map(e=>e.root)));function c(){for(let e of o)e.update()}return{render(n){let r=xc(t);r||(i=!1);let a=r&&!i&&!n,s=a&&e.hidden;if(e.hidden===a&&(e.hidden=!a),!a)return!1;c(),s&&(e.scrollTop=0);let{top:l,bottom:u}=e.getBoundingClientRect();return o.some(e=>e.paint(l,u)),!0}}}(Q(`wardrobe`),i,o.portrait,Cr),ci=function(){let e={captain:0,tamer:0};return(t,n)=>[`captain`,`tamer`].flatMap(r=>{e[r]=Math.max(0,e[r]-n);let i=e[r]>0?``:function(e,t){let n=e[t];if(n.phase!==`working`||C(n,e.player)>5.5)return``;if(t===`tamer`)return C(n,bt)<.5?`Meus cães cuidam da gente,
e o trabalho rende mais!`:``;let r=e.captain.load??(C(n,fe)<.5?B(e):null);return r?`Carregando ${pu[r]} para a base!`:``}(t,r);return i?(e[r]=fu[r],[{who:r,text:i}]):[]})}(),ui=ns(lD(),!1),di=Co(i)?6:0,vi=[r.frames,c].map(Es),bi=performance.now(),xi=i.wonAt!==null&&!r.sawEnd?.5:1/0,ta=0,ra=0,ia=!1,aa=0,oa=ni(i)&&i.peakEnteredAt===null?`peak`:ti(i)&&i.valleyEnteredAt===null?`valley`:ei(i)&&i.shipEnteredAt===null?`ship`:Er(i)&&i.mineEnteredAt===null?`mine`:Tr(i)&&i.woodsEnteredAt===null?`woods`:wr(i)&&i.lakeEnteredAt===null&&i.hiredAt===null?`lake`:null;oa&&o.show(oa);let ca=xu(oa!==null),la=null,ua=null;function da(e){requestAnimationFrame(da);let a=(e-bi)/1e3,c=Math.min(.1,Math.max(0,a));bi=e;let l=yt(),u=l||o.touring()?null:a;for(let e of vi)e.tick(u,sa(i.player));if(s.tick(u)&&o.setQuality(uf[s.level]),ln.tick(c),tr.open&&(ar.tick(c),lr()),x.tick(c),!l&&c>0&&!o.touring()){let e=y.read();if((S=y.touching()?0:S+c)>300){de(`Pausa`,`Você ficou cinco minutos sem tocar, então o jogo esperou.`);return}r.lastActive=Date.now();let t=[...br,...function(e,t,n){let r=[];if(!(n>0))return r;let i=Math.min(n,.1),a=Math.max(1,Math.round(i/.016666666666666666));for(let n=0;n<a;n++)ya(e,t,i/a,r);return r}(i,o.toWorld(e),c)];br=[],o.handle(t,i);let a=es(i,ui.now(),c);a.came?di=6:o.touring()||(di=Math.max(0,di-c)),a.found&&(di=0,ra=1/0,v.deliver(),gs(a.found));for(let e of ci(i,c))o.speak(e);if(la=ca(i,t,c,d),g){let e=Cd(i,r.pin,t,r.pin===_);e!==r.pin&&(r.pin=_=e)}ra+=c,aa+=c;for(let e of t)!(`by`in e)&&e.type in v&&v[e.type](),e.type===`win`&&(xi=6),(e.type===`buy`||e.type===`level`||e.type===`hire`||e.type===`found`||e.type===`caught`||e.type===`lift`||e.type===`deliver`||e.type===`forge`||e.type===`dress`||e.type===`faint`)&&(ra=1/0);i.player.moving&&(ta+=c,ia=!0),ta>.6&&Q(`hint`).classList.add(`gone`),r.sawEnd&&(r.afterEnd+=c),ra>3&&(ia||ra===1/0)&&(ra=0,ia=!1,on(),n.played(r),n.store(r)&&aa>300&&(aa=0,gD.save())),(xi-=c)<=0&&(xi=1/0,r.sawEnd=!0,de(`O farol acendeu!`,`Quem estiver perdido na neve agora sabe para onde ir. Foi você que acendeu. A história termina aqui, mas a base é sua: há dez roupas em segredo na porta da cabana, e os níveis não têm fim.`))}let{capacity:f}=Sr(i);nD(Q(`money`),rD(i.money));let p=i.chest.phase===`carried`;ds(t,p?`chest`:`pack`),nD(Q(`load`),p?`1`:`${i.bag.length}/${f}`),Q(`load-chip`).classList.toggle(`full`,ea(i)<=0);let m=function(){let e=r.pin?xd(i,r.pin):null;e||(r.pin=``);let t=wo(i)??(e&&{icon:e.icon,title:e.title,ready:e.ready,items:e.needs.map(({icon:e,name:t,have:n,amount:r,ok:i})=>({icon:e,name:t,ok:i,text:`${e===`money`?`$`:``}${pn(n)}/${mn(r)}`}))}),n=JSON.stringify(t);return n!==yr&&(yr=n,Q(`pin`).hidden=!t,Q(`pin`).classList.toggle(`ready`,t?.ready??!1),Q(`pin`).replaceChildren(...t?[$(`span`,``,us(t.icon),t.title),...t.items.map(e=>$(`span`,``,us(e.icon),$(`span`,`sr`,e.name),e.text))]:[])),t?t.items.map(e=>e.icon):[]}(),h=ur[i.bought]?.parts;Q(`parts-chip`).hidden=!h&&!i.parts||m.includes(`part`),nD(Q(`parts`),h?`${Math.min(i.parts,h)}/${h}`:`${i.parts}`);let b=ho(i)?ur[i.bought]:null,C=b??Ei(i),w=C?.needs;for(let{good:e,chip:t,count:n}of vr){let r=C?.goods?.[e];t.hidden=!r||m.includes(e),r&&nD(n,`${Math.min(r,i.stock[e])}/${r}`)}let T=oe(i.player)?`iron`:Ce(i.player)?`gear`:rn(i.player)?`pelt`:null;for(let{mat:e,chip:t,count:n}of _r){let r=w?.[e];t.hidden=!_i(i,e)||!(r||e===T)||m.includes(e),nD(n,r?`${pn(i.mats[e])}/${pn(r)}`:pn(i.mats[e]))}Q(`flame-chip`).hidden=!oe(i.player)||i.flame===24,nD(Q(`flame`),`${Math.ceil(i.flame/24*100)}%`),Q(`flame-chip`).classList.toggle(`full`,le(i));let E=l||o.touring(),D=[oi.render(E),si.render(E)].some(Boolean),O=l||D||wi(i)||xc(i)?null:ed(i);Q(`tag`).classList.toggle(`on`,O!==null),O&&(nD(Q(`tag-title`),O.title),nD(Q(`tag-note`),O.effect),nD(Q(`tag-need`),O.need)),Q(`money-chip`).classList.toggle(`ready`,b?i.money>=b.cost-i.paid&&!na(i):Su(i).buy);let k=di>0&&la?.kind!==`run`?Co(i):null,A=k?So(k.area):la?.text;A&&(nD(Q(`goal`),A),Q(`goal`).classList.toggle(`alarm`,!k&&la?.kind===`run`));let j=A&&A.replace(un,``);j!==ua&&nD(Q(`say`),A??``),ua=j??null,Q(`goal`).classList.toggle(`on`,A!==void 0),o.render(i,o.touring()?null:la?.target??null,l?0:c),l||o.announce(i,r.seen)}mD.asks()?function(){let e=mD.suggest(),t=Q(`hello-name`);t.maxLength=24,Q(`hello-random`).replaceChildren(`Se deixar em branco, você joga como `,$(`b`,``,e),`.`),Q(`have-account`).hidden=!x.shown||gD.me().linked,Q(`hello-note`).hidden=!mD.active||!mD.me().on,xe.addEventListener(`close`,()=>{mD.meet(t.value,e),y.clear(),on(),gt()},{once:!0}),xe.showModal(),matchMedia(`(pointer: fine)`).matches&&t.focus()}():gt(),e&&!xe.open&&!be.open&&St(),e&&(b.open||[`gave-up`,`unavailable`,`failed`].includes(e))&&(me=e===`choice`||e===`foreign`,x.arrived(e)),requestAnimationFrame(da)}(async function(){let{hash:e}=location;e.startsWith(`#conta=`)&&history.replaceState(null,``,location.pathname+location.search);let t=!1,n=null,r=e.startsWith(`#conta=`);if(gD.active&&(r||gD.me().linked)){let i=setTimeout(()=>{Q(`opening`).hidden=!1},300),a=r?gD.arrive(e):gD.sync();a.then(e=>{t&&e===`replaced`&&location.reload()},()=>{});let o=await Promise.race([a,vD(r?12e3:3e3)]).catch(()=>null);(r||o===`choice`||o===`foreign`)&&(n=o===`replaced`?`ok`:o),clearTimeout(i),Q(`opening`).hidden=!0}t=!0;try{yD(n)}catch(e){console.error(e),Q(`fatal`).hidden=!1,Q(`fatal`).textContent=`O jogo não abriu. Ele precisa de um navegador com WebGL 2 ligado.`}})();