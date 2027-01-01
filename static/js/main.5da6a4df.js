(Array.isArray(this.webpackChunkksm_app)?this.webpackChunkksm_app:this.webpackChunkksm_app=[]).push([[792],{7652(e,t,n){"use strict";"function"!==typeof BigInt.prototype.toJSON&&Object.defineProperty(BigInt.prototype,"toJSON",{value:function(){return this.toString()},configurable:!0,writable:!0});var a=n(9993),i=n(8001),o=n(8274),r=n(3908),s=n(427),l=n(5584),c=n(2504),d=n(5360),u=n(8311);const h="#7d6577",p="#e6007a";let m;function f(){return m??=fetch("/poi-anatomy.json").then(e=>{if(!e.ok)throw new Error(`Anatomy data unavailable (${e.status})`);return e.json()}).catch(e=>{throw m=void 0,e})}function g(e,t){const{left:n,right:a,center:i}=t.patches;if(!n||!a)return{center:1};if("center"===e.side&&i)return{center:1};const o=e.sideKnown&&null!==e.pLeft?e.pLeft:.5;return{left:o,right:1-o}}function x(e,t){const n=[];for(const[a,i]of[[e.region,e.p],...e.alts]){const o=t[a];if(o)for(const[t,a]of Object.entries(g(e,o))){const e=o.patches[t];e&&a>0&&n.push({...e,weight:i*a})}}return n.sort((e,t)=>t.weight-e.weight).slice(0,8)}function v({side:e,sideKnown:t,sideConfirmed:n}){return"center"===e?"centre":n?`${e}, confirmed`:t?e:"side unknown"}const b=e=>`${Math.round(100*e)}%`;var y=n(9517),w=n(3406),j=n(272),k=n(1519),A=n(4317),M=n(8929),S=n(4820),P=n(4129);const C=new Uint8Array(128);for(let Ef=0;Ef<64;Ef++)C[Ef<26?Ef+65:Ef<52?Ef+71:Ef<62?Ef-4:4*Ef-205]=Ef;const $=e=>{const t=e.length,n=new Uint8Array(3*(t-Number("="===e[t-1])-Number("="===e[t-2]))/4|0);for(let a=0,i=0;a<t;){const t=C[e.charCodeAt(a++)],o=C[e.charCodeAt(a++)],r=C[e.charCodeAt(a++)],s=C[e.charCodeAt(a++)];n[i++]=t<<2|o>>4,n[i++]=o<<4|r>>2,n[i++]=r<<6|s}return n},z={descriptors:n.e(883).then(()=>n(1883)).then(e=>e.KsmAssetHub),metadataTypes:n.e(857).then(()=>n(6857)).then(e=>$("default"in e?e.default:e)),extensions:{},requiredExtensions:{},getMetadata:()=>n.e(986).then(()=>n(2605)).then(e=>$("default"in e?e.default:e)),genesis:"0x48239ef607d7928874027a43a67689209727dfb3d3dc5e5b03a39bdc2eda771a"},I={descriptors:n.e(883).then(()=>n(1883)).then(e=>e.KsmPeople),metadataTypes:n.e(857).then(()=>n(6857)).then(e=>$("default"in e?e.default:e)),extensions:{},requiredExtensions:{},getMetadata:()=>n.e(219).then(()=>n(4600)).then(e=>$("default"in e?e.default:e)),genesis:"0xc1af4cb4eb3918e5db15086c0cc5ec17fb334f728b7c65dd44bfe1e174ff8b3f"},N=P.P;var F=n(1033),T=n(1671);const L=[{name:"Parity",url:"wss://kusama-asset-hub-rpc.polkadot.io",dev:!1},{name:"Dwellir",url:"wss://asset-hub-kusama-rpc.n.dwellir.com",dev:!1},{name:"Dotters",url:"wss://asset-hub-kusama.dotters.network",dev:!1},{name:"LuckyFriday",url:"wss://rpc-asset-hub-kusama.luckyfriday.io",dev:!1},{name:"OnFinality",url:"wss://assethub-kusama.api.onfinality.io/public-ws",dev:!1},{name:"IBP (legacy)",url:"wss://sys.ibp.network/asset-hub-kusama",dev:!1}],_=[...L,{name:"Local",url:"ws://127.0.0.1:9444",dev:!0},{name:"Chopsticks",url:"ws://127.0.0.1:8000",dev:!0}];function D(e,t,n=L){if(e)return[e];const a=t?.split(",").map(e=>e.trim()).filter(Boolean);return a?.length?a:n.map(({url:e})=>e)}const E=[{name:"Parity",url:"wss://kusama-people-rpc.polkadot.io",dev:!1},{name:"Dwellir",url:"wss://api-people-kusama.n.dwellir.com",dev:!1}];const R=e=>"undefined"===typeof window?null:new URLSearchParams(window.location.search).get(e),B=()=>D(R("peopleRpc"),void 0,E),H=e=>"assetHub"===e?D(R("rpc"),void 0):B();function W(e,t){return"assetHub"===e?t.getTypedApi(z):t.getTypedApi(I)}var q=n(7933);let O=function(e){return e[e.initializing=0]="initializing",e[e.connecting=1]="connecting",e[e.connected=2]="connected",e[e.disconnected=3]="disconnected",e[e.error=4]="error",e[e.ready=5]="ready",e}({});const V=a.createContext({}),G={api:null,client:null,state:O.initializing,error:null,activeProviderEndpoint:null};function U({chain:e,children:t}){const n=(0,a.useContext)(V),[i,o]=(0,a.useState)(G);(0,a.useEffect)(()=>{let t=!1,n=null,a=0;const i=e=>{n&&n.getFinalizedBlock().then(()=>{t||e!==a||o(e=>({...e,state:O.ready,error:null}))}).catch(n=>{t||e!==a||o(e=>({...e,state:O.error,error:n instanceof Error?n:new Error(String(n))}))})};o({...G,state:O.connecting});const r=function(e,t){const n=H(e),a=(0,T.y8)(n,{onStatusChanged:t});return{client:(0,F.U)(a),endpoint:n[0]??null}}(e,e=>{if(t)return;const n=++a,r=(e=>"uri"in e?e.uri:null)(e);o(t=>({...t,state:"CONNECTED"===e.type?O.connected:"CONNECTING"===e.type?O.connecting:"CLOSE"===e.type?O.disconnected:O.error,error:"ERROR"===e.type?new Error(String(e.event)):null,activeProviderEndpoint:r??t.activeProviderEndpoint})),"CONNECTED"===e.type&&i(n)});n=r.client;const s=W("assetHub"===e?"assetHub":"people",n);return o({api:s,client:n,state:O.connecting,error:null,activeProviderEndpoint:r.endpoint}),i(a),()=>{t=!0,n?.destroy()}},[e]);const r=(0,a.useMemo)(()=>({...n,[e]:i}),[n,e,i]);return(0,q.jsx)(V.Provider,{value:r,children:t})}function Y(e){return(0,a.useContext)(V)[e]??G}const X=()=>Y("assetHub"),K=()=>Y("people"),Q=e=>e instanceof Error?e:new Error(String(e));function Z(e,t){const n=(0,a.useRef)(e);n.current=e;const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)({data:void 0,error:null,isLoading:!0}),l=(0,a.useCallback)(()=>o(e=>e+1),[]);return(0,a.useEffect)(()=>{let e,t=!1;try{e=n.current()}catch(a){return s({data:void 0,error:Q(a),isLoading:!1}),()=>{t=!0}}return e?(s(e=>({...e,error:null,isLoading:!0})),e.then(e=>{t||s({data:e,error:null,isLoading:!1})}).catch(e=>{t||s({data:void 0,error:Q(e),isLoading:!1})}),()=>{t=!0}):(s({data:void 0,error:null,isLoading:!1}),()=>{t=!0})},[i,...t]),{...r,refetch:l}}function J(e,t){const n=(0,a.useRef)(e);n.current=e;const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)({data:void 0,error:null,isLoading:!0}),l=(0,a.useCallback)(()=>o(e=>e+1),[]);return(0,a.useEffect)(()=>{let e;try{e=n.current()}catch(a){return void s({data:void 0,error:Q(a),isLoading:!1})}if(!e)return void s({data:void 0,error:null,isLoading:!1});s(e=>({...e,error:null,isLoading:!0}));const t=e.subscribe({next:e=>s({data:e,error:null,isLoading:!1}),error:e=>s({data:void 0,error:Q(e),isLoading:!1})});return()=>t.unsubscribe()},[i,...t]),{...r,refetch:l}}const ee=()=>{throw new Error("SocietyProvider is missing")},te=()=>({data:void 0,error:null,isLoading:!0,refetch:ee}),ne=a.createContext({bids:te(),candidates:te(),memberEntries:te(),memberSnapshots:te(),suspendedMembers:te(),info:te(),totals:te()}),ae=(...e)=>e.find(({error:e})=>e)?.error??null,ie=(e,t)=>e.value===t.value;function oe({children:e}){const{api:t}=X(),n=J(()=>t?.query.Society.Bids.watchValue({at:"best"}).pipe((0,k.F)(ie),(0,A.T)(({value:e})=>e)),[t]),i=J(()=>t?.query.Society.Candidates.watchEntries({at:"best"}).pipe((0,M.p)(({deltas:e},t)=>0===t||null!==e),(0,A.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,candidate:t})))),[t]),o=J(()=>t?.query.Society.Members.watchEntries({at:"best"}).pipe((0,M.p)(({deltas:e},t)=>0===t||null!==e),(0,A.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,member:t})))),[t]),r=J(()=>t?.query.Society.SuspendedMembers.watchEntries({at:"best"}).pipe((0,M.p)(({deltas:e},t)=>0===t||null!==e),(0,A.T)(({entries:e})=>e.map(({args:[e]})=>e))),[t]),s=J(()=>t?.query.Society.ChallengeRoundCount.watchValue({at:"best"}).pipe((0,k.F)(ie),(0,A.T)(({value:e})=>e)),[t]),l=J(()=>t&&void 0!==s.data?t.query.Society.DefenderVotes.watchEntries(s.data,{at:"best"}).pipe((0,M.p)(({deltas:e},t)=>0===t||null!==e),(0,A.T)(({entries:e})=>e.map(({args:[,e],value:t})=>({accountId:e,vote:t})))):void 0,[t,s.data]),c=J(()=>t?(0,S.z)({founder:t.query.Society.Founder.watchValue({at:"best"}).pipe((0,k.F)(ie)),head:t.query.Society.Head.watchValue({at:"best"}).pipe((0,k.F)(ie)),skeptic:t.query.Society.Skeptic.watchValue({at:"best"}).pipe((0,k.F)(ie)),pot:t.query.Society.Pot.watchValue({at:"best"}).pipe((0,k.F)(ie)),parameters:t.query.Society.Parameters.watchValue({at:"best"}).pipe((0,k.F)(ie)),defending:t.query.Society.Defending.watchValue({at:"best"}).pipe((0,k.F)(ie))}).pipe((0,A.T)(({founder:e,head:t,skeptic:n,pot:a,parameters:i,defending:o})=>({founder:e.value,head:t.value,skeptic:n.value,pot:a.value,parameters:i.value,defender:o.value?.[0],defenderSkeptic:o.value?.[1]}))):void 0,[t]),d=(0,a.useMemo)(()=>{const e=o.isLoading||l.isLoading||r.isLoading||s.isLoading,t=!e&&o.data&&l.data&&r.data?function(e,t,n){const a=new Map(t.map(({accountId:e,vote:t})=>[e,t])),i=new Set(n);return e.map(({accountId:e,member:t})=>({accountId:e,rank:t.rank,strikes:t.strikes,vouching:t.vouching,payouts:[],paid:0n,vote:a.get(e),isDefenderVoter:a.has(e),isSuspended:i.has(e)}))}(o.data,l.data,r.data):void 0;return{data:t,error:ae(o,l,r,s),isLoading:e,refetch:()=>{o.refetch(),l.refetch(),r.refetch(),s.refetch()}}},[o,l,r,s]),u=(0,a.useMemo)(()=>{const e=n.isLoading||i.isLoading||o.isLoading||r.isLoading||c.isLoading;return{data:!e&&n.data&&i.data&&o.data&&r.data&&c.data?{bidders:n.data.length,candidates:i.data.length,members:o.data.length,maxMembers:c.data.parameters?.max_members??0,suspendedMembers:r.data.length}:void 0,error:ae(n,i,o,r,c),isLoading:e,refetch:()=>{n.refetch(),i.refetch(),o.refetch(),r.refetch(),c.refetch()}}},[n,i,o,r,c]),h=(0,a.useMemo)(()=>({bids:n,candidates:i,memberEntries:o,memberSnapshots:d,suspendedMembers:r,info:c,totals:u}),[n,i,o,d,r,c,u]);return(0,q.jsx)(ne.Provider,{value:h,children:e})}function re(){return(0,a.useContext)(ne)}function se(e,t=15,n="..."){if(e.length<=t)return e;const a=t-n.length,i=Math.ceil(a/2),o=Math.floor(a/2);return e.substring(0,i)+n+e.substring(e.length-o)}var le=n(9479);let ce=null,de=null;const ue=new WeakMap;function he(e,t){let n=ue.get(e);if(!n){const t=new Set,a=Promise.resolve().then(()=>(ue.delete(e),pe(e,[...t])));n={accountIds:t,result:a},ue.set(e,n)}return n.accountIds.add(t),n.result.then(e=>e[t])}const pe=(e,t)=>function(e){return ce===e&&de||(ce=e,de=(0,le.n)(e)),de}(e).getIdentities(t);const me=({accountId:e,hideNotSet:t,truncateLength:n=20})=>{const a=function(e){const{api:t,state:n}=K();return Z(()=>t&&n===O.ready&&e?he(t,e):void 0,[t,n,e]).data??null}(e),i=a?.info.display,o=Boolean(a?.judgements.length)?(0,q.jsx)(fe,{className:"me-2"}):(0,q.jsx)(ge,{className:"me-2"});return!i&&t?(0,q.jsx)(q.Fragment,{}):i?(0,q.jsxs)("div",{className:"d-flex align-items-center justify-content-center justify-content-lg-start",children:[o,i]}):(0,q.jsx)(q.Fragment,{children:se(e?.toString(),n)})},fe=(0,l.I4)(j.cxC)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.secondary};
  }
`,ge=(0,l.I4)(j._un)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.lightGrey};
  }
`,xe=e=>"string"===typeof e&&/^(Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{55})$/.test(e);async function ve(e,t,n){const a=new AbortController,i=setTimeout(()=>a.abort(),1e4);try{const i=await fetch(e,{...t,signal:a.signal});return i.ok?await n(i):void 0}catch{return}finally{clearTimeout(i)}}const be=e=>ve(`/${e}`,{cache:"no-cache"},e=>e.json()),ye=async e=>!0===await ve(e,{method:"HEAD"},()=>!0);async function we(){const e=await be("poi.json");return xe(e?.folderHash)?e.folderHash:""}async function je(e){if(!xe(e))return"";const t="https://gateway.pinata.cloud";return await ye(`${t}/ipfs/${e}/`)?t:""}async function ke(){const{gateway:e,images:t}=await be("poi-bulletin.json")??{},n=Object.values(t??{})[0];if("string"===typeof e&&"string"===typeof n)return await ye(`${e}/ipfs/${n}`)?{gateway:e,images:t}:void 0}const Ae=({gateway:e,folderHash:t,bulletin:n,member:a})=>{const i=[];return n?.images[a]&&i.push(`${n.gateway}/ipfs/${n.images[a]}`),e&&t&&i.push(`${e}/ipfs/${t}/${a}.jpg`),i};let Me;async function Se(e){return e?"https://gateway.pinata.cloud":""}function Pe(){return Z(()=>Me??=async function(){const[e,t]=await Promise.all([we().then(async e=>({folderHash:e,gateway:await Se(e)})),ke()]);return e.gateway||t?{...e,bulletin:t}:null}().then(e=>(e||(Me=void 0),e),e=>{throw Me=void 0,e}),[])}var Ce=n(5994),$e=n(7858),ze=n(6461);const Ie=({value:e,size:t,theme:n,className:i=""})=>{const o=(0,a.useId)(),r=(0,a.useRef)(null),[s,l]=(0,a.useState)(0);return(0,a.useEffect)(()=>{if(!s)return;const e=setTimeout(()=>l(0),1500);return()=>clearTimeout(e)},[s]),(0,q.jsxs)("span",{ref:r,style:{display:"contents"},children:[(0,q.jsx)(Ce.A,{value:e,size:t,theme:n,className:i,onCopy:()=>l(Date.now())}),(0,q.jsx)($e.A,{target:()=>r.current?.firstElementChild,show:s>0,placement:"top",children:(0,q.jsx)(ze.A,{id:o,children:"Copied"})})]})};function Ne({accountId:e,thumbnail:t=!1}){const n=Pe();if(n.isLoading)return(0,q.jsx)(Te,{thumbnail:t});if(!n.data)return(0,q.jsx)(Fe,{accountId:e,thumbnail:t});const a=Ae({...n.data,member:e});return(0,q.jsx)(Le,{urls:a,accountId:e,thumbnail:t},a.join())}function Fe({accountId:e,thumbnail:t}){return t?(0,q.jsx)("span",{title:"Proof-of-Ink unavailable",children:(0,q.jsx)(Ie,{value:e,size:40,theme:"polkadot"})}):(0,q.jsx)("p",{children:"Proof-of-Ink unavailable for this account."})}function Te({thumbnail:e}){return(0,q.jsx)(u.A,{animation:"border",size:e?"sm":void 0,role:"status",variant:"secondary",children:(0,q.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink"})})}function Le({urls:e,accountId:t,thumbnail:n=!1}){const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(!1),l=e[i];if(!l)return(0,q.jsx)(Fe,{accountId:t,thumbnail:n});const c=(0,q.jsx)(_e,{src:l,alt:`Proof-of-Ink for ${t}`,$thumbnail:n,loading:n?"lazy":"eager",hidden:!r&&!n,onLoad:()=>s(!0),onError:()=>o(i+1)});return(0,q.jsxs)(q.Fragment,{children:[!r&&!n&&(0,q.jsx)(Te,{thumbnail:!1}),n?c:(0,q.jsx)("a",{href:l,target:"_blank",rel:"noopener noreferrer","aria-label":"Open Proof-of-Ink image",children:c})]})}const _e=l.Ay.img`
  width: ${({$thumbnail:e})=>e?"40px":"100%"};
  height: ${({$thumbnail:e})=>e?"40px":"auto"};
  max-width: 100%;
  max-height: 50vh;
  object-fit: ${({$thumbnail:e})=>e?"cover":"contain"};
  border-radius: 4px;
`;function De({placement:e,regions:t,onClose:n,onViewProfile:i}){const o=(0,a.useId)(),{memberEntries:r,suspendedMembers:s}=re(),{address:l,p:c,lo:d,hi:u,alts:h}=e,p=r.data?.find(({accountId:e})=>e===l)?.member,m=p?"Member":s.data?.includes(l)?"Suspended":r.data&&s.data?"Former member":null,f=`${Math.round(100*d)}\u2013${b(u)}`;return(0,q.jsxs)(Ee,{"data-testid":"anatomy-card",role:"region","aria-labelledby":o,children:[(0,q.jsx)(Re,{children:(0,q.jsx)(Ne,{accountId:l})}),(0,q.jsxs)(Be,{children:[(0,q.jsx)(He,{"aria-label":"Close",variant:"white",onClick:n}),(0,q.jsx)(We,{id:o,tabIndex:-1,children:(0,q.jsx)(me,{accountId:l})}),(0,q.jsxs)("div",{className:"d-flex flex-wrap gap-2",children:[m&&(0,q.jsx)(y.A,{pill:!0,bg:p?"primary":"secondary",children:m}),p&&(0,q.jsxs)(y.A,{pill:!0,bg:"danger",children:["Strikes: ",p.strikes]})]}),(0,q.jsxs)(qe,{children:[t[e.region].label," ",(0,q.jsxs)("span",{children:["\xb7 ",v(e)]})]}),(0,q.jsxs)(Oe,{children:[(0,q.jsx)("strong",{children:b(c)})," confident ",(0,q.jsxs)("span",{children:["\xb7 95% CI ",f]})]}),(0,q.jsxs)(Ve,{role:"img","aria-label":`Placement confidence ${b(c)}, 95% confidence interval ${f}`,children:[(0,q.jsx)(Ge,{style:{left:b(d),width:`${Math.max(100*(u-d),1)}%`}}),(0,q.jsx)(Ue,{style:{left:b(c)}})]}),h.length>0&&(0,q.jsxs)(Ye,{children:["Or: ",h.map(([e,n])=>`${t[e].label} ${b(n)}`).join(", ")]}),(0,q.jsxs)(Xe,{type:"button",onClick:i,children:["View Profile ",(0,q.jsx)(j.Z0P,{"aria-hidden":"true"})]})]})]})}const Ee=l.Ay.section`
  display: grid;
  grid-template-columns: minmax(100px, 2fr) minmax(0, 3fr);
  max-height: calc(100vh - 220px);
  overflow: hidden;
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 12px;
  background: ${e=>e.theme.colors.darkGrey};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);

  /* One height on phones: the statue above keeps its size from one tattoo to the next. */
  @media (max-width: 768px) {
    grid-template-columns: minmax(96px, 1fr) minmax(0, 2fr);
    height: 228px;
  }
`,Re=l.Ay.div`
  display: flex;
  min-height: 0;
  padding: 8px;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  text-align: center;
  background: ${e=>e.theme.colors.black};

  p {
    margin: 0;
  }

  img {
    max-height: 100%;
    object-fit: contain;
  }
`,Be=l.Ay.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 14px 12px 8px;
  }
`,He=(0,l.Ay)(w.A)`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 8px;
  font-size: 10px;
`,We=l.Ay.h2`
  font-size: 1rem;
  padding-right: 24px;
  margin-bottom: 10px;
  overflow-wrap: anywhere;
  font-weight: 600;

  > div {
    justify-content: flex-start !important;
  }

  @media (max-width: 768px) {
    margin-bottom: 8px;
    font-size: 14px;
  }
`,qe=l.Ay.p`
  margin: 14px 0 2px;
  font-size: 1rem;
  font-weight: 600;

  span {
    font-weight: 400;
    color: ${e=>e.theme.colors.grey};
  }

  @media (max-width: 768px) {
    margin-top: 10px;
    font-size: 14px;
  }
`,Oe=l.Ay.p`
  margin: 0 0 6px;
  font-size: 14px;

  strong {
    color: ${e=>e.theme.colors.primary};
  }

  span {
    color: ${e=>e.theme.colors.grey};
  }

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Ve=l.Ay.div`
  position: relative;
  height: 8px;
  margin-bottom: 8px;
  border-radius: 4px;
  background: ${e=>e.theme.colors.black};
`,Ge=l.Ay.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 4px;
  background: ${e=>e.theme.colors.primary};
  opacity: 0.55;
`,Ue=l.Ay.span`
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 2px;
  margin-left: -1px;
  background: ${e=>e.theme.colors.white};
`,Ye=l.Ay.p`
  margin: 0 0 6px;
  font-size: 12px;
  color: ${e=>e.theme.colors.grey};
`,Xe=l.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  border: 0;
  background: none;
  font-size: 14px;
  color: ${e=>e.theme.colors.white};

  &:hover, &:focus-visible {
    color: ${e=>e.theme.colors.secondary};
  }
`;var Ke=n(3030),Qe=n(2996),Ze=n(1203),Je=n(2248),et=n(3768),tt=n(9845);const nt="/static/draco/",at=new tt.Pq0(-.03,.98,0),it="#01ffff",ot={color:"#e6e1d8",roughness:.56,metalness:0};function rt(){const e=()=>Array.from({length:8},()=>new tt.Pq0),t={uHeatA:{value:e()},uHeatB:{value:e()},uHeatO:{value:e()},uHeatP:{value:Array.from({length:8},()=>new tt.IUQ)},uHeatCount:{value:0},uHeatFade:{value:0},uHeatColor:{value:new tt.Q1f(p)}},n=new tt._4j(ot);return n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vHeatPos;\nvarying vec3 vHeatNormal;").replace("#include <begin_vertex>","#include <begin_vertex>\nvHeatPos = position;\nvHeatNormal = normal;"),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>\n\n  uniform vec3 uHeatA[8];\n  uniform vec3 uHeatB[8];\n  uniform vec3 uHeatO[8];\n  uniform vec4 uHeatP[8];\n  uniform int uHeatCount;\n  uniform float uHeatFade;\n  uniform vec3 uHeatColor;\n  varying vec3 vHeatPos;\n  varying vec3 vHeatNormal;\n").replace("#include <color_fragment>","#include <color_fragment>\n\n  float heat = 0.0;\n  vec3 heatNormal = normalize(vHeatNormal);\n  for (int i = 0; i < 8; i++) {\n    if (i >= uHeatCount) break;\n    vec3 ab = uHeatB[i] - uHeatA[i];\n    float len = dot(ab, ab);\n    float t = len < 1e-8 ? 0.0 : clamp(dot(vHeatPos - uHeatA[i], ab) / len, 0.0, 1.0);\n    vec3 off = vHeatPos - (uHeatA[i] + t * ab);\n    float inside = 1.0 - smoothstep(uHeatP[i].x * 0.6, uHeatP[i].x, length(off));\n    float facing = smoothstep(uHeatP[i].y - 0.1, uHeatP[i].y + 0.1, dot(heatNormal, uHeatO[i]));\n    float beyond = smoothstep(uHeatP[i].z - 0.01, uHeatP[i].z + 0.01, dot(off, uHeatO[i]));\n    heat = max(heat, inside * facing * beyond * uHeatP[i].w);\n  }\n  heat *= uHeatFade;\n  diffuseColor.rgb = mix(diffuseColor.rgb, uHeatColor, heat * 0.85);\n").replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeatColor * heat * 0.3;")},{material:n,uniforms:t}}function st(e,t){e.traverse(e=>{e instanceof tt.eaF&&(e.geometry.getAttribute("normal")||e.geometry.computeVertexNormals(),e.material=t,e.raycast=()=>{})})}function lt({heat:e}){const{scene:t}=(0,Ke.p)("/static/david.glb",nt),{material:n,uniforms:i}=(0,a.useMemo)(rt,[]),o=(0,a.useRef)(!1);return(0,a.useEffect)(()=>st(t,n),[t,n]),(0,a.useEffect)(()=>()=>n.dispose(),[n]),(0,a.useEffect)(()=>{o.current=e.length>0,e.length&&(e.forEach(({a:t,b:n,o:a,r:o,cos:r,m:s,weight:l},c)=>{i.uHeatA.value[c].fromArray(t),i.uHeatB.value[c].fromArray(n),i.uHeatO.value[c].fromArray(a),i.uHeatP.value[c].set(o,r,s,Math.pow(l/e[0].weight,.7))}),i.uHeatCount.value=e.length)},[e,i]),(0,Je.F)((e,t)=>{const n=i.uHeatFade;n.value=tt.cj9.damp(n.value,o.current?1:0,8,t)}),(0,q.jsx)("primitive",{object:t})}function ct(){const{scene:e}=(0,Ke.p)("/static/fig-leaf.glb",nt),t=(0,a.useMemo)(()=>new tt._4j(ot),[]);return(0,a.useEffect)(()=>st(e,t),[e,t]),(0,a.useEffect)(()=>()=>t.dispose(),[t]),(0,q.jsx)("primitive",{object:e})}const dt=new tt.Pq0(0,0,1);function ut({placements:e,hoveredId:t,selectedId:n}){return(0,q.jsxs)(Qe.X8,{limit:Math.max(1,e.length),range:e.length,children:[(0,q.jsx)("circleGeometry",{args:[1,24]}),(0,q.jsx)("meshBasicMaterial",{toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),e.map(e=>(0,q.jsx)(ht,{placement:e,highlighted:e.address===t||e.address===n},e.address))]})}function ht({placement:{pos:e,normal:t,p:n},highlighted:i}){const o=tt.cj9.clamp((n-.15)/.7,0,1),[r,s]=(0,a.useMemo)(()=>{const n=new tt.Pq0(...t);return[new tt.Pq0(...e).addScaledVector(n,.0015),(new tt.PTz).setFromUnitVectors(dt,n)]},[e,t]),l=(0,a.useMemo)(()=>new tt.Q1f(h).lerp(new tt.Q1f(p),o),[o]);return(0,q.jsx)(Qe.cw,{position:r,quaternion:s,color:i?it:l,scale:(.009+.004*o)*(i?1.6:1)})}const pt=new tt.Pq0,mt=new tt.Pq0;function ft({placements:e,onHover:t,onSelect:n}){const i=(0,Je.D)(e=>e.camera),o=(0,Je.D)(e=>e.gl.domElement),r=(0,a.useMemo)(()=>e.map(({address:e,pos:t,normal:n})=>({address:e,position:new tt.Pq0(...t),normal:new tt.Pq0(...n)})),[e]);return(0,a.useEffect)(()=>{const e=new Map;let a=!1,s=null;const l=e=>{const t=o.getBoundingClientRect(),n="mouse"===e.pointerType?10:28;let a=null,s=1/0;for(const{address:o,position:l,normal:c}of r){const r=pt.copy(i.position).sub(l).length();if(pt.dot(c)<=0)continue;mt.copy(l).project(i);const d=Math.hypot(t.left+(mt.x+1)/2*t.width-e.clientX,t.top+(1-mt.y)/2*t.height-e.clientY),u=d+60*r;d<=n&&u<s&&(a=o,s=u)}return a},c=e=>{e!==s&&(s=e,o.style.cursor=e?"pointer":"",t(e))},d=t=>{a=e.size>0,e.set(t.pointerId,{x:t.clientX,y:t.clientY})},u=t=>{const n=e.get(t.pointerId);n?Math.hypot(t.clientX-n.x,t.clientY-n.y)>6&&(a=!0):"mouse"===t.pointerType&&c(l(t))},h=t=>{e.delete(t.pointerId)&&!a&&0===t.button&&n(l(t))},p=t=>{e.delete(t.pointerId)},m=e=>{"mouse"===e.pointerType&&c(null)};return o.addEventListener("pointerdown",d),o.addEventListener("pointermove",u),o.addEventListener("pointerup",h),o.addEventListener("pointercancel",p),o.addEventListener("pointerleave",m),()=>{o.removeEventListener("pointerdown",d),o.removeEventListener("pointermove",u),o.removeEventListener("pointerup",h),o.removeEventListener("pointercancel",p),o.removeEventListener("pointerleave",m),o.style.cursor=""}},[i,o,r,t,n]),null}const gt=new tt.Pq0,xt=new tt.YHV;function vt({focus:e,autoRotate:t,onInteract:n}){const i=(0,a.useRef)(null),o=(0,a.useRef)(null);return(0,a.useEffect)(()=>{o.current=e?Math.atan2(e.normal[0],e.normal[2]):null},[e]),(0,Je.F)(({camera:e},t)=>{if(null===o.current||!i.current)return;xt.setFromVector3(gt.copy(e.position).sub(at));const n=Math.atan2(Math.sin(o.current-xt.theta),Math.cos(o.current-xt.theta));Math.abs(n)<.01?o.current=null:(xt.theta+=n*Math.min(1,5*t),e.position.setFromSpherical(xt).add(at),i.current.update())}),(0,q.jsx)(Ze.N,{ref:i,makeDefault:!0,target:at,enablePan:!1,enableDamping:!0,minDistance:.9,maxDistance:6,minPolarAngle:.18*Math.PI,maxPolarAngle:.62*Math.PI,autoRotate:t,autoRotateSpeed:.7,onStart:()=>{o.current=null,n()}})}function bt({heat:e,focus:t,autoRotate:n,onInteract:i,ariaLabel:o,placements:r,hoveredId:s,selectedId:l,onHover:c,onSelect:d}){return(0,q.jsxs)(et.Hl,{dpr:[1,2],camera:{position:[.85,1.06,4.1],fov:30,near:.1,far:50},role:"img","aria-label":o,children:[(0,q.jsx)("hemisphereLight",{args:["#ffffff","#4a4347",1.1]}),(0,q.jsx)("directionalLight",{position:[2.5,4,5],intensity:2.2}),(0,q.jsx)("directionalLight",{position:[-4,2,-3],intensity:.35,color:p}),(0,q.jsx)("directionalLight",{position:[4,1,-4],intensity:.3,color:it}),(0,q.jsxs)(a.Suspense,{fallback:null,children:[(0,q.jsx)(lt,{heat:e}),(0,q.jsx)(ct,{}),(0,q.jsx)(ut,{placements:r,hoveredId:s,selectedId:l})]}),(0,q.jsx)(ft,{placements:r,onHover:c,onSelect:d}),(0,q.jsx)(vt,{focus:t,autoRotate:n,onInteract:i})]})}var yt=n(9505),wt=n(4975),jt=n(1924),kt=n(3217);function At(e,t=2){const n=(0,jt.Q)(e);if(!n.isValid)throw new Error("Invalid SS58 address");return(0,jt.I)(t)(n.publicKey)}function Mt(e){const t=(0,jt.Q)(e);if(!t.isValid)throw new Error("Invalid SS58 address");return t.publicKey}function St(e,t){if(!e||!t)return!1;try{return n=Mt(e),a=Mt(t),n.length===a.length&&n.every((e,t)=>e===a[t])}catch{return!1}var n,a}const Pt=(new TextEncoder).encode("SS58PRE");function Ct(e,t=2){if(!Number.isSafeInteger(e)||e<0)return"";const n=e<=239?1:e<65536?2:e<2**32?4:8,a=new Uint8Array(1+n);a[0]=t;let i=BigInt(e);for(let r=0;r<n;r+=1)a[1+r]=Number(0xffn&i),i>>=8n;const o=(0,wt.Sx)(Uint8Array.of(...Pt,...a),{dkLen:64}).subarray(0,1);return kt.tw.encode(Uint8Array.of(...a,...o))}const $t=new WeakMap,zt=new Set;function It(e){$t.delete(e),zt.forEach(e=>e())}function Nt(e){const t=$t.get(e);if(t)return t;const n=e.query.Indices.Accounts.getEntries().then(e=>{const t=new Map;return e.forEach(({keyArgs:[e],value:n})=>{const[a,i,o]=n;t.set(e,{owner:a,deposit:i,frozen:o})}),t});return $t.set(e,n),n}async function Ft(e,t){const n=await function(e){return Nt(e).then(e=>{const t=new Map;return e.forEach((e,n)=>t.set(e.owner,n)),t})}(e),a=[...n.entries()].find(([e])=>St(e,t));return a?Ct(a[1]):void 0}var Tt=n(914),Lt=n(2456);const _t=n.p+"static/media/copy-icon.36929213.svg";function Dt({content:e}){const t=(0,a.useRef)(null),[n,i]=(0,a.useState)(!1);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("img",{src:_t,ref:t,className:"mx-auto",style:{cursor:"pointer",width:"36pt",height:"36pt"},onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1e3)}}),(0,q.jsx)($e.A,{target:t.current,show:n,placement:"right",children:e=>(0,q.jsx)(ze.A,{...e,children:"Copied to clipboard!"})})]})}function Et({accountId:e}){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Lt.A,{className:"d-flex justify-content-center",children:(0,q.jsx)(Ie,{value:e,size:100,theme:"polkadot"})})}),(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Rt,{className:"mx-auto",children:e})}),(0,q.jsx)(Tt.A,{className:"mt-3",children:(0,q.jsx)(Dt,{content:e})})]})}const Rt=(0,l.Ay)(Tt.A)`
  margin-top: 30px;
  word-break: break-all;
  display: inline-block;
  width: 27ch;
  font-family: monospace;
`;function Bt({error:e,onRetry:t}){return(0,q.jsxs)(c.A,{variant:"danger",className:"text-center",children:[(0,q.jsx)("div",{children:"Unable to load blockchain data."}),(0,q.jsx)("small",{children:e.message}),t&&(0,q.jsx)("div",{children:(0,q.jsx)(d.A,{className:"mt-2",size:"sm",variant:"outline-light",onClick:t,children:"Retry"})})]})}function Ht({center:e=!0,small:t=!1}){const n=e?"mx-auto d-block":"";return t?(0,q.jsx)(u.A,{animation:"border",variant:"primary",className:n,size:"sm","data-test":"loading-spinner"}):(0,q.jsx)(u.A,{animation:"border",variant:"primary",className:n,"data-test":"loading-spinner"})}var Wt=n(3553);function qt({show:e,placement:t,onClose:n,header:a=(0,q.jsx)("div",{}),children:i}){return(0,q.jsxs)(Ot,{show:e,onHide:n,placement:t,backdrop:!0,children:[(0,q.jsx)(Wt.A.Header,{closeButton:!0,closeVariant:"white",children:a}),(0,q.jsx)(Wt.A.Body,{children:i})]})}const Ot=(0,l.Ay)(Wt.A)`
  --bs-offcanvas-width: min(440px, 100vw);
  height: 100dvh;
  overflow-wrap: anywhere;
  background: #33393f;
  box-shadow: rgba(0, 0, 0, 0.3) -6px 0px 20px 0px;
  @media (max-width: 575.98px) {
    --bs-offcanvas-width: 100vw;
  }

  .offcanvas-header {
    align-items: flex-start;
    gap: 12px;
  }

  .offcanvas-header .btn-close {
    margin: 0 0 0 auto;
    padding: 10px;
    flex-shrink: 0;
    min-width: 24px;
    min-height: 24px;
  }
  .offcanvas-body {
    min-width: 0;
    padding-bottom: max(16px, env(safe-area-inset-bottom));
  }

  img {
    max-width: 100%;
    height: auto;
    object-fit: contain;
  }
`;function Vt({accountId:e,show:t,onClose:n,placement:a="end",title:i="Account details",children:o}){return(0,q.jsx)(qt,{show:t,placement:a,onClose:n,header:(0,q.jsx)("h3",{children:i}),children:(0,q.jsxs)(q.Fragment,{children:[t&&(0,q.jsx)(Gt,{accountId:e},e),o]})})}function Gt({accountId:e}){const t=K(),n=X(),{memberEntries:a}=re(),i=a.data?.find(t=>St(t.accountId,e))?.member,o=Z(()=>t.api&&t.state===O.ready?he(t.api,e):void 0,[t.api,t.state,e]),r=Z(()=>n.api?Ft(n.api,e):void 0,[n.api,e]),s=o.data?.info,l=t.state===O.error||t.state===O.disconnected,c=[["Name",s?.display],["Legal name",s?.legal],["Email",s?.email],["Web",s?.web],["Matrix",s?.matrix],["Twitter",s?.twitter]].filter(([,e])=>e);return(0,q.jsxs)(yt.A,{children:[(0,q.jsx)(Et,{accountId:e}),i&&(0,q.jsxs)("div",{className:"mt-3 d-flex justify-content-center gap-2",children:[(0,q.jsx)(y.A,{pill:!0,children:"CYBORG"}),(0,q.jsxs)(y.A,{pill:!0,children:["Rank: ",i.rank]}),(0,q.jsxs)(y.A,{pill:!0,children:["Strikes: ",i.strikes]})]}),(0,q.jsx)("div",{className:"mt-3 text-center",children:(0,q.jsx)("a",{href:`https://kusama.subscan.io/account/${e}`,target:"_blank",rel:"noopener noreferrer",children:"View on Subscan"})}),r.error?(0,q.jsxs)("section",{className:"mt-4","aria-label":"Account index",children:[(0,q.jsx)("h4",{children:"Index"}),(0,q.jsx)(Bt,{error:r.error,onRetry:()=>{n.api&&It(n.api),r.refetch()}})]}):void 0!==r.data&&(0,q.jsxs)("p",{className:"mt-4",children:["Index: ",r.data]}),(0,q.jsxs)("section",{className:"mt-4","aria-label":"On-chain identity",children:[(0,q.jsx)("h4",{children:"Identity"}),o.error?(0,q.jsx)(Bt,{error:o.error,onRetry:o.refetch}):l?(0,q.jsx)("p",{children:"Identity unavailable while People chain is disconnected."}):o.isLoading||t.state!==O.ready?(0,q.jsx)(Ht,{}):c.length?(0,q.jsx)(Ut,{children:c.map(([e,t])=>(0,q.jsxs)("div",{children:[(0,q.jsx)("dt",{children:e}),(0,q.jsx)("dd",{children:t})]},e))}):(0,q.jsx)("p",{children:"No on-chain identity set."})]}),(0,q.jsxs)("section",{className:"mt-4","aria-label":"Proof-of-Ink",children:[(0,q.jsx)("h4",{children:"Proof-of-Ink"}),(0,q.jsx)(Ne,{accountId:e})]})]})}const Ut=l.Ay.dl`
  div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
    gap: 12px;
    margin-bottom: 8px;
  }
  dt,
  dd {
    overflow-wrap: anywhere;
    margin: 0;
  }
`;class Yt extends a.Component{constructor(...e){super(...e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?(0,q.jsx)(en,{children:(0,q.jsx)(c.A,{variant:"warning",children:"The 3D view is unavailable on this device."})}):this.props.children}}function Xt(){const e=Z(f,[]),t=(0,a.useRef)(null),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(0),r=(0,a.useId)(),[s,l]=(0,a.useState)("right"),[h,p]=(0,a.useState)(null),[m,g]=(0,a.useState)(null),[v,b]=(0,a.useState)(null),[y,w]=(0,a.useState)(null),[j,k]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1);(0,a.useEffect)(()=>{window.scrollTo(0,0)},[]);const A=(0,a.useMemo)(()=>{if(!e.data)return[];const t=Object.keys(e.data.regions);return[...e.data.placements].sort((e,n)=>t.indexOf(e.region)-t.indexOf(n.region)||n.p-e.p)},[e.data]),M=m??h,S=A.find(({address:e})=>e===M),P=A.find(({address:e})=>e===v)??null,C=(0,a.useMemo)(()=>S&&e.data?x(S,e.data.regions):[],[S,e.data]),$=(0,a.useCallback)(()=>{null!==i.current&&(clearTimeout(i.current),i.current=null)},[]);(0,a.useEffect)(()=>$,[$]);const z=(0,a.useCallback)(()=>{const e=t.current?.getBoundingClientRect();e&&l(o.current<e.left+e.width/2?"right":"left")},[]),I=(0,a.useCallback)(()=>{$(),i.current=window.setTimeout(()=>{p(null),i.current=null},250)},[$]),N=(0,a.useCallback)(e=>{null!==e?($(),m||z(),p(e)):I()},[$,I,z,m]),F=(0,a.useCallback)(()=>{$(),n.current?.contains(document.activeElement)&&t.current?.focus({preventScroll:!0}),g(null),p(null),b(null)},[$]),T=(0,a.useCallback)(e=>{null!==e?($(),z(),b(null),g(e)):F()},[$,F,z]),L=(0,a.useCallback)(()=>k(!0),[]);return(0,a.useEffect)(()=>{if(!M)return;const e=e=>{"Escape"===e.key&&F()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[M,F]),(0,q.jsxs)(Kt,{children:[(0,q.jsx)(Qt,{children:(0,q.jsx)("h1",{children:"ANATOMY OF THE INK"})}),(0,q.jsxs)(Zt,{ref:t,tabIndex:0,role:"group","aria-label":"Interactive anatomy: Proof-of-Ink tattoos on the body","aria-describedby":r,onPointerMoveCapture:e=>{o.current=e.clientX},onKeyDown:e=>{if(document.activeElement!==e.currentTarget)return;const t=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;if(!t)return;if(e.preventDefault(),!A.length)return;$(),l("right");const n=A.findIndex(({address:e})=>e===m),a=-1===n?1===t?0:A.length-1:(n+t+A.length)%A.length;k(!0),g(A[a].address),b(A[a].address)},children:[(0,q.jsx)("p",{id:r,className:"visually-hidden",children:"Use the arrow keys to step through the tattoos. Press Escape to dismiss the preview. Tab to the preview to view a member's profile."}),(0,q.jsx)("p",{role:"status","aria-live":"polite","aria-atomic":"true",className:"visually-hidden",children:m&&S&&e.data&&`Selected tattoo of ${m}: ${e.data.regions[S.region].label}`}),(0,q.jsx)(Jt,{children:e.error?(0,q.jsx)(en,{children:(0,q.jsxs)(c.A,{variant:"warning",children:[(0,q.jsx)("p",{children:"The tattoo map could not be loaded."}),(0,q.jsx)(d.A,{variant:"outline-light",onClick:e.refetch,children:"Retry"})]})}):e.data?(0,q.jsx)(Yt,{children:(0,q.jsx)(bt,{ariaLabel:"Michelangelo's David marked with Proof-of-Ink tattoo placements",placements:A,hoveredId:h,selectedId:m,heat:C,focus:P,autoRotate:!j&&!M,onInteract:L,onHover:N,onSelect:T})}):(0,q.jsx)(en,{children:(0,q.jsx)(u.A,{animation:"border",role:"status",variant:"primary",children:(0,q.jsx)("span",{className:"visually-hidden",children:"Loading the tattoo map"})})})}),(0,q.jsxs)(nn,{children:[(0,q.jsx)("span",{children:"Placement confidence"}),(0,q.jsxs)(an,{children:[(0,q.jsx)("span",{children:"low"}),(0,q.jsx)(on,{"aria-hidden":"true"}),(0,q.jsx)("span",{children:"high"})]}),(0,q.jsxs)("span",{children:["Model: ",(0,q.jsx)("a",{href:"https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl",target:"_blank",rel:"noopener noreferrer",children:"David, Scan the World"})," ","(",(0,q.jsx)("a",{href:"https://creativecommons.org/licenses/by-sa/4.0/",target:"_blank",rel:"noopener noreferrer",children:"CC BY-SA 4.0"}),")"]})]}),S&&e.data&&(0,q.jsx)(tn,{ref:n,$side:s,onPointerEnter:$,onPointerLeave:()=>{m||I()},children:(0,q.jsx)(De,{placement:S,regions:e.data.regions,onClose:F,onViewProfile:()=>{w(S.address),F()}})})]}),y&&(0,q.jsx)(Vt,{accountId:y,show:!0,onClose:()=>w(null),placement:"start"})]})}const Kt=l.Ay.main`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);
  overflow: hidden;

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`,Qt=l.Ay.div`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  padding: 28px 16px 0;
  text-align: center;
  pointer-events: none;

  h1 {
    margin: 0;
    font-size: clamp(24px, 3vw, 36px);
  }

  @media (max-width: 768px) {
    padding-top: 16px;
  }
`,Zt=l.Ay.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  width: 100%;

  canvas {
    touch-action: none;
  }
`,Jt=l.Ay.div`
  flex: 1;
  min-height: 0;
`,en=l.Ay.div`
  display: flex;
  height: 100%;
  padding: 24px;
  align-items: center;
  justify-content: center;
`,tn=l.Ay.div`
  position: absolute;
  z-index: 2;
  top: 50%;
  left: ${({$side:e})=>"left"===e?"16px":"auto"};
  right: ${({$side:e})=>"right"===e?"16px":"auto"};
  width: min(480px, calc(50% - 32px));
  transform: translateY(-50%);

  @media (max-width: 768px) {
    position: static;
    flex-shrink: 0;
    width: auto;
    margin: 0 12px 12px;
    transform: none;
  }
`,nn=l.Ay.div`
  position: absolute;
  z-index: 1;
  left: 16px;
  bottom: 16px;
  display: flex;
  width: 200px;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: ${e=>e.theme.colors.grey};

  a {
    color: inherit;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    position: static;
    flex-shrink: 0;
    flex-flow: row wrap;
    width: auto;
    padding: 0 12px 8px;
    justify-content: center;
    gap: 2px 12px;
    font-size: 11px;
  }
`,an=l.Ay.span`
  display: flex;
  min-width: 120px;
  align-items: center;
  gap: 6px;
`,on=l.Ay.span`
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(90deg, ${h}, ${p});
`,rn={x:.5,y:.5,zoom:1};let sn=null;function ln(){return sn||(sn=fetch("/poi-photo-focus.json").then(e=>{if(!e.ok)throw new Error(`Failed to load photo focus (${e.status})`);return e.json()})),sn}function cn(e,t){return e?.[t]??rn}function dn(e,t,n,a,i){const o=Math.max(n/e,a/t)*i.zoom,r=n/o,s=a/o;return{sx:Math.min(Math.max(i.x*e-r/2,0),e-r),sy:Math.min(Math.max(i.y*t-s/2,0),t-s),sw:r,sh:s}}let un=null;function hn(){return un||(un=fetch("/poi-chain.json").then(e=>{if(!e.ok)throw new Error(`Failed to load Proof-of-Ink chain (${e.status})`);return e.json()})),un}function pn(e,t){return e.cid?`${t.replace(/\/$/,"")}/ipfs/${e.cid}`:null}function mn(e,t){return"all"===t||("head"===t?e.isFounder||e.isCurrentHead||e.wasHead:e.state===t)}const fn={founder:{label:"Founder",color:"#E6007A"},head:{label:"Current Head",color:"#E6007A"},active:{label:"Active",color:"#E2E8F0"},suspended:{label:"Suspended",color:"#F59E0B"},former:{label:"Former",color:"#64748B"}};function gn(e){const t="assethub"===e.joinedChain?"Asset Hub ":"";return`${e.joinedAt.slice(0,10)} \xb7 ${t}#${e.joinedBlock.toLocaleString("en-US")}`}const xn={genesis:"genesis",ink:"on ink",chain:"on chain",round:"round"},vn={index_text:"Index text",radial_barcode:"Radial barcode",dot_binary:"Dot binary",hex_hash:"Hex hash",qr_code:"QR code",canary_only:"Canary",unknown:"Unrecorded"};function bn({node:e,parentNode:t,childNodes:n,gateway:i,onClose:o,onSelectNode:r,onOpenProfile:s}){const l=pn(e,i),[c,d]=(0,a.useState)(l?"loading":"error");(0,a.useEffect)(()=>{d(l?"loading":"error")},[l,e.id]);const[u,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=!0;return ln().then(t=>{e&&h(t)}).catch(()=>{}),()=>{e=!1}},[]);const f=p?dn(p.iw,p.ih,p.bw,p.bh,cn(u,e.id)):null,g=p&&f?{left:-f.sx/f.sw*100+"%",top:-f.sy/f.sh*100+"%",width:p.iw/f.sw*100+"%",height:p.ih/f.sh*100+"%"}:void 0,x=fn[e.state],v=e.name?`${e.name}${e.index?` (${e.index})`:""}`:e.index?e.index:e.short;return(0,q.jsxs)(yn,{role:"dialog","aria-label":`Member ${v}`,children:[(0,q.jsxs)(wn,{children:[(0,q.jsxs)(jn,{children:[(0,q.jsxs)(kn,{children:[(0,q.jsx)(An,{$color:x.color}),(0,q.jsx)("span",{children:x.label}),e.wasHead&&!e.isFounder&&!e.isCurrentHead&&(0,q.jsx)(Wn,{children:"\xb7 Past Head"})]}),(0,q.jsx)(Mn,{children:v}),(0,q.jsx)(Sn,{children:e.id})]}),(0,q.jsx)(Pn,{type:"button",onClick:o,"aria-label":"Close inspector",children:(0,q.jsx)(j.V2x,{size:13})})]}),(0,q.jsx)(Cn,{children:l&&"error"!==c?(0,q.jsxs)(q.Fragment,{children:["loading"===c&&(0,q.jsx)(zn,{children:"Loading Proof-of-Ink\u2026"}),(0,q.jsx)($n,{src:l,alt:`Proof-of-Ink tattoo for ${v}`,$loaded:"loaded"===c,style:g,onLoad:e=>{const t=e.currentTarget,n=t.parentElement;m({iw:t.naturalWidth||1,ih:t.naturalHeight||1,bw:n?.clientWidth||1,bh:n?.clientHeight||1}),d("loaded")},onError:()=>d("error")})]}):(0,q.jsx)(zn,{children:e.isFounder?"Genesis Founder \xb7 no gallery photo":e.hasPhoto?"Photo unavailable":"No Proof-of-Ink photo archived for this Head"})}),(0,q.jsxs)(In,{children:[(0,q.jsxs)(Nn,{$wide:!0,children:[(0,q.jsx)(Fn,{children:"Joined"}),(0,q.jsx)(Tn,{title:`Society membership began at block ${e.joinedBlock}`,children:gn(e)})]}),(0,q.jsxs)(Nn,{children:[(0,q.jsx)(Fn,{children:"Ink"}),(0,q.jsx)(Tn,{children:vn[e.style]})]}),(0,q.jsxs)(Nn,{children:[(0,q.jsx)(Fn,{children:e.bodyRegion?"Placement":"Strikes"}),(0,q.jsx)(Tn,{children:e.bodyRegion??`${e.strikes}`})]})]}),e.note&&(0,q.jsx)(Ln,{children:e.note}),(0,q.jsxs)(_n,{children:[(0,q.jsxs)(Dn,{children:[(0,q.jsx)(En,{children:"Previous Head"}),t?(0,q.jsxs)(Bn,{type:"button",onClick:()=>r(t.id),children:[(0,q.jsx)(j.QVr,{size:10}),(0,q.jsx)("span",{children:t.index??t.name??t.short}),(0,q.jsx)(Hn,{children:xn[e.linkSource]})]}):(0,q.jsx)(Wn,{children:e.isFounder?"Genesis":"Unrecorded"})]}),(0,q.jsxs)(Dn,{children:[(0,q.jsxs)(En,{children:["Next (",n.length,")"]}),n.length>0?(0,q.jsxs)(Rn,{children:[n.slice(0,8).map(e=>(0,q.jsxs)(Bn,{type:"button",onClick:()=>r(e.id),children:[(0,q.jsx)("span",{children:e.index??e.name??e.short}),(0,q.jsx)(j.Z0P,{size:9})]},e.id)),n.length>8&&(0,q.jsxs)(Wn,{children:["+",n.length-8," more"]})]}):(0,q.jsx)(Wn,{children:e.isCurrentHead?"Current tip of the chain":"Leaf in this round"})]})]}),(0,q.jsxs)(qn,{type:"button",onClick:()=>s(e.id),children:[(0,q.jsx)(j.x$1,{size:11}),(0,q.jsx)("span",{children:"View member profile"})]})]})}const yn=l.Ay.aside`
  position: absolute;
  z-index: 6;
  top: 72px;
  right: 16px;
  bottom: 68px;
  width: min(336px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(11, 13, 19, 0.94);
  backdrop-filter: blur(12px);
  color: #ffffff;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);

  @media (max-width: 768px) {
    top: auto;
    left: 12px;
    right: 12px;
    bottom: 62px;
    width: auto;
    max-height: 58vh;
  }
`,wn=l.Ay.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`,jn=l.Ay.div`
  min-width: 0;
`,kn=l.Ay.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
`,An=l.Ay.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
`,Mn=l.Ay.h2`
  margin: 2px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
`,Sn=l.Ay.div`
  margin-top: 2px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.42);
  word-break: break-all;
`,Pn=l.Ay.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 5px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;

  &:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.35);
  }
`,Cn=l.Ay.div`
  position: relative;
  width: 100%;
  height: 185px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0d1017;
  display: flex;
  align-items: center;
  justify-content: center;
`,$n=l.Ay.img`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  opacity: ${({$loaded:e})=>e?1:0};
  transition: opacity 180ms ease;
`,zn=l.Ay.span`
  padding: 16px;
  text-align: center;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.46);
`,In=l.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
`,Nn=l.Ay.div`
  ${({$wide:e})=>e&&"grid-column: 1 / -1;"}
  padding: 6px 7px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.035);
`,Fn=l.Ay.div`
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.42);
`,Tn=l.Ay.div`
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Ln=l.Ay.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.72);
`,_n=l.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`,Dn=l.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,En=l.Ay.div`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.44);
`,Rn=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
`,Bn=l.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  cursor: pointer;

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    background: rgba(230, 0, 122, 0.12);
  }
`,Hn=l.Ay.span`
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.45);
`,Wn=l.Ay.span`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`,qn=l.Ay.button`
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 5px;
  border: 1px solid rgba(230, 0, 122, 0.65);
  background: rgba(230, 0, 122, 0.12);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${e=>e.theme.colors.primary};
  }
`,On=13;function Vn(e){return e.isFounder||e.isCurrentHead?"#E6007A":"suspended"===e.state?"#F59E0B":"former"===e.state?"#64748B":e.isSpine&&e.wasHead?"#FF4DA6":"#E2E8F0"}function Gn({nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,cameraTarget:d,reducedMotion:u,onHover:h,onSelect:p}){const m=(0,a.useRef)(null),f=(0,a.useRef)(new Map),g=(0,a.useRef)([]),x=(0,a.useRef)(new Map),v=(0,a.useRef)({x:0,y:0,zoom:.72,tx:0,ty:0,tz:.72,initialized:!1}),b=(0,a.useRef)({kind:"none",nodeId:null,startX:0,startY:0,lastX:0,lastY:0,moved:!1}),y=(0,a.useRef)({nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,reducedMotion:u,onHover:h,onSelect:p});y.current={nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,reducedMotion:u,onHover:h,onSelect:p};const w=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=!0;return ln().then(t=>{e&&(w.current=t)}).catch(()=>{}),()=>{e=!1}},[]),(0,a.useEffect)(()=>{const n=f.current;for(const a of e){const e=t.targets.get(a.id)??{x:0,y:0};n.has(a.id)||n.set(a.id,{x:e.x,y:e.y,vx:0,vy:0,reveal:1,wasVisible:!0})}},[e,t]),(0,a.useEffect)(()=>{const e=m.current;if(!e)return;const n=e.getBoundingClientRect();if(!n.width||!n.height)return;const{minX:a,maxX:o,minY:r,maxY:s}=t.bounds,l=Math.max(400,o-a),c=Math.max(300,s-r),d=Math.min((n.width-96)/l,(n.height-140)/c),u="archipelago"===i?Math.max(.28,Math.min(.95,d)):Math.max(.18,Math.min(.95,d)),h=(a+o)/2,p=(r+s)/2,f=v.current;f.tx=h,f.ty=p,f.tz=u,f.initialized||(f.x=h,f.y=p,f.zoom=u,f.initialized=!0)},[i,t.bounds]),(0,a.useEffect)(()=>{if(!d)return;const e=v.current;e.tx=d.x,e.ty=d.y,e.tz=d.zoom,u&&(e.x=d.x,e.y=d.y,e.zoom=d.zoom)},[d,u]),(0,a.useEffect)(()=>{const e=m.current;if(!e)return;const t=e.getContext("2d");if(!t)return;let n=0,a=0;const i=(e,t)=>{if(!e.cid)return null;const n=x.current.get(e.id);if(n)return n;if(a>=6)return null;const i=pn(e,t);if(!i)return null;const o=new Image;o.crossOrigin="anonymous";const r={img:o,loaded:!1,failed:!1};return x.current.set(e.id,r),a++,o.onload=()=>{r.loaded=!0,a=Math.max(0,a-1)},o.onerror=()=>{r.failed=!0,a=Math.max(0,a-1)},o.src=i,r},o=(t,n)=>{const a=e.getBoundingClientRect(),i=t-a.left,o=n-a.top,r=v.current;return{x:(i-a.width/2)/r.zoom+r.x,y:(o-a.height/2)/r.zoom+r.y}},r=(e,t)=>{const{nodes:n,visibleCutoffDate:a}=y.current,i=f.current;let o=null,r=Math.max(19,20/Math.max(.4,v.current.zoom));for(let s=n.length-1;s>=0;s--){const l=n[s];if(a&&l.date>a)continue;const c=i.get(l.id);if(!c)continue;const d=Math.hypot(e-c.x,t-c.y);d<r&&(r=d,o=l.id)}return o},s=t=>{if(0!==t.button)return;e.setPointerCapture(t.pointerId);const n=o(t.clientX,t.clientY),a=r(n.x,n.y);b.current={kind:a?"node":"pan",nodeId:a,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:!1},e.style.cursor="grabbing"},l=t=>{const n=b.current,a=v.current;if("none"!==n.kind){const e=t.clientX-n.lastX,i=t.clientY-n.lastY;if(Math.hypot(t.clientX-n.startX,t.clientY-n.startY)>5&&(n.moved=!0),n.lastX=t.clientX,n.lastY=t.clientY,"pan"===n.kind)a.x-=e/a.zoom,a.y-=i/a.zoom,a.tx=a.x,a.ty=a.y;else if("node"===n.kind&&n.nodeId){const e=o(t.clientX,t.clientY),a=f.current.get(n.nodeId);if(a){const t=.42*(e.x-a.x),i=.42*(e.y-a.y);a.x=e.x,a.y=e.y,a.vx=t,a.vy=i;const{layout:o}=y.current,r=o.parentMap.get(n.nodeId),s=o.childrenMap.get(n.nodeId)??[],l=r?[r,...s]:s;for(const e of l){const n=f.current.get(e);n&&(n.vx+=.28*t,n.vy+=.28*i)}}}return}const i=o(t.clientX,t.clientY),s=r(i.x,i.y);s!==y.current.hoveredId&&y.current.onHover(s),e.style.cursor=s?"pointer":"grab"},c=t=>{const n=b.current;e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),n.moved||("node"===n.kind&&n.nodeId?y.current.onSelect(n.nodeId):"pan"===n.kind&&y.current.onSelect(null)),b.current.kind="none",b.current.nodeId=null,e.style.cursor="grab"},d=e=>{const t=o(e.clientX,e.clientY),n=r(t.x,t.y);if(!n)return;const a=f.current.get(n);a&&(v.current.tx=a.x,v.current.ty=a.y,v.current.tz=Math.max(v.current.zoom,1.45),y.current.onSelect(n))},u=t=>{t.preventDefault();const n=e.getBoundingClientRect(),a=t.clientX-n.left-n.width/2,i=t.clientY-n.top-n.height/2,o=v.current;if(Math.abs(t.deltaX)>1.2*Math.abs(t.deltaY)&&!t.ctrlKey)return o.x+=t.deltaX/o.zoom,void(o.tx=o.x);const r=Math.exp(.0014*-t.deltaY),s=Math.max(.2,Math.min(3.5,o.tz*r)),l=a/o.zoom+o.x,c=i/o.zoom+o.y;o.tz=s,o.zoom+=.55*(s-o.zoom),o.tx=l-a/o.zoom,o.ty=c-i/o.zoom,o.x=o.tx,o.y=o.ty};e.addEventListener("pointerdown",s),e.addEventListener("pointermove",l),e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("dblclick",d),e.addEventListener("wheel",u,{passive:!1});const h=a=>{n=requestAnimationFrame(h);const o=Math.min(window.devicePixelRatio||1,2),r=e.getBoundingClientRect(),s=Math.max(1,Math.round(r.width)),l=Math.max(1,Math.round(r.height));e.width===Math.round(s*o)&&e.height===Math.round(l*o)||(e.width=Math.round(s*o),e.height=Math.round(l*o));const{nodes:c,layout:d,gateway:u,viewMode:p,stateFilter:m,searchQuery:j,selectedId:k,hoveredId:A,visibleCutoffDate:M,reducedMotion:S}=y.current,P=v.current,C=S?1:.14;P.x+=(P.tx-P.x)*C,P.y+=(P.ty-P.y)*C,P.zoom+=(P.tz-P.zoom)*C;const $=f.current,z=b.current,I=j.trim().toLowerCase(),N="all"!==m||I.length>0,F=k??A,T=new Set;if(F){T.add(F);const e=d.parentMap.get(F);e&&T.add(e);for(const t of d.childrenMap.get(F)??[])T.add(t)}const L=new Set,_=new Set;for(const e of c){const t=!M||e.date<=M;t&&L.add(e.id);const n=$.get(e.id),i=d.targets.get(e.id);if(n&&i&&(t&&!n.wasVisible&&(n.reveal=.1,g.current.push({x:n.x,y:n.y,bornAt:a})),n.wasVisible=t,n.reveal+=(1-n.reveal)*(S?1:.18),"node"===z.kind&&z.nodeId===e.id||(S?(n.x=i.x,n.y=i.y,n.vx=0,n.vy=0):(n.vx=.78*(n.vx+.11*(i.x-n.x)),n.vy=.78*(n.vy+.11*(i.y-n.y)),n.x+=n.vx,n.y+=n.vy))),t&&N){const t=mn(e,m),n=!I||e.id.toLowerCase().includes(I)||(e.index?.toLowerCase().includes(I)??!1)||(e.name?.toLowerCase().includes(I)??!1);t&&n&&_.add(e.id)}}t.save(),t.scale(o,o),t.fillStyle="#08090c",t.fillRect(0,0,s,l),t.save(),t.translate(s/2,l/2),t.scale(P.zoom,P.zoom),t.translate(-P.x,-P.y);const D=P.x-s/(2*P.zoom)-90,E=P.x+s/(2*P.zoom)+90,R=P.y-l/(2*P.zoom)-90,B=P.y+l/(2*P.zoom)+90;for(const e of d.guides)t.save(),"backbone"===e.kind&&void 0!==e.x2&&void 0!==e.y2?(t.strokeStyle="rgba(255, 255, 255, 0.08)",t.lineWidth=1.5/Math.max(.4,P.zoom),t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x2,e.y2),t.stroke()):"year"===e.kind?(t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=1/Math.max(.4,P.zoom),t.setLineDash([4/P.zoom,6/P.zoom]),t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x,e.y+(e.height??600)),t.stroke(),t.setLineDash([]),t.font=`600 ${Math.round(12/Math.max(.45,Math.min(1.1,P.zoom)))}px ui-monospace, monospace`,t.fillStyle="rgba(255, 255, 255, 0.28)",t.textAlign="left",t.fillText(e.label,e.x+8/P.zoom,e.y+14/P.zoom)):"label"===e.kind&&(t.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(255, 255, 255, 0.26)",t.textAlign="center",t.fillText(e.label,e.x,e.y)),t.restore();for(const e of d.edges){if(!L.has(e.from)||!L.has(e.to))continue;const n=$.get(e.from),a=$.get(e.to);if(!n||!a)continue;const i=!!F&&(T.has(e.from)&&T.has(e.to));let o=e.isSpine?.78:e.verified?.56:.26;!N||_.has(e.from)||_.has(e.to)||(o*=.2),F&&!i&&(o*=.25),i&&(o=.96),Un(t,e,n.x,n.y,a.x,a.y,p,o,i)}if(!S&&g.current.length){const e=[];for(const n of g.current){const i=(a-n.bornAt)/600;i>=1||(e.push(n),t.save(),t.strokeStyle="#E6007A",t.globalAlpha=.55*(1-i),t.lineWidth=1.6,t.beginPath(),t.arc(n.x,n.y,On+28*i,0,2*Math.PI),t.stroke(),t.restore())}g.current=e}for(const e of c){if(!L.has(e.id))continue;const n=$.get(e.id);if(!n)continue;if(n.x<D||n.x>E||n.y<R||n.y>B)continue;const a=e.id===k,o=e.id===A,r=!F||T.has(e.id),s=!N||_.has(e.id);let l=1;N&&!s&&(l=.14),!F||r||a||o||(l=Math.min(l,.25));const c=(e.isFounder||e.isCurrentHead?17:e.isSpine?14.5:11.5)*n.reveal*(a?1.24:o?1.14:1),d=Vn(e);t.save(),t.globalAlpha=l,(e.isFounder||e.isCurrentHead||a)&&(t.strokeStyle=a?"#FFFFFF":"#E6007A",t.globalAlpha=.32*l,t.lineWidth=2,t.beginPath(),t.arc(n.x,n.y,c+5.5,0,2*Math.PI),t.stroke(),t.globalAlpha=l),t.beginPath(),t.arc(n.x,n.y,c,0,2*Math.PI),t.fillStyle=e.hasPhoto?"#11141c":"#08090c",t.fill();const h=Boolean(e.cid)&&(P.zoom>=.9||a||o)?i(e,u):x.current.get(e.id);if(h&&h.loaded&&!h.failed){t.save(),t.beginPath(),t.arc(n.x,n.y,c-1,0,2*Math.PI),t.clip(),"former"!==e.state||a||o||(t.filter="grayscale(0.75)");const i=h.img.naturalWidth||1,r=h.img.naturalHeight||1,s=2*c,{sx:l,sy:d,sw:u,sh:p}=dn(i,r,s,s,cn(w.current,e.id));t.drawImage(h.img,l,d,u,p,n.x-c,n.y-c,s,s),t.restore()}else e.isFounder||e.isCurrentHead?(t.fillStyle="#E6007A",t.beginPath(),t.arc(n.x,n.y,.34*c,0,2*Math.PI),t.fill()):e.isSpine&&e.hasPhoto&&(t.fillStyle="rgba(255, 255, 255, 0.42)",t.beginPath(),t.arc(n.x,n.y,2.5,0,2*Math.PI),t.fill());t.strokeStyle=a?"#FFFFFF":d,t.lineWidth=a?2.6:e.isSpine?2:1.4,e.hasPhoto?"suspended"===e.state&&t.setLineDash([5,3]):t.setLineDash([2.5,2.5]),t.beginPath(),t.arc(n.x,n.y,c,0,2*Math.PI),t.stroke(),t.setLineDash([]);if(e.isFounder||e.isCurrentHead||a||o||P.zoom>=.85&&(e.isSpine||Boolean(e.index))){const i=e.isFounder?"Genesis":e.isCurrentHead?"Head":e.index??e.name??e.short;t.font=(e.isSpine||a?"600":"400")+" 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.textBaseline="top",t.fillStyle=a||o?"#FFFFFF":"rgba(226, 232, 240, 0.72)",t.fillText(i.slice(0,10),n.x,n.y+c+4)}t.restore()}if(A&&A!==k){const e=c.find(e=>e.id===A),n=$.get(A);e&&n&&function(e,t,n,a,i){e.save();const o=1/Math.max(.5,Math.min(1.4,i));e.translate(n,a-24*o),e.scale(o,o);const r=t.name?`${t.name}${t.index?` (${t.index})`:""}`:t.index??t.short,s=`${t.date} \xb7 ${fn[t.state].label}`;e.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace";const l=e.measureText(r).width;e.font="400 10px system-ui, -apple-system, sans-serif";const c=e.measureText(s).width,d=Math.max(l,c)+20,u=36;e.fillStyle="rgba(10, 12, 18, 0.94)",e.strokeStyle="rgba(255, 255, 255, 0.18)",e.lineWidth=1,e.beginPath(),e.roundRect(-d/2,-u,d,u,6),e.fill(),e.stroke(),e.textAlign="center",e.fillStyle="#FFFFFF",e.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillText(r,0,14-u),e.fillStyle="rgba(203, 213, 225, 0.72)",e.font="400 10px system-ui, -apple-system, sans-serif",e.fillText(s,0,27-u),e.restore()}(t,e,n.x,n.y,P.zoom)}t.restore(),t.restore()};return n=requestAnimationFrame(h),()=>{cancelAnimationFrame(n),e.removeEventListener("pointerdown",s),e.removeEventListener("pointermove",l),e.removeEventListener("pointerup",c),e.removeEventListener("pointercancel",c),e.removeEventListener("dblclick",d),e.removeEventListener("wheel",u)}},[]),(0,q.jsx)(Yn,{children:(0,q.jsx)(Xn,{ref:m,role:"img","aria-label":"Proof-of-Ink Chain timeline visualization"})})}function Un(e,t,n,a,i,o,r,s,l){if(e.save(),e.globalAlpha=s,t.isSpine?(e.strokeStyle=l?"#FFFFFF":"#E6007A",e.lineWidth=l?2.6:2.1,t.verified||e.setLineDash([6,4])):(e.strokeStyle=l?"#01FFFF":t.verified?"rgba(226, 232, 240, 0.75)":"rgba(148, 163, 184, 0.6)",e.lineWidth=l?2:t.verified?1.3:1,t.verified||e.setLineDash([3,4])),e.beginPath(),"spine"!==r||t.isSpine)if("river"===r){const t=n+.5*(i-n);e.moveTo(n,a),e.bezierCurveTo(t,a,t,o,i,o)}else e.moveTo(n,a),e.lineTo(i,o);else e.moveTo(n,a),e.lineTo(i,o);e.stroke(),e.setLineDash([]),e.restore()}const Yn=l.Ay.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`,Xn=l.Ay.canvas`
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
`;function Kn(e,t){const n=new Map(e.map(e=>[e.id,e])),a=new Set(t),i=new Map,o=new Map,r=[];for(let l=1;l<t.length;l++){const e=t[l-1],a=t[l],o=n.get(a),s=o?.parentId,c=s===e&&Qn(o);r.push({id:`spine:${e}->${a}`,from:e,to:a,isSpine:!0,verified:c}),i.set(a,s&&n.has(s)?s:e)}for(const l of e)if(!a.has(l.id)&&l.parentId&&n.has(l.parentId)){i.set(l.id,l.parentId);const e=o.get(l.parentId)??[];e.push(l.id),o.set(l.parentId,e),r.push({id:`rib:${l.parentId}->${l.id}`,from:l.parentId,to:l.id,isSpine:!1,verified:Qn(l)})}const s=new Map;for(const[l,c]of i){const e=s.get(c)??[];e.push(l),s.set(c,e)}for(const[,l]of o)l.sort((e,t)=>{const a=n.get(e),i=n.get(t);if(!a||!i)return 0;const o=Qn(a);return o!==Qn(i)?o?-1:1:a.date.localeCompare(i.date)});return{nodeMap:n,spineSet:a,parentMap:i,ribChildrenMap:o,allChildrenMap:s,edges:r}}function Qn(e){return"ink"===e?.linkSource||"chain"===e?.linkSource}function Zn(e,t,n,a,i){let o=1/0,r=-1/0,s=1/0,l=-1/0;for(const c of e.values())c.x<o&&(o=c.x),c.x>r&&(r=c.x),c.y<s&&(s=c.y),c.y>l&&(l=c.y);return{targets:e,edges:t,childrenMap:n,parentMap:a,guides:i,bounds:{minX:Number.isFinite(o)?o-90:-500,maxX:Number.isFinite(r)?r+90:500,minY:Number.isFinite(s)?s-90:-320,maxY:Number.isFinite(l)?l+90:320}}}function Jn(e,t,n){return"river"===n?function(e,t){const{nodeMap:n,parentMap:a,ribChildrenMap:i,allChildrenMap:o,edges:r}=Kn(e,t),s=new Map,l=[];let c=0;const d=new Set;for(let p=0;p<t.length;p++){const e=t[p],a=n.get(e),o=i.get(e)??[];if(p>0){const e=i.get(t[p-1])?.length??0;c+=46+Math.min(50,6*Math.max(e,o.length))}const r=76*Math.sin(.24*p)+32*Math.cos(.11*p);s.set(e,{x:c,y:r});const u=a?.date?.slice(0,4);u&&!d.has(u)&&(d.add(u),l.push({id:`year-${u}`,label:u,x:c,y:-360,height:720,kind:"year"})),o.forEach((e,t)=>{const n=t%2===0?-1:1,a=Math.floor(t/2)+1,o=c+26+24*a,l=r+n*(48+42*a);s.set(e,{x:o,y:l}),(i.get(e)??[]).forEach((e,t)=>{s.set(e,{x:o+42+34*t,y:l+n*(22+20*t)})})})}const u=Array.from(s.values()).map(e=>e.x),h=(Math.min(...u)+Math.max(...u))/2;for(const p of s.values())p.x-=h;for(const p of l)p.x-=h;return Zn(s,r,o,a,l)}(e,t):"archipelago"===n?function(e,t){const{nodeMap:n,parentMap:a,ribChildrenMap:i,allChildrenMap:o,edges:r}=Kn(e,t),s=new Map,l=[],c=[],d=new Set;let u=.75*-Math.PI,h=0;for(let p=0;p<t.length;p++){const e=t[p],a=n.get(e),o=i.get(e)??[],r=0===o.length?28:o.length<=3?62:84+Math.min(34,4*o.length);let m=0,f=0;if(p>0)for(let t=0;t<500;t++){u+=.14/Math.max(1,h/220),h+=2.6;const e=Math.cos(u)*h*1.24,t=Math.sin(u)*h*.92;if(!c.some(n=>Math.hypot(n.x-e,n.y-t)<n.r+r+24)){m=e,f=t;break}}c.push({x:m,y:f,r:r}),s.set(e,{x:m,y:f});const g=a?.date?.slice(0,4);if(g&&!d.has(g)&&(d.add(g),l.push({id:`year-${g}`,label:g,x:m,y:f-r-12,kind:"label"})),o.length){const e=Math.atan2(f,m);o.forEach((t,n)=>{const a=e+n/o.length*Math.PI*2,l=o.length>8&&n%2===1?.96*r:.68*r,c=m+Math.cos(a)*l,d=f+Math.sin(a)*l;s.set(t,{x:c,y:d});const u=i.get(t)??[];u.forEach((e,t)=>{const n=a+.35*(t-(u.length-1)/2);s.set(e,{x:c+42*Math.cos(n),y:d+42*Math.sin(n)})})})}}return Zn(s,r,o,a,l)}(e,t):function(e,t){const{nodeMap:n,spineSet:a,parentMap:i,ribChildrenMap:o,allChildrenMap:r,edges:s}=Kn(e,t),l=new Map,c=[];let d=0;const u=new Map,h=new Set;for(let f=0;f<t.length;f++){const e=t[f],a=n.get(e),i=o.get(e)??[],r=Math.ceil(i.length/2);if(f>0){const e=o.get(t[f-1])?.length??0;d+=46+Math.min(54,6.5*Math.max(e,i.length))}u.set(e,d),l.set(e,{x:d,y:0});const s=a?.date?.slice(0,4);s&&!h.has(s)&&(h.add(s),c.push({id:`year-${s}`,label:s,x:d,y:-310,height:620,kind:"year"}));let p=0,m=0;for(let t=0;t<i.length;t++){const e=i[t],n=t%2===0?-1:1,a=54+44*(-1===n?p++:m++),r=d+.42*a,s=n*a;l.set(e,{x:r,y:s}),(o.get(e)??[]).forEach((e,t)=>{l.set(e,{x:r+48+36*t,y:s+n*(22+24*t)})})}r>=4&&(d+=24)}c.push({id:"backbone-axis",label:"",x:-40,y:0,x2:d+40,y2:0,kind:"backbone"});const p=Array.from(l.values()).map(e=>e.x),m=(Math.min(...p)+Math.max(...p))/2;for(const f of l.values())f.x-=m;for(const f of c)f.x-=m,void 0!==f.x2&&(f.x2-=m);return Zn(l,s,r,i,c)}(e,t)}const ea=[{id:"spine",label:"Spine"},{id:"river",label:"Chain River"},{id:"archipelago",label:"Archipelago"}],ta=[{id:"head",label:"Head",color:"#E6007A"},{id:"active",label:"Active",color:"#E2E8F0"},{id:"suspended",label:"Suspended",color:"#F59E0B",dashed:!0},{id:"former",label:"Former",color:"#64748B"}];function na(){const e=Z(hn,[]),[t,n]=(0,a.useState)("spine"),[i,o]=(0,a.useState)("all"),[r,s]=(0,a.useState)(""),[l,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(null),[f,g]=(0,a.useState)(null),[x,v]=(0,a.useState)(null),[b,y]=(0,a.useState)(!1),[w,k]=(0,a.useState)(null),[A,M]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),S=(0,a.useRef)(0);(0,a.useEffect)(()=>{window.scrollTo(0,0);const e=window.matchMedia?.("(prefers-reduced-motion: reduce)");if(!e)return;const t=()=>M(e.matches);return e.addEventListener?.("change",t),()=>e.removeEventListener?.("change",t)},[]);const P=(0,a.useMemo)(()=>e.data?.nodes??[],[e.data]),C=(0,a.useMemo)(()=>e.data?.spine??[],[e.data]),$=(0,a.useMemo)(()=>new Map(P.map(e=>[e.id,e])),[P]),z=(0,a.useMemo)(()=>Jn(P,C,t),[P,C,t]),I=(0,a.useMemo)(()=>Array.from(new Set(P.map(e=>e.date))).sort(),[P]),N=(0,a.useMemo)(()=>null!==w&&I.length?w>=I.length-1?null:I[Math.max(0,w)]:null,[w,I]);(0,a.useEffect)(()=>{if(!b||!I.length)return;const e=window.setInterval(()=>{k(e=>{const t=(e??0)+1;return t>=I.length-1?(y(!1),null):t})},110);return()=>clearInterval(e)},[b,I]),(0,a.useEffect)(()=>{const e=e=>{"Escape"===e.key&&m(null)};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]);const F=(0,a.useCallback)((e,t=1.35)=>{const n=z.targets.get(e);n&&(S.current+=1,v({x:n.x,y:n.y,zoom:t,nonce:S.current}))},[z.targets]),T=(0,a.useCallback)(()=>{const{minX:e,maxX:t,minY:n,maxY:a}=z.bounds,i=Math.max(400,t-e),o=Math.max(300,a-n),r=Math.max(320,window.innerWidth-96),s=Math.max(300,window.innerHeight-160),l=Math.max(.18,Math.min(.95,Math.min(r/i,s/o)));S.current+=1,v({x:(e+t)/2,y:(n+a)/2,zoom:l,nonce:S.current})},[z.bounds]),L=(0,a.useCallback)(e=>{m(e),F(e,1.35)},[F]),_=(0,a.useCallback)(()=>{b?y(!1):(m(null),(null===w||w>=I.length-1)&&k(0),y(!0))},[b,w,I.length]),D=p?$.get(p)??null:null,E=D?z.parentMap.get(D.id)??null:null,R=f?$.get(f)??null:null,B=E?$.get(E)??null:null,H=(0,a.useMemo)(()=>D?(z.childrenMap.get(D.id)??[]).map(e=>$.get(e)).filter(e=>Boolean(e)):[],[D,z.childrenMap,$]);return(0,q.jsxs)(aa,{children:[e.error&&(0,q.jsx)(ia,{children:(0,q.jsxs)(c.A,{variant:"warning",children:[(0,q.jsx)("p",{className:"mb-2",children:"Could not load the Proof-of-Ink chain."}),(0,q.jsx)(d.A,{variant:"outline-light",size:"sm",onClick:e.refetch,children:"Retry"})]})}),!e.data&&!e.error&&(0,q.jsx)(ia,{children:(0,q.jsx)(u.A,{animation:"border",role:"status",variant:"primary",children:(0,q.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink chain"})})}),e.data&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Gn,{nodes:P,layout:z,gateway:e.data.gateway,viewMode:t,stateFilter:i,searchQuery:r,selectedId:p,hoveredId:l,visibleCutoffDate:N,cameraTarget:x,reducedMotion:A,onHover:h,onSelect:m}),(0,q.jsxs)(oa,{children:[(0,q.jsxs)(ra,{children:[(0,q.jsx)(sa,{children:"Proof-of-Ink Chain"}),(0,q.jsxs)(la,{children:[e.data.stats.total," proofs"]})]}),(0,q.jsx)(ca,{role:"tablist","aria-label":"Chain layout",children:ea.map(e=>(0,q.jsx)(da,{type:"button",role:"tab","aria-selected":t===e.id,$active:t===e.id,onClick:()=>n(e.id),children:e.label},e.id))}),(0,q.jsxs)(ua,{children:[(0,q.jsxs)(ha,{children:[(0,q.jsx)(j.VxX,{size:11}),(0,q.jsx)(pa,{type:"text",value:r,placeholder:"Index or address\u2026","aria-label":"Search by index or address",onChange:e=>{const t=e.target.value;if(s(t),t.trim().length>=3){const e=t.trim().toLowerCase(),n=P.find(t=>t.index?.toLowerCase()===e||t.name?.toLowerCase()===e||t.id.toLowerCase().startsWith(e));n&&F(n.id,1.4)}}}),r&&(0,q.jsx)(ma,{type:"button",onClick:()=>s(""),"aria-label":"Clear search",children:(0,q.jsx)(j.V2x,{size:11})})]}),(0,q.jsx)(fa,{type:"button",onClick:T,title:"Fit view","aria-label":"Fit view",children:(0,q.jsx)(j._AH,{size:11})})]})]}),D&&(0,q.jsx)(bn,{node:D,parentNode:B,childNodes:H,gateway:e.data.gateway,onClose:()=>m(null),onSelectNode:L,onOpenProfile:e=>g(e)}),(0,q.jsxs)(ga,{children:[(0,q.jsx)(xa,{"aria-label":"Filter by member state",children:ta.map(e=>{const t=i===e.id;return(0,q.jsxs)(va,{type:"button",$active:t,$dimmed:"all"!==i&&!t,onClick:()=>o(t=>t===e.id?"all":e.id),children:[(0,q.jsx)(ba,{$color:e.color,$dashed:e.dashed}),(0,q.jsx)("span",{children:e.label})]},e.id)})}),(0,q.jsxs)(ya,{children:[(0,q.jsx)(wa,{type:"button",onClick:_,"aria-label":b?"Pause timeline":"Play timeline",children:b?(0,q.jsx)(j.kwt,{size:10}):(0,q.jsx)(j.gSK,{size:10})}),(0,q.jsx)(ja,{type:"range",min:0,max:Math.max(0,I.length-1),value:w??Math.max(0,I.length-1),"aria-label":"Timeline scrubber",onChange:e=>{y(!1);const t=Number(e.target.value);k(t>=I.length-1?null:t)}}),(0,q.jsx)(ka,{children:N??"2020 \u2014 2026"}),null!==w&&(0,q.jsx)(Aa,{type:"button",onClick:()=>{y(!1),k(null)},"aria-label":"Reset timeline",children:(0,q.jsx)(j.CLj,{size:10})})]})]})]}),f&&(0,q.jsx)(Vt,{accountId:f,show:!0,onClose:()=>g(null),placement:"start",children:R&&(0,q.jsxs)(yt.A,{as:"section",className:"mb-4","aria-label":"Society membership",children:[(0,q.jsx)("h4",{children:"Society membership"}),(0,q.jsxs)("p",{children:["Joined ",gn(R)]})]})})]})}const aa=l.Ay.main`
  position: relative;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);
  width: 100%;
  overflow: hidden;
  background: #08090c;

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`,ia=l.Ay.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
`,oa=l.Ay.header`
  position: absolute;
  z-index: 5;
  top: 14px;
  left: 16px;
  right: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
`,ra=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  padding: 7px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`,sa=l.Ay.h1`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #ffffff;
`,la=l.Ay.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`,ca=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`,da=l.Ay.button`
  padding: 5px 12px;
  border: 0;
  border-radius: 4px;
  background: ${({$active:e,theme:t})=>e?t.colors.primary:"transparent"};
  color: ${({$active:e})=>e?"#FFFFFF":"rgba(255, 255, 255, 0.62)"};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    color: #ffffff;
  }
`,ua=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`,ha=l.Ay.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  color: rgba(255, 255, 255, 0.45);
`,pa=l.Ay.input`
  width: 132px;
  border: 0;
  background: transparent;
  color: #ffffff;
  font-size: 11.5px;
  outline: none;

  &::placeholder {
    color: rgba(255, 255, 255, 0.36);
  }
`,ma=l.Ay.button`
  border: 0;
  padding: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
`,fa=l.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;

  &:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.3);
  }
`,ga=l.Ay.div`
  position: absolute;
  z-index: 5;
  left: 16px;
  right: 16px;
  bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
`,xa=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`,va=l.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 7px;
  border-radius: 4px;
  border: 0;
  background: ${({$active:e})=>e?"rgba(255, 255, 255, 0.12)":"transparent"};
  color: rgba(255, 255, 255, 0.78);
  opacity: ${({$dimmed:e})=>e?.42:1};
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 140ms ease, background 140ms ease;

  &:hover {
    opacity: 1;
  }
`,ba=l.Ay.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px ${({$dashed:e})=>e?"dashed":"solid"} ${({$color:e})=>e};
`,ya=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`,wa=l.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid rgba(230, 0, 122, 0.7);
  background: rgba(230, 0, 122, 0.16);
  color: #ffffff;
  cursor: pointer;

  &:hover {
    background: ${e=>e.theme.colors.primary};
  }
`,ja=l.Ay.input`
  width: 180px;
  accent-color: ${e=>e.theme.colors.primary};
  cursor: pointer;

  @media (max-width: 768px) {
    width: 120px;
  }
`,ka=l.Ay.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  min-width: 78px;
  text-align: right;
`,Aa=l.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
`,Ma=n.p+"static/media/canary-bidder.3134d839.webp",Sa=n.p+"static/media/canary-candidate.cbb015ba.webp",Pa=n.p+"static/media/canary-cyborg.d779f811.webp",Ca=n.p+"static/media/canary-defender.55cfbf3b.webp",$a=n.p+"static/media/canary-human.0849fc50.webp",za=n.p+"static/media/canary-ranked.63ce5e71.webp",Ia=["human","bidder","candidate","cyborg","ranked"],Na=e=>Ia.indexOf("defender"===e?"cyborg":e)+1,Fa=["vote","defenderVote","vouch","payouts"],Ta={human:{name:"Human",canary:$a,description:"Your journey starts here. Submit a bid to join the Kusama Society.",actions:["bid"]},bidder:{name:"Bidder",canary:Ma,description:"Your bid is waiting to be accepted. Once selected, you become a Candidate.",actions:["unbid"]},candidate:{name:"Candidate",canary:Sa,description:"Provide Proof of Ink for members to review. If approved, claim membership after the voting period.",actions:["proof","claim"]},cyborg:{name:"Cyborg",canary:Pa,description:"Welcome to the Kusama Society. Vote on candidates, vouch for new members and join the collective.",actions:Fa},ranked:{name:"Ranked",canary:za,description:"You\u2019re a ranked member of the Society. Vote on candidates, vouch for bidders and review challenges.",actions:Fa},defender:{name:"Defender",canary:Ca,description:"Your membership is being challenged. Show members that your Proof of Ink still exists.",actions:["proof","vote","vouch","payouts"]}};function La(e,t,n){return!(!n.connected||!n.ready||t!==n.level)&&(!!Ta[n.level].actions.includes(e)&&("claim"===e?n.canSign&&n.isClaimPeriod:"unbid"===e?n.canSign&&n.hasDepositBid:"vote"===e?n.isVotingPeriod:"defenderVote"!==e||n.hasDefender))}var _a=n(2242);function Da(e,t,n,a){return a.some(({accountId:t})=>St(t,e))?"cyborg":n.some(({accountId:t})=>St(t,e))?"candidate":t.some(({who:t})=>St(t,e))?"bidder":"human"}var Ea=n(857);const Ra=n.p+"static/media/nova-wallet-logo.3d4d2ad1.svg";class Ba extends Ea.g1{constructor(...e){super(...e),this.extensionName="polkadot-js",this.title="Nova Wallet",this.installUrl="https://novawallet.io",this.logo={src:Ra,alt:"Nova Wallet Logo"}}get installed(){const e=window?.injectedWeb3?.[this.extensionName],t=window?.walletExtension?.isNovaWallet;return!(!e||!t)}}const Ha=["talisman","subwallet-js","polkadot-js","enkrypt","polkagate"],Wa=[...(0,Ea.dz)().filter(({extensionName:e})=>Ha.includes(e)),new Ba],qa="ksm-activity",Oa=new Map,Va=new Set;let Ga={entries:(()=>{try{const e="undefined"===typeof localStorage?null:localStorage.getItem(qa);return(e?JSON.parse(e):[]).filter(e=>"connection"!==e.kind||"success"===e.status).map(e=>"pending"===e.status?{...e,status:"unknown",detail:"The page was reloaded before the result was known. Check the explorer before retrying.",retryable:!1,seen:!1}:{...e,retryable:!1})}catch{return[]}})(),pulse:0};const Ua=e=>{Ga=e;try{localStorage.setItem(qa,JSON.stringify(e.entries))}catch{}Va.forEach(e=>e())},Ya=(e,t,n)=>{const a=t,i=Date.now(),o=Ga.entries.find(t=>t.id===e),r=a.status??o?.status??"info",s="error"===r||"unknown"===r,l={kind:"info",title:"",...o,...a,id:e,status:r,createdAt:o?.createdAt??i,updatedAt:i,seen:!o||s&&o.status!==r?!s:o.seen};n&&Oa.set(e,n);const c=(o?Ga.entries.map(t=>t.id===e?l:t):[l,...Ga.entries]).filter((e,t)=>t<20||"pending"===e.status),d=o?.status!==r,u=!o&&"tx"===l.kind||d&&(s||"connection"===l.kind);Ua({entries:c,pulse:u?Ga.pulse+1:Ga.pulse})},Xa={upsert:Ya,message:(e,t,{detail:n,id:a=`msg-${Date.now()}-${Math.random().toString(36).slice(2,7)}`}={})=>Ya(a,{kind:"info",status:e,title:t,detail:n}),markAllSeen:()=>{Ga.entries.some(e=>!e.seen)&&Ua({...Ga,entries:Ga.entries.map(e=>({...e,seen:!0}))})},clearCompleted:()=>Ua({...Ga,entries:Ga.entries.filter(e=>"pending"===e.status)}),reset:()=>{Oa.clear(),Ua({entries:[],pulse:Ga.pulse})},retry:e=>Oa.get(e)?.()},Ka=e=>(Va.add(e),()=>Va.delete(e)),Qa=()=>Ga,Za=localStorage.getItem("activeAccount");let Ja;if(Za&&"undefined"!==Za)try{Ja=JSON.parse(Za)}catch(Df){console.error(Df)}const ei={activeAccount:Ja,setActiveAccount:()=>{},level:"human",isLevelLoading:!1,isSignerLoading:!1,txCreator:void 0},ti=a.createContext(ei),ni=({children:e})=>{const{bids:t,candidates:n,memberEntries:i}=re(),[o,r]=(0,a.useState)(Ja),[s,l]=(0,a.useState)(void 0),[c,d]=(0,a.useState)(Boolean(Ja));(0,a.useEffect)(()=>{if(!o)return l(void 0),void d(!1);let e=!1;d(!0);return(async()=>{const t=Wa.find(e=>e.extensionName===o.source);try{await(t?.enable("Kusama Society"));const n=t?.signer;if(!n?.signPayload||!n.signRaw)throw new Error("This wallet does not expose a compatible signer.");const a=(0,_a.q)(o.address,n.signPayload,n.signRaw);e||(l(()=>a),d(!1))}catch(Df){e||(l(void 0),d(!1),Xa.message("error","Wallet signer unavailable",{detail:Df instanceof Error?Df.message:String(Df),id:"wallet-signer"}))}})(),()=>{e=!0}},[o]);const u=Boolean(o&&(t.isLoading||n.isLoading||i.isLoading||!t.data||!n.data||!i.data)),h=(0,a.useMemo)(()=>o&&t.data&&n.data&&i.data?Da(o.address,t.data,n.data,i.data):"human",[o,t.data,n.data,i.data]);return(0,q.jsx)(ti.Provider,{value:{level:h,isLevelLoading:u,isSignerLoading:c,activeAccount:o,setActiveAccount:e=>{r(e),l(void 0),localStorage.setItem("activeAccount",JSON.stringify(e))},txCreator:s},children:e})},ai=()=>({...(0,a.useContext)(ti)});function ii(e,t=!0,n=!1){if(void 0===e||null===e)return t?"0 KSM":"0";const a="bigint"===typeof e?e:BigInt(e),i=a<0n,o=i?-a:a,r=o/10n**BigInt(12),s=(o%10n**BigInt(12)).toString().padStart(12,"0").slice(0,4),l=`${i?"-":""}${new Intl.NumberFormat("en-US",{maximumFractionDigits:0}).format(r)}${n?"":`.${s}`}`;return t?`${l} KSM`:l}function oi(e){const t=Math.floor(Math.abs(e)/1e3);return{days:Math.floor(t/86400),hours:Math.floor(t%86400/3600),minutes:Math.floor(t%3600/60),seconds:t%60}}function ri(e){const t=oi(e);return[t.days?`${t.days} ${1===t.days?"day":"days"}`:null,t.hours?`${t.hours} ${1===t.hours?"hr":"hrs"}`:null,t.minutes?`${t.minutes} ${1===t.minutes?"min":"mins"}`:null,t.seconds?`${t.seconds} ${t.seconds,"s"}`:null].filter(e=>Boolean(e)).slice(0,2).join(" ")}const si=e=>oi(Math.abs(6e3*e));function li(e,t,n,a){const i=n-(e%(t+n)-t);return{percentageDone:100-100*i/n,time:si(i)}}function ci(e,t,n,a){const i=t-e%(t+n);return{percentageDone:100-100*i/t,time:si(i)}}function di(e,t,n){const a=t-e%t;return{percentageDone:100-100*a/t,time:si(a)}}function ui(e,t,n){return n%(e+t)<e}const hi={candidateDeposit:0n,challengePeriod:0,maxCandidateIntake:0,graceStrikes:0,palletId:"",periodSpend:0n,rotationPeriod:0,votingPeriod:0,claimPeriod:0,wrongSideDeduction:0n};function pi(){const{api:e}=X(),{info:t}=re(),n=Z(()=>e?Promise.all([e.constants.Society.PalletId(),e.constants.Society.GraceStrikes(),e.constants.Society.PeriodSpend(),e.constants.Society.VotingPeriod(),e.constants.Society.ClaimPeriod(),e.constants.Society.ChallengePeriod()]).then(([e,n,a,i,o,r])=>({palletId:e,graceStrikes:n,periodSpend:a,votingPeriod:i,claimPeriod:o,rotationPeriod:i+o,challengePeriod:r,maxCandidateIntake:t.data?.parameters?.max_intake??0,candidateDeposit:t.data?.parameters?.candidate_deposit??0n,wrongSideDeduction:0n})):void 0,[e,t.data?.parameters]);return{...n,error:n.error??t.error,isLoading:n.isLoading||t.isLoading,refetch:()=>{n.refetch(),t.refetch()},...n.data??hi}}function mi(e){const{api:t}=X(),n=J(()=>t?.query.ParachainSystem.LastRelayChainBlockNumber.watchValue({at:"best"}),[t]);return n.data?.value??null}function fi(){const e=ai(),{info:t,bids:n,candidates:a,memberEntries:i}=re(),o=e.activeAccount?.address,r="cyborg"===e.level?i.data?.find(({accountId:e})=>St(e,o))?.member:void 0,s=function(e,t,n,a=0){return e?"cyborg"!==t?t:St(e,n)?"defender":a>0?"ranked":"cyborg":"human"}(o,e.level,t.data?.defender,r?.rank);return{account:e,level:s,member:r,error:n.error??a.error??i.error??t.error,loading:Boolean(o&&(e.isLevelLoading||t.isLoading||!t.data)),bids:n,info:t}}const gi=(0,l.Ay)(Tt.A)`
  line-height: 3;

  & .text-end {
    padding-right: 36px;
  }

  * {
    color: ${e=>e.theme.colors.lightGrey};
  }
`,xi=(0,l.Ay)(gi)`
  background-color: ${e=>e.theme.colors.darkGrey};
  border-radius: 6px;
  margin-top: 10px;

  * {
    color: ${e=>e.theme.colors.white};
  }
`,vi=l.Ay.a.attrs(()=>({target:"_blank",rel:"noreferrer"}))``,bi=(0,l.Ay)(d.A).attrs(()=>({variant:"primary"}))``,yi=((0,l.Ay)(bi).attrs(()=>({size:"lg"}))``,(0,l.Ay)(d.A).attrs(()=>({variant:"outline-primary",size:"lg"}))`
  text-shadow: 2px 2px #000;
  &:hover {
    text-shadow: none;
  }
`),wi=((0,l.Ay)(d.A).attrs(()=>({variant:"secondary",size:"lg"}))``,(0,l.Ay)(d.A).attrs(()=>({variant:"outline-secondary",size:"lg"}))`
  text-shadow: 2px 2px #000;
  &:hover {
    text-shadow: none;
  }
`),ji={human:[77.5,42.5],bidder:[74.9,43.875],candidate:[70.9,44.25],cyborg:[72.8,67.75],defender:[39.7,51.625],ranked:[67.1,38.375]},ki=({level:e,current:t,waypoint:n,thumbnail:a})=>{const i=Ta[e],[o,r]=ji[e],s=n&&("bidder"===e||"cyborg"===e);return(0,q.jsxs)(Si,{"data-artwork":e,$thumbnail:a,children:[(0,q.jsx)("img",{src:i.canary,alt:a?"":`${i.name} journey canary`,loading:"lazy",style:s?{transform:"scaleX(-1)"}:void 0}),(n||t)&&(0,q.jsx)(Mi,{"data-waypoint":e,"data-current":t,"aria-hidden":"true",style:{left:`${s?100-o:o}%`,top:`${r}%`}})]})},Ai=l.i7`
  from { opacity: 0.9; transform: scale(1); }
  to { opacity: 0; transform: scale(3); }
`,Mi=l.Ay.span`
  position: absolute;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: var(--node, 12px);
  aspect-ratio: 1;
  background: ${e=>e.theme.colors.primary};
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: 0 0 0 2px #111820;

  &[data-current='true'] {
    background: ${e=>e.theme.colors.secondary};
    border-color: #111820;
    box-shadow: 0 0 0 2px white;
    &::after {
      content: '';
      position: absolute;
      inset: -5px;
      border: 1px solid ${e=>e.theme.colors.secondary};
      border-radius: inherit;
      @media (prefers-reduced-motion: no-preference) { animation: ${Ai} 2.2s ease-out infinite; }
    }
  }
`,Si=l.Ay.span`
  grid-area: art;
  position: relative;
  display: block;
  align-self: center;
  width: ${e=>e.$thumbnail?"var(--thumbnail, 92px)":"min(90%, 387px)"};
  aspect-ratio: 5 / 4;
  margin-inline: auto;
  ${e=>e.$thumbnail&&"--node: 7px; margin: 0;"}
  img { width: 100%; height: 100%; object-fit: contain; display: block; }

  &[data-artwork='defender'] {
    max-width: 225px;
    background: radial-gradient(ellipse, rgba(1, 255, 255, 0.08), transparent 70%);
    &::before {
      content: '';
      position: absolute;
      inset: -6%;
      border: 1px solid ${e=>e.theme.colors.secondary};
      clip-path: polygon(evenodd,
        0 0, 100% 0, 100% 100%, 0 100%, 0 0,
        0 12%, 10% 12%, 10% 0, 90% 0, 90% 12%, 100% 12%,
        100% 88%, 90% 88%, 90% 100%, 10% 100%, 10% 88%, 0 88%, 0 12%
      );
    }
    ${Mi}:not([data-current='true']) {
      background: #111820;
      border-color: ${e=>e.theme.colors.secondary};
    }
  }
`;function Pi({children:e}){const t=(0,a.useRef)(null),[n,i]=(0,a.useState)();return(0,a.useLayoutEffect)(()=>{const e=t.current,n=new ResizeObserver(()=>{const{left:t,top:n,width:a}=e.getBoundingClientRect(),o=window.innerWidth<768,r=a=>{const i=e.querySelector(`[data-waypoint="${a}"]`),o=i.getBoundingClientRect(),r=i.closest("[data-artwork]").getBoundingClientRect();return{x:o.left+o.width/2-t,y:o.top+o.height/2-n,top:r.top-n,bottom:r.bottom-n}},s=Ia.map(r),l=s[Ia.indexOf("cyborg")],c=r("defender"),d=s.slice(1).map((e,t)=>{const n=n=>function(e,t,n,a,i,o){const r=`M${e.x} ${e.y}`,s=i%2===0?1:-1;if(a){const n=e.bottom+6,a=t.top-6,i=s*(13+2*o);return`${r} C${e.x-24} ${e.y+28} 22 ${n-30} 22 ${n}\n      ${function(e,t,n){const a=n=>e+(t-e)*n;return`C${22+n} ${a(.16)} ${22-1.35*n} ${a(.24)} 18 ${a(.41)}\n    S${22+1.6*n} ${a(.65)} 22 ${a(.77)}\n    Q${22-n} ${a(.92)} 22 ${t}`}(n,a,i)} C34 ${a+28} ${t.x-46} ${t.y-34} ${t.x} ${t.y}`}const l=.5*n,c=s*n*(.085+.014*o),d=n=>e.y+(t.y-e.y)*n,u=[.32,.41,.29,.24][i]+s*o*.025;return`${r} C${e.x+c} ${d(.06)} ${l+c} ${d(.12)} ${l+.52*c} ${d(u)}\n    C${l+.25*c} ${d(u+.08)} ${l-c} ${d(.55)} ${l-.58*c} ${d(.66)}\n    S${t.x-c} ${d(.82)} ${t.x} ${t.y}`}(s[t],e,a,o,t,n).replace(/\s+/g," ");return{d:n(-1),style:{"--sway":`path("${n(1)}")`}}}),u=.46*(c.y-l.y),h=`M${l.x} ${l.y} C${l.x-16} ${l.y+u}\n        ${c.x+16} ${c.y-u} ${c.x} ${c.y}`;i({main:d,branch:h})});return n.observe(e),e.querySelectorAll("li, aside").forEach(e=>n.observe(e)),()=>n.disconnect()},[]),(0,q.jsxs)(zi,{ref:t,children:[n?.main.map(({d:e,style:t},a)=>(0,q.jsxs)("svg",{"aria-hidden":"true",style:{zIndex:a+1},children:[(0,q.jsx)("path",{d:e,style:t}),"cyborg"===Ia[a]&&(0,q.jsx)("path",{d:n.branch,stroke:"#01ffff",strokeDasharray:"1 5.5"})]},Ia[a])),(0,q.jsx)("ol",{"aria-label":"The journey",children:e})]})}const Ci=l.i7`to { stroke-dashoffset: -52; }`,$i=l.i7`to { d: var(--sway); }`,zi=l.Ay.div`
  position: relative;
  isolation: isolate;
  ol { margin: 0; padding: 0; list-style: none; }
  ${Ia.map(e=>`\n    [data-artwork='${e}'] img { z-index: ${Na(e)-1}; }\n  `).join("")}
  [data-artwork='defender'] img { z-index: ${Na("cyborg")}; }
  [data-artwork] img { position: relative; }
  [data-waypoint] { z-index: ${Ia.length}; }
  > svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    fill: none;
    stroke: #ff58ac;
    stroke-width: 2;
    stroke-dasharray: 5 8;
    stroke-linecap: round;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${Ci} 5s linear infinite;
      path:first-child { animation: ${$i} 4s ease-in-out infinite alternate; }
    }
  }
`,Ii=({children:e,to:t,allowActiveClick:n=!1,...a})=>{const{search:i,pathname:r}=(0,o.zy)(),s=r===t||r===t+"/"||r.startsWith(t+"/");return(0,q.jsx)(Ni,{to:t+i,...a,$selected:s,$allowActiveClick:n,"aria-current":s?"page":void 0,children:e})},Ni=(0,l.Ay)(s.N_)`
  color: ${e=>e.$selected&&"white !important"};
  pointer-events: ${e=>e.$selected&&!e.$allowActiveClick?"none":"auto"};
  cursor: ${e=>e.$selected&&!e.$allowActiveClick?"default":"pointer"};
`,Fi={human:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h3",{children:"Connect your wallet"}),(0,q.jsxs)("p",{children:["Choose a Polkadot account in ",(0,q.jsx)(Ii,{to:"/profile",children:"your profile"}),". Use this account throughout the journey, from your first bid to your membership claim."]}),(0,q.jsxs)("p",{children:["Before you bid, check the ",(0,q.jsx)(Ii,{to:"/explore/poi/rules",children:"Proof of Ink rules"}),"."]})]}),bidder:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h3",{children:"Place a Bid"}),(0,q.jsxs)("p",{children:[(0,q.jsx)(Ii,{to:"/explore/bidders",children:"Bid the amount of KSM"})," you want to receive for getting your tattoo. Keep enough KSM in your account for transaction fees."]}),(0,q.jsx)("p",{children:"It\u2019s a reverse auction. The lowest bids go first, until the round runs out of places or the pot can\u2019t cover the next bid. Wait for acceptance before getting inked."})]}),candidate:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h3",{children:"Show your Proof of Ink"}),(0,q.jsxs)("p",{children:["Once your bid is accepted, get a permanent tattoo that identifies both Kusama and the Society\u2019s current Head. Check the ",(0,q.jsx)(Ii,{to:"/explore/poi/rules",children:"design requirements"})," first."]}),(0,q.jsxs)("p",{children:[(0,q.jsx)(Ii,{to:"/explore/poi/submit",children:"Submit a photo or video"})," in time for members to vote this round. If approved, ",(0,q.jsx)(Ii,{to:"/profile",children:"claim membership"})," during the claim period."]})]}),cyborg:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h3",{children:"Take part as a member"}),(0,q.jsxs)("p",{children:["Vote on ",(0,q.jsx)(Ii,{to:"/explore/candidates",children:"new candidates"})," and vouch for bidders. If you\u2019re selected as a Skeptic, missing a vote can cost you a strike. Ten strikes can suspend your membership."]}),(0,q.jsx)("h3",{children:"Request a Payout"}),(0,q.jsxs)("p",{children:["After the lock-up period, ",(0,q.jsx)(Ii,{to:"/explore/payouts",children:"collect your bid reward"}),"."]})]}),defender:(0,q.jsxs)("p",{children:["If your membership is challenged, ",(0,q.jsx)(Ii,{to:"/explore/poi/submit",children:"show your ink again"}),". Members vote on whether you stay. You can rank up without facing a challenge."]}),ranked:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h3",{children:"Earn your rank. Learn to fly."}),(0,q.jsxs)("p",{children:["Wait for your payout to mature or give it up to rank up. You can check the timing in ",(0,q.jsx)(Ii,{to:"/explore/payouts",children:"Payouts"}),"."]}),(0,q.jsxs)("p",{children:["Find your Ranked badge in the ",(0,q.jsx)(Ii,{to:"/explore/members",children:"Members list"}),"."]})]})},Ti=()=>{const{account:e,level:t,loading:n,error:a}=fi(),i=e.activeAccount&&(n||a)?void 0:t;return(0,q.jsxs)(Di,{children:[(0,q.jsxs)(Ei,{children:[(0,q.jsxs)("div",{children:[(0,q.jsx)("span",{children:"The journey"}),(0,q.jsx)("h1",{children:"Cyborg Guide"})]}),(0,q.jsxs)("div",{children:[(0,q.jsx)("p",{children:"Joining Kappa Sigma Mu takes more than a wallet. Your tattoo links you to the member before you."}),(0,q.jsx)(Ii,{to:"/profile",children:"View my journey"}),(0,q.jsx)(Ii,{to:"/wiki",children:"Society Wiki"})]})]}),(0,q.jsx)(Pi,{children:Ia.map((t,n)=>(0,q.jsx)("li",{children:(0,q.jsxs)(Bi,{"aria-current":i===t?"step":void 0,children:[(0,q.jsx)(ki,{level:t,waypoint:!0,current:i===t}),(0,q.jsxs)("div",{children:[(0,q.jsxs)(Ri,{children:["Step 0",n+1,i===t&&(e.activeAccount?" \xb7 You are here":" \xb7 Start here")]}),(0,q.jsx)("h2",{children:Ta[t].name}),Fi[t]]}),"cyborg"===t&&(0,q.jsxs)("aside",{"aria-label":"Defender challenge","aria-current":"defender"===i?"step":void 0,children:[(0,q.jsx)(ki,{level:"defender",waypoint:!0,current:"defender"===i}),(0,q.jsxs)("div",{children:[(0,q.jsxs)(Ri,{children:["Proof of Ink check","defender"===i&&" \xb7 You are here"]}),(0,q.jsx)("h2",{children:"Defender"}),Fi.defender]})]})]})},t))}),(0,q.jsx)(_i,{"aria-label":"Cyborg guide resources",children:(0,q.jsx)(Tt.A,{className:"g-4",children:Li.map(({title:e,links:t})=>(0,q.jsxs)(Lt.A,{xs:12,md:4,children:[(0,q.jsx)("h2",{children:e}),(0,q.jsx)("ul",{children:t.map(({label:e,href:t})=>(0,q.jsx)("li",{children:(0,q.jsx)(vi,{href:t,children:e})},t))})]},e))})})]})},Li=[{title:"About",links:[{label:"Become a Cyborg",href:"/wiki"},{label:"Kusama Network",href:"https://kusama.network/"}]},{title:"Community",links:[{label:"Cyborg Lounge",href:"https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io"},{label:"Subsocial",href:"https://docs.subsocial.network/"},{label:"The Third Generation",href:"https://www.youtube.com/watch?v=-JfQ2vCipWU"}]},{title:"Development",links:[{label:"GitHub",href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io"},{label:"Brand Guide (Google Drive)",href:"https://drive.google.com/drive/u/1/folders/1ReG63yRvPgIRRyryDTbrACHELcZoMkA3"},{label:"Brand Guide (IPFS)",href:"https://gateway.pinata.cloud/ipfs/QmdPbLxVDZAWyt3w8tpaa92CC3dkMTVfCvV8K9ZYkiSUBh"}]}],_i=l.Ay.footer`
  position: relative;
  padding: 32px 0 calc(32px + 5vh);
  border-top: 1px solid ${e=>e.theme.colors.lightGrey};
  background: ${e=>e.theme.darkBg};

  h2 {
    color: ${e=>e.theme.colors.white};
    font-size: 1rem;
    font-weight: 700;
  }

  ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  li { margin-top: 8px; }

  a {
    color: ${e=>e.theme.colors.grey};
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.75rem;
    overflow-wrap: anywhere;

    &:hover, &:focus-visible { color: ${e=>e.theme.colors.secondary}; }
  }
`,Di=l.Ay.main`
  width: min(1100px, 100% - 48px);
  margin: 0 auto;
  padding-top: clamp(36px, 6vw, 88px);

  p { color: ${e=>e.theme.colors.grey}; line-height: 1.65; }
  a:hover, a:focus-visible { text-decoration: underline; }

  @media (max-width: 767px) { width: min(520px, 100% - 32px); }
`,Ei=l.Ay.header`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid #495057;
  padding-bottom: clamp(28px, 4vw, 56px);

  span {
    display: block;
    margin-bottom: 12px;
    color: #ff58ac;
    font: 600 0.875rem 'IBM Plex Mono', monospace;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  h1 {
    margin: 0;
    font-size: clamp(2rem, 6.1vw, 4.75rem);
    font-weight: 900;
    letter-spacing: -0.055em;
    line-height: 1;
    text-transform: uppercase;
  }
  div:last-child { max-width: 40%; }
  a { display: inline-block; margin-right: 24px; }
  @media (max-width: 767px) {
    display: block;
    h1 { font-size: min(10.8vw, 3.5rem); }
    div:last-child { margin-top: 20px; max-width: none; }
  }
`,Ri=l.Ay.span`
  display: block;
  color: #ff58ac;
  font: 600 0.875rem 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 8px;
`,Bi=l.Ay.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22% minmax(0, 1fr);
  grid-template-areas: 'art . copy';
  align-items: center;
  padding-block: clamp(40px, 5vw, 64px);

  li:nth-child(even) & { grid-template-areas: 'copy . art'; }
  > div { grid-area: copy; }
  h2 {
    font-size: clamp(2.5rem, 4.5vw, 3.75rem);
    font-weight: 800;
    letter-spacing: -0.045em;
    margin: 0 0 20px;
  }
  h3 { font-size: 1.125rem; font-weight: 700; }
  p:last-child { margin-bottom: 0; }
  &[aria-current='step'] ${Ri}, aside ${Ri} { color: ${e=>e.theme.colors.secondary}; }

  aside {
    grid-area: challenge;
    justify-self: end;
    width: min(100%, 340px);
    margin-top: 40px;
    text-align: center;
    > [data-artwork] { width: min(68%, 200px); }
    > div { margin-top: 28px; }
    h2 { font-size: 2rem; margin-bottom: 12px; }
    p { text-wrap: pretty; }
  }

  @media (min-width: 768px) {
    li:nth-child(even) &:has(aside) {
      grid-template-areas: 'copy . art' 'copy . challenge';
      > div { align-self: start; }
    }
  }

  @media (max-width: 767px) {
    &, li:nth-child(even) & {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: 'art' 'copy' 'challenge';
    }
    padding: 32px 0 32px 54px;
    > div { margin-top: 28px; }
    li:nth-child(even) &:has(aside) {
      grid-template-areas: 'copy' 'art' 'challenge';
      > div { margin: 0 0 28px; }
      aside { justify-self: center; }
    }
    h2 { font-size: clamp(2rem, 10vw, 2.5rem); margin-bottom: 12px; }
  }
`;var Hi=n(6346);const Wi={"Society.NotMember":"Only society members can do this.","Society.AlreadyMember":"You are already a member of the society.","Society.Suspended":"This account is suspended.","Society.NoPayout":"There is no payout ready to claim yet.","Society.InsufficientPot":"The society pot cannot cover this payout right now.","Society.AlreadyVouching":"You are already vouching for someone.","Society.NotVouchingOnBidder":"You are not vouching for this bidder.","Society.Head":"The head of the society cannot do this.","Society.Founder":"The founder cannot do this.","Society.AlreadyBid":"You already have an active bid.","Society.AlreadyCandidate":"This account is already a candidate.","Society.NotCandidate":"This account is not a candidate.","Society.MaxMembers":"The society is full.","Society.NotApproved":"The candidacy has not been approved.","Society.NotRejected":"The candidacy has not been rejected.","Society.Approved":"The candidacy was already approved.","Society.Rejected":"The candidacy was rejected.","Society.InProgress":"Voting is still in progress.","Society.TooEarly":"It is too early for this; wait for the period to end.","Society.Voted":"You already voted.","Society.Expired":"The voting period has expired.","Society.NotBidder":"There is no active bid for this account.","Society.NoDefender":"There is no defender this period.","Society.NotGroup":"This action is not available to your group.","Society.InsufficientFunds":"Not enough free balance to reserve the deposit.","Society.NoVotes":"There are no votes to count.","Indices.InUse":"Someone else claimed this index. Pick another one.","Indices.NotAssigned":"This index is not assigned.","Indices.NotOwner":"You do not own this index.","Indices.NotTransfer":"This index cannot be transferred.","Indices.Permanent":"This index is frozen and cannot be changed.","Balances.InsufficientBalance":"Not enough free balance for this transaction.","Token.FundsUnavailable":"Not enough free balance for this transaction.",BadOrigin:"This account is not allowed to do this.","Invalid.Payment":"Not enough balance to pay the network fee.","Invalid.Stale":"Another transaction from this account was processed first. Try again.","Invalid.Future":"Another transaction from this account is still pending. Wait for it, then try again.","Invalid.ExhaustsResources":"The network is busy. Try again in a moment."},qi=/cancel|reject|denied|declin/i,Oi=e=>{const t=[];let n=e;for(;n&&"object"===typeof n&&"type"in n;)t.push(String(n.type)),n="value"in n?n.value:void 0;return"Module"===t[0]&&t.shift(),t.join(".")||"Unknown"},Vi=e=>e&&"object"===typeof e&&"error"in e&&e.error&&"object"===typeof e.error?Oi(e.error):void 0;let Gi=0;function Ui(e,t,n){const{label:a,successText:i,onStatusChange:o}=n,r=`tx-${Date.now()}-${++Gi}`,s=()=>{Ui(e,t,n)};if(!t)return Xa.upsert(r,{kind:"tx",status:"error",title:`${a} failed`,detail:"Connect a wallet first."}),o?.({status:"error"}),Promise.resolve();Xa.upsert(r,{kind:"tx",status:"pending",stage:"signing",title:a,detail:"Confirm in your wallet\u2026"}),o?.({status:"loading"});let l=()=>{};const c=new Promise(e=>{l=e});let d=!1,u=!1;const h=new Hi.yU,p=()=>h.unsubscribe(),m=e=>{const{message:t,technical:n}=(e=>({message:Wi[e]??"The network rejected this transaction.",technical:e}))(e);Xa.upsert(r,{status:"error",title:`${a} failed`,detail:t,technical:n,retryable:!0},s),u||o?.({status:"error"}),p(),l()};return h.add(e.createSubmitAndWatch(t).subscribe({next:e=>{switch(e.type){case"created":return void Xa.upsert(r,{stage:"submitted",txHash:e.txHash,detail:"Signed \xb7 sending to the network"});case"broadcasted":return d=!0,void Xa.upsert(r,{stage:"submitted",txHash:e.txHash,detail:"Sent \xb7 waiting for a block"});case"notInBestBlock":return void(u&&Xa.upsert(r,{stage:"submitted",detail:"Block reorganized \xb7 waiting for a block"}));case"inBestBlock":return e.ok?(Xa.upsert(r,{stage:"inBlock",txHash:e.txHash,block:e.block.number,detail:`Included in block #${e.block.number.toLocaleString("en-US")} \xb7 waiting for finality`}),void(u||(u=!0,o?.({status:"success"}),l()))):m(Oi(e.dispatchError));case"finalized":if(!e.ok)return m(Oi(e.dispatchError));Xa.upsert(r,{status:"success",stage:"finalized",title:i,txHash:e.txHash,block:e.block.number,detail:`Finalized in block #${e.block.number.toLocaleString("en-US")}`}),u||o?.({status:"success"}),p(),l()}},error:e=>{console.error(e);const t=e instanceof Error?e.message:String(e);return!d&&qi.test(t)?(Xa.upsert(r,{status:"info",title:`${a} cancelled`,detail:"You declined the request in your wallet."}),o?.({status:"error"}),void l()):d&&!Vi(e)?(Xa.upsert(r,{status:"unknown",title:`${a}: no answer`,detail:"The connection dropped after sending. It may still land; check the explorer before retrying.",technical:t}),u||o?.({status:"error"}),void l()):void m(Vi(e)??t)}})),c}const Yi=(e,t=!0,n=!1)=>(0,q.jsx)(q.Fragment,{children:ii(void 0===e?void 0:"object"===typeof e?e.toString():e,t,n)}),Xi=({balance:e,withCurrency:t=!0,isShort:n=!1})=>(0,q.jsx)(q.Fragment,{children:Yi(e,t,n)});function Ki(e){if("Vouch"===e.kind.type){const[t,n]=e.kind.value;return{who:e.who,kindType:"Vouch",value:e.value,vouchAccount:t,vouchTip:n}}return{who:e.who,kindType:"Deposit",value:e.value}}const Qi=({bids:e,activeAccount:t})=>{const{api:n}=X(),{txCreator:i}=ai(),[o,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)(null),c=({status:e})=>r("loading"===e),d=e=>St(t?.address,e.who),u=e=>Boolean(t&&"Vouch"===e.kindType&&e.vouchAccount&&St(t.address,e.vouchAccount));return 0===e.length?(0,q.jsx)(q.Fragment,{children:"No bids"}):(0,q.jsxs)("div",{"data-test":"bidders-list",children:[s&&(0,q.jsx)(Vt,{accountId:s,show:!0,onClose:()=>l(null)}),(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,children:"#"}),(0,q.jsx)(Lt.A,{lg:3,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Bid Kind"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Value"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Tip"})]}),e.map(e=>{const t="Deposit"===e.kindType?d(e):u(e),a="Deposit"===e.kindType?d(e):u(e);return(0,q.jsxs)(Zi,{$isOwner:t,"data-test":`bid-row-${e.who}`,children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:e.who,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{lg:3,className:"text-center text-lg-start text-truncate",role:"button",tabIndex:0,onClick:()=>l(e.who),onKeyDown:t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),l(e.who))},children:(0,q.jsx)(me,{accountId:e.who})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(r=e.kindType,s=e.vouchAccount,"Vouch"===r?`Vouch: ${s??""}`:"Deposit"===r?"Deposit":"Unknown")}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,q.jsx)(Xi,{balance:e.value})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:"Vouch"===e.kindType&&e.vouchTip?(0,q.jsx)(Xi,{balance:e.vouchTip}):null}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:a&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ji,{$disabled:o,onClick:t=>{t.preventDefault(),"Deposit"===e.kindType?n&&Ui(n.tx.Society.unbid(),i,{label:"Remove bid",successText:"Bid removed. You are Human again",onStatusChange:c}):n&&Ui(n.tx.Society.unvouch(),i,{label:"Remove vouch",successText:"Vouch removed",onStatusChange:c})},href:"#","data-test":"Deposit"===e.kindType?"unbid-button":"unvouch-button",children:"Deposit"===e.kindType?"UNBID":"UNVOUCH"}),(0,q.jsx)(y.A,{pill:!0,bg:"primary",children:"Deposit"===e.kindType?"My bid":"My vouch"})]})})]},e.who);var r,s})]})},Zi=(0,l.Ay)(xi)`
  background-color: ${e=>e.$isOwner?"#73003d":""};
  border: ${e=>e.$isOwner?"2px solid #E6007A":""};
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,Ji=l.Ay.a`
  color: ${e=>e.$disabled?"grey":"#E6007A"};
  margin-right: 3%;
  font-weight: 800;
  font-size: 13px;
  pointer-events: ${e=>e.$disabled?"none":""};
`;var eo=n(5389),to=n(2296),no=n(4661),ao=n(77),io=n(9672),oo=n(1120);function ro(){const e=mi(),{votingPeriod:t,claimPeriod:n,challengePeriod:a}=pi();return function(e,t,n,a){return null===e||t<=0||n<=0||a<=0?null:{isVoting:ui(t,n,e),claim:li(e,t,n),voting:ci(e,t,n),challenge:di(e,a)}}(e,t,n,a)}const so=()=>{const e=ro();if(!e)return(0,q.jsx)(Ht,{center:!1,small:!0});const{isVoting:t}=e,n=t?"Waiting for voting period to end":"Waiting for claim period to end";return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(lo,{title:"Claim Period",inactive:t,text:n,info:e.claim}),(0,q.jsx)(lo,{title:"Voting Period",inactive:!t,text:n,info:e.voting}),(0,q.jsx)(lo,{title:"Challenge Period",inactive:!1,info:e.challenge})]})},lo=({title:e,inactive:t,text:n,info:a})=>{const{days:i,hours:o,minutes:r,seconds:s}=a.time;return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Tt.A,{className:"mt-4 mb-1",children:(0,q.jsx)(Lt.A,{children:(0,q.jsx)("h4",{children:e})})}),(0,q.jsxs)(Tt.A,{children:[(0,q.jsx)(Lt.A,{children:(0,q.jsx)(co,{percentageDone:t?100:a.percentageDone})}),(0,q.jsx)(Lt.A,{className:"ps-0",children:t?(0,q.jsx)("h6",{className:"mt-4",children:n}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ho,{children:i}),"\xa0",(0,q.jsx)(uo,{children:"day"}),(0,q.jsx)("br",{}),(0,q.jsx)(ho,{children:o}),"\xa0",(0,q.jsx)(uo,{children:"hrs."}),(0,q.jsx)("br",{}),(0,q.jsx)(ho,{children:r}),"\xa0",(0,q.jsx)(uo,{children:"mins."}),(0,q.jsx)("br",{}),(0,q.jsx)(ho,{children:s}),"\xa0",(0,q.jsx)(uo,{children:"secs."})]})})]})]})},co=({percentageDone:e})=>(0,q.jsx)("div",{style:{width:100,height:100},children:(0,q.jsx)(oo.QF,{value:e,styles:(0,oo.Hf)({pathColor:"#E6007A",trailColor:"#fff",strokeLinecap:"butt"})})}),uo=l.Ay.span`
  color: ${e=>e.theme.colors.lightGrey};
`,ho=l.Ay.span`
  color: ${e=>e.theme.colors.white};
`,po=e=>{const[t="0",n=""]=e.trim().split("."),a=n.replace(/[^0-9]/g,"").slice(0,12).padEnd(12,"0");return 1000000000000n*BigInt(t||"0")+BigInt(a||"0")},mo=({dashboard:e=!1,compact:t=!1})=>{const{api:n}=X(),{txCreator:i,isSignerLoading:o}=ai(),r=re().info,[s,l]=(0,a.useState)(null),[c,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(!1),[f,g]=(0,a.useState)(!1),x=({status:e})=>m("loading"===e);(0,a.useEffect)(()=>{n&&null!==s&&(Ui(n.tx.Society.bid({value:s}),i,{label:"Place bid",successText:"Bid placed. You are now a Bidder",onStatusChange:x}),l(null))},[n,s,i]),(0,a.useEffect)(()=>{n&&c&&(Ui(n.tx.Society.vouch({who:N.Id(c.address),value:c.value,tip:c.tip}),i,{label:"Vouch for account",successText:"Vouch submitted",onStatusChange:x}),h(null))},[n,i,c]);return(0,q.jsxs)(eo.A.Container,{defaultActiveKey:"bid",children:[(0,q.jsxs)(yo,{variant:"tabs",$dashboard:e,children:[(0,q.jsx)(to.A.Item,{children:(0,q.jsx)(to.A.Link,{eventKey:"bid","data-test":"bid-tab",children:"Place Bid"})}),(0,q.jsx)(to.A.Item,{children:(0,q.jsx)(to.A.Link,{eventKey:"vouch","data-test":"vouch-tab",children:"Vouch"})})]}),(0,q.jsxs)(wo,{$dashboard:e,children:[(0,q.jsxs)(eo.A.Pane,{eventKey:"bid",children:[(0,q.jsxs)(no.A,{onSubmit:e=>{e.preventDefault(),l(po(e.currentTarget[0].value))},className:e?"d-flex flex-column":"d-flex flex-lg-column flex-row align-items-center parent",children:[(0,q.jsxs)(no.A.Group,{className:e?"":"me-3 me-lg-0",children:[(0,q.jsx)(fo,{$dashboard:e,children:"Bid amount"}),(0,q.jsxs)(bo,{children:[(0,q.jsx)(go,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Bid amount","data-test":"bid-amount-input"}),(0,q.jsx)(vo,{$dashboard:e,children:"KSM"})]})]}),(0,q.jsx)(d.A,{disabled:p||o,variant:"primary",type:"submit",className:e?"w-100 mt-4":"w-100 mt-0 mt-lg-3 child align-self-end","data-test":"submit-bid-button",children:p||o?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):"Submit"})]}),!t&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("hr",{}),(0,q.jsx)("div",{className:"align-self-center","data-test":"society-pot-value",children:(0,q.jsxs)("h6",{children:["POT:"," ",r.isLoading?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):(0,q.jsx)(Xi,{balance:r.data?.pot})]})}),(0,q.jsx)("hr",{}),(0,q.jsx)("div",{className:"align-self-center",children:(0,q.jsx)(so,{})})]})]}),(0,q.jsxs)(eo.A.Pane,{eventKey:"vouch",children:[(0,q.jsxs)(no.A,{onSubmit:e=>{e.preventDefault();const t=e.currentTarget[0].value;(e=>null!==e&&(0,jt.Q)(e).isValid)(t)?h({address:t,value:po(e.currentTarget[1].value),tip:po(e.currentTarget[2].value)}):g(!0)},children:[(0,q.jsxs)(no.A.Group,{className:"mb-3",children:[(0,q.jsx)(fo,{$dashboard:e,children:"Vouch for"}),(0,q.jsxs)(bo,{className:"mb-3",hasValidation:!0,children:[(0,q.jsx)(go,{$dashboard:e,type:"text",placeholder:"Address to vouch for","aria-label":"Address",isInvalid:f,onChange:()=>g(!1),"data-test":"vouch-address-input"}),(0,q.jsx)(no.A.Control.Feedback,{type:"invalid","data-test":"vouch-address-feedback",children:"The provided address is not a valid Kusama address."})]})]}),(0,q.jsxs)(no.A.Group,{className:"mb-3",children:[(0,q.jsx)(fo,{$dashboard:e,children:"Bid amount"}),(0,q.jsxs)(bo,{className:"mb-3",children:[(0,q.jsx)(go,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Bid amount","data-test":"vouch-amount-input"}),(0,q.jsx)(vo,{$dashboard:e,children:"KSM"})]})]}),(0,q.jsxs)(no.A.Group,{className:"mb-3",children:[(0,q.jsx)(fo,{$dashboard:e,children:"Tip amount"}),(0,q.jsxs)(bo,{className:"mb-3",children:[(0,q.jsx)(go,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Tip amount","data-test":"vouch-tip-input"}),(0,q.jsx)(vo,{$dashboard:e,children:"KSM"})]})]}),(0,q.jsx)(d.A,{disabled:p||o,variant:"primary",type:"submit",className:"w-100","data-test":"submit-vouch-button",children:p||o?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):"Submit"}),!t&&(0,q.jsx)(xo,{className:"text-muted",children:"*Plus 0.0045 KSM fee"})]}),!t&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("hr",{}),(0,q.jsx)("div",{className:"align-self-center",children:(0,q.jsx)(so,{})})]})]})]})]})},fo=(0,l.Ay)(no.A.Label)`
  color: ${e=>e.$dashboard?"#ced4da":"#6c757d"};
`,go=(0,l.Ay)(ao.A)`
  border-color: #495057 transparent #495057 #495057;
  background-color: ${e=>e.$dashboard?"#343a40":"black"};
  color: ${e=>e.$dashboard?"#fff":"#6c757d"};
  color-scheme: dark;

  &::placeholder {
    color: #495057;
    opacity: 1;
  }

  &.is-invalid {
    border-color: var(--bs-form-invalid-border-color);
  }

  &:focus,
  &:active {
    border-color: #495057 transparent #495057 #495057;
    background-color: ${e=>e.$dashboard?"#343a40":"black"};
    box-shadow: 0 0 0 0.15rem rgba(255, 0, 136, 0.45);
    color: #fff;
  }

  &::selection {
    background: #ff0088;
    color: #fff;
  }

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    box-shadow: 0 0 0 1000px ${e=>e.$dashboard?"#343a40":"black"} inset;
    -webkit-text-fill-color: #fff;
    caret-color: #fff;
  }
`,xo=(0,l.Ay)(no.A.Text)`
  font-style: italic;
  font-size: 12px;
`,vo=(0,l.Ay)(io.A.Text)`
  border-color: #495057 #495057 #495057 transparent;
  background-color: ${e=>e.$dashboard?"#343a40":"black"};
  color: ${e=>e.$dashboard?"#8b9298":"#6c757d"};
`,bo=(0,l.Ay)(io.A)`
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type='number'] {
    -moz-appearance: textfield;
  }
`,yo=(0,l.Ay)(to.A)`
  border-top-right-radius: 6px;
  border-top-left-radius: 6px;
  border: none;
  .nav-link {
    color: #01ffff;
    border: none;
  }
  .nav-link.active {
    color: ${e=>e.$dashboard?"#ff168f":"white"};
    background-color: ${e=>e.$dashboard?"transparent":"#343a40"};
  }
  ${e=>e.$dashboard&&"\n      border-bottom: 4px solid #495057;\n      border-radius: 0;\n      .nav-item { width: 50%; }\n      .nav-link {\n        width: 100%;\n        padding: 14px 8px 10px;\n        color: #ced4da;\n        text-align: center;\n      }\n      .nav-link.active { border-bottom: 4px solid #ff168f; margin-bottom: -4px; }\n    "}
`,wo=(0,l.Ay)(eo.A.Content)`
  border-bottom-right-radius: 6px;
  border-bottom-left-radius: 6px;
  background-color: ${e=>e.$dashboard?"transparent":"#343a40"};
  padding: ${e=>e.$dashboard?"18px 0 0":"10% 7%"};
  @media (max-width: 992px) {
    padding: ${e=>e.$dashboard?"14px 0 0":"3% 3%"};
  }
`,jo=()=>{const{activeAccount:e}=ai(),t=re().bids,n=t.data?.map(Ki);return t.error?(0,q.jsx)(Bt,{error:t.error,onRetry:t.refetch}):n?(0,q.jsxs)(Tt.A,{children:[(0,q.jsx)(Lt.A,{xs:12,lg:3,children:(0,q.jsx)(ko,{children:(0,q.jsx)(mo,{dashboard:!0})})}),(0,q.jsx)(Lt.A,{xs:12,lg:9,children:(0,q.jsx)(Qi,{bids:n,activeAccount:e})})]}):(0,q.jsx)(Ht,{})},ko=l.Ay.section`
  overflow: hidden;
  padding: 16px;
  border: 1px solid #495057;
  border-radius: 8px;
  background: #212529;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.22);

  @media (max-width: 991.98px) {
    margin-bottom: 16px;
    padding: 12px;
  }
`;function Ao({candidateId:e,show:t,onClose:n}){const{api:a}=X(),i=re().memberEntries,o=Z(()=>a&&i.data?a.query.Society.Votes.getValues(i.data.map(({accountId:t})=>[e,t])):void 0,[a,e,i.data]),r=i.data&&o.data?function(e,t){const n={Approve:[],Reject:[],Skeptic:[]};return t.forEach((t,a)=>{t&&n[t.approve?"Approve":"Reject"].push(e[a])}),n}(i.data.map(({accountId:e})=>e),o.data):null;return(0,q.jsx)(Vt,{accountId:e,show:t,onClose:n,title:"Candidate",children:i.error||o.error?(0,q.jsx)(Bt,{error:i.error??o.error,onRetry:()=>{i.refetch(),o.refetch()}}):r?(0,q.jsx)(Mo,{votes:r}):(0,q.jsx)(Ht,{})})}function Mo({votes:e}){return(0,q.jsx)(q.Fragment,{children:Object.entries(e).map(([e,t])=>0===t.length?null:(0,q.jsx)(So,{type:e,memberIds:t},e))})}function So({type:e,memberIds:t}){return(0,q.jsxs)("div",{className:"mt-4",children:[(0,q.jsxs)("h4",{children:[e,"s"]}),t.map(e=>(0,q.jsxs)("div",{className:"mb-2 ms-2",children:[(0,q.jsx)(Ie,{value:e,size:22,theme:"polkadot",className:"me-2"}),(0,q.jsx)(me,{accountId:e})]},e))]})}var Po=n(8664);function Co({drop:e,disabled:t,onStatusChange:n,handleUpdate:i,...o}){const{api:r}=X(),{txCreator:s,isSignerLoading:l}=ai(),[c,u]=(0,a.useState)(!1),h=e=>{u("loading"===e.status),n(e),"success"===e.status&&i()};return c||l?(0,q.jsx)("div",{className:"mx-2",children:(0,q.jsx)(Ht,{center:!1,small:!0})}):(0,q.jsx)(Po.A,{placement:"top",overlay:(0,q.jsx)(ze.A,{id:"button-tooltip",children:"This candidate can be dropped, this action will remove the candidate from the list."}),children:(0,q.jsx)(d.A,{disabled:t||!s,variant:"link",onClick:async()=>{r&&await Ui(r.tx.Society.drop_candidate({candidate:e.accountId}),s,{label:"Drop candidate",successText:"Candidate dropped",onStatusChange:h})},size:"sm",className:"p-2",...o,children:(0,q.jsx)($o,{size:20})})})}const $o=(0,l.I4)(j.QhV)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.white};
  }
`;function zo({icon:e,loading:t,...n}){return t?(0,q.jsx)("div",{className:"mx-2",children:(0,q.jsx)(Ht,{center:!0,small:!0})}):(0,q.jsx)(Io,{"aria-label":"approve"===e?"Approve":"Reject",variant:"link",size:"sm",...n,children:"approve"===e?(0,q.jsx)(No,{size:20}):(0,q.jsx)(Fo,{size:20})})}const Io=(0,l.I4)(d.A)`
  display: inline-grid;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  place-items: center;
  background: transparent;
  box-shadow: none;
  line-height: 1;
  vertical-align: middle;

  svg {
    display: block;
  }

  &:hover,
  &:focus,
  &:active {
    border: 0;
    background: transparent !important;
    box-shadow: none !important;
  }
`,No=(0,l.I4)(j.gb0)`
  flex-shrink: 0;

  & path {
    fill: ${e=>e.theme.colors.success};
  }
`,Fo=(0,l.I4)(j.b7w)`
  flex-shrink: 0;

  & path {
    fill: ${e=>e.theme.colors.danger};
  }
`;function To({vote:e,disabled:t,onStatusChange:n,icon:i,handleUpdate:o,...r}){const{api:s}=X(),{txCreator:l,isSignerLoading:c}=ai(),[d,u]=(0,a.useState)(!1),h=e=>{u("loading"===e.status),n(e),"success"===e.status&&o?.()};return(0,q.jsx)(zo,{disabled:t||c||!l,loading:d||c,icon:i,onClick:async()=>{if(!s)return;const t="candidate"===e.type?s.tx.Society.vote({candidate:N.Id(e.accountId),approve:e.approve}):s.tx.Society.defender_vote({approve:e.approve});await Ui(t,l,{label:`${e.approve?"Approve":"Reject"} ${e.type}`,successText:(e.approve?"Approval":"Rejection")+" vote sent",onStatusChange:h})},...r})}const Lo=(0,l.Ay)(Lt.A)`
  &:hover {
    cursor: pointer;
  }
`,_o=({activeAccount:e,candidates:t,handleUpdate:n})=>{const{api:i}=X(),{level:o,isLevelLoading:r,isSignerLoading:s}=ai(),[l,c]=(0,a.useState)(null),[d,u]=(0,a.useState)(!1),[h,p]=(0,a.useState)(!1),m=J(()=>i?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,k.F)((e,t)=>e.value===t.value)),[i]),f=Z(()=>i&&e?i.query.Society.Votes.getValues(t.map(({accountId:t})=>[t,e.address])):void 0,[i,e,t]),g=m.data?.value??0,x=f.data??[],v=({status:e})=>{p("loading"===e),"success"===e&&f.refetch()},b=t=>St(e?.address,t.accountId),w=e=>e.tally.rejections>=Math.max(2*e.tally.approvals,1)&&g>e.round+1,j=e=>{c(e),u(!0)};return e&&(r||s)||m.isLoading||f.isLoading?(0,q.jsx)(Ht,{}):0===t.length?(0,q.jsx)(q.Fragment,{children:"No candidates"}):(0,q.jsxs)("div",{"data-test":"candidates-list",children:[l&&(0,q.jsx)("div",{"data-test":"candidate-detail-panel",children:(0,q.jsx)(Ao,{candidateId:l,show:d,onClose:()=>u(!1)})}),(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,children:"#"}),(0,q.jsx)(Lt.A,{lg:2,children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:1,className:"d-none d-lg-inline",children:"Bid Kind"}),(0,q.jsx)(Lt.A,{lg:2,children:"Amount"}),(0,q.jsx)(Lt.A,{lg:3,children:"Tally"}),(0,q.jsx)(Lt.A,{lg:2,children:"cyborg"===o&&"Vote"}),(0,q.jsx)(Lt.A,{lg:1,children:"Status"})]}),t.map((t,a)=>(0,q.jsxs)(Do,{className:"text-center",$isOwner:b(t),"data-test":`candidate-row-${t.accountId}`,children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:t.accountId,size:32,theme:"polkadot"})}),(0,q.jsx)(Lo,{lg:2,className:"text-truncate",role:"button",tabIndex:0,onClick:()=>j(t.accountId),onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),j(t.accountId))},children:(0,q.jsx)(me,{accountId:t.accountId})}),(0,q.jsx)(Lt.A,{lg:1,className:"d-none d-lg-inline",children:"Deposit"===t.kindType?"Deposit":"Vouch"}),(0,q.jsx)(Lt.A,{lg:2,children:(0,q.jsx)(Xi,{balance:t.bid})}),(0,q.jsxs)(Lt.A,{lg:3,"data-test":`vote-tally-${t.accountId}`,children:[t.tally.approvals," approvals and ",t.tally.rejections," rejections"]}),(0,q.jsxs)(Lt.A,{lg:2,className:"d-flex align-items-center justify-content-center",children:["cyborg"===o&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(To,{disabled:h,onStatusChange:v,vote:{approve:!0,voterAccount:e,accountId:t.accountId,type:"candidate"},icon:"approve",handleUpdate:n,"data-test":`candidate-approve-button-${t.accountId}`}),(0,q.jsx)(To,{disabled:h,onStatusChange:v,vote:{approve:!1,voterAccount:e,accountId:t.accountId,type:"candidate"},icon:"reject",handleUpdate:n,"data-test":`candidate-reject-button-${t.accountId}`})]}),w(t)&&(0,q.jsx)(Co,{disabled:h,onStatusChange:v,drop:{callerAccount:e,accountId:t.accountId},handleUpdate:n,"data-test":`candidate-drop-button-${t.accountId}`})]}),(0,q.jsxs)(Lt.A,{lg:1,className:"d-flex align-items-center justify-content-center",children:[x[a]&&(0,q.jsx)(y.A,{bg:"secondary",text:"black","data-test":`candidate-voted-badge-${t.accountId}`,children:"Voted"}),b(t)&&(0,q.jsx)(y.A,{bg:"primary",children:"You"})]})]},t.accountId))]})},Do=(0,l.Ay)(xi)`
  background-color: ${e=>e.$isOwner?"#73003d":""};
  border: ${e=>e.$isOwner?"2px solid #E6007A":""};
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;function Eo(e){return e.map(({accountId:e,candidate:t})=>({accountId:e,round:t.round,kindType:t.kind.type,bid:t.bid,tally:t.tally,skepticStruck:t.skeptic_struck}))}const Ro=(e,t)=>e.isDefender!==t.isDefender?e.isDefender?-1:1:e.isSkeptic!==t.isSkeptic?e.isSkeptic?-1:1:e.isHead!==t.isHead?e.isHead?-1:1:e.isFounder!==t.isFounder?e.isFounder?-1:1:e.rank>0!==t.rank>0?e.rank>0?-1:1:e.isDefenderVoter!==t.isDefenderVoter?e.isDefenderVoter?-1:1:0;function Bo(e,t,n){return e.map(e=>({accountId:e.accountId,hasPayouts:e.payouts.length>0,hasStrikes:e.strikes>0,isDefender:St(e.accountId,t?.defender),isDefenderVoter:e.isDefenderVoter,isFounder:St(e.accountId,t?.founder),isHead:St(e.accountId,t?.head),isSkeptic:St(e.accountId,t?.skeptic),isSuspended:e.isSuspended,isWarned:!e.isSuspended&&e.strikes>n,payouts:e.payouts,strikes:e.strikes,strikesCount:e.strikes,vouching:e.vouching?{isBanned:"Banned"===e.vouching.type,isVouching:"Vouching"===e.vouching.type}:void 0,vote:e.vote,rank:e.rank})).sort(Ro)}function Ho(e,t,n){const a=Bo(e,t,n),i=new Map(e.map(e=>[e.accountId,e]));return a.map(e=>{const t=i.get(e.accountId),n=t?.payouts??[],a=n.length>0?Math.max(...n.map(([e])=>e)):0,o=n.reduce((e,[,t])=>e+t,0n);return{...e,extendedPayouts:{block:a,pending:o,paid:t?.paid??0n}}}).sort((e,t)=>(0===e.extendedPayouts.block?Number.MAX_SAFE_INTEGER:e.extendedPayouts.block)-(0===t.extendedPayouts.block?Number.MAX_SAFE_INTEGER:t.extendedPayouts.block)||Number(t.extendedPayouts.pending-e.extendedPayouts.pending)||Number(t.extendedPayouts.paid-e.extendedPayouts.paid))}const Wo=()=>{const{activeAccount:e}=ai(),t=re().candidates,n=t.data?Eo(t.data):null;return t.error?(0,q.jsx)(Bt,{error:t.error,onRetry:t.refetch}):null===n?(0,q.jsx)(Ht,{}):(0,q.jsx)(_o,{activeAccount:e,candidates:n,handleUpdate:()=>{}})},qo=({totals:e,loading:t=!1})=>{const[n,i]=(0,a.useState)(!1),r=(0,o.zy)();return(0,a.useLayoutEffect)(()=>{i(r.pathname.startsWith("/explore/poi"))},[r]),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(Oo,{defaultActiveKey:"/explore/bidders",className:n?"py-2 mt-4":"py-2 my-4",children:[(0,q.jsx)(Vo,{children:(0,q.jsxs)(to.A.Link,{as:Ii,to:"/explore/bidders",children:["Bidders ",t?(0,q.jsx)(Ht,{center:!1,small:!0}):`(${e.bidders})`]})}),(0,q.jsx)(Vo,{children:(0,q.jsxs)(to.A.Link,{as:Ii,to:"/explore/candidates",children:["Candidates ",t?(0,q.jsx)(Ht,{center:!1,small:!0}):`(${e.candidates})`]})}),(0,q.jsx)(Vo,{children:(0,q.jsxs)(to.A.Link,{as:Ii,to:"/explore/members",children:["Members ",t?(0,q.jsx)(Ht,{center:!1,small:!0}):`(${e.members}/${e.maxMembers})`]})}),(0,q.jsx)(Vo,{children:(0,q.jsxs)(to.A.Link,{as:Ii,to:"/explore/suspended",children:["Suspended Members ",t?(0,q.jsx)(Ht,{center:!1,small:!0}):`(${e.suspendedMembers})`]})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/poi",children:"Proof of Ink"})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/payouts",children:"Payouts"})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/profile",children:"Profile"})})]}),n&&(0,q.jsxs)(Oo,{defaultActiveKey:"/explore/poi/examples",className:"py-2 mb-4",children:[(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/poi/examples",children:"Examples"})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/poi/rules",children:"Rules"})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/poi/gallery",children:"Gallery"})}),(0,q.jsx)(Vo,{children:(0,q.jsx)(to.A.Link,{as:Ii,to:"/explore/poi/next-head",children:"Next Head"})})]})]})},Oo=(0,l.Ay)(to.A)`
  border-bottom: 1px solid ${e=>e.theme.colors.darkGrey};
  border-top: 1px solid ${e=>e.theme.colors.darkGrey};

  @media (max-width: 991.98px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Vo=(0,l.Ay)(to.A.Item)`
  min-width: 0;

  .spinner-border {
    display: inline-block;
    width: 0.8rem;
    height: 0.8rem;
  }
  .nav-link {
    color: ${e=>e.theme.colors.lightGrey};
    display: flex;
    min-height: 44px;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    overflow-wrap: anywhere;
  }

  @media (hover: hover) and (pointer: fine) {
    .nav-link:hover {
      color: ${e=>e.theme.colors.white};
      background: ${e=>e.theme.colors.darkGrey};
    }
  }

  .nav-link:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.secondary};
    outline-offset: -2px;
  }

  .nav-link.active {
    color: ${e=>e.theme.colors.white};
  }
`;function Go(){const{api:e}=X(),t=ro(),n=J(()=>e?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,k.F)((e,t)=>e.value===t.value)),[e]);return(0,q.jsxs)(Yo,{"aria-label":"Society periods",children:[(0,q.jsxs)(Xo,{children:[(0,q.jsxs)("span",{"data-test":"dashboard-round",children:["ROUND ",(0,q.jsx)(Ko,{children:n.data?.value??"\u2014"})]}),(0,q.jsx)(Ii,{to:"/guide",children:"Cyborg guide"})]}),t?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Uo,{title:t.isVoting?"Voting Period":"Claim Period",info:t.isVoting?t.voting:t.claim}),(0,q.jsx)(Uo,{title:"Challenge Period",info:t.challenge})]}):(0,q.jsx)("span",{role:"status",children:"Loading periods\u2026"})]})}function Uo({title:e,info:t}){const n=(({days:e,hours:t,minutes:n,seconds:a})=>`${e}d ${t}h ${n}m ${a}s`)(t.time);return(0,q.jsxs)("div",{children:[(0,q.jsxs)(Xo,{children:[(0,q.jsx)("span",{children:e}),(0,q.jsxs)(Qo,{children:[n," remaining"]})]}),(0,q.jsx)(Zo,{role:"progressbar","aria-label":`${e} progress`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(t.percentageDone),"aria-valuetext":`${n} remaining`,children:(0,q.jsx)(Jo,{$percentage:t.percentageDone})})]})}const Yo=l.Ay.section`
  min-width: 0;
  display: grid;
  gap: 12px;
  margin: 20px 0;
  color: ${e=>e.theme.colors.white};
  font-size: 0.875rem;

  a { color: ${e=>e.theme.colors.secondary}; }
`,Xo=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
`,Ko=l.Ay.strong`
  color: ${e=>e.theme.colors.secondary};
`,Qo=l.Ay.span`
  color: ${e=>e.theme.colors.grey};
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
`,Zo=l.Ay.div`
  height: 8px;
  margin-top: 4px;
  overflow: hidden;
  border-radius: 3px;
  background: ${e=>e.theme.colors.darkGrey};
`,Jo=l.Ay.div`
  width: ${e=>e.$percentage}%;
  height: 100%;
  border-radius: inherit;
  background: ${e=>e.theme.colors.secondary};
  transition: width 300ms ease;
`,er=()=>{const{api:e}=X(),{activeAccount:t}=ai(),{bids:n,candidates:i,memberSnapshots:o,info:r,totals:s}=re(),{graceStrikes:l,maxCandidateIntake:c,periodSpend:d}=pi(),h=J(()=>e?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,k.F)((e,t)=>e.value===t.value)),[e]),p=(0,a.useMemo)(()=>n.data?.map(Ki)??null,[n.data]),m=(0,a.useMemo)(()=>i.data?Eo(i.data):null,[i.data]),f=Z(()=>e&&t&&m?e.query.Society.Votes.getValues(m.map(({accountId:e})=>[e,t.address])):void 0,[e,t,m]),g=r.data?.head,x=g?.toString(),v=Z(()=>e&&g?Ft(e,g):void 0,[e,x]),[b,w]=(0,a.useState)(!1),A=(0,a.useMemo)(()=>o.data?Bo(o.data,r.data??null,l):null,[o.data,r.data,l]),M=(0,a.useMemo)(()=>(A??[]).reduce((e,t)=>(t.vote&&(t.vote.approve?e.approvals++:e.rejections++),e),{approvals:0,rejections:0}),[A]),S=Boolean(t&&o.data?.some(e=>e.isDefenderVoter&&St(e.accountId,t.address))),P=(0,a.useMemo)(()=>{if(!r.data)return null;return[{accountId:r.data.defender,label:"Defender",tone:"pink",showVotes:!0},{accountId:r.data.defenderSkeptic,label:"Defender Skeptic",tone:"yellow",showVotes:!1,warning:"If they don't vote for the Defender, they become the Defender next round."},{accountId:r.data.skeptic,label:"Candidate Skeptic",tone:"yellow",showVotes:!1}].flatMap(e=>e.accountId?[{...e,accountId:e.accountId}]:[])},[r.data]),C=(r.data?.pot??0n)+d,$=Math.max(0,(r.data?.parameters?.max_members??0)-(s.data?.members??0)),z=(0,a.useMemo)(()=>function(e,t,n){const a=new Set;let i=0n;for(const o of e){i+=o.value;const e=0n!==o.value||0===a.size;a.size<n&&e&&i<=t&&a.add(o.who)}return a}(p??[],C,Math.min(c,$)),[p,C,c,$]),I=({status:e})=>{w("loading"===e),"success"===e&&f.refetch()};return(0,q.jsxs)(cr,{"data-test":"explore-dashboard",children:[(0,q.jsxs)(dr,{children:[(0,q.jsx)(ur,{children:"ROUND OVERVIEW"}),(0,q.jsx)(Go,{})]}),(0,q.jsxs)(hr,{children:[(0,q.jsxs)(pr,{$area:"pot","data-test":"dashboard-pot",children:[(0,q.jsxs)(gr,{children:[(0,q.jsx)(xr,{children:"Pot"}),(0,q.jsxs)(vr,{to:"/explore/bidders",children:["Place bid ",(0,q.jsx)(j.X6T,{"aria-hidden":"true"})]})]}),(0,q.jsx)(br,{children:(0,q.jsxs)(yr,{children:[(0,q.jsxs)(wr,{children:[(0,q.jsx)(jr,{children:"Current"}),(0,q.jsxs)(Sr,{children:[(0,q.jsx)(kr,{children:r.isLoading?(0,q.jsx)(u.A,{animation:"border",size:"sm"}):(0,q.jsx)(Xi,{balance:r.data?.pot,withCurrency:!1})}),(0,q.jsx)(Mr,{children:"KSM"})]})]}),(0,q.jsxs)(wr,{children:[(0,q.jsx)(jr,{children:"Next Update"}),(0,q.jsxs)(Sr,{children:[(0,q.jsx)(Ar,{children:r.isLoading?(0,q.jsx)(u.A,{animation:"border",size:"sm"}):(0,q.jsx)(Xi,{balance:C,withCurrency:!1})}),(0,q.jsx)(Mr,{children:"KSM"})]})]})]})})]}),(0,q.jsxs)(pr,{$area:"bidders","data-test":"dashboard-bidders",children:[(0,q.jsx)(tr,{title:`Bidders (${s.data?.bidders??0})`,to:"/explore/bidders",label:"View all"}),(0,q.jsx)(Pr,{children:null===p?(0,q.jsx)(lr,{}):p.length?p.slice(0,3).map(e=>(0,q.jsx)(ir,{bid:e,willFit:z.has(e.who)},e.who)):(0,q.jsx)(Kr,{children:"No bidders yet"})})]}),(0,q.jsxs)(fr,{children:[(0,q.jsxs)(pr,{$area:"candidates","data-test":"dashboard-candidates",children:[(0,q.jsx)(tr,{title:`Candidates (${s.data?.candidates??0})`,to:"/explore/candidates",label:"View all"}),(0,q.jsx)(Pr,{children:null===m?(0,q.jsx)(lr,{}):m.length?m.map((e,t)=>(0,q.jsx)(rr,{candidate:e,currentRound:h.data?.value??0,disabledVote:b,handleUpdate:i.refetch,onVoteStatusChange:I,voted:Boolean(f.data?.[t])},e.accountId)):(0,q.jsx)(Kr,{children:"No candidates this round"})})]}),(0,q.jsxs)(pr,{$area:"proof","data-test":"dashboard-proof-of-ink",children:[(0,q.jsx)(tr,{title:"Proof of Ink Examples",to:"/explore/poi/examples",label:"Generate"}),(0,q.jsx)(Pr,{children:r.isLoading?(0,q.jsx)(lr,{}):g?(0,q.jsxs)(zr,{children:[(0,q.jsxs)(Ir,{children:[(0,q.jsx)(nr,{accountId:g}),(0,q.jsx)(Fr,{"data-test":"society-head-index",children:v.isLoading?null:v.error?"(index unavailable)":v.data?(0,q.jsxs)(q.Fragment,{children:["Index: ",v.data]}):"(index not set)"})]}),(0,q.jsxs)(Nr,{children:[!v.isLoading&&!v.error&&!v.data&&(0,q.jsx)(Po.A,{placement:"top",overlay:(0,q.jsx)(ze.A,{id:"society-head-index-warning-tooltip",children:"The Society Head has not set up an index yet."}),children:(0,q.jsx)(Lr,{"aria-label":"The Society Head has not set up an index yet.","data-test":"society-head-index-warning",type:"button",children:(0,q.jsx)(j.Ddf,{"aria-hidden":"true"})})}),(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"p-2","data-test":"society-head-badge",children:"Society Head"})]})]}):(0,q.jsx)(Kr,{children:"(head not set)"})})]})]}),(0,q.jsxs)(mr,{children:[(0,q.jsxs)(pr,{$area:"members","data-test":"dashboard-members",children:[(0,q.jsx)(tr,{title:`Members (${s.data?.members??0})`,to:"/explore/members",label:"View all"}),(0,q.jsx)(Pr,{children:null===P?(0,q.jsx)(lr,{}):P.length?P.map(e=>(0,q.jsx)(sr,{disabledVote:b,member:e,onVoteStatusChange:I,tally:M,voted:e.showVotes&&S},e.accountId)):(0,q.jsx)(Kr,{children:"No members yet"})})]}),(0,q.jsx)(pr,{$area:"suspended","data-test":"dashboard-suspended",children:(0,q.jsx)(tr,{title:`Suspended Members (${s.data?.suspendedMembers??0})`,to:"/explore/suspended",label:"View all"})})]})]})]})},tr=({title:e,to:t,label:n})=>(0,q.jsxs)(gr,{children:[(0,q.jsx)(xr,{children:e}),(0,q.jsxs)(vr,{to:t,children:[n," ",(0,q.jsx)(j.X6T,{"aria-hidden":"true"})]})]}),nr=({accountId:e,size:t=28})=>(0,q.jsxs)(Br,{children:[(0,q.jsx)(Ie,{value:e,size:t,theme:"polkadot"}),(0,q.jsx)(Hr,{title:e.toString(),children:(0,q.jsx)(me,{accountId:e,truncateLength:13})})]}),ar=({accountId:e,children:t})=>(0,q.jsxs)(Tr,{children:[(0,q.jsx)(nr,{accountId:e}),(0,q.jsxs)(_r,{children:[(0,q.jsx)(Dr,{"aria-hidden":"true"}),t]})]}),ir=({bid:e,willFit:t})=>(0,q.jsxs)(Cr,{children:[(0,q.jsx)(nr,{accountId:e.who}),(0,q.jsx)(Wr,{$willFit:t,children:(0,q.jsx)(Xi,{balance:e.value})})]}),or=({approvals:e,rejections:t})=>(0,q.jsxs)(Gr,{children:[(0,q.jsxs)("span",{children:[(0,q.jsx)(j.U2A,{"aria-label":"Approvals"})," ",e]}),(0,q.jsxs)("span",{children:[(0,q.jsx)(j.rYl,{"aria-label":"Rejections"})," ",t]})]}),rr=({candidate:e,currentRound:t,disabledVote:n,handleUpdate:a,onVoteStatusChange:i,voted:o})=>{const{activeAccount:r,level:s}=ai(),l=e.tally.rejections>=Math.max(2*e.tally.approvals,1)&&t>e.round+1;return(0,q.jsxs)($r,{children:[(0,q.jsxs)(ar,{accountId:e.accountId,children:["cyborg"===s?(0,q.jsxs)(Er,{children:[(0,q.jsxs)(Rr,{children:[(0,q.jsx)(To,{disabled:n,onStatusChange:i,vote:{approve:!0,voterAccount:r,accountId:e.accountId,type:"candidate"},icon:"approve",handleUpdate:a,"data-test":`candidate-approve-button-${e.accountId}`}),(0,q.jsx)("span",{children:e.tally.approvals})]}),(0,q.jsxs)(Rr,{children:[(0,q.jsx)(To,{disabled:n,onStatusChange:i,vote:{approve:!1,voterAccount:r,accountId:e.accountId,type:"candidate"},icon:"reject",handleUpdate:a,"data-test":`candidate-reject-button-${e.accountId}`}),(0,q.jsx)("span",{children:e.tally.rejections})]})]}):(0,q.jsx)(or,{approvals:e.tally.approvals,rejections:e.tally.rejections}),o&&(0,q.jsx)(y.A,{bg:"secondary",text:"black","data-test":`candidate-voted-badge-${e.accountId}`,children:"Voted"}),St(r?.address,e.accountId)&&(0,q.jsx)(y.A,{bg:"primary",children:"You"})]}),(0,q.jsxs)(qr,{$isDroppable:l,children:[(0,q.jsx)("span",{children:"Entry Round"}),(0,q.jsxs)(Or,{children:[(0,q.jsx)("strong",{children:e.round}),l&&(0,q.jsx)(Vr,{children:(0,q.jsx)(Co,{className:"p-0",disabled:n,onStatusChange:i,drop:{callerAccount:r,accountId:e.accountId},handleUpdate:a,"data-test":`candidate-drop-button-${e.accountId}`})})]})]})]})},sr=({disabledVote:e,member:t,onVoteStatusChange:n,tally:a,voted:i})=>{const{activeAccount:o,level:r}=ai();return(0,q.jsxs)($r,{children:[t.showVotes?(0,q.jsxs)(ar,{accountId:t.accountId,children:["cyborg"===r?(0,q.jsxs)(Er,{children:[(0,q.jsxs)(Rr,{children:[(0,q.jsx)(To,{disabled:e,onStatusChange:n,vote:{approve:!0,voterAccount:o,accountId:t.accountId,type:"defender"},icon:"approve","data-test":"defender-approve-button"}),(0,q.jsx)("span",{children:a.approvals})]}),(0,q.jsxs)(Rr,{children:[(0,q.jsx)(To,{disabled:e,onStatusChange:n,vote:{approve:!1,voterAccount:o,accountId:t.accountId,type:"defender"},icon:"reject","data-test":"defender-reject-button"}),(0,q.jsx)("span",{children:a.rejections})]})]}):(0,q.jsx)(or,{approvals:a.approvals,rejections:a.rejections}),i&&(0,q.jsx)(y.A,{bg:"secondary",text:"black",children:"Voted"})]}):(0,q.jsx)(nr,{accountId:t.accountId}),(0,q.jsxs)(Ur,{children:[t.warning&&(0,q.jsx)(Po.A,{placement:"top",overlay:(0,q.jsx)(ze.A,{id:"defender-skeptic-warning-tooltip",children:t.warning}),children:(0,q.jsx)(Lr,{"aria-label":t.warning,"data-test":"defender-skeptic-warning",type:"button",children:(0,q.jsx)(j.Ddf,{"aria-hidden":"true"})})}),(0,q.jsx)(Yr,{pill:!0,className:"p-2",$tone:t.tone,children:t.label})]})]})},lr=({compact:e=!1})=>(0,q.jsx)(Xr,{$compact:e,children:(0,q.jsx)(u.A,{animation:"border",size:"sm"})}),cr=l.Ay.main`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0 72px;

  @media (max-width: 991.98px) {
    padding: 30px 0 48px;
  }
`,dr=l.Ay.header`
  display: grid;
  padding-bottom: 22px;
  border-bottom: 2px solid #495057;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  align-items: end;

  @media (max-width: 991.98px) {
    padding: 0 0 12px;
    grid-template-columns: 1fr;
    gap: 24px;
  }
`,ur=l.Ay.h1`
  grid-column: 1 / span 2;
  margin: 0;
  font-size: clamp(2rem, 3vw, 2.5rem);
  line-height: 1;

  @media (max-width: 991.98px) {
    grid-column: 1;
    font-size: 1.55rem;
    text-align: center;
  }
`,hr=l.Ay.div`
  display: grid;
  margin-top: 24px;
  grid-template-areas:
    'pot center right'
    'bidders center right';
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  align-items: start;

  @media (max-width: 991.98px) {
    margin-top: 20px;
    grid-template-areas:
      'pot'
      'bidders'
      'center'
      'right';
    grid-template-columns: 1fr;
    gap: 14px;
  }
`,pr=l.Ay.section`
  grid-area: ${e=>e.$area};
  overflow: hidden;
  border: 1px solid #495057;
  border-radius: 8px;
  background: #212529;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.22);
`,mr=l.Ay.div`
  display: flex;
  grid-area: right;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 991.98px) {
    gap: 14px;
  }
`,fr=(0,l.Ay)(mr)`
  grid-area: center;
`,gr=l.Ay.header`
  display: flex;
  min-height: 56px;
  padding: 0 16px;
  align-items: center;
  justify-content: space-between;
  background: #343a40;

  @media (max-width: 991.98px) {
    min-height: 48px;
    padding: 0 12px;
  }
`,xr=l.Ay.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 400;

  @media (max-width: 991.98px) {
    font-size: 0.9rem;
  }
`,vr=(0,l.Ay)(Ii)`
  display: inline-flex;
  gap: 12px;
  align-items: center;
  color: #e4e5e6;
  font-size: 0.92rem;
  white-space: nowrap;

  svg { font-size: 0.8rem; }
`,br=l.Ay.div`
  padding: 16px;

  @media (max-width: 991.98px) {
    padding: 12px;
  }
`,yr=l.Ay.div`
  display: grid;
  margin-bottom: 6px;
  grid-template-columns: 1fr 1fr;
`,wr=l.Ay.div`
  display: grid;
  min-width: 0;
  padding: 2px 10px 0;
  gap: 4px;
  text-align: center;

  &:first-child { border-right: 2px solid #343a40; }
`,jr=l.Ay.span`
  color: #e1e3e5;
  font-size: 0.9rem;
`,kr=l.Ay.strong`
  color: #fff;
  font-size: clamp(1.25rem, 1.8vw, 1.65rem);
  line-height: 1.25;
`,Ar=(0,l.Ay)(kr)`
  color: #01ffff;
`,Mr=l.Ay.span`
  color: #ced4da;
  font-size: 0.72rem;
`,Sr=l.Ay.div`
  display: flex;
  min-width: 0;
  gap: 6px;
  align-items: baseline;
  justify-content: center;
  white-space: nowrap;
`,Pr=l.Ay.div`
  display: flex;
  flex-direction: column;
`,Cr=l.Ay.div`
  display: grid;
  min-height: 60px;
  padding: 10px 14px;
  border-top: 1px solid #495057;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 12px;
  align-items: center;

  &:first-child { border-top: 0; }

  @media (max-width: 1199.98px) {
    padding: 10px;
    gap: 8px;
  }

  @media (max-width: 991.98px) {
    min-height: 60px;
  }
`,$r=(0,l.Ay)(Cr)`
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
`,zr=(0,l.Ay)(Cr)`
  grid-template-columns: minmax(0, 1fr) auto;
`,Ir=l.Ay.div`
  display: grid;
  min-width: 0;
  gap: 5px;
`,Nr=l.Ay.div`
  display: flex;
  gap: 3px;
  align-items: center;
`,Fr=l.Ay.span`
  margin-left: 36px;
  color: #ced4da;
  font-size: 0.74rem;
  white-space: nowrap;
`,Tr=l.Ay.div`
  display: grid;
  min-width: 0;
  gap: 5px;
`,Lr=l.Ay.button`
  display: inline-grid;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  place-items: center;
  background: transparent;
  color: #ffc629;
  line-height: 1;

  svg {
    display: block;
  }

  &:hover,
  &:focus-visible {
    color: #ffda68;
  }
`,_r=l.Ay.div`
  display: flex;
  min-width: 0;
  margin-left: 13px;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
`,Dr=l.Ay.span`
  position: relative;
  flex: 0 0 auto;
  width: 14px;
  height: 9px;
  margin-top: -5px;
  border-bottom: 1px solid #6c757d;
  border-left: 1px solid #6c757d;

  &::after {
    position: absolute;
    right: -1px;
    bottom: -3px;
    width: 5px;
    height: 5px;
    border-top: 1px solid #6c757d;
    border-right: 1px solid #6c757d;
    content: '';
    transform: rotate(45deg);
  }
`,Er=l.Ay.div`
  display: flex;
  gap: 9px;
  align-items: center;

  .btn {
    width: 22px;
    height: 22px;
    padding: 0;
  }
`,Rr=l.Ay.span`
  display: grid;
  grid-template-columns: 22px auto;
  gap: 5px;
  align-items: center;
  color: #e1e3e5;
  font-size: 0.82rem;
  line-height: 1;
`,Br=l.Ay.div`
  display: flex;
  min-width: 0;
  gap: 8px;
  align-items: center;

  > div, > svg { flex: 0 0 auto; }
`,Hr=l.Ay.div`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  > div {
    min-width: 0;
    overflow: hidden;
    justify-content: flex-start !important;
    text-overflow: ellipsis;
  }
`,Wr=l.Ay.span`
  color: ${e=>e.$willFit?"#01ffff":"#fff"};
  font-size: 0.84rem;
  white-space: nowrap;

  * { color: inherit; }
`,qr=l.Ay.span`
  display: grid;
  gap: 2px;
  justify-items: center;
  color: #fff;
  font-size: 0.66rem;
  line-height: 1.1;
  white-space: nowrap;

  span,
  strong {
    color: inherit;
  }

  strong {
    color: ${e=>e.$isDroppable?"#ff168f":"#fff"};
    font-size: 0.7rem;
    font-weight: 600;
  }
`,Or=l.Ay.span`
  display: flex;
  min-height: 20px;
  gap: 4px;
  align-items: center;
  justify-content: center;
`,Vr=l.Ay.span`
  display: inline-grid;
  place-items: center;

  .btn {
    display: inline-grid;
    width: 18px;
    height: 18px;
    place-items: center;
    line-height: 1;
  }

  svg {
    display: block;
    width: 14px;
    height: 14px;
  }
`,Gr=l.Ay.div`
  display: flex;
  gap: 9px;
  font-size: 0.82rem;

  span { display: flex; gap: 7px; align-items: center; color: #e1e3e5; line-height: 1; }
  svg { display: block; }
  span:first-child svg { color: ${e=>e.theme.colors.success}; }
  span:last-child svg { color: ${e=>e.theme.colors.danger}; }
`,Ur=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  align-items: center;
  justify-content: center;
`,Yr=(0,l.Ay)(y.A)`
  background-color: ${e=>"pink"===e.$tone?e.theme.colors.primary:"#ffc629"} !important;
  color: ${e=>"yellow"===e.$tone?e.theme.colors.black:e.theme.colors.white} !important;
  white-space: nowrap;
`,Xr=l.Ay.div`
  display: grid;
  min-height: ${e=>e.$compact?"34px":"72px"};
  place-items: center;
`,Kr=l.Ay.div`
  min-height: 72px;
  padding: 24px 16px;
  color: #adb5bd;
  text-align: center;
`,Qr=({accountId:e,callback:t,api:n})=>{const{api:i}=X(),o=Z(()=>i?Ft(i,e):void 0,[i,e]).data??"";return(0,a.useEffect)(()=>{o&&t?.(o)},[t,o]),(0,q.jsx)(q.Fragment,{children:o})},Zr=(0,l.Ay)(xi)`
  background-color: ${e=>e.$isDefender?e.theme.colors.black:""};
  border: ${e=>e.$isDefender?`2px solid ${e.theme.colors.secondary}`:""};
  @media (max-width: 991.98px) {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    align-items: center;
    gap: 8px 0;
    padding: 12px 0;
    margin-inline: 0;
    line-height: 1.5;

    > * {
      min-width: 0;
      width: 100%;
    }

    > :first-child {
      grid-row: span 2;
    }

    > :nth-child(n + 4) {
      grid-column: 1 / -1;
    }

    .badge {
      margin-block: 4px;
    }
  }
`,Jr=({members:e,activeAccount:t,handleUpdate:n})=>{const{level:i,isLevelLoading:o,isSignerLoading:r}=ai(),[s,l]=(0,a.useState)(!1),[c,d]=(0,a.useState)(!1),[u,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(!1);(0,a.useEffect)(()=>{l(e.some(e=>e.isDefenderVoter&&St(e.accountId,t?.address)))},[e,t]);const f=({status:e})=>d("loading"===e);return t&&(o||r)?(0,q.jsx)(Ht,{}):0===e.length?(0,q.jsx)(q.Fragment,{children:"No members"}):(0,q.jsxs)("div",{"data-test":"members-list",children:[u&&(0,q.jsx)("div",{"data-test":"member-detail-panel",children:(0,q.jsx)(Vt,{accountId:u,show:p,onClose:()=>m(!1)})}),(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,children:"#"}),(0,q.jsx)(Lt.A,{lg:3,className:"text-center text-lg-start",children:"Account"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"cyborg"===i&&"Defender Vote"}),(0,q.jsx)(Lt.A,{lg:1,className:"text-center text-lg-start",children:"Strikes"}),(0,q.jsx)(Lt.A,{lg:3})]}),e.map(e=>(0,q.jsxs)(Zr,{$isDefender:e.isDefender,"data-test":`member-row-${e.accountId}`,children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)("button",{type:"button",className:"border-0 bg-transparent p-0","aria-label":`View Proof-of-Ink and account details for ${e.accountId}`,onClick:()=>{h(e.accountId),m(!0)},children:(0,q.jsx)(Ne,{accountId:e.accountId,thumbnail:!0})})}),(0,q.jsx)(Lt.A,{lg:3,className:"text-center text-lg-start text-truncate",role:"button",tabIndex:0,onKeyDown:t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),h(e.accountId),m(!0))},onClick:()=>{h(e.accountId),m(!0)},children:(0,q.jsx)(me,{accountId:e.accountId})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,q.jsx)(Qr,{accountId:e.accountId})}),(0,q.jsx)(Lt.A,{lg:2,className:"d-flex justify-content-lg-start justify-content-center align-items-center py-2 "+(e.isDefender&&"cyborg"===i?"d-inline":"d-none d-lg-inline p-0"),"data-test":e.isDefender?"defender-section":void 0,children:e.isDefender&&"cyborg"===i&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(To,{disabled:c,onStatusChange:f,vote:{approve:!0,voterAccount:t,accountId:e.accountId,type:"defender"},icon:"approve",handleUpdate:n,"data-test":"defender-approve-button"}),(0,q.jsx)(To,{disabled:c,onStatusChange:f,vote:{approve:!1,voterAccount:t,accountId:e.accountId,type:"defender"},icon:"reject",handleUpdate:n,"data-test":"defender-reject-button"})]})}),(0,q.jsx)(Lt.A,{lg:1,className:"text-center text-lg-start","data-test":`member-strikes-${e.accountId}`,children:(0,q.jsxs)("span",{style:{color:e.strikes>5?"red":"white"},children:[e.strikes,(0,q.jsx)("span",{style:{color:e.strikes>5?"red":"white"},className:"d-inline d-lg-none",children:"\xa0strikes"})]})}),(0,q.jsxs)(Lt.A,{lg:3,className:"text-center text-lg-end","data-test":`member-badges-${e.accountId}`,children:[e.isDefender&&(0,q.jsx)(y.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Defender"}),e.isFounder&&(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Founder"}),e.isHead&&(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Society Head"}),e.isSkeptic&&(0,q.jsx)(y.A,{pill:!0,bg:"danger",className:"me-2 p-2",children:"Round Skeptic"}),e.rank>0&&(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Ranked"}),e.isDefender&&s&&(0,q.jsx)(y.A,{bg:"secondary",text:"black",children:"Voted"})]})]},e.accountId))]})},es=()=>{const{activeAccount:e}=ai(),{graceStrikes:t}=pi(),{memberSnapshots:n,info:i}=re(),o=(0,a.useMemo)(()=>n.data&&i.data?Bo(n.data,i.data,t):null,[n.data,i.data,t]),r=n.error??i.error;return r?(0,q.jsx)(Bt,{error:r,onRetry:()=>{n.refetch(),i.refetch()}}):o?(0,q.jsx)(Jr,{members:o,activeAccount:e,handleUpdate:()=>{}}):(0,q.jsx)(Ht,{})};function ts({activeAccount:e,handleUpdate:t,...n}){const{api:i}=X(),{txCreator:o}=ai(),[r,s]=(0,a.useState)(!1),l=({status:e})=>{s("loading"===e),"success"===e&&t()};return r?(0,q.jsx)("span",{className:"mx-2",children:(0,q.jsx)(Ht,{center:!1,small:!0})}):(0,q.jsx)(Po.A,{placement:"top",overlay:(0,q.jsx)(ze.A,{id:"claim-payout-tooltip",children:"Claim your matured payout from the society."}),children:(0,q.jsx)(d.A,{variant:"link",onClick:async()=>{i&&await Ui(i.tx.Society.payout(),o,{label:"Claim payout",successText:"Payout claimed",onStatusChange:l})},size:"sm",className:"p-2",...n,children:(0,q.jsx)(ns,{size:16})})})}const ns=(0,l.I4)(j.OPt)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.white};
  }
`;const as=(0,l.Ay)(xi)`
  background-color: ${e=>e.$isDefender?e.theme.colors.black:""};
  border: ${e=>e.$isDefender?`2px solid ${e.theme.colors.secondary}`:""};
  &:hover {
    cursor: pointer;
  }
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,is=({block:e,latestBlock:t,member:n,activeAccount:i,handleUpdate:o,dataTest:r})=>{const s=null===t?0:e-t,[,l]=function(e=1,t,n=!1){return(0,a.useMemo)(()=>{const t=n?6e3:12e3,a=t*Number(e);return[t,`${a<0?"+":""}${ri(a)}`,oi(Math.abs(a))]},[e,n])}(s,0,!0);return null!==t&&l?s<=0?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(y.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Matured"}),i&&St(i.address,n.accountId)&&(0,q.jsx)(ts,{activeAccount:i,handleUpdate:o,disabled:!1,"data-test":r})]}):(0,q.jsxs)(y.A,{pill:!0,bg:"secondary",text:"black",className:"me-2 p-2",children:["Maturing in ",l]}):(0,q.jsx)(y.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Calculating..."})},os=({members:e,activeAccount:t,handleUpdate:n})=>{const a=mi();return 0===e.length?(0,q.jsx)(q.Fragment,{children:"No members"}):(0,q.jsxs)("div",{"data-test":"payouts-list",children:[(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,children:"#"}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Paid"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Pending"}),(0,q.jsx)(Lt.A,{lg:2})]}),e.map(e=>(0,q.jsxs)(as,{"data-test":`payout-row-${e.accountId}`,children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:e.accountId,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start",children:e.accountId}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start","data-test":`payout-total-${e.accountId}`,children:(0,q.jsx)(Xi,{balance:e.extendedPayouts.paid})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start","data-test":`payout-pending-${e.accountId}`,children:(0,q.jsx)(Xi,{balance:e.extendedPayouts.pending})}),(0,q.jsxs)(Lt.A,{lg:2,className:"text-center text-lg-end","data-test":`payout-maturity-${e.accountId}`,children:[e.isFounder&&(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Founder"}),e.rank>0&&(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Ranked"}),e.hasPayouts&&(0,q.jsx)(is,{block:e.extendedPayouts.block,latestBlock:a,member:e,activeAccount:t,handleUpdate:n,dataTest:`claim-payout-button-${e.accountId}`}),0n===e.extendedPayouts.pending&&e.extendedPayouts.paid>0n&&(0,q.jsx)(y.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Paid"}),!e.hasPayouts&&0n===e.extendedPayouts.paid&&(0,q.jsx)(y.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Paid V1"})]})]},e.accountId))]})},rs=()=>{const{activeAccount:e}=ai(),{graceStrikes:t}=pi(),{memberEntries:n,info:i}=re(),o=function(){const{api:e}=X();return J(()=>e?.query.Society.Payouts.watchEntries({at:"best"}).pipe((0,M.p)(({deltas:e},t)=>0===t||null!==e),(0,A.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,payout:t})))),[e])}(),r=(0,a.useMemo)(()=>{if(n.isLoading||i.isLoading||o.isLoading||!n.data||!i.data||!o.data)return null;const e=new Map(o.data.map(({accountId:e,payout:t})=>[e,t]));return Ho(n.data.map(({accountId:t,member:n})=>{const a=e.get(t);return{accountId:t,rank:n.rank,strikes:n.strikes,vouching:n.vouching,payouts:a?.payouts??[],paid:a?.paid??0n,isDefenderVoter:!1,isSuspended:!1}}),i.data,t)},[n,i,o,t]),s=n.error??i.error??o.error;return s?(0,q.jsx)(Bt,{error:s,onRetry:()=>{n.refetch(),i.refetch(),o.refetch()}}):r?(0,q.jsx)(os,{members:r,activeAccount:e,handleUpdate:o.refetch}):(0,q.jsx)(Ht,{})},ss=300;function ls(e,t,n,a,i){const o=new Path2D("M373.1,126.9c-5.2-4.1-11.4-9.7-22.7-11.1c-10.6-1.4-21.4,5.7-28.7,10.4c-7.3,4.7-21.1,18.5-26.8,22.7 c-5.7,4.2-20.3,8.1-43.8,22.2s-115.7,73.3-115.7,73.3l24,0.3L52.4,299.8h10.7l-15.4,11.7c0,0,13.6,3.6,25-3.6l0,3.3 c0,0,127.4-50.2,152-37.2l-15,4.4c1.3,0,25.5,1.6,25.5,1.6s0.8,15.1,15.4,24.8c14.6,9.6,14.9,14.9,14.9,14.9s-7.6,3.1-7.6,7 c0,0,11.2-3.4,21.6-3.1c10.4,0.3,19.5,3.1,19.5,3.1s-0.8-4.2-10.9-7c-10.2-2.9-20.1-13.8-25-19.8c-4.9-6-8.3-16.7-4.1-27.4 c3.5-9.1,15.7-14.1,40.9-27.1c29.7-15.4,36.5-26.8,40.7-35.7c4.2-8.9,10.4-26.6,13.9-34.9c4.4-10.7,9.8-16.4,14.3-19.8 c4.4-3.4,24.5-10.9,24.5-10.9S378,130.8,373.1,126.9z");e.save(),e.translate(t/2,n/2),e.scale(a/440,a/440),e.translate(-220,-220),i(e,o),e.restore()}function cs(e,t,n,a){e.save(),e.translate(.5,.5);for(let i=0;i<n.length;i++)e.save(),e.rotate(2*Math.PI/n.length*i),e.translate(0,-t),a(e,n[i]),e.restore();e.restore()}function ds(e,t){let n=0;return t.map(t=>e.slice(n,n+=t))}function us(e,t){e.save(),e.translate(500,920),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.save(),e.translate(210,700),e.scale(ss,ss),function(e,t,n,a){const i=new Path2D("M631.44,140.4v-.59a21.61,21.61,0,0,0-21.57-21.32H595.54a2,2,0,0,1-2.29-2.29v-13c0-.19,0-.39,0-.6a24.82,24.82,0,1,0-49.63,0V116.2a2,2,0,0,1-2.29,2.29H495a2,2,0,0,1-2.29-2.29V101.31a23.55,23.55,0,0,0-47.1,0V116.2c0,1.53-.68,2.29-2,2.29H429a21.62,21.62,0,0,0,0,43.23,8.51,8.51,0,0,1,1.08.05h13.46c1.35,0,2,.76,2,2.29v20a23.56,23.56,0,0,0,47.1.93v-20.9a2,2,0,0,1,2.29-2.29h46.33a2,2,0,0,1,2.29,2.29V174.5q0,19.6-3.31,31.94a48.46,48.46,0,0,1-12,21.39q-8.65,9-22.79,13.87a167.15,167.15,0,0,1-29.24,6.59,22.13,22.13,0,0,0,4.63,43.78c.53,0,1.05,0,1.57-.05q58.08-7.63,83.89-34.15,26.85-27.62,26.85-83.37V164a2,2,0,0,1,2.29-2.29h14.3A21.61,21.61,0,0,0,631.44,140.4Z"),o=new Path2D("M839,94.82a13.92,13.92,0,0,0-10.18-4.33H655.55a22.28,22.28,0,0,0,0,44.55H787a1.49,1.49,0,0,1,1.27.76c.34.51.34.94,0,1.27q-18.84,32.85-62.37,57.54-1.79,1.27-3.31-.77c-2.84-3.84-5.34-7.22-7.53-10.16h0a25.27,25.27,0,0,0-34-6.28l-1,.65A25.24,25.24,0,0,0,673.92,213q24.24,33.34,46,65.05a25.45,25.45,0,0,0,41.69-29c-2.21-3.24-4.76-6.93-7.66-11.13-.85-1.18-.59-2.12.77-2.8q31.31-18.33,51-39a169.23,169.23,0,0,0,32-47.6,68.81,68.81,0,0,0,5.6-28V105A14,14,0,0,0,839,94.82Z"),r=new Path2D("M393.36,104.87a14,14,0,0,0-10.31-4.2H294.6s-7.68.28-7.72-.24A23.2,23.2,0,0,0,241.32,96a.67.67,0,0,1-.08.17,194.56,194.56,0,0,1-36.3,73,23.08,23.08,0,0,0,4.15,30.59l.37.32a23.09,23.09,0,0,0,30.7-1.36A222.9,222.9,0,0,0,274.6,146a3,3,0,0,1,3.06-2h65.17c1.69,0,2.37.68,2,2q-5.61,49.65-31.44,72.56-23.9,21.18-74,29.3h0a22.15,22.15,0,0,0,3.19,44.06,23.06,23.06,0,0,0,3.23-.23,6,6,0,0,1,1-.07Q322.78,281.17,358.61,242q37.68-41.25,38.95-126.78A14,14,0,0,0,393.36,104.87Z"),s=new Path2D("M492.24,21.51a10.75,10.75,0,0,0-5.72-2.8c-2.68-.35-5.39,1.43-7.23,2.62S474,26,472.52,27s-5.12,2-11,5.59-29.17,18.46-29.17,18.46l6.05.06L411.42,65.08h2.69l-3.87,3a8.67,8.67,0,0,0,6.3-.92l0,.83s32.09-12.65,38.32-9.37L451.1,59.7c.33,0,6.44.39,6.44.39a8.61,8.61,0,0,0,3.88,6.24c3.68,2.43,3.74,3.75,3.74,3.75s-1.9.78-1.9,1.77a17.4,17.4,0,0,1,10.38,0s-.2-1-2.76-1.77-5.06-3.49-6.31-5a7,7,0,0,1-1-6.9c.88-2.28,4-3.55,10.31-6.83,7.49-3.87,9.19-6.77,10.24-9s2.63-6.7,3.5-8.8a11.6,11.6,0,0,1,3.6-5,46.77,46.77,0,0,1,6.18-2.76S493.49,22.5,492.24,21.51Z");e.save(),e.translate(t/2,n/2),e.scale(a/440,a/440),e.translate(-220,-220),e.fill(i),e.fill(o),e.fill(r),e.fill(s),e.restore()}(e,1,1,.68),e.restore()}function hs(e,t,n){console.log(`Generating ink for ${t} as ${t}`);const a=Mt(t).reduce((e,t)=>{for(let n=0;n<8;++n)e.push(0!==(t&1<<7-n));return e},[]);e.save(),e.translate(0,0),e.scale(ss,ss),function(e,t){const n=ds(t,[71,61,51,41,32]);for(let a=0;a<n.length;++a)cs(e,.5-.062*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.arc(0,0,.016,0,2*Math.PI),e.fillStyle="black",e.fill())});e.lineWidth=10,ls(e,1,1,.4,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(350,0),e.scale(ss,ss),function(e,t){const n=ds(t,[71,61,51,41,32]);for(let a=0;a<n.length;++a)cs(e,.5-.062*(a+.5),n[a],(e,t)=>{e.beginPath(),e.arc(0,0,(t?8:4)/500,0,2*Math.PI),e.fillStyle=t?"black":"#e6007a",e.fill()});ls(e,1,1,.44,(e,t)=>e.fill(t))}(e,a),e.restore(),e.save(),e.translate(0,350),e.scale(ss,ss),function(e,t){const n=ds(t,[64,64,64,64]);for(let a=0;a<n.length;++a)cs(e,.5-.072*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.moveTo(0,-.036),e.lineTo(0,.036),e.lineWidth=.01,e.stroke())});ls(e,1,1,.44,(e,t)=>e.fill(t))}(e,a),e.restore(),e.save(),e.translate(350,350),e.scale(ss,ss),function(e,t){e.lineWidth=.01;for(let n=0;n<8;++n)for(let a=0;a<32;++a)t[32*n+a]&&(e.save(),e.translate((a+.5)/32,n/8),e.beginPath(),e.moveTo(0,0),e.lineTo(0,1/8),e.stroke(),e.restore());e.fillStyle="rgba(255, 255, 255, 0.8)",ls(e,1,1,1,(e,t)=>e.fill(t)),e.lineWidth=6,ls(e,1,1,1,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(700,0),e.scale(ss,ss),function(e,t){const n=.016;e.save(),e.translate(.484,.516),e.fillStyle="black";let a=.484;for(let i=0,o=t.length;i<o;i++)a-=.5/o*.75/(4*a),e.rotate(2*Math.PI/o*8/(4*a)),e.save(),e.translate(0,-a),e.beginPath(),e.arc(0,0,t[i]?n:.008,0,2*Math.PI),e.fillStyle=t[i]?"black":"#e6007a",e.fill(),e.restore();e.restore(),e.lineWidth=10,ls(e,.984,1.016,.44,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(700,350),e.scale(ss,ss),function(e,t){const n=ds(t,[128,128]);for(let a=0;a<n.length;++a)cs(e,.5-.072*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.moveTo(0,-.036),e.lineTo(0,.036),e.lineWidth=.01,e.stroke())});e.lineWidth=6,ls(e,1,1,.7,(e,t)=>e.stroke(t))}(e,a),e.restore(),n&&(function(e,t){e.save(),e.translate(185,850),e.rotate(Math.PI/180*330),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.lineWidth=6,e.save(),e.translate(0,700),e.scale(ss,ss),ls(e,1,1,1,(e,t)=>e.stroke(t)),e.restore()}(e,n),us(e,n),function(e,t){e.save(),e.translate(850,930),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.lineWidth=6,e.save(),e.translate(700,700),e.scale(ss,ss),ls(e,1,1,.7,(e,t)=>e.fill(t)),e.restore()}(e,n))}const ps=()=>{const e=re().info,[t,n]=(0,a.useState)(""),i=e.data?.head;return e.error?(0,q.jsx)(Bt,{error:e.error,onRetry:e.refetch}):i?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:"#"}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Identity"}),(0,q.jsx)(Lt.A,{lg:2})]}),(0,q.jsxs)(fs,{children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:i,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start text-truncate",children:i}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:(0,q.jsx)(Qr,{accountId:i,callback:n})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,q.jsx)(me,{accountId:i,hideNotSet:!0})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-end",children:(0,q.jsx)(y.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Society Head"})})]}),(0,q.jsx)("br",{}),(0,q.jsx)(Tt.A,{className:"justify-content-center",children:(0,q.jsx)("h1",{className:"text-center",children:"Proof-of-Ink Examples"})}),(0,q.jsx)(Tt.A,{className:"justify-content-center",children:(0,q.jsx)("h6",{className:"text-center",children:"(auto-generated based on the current head)"})}),(0,q.jsx)("br",{}),(0,q.jsx)("div",{className:"d-flex justify-content-center",style:{width:"100%",padding:"5vw",backgroundColor:"white",marginBottom:"100px"},children:(0,q.jsx)("div",{className:"align-items-center",style:{width:"70vw"},children:(0,q.jsx)(ms,{accountId:i,accountIndex:t})})})]}):(0,q.jsx)(Ht,{})};function ms({accountId:e,accountIndex:t}){const n=t?3:2,i=(0,a.useRef)(null);return(0,a.useEffect)(()=>{const n=i.current?.getContext("2d");n&&hs(n,e,t)},[e,t]),(0,q.jsx)("canvas",{height:300*n+50,ref:i,style:{display:"block",margin:"0 auto",backgroundColor:"white",letterSpacing:"0.015em",width:"100%"},width:1e3})}const fs=(0,l.I4)(xi)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;var gs=n(7584);const xs=({urls:e,member:t,onUnavailable:n})=>{const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(0===e.length),[l,c]=(0,a.useState)(!0),[d,h]=(0,a.useState)(!1),p=(0,a.useId)(),[m,f]=(0,a.useState)(!1),g=e[i],x=i<e.length-1;return(0,a.useEffect)(()=>{if(!l||r)return;const e=new AbortController,t=setTimeout(x?()=>o(e=>e+1):n,1e4);return d&&fetch(g,{method:"HEAD",cache:"no-store",signal:e.signal}).then(t=>{e.signal.aborted||(404===t.status?(s(!0),c(!1)):n())}).catch(()=>{e.signal.aborted||n()}),()=>{clearTimeout(t),e.abort()}},[l,r,d,g,x,n]),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Lt.A,{xs:12,sm:6,md:6,lg:3,className:"mb-3",children:(0,q.jsxs)(bs,{children:[(0,q.jsxs)(ws,{type:"button","aria-label":`View proof of ink for ${t}`,disabled:l||r,onClick:()=>f(!0),children:[l&&!r&&(0,q.jsx)(u.A,{className:"m-0",animation:"border",role:"status",variant:"secondary"}),r&&(0,q.jsx)("span",{children:"Missing Proof-of-Ink"}),(0,q.jsx)(js,{src:g,alt:`Proof of ink for ${t}`,onLoad:()=>{s(!1),c(!1)},onError:()=>x?o(i+1):h(!0),style:l||r?{display:"none"}:void 0})]}),(0,q.jsx)(ys,{children:(0,q.jsxs)(Tt.A,{className:"d-flex align-items-center",children:[(0,q.jsx)(Lt.A,{xs:2,className:"text-center",children:(0,q.jsx)(Ie,{value:t,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{xs:9,md:9,lg:10,className:"text-center text-truncate",children:(0,q.jsx)(me,{accountId:t})})]})})]})}),(0,q.jsxs)(vs,{size:"lg",show:m,onHide:()=>f(!1),"aria-labelledby":p,centered:!0,children:[(0,q.jsx)(gs.A.Header,{closeButton:!0,closeVariant:"white",children:(0,q.jsx)(gs.A.Title,{id:p,children:"Proof of ink"})}),(0,q.jsx)(gs.A.Body,{children:(0,q.jsx)(ks,{src:g,alt:`Proof of ink for ${t}`})})]})]})},vs=(0,l.Ay)(gs.A)`
  .modal-content {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
  .modal-body {
    display: flex;
    justify-content: center;
    padding: 12px;
  }
`,bs=l.Ay.div`
  border: 3px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`,ys=l.Ay.div`
  padding: 13px 10px 10px;
  background-color: ${e=>e.theme.colors.lightGrey};
`,ws=l.Ay.button`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 280px;
  width: 100%;
  padding: 12px;
  border: 0;
  border-radius: 7px 7px 0 0;
  background: transparent;
  color: inherit;
  overflow: hidden;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 3px solid ${e=>e.theme.colors.secondary};
    outline-offset: -3px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:enabled:hover {
      background: ${e=>e.theme.colors.darkGrey};
    }
  }
`,js=l.Ay.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`,ks=l.Ay.img`
  max-width: 100%;
  max-height: calc(100dvh - 160px);
  object-fit: contain;
`,As=()=>{const{memberEntries:e,suspendedMembers:t,info:n}=re(),i=e.data?.map(({accountId:e})=>e).filter(e=>e!==n.data?.founder),o=t.data,[r,s]=(0,a.useState)(null),[l,h]=(0,a.useState)(!1),[p,m]=(0,a.useState)(0),f=(0,a.useCallback)(()=>h(!0),[]);(0,a.useEffect)(()=>{let e=!1;return h(!1),s(null),(async()=>{const[t,n]=await Promise.all([we().then(async e=>({folderHash:e,gateway:await je(e)})),ke()]);e||(t.gateway||n?s({...t,bulletin:n}):h(!0))})(),()=>{e=!0}},[p]);const g=e.error??t.error??n.error,x=new Set([...i??[],...o??[],n.data?.founder]),v=Object.keys(r?.bulletin?.images??{}).filter(e=>!x.has(e)),b=(e,t)=>(0,q.jsx)(Tt.A,{children:e.map(e=>(0,q.jsx)(xs,{urls:Ae({...t,member:e}),member:e,onUnavailable:f},`${p}:${e}`))});return(0,q.jsxs)(yt.A,{children:[(0,q.jsx)("h1",{children:"Proof-of-Ink Gallery"}),(0,q.jsxs)("p",{children:["Member photos are hosted on IPFS. ",(0,q.jsx)(Ii,{to:"/explore/poi/submit",children:"How to submit your PoI"})]}),l?(0,q.jsxs)(c.A,{variant:"warning",children:[(0,q.jsx)("p",{children:"The Proof-of-Ink gallery is temporarily unavailable. Your membership is not affected."}),(0,q.jsx)(d.A,{variant:"outline-light",onClick:()=>m(e=>e+1),children:"Retry gallery"})]}):g?(0,q.jsx)(Bt,{error:g,onRetry:()=>{e.refetch(),t.refetch(),n.refetch()}}):r&&i&&o&&n.data?i.length+o.length+v.length===0?(0,q.jsx)("p",{children:"No member photos to display yet."}):(0,q.jsxs)(q.Fragment,{children:[b(i,r),o.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h2",{className:"h4 mt-4",children:"Suspended members"}),b(o,r)]}),v.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h2",{className:"h4 mt-4",children:"Former members"}),b(v,r)]})]}):(0,q.jsx)(u.A,{className:"mx-auto d-block",animation:"border",role:"status",variant:"primary",children:(0,q.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink gallery"})})]})},Ms=()=>{const{api:e}=X(),t=Z(()=>e?.query.Society.NextHead.getValue(),[e]),n=t.data?.who;return t.error?(0,q.jsx)(Bt,{error:t.error,onRetry:t.refetch}):n?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:"#"}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:"Identity"}),(0,q.jsx)(Lt.A,{lg:2})]}),(0,q.jsxs)(Ss,{children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:n,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{lg:5,className:"text-center text-lg-start text-truncate",children:n}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start",children:(0,q.jsx)(Qr,{accountId:n})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,q.jsx)(me,{accountId:n,hideNotSet:!0})}),(0,q.jsx)(Lt.A,{lg:2,className:"text-center text-lg-end",children:(0,q.jsx)(y.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Society Next Head"})})]}),(0,q.jsx)(c.A,{variant:"warning",style:{textAlign:"center"},children:(0,q.jsx)("b",{children:"This may change if new members are approved"})})]}):(0,q.jsx)(Ht,{})},Ss=(0,l.Ay)(xi)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;var Ps=n(9686),Cs=n(5454),$s=n.n(Cs);const zs=({markdownText:e})=>{const t=(0,a.useMemo)(()=>{const t=new Ps.A4;t.heading=function({tokens:e,depth:t}){const n=this.parser.parseInline(e,this.parser.textRenderer);return`<h${t} id="${$s()(n,{lower:!0,strict:!0,remove:/[*+~.()'"!:@]/g})}">${this.parser.parseInline(e)}</h${t}>`},t.link=function(e){const t=e.href.replace(/\s/g,"");if(/^[^/?#]*:/.test(t)&&!/^(?:https?|mailto):/i.test(t))return this.parser.parseInline(e.tokens);const n=Ps.A4.prototype.link.call(this,e);return/^(?:https?:)?\/\//i.test(e.href)?n.replace("<a ",'<a target="_blank" rel="noopener noreferrer" '):n},t.html=function({text:e,block:t}){if(!t||!/<\/?(?:details|summary)\b/i.test(e))return e;const i=new Ps.JG(n.defaults);return i.tokens.links=a.links,this.parser.parseInline(i.inlineTokens(e))};const n=new Ps.Dz({renderer:t}),a=n.lexer(e);return n.parser(a,n.defaults)},[e]);return(0,q.jsx)("div",{dangerouslySetInnerHTML:{__html:t}})},Is=()=>(0,q.jsx)(q.Fragment,{children:(0,q.jsx)(zs,{markdownText:"# Proof-of-Ink Rules\n\n(# Kappa Sigma Mu (K\u03a3M): The Kusama Fratority\n\n#### Or, _Kusama Human Blockchain Project_\n\n\n## Preamble\n\nKappa Sigma Mu is a membership club using the the Substrate _Society_ pallet. Society pallet defines most of the process behind becoming a member, however it leaves undefined the specific qualities by which members should be judging member-candidates and challenged-members. This is what is refered to by the `rules` that are passed into the `found` transaction.\n\n## `rules`: Convention of Approval of Membership\n\nNew candidate members shall be judged on their ability to provide *Proof-of-Ink* to existing members, where the *Ink* shall be a **permanent tattoo** including at least two elements:\n\n1. **An identifier of the Kusama network.** One or more of: the Kusama network's canary symbol; the typography; the full logo; or the Kusama genesis hash. Designs may be filled and in outline. The hash must be rendered in full as a barcode, binary or in hex. An artistic derivative of one or more of these is also acceptable, but may not deviate from the style, design or content sufficently that it be no longer obviously identifiable as Kusama.\n2. **An identifier of the parent member.** The parent member, as defined by the society pallet instance's `Head` storage item at the time of candidacy. This should be rendered as one of: an SS58 account or index address; decimal accout index; binary account ID; or a machine-readable image capable of being recognised by a mainstream Kusama wallet.\n\nThe proof should contain compelling evidence that the tattoo:\n- exists on the body;\n- could fit into a circle no smaller than 2.54cm; and\n- is permanent.\n\nIn proving each of these, we recommend:\n- at least t high-quality well-lit photographs;\n- a video of it being done where the equipment is visible is better;\n- live witnessing by other members is best, together with pre-publication of the location and time that the tattooing takes place to allow other members to gather and witness.\n\nThe identity of the member need *not* be discernable nor the specific part of the body on which it is placed.\n\n### Founder\n\nExactly as per the standard convention, but there is no need for the second, \"identifier of the parent member\" since there is no parent member to identify.\n\n### Existing Members (Challenges)\n\nEvidence of the continued existence of the tattoo should be provided; high-resolution photographic evidence in good light from a variety of angles and with proof that it was taken after the challenge as announced, such as a recent kusama block hash in frame."})}),Ns=()=>(0,q.jsx)(yt.A,{children:(0,q.jsx)(Tt.A,{className:"justify-content-center",children:(0,q.jsxs)(Lt.A,{xs:12,lg:8,children:[(0,q.jsx)("h1",{children:"Submit Proof-of-Ink"}),(0,q.jsx)("p",{children:"Share evidence of your tattoo with the Society for review."}),(0,q.jsxs)(c.A,{variant:"info",children:[(0,q.jsx)("h2",{className:"h5",children:"Website uploads are coming soon"}),(0,q.jsx)("p",{id:"poi-upload-status",children:"Direct photo and video uploads are not available yet. This page does not collect or upload files."}),(0,q.jsx)(d.A,{disabled:!0,"aria-describedby":"poi-upload-status",children:"Upload Proof-of-Ink"})]}),(0,q.jsx)("h2",{className:"h4",children:"How to submit now"}),(0,q.jsxs)("ol",{children:[(0,q.jsxs)("li",{children:["Read the ",(0,q.jsx)(Ii,{to:"/explore/poi/rules",children:"Proof-of-Ink rules"})," ","before preparing your evidence."]}),(0,q.jsxs)("li",{children:["Follow the ",(0,q.jsx)(Ii,{to:"/guide",children:"Cyborg Guide"})," for the existing Society review process."]}),(0,q.jsx)("li",{children:"Ask the Society reviewers how to share your photo or video and associate it with your account."})]}),(0,q.jsx)("p",{children:"Only share evidence you consent to publish. Gallery photos are public and stored on IPFS."}),(0,q.jsx)("p",{children:"Submitting evidence does not automatically approve membership or cast a vote."}),(0,q.jsx)(Ii,{to:"/explore/poi/gallery",children:"View the Proof-of-Ink gallery"})]})})}),Fs=({to:e,...t})=>{const{search:n}=(0,o.zy)();return(0,q.jsx)(r.C5,{to:e+n,...t})},Ts=()=>(0,q.jsxs)(r.BV,{children:[(0,q.jsx)(r.qh,{path:"/",element:(0,q.jsx)(Fs,{to:"/explore/poi/examples",replace:!0})}),(0,q.jsx)(r.qh,{path:"/examples",element:(0,q.jsx)(ps,{})}),(0,q.jsx)(r.qh,{path:"/rules",element:(0,q.jsx)(Is,{})}),(0,q.jsx)(r.qh,{path:"/gallery",element:(0,q.jsx)(As,{})}),(0,q.jsx)(r.qh,{path:"/next-head",element:(0,q.jsx)(Ms,{})}),(0,q.jsx)(r.qh,{path:"/submit",element:(0,q.jsx)(Ns,{})})]}),Ls=({members:e})=>0===e.length?(0,q.jsx)(q.Fragment,{children:"No suspended members"}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(gi,{className:"d-none d-lg-flex text-center",children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:"#"}),(0,q.jsx)(Lt.A,{lg:7,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,q.jsx)(Lt.A,{lg:4,className:"text-center text-lg-start"})]}),e.map(e=>(0,q.jsxs)(_s,{children:[(0,q.jsx)(Lt.A,{lg:1,className:"text-center",children:(0,q.jsx)(Ie,{value:e,size:32,theme:"polkadot"})}),(0,q.jsx)(Lt.A,{lg:7,className:"text-center text-lg-start text-truncate",children:e}),(0,q.jsx)(Lt.A,{lg:4,className:"text-center text-lg-end",children:(0,q.jsx)(y.A,{pill:!0,bg:"danger",className:"me-2 p-2",children:"Suspended Member"})})]},e))]}),_s=(0,l.I4)(xi)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,Ds=()=>{const e=re().suspendedMembers;return e.error?(0,q.jsx)(Bt,{error:e.error,onRetry:e.refetch}):e.data?(0,q.jsx)(Ls,{members:e.data}):(0,q.jsx)(Ht,{})},Es={bidders:0,candidates:0,members:0,maxMembers:0,suspendedMembers:0},Rs=()=>{const{state:e}=X(),{totals:t}=re(),{pathname:n}=(0,o.zy)(),a=t.data??Es,i="/explore"===n||"/explore/"===n;return(0,q.jsxs)(yt.A,{children:[!i&&(0,q.jsx)(Go,{}),!i&&(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Lt.A,{children:(0,q.jsx)(qo,{totals:a,loading:t.isLoading})})}),t.error&&(0,q.jsx)(Bt,{error:t.error,onRetry:t.refetch}),(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Lt.A,{children:e!==O.ready?(0,q.jsx)("div",{className:"d-flex align-items-center justify-content-center",style:{minHeight:"calc(100vh - 160px)"},children:(0,q.jsx)(Ht,{center:!1})}):(0,q.jsx)("div",{"data-test":"blockchain-data",children:(0,q.jsxs)(r.BV,{children:[(0,q.jsx)(r.qh,{path:"/",element:(0,q.jsx)(er,{})}),(0,q.jsx)(r.qh,{path:"/bidders",element:(0,q.jsx)(jo,{})}),(0,q.jsx)(r.qh,{path:"/candidates",element:(0,q.jsx)(Wo,{})}),(0,q.jsx)(r.qh,{path:"/members",element:(0,q.jsx)(es,{})}),(0,q.jsx)(r.qh,{path:"/payouts",element:(0,q.jsx)(rs,{})}),(0,q.jsx)(r.qh,{path:"/suspended",element:(0,q.jsx)(Ds,{})}),(0,q.jsx)(r.qh,{path:"/poi/*",element:(0,q.jsx)(Ts,{})})]})})})})]})},Bs=n.p+"static/media/gil-wireframe.ee982c58.png",Hs=n.p+"static/media/kappa-sigma-mu-title.0283b668.svg",Ws=(0,l.Ay)(vi).attrs(()=>({href:"https://docs.google.com/document/d/1trsjncEMSRT2u2eSh1IsQfB9o7tfh9s4moMbA2op6RA/edit"}))`
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
`,qs=(0,l.Ay)(vi).attrs(()=>({href:"https://www.youtube.com/watch?v=n6wnhLqJqVE"}))`
  text-decoration: none;
`,Os=(0,l.Ay)(vi).attrs(()=>({href:"https://en.wikipedia.org/wiki/Caetano_Veloso"}))`
  text-decoration: none;
`,Vs=(0,l.Ay)(vi).attrs(()=>({href:"https://en.wikipedia.org/wiki/Tropic%C3%A1lia:_ou_Panis_et_Circencis"}))`
  text-decoration: none;
`,Gs=(0,l.Ay)(vi).attrs(()=>({href:"https://en.wikipedia.org/wiki/Gilberto_Gil_(1969_album)"}))`
  text-decoration: none;
`,Us=(0,l.Ay)(vi).attrs(()=>({href:"https://www.youtube.com/watch?v=sAyGHbFx0V0"}))`
  text-decoration: none;
`,Ys=(0,l.Ay)(vi).attrs(()=>({href:"https://www.americasquarterly.org/article/50-years-ago-brazil-virtually-legalized-torture-and-censorship"}))`
  text-decoration: none;
`,Xs=(0,l.Ay)(vi).attrs(()=>({href:"https://en.wikipedia.org/wiki/Institutional_Act_Number_Five"}))`
  text-decoration: none;
`,Ks=(0,l.Ay)(vi).attrs(()=>({href:"https://en.wikipedia.org/wiki/A_Cyborg_Manifesto"}))`
  text-decoration: none;
`,Qs=(0,l.Ay)(vi).attrs(()=>({href:"https://web.archive.org/web/20120214194015/http://www.stanford.edu/dept/HPS/Haraway/CyborgManifesto.html"}))`
  text-decoration: none;
`,Zs=()=>{const e=(0,o.Zp)(),{search:t}=(0,o.zy)(),n=n=>e(n+t);return(0,q.jsxs)(rl,{children:[(0,q.jsxs)(sl,{children:[(0,q.jsx)(nl,{className:"d-flex align-items-center",children:(0,q.jsx)(al,{xs:!0,className:"display-1 text-uppercase d-flex align-items-center",children:"Gil Futur\xedvel"})}),(0,q.jsxs)(tl,{children:[(0,q.jsx)(Lt.A,{xs:!0,lg:"12",children:(0,q.jsx)(il,{className:"h1 text-uppercase font-weight-bold",children:"HAPPINESS IS MADE OF METAL"})}),(0,q.jsxs)(Lt.A,{xs:!0,lg:"6",children:[(0,q.jsx)(ol,{className:"mb-1",children:"A partnership between Gilberto Gil and Kappa Sigma Mu: using bleeding-edge technologies to immortalize the memory of one of the greatest singer-songwriters of all time and an avid activist for open source technologies and free digital societies."}),(0,q.jsx)("div",{children:(0,q.jsx)(Ws,{children:"You can learn more about how everything started in this proposal."})}),(0,q.jsx)(cl,{className:"float-end"})]})]})]}),(0,q.jsxs)(ll,{className:"born",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1942"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Born"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["Gilberto Passos Gil Moreira, known professionally as Gilberto Gil, was born in 26 June 1942 in Salvador, Bahia, Brazil.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"Gilberto Gil is widely known for both his musical innovation and political activism."]})})})]}),(0,q.jsxs)(ll,{className:"early-career",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1963-1968"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Early Career"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["Gil started playing bossa nova and traditional Brazilian songs and he met guitarist and singer"," ",(0,q.jsx)(Os,{children:"Caetano Veloso"})," at the Federal University of Bahia in 1963. The two began collaborating and performing together, releasing a single and EP.",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"Along with Gal Costa, and Tom Z\xe9, Gil and Veloso formed a collective on the landmark 1968 album",(0,q.jsx)(Vs,{children:" Tropic\xe1lia: ou Panis et Circenses"}),", whose style was influenced by The Beatles' Sgt. Pepper's Lonely Hearts Club Band, an album Gil listened to constantly.",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"Gil describes Tropic\xe1lia: ou Panis et Circenses as the birth of the tropic\xe1lia movement. To him tropic\xe1lia, or tropicalismo, was a conflation of musical and cultural developments that had occurred in Brazil during the 1950s and 1960s\u2014primarily bossa nova and the Jovem Guarda (Young Wave) collective\u2014with rock and roll music from the United States and Europe,",(0,q.jsx)("span",{color:"white",children:" a movement deemed threatening by the Brazilian government of the time"}),".",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"This apparent threat put Veloso and Gil in trouble."]})})})]}),(0,q.jsxs)(ll,{className:"dictatorship",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1964-1985"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Brazilian dictatorship"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["The military dictatorship in Brazil was established on 1 April 1964, after a coup d'\xe9tat by the Brazilian Armed Forces, with support from the United States government.",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"In 1968 things became dangerous for free thinkers, when the Brazilian military dictatorship",(0,q.jsx)(Ys,{children:" virtually legalized torture and censorship"}),".",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"Among other things, the ",(0,q.jsx)(Xs,{children:"Institutional Act Number Five "}),"allowed the government to censor every medium of mass communication and art, criminalize political meetings that didn't have police authorization, limit anyone's right to gather and protest for up to ten years and even restore the death penalty",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"On November 22, 1968, the Superior Council of Censorship was created, based on the American model of 1939. After this, Gil and Veloso became targets."]})})})]}),(0,q.jsxs)(ll,{className:"censorship",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1969"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Censored, imprisoned and exiled, but not stopped"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["In February 1969 Gil and Veloso were arrested by the Brazilian military government, brought from S\xe3o Paulo to Rio de Janeiro.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"They were given no reason or charge for their arrest.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"Their heads were shaved and they were jailed in a solitary confinement wing, where they could hear the screams of other prisoners being tortured. They spent three months in prison and another four under house arrest, before being freed on the condition that they leave the country.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"Gil believes that the government felt his actions"," ",(0,q.jsx)("span",{color:"white",children:"\"represented a threat to them, something new, something that can't quite be understood, something that doesn't fit into any of the clear compartments of existing cultural practices, and that won't do. That is dangerous.\""}),(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"But, that didn't stop him..."]})})})]}),(0,q.jsxs)(ll,{className:"censored",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1969"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"The Electronic Brain"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["In August 1969, Gil released a new album called",(0,q.jsx)(Gs,{children:" C\xe9rebro Eletr\xf4nico (Electronic Brain) "}),"He composed four songs during his imprisonment that ended up featuring in the album, among them"," ",(0,q.jsx)(Us,{children:"Futur\xedvel (Futurable)"}),".",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"Gilberto Gil wrote ",(0,q.jsx)(Us,{children:"Futur\xedvel"})," anticipating the cultural and technological movements that would bring human beings and machines together. Futur\xedvel brings its lyrical content a concrete vision of the cyborg, with inorganic material body members, a superior intelligence, an ability to move beyond physical limits, being transmuted into energy, and a future where"," ",(0,q.jsx)("span",{color:"white",children:'"happiness is made of metal"'}),".",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"We understand this song as a small poetic predecessor to the"," ",(0,q.jsx)(Qs,{children:"Cyborg Manifesto"}),"."]})})})]}),(0,q.jsxs)(ll,{className:"self-obliteration",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1967-1972"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Kusama's Self-Obliteration"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["On a seemengly unrelated note but around the same time, Yayoi Kusama releases her highly experimental short film:",(0,q.jsx)(qs,{children:" Kusama's Self-Obliteration"}),".",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"The artist used polka dots to cover and conceal people, animals, the environment, and everything around. It can be understood as a metaphor of giving up identity, abolishing uniqueness, and becoming one with the universe-or ",(0,q.jsx)("i",{children:"self-obliteration"}),".",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"It is not clear if both artists know about each others work, but they were facing similar issues and fighting for similar things around the same time.",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"Several years later their work met in a very unusual way..."]})})})]}),(0,q.jsxs)(ll,{className:"cyborg-manifesto",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1985"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"A Cyborg Manifesto"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:[(0,q.jsx)(Qs,{children:"A Cyborg Manifesto"})," was written by Donna Haraway in 1985.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"The essay explores the concept of the cyborg and it's ramifications for the future, and effectively inaugurating the academic study of cyborgs.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"The cyborg for Haraway can be understood as a metaphor for merging biology and technology. But more than that, it blurs the borders between the real and the imagined, also eliminating the division between the human body and other living beings; or between culture and nature itself.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),(0,q.jsx)("i",{children:'"The cyborg is a dualism, as opposed to a dichotomy; there is value perceived in the confusion of the borders of bounded categories. The need for the divide between culture and nature is no longer relevant, and the cyborg emerges from the blending of that boundary."'}),"- from ",(0,q.jsx)(Ks,{children:"Wikipedia article"})," about the manifesto",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"Again is unclear if Donna Haraway knew about Yayoi's Kusama and Gilberto Gil's early works, but they all shared the same subject."]})})})]}),(0,q.jsxs)(ll,{className:"minister",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2003-2008"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"The Minister of Counterculture"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["Three decades after being exiled, he is invited to become Minister of Culture of Brazil, where he became a strong advocate of open-source solutions and advocated for what he called ",(0,q.jsx)("i",{children:"free digital societies"}),".",(0,q.jsx)("br",{}),(0,q.jsx)("br",{}),"This uncommon characteristics alongside his dreadlocks at the time gave him the nickname of"," ",(0,q.jsx)("b",{children:"Minister of Counterculture"}),"."]})})})]}),(0,q.jsxs)(ll,{className:"kusama-launch",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2019"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Kusama Network Launch"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsx)("p",{className:"mb-1",children:"The Kusama Network, the canary network, the wild sister of Polkadot, is launched."})})})]}),(0,q.jsxs)(ll,{className:"kusama-launch",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2020"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Kusama Society Begins"})})}),(0,q.jsx)(tl,{className:"pb-5",children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["Some months later, the capalities of the Kusama Network were put to test with the launch of the Kusama Society, also known as Kappa Sigma Mu, which was founded by an anonymous member.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"In technical terms, Kappa Sigma Mu is a collective created using the society pallet on Substrate, which in principle, is defined as an economic game incentivizing users to participate and maintain membership through rewards paid by the collective treasury. But in actuality, the Society is more than just that: It aims to make the Kusama network and its functionalities known to non-technical users, raise awareness of new forms of organization and identify the link between the onchain and offchain worlds.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"THIS IS AN ALLIANCE BETWEEN HUMANS AND MACHINES.",(0,q.jsx)("br",{}),"We are a product of science and technology, we cannot distance ourselves from it. We can forge an alliance to embrace what technology can do for us and what we can do for others.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"WE ARE PART HUMAN AND MACHINE.",(0,q.jsx)("br",{}),"We are part of hybrid networks living and reproducing in our bodies. The dichotomy of natural/artificial is no longer relevant in our times. We are here to understand how hybrid networks can help human development. We are cyborgs.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"The Kusama Human Blockchain Project aims to forge an eternal alliance between human and machine, and to make this alliance tangible through the Kusama network. By joining the collective, we live in the machine and the machine lives in us. This is a social movement triggered by the immutable hash-chain as a concept, with the goal of erasing the division between human and machine. By erasing the division between both worlds, self-obliteration is achieved."]})})})]}),(0,q.jsxs)(ll,{className:"happiness mb-5",children:[(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",children:(0,q.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2022"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,q.jsx)("div",{className:"h1",children:"Happiness is made of metal"})})}),(0,q.jsx)(tl,{children:(0,q.jsx)(Lt.A,{xs:!0,lg:6,children:(0,q.jsxs)("p",{className:"mb-1",children:["Finally, our history converges to this unexpected partnership between Gilberto Gil and a digital society inspired by the Cyborg Manifesto and Yayoi's Kusama early work.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"This project uses volumetric image capture techniques to generate a 3D model of Gilberto Gil, one of the greatest singer-songwriters of all time and an avid activist for open source technologies and free digital societies.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"Through this project we celebrate Gilberto Gil's work on his 80th birthday creating an immortal and uncensorable symbolic memory on the Kusama blockchain.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),'His song Futur\xedvel comes full circle and becomes a self-fulfilling prophecy, Gilberto Gil is "transmuted into energy", achieving self-obliteration.',(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),"We are Kappa Sigma Mu. We are cyborgs, a cyborg community. We are an alliance between humans and machine because happiness is made of metal.",(0,q.jsx)("br",{})," ",(0,q.jsx)("br",{}),(0,q.jsx)("strong",{children:"Watch this conceptual video to have a better visual understanding of the project:"})]})})}),(0,q.jsx)(tl,{className:"pb-0",children:(0,q.jsx)(Lt.A,{xs:!0,sm:"12",lg:"6",children:(0,q.jsx)(dl,{src:"https://drive.google.com/file/d/12UKovpx6gH7WN2q7wpeRrh4YRAqezBHG/preview",loading:"lazy",allow:"accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})})})]}),(0,q.jsx)(yt.A,{className:"pt-2",children:(0,q.jsxs)(Lt.A,{xs:!0,lg:"6",children:[(0,q.jsx)(tl,{children:(0,q.jsx)("div",{className:"h1 text-center",children:"Want to know more?"})}),(0,q.jsxs)(Js,{children:[(0,q.jsxs)("div",{className:"",children:[(0,q.jsx)("span",{children:"Join the"}),(0,q.jsx)(el,{className:"d-none d-lg-block",src:Hs,alt:"Kappa Sigma Mu Title",width:800,style:{margin:"-140px -180px"}})]}),(0,q.jsxs)(yi,{onClick:()=>n("/guide"),children:["Cyborg",(0,q.jsx)("br",{}),"Guide"]}),(0,q.jsxs)(wi,{onClick:()=>n("/"),children:["Return",(0,q.jsx)("br",{}),"Home"]})]})]})})]})},Js=l.Ay.div`
  position: relative;
  z-index: 2;

  @media (min-width: 1024px) {
    .btn {
      margin-right: 1rem;
    }
  }

  width: 100%;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  padding: 0 0.5rem;
  left: 0vh;
  bottom: 2vh;
`,el=l.Ay.img`
  display: block;
  width: 6vw;
  @media (max-width: 1024px) {
    width: 80px;
    height: 80px;
  }
`,tl=(0,l.Ay)(yt.A)`
  padding-left: 12px;
  padding-bottom: 20px;
  * {
    position: relative;
    z-index: 2;
  }
`,nl=(0,l.Ay)(yt.A)`
  display: flex;
`,al=(0,l.Ay)(Lt.A)`
  font-size: 10vmin;
  color: white;
  font-weight: bolder;
  display: inline-block;
  @media (max-width: 1024px) {
    font-size: 11vmin;
  }
`,il=l.Ay.div`
  font-size: 4.5vmin;
  color: white;
  font-weight: bold;
  display: inline-block;
  @media (max-width: 1024px) {
    margin-top: 5px;
    font-size: 5vmin;
  }
`,ol=l.Ay.p`
  @media (max-width: 1024px) {
    font-size: 3vmin;
  }
`,rl=l.Ay.div`
  position: relative;
`,sl=(0,l.Ay)(yt.A)`
  padding-top: 5vh;
  padding-bottom: 5vh;
`,ll=(0,l.Ay)(yt.A)`
  @media(min-width: 1024px) {
    border-left: 2px solid grey;
  }
  * {
    @media(max-width: 1024px) {
      color: #fff;
      text-shadow: 2px 2px #000;
      a {
        color: ${e=>e.theme.colors.secondary}
      }
      span {
        font-weight: bold
      }
    }
  }
  .badge {
    text-shadow: none;
  }
}
`,cl=l.Ay.div`
  background: url(${Bs});
  background-position: right;
  background-size: contain;
  background-repeat: no-repeat;
  position: fixed;
  z-index: 1;
  height: 60vh;
  width: 100vw;
  right: 15vw;
  bottom: -5vh;
  @media (max-width: 1024px) {
    background-position: center;
    opacity: 0.3;
    right: 0;
    bottom: -10vh;
  }
`,dl=l.Ay.iframe`
  width: 100%;
  min-height: 36vh;
`;var ul=n(5229),hl=n(1805);const pl=(e,t)=>Math.floor(Math.random()*(t-e))+e,ml={ciano:"#01ffff",magenta:"#e6007a",white:"#ffffff",black:"#000000"},fl={canary:{objectUrl:"/static/canary.glb",nodeCoords:"canary.geometry.attributes.position",nodeSigns:[1,1,-1],nodeScale:.12,nodeGroupScale:.4,meshColorIndex:"ciano",meshScale:4,debug:!1,model:{material:"Default OBJ",scale:.1,metalness:.45,roughness:.4,opacity:1,color:"white"},gridPosition:[0,-.12,.28],cameraPosition:[1.4,2,1],pointColorIndex:{primary:"ciano",hovered:"magenta",active:"magenta"},pointLight:{position:[0,0,0],intensity:[2,2,2],distance:15,color:["ciano","magenta","magenta"]},bloom:{kernelSize:1,luminanceThreshold:.68,luminanceSmoothing:.12,intensity:.035},glitch:{delay:[20,30],duration:[.3,.5],strength:[.1,.3]},lights:{front:{color:"ciano"},left:{color:"white"},right:{color:"magenta"}}},gil:{objectUrl:"/static/gil.glb",nodeCoords:"Baked_GIL_BUSTO003_1.geometry.attributes.position",nodeSigns:[-1,1,-1],nodeScale:1.8,nodeGroupScale:.1,meshColorIndex:"black",meshScale:null,debug:!1,model:{material:"MatWireframe",scale:.2,metalness:.1,roughness:.1,opacity:.1,color:"black"},gridPosition:[0,-.35,0,0],cameraPosition:[-1,1.5,3.75],targetPosition:[2,.25,-.15],pointColorIndex:{primary:"ciano",hovered:"white",active:"white"},pointLight:{position:[0,5,0],intensity:[20,55,55],distance:15,color:["ciano","magenta","white"]},bloom:{kernelSize:1,luminanceThreshold:.1,luminanceSmoothing:.05,intensity:.5},glitch:{delay:[20,30],duration:[.3,.5],strength:[.1,.3]}}},gl=new tt.Q1f,xl=({objectUrl:e,nodesData:t=[],selectedNodeId:n,onNodeSelect:i,onNodeHover:o,gesture:r,config:s})=>{const{nodes:l}=(0,Ke.p)(e??s.objectUrl),{camera:c,gl:d}=(0,Je.D)(),u=(0,a.useMemo)(()=>new Map,[]),h=s.nodeCoords?((e,t,n=".")=>(Array.isArray(e)?e:e.split(n)).reduce((e,t)=>e&&e[t],t))(s.nodeCoords,l):null,p=h?.count??0,m=p?t.length:0,f=(0,a.useMemo)(()=>((e,t,n)=>{let a=[];for(;a.length<n;){let n=pl(e,t);a.includes(n)||a.push(n)}return a})(0,p,Math.min(p,m)),[p,m]),g=(0,a.useMemo)(()=>f.map(e=>[h.getX(e)*s.nodeSigns[0],h.getZ(e)*s.nodeSigns[2],h.getY(e)*s.nodeSigns[1]]),[h,f,s.nodeSigns]),x=(0,a.useMemo)(()=>new tt.Gu$(.3,8,8),[]),v=(0,a.useMemo)(()=>new tt.V9B({visible:!1}),[]);return(0,a.useEffect)(()=>()=>{x.dispose(),v.dispose()},[x,v]),(0,a.useEffect)(()=>{if(void 0===window.Cypress)return;const e=new tt.Pq0,t={nodes:()=>{const t=d.domElement.getBoundingClientRect(),n=[];return c.updateMatrixWorld(),u.forEach((a,i)=>{if(a.getWorldPosition(e),e.project(c),e.z<-1||e.z>1||Math.abs(e.x)>1||Math.abs(e.y)>1)return;const o=t.left+(e.x+1)*t.width/2,r=t.top+(1-e.y)*t.height/2;o>=0&&o<=window.innerWidth&&r>=0&&r<=window.innerHeight&&n.push({hash:i,x:o,y:r})}),n}};return window.__interactiveModel=t,()=>{window.__interactiveModel===t&&delete window.__interactiveModel}},[c,d,u]),(0,q.jsxs)(Qe.X8,{limit:Math.max(1,m),range:m,scale:s.nodeGroupScale,children:[(0,q.jsx)("meshBasicMaterial",{toneMapped:!1}),(0,q.jsx)("sphereGeometry",{args:[.1]}),m>0&&t.map((e,t)=>(0,q.jsx)(vl,{nodeId:e.hash,position:g[t%g.length],active:n===e.hash,onNodeSelect:i,onNodeHover:o,gesture:r,nodeRefs:u,hitGeometry:x,hitMaterial:v,config:s,primaryColor:s.pointColorIndex.primary,hoveredColor:s.pointColorIndex.hovered,activeColor:s.pointColorIndex.active},e.hash))]},m)},vl=({nodeId:e,position:t,active:n,onNodeSelect:i,onNodeHover:o,gesture:r,nodeRefs:s,hitGeometry:l,hitMaterial:c,config:d,primaryColor:u,hoveredColor:h,activeColor:p})=>{const m=(0,a.useRef)(null),[f,g]=(0,a.useState)(!1),x=tt.cj9.lerp(tt.cj9.lerp(d.nodeScale,1,d.nodeScale),1,d.nodeScale);return(0,Je.F)(e=>{const t=n?1.6+Math.sin(e.clock.getElapsedTime())/4:1;m.current.scale.setScalar(x*(n?t:f?1.8:1)),m.current.color.lerp(gl.set(ml[n?p:f?h:u]),n||f?1:Math.min(d.nodeScale,1))}),(0,q.jsxs)("group",{position:t,ref:t=>{t?s.set(e,t):s.delete(e)},children:[(0,q.jsx)(Qe.cw,{ref:m,scale:x}),(0,q.jsx)("mesh",{geometry:l,material:c,scale:x,onPointerOver:t=>{"mouse"!==t.pointerType||r.pointers.size||(t.stopPropagation(),g(!0),o?.(e))},onPointerOut:e=>{"mouse"===e.pointerType&&(g(!1),o?.(null))},onPointerUp:t=>{t.stopPropagation(),r.isTap(t)&&(r.hit=!0,i?.(e))}})]})},bl=e=>{const{scene:t,nodes:n,materials:i}=(0,Ke.p)(e.objectUrl);return(0,a.useLayoutEffect)(()=>{e.meshScale&&n.canary&&n.canary.scale.set(4,4,4),t.traverse(e=>{"Mesh"===e.type&&(e.receiveShadow=e.castShadow=!0)});const a=i[e.model.material];Object.assign(a,{wireframe:!0,metalness:e.model.metalness,roughness:Math.min(e.model.roughness??e.model.moughness??.5,1),opacity:e.model.opacity,color:new tt.Q1f(ml[e.model.color])}),a.needsUpdate=!0},[t,n,i]),(0,q.jsx)("primitive",{object:t,...e})},yl=({config:e})=>{const t=(n=e.pointLight.intensity,Math.max(...n)<10?100:10);var n;const i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useRef)(null);return(0,Je.F)(e=>{const t=e.clock.getElapsedTime();let n=15;parseInt(t)%4===1&&(n=15*Math.random()|0),i.current.position.x=Math.sin(t)/4*n,i.current.position.y=Math.cos(t)/4*n,i.current.position.z=Math.cos(t)/4*n,o.current.position.x=Math.cos(t)/4*10,o.current.position.y=Math.sin(t)/4*10,o.current.position.z=Math.sin(t)/4*10,r.current.position.x=Math.sin(t)/4*10,r.current.position.y=Math.cos(t)/4*10,r.current.position.z=Math.sin(t)/4*10}),!0===e.debug&&((0,ul._)(s,tt.F1l),(0,ul._)(l,tt.F1l),(0,ul._)(c,tt.F1l)),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("group",{ref:i,children:(0,q.jsx)("pointLight",{ref:s,color:ml[e.pointLight.color[0]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[0]*t})}),(0,q.jsx)("group",{ref:o,children:(0,q.jsx)("pointLight",{ref:l,color:ml[e.pointLight.color[1]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[1]*t})}),(0,q.jsx)("group",{ref:r,children:(0,q.jsx)("pointLight",{ref:c,color:ml[e.pointLight.color[2]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[2]*t})})]})},wl=({count:e})=>{const t=(0,a.useRef)(null),n=(0,a.useMemo)(()=>new tt.B69,[]),i=(0,a.useMemo)(()=>{const t=[];for(let n=0;n<e;n++){const e=100*Math.random(),n=20+10*Math.random(),a=.01+Math.random()/200,i=10*Math.random()-5,o=10*Math.random()-5,r=10*Math.random()-5;t.push({t:e,factor:n,speed:a,xFactor:i,yFactor:o,zFactor:r,mx:0,my:0})}return t},[e]);return(0,Je.F)(()=>{i.forEach((e,a)=>{let{t:i,factor:o,speed:r,xFactor:s,yFactor:l,zFactor:c}=e;i=e.t+=r/4;const d=Math.cos(i)+Math.sin(1*i)/10,u=Math.sin(i)+Math.cos(2*i)/10,h=Math.cos(i)/6;n.position.set(e.mx/10*d+s+Math.cos(i/10*o)+Math.sin(1*i)*o/10,e.my/10*u+l+Math.sin(i/10*o)+Math.cos(2*i)*o/10,e.my/10*u+c+Math.cos(i/10*o)+Math.sin(3*i)*o/10),n.scale.set(h,h,h),n.rotation.set(5*h,5*h,5*h),n.updateMatrix(),t.current.setMatrixAt(a,n.matrix)}),t.current.instanceMatrix.needsUpdate=!0}),(0,q.jsx)(q.Fragment,{children:(0,q.jsxs)("instancedMesh",{ref:t,args:[null,null,e],children:[(0,q.jsx)("boxGeometry",{args:[1]}),(0,q.jsx)("pointsMaterial",{color:ml.magenta,size:.02,transparent:!0,sizeAttenuation:!1,opacity:.3})]})})};(0,Je.e)({OC:hl.N});const jl=({config:e})=>{const t=(0,a.useRef)(null),{camera:n,gl:i}=(0,Je.D)();return(0,a.useEffect)(()=>{if(!e.debug)return;const a=new hl.N(n,i.domElement);return a.addEventListener("change",()=>{console.log(n.position),console.log(t.current.target)}),()=>a.dispose()},[t,n,i.domElement]),(0,a.useEffect)(()=>{t.current&&e.targetPosition&&(t.current.target.set(e.targetPosition[0],e.targetPosition[1],e.targetPosition[2]),t.current.update())},[t,n,i,e.targetPosition]),(0,q.jsx)(Ze.N,{ref:t,args:[n,i.domElement],minPolarAngle:Math.PI/2.8,maxPolarAngle:Math.PI/1.8})};var kl=n(9082),Al=n(9137);const Ml=new tt.Pq0(-8,-.128,11);var Sl=n(4860);const Pl={gallery:[1,1,1,1,1],neon:[.3,.4,4.5,4.5,.35],noir:[.1,1.3,.15,.15,0]},Cl={rings:1,square:2,dots:3};function $l(e,t){e.intensity=t,e.visible=t>0}const zl={"shadow-camera-left":-1.8,"shadow-camera-right":1.8,"shadow-camera-top":1.8,"shadow-camera-bottom":-1.8,"shadow-camera-far":12,"shadow-intensity":.75};function Il(){const e=128,t=new Uint8Array(65536),n=[[3,1],[-1,4],[5,-4],[-5,-7],[2,11],[-14,3],[16,13],[7,-21]];for(let i=0;i<16384;i++){let a=0,o=0,r=0;for(let t=0;t<n.length;t++){const[s,l]=n[t],c=(s*(i%e)+l*Math.floor(i/e))*(2*Math.PI/e)+t*t,d=Math.cos(c)/Math.sqrt(s*s+l*l);a+=s*d,o+=l*d,r+=Math.sin(c)}t[4*i]=128+20*a,t[4*i+1]=128+20*o,t[4*i+2]=128+15*r,t[4*i+3]=255}const a=new tt.GYF(t,e,e);return a.wrapS=a.wrapT=1e3,a.magFilter=1006,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Nl={name:"CanaryWater",uniforms:{...Sl.J.ReflectorShader.uniforms,uTime:{value:0},uOpacity:{value:0},uNormal:{value:null},uDepth:{value:null},uWorldFromClip:{value:new tt.kn4},uPedestal:{value:Ml},uRimColor:{value:new tt.Q1f},uDrops:{value:null}},vertexShader:"\n    uniform mat4 textureMatrix;\n    uniform vec3 uPedestal;\n    varying vec4 vReflection;\n    varying vec3 vWorld;\n    varying vec3 vXZ;\n    varying vec2 vMirrorScale;\n    void main() {\n      // The 14-degree paper camera pulls back as the viewport narrows. The\n      // 30/35-degree statue and orbit cameras keep the original footprint.\n      float paper = smoothstep(3.8, 8.0, projectionMatrix[1][1]);\n      float reach = max(1.0, length(cameraPosition.xz) / 7.2);\n      float extent = mix(1.0, reach, paper);\n      vMirrorScale = vec2(1.0 / extent, mix(1.0, 0.34 / reach, paper));\n      // One continuous patch follows the corridor between the two landings.\n      // Keep its projection in the reflector's local XY, even at the far end.\n      vec2 route = uPedestal.xz - modelMatrix[3].xz;\n      float halfLength = 0.5 * length(route);\n      vec2 axis = route / (2.0 * halfLength);\n      vec2 patchSize = vec2(halfLength, 0.0) + 8.0 * extent;\n      vXZ = vec3(position.xy * (patchSize / 40.0), halfLength);\n      vec2 offset = route * 0.5 + axis * vXZ.x + vec2(axis.y, -axis.x) * vXZ.y;\n      vec4 plane = vec4(offset.x, -offset.y, 0.0, 1.0);\n      vWorld = (modelMatrix * plane).xyz;\n      vReflection = textureMatrix * plane;\n      gl_Position = projectionMatrix * modelViewMatrix * plane;\n    }\n  ",fragmentShader:"\n    uniform sampler2D tDiffuse;\n    uniform sampler2D uNormal;\n    uniform float uTime;\n    uniform float uOpacity;\n    uniform vec3 uRimColor;\n    uniform mat4 textureMatrix;\n    #ifndef LOW_WATER\n      uniform sampler2D uDepth;\n      uniform mat4 uWorldFromClip;\n    #endif\n    uniform vec4 uDrops[4];\n    uniform vec3 uFeet[2];\n    varying vec4 vReflection;\n    varying vec3 vWorld;\n    varying vec3 vXZ;\n    varying vec2 vMirrorScale;\n\n    // A dispersing packet: the short waves trail the leading edge, then die away.\n    vec2 ring(vec4 drop) {\n      float age = uTime - drop.z;\n      if (drop.w == 0.0 || age <= 0.0 || age >= 3.8) return vec2(0.0);\n      vec2 delta = vWorld.xz - drop.xy;\n      float dist = length(delta);\n      float offset = dist - 0.39 * age;\n      float width = 0.095 + 0.045 * age;\n      float band = offset / width;\n      float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);\n      float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, 3.8, age));\n      float phase = offset * (50.0 - 18.0 * offset);\n      // Fade subpixel crests before their reflected highlights start to flicker.\n      float resolved = 1.0 - smoothstep(1.0, 3.1, fwidth(phase));\n      return delta / max(dist, 0.045) * cos(phase) * envelope * amplitude * resolved * drop.w;\n    }\n\n    // Filter radiance and coverage together. The transparent target already\n    // contains coverage-weighted RGB, including along the feather tips.\n    vec4 reflection(vec2 uv, float roughness) {\n      #ifdef LOW_WATER\n        return textureLod(tDiffuse, uv, 0.85 * roughness);\n      #elif defined(MAX_WATER)\n        // Resolve the projected pixel even at a sharp contact. Ripple compression\n        // can span several mirror texels, independent of the capture scale.\n        vec2 size = vec2(textureSize(tDiffuse, 0));\n        vec2 dx = dFdx(uv) * size;\n        vec2 dy = dFdy(uv) * size;\n        float footprint = max(dot(dx, dx), dot(dy, dy));\n        float lod = max(0.0, 0.5 * log2(max(1.0, footprint)) - 0.35);\n        // Keep a narrow core across feather barbs. Only the long axis of the\n        // reflection spreads appreciably with the depth-derived optical path.\n        vec2 radius = vec2(0.38, 0.38) + vec2(0.18, 0.72) * roughness;\n        vec2 tap = min(radius, (size - 1.0) * vec2(0.5, 0.25)) / size;\n        vec2 bounds = min(vec2(0.5), vec2(0.5) / size + tap * vec2(1.0, 2.0));\n        uv = clamp(uv, bounds, 1.0 - bounds);\n        vec4 core = textureLod(tDiffuse, uv, lod);\n        vec4 inner = textureLod(tDiffuse, uv + tap, lod)\n                   + textureLod(tDiffuse, uv - tap, lod);\n        tap.x = -tap.x;\n        inner += textureLod(tDiffuse, uv + tap, lod)\n               + textureLod(tDiffuse, uv - tap, lod);\n        vec2 tail = vec2(0.0, 2.0 * tap.y);\n        vec4 outer = textureLod(tDiffuse, uv + tail, lod)\n                   + textureLod(tDiffuse, uv - tail, lod);\n        return mix(mix(core, 0.25 * inner, 0.44 + 0.14 * roughness),\n                   0.5 * outer, 0.14 * roughness);\n      #else\n        vec4 center = textureLod(tDiffuse, uv, 0.65 * roughness);\n        if (roughness < 0.02) return center;\n        vec2 stepUV = vec2(0.8, 1.35) * roughness / vec2(textureSize(tDiffuse, 0));\n        float lod = 1.4 * roughness;\n        vec4 sides = textureLod(tDiffuse, uv + stepUV, lod)\n                   + textureLod(tDiffuse, uv - stepUV, lod);\n        stepUV.x = -stepUV.x;\n        sides += textureLod(tDiffuse, uv + stepUV, lod)\n               + textureLod(tDiffuse, uv - stepUV, lod);\n        return mix(center, 0.25 * sides, 0.56 * roughness);\n      #endif\n    }\n\n    void main() {\n      float radius = length(vec2(max(0.0, abs(vXZ.x) - vXZ.z), vXZ.y));\n      float fade = 1.0 - smoothstep(1.4, 7.5, radius);\n      float mirrorFade = 1.0 - smoothstep(1.4, 7.5, radius * vMirrorScale.x);\n      if (mirrorFade <= 0.0) discard;\n      vec3 view = normalize(cameraPosition - vWorld);\n      vec2 p = vWorld.xz * 0.56;\n      vec2 rings = ring(uDrops[0]) + ring(uDrops[1]) + ring(uDrops[2]) + ring(uDrops[3]);\n      // Limit constructive interference between overlapping footfalls smoothly.\n      rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));\n      vec2 slope = (texture2D(uNormal, p).rg - 0.5) * 0.018 + rings;\n      vec3 normal = normalize(vec3(slope.x, 1.0, slope.y));\n      float cosine = clamp(dot(normal, view), 0.0, 1.0);\n      float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);\n\n      // Only contact waves deflect rays. Project the displacement in the plane's\n      // own basis, so orbit, camera roll and asymmetric frusta stay registered.\n      float foot = min(distance(vWorld, uFeet[0]), distance(vWorld, uFeet[1]));\n      float freeWater = smoothstep(0.13, 0.38, foot);\n      vec2 offset = rings * freeWater * 0.32;\n      vec4 projected = vReflection + textureMatrix * vec4(offset.x, -offset.y, 0.0, 0.0);\n      vec2 uv = projected.xy / max(projected.w, 0.0001);\n      vec2 edge = min(uv, 1.0 - uv);\n      float inFrame = smoothstep(0.0, 0.005, min(edge.x, edge.y));\n      float path = max(0.0, foot * vMirrorScale.y - 0.12);\n      #ifndef LOW_WATER\n        // Oblique clipping changes the depth row. Unproject the actual skinned\n        // surface rather than estimating its height from conventional near/far.\n        float depth = texture2D(uDepth, uv).r;\n        if (depth < 1.0) {\n          vec4 hit = uWorldFromClip * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);\n          float height = max(0.0, hit.y / max(hit.w, 0.00001) - vWorld.y);\n          path = height * vMirrorScale.y / max(view.y, 0.18 * vMirrorScale.y);\n        }\n      #endif\n      float roughness = smoothstep(0.075, 1.85, path);\n      float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);\n      vec4 mirror = reflection(uv, roughness) * (inFrame * strength * exp(-0.27 * path));\n      vec4 water = mirror * mirrorFade;\n      vec2 ray = view.xz / max(0.1, view.y);\n      float mist = texture2D(uNormal, p * 0.095 + ray * 0.004).b;\n      if (fade > 0.0) {\n        vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uRimColor) * length(rings) * (0.42 + fresnel);\n\n        // Keep highlights additive: bright rims must not turn clear water opaque.\n        float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);\n        vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uRimColor;\n        water += vec4(sheen + sky * film * (0.72 + mist * mist), film) * fade;\n      }\n      if (water.a <= 0.0) discard;\n      gl_FragColor = vec4(water.rgb / water.a, water.a * uOpacity);\n      #include <colorspace_fragment>\n    }\n  "},Fl={low:{pixels:196608,scale:1,shadowSize:128,blur:1.2,active:.032,idle:.08,david:.16,orbit:.05},medium:{pixels:786432,scale:1,shadowSize:384,blur:3,active:0,idle:.04,david:.1,orbit:.032},max:{pixels:3686400,scale:1.5,shadowSize:768,blur:4,active:0,idle:0,david:.032,orbit:0}};function Tl(e){e.uniforms.uFeet=this.userData.contacts,e.vertexShader=`varying vec2 vFloor; varying vec3 vWorld;\n${e.vertexShader}`.replace("#include <begin_vertex>","#include <begin_vertex>\n      vFloor = position.xy;\n      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;"),e.fragmentShader=`\n    uniform vec3 uFeet[2];\n    varying vec2 vFloor;\n    varying vec3 vWorld;\n    float footprint(vec3 foot) {\n      vec3 d = vWorld - foot;\n      // Height of the toe above this floor point: the patch widens and fades as it lifts.\n      float h = max(0.0, -d.y - 0.026);\n      float spread = 1.0 + h * 9.0;\n      d.y = 0.0;\n      d.xz *= vec2(16.0, 9.0) / spread;\n      float r2 = dot(d, d);\n      float lift = 1.0 - smoothstep(0.06, 0.34, h);\n      float fall = lift / (spread * spread);\n      return fall * (0.76 * exp(-r2) + 0.24 * exp(-0.25 * r2));\n    }\n    ${e.fragmentShader}\n  `.replace("#include <tonemapping_fragment>","\n    float contact = max(footprint(uFeet[0]), footprint(uFeet[1]));\n    gl_FragColor.a += (opacity - gl_FragColor.a) * contact * 0.86;\n    gl_FragColor.a *= 1.0 - smoothstep(1.1, 4.0, length(vFloor));\n  ")}function Ll(e,t){const{shadow:n}=e,a=t.shadowSize,{map:i,mapPass:o}=n;(i&&(i.width!==a||i.height!==a)||o&&(o.width!==a||o.height!==a))&&(n.dispose(),n.map=null,n.mapPass=null),n.mapSize.set(a,a),n.radius=t.blur}function _l(e,t,n){if(n&&(e.touchdown=n.touchdown),e.pendingUntil=0,e.rippleUntil=0,e.pending[0]=e.pending[1]=!1,e.lifted[0]=e.lifted[1]=!1,e.stepAt[0]=e.stepAt[1]=-1,t)for(let a=0;a<t.uDrops.value.length;a++)t.uDrops.value[a].w=0}function Dl({stageRef:e,y:t,reducedMotion:n,isMobile:i,degraded:o}){const r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useMemo)(()=>({contacts:{value:[new tt.Pq0(0,10,0),new tt.Pq0(0,10,0)]}}),[]),d=(0,a.useMemo)(()=>({uOpacity:{value:0},uTime:{value:0},uStyle:{value:0}}),[]),u=e.current.look.quality??"medium",h="low"===u||"medium"===u&&(i||o||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4),p=h?Fl.low:Fl[u],m=(0,a.useMemo)(Il,[]),f=(0,a.useMemo)(()=>({drops:Array.from({length:4},()=>new tt.IUQ(0,0,-10,0)),rippleUntil:0,waterVisible:!1,waterStart:0,lastShadow:-1,key:null,shadowKeys:[],tier:null,pose:null,moving:!1,revealing:!1,blinking:!1,animation:null,showcase:!1,degraded:null,phase:null,davidNodes:null,paperNodes:null,davidLighting:null,davidHeat:null,heatStep:0,palette:null,lines:null,lights3d:0,lightsDavid:0,lighting:null,intensity:0,surface:null,wireStyle:null,reducedMotion:null,lifted:[!1,!1],pending:[!1,!1],pendingUntil:0,stepAt:[-1,-1],drop:0,touchdown:0}),[]),g=p===Fl.max&&i,x=(0,a.useMemo)(()=>{const t=function(e,t,n,a){const i=e===Fl.low,o=e===Fl.max,r=a?1769472:e.pixels,s=o&&!a?3072:2048,l=new Sl.J(new tt.bdM(80,80),{textureWidth:1,textureHeight:1,multisample:0,shader:Nl}),{material:c}=l;c.uniforms.uNormal.value=n,c.uniforms.uFeet=t,c.transparent=!0,c.depthWrite=!1,l.visible=!1,i&&(c.defines.LOW_WATER=1),o&&(c.defines.MAX_WATER=1);const d=l.getRenderTarget();if(!i){const e=o?1015:1014;d.depthTexture=new tt.VCu(d.width,d.height,e),c.uniforms.uDepth.value=d.depthTexture}const{texture:u}=d;u.magFilter=1006,u.generateMipmaps=!0,u.minFilter=1008;const h=new tt.kn4,p=new tt.kn4,m=new tt.kn4;let f=0,g=0;l.lastCapture=-1;const x=[],v=[],b=[],y=e=>{if(e.isLight)e.layers.enable(1);else if(e.isMesh&&e.layers.isEnabled(1)){if(l.facetUniforms??=e.material.userData?.facetUniforms,!i)return;e.name.startsWith("contour-plumage-")?b.push(e):x.push(e)}};l.bindRig=e=>{l.facetUniforms=null,x.length=b.length=0,e.traverse(y),v.length=x.length};const w=l.onBeforeRender;return l.onBeforeRender=(t,n,a)=>{if(a.matrixWorld.elements[13]<=l.matrixWorld.elements[13]+1e-4)return;const{width:o,height:u}=t.domElement;if(o!==f||u!==g){f=o,g=u;const n=Math.min(s,t.capabilities.maxTextureSize),a=Math.min(e.scale,Math.sqrt(r/(o*u)),n/Math.max(o,u));d.setSize(Math.max(1,Math.round(o*a)),Math.max(1,Math.round(u*a))),l.forceUpdate=!0}if(!l.forceUpdate&&p.equals(a.projectionMatrix)&&m.equals(l.matrixWorld)&&(h.equals(a.matrixWorld)||l.frameTime-l.lastCapture<l.orbitInterval))return;const y=l.getReflectionCamera(a);y.layers.set(1);for(let e=0;e<b.length;e++)b[e].layers.disable(1);for(let e=0;e<x.length;e++){const t=x[e];v[e]=t.material;const n=t.material.userData?.reflectionMaterial;n&&(t.material=n)}const j=l.facetUniforms,k=j?.uFacetWaterMap.value,A=j?.uFacetWaterOn.value;j&&(j.uFacetWaterMap.value=null,j.uFacetWaterOn.value=0);try{w.call(l,t,n,a),l.lastCapture=l.frameTime,h.copy(a.matrixWorld),p.copy(a.projectionMatrix),m.copy(l.matrixWorld),i||c.uniforms.uWorldFromClip.value.copy(y.projectionMatrix).invert().premultiply(y.matrixWorld)}finally{j&&(j.uFacetWaterMap.value=k,j.uFacetWaterOn.value=A);for(let e=0;e<x.length;e++)x[e].material=v[e];for(let e=0;e<b.length;e++)b[e].layers.enable(1)}},l}(p,c.contacts,m,g);return t.material.uniforms.uDrops.value=f.drops,t.onAfterRender=()=>{e.current.waterRendered=!0},t},[p,c,m,f,e,g]);return(0,a.useLayoutEffect)(()=>{const t=e.current;return t.waterMirror=x,()=>{t.waterMirror=null}},[e,x]),(0,a.useEffect)(()=>()=>m.dispose(),[m]),(0,a.useEffect)(()=>()=>{x.geometry.dispose(),x.dispose()},[x]),(0,Je.F)(({clock:a,scene:i,controls:d,invalidate:u})=>{const{feet:m,gridOpacity:g,waterBlend:v,waterOpacity:b,look:y,keyLight:w,rimLight:j,floorPose:k,rigShowcase:A,blinkActive:M,phase:S,transition:P,getDavidNodes:C,getCanaryNodes:$,lights3d:z,lightsDavid:I,davidHeat:N,davidHeatFade:F}=e.current;e.current.rippleUntil=0;const T="water"===y.floor,L=(T?b:g)>.005,_=g>.005&&!!k&&(!T||0===v),D=z>0&&"off"!==y.floor?w:null,E=!!D&&L&&_,R=f.tier!==p;if(R){for(let e=0;e<f.shadowKeys.length;e++)Ll(f.shadowKeys[e],p);f.tier=p}const B=E&&(R||!l.current.visible||f.key!==D);if(l.current.visible=E,f.key!==D&&(f.key&&(f.key.castShadow=!1),D&&(f.shadowKeys.includes(D)||(f.shadowKeys.push(D),Ll(D,p)),D.castShadow=!0,D.shadow.autoUpdate=!1),f.key=D),D&&!E&&(D.shadow.needsUpdate=!1),r.current.visible=L,!L)return x.visible=f.waterVisible=!1,void _l(f,null,k);const H=T?e.current.node3dBlend*(1-v):1;r.current.position.set(m?m.x*H:0,t,m?m.y*H:0);const W=a.elapsedTime,q=f.pose!==k,O=!!P||A&&k?.moving,V=O!==f.moving||q||f.lighting!==y.lighting||f.surface!==y.surface||f.reducedMotion!==n;f.moving=O,f.pose=k;const G=c.contacts.value;_?(G[0].copy(k.feet[0]),G[1].copy(k.feet[1])):(G[0].copy(r.current.position),G[1].copy(Ml));const U=z>0&&!n&&("aurora"===y.lighting||"storm"===y.lighting),Y=f.lights3d!==z||f.lightsDavid!==I||f.intensity!==y.lightIntensity;f.lights3d=z,f.lightsDavid=I,f.lighting=y.lighting,f.intensity=y.lightIntensity,f.surface=y.surface,f.reducedMotion=n;const X="david"===S,K=A&&k?.revealing,Q=!!P||K||O&&"idle"!==y.animation,Z=X?p.david:Q?p.active:p.idle,J="2d"!==S&&!!M,ee=O||K||U||X&&!n&&k,te=T&&(J||f.blinking||ee&&W-x.lastCapture>=Z);if(l.current.opacity=g*("water"===y.floor?.58:.8),E){const e=O||"aurora"===y.lighting&&!n,t=h?!te&&W-f.lastShadow>=.064||W-f.lastShadow>.1:Q||W-f.lastShadow>=p.idle,a=B||V||e&&t;a&&(f.lastShadow=W),D.shadow.needsUpdate=a}if(s.current.visible=void 0!==Cl[y.floor],s.current.visible){const{uniforms:e}=s.current.material;e.uOpacity.value=g,e.uStyle.value=Cl[y.floor],e.uTime.value=n?5.9375:a.elapsedTime}const ne=x.visible;if(x.visible=T,!x.visible)return f.waterVisible=!1,void _l(f,null,k);const ae=!ne||q||f.davidNodes!==C||f.paperNodes!==$;ae&&x.bindRig(i),f.davidNodes=C,f.paperNodes=$,f.waterVisible||(_l(f,x.material.uniforms,k),f.waterStart=W),f.waterVisible=!0,x.frameTime=W;const ie=X&&d?.autoRotate?p.orbit:0,oe=Math.round(32*(F??0)),re=!h&&X&&(f.davidHeat!==N||f.heatStep!==oe);x.forceUpdate||=V||te||Y||ae||re||f.degraded!==o||f.revealing!==K||f.animation!==y.animation||f.showcase!==A||f.phase!==S||x.orbitInterval!==ie||f.davidLighting!==y.davidLighting||f.palette!==y.palette2d||f.lines!==y.lines2d||f.wireStyle!==y.wireStyle,x.orbitInterval=ie,f.wireStyle=y.wireStyle,f.phase=S,f.davidLighting=y.davidLighting,f.davidHeat=N,f.heatStep=oe,f.palette=y.palette2d,f.lines=y.lines2d,f.blinking=J,f.revealing=K,f.animation=y.animation,f.showcase=A,f.degraded=o;const se=x.material.uniforms,le=n?1:tt.cj9.smoothstep(W-f.waterStart,0,.4);"2d"===S&&le<1&&u(),se.uOpacity.value=b*le,se.uTime.value=n?0:W,n||!_||"3d"!==S&&"3d->david"!==S?_l(f,se,k):function(e,t,n,a,i,o){const r=t.uDrops.value;n.touchdown<e.touchdown&&_l(e,t,n),n.touchdown>e.touchdown&&(e.touchdown=n.touchdown,e.pendingUntil=a+1.2,e.pending[0]=e.pending[1]=!0);const s=a<e.pendingUntil;for(let l=0;l<2;l++){const t=n.feet[l],c=t.y-o,d=c<.045;i?c>.09&&(e.lifted[l]=!0):e.lifted[l]=!1;const u=s&&e.pending[l]&&d,h=d&&e.lifted[l]&&a-e.stepAt[l]>.18;(u||h)&&(r[e.drop].set(t.x,t.z,a,u?.068:.038),e.drop=(e.drop+1)%r.length,e.stepAt[l]=a,e.rippleUntil=a+3.8,e.pending[l]=!1),d&&(e.lifted[l]=!1)}}(f,se,k,W,A&&"walk"===y.animation,t),e.current.rippleUntil=le<1?f.waterStart+.4:f.rippleUntil,j&&(z||I)?se.uRimColor.value.copy(j.color).multiplyScalar(j.intensity/(1.5+j.intensity)):se.uRimColor.value.setRGB(0,0,0)}),(0,q.jsx)(q.Fragment,{children:(0,q.jsxs)("group",{ref:r,position:[0,t,0],visible:!1,rotation:[-Math.PI/2,0,0],children:[(0,q.jsx)("primitive",{object:x,renderOrder:-2}),(0,q.jsxs)("mesh",{ref:s,renderOrder:-2,children:[(0,q.jsx)("planeGeometry",{args:[28,28]}),(0,q.jsx)("shaderMaterial",{uniforms:d,vertexShader:"\n  varying vec2 vXZ;\n  void main() {\n    vXZ = vec2(position.x, -position.y);\n    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  }\n",fragmentShader:"\n  uniform float uOpacity;\n  uniform float uTime;\n  uniform float uStyle;\n  varying vec2 vXZ;\n\n  float lineAA(float coord, float width) {\n    float d = abs(fract(coord + 0.5) - 0.5);\n    return 1.0 - smoothstep(0.0, fwidth(coord) * width, d);\n  }\n\n  void main() {\n    vec2 q = vXZ;\n    float r = length(q);\n    float falloff = exp(-r * r / 12.0);\n    vec3 cyan = vec3(0.004, 1.0, 1.0);\n    vec3 magenta = vec3(0.902, 0.0, 0.478);\n    vec3 tint = mix(cyan, magenta, smoothstep(0.7, 4.8, r));\n\n    float wave = fract(uTime * 0.16);\n    float offset = (r - wave * 7.0) / 0.22;\n    float pulse = exp(-offset * offset) * (1.0 - wave);\n    float alpha;\n\n    if (uStyle < 1.5) {\n      float rings = lineAA(r * 2.0, 1.2) * 0.32;\n      float major = lineAA(r * 0.5, 1.6) * 0.3;\n      float spokes = lineAA(atan(q.y, q.x) / 6.2831853 * 24.0, 1.0)\n        * smoothstep(0.85, 1.4, r) * 0.13;\n      alpha = max(max(rings, major), spokes) * (1.0 + pulse * 2.4) + pulse * 0.08;\n    } else if (uStyle < 2.5) {\n      vec2 g = q * 2.0;\n      float minor = max(lineAA(g.x, 1.1), lineAA(g.y, 1.1)) * 0.26;\n      float major = max(lineAA(q.x * 0.5, 1.5), lineAA(q.y * 0.5, 1.5)) * 0.3;\n      alpha = max(minor, major) * (1.0 + pulse * 2.4) + pulse * 0.06;\n    } else {\n      vec2 p = q / 0.26;\n      vec2 cell = vec2(1.0, 1.7320508);\n      vec2 a = mod(p, cell) - cell * 0.5;\n      vec2 b = mod(p - cell * 0.5, cell) - cell * 0.5;\n      float d = length(dot(a, a) < dot(b, b) ? a : b);\n      float radius = 0.045 + pulse * 0.05;\n      float dots = 1.0 - smoothstep(radius, radius + fwidth(d) * 1.5, d);\n      alpha = dots * (0.42 + pulse * 1.6);\n    }\n\n    alpha = (alpha * falloff + 0.016 * exp(-r * r / 1.5)) * uOpacity;\n    gl_FragColor = vec4(tint, alpha);\n  }\n",transparent:!0,depthWrite:!1,toneMapped:!1})]}),(0,q.jsxs)("mesh",{receiveShadow:!0,renderOrder:-1,children:[(0,q.jsx)("planeGeometry",{args:[8,8]}),(0,q.jsx)("shadowMaterial",{ref:l,depthWrite:!1,userData:c,onBeforeCompile:Tl})]})]})})}const El={neon:[{type:"directional",color:"#ff2fa0",position:[-2.5,1.5,3],intensity:2.6},{type:"directional",color:"#01ffff",position:[-3,.6,-2.2],intensity:3},{type:"directional",color:"#ffffff",position:[3,2,2],intensity:.5},{type:"ambient",color:"#2a1030",intensity:.25}],sunset:[{type:"directional",color:"#ffb347",position:[4,.6,1.5],intensity:3},{type:"directional",color:"#7b4dff",position:[-3,2.5,-2],intensity:1.4},{type:"hemisphere",color:"#ffcf8a",ground:"#3b1f4a",intensity:.5}],aurora:[{type:"spot",color:"#fff3dc",position:[1.2,2.6,2.1],intensity:8.6,angle:.85,penumbra:.84},{type:"point",color:"#01ffff",position:[-2.1,.85,.55],intensity:10.5,drift:.29,phase:0},{type:"point",color:"#ff168e",position:[.38,1.1,-2.15],intensity:13,drift:.23,phase:2.4},{type:"hemisphere",color:"#efeaff",ground:"#744b9b",intensity:.92,breathe:!0}],spotlight:[{type:"spot",color:"#ffffff",position:[.4,4.5,.8],intensity:60,angle:.42,penumbra:.55},{type:"directional",color:"#01ffff",position:[-2.5,.8,-3],intensity:.6},{type:"ambient",color:"#ffffff",intensity:.04}]};function Rl({spec:e,mood:t,stageRef:n,reducedMotion:i,index:o}){const r=(0,a.useRef)(null),{type:s,color:l,ground:c,position:d,angle:u,penumbra:h}=e;return(0,Je.F)(a=>{const s=r.current,{lights3d:l,look:c}=n.current,u=c.lighting===t?l*c.lightIntensity:0;if(!u)return void(s.visible&&$l(s,0));0===o&&(n.current.keyLight=s),1===o&&(n.current.rimLight=s);const h=i?1:a.clock.elapsedTime;let p=e.intensity*u;if(e.drift){const t=e.phase+h*e.drift,n=Math.sin(t);s.position.set(d[0]+.32*n,d[1]+.46*Math.cos(t),d[2]+.24*n),p*=1+.16*n}e.breathe&&(p*=1+.09*Math.sin(.42*h)),$l(s,p)}),"ambient"===s?(0,q.jsx)("ambientLight",{ref:r,color:l,intensity:0}):"hemisphere"===s?(0,q.jsx)("hemisphereLight",{ref:r,args:[l,c,0]}):"point"===s?(0,q.jsx)("pointLight",{ref:r,color:l,distance:8,decay:1.4,intensity:0}):"spot"===s?(0,q.jsx)("spotLight",{ref:r,color:l,position:d,angle:u,penumbra:h,decay:1.2,intensity:0,"shadow-intensity":.75}):(0,q.jsx)("directionalLight",{ref:r,color:l,position:d,intensity:0,...0===o&&zl})}function Bl({stageRef:e,reducedMotion:t}){return Object.entries(El).flatMap(([n,a])=>a.map((a,i)=>(0,q.jsx)(Rl,{spec:a,mood:n,index:i,stageRef:e,reducedMotion:t},`${n}-${i}`)))}function Hl({stageRef:e}){const t=(0,a.useRef)(null),n=(0,a.useRef)(null),i=(0,a.useRef)(null);return(0,Je.F)(()=>{const{lights3d:a,look:o}=e.current,r="noir"===o.lighting?a*o.lightIntensity:0;$l(t.current,3.2*r),r>0&&(e.current.keyLight=t.current,e.current.rimLight=n.current),$l(n.current,.9*r),$l(i.current,.08*r)}),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("directionalLight",{ref:t,position:[1.2,5,1.6],intensity:0,color:"#ffffff",...zl}),(0,q.jsx)("directionalLight",{ref:n,position:[-3,1.2,-3.5],intensity:0,color:"#e6007a"}),(0,q.jsx)("ambientLight",{ref:i,intensity:0})]})}const Wl="/static/david.glb",ql="/static/fig-leaf.glb",Ol="/static/draco/",Vl=new tt.Pq0(-.108,1.992,.002).add(Ml),Gl=new tt.Pq0(-.03,.96,0).add(Ml),Ul={color:"#e6e1d8",roughness:.56,metalness:0};function Yl(e,t){e.traverse(e=>{e instanceof tt.eaF&&(e.geometry.getAttribute("normal")||e.geometry.computeVertexNormals(),e.material=t,e.layers.enable(1),e.raycast=()=>{})})}const Xl=new tt.Pq0(0,0,1),Kl=a.memo(function({placements:e,material:t,hoveredId:n,selectedId:i}){const o=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{const t=o.current,a=new tt.B69,r=new tt.Pq0,s=new tt.Q1f;e.forEach(({address:e,pos:o,normal:l,p:c},d)=>{const u=e===n||e===i,h=tt.cj9.clamp((c-.15)/.7,0,1);r.fromArray(l),a.position.fromArray(o).addScaledVector(r,.0015),a.quaternion.setFromUnitVectors(Xl,r),a.scale.setScalar((.009+.004*h)*(u?1.6:1)),a.updateMatrix(),t.setMatrixAt(d,a.matrix),t.setColorAt(d,s.set(u?"#01ffff":p))}),t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,t.computeBoundingSphere()},[e,n,i]),(0,q.jsx)("instancedMesh",{ref:o,args:[void 0,t,e.length],children:(0,q.jsx)("circleGeometry",{args:[1,24]})})}),Ql=new tt.Pq0,Zl=new tt.Pq0;function Jl({placements:e,stageRef:t,onHover:n,onSelect:i}){const o=(0,Je.D)(e=>e.camera),r=(0,Je.D)(e=>e.gl.domElement),s=(0,a.useMemo)(()=>e.map(({address:e,pos:t,normal:n})=>({address:e,position:new tt.Pq0(...t).add(Ml),normal:new tt.Pq0(...n)})),[e]);return(0,a.useEffect)(()=>{const e=new Map;let a=!1,l=null;const c=e=>{const t=r.getBoundingClientRect(),n="mouse"===e.pointerType?10:28;let a=null,i=1/0;for(const{address:r,position:l,normal:c}of s){const s=Ql.copy(o.position).sub(l).length();if(Ql.dot(c)<=0)continue;Zl.copy(l).project(o);const d=Math.hypot(t.left+(Zl.x+1)/2*t.width-e.clientX,t.top+(1-Zl.y)/2*t.height-e.clientY),u=d+60*s;d<=n&&u<i&&(a=r,i=u)}return a},d=e=>{e!==l&&(l=e,n?.(e))},u=e=>Boolean(t.current.canaryHit?.(e.clientX,e.clientY,e.pointerType)),h=n=>{t.current.davidInteractive&&(a=e.size>0,e.set(n.pointerId,{x:n.clientX,y:n.clientY,canary:u(n)}))},p=n=>{if(!t.current.davidInteractive)return null!==l&&d(null),void(r.style.cursor="");const i=e.get(n.pointerId);if(i)Math.hypot(n.clientX-i.x,n.clientY-i.y)>6&&(a=!0);else{if("mouse"!==n.pointerType)return;const e=u(n);d(e?null:c(n)),r.style.cursor=e||l?"pointer":""}},m=n=>{const o=e.get(n.pointerId);e.delete(n.pointerId)&&t.current.davidInteractive&&!a&&0===n.button&&(o.canary&&u(n)?t.current.pokeCanary?.():i?.(c(n)))},f=t=>{e.delete(t.pointerId)},g=e=>{"mouse"===e.pointerType&&(d(null),r.style.cursor="")};return r.addEventListener("pointerdown",h),r.addEventListener("pointermove",p),r.addEventListener("pointerup",m),r.addEventListener("pointercancel",f),r.addEventListener("pointerleave",g),()=>{r.removeEventListener("pointerdown",h),r.removeEventListener("pointermove",p),r.removeEventListener("pointerup",m),r.removeEventListener("pointercancel",f),r.removeEventListener("pointerleave",g),r.style.cursor=""}},[o,r,s,t,n,i]),(0,a.useEffect)(()=>(t.current.getDavidNodes=()=>{if(!t.current.davidInteractive)return[];const e=r.getBoundingClientRect(),n=[];o.updateMatrixWorld();for(const{address:t,position:a,normal:i}of s){if(Ql.copy(o.position).sub(a).dot(i)<=0)continue;if(Zl.copy(a).project(o),Zl.z<-1||Zl.z>1||Math.abs(Zl.x)>1||Math.abs(Zl.y)>1)continue;const r=e.left+(Zl.x+1)*e.width/2,s=e.top+(1-Zl.y)*e.height/2;r>=0&&r<=window.innerWidth&&s>=0&&s<=window.innerHeight&&n.push({hash:t,x:r,y:s})}return n},()=>{t.current.getDavidNodes=null}),[o,r,s,t]),null}function ec({stageRef:e,placements:t=[],heat:n=[],hoveredId:i,selectedId:o,onHover:r,onSelect:s,onReady:l}){const{scene:c}=(0,Ke.p)(Wl,Ol),{scene:d}=(0,Ke.p)(ql,Ol),u=(0,a.useMemo)(()=>c.clone(!0),[c]),h=(0,a.useMemo)(()=>d.clone(!0),[d]),{material:m,uniforms:f}=(0,a.useMemo)(()=>function(){const e=()=>Array.from({length:8},()=>new tt.Pq0),t={uHeatA:{value:e()},uHeatB:{value:e()},uHeatO:{value:e()},uHeatP:{value:Array.from({length:8},()=>new tt.IUQ)},uHeatCount:{value:0},uHeatFade:{value:0},uHeatColor:{value:new tt.Q1f(p)}},n=new tt._4j(Ul);return n.customProgramCacheKey=()=>"david-marble-v2",n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vHeatPos;\nvarying vec3 vHeatNormal;").replace("#include <begin_vertex>","#include <begin_vertex>\nvHeatPos = position;\nvHeatNormal = normal;"),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>\n\n  uniform vec3 uHeatA[8];\n  uniform vec3 uHeatB[8];\n  uniform vec3 uHeatO[8];\n  uniform vec4 uHeatP[8];\n  uniform int uHeatCount;\n  uniform float uHeatFade;\n  uniform vec3 uHeatColor;\n  varying vec3 vHeatPos;\n  varying vec3 vHeatNormal;\n").replace("#include <color_fragment>","#include <color_fragment>\n\n  float heat = 0.0;\n  vec3 heatNormal = normalize(vHeatNormal);\n  for (int i = 0; i < 8; i++) {\n    if (uHeatFade == 0.0 || i >= uHeatCount) break;\n    vec3 ab = uHeatB[i] - uHeatA[i];\n    float len = dot(ab, ab);\n    float t = len < 1e-8 ? 0.0 : clamp(dot(vHeatPos - uHeatA[i], ab) / len, 0.0, 1.0);\n    vec3 off = vHeatPos - (uHeatA[i] + t * ab);\n    float inside = 1.0 - smoothstep(uHeatP[i].x * 0.6, uHeatP[i].x, length(off));\n    float facing = smoothstep(uHeatP[i].y - 0.1, uHeatP[i].y + 0.1, dot(heatNormal, uHeatO[i]));\n    float beyond = smoothstep(uHeatP[i].z - 0.01, uHeatP[i].z + 0.01, dot(off, uHeatO[i]));\n    heat = max(heat, inside * facing * beyond * uHeatP[i].w);\n  }\n  heat *= uHeatFade;\n  diffuseColor.rgb = mix(diffuseColor.rgb, uHeatColor, heat * 0.85);\n").replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeatColor * heat * 0.3;")},{material:n,uniforms:t}}(),[]),g=(0,a.useMemo)(()=>new tt._4j(Ul),[]),x=(0,a.useMemo)(()=>new tt.V9B({toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),[]);return(0,a.useLayoutEffect)(()=>{m.userData.reflectionMaterial=g,Yl(u,m),Yl(h,g)},[u,h,m,g]),(0,a.useEffect)(()=>(l?.(!0),()=>l?.(!1)),[l]),(0,a.useEffect)(()=>()=>{m.dispose(),g.dispose(),x.dispose()},[m,g,x]),(0,a.useEffect)(()=>{n.length&&(n.forEach(({a:e,b:t,o:a,r:i,cos:o,m:r,weight:s},l)=>{f.uHeatA.value[l].fromArray(e),f.uHeatB.value[l].fromArray(t),f.uHeatO.value[l].fromArray(a),f.uHeatP.value[l].set(i,o,r,Math.pow(s/n[0].weight,.7))}),f.uHeatCount.value=n.length)},[n,f]),(0,Je.F)((t,a)=>{const i=e.current,o=f.uHeatFade,r=n.length&&i.davidInteractive?1:0;o.value!==r&&(o.value=Math.abs(r-o.value)<.001?r:tt.cj9.damp(o.value,r,8,a)),i.davidHeat=n,i.davidHeatFade=o.value}),(0,q.jsxs)("group",{position:Ml,children:[(0,q.jsx)("primitive",{object:u}),(0,q.jsx)("primitive",{object:h}),t.length>0&&(0,q.jsx)(Kl,{placements:t,material:x,hoveredId:i,selectedId:o}),(0,q.jsx)(Jl,{placements:t,stageRef:e,onHover:r,onSelect:s})]})}const tc=.89,nc=4.3,ac=4.95,ic=.96,oc=4.18,rc=new tt.Pq0,sc=new tt.YHV,lc=new tt.YHV;function cc(e){return Math.max(0,Math.min(1,e))}function dc(e,t,n){const a=cc((n-e)/(t-e));return a*a*(3-2*a)}function uc(e,t,n){return e+(t-e)*n}function hc(e){return Math.atan2(Math.sin(e),Math.cos(e))}function pc(e,t,n,a){const i=cc((e-.04)/.96)**3,o=uc(i*(2-i),dc(.04,1,e),dc(.6,.85,e)),r=1-o;n.x=t.x*r**3,n.z=t.z*r**4-9*o*r,a&&a.set(-3*t.x*r**2,0,-4*t.z*r**3+9*(2*o-1))}var mc=n(3490);const fc=["idle","walk","hop","takeoff","flap","glide","bound","land"],gc={idle:!0,walk:!0,hop:!1,takeoff:!1,flap:!0,glide:!0,bound:!0,land:!1},xc={idle:["walk","hop","takeoff"],walk:["idle","hop","takeoff"],hop:["takeoff"],takeoff:[],flap:["glide","bound","land"],glide:["flap","land"],bound:["flap","land"],land:["flap"]},vc={hop:["idle"],takeoff:["flap"],glide:["flap"],bound:["flap"],land:["idle"]},bc={ground:.25,hop:.12,hopEnd:.2,takeoff:.15,takeoffToFlap:1/30,toGlide:.2,glideToFlap:.2,toBound:.1,boundToFlap:.1,toLand:.25,landAbort:.25,landEnd:.15},yc=["bank_left","bank_right"],wc=/^(wing_(left|right)_(humerus|scapula)|legacy_wing_\w+)\.scale$/,jc=["flap","glide","bound"],kc=(e,t,n)=>Math.min(n,Math.max(t,e)),Ac=e=>e-Math.floor(e);class Mc{constructor(e,t,n={}){this._root=e,this._mixer=new tt.Iw4(e),this._random=n.random||Math.random,this._cruise=Boolean(n.cruise),this._flapRate=kc(n.flapRate??1,1,2.4),this._listeners={state:new Set,liftoff:new Set,touchdown:new Set},this._disposed=!1,this._clips={},t.forEach(e=>{this._clips[e.name]=e}),this._actions={},fc.forEach(e=>{const t=this._clips[e];if(!t)return;const n=this._mixer.clipAction(t);("boolean"===typeof t.userData?.loop?t.userData.loop:gc[e])?n.setLoop(2201,1/0):(n.setLoop(2200,1),n.clampWhenFinished=!0),this._actions[e]=n}),this._finished=new Set,this._mixer.addEventListener("finished",e=>this._finished.add(e.action)),this._state=null,this._action=null,this._fade=null,this._queued=null,this._pending=null,this._fired={liftoff:!1,touchdown:!1},this._stateTime=0,this._flapsLeft=0,this._boundHold=0,this._post=null,this._initBank();const a=[n.initial,...fc].find(e=>e&&this.available(e));a&&this._go(a,{fade:0})}get state(){return this._state}get cruise(){return this._cruise}get flapRate(){return this._flapRate}get bank(){return this._bank}get states(){return fc.filter(e=>this.available(e))}available(e){return!(!fc.includes(e)||!this._actions[e])&&(!!(vc[e]||[]).every(e=>this._actions[e])&&("glide"!==e&&"bound"!==e||null!==this._syncPhase(e)))}request(e){return!(this._disposed||!this.available(e))&&(this._fade?e===this._state?(this._queued=null,this._pending=null,!0):!!this._canGo(this._state,e)&&(this._queued=e,!0):this._begin(e))}setBank(e){this._bank=kc(Number.isFinite(e)?e:0,-1,1)}setFlapRate(e){this._flapRate=kc(Number.isFinite(e)?e:1,1,2.4);const t=this._actions.flap;t&&(t.timeScale=this._flapRate)}setCruise(e){this._cruise=Boolean(e)}setPostUpdate(e,t=[]){this._restorePost(),this._post=e?{fn:e,bones:t,cache:t.map(()=>new tt.PTz),primed:!1}:null}on(e,t){const n=this._listeners[e];if(!n)throw new Error(`CanaryAnimator: unknown event '${e}'`);return n.add(t),()=>n.delete(t)}update(e){if(this._disposed)return;e=Number.isFinite(e)?kc(e,0,.05):0;const t=this._action;if(!t)return;const n=t.time;if(this._tickBank(e),this._evaluate(e),this._stateTime+=e,this._fireMarkers(t),"flap"===this._state&&this._countFlaps(n,e),this._fade){if(this._fade.remaining-=e,this._fade.remaining>0)return;if(this._endFade(),this._fade||this._action!==t)return}if(this._finished.has(t))return this._finished.delete(t),void this._onFinished();"flap"===this._state?this._tickFlap(n,t.time,e):"bound"===this._state&&this._tickBound()}freeze(e){const t=this._action;if(this._disposed||!t)return;this._fade&&this._endFade();const n=this._action,a=n.getClip().duration,i=Number.isFinite(e)?e:0;n.time=2201===n.loop&&a>0?(i%a+a)%a:kc(i,0,a),this._tickBank(0,!0),this._evaluate(0)}dispose(){this._disposed||(this._disposed=!0,this._restorePost(),this._post=null,this._mixer.stopAllAction(),this._mixer.uncacheRoot(this._root),Object.values(this._listeners).forEach(e=>e.clear()),this._finished.clear(),this._fade=null,this._queued=null,this._pending=null)}_canGo(e,t){return(xc[e]||[]).includes(t)}_syncPhase(e){const t=this._clips.flap?.userData?.syncPhases?.[e];return Number.isFinite(t)&&t>=0&&t<1?t:null}_flapTime(e){return e*this._clips.flap.duration}_begin(e){const t=this._state;if(e===t)return this._pending=null,!0;if(!this._canGo(t,e))return!1;if("flap"===t&&("glide"===e||"bound"===e))return this._pending={to:e},!0;if("flap"===e&&("glide"===t||"bound"===t))return this._go("flap",{fade:"glide"===t?bc.glideToFlap:bc.boundToFlap,startTime:this._flapTime(this._syncPhase(t))}),!0;if("land"===t&&"flap"===e)return!this._touchedDown()&&(this._go("flap",{fade:bc.landAbort}),!0);if("land"===e)return this._go("land",{fade:bc.toLand}),!0;const n="hop"===e?bc.hop:"takeoff"===e?bc.takeoff:bc.ground;return this._go(e,{fade:n}),!0}_touchedDown(){const e=this._actions.land,t=this._clips.land.userData?.touchdown,n=Number.isFinite(t)?t:this._clips.land.duration;return e.time>=n}_go(e,{fade:t,startTime:n=0,pauseFromAt:a}={}){const i=this._action,o=this._actions[e],r=this._state;if(this._pending=null,this._queued=null,this._finished.delete(o),o.reset(),o.time=n,o.timeScale="flap"===e?this._flapRate:1,o.play(),i&&i!==o&&t>0){const e=i.getClip().userData?.crossover;void 0===a&&Number.isFinite(e)&&i.time<e&&i.time+t*i.timeScale>=e&&(a=i.time),void 0!==a&&(i.time=a,i.paused=!0),i.crossFadeTo(o,t,!1),this._fade={from:i,to:o,remaining:t}}else i&&i!==o&&i.stop(),this._fade=null;this._action=o,this._state=e,this._stateTime=0,this._fired={liftoff:!1,touchdown:!1},"flap"===e&&(this._flapsLeft=3+Math.floor(4*this._random())),"bound"===e&&(this._boundHold=.2+.1*this._random()),this._emit("state",e,r)}_endFade(){const{from:e,to:t}=this._fade;this._fade=null,t.setEffectiveWeight(1),e.stop(),this._finished.delete(e);const n=this._queued;this._queued=null,n&&this._begin(n)}_onFinished(){switch(this._state){case"hop":this._go("idle",{fade:bc.hopEnd});break;case"takeoff":this._go("flap",{fade:bc.takeoffToFlap});break;case"land":this._go("idle",{fade:bc.landEnd})}}_countFlaps(e,t){if(this._flapsLeft<=0)return;const n=this._action,a=Math.floor((e+t*n.timeScale)/n.getClip().duration);this._flapsLeft=Math.max(0,this._flapsLeft-a)}_tickFlap(e,t,n){const a=this._action,i=a.getClip().duration,o=Ac(e/i),r=Ac(t/i),s=n*a.timeScale/i;if(!this._pending&&this._cruise&&this._flapsLeft<=0&&this.available("bound")&&(this._pending={to:"bound"}),!this._pending)return;const l=this._pending.to,c=this._syncPhase(l);null!==c&&(e=>s>=1||((e,t,n)=>t>=e?e<n&&n<=t:n>e||n<=t)(o,r,e))(c)&&(this._go(l,{fade:"glide"===l?bc.toGlide:bc.toBound,pauseFromAt:this._flapTime(c)}),this._evaluate(0))}_tickBound(){!this._cruise||this._stateTime<this._boundHold||this._go("flap",{fade:bc.boundToFlap,startTime:this._flapTime(this._syncPhase("bound"))})}_evaluate(e){this._restorePost(),this._mixer.update(e);const t=this._post;t&&(t.bones.forEach((e,n)=>t.cache[n].copy(e.quaternion)),t.primed=!0,t.fn(this._root,e))}_restorePost(){const e=this._post;e&&e.primed&&(e.bones.forEach((t,n)=>t.quaternion.copy(e.cache[n])),e.primed=!1)}_fireMarkers(e){if(e!==this._action)return;const t=e.getClip().userData||{};["liftoff","touchdown"].forEach(n=>{const a=t[n];this._fired[n]||!Number.isFinite(a)||e.time<a||(this._fired[n]=!0,this._emit(n,{state:this._state,time:a}))})}_initBank(){this._bank=0,this._bankWeights=[0,0],this._bankActions=[null,null];const e=this._clips.glide;if(!e)return;const t=new Map(e.tracks.map(e=>[e.name,e.ValueTypeName]));yc.forEach((n,a)=>{const i=this._clips[n];if(!i)return;const o=i.duration<=0?"has duration 0 (a 1-key clip drives action.time to NaN)":i.tracks.find(e=>t.get(e.name)!==e.ValueTypeName)?"has tracks that `glide` lacks (they would stay absolute)":null;if(o)return void console.warn(`CanaryAnimator: ${n} ${o}; bank is disabled for it`);const r=i.clone();r.tracks=r.tracks.filter(e=>!wc.test(e.name)),tt.AKb.makeClipAdditive(r,0,e);const s=this._mixer.clipAction(r,void 0,2501);s.setLoop(2201,1/0),s.play(),s.enabled=!1,this._bankActions[a]=s})}_tickBank(e,t=!1){const n=jc.includes(this._state)?this._bank:0,a=this._bankWeights[1]-this._bankWeights[0];let i=a+(n-a)*(t?1:1-Math.exp(-10*e));0===n&&Math.abs(i)<.001&&(i=0);for(let o=0;o<this._bankActions.length;o++){const e=this._bankActions[o];if(!e)continue;const t=Math.max(0,0===o?-i:i);this._bankWeights[o]=t,e.enabled=t>0,e.setEffectiveWeight(t)}}_emit(e,...t){[...this._listeners[e]].forEach(e=>e(...t))}}const Sc={interval:2,duration:.08},Pc={interval:3,duration:.05},Cc={interval:5,duration:.04},$c={interval:30,duration:.03};function zc(e=Math.random){let t,n=0,a=0;function i(n){o.nextAt=n+t.interval*(.4+1.2*e())}const o={active:!1,nextAt:1/0,update(r,s){const l=function(e){switch(e){case"takeoff":return Cc;case"flap":case"glide":case"bound":return Pc;case"land":return $c;default:return Sc}}(s);if(t?l!==t&&(r<o.nextAt&&(o.nextAt=r+(o.nextAt-r)*l.interval/t.interval),t=l):(t=l,i(r)),r>=o.nextAt&&(n=o.nextAt,a=t.duration*(.9+.2*e()),i(r>=n+a?r:n)),o.active=r<n+a,!o.active)return 0;const c=(r-n)/a,d=c<.4?c/.4:(1-c)/.6;return d*d*(3-2*d)}};return o}const Ic=Math.PI/180,Nc=(e,t,n)=>Math.min(n,Math.max(t,e)),Fc=(e,t,n,a)=>{const i=e.value-t,o=e.velocity+a*i,r=Math.exp(-a*n);e.value=t+(i+o*n)*r,e.velocity=(e.velocity-a*o*n)*r,Math.abs(e.value-t)<1e-5&&Math.abs(e.velocity)<1e-4&&(e.value=t,e.velocity=0)};const Tc=new tt.Pq0,Lc=new tt.kn4,_c=new Float32Array(6),Dc=new Float32Array(16);const Ec="\n  uniform float uScan;\n  uniform float uGlitch;\n  uniform float uGlitchTime;\n  varying float vScanArrival;\n\n  // uScan runs two passes: 0..0.5 sweeps the wireframe over the white bird, 0.5..1 fills the\n  // plumage in under it.\n  float plumageWireProgress() {\n    return clamp(uScan * 2.0, 0.0, 1.0);\n  }\n\n  float plumageFillProgress() {\n    return clamp(uScan * 2.0 - 1.0, 0.0, 1.0);\n  }\n\n  float plumageWireDistance() {\n    return plumageWireProgress() - vScanArrival;\n  }\n\n  float plumageFillDistance() {\n    return plumageFillProgress() - vScanArrival;\n  }\n\n  float plumageWireActive() {\n    return smoothstep(0.0, 0.04, plumageWireProgress())\n      * (1.0 - smoothstep(0.96, 1.0, plumageFillProgress()));\n  }\n\n  float plumageFillActive() {\n    float fill = plumageFillProgress();\n    return smoothstep(0.0, 0.04, fill) * (1.0 - smoothstep(0.96, 1.0, fill));\n  }\n\n  float plumageReveal(float distanceBehind) {\n    return smoothstep(-0.012, 0.054, distanceBehind);\n  }\n\n  float glitchHash(float n) {\n    return fract(sin(n * 127.1 + 311.7) * 43758.5453123);\n  }\n\n  // Brand-book horizontal slice mask: returns 1 inside glitching strata.\n  float glitchBandMask(float yCoord) {\n    if (uGlitch <= 0.001) return 0.0;\n    float tick = floor(uGlitchTime * 28.0);\n    float bandA = floor(yCoord * 9.0 + tick * 0.37);\n    float bandB = floor(yCoord * 23.0 - tick * 0.71);\n    float rA = glitchHash(bandA + tick * 13.7);\n    float rB = glitchHash(bandB + tick * 29.3);\n    float hitA = step(1.0 - uGlitch * 0.85, rA);\n    float hitB = step(1.0 - uGlitch * 0.65, rB);\n    return clamp(max(hitA, hitB), 0.0, 1.0);\n  }\n",Rc=(e,t,{uScan:n,uGlitch:a,uGlitchTime:i,uMaxDpr:o={value:0},quality:r="high"})=>{const s=new tt.NRn;for(const b of t)b.geometry.boundingBox||b.geometry.computeBoundingBox(),s.union(b.geometry.userData.plumageBounds||b.geometry.boundingBox);const l=s.getSize(new tt.Pq0),c=s.min.x+.5*l.x;let d=1/0,u=-1/0;const h=new tt.Pq0;for(const b of t){if(!b.isSkinnedMesh)continue;const{position:e}=b.geometry.attributes,t=new Float32Array(e.count);for(let n=0;n<e.count;n+=1){h.fromBufferAttribute(e,n);const a=Math.abs(h.x-c)/l.z,i=.56-(h.y-s.min.y)/l.z,o=.92-(h.z-s.min.z)/l.z;t[n]=Math.sqrt(o*o+.72*i*i+1.35*a*a)+.22*o+.12*i,d=Math.min(d,t[n]),u=Math.max(u,t[n])}b.geometry.setAttribute("scanArrival",new tt.THS(t,1))}for(const b of t){if(!b.isSkinnedMesh)continue;const e=b.geometry.attributes.scanArrival.array;for(let t=0;t<e.length;t+=1)e[t]=.085+(e[t]-d)/(u-d)*.735}const p=function(){const e={value:0,water:null},t=(t,n)=>({get value(){return e.water?e.water.material.uniforms[t].value:n}});return{uFacetWaterOn:e,uFacetWaterMap:{value:null},uFacetPedestal:{value:Ml},uFacetPlane:{get value(){return e.water?.matrixWorld??Lc}},uFacetProjection:t("textureMatrix",Lc),uFacetOpacity:{get value(){return e.water?.visible?e.water.material.uniforms.uOpacity.value:0}},uFacetTime:t("uTime",0),uFacetDrops:t("uDrops",Dc),uFacetFeet:t("uFeet",_c),uFacetRimColor:t("uRimColor",Tc)}}(),m={value:2},f=new tt.V9B({transparent:!0,depthWrite:!0,toneMapped:!1,side:2,forceSinglePass:!0,fog:!1});Object.defineProperty(f.userData,"facetUniforms",{value:p});f.customProgramCacheKey=()=>`ksm-canary-discovery-${r}`,f.onBeforeCompile=e=>{Object.assign(e.uniforms,p),e.uniforms.uWireStyle=m,e.uniforms.uMaxDpr=o,e.uniforms.uScan=n,e.uniforms.uGlitch=a,e.uniforms.uGlitchTime=i,e.uniforms.uBoundsMin={value:s.min},e.uniforms.uBoundsDepth={value:l.z},e.vertexShader=`\n      uniform float uMaxDpr;\n      uniform float uGlitch;\n      uniform float uGlitchTime;\n      uniform vec3 uBoundsMin;\n      uniform float uBoundsDepth;\n      attribute vec3 scanCoarseBarycentric;\n      attribute float scanArrival;\n      varying vec3 vBarycentric;\n      varying float vScanArrival;\n      varying vec3 vScanViewPosition;\n      varying float vNormY;\n      ${e.vertexShader}\n    `.replace("#include <begin_vertex>","\n      #include <begin_vertex>\n      vBarycentric = scanCoarseBarycentric;\n      vScanArrival = scanArrival;\n      vNormY = (position.y - uBoundsMin.y) / max(uBoundsDepth, 0.001);\n      if (uGlitch > 0.001) {\n        float gTick = floor(uGlitchTime * 28.0);\n        float gBand = floor(vNormY * 11.0 + gTick * 0.43);\n        float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);\n        float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uBoundsDepth * 0.07;\n        transformed.x += gShift;\n      }\n    ").replace("#include <project_vertex>","\n      #include <project_vertex>\n      vScanViewPosition = mvPosition.xyz;\n      // Cancel perspective interpolation for screen-space edge distances.\n      if (uMaxDpr > 0.0) vBarycentric *= gl_Position.w;\n    "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>\n${Ec}\n        \n  uniform float uFacetWaterOn, uFacetOpacity, uFacetTime;\n  uniform sampler2D uFacetWaterMap;\n  uniform mat4 uFacetPlane, uFacetProjection;\n  uniform vec3 uFacetPedestal;\n  uniform vec4 uFacetDrops[4];\n  uniform vec3 uFacetFeet[2];\n  uniform vec3 uFacetRimColor;\n\n  vec2 facetWave(vec2 hit, vec4 drop) {\n    float age = uFacetTime - drop.z;\n    if (drop.w == 0.0 || age < 0.0 || age >= 3.8) return vec2(0.0);\n    vec2 delta = hit - drop.xy;\n    float dist = length(delta);\n    float offset = dist - 0.39 * age;\n    float band = offset / (0.095 + 0.045 * age);\n    if (abs(band) > 3.0) return vec2(0.0);\n    float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);\n    float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, 3.8, age));\n    return delta / max(dist, 0.045) * cos(offset * (50.0 - 18.0 * offset)) * envelope * amplitude * drop.w;\n  }\n\n  vec3 facetWater(vec3 base, vec3 ray, vec3 viewPosition) {\n    vec3 world = cameraPosition + transpose(mat3(viewMatrix)) * viewPosition;\n    vec3 center = uFacetPlane[3].xyz;\n    float travel = (center.y - world.y) / ray.y;\n    if (travel <= 0.0) return base;\n    vec3 hit = world + ray * travel;\n    vec2 local = hit.xz - center.xz;\n    vec2 route = uFacetPedestal.xz - center.xz;\n    float along = clamp(dot(local, route) / dot(route, route), 0.0, 1.0);\n    float fade = 1.0 - smoothstep(1.4, 7.5, length(local - along * route));\n    if (fade <= 0.0) return base;\n\n    vec2 rings = facetWave(hit.xz, uFacetDrops[0]) + facetWave(hit.xz, uFacetDrops[1])\n               + facetWave(hit.xz, uFacetDrops[2]) + facetWave(hit.xz, uFacetDrops[3]);\n    rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));\n    float foot = min(distance(hit, uFacetFeet[0]), distance(hit, uFacetFeet[1]));\n    float freeWater = smoothstep(0.13, 0.38, foot);\n    // Reflector projects local XY; the floor's -90 degree X rotation maps Y to -Z.\n    local += rings * freeWater * 0.32;\n    vec4 projected = uFacetProjection * vec4(local.x, -local.y, 0.0, 1.0);\n    vec2 uv = projected.xy / max(projected.w, 0.0001);\n    vec2 edge = min(uv, 1.0 - uv);\n    float inFrame = smoothstep(0.0, 0.015, min(edge.x, edge.y));\n    float cosine = clamp(dot(-ray, normalize(vec3(rings.x, 1.0, rings.y))), 0.0, 1.0);\n    float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);\n    float path = max(0.0, foot - 0.12);\n    float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);\n    vec4 mirror = textureLod(uFacetWaterMap, uv, 0.85 * smoothstep(0.075, 1.85, path))\n                * (inFrame * strength * exp(-0.27 * path));\n\n    vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uFacetRimColor) * length(rings) * (0.42 + fresnel);\n    float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);\n    vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uFacetRimColor;\n    vec3 water = base * (1.0 - mirror.a - film) + mirror.rgb + sheen + sky * film;\n    return mix(base, water, fade * uFacetOpacity);\n  }\n\n  vec3 facetMirror(vec3 ray, float fresnel, vec3 viewPosition) {\n    float sky = smoothstep(0.025, 0.78, ray.y);\n    vec3 silver = mix(vec3(0.006, 0.012, 0.021), vec3(0.20, 0.255, 0.29), sky);\n\n    float cyan = dot(ray, vec3(-0.901, 0.365, 0.236));\n    float pink = dot(ray, vec3(0.155, 0.450, -0.879));\n    vec3 rims = vec3(0.008, 0.48, 0.56) * smoothstep(0.48, 0.99, cyan)\n              + vec3(0.58, 0.012, 0.20) * smoothstep(0.52, 0.99, pink);\n    silver += rims * smoothstep(0.015, 0.16, ray.y);\n\n    // Long studio panel facing the warm key.\n    float across = abs(dot(ray.xz, vec2(0.868, -0.496)));\n    float along = dot(ray.xz, vec2(0.496, 0.868));\n    float panel = max(across * 1.85, abs(ray.y - 0.73) * 5.5);\n    float key = smoothstep(0.0, 0.38, along) * (1.0 - smoothstep(0.70, 1.16, panel));\n    silver += vec3(0.88, 0.84, 0.75) * key;\n    if (uFacetWaterOn > 0.5 && uFacetOpacity > 0.0 && ray.y < -0.0001) {\n      silver = facetWater(silver, ray, viewPosition);\n    }\n    return silver * (0.78 + 0.22 * fresnel) + vec3(0.055, 0.078, 0.09) * fresnel;\n  }\n\n        uniform int uWireStyle;\n        uniform float uMaxDpr;\n        varying vec3 vBarycentric;\n        varying vec3 vScanViewPosition;\n        varying float vNormY;\n\n        float scanFilament(float d, float width, float pixel) {\n          return (1.0 - smoothstep(width, width + pixel, abs(d))) * width / max(width, pixel);\n        }\n      `).replace("#include <opaque_fragment>",`\n        float wireDistance = plumageWireDistance();\n        float fillDistance = plumageFillDistance();\n        float d = uScan < 0.5 ? wireDistance : fillDistance;\n        float pixel = clamp(fwidth(d), 0.001, 0.035);\n        float scanActive = plumageWireActive();\n        float front = smoothstep(-0.018, 0.028, wireDistance) * scanActive;\n        float envelope = front * (1.0 - smoothstep(0.012, 0.104, fillDistance));\n        float core = scanFilament(d, 0.007, pixel);\n        float halo = 1.0 - smoothstep(0.0, 0.043, abs(d));\n        float wake = smoothstep(0.0, 0.024, d) * (1.0 - smoothstep(0.024, 0.138, d));\n        float tracer = scanFilament(d + 0.036, 0.0025, pixel);\n        ${"low"===r?"if (uMaxDpr > 0.0)":""}\n          tracer += 0.45 * scanFilament(d + 0.061, 0.0015, pixel);\n\n        float gBand = glitchBandMask(vNormY);\n        float fullWire = smoothstep(0.72, 0.95, uGlitch);\n        float glitchWire = max(uGlitch * max(0.35, gBand), fullWire);\n        float combinedEnvelope = max(envelope, glitchWire);\n\n        bool maxDetail = uMaxDpr > 0.0;\n        vec3 bary = maxDetail ? vBarycentric * gl_FragCoord.w : vBarycentric;\n        vec3 bx = dFdx(bary), by = dFdy(bary);\n        vec3 gradient = ${"low"===r?"maxDetail ? sqrt(pow2(bx) + pow2(by)) : abs(bx) + abs(by)":"sqrt(pow2(bx) + pow2(by))"};\n        vec3 altitude = 1.0 / max(gradient, vec3(0.00001));\n        vec3 pixels = bary * altitude;\n        float spacing = min(altitude.x, min(altitude.y, altitude.z));\n        vec3 faceNormal = normalize(cross(dFdx(vScanViewPosition), dFdy(vScanViewPosition)));\n        vec3 incident = normalize(vScanViewPosition);\n        float facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);\n        float contour = 1.0 - smoothstep(0.08, 0.30, facing);\n        float density = mix(smoothstep(1.3, 4.8, spacing), 1.0, max(contour, glitchWire));\n        float edgeDistance = min(pixels.x, min(pixels.y, pixels.z));\n        float line;\n        float bevel = 0.0;\n        vec2 bevelDir = vec2(0.0);\n        if (maxDetail) {\n          // Scale the stroke in CSS pixels, but filter its boundary in device pixels.\n          float radius = max(0.5, (0.43 + 0.16 * contour) * uMaxDpr);\n          float aa = 0.62;\n          line = 1.0 - smoothstep(radius - aa, radius + aa, edgeDistance);\n          if (uWireStyle != 0) {\n            float shoulder = radius + 0.85 * uMaxDpr;\n            vec3 weights = 1.0 - smoothstep(vec3(radius), vec3(shoulder), pixels);\n            vec3 slope = weights * altitude;\n            bevelDir = -vec2(dot(bx, slope), dot(by, slope));\n            bevel = (1.0 - smoothstep(radius, shoulder, edgeDistance)) * density;\n          }\n        } else {\n          line = 1.0 - smoothstep(0.14, 0.9, edgeDistance);\n        }\n        float ink = line * density * combinedEnvelope;\n        float pulse = (core + 0.32 * halo + 0.58 * tracer) * scanActive;\n        float afterglow = wake * (0.26 + 0.38 * line * density) * scanActive;\n        float glitchDark = glitchWire * gBand * 0.45;\n        // Keep the facet opaque until the underlying fill has reached full coverage.\n        float facet = uWireStyle == 0 ? 0.0 : front * (1.0 - smoothstep(0.054, 0.104, fillDistance));\n        diffuseColor.a = clamp(max(facet, max(ink, glitchDark)) + pulse + afterglow, 0.0, 1.0);\n        if (diffuseColor.a < 0.003) discard;\n        vec3 cyan = vec3(0.004, 1.0, 1.0);\n        vec3 magenta = vec3(0.902, 0.0, 0.478);\n        float tint = smoothstep(0.37, 0.68, vScanArrival + (0.32 - vNormY) * 0.65);\n        if (uGlitch > 0.01) tint = step(0.5, fract(tint + floor(uGlitchTime * 22.0) * 0.37));\n        vec3 edgeColor = mix(cyan, magenta, tint);\n        vec3 faceColor = vec3(0.012, 0.015, 0.020);\n        if (uWireStyle == 2) {\n          if (maxDetail) {\n            vec3 tilt = vec3(bevelDir, 0.0);\n            faceNormal = normalize(faceNormal + 0.18 * density * tilt);\n            facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);\n          }\n          vec3 ray = inverseTransformDirection(reflect(incident, faceNormal), viewMatrix);\n          float fresnel = pow(1.0 - facing, 5.0);\n          faceColor = facetMirror(ray, fresnel, vScanViewPosition);\n        } else if (maxDetail && uWireStyle == 1) {\n          float catchLight = saturate(dot(bevelDir, vec2(-0.6, 0.8)));\n          faceColor += edgeColor * bevel * (0.045 + 0.14 * catchLight);\n        }\n        float faceWeight = max(0.0, facet - ink - pulse - afterglow);\n        outgoingLight = (faceColor * faceWeight\n          + edgeColor * ink * (0.86 + contour * 0.4 + glitchWire * 1.5)\n          + cyan * pulse * (1.05 + core * 0.54) + magenta * afterglow * 1.35) / diffuseColor.a;\n        diffuseColor.a *= opacity;\n        #include <opaque_fragment>\n      `)},e.push(f);const g=[],x=[];for(const b of t){if(!b.isSkinnedMesh)continue;const e=new tt.I46(b.geometry,f);e.name=`${b.name}-surface-discovery`,e.skeleton=b.skeleton,e.bindMode=b.bindMode,e.bindMatrix.copy(b.bindMatrix),e.bindMatrixInverse.copy(b.bindMatrixInverse),e.morphTargetInfluences=b.morphTargetInfluences,e.frustumCulled=!1,e.visible=!1,e.renderOrder=b.renderOrder+2,e.layers.mask=b.layers.mask,b.add(e),g.push(e),x.push(b)}const v=()=>{const e=n.value>0&&n.value<1||a.value>.01;for(let t=0;t<g.length;t+=1){const n=g[t],a=x[t];n.visible=e&&a.visible&&a.material!==f}};return{wires:g,uniforms:{uScan:n,uGlitch:a,uGlitchTime:i},setScan:e=>{n.value=Math.max(0,Math.min(1,e)),v()},setGlitch:(e,t=0)=>{a.value=Math.max(0,Math.min(1,e)),i.value=t,v()},setWireStyle:(e="mirror",t=null)=>{m.value="mirror"===e?2:"hidden-line"===e?1:0,f.depthWrite=0!==m.value,function(e,t){const n=e.uFacetWaterOn;n.water=t,n.value=t?1:0,e.uFacetWaterMap.value=t?t.getRenderTarget().texture:null}(p,"mirror"===e?t:null)},dispose:()=>{for(const e of g)e.removeFromParent()}}},Bc=(e,t)=>{const n=e.geometry,{position:a,skinIndex:i,skinWeight:o}=n.attributes,r=e.skeleton.bones.map(({name:e},t)=>({index:t,flight:/^wing_(left|right)_[ps]\d+$/.test(e)||e.startsWith("tail_fan_"),tail:e.startsWith("tail_fan_"),primary:/^wing_(left|right)_p\d+$/.test(e),tailCore:/^tail\d+$/.test(e),covert:/^wing_(left|right)_(scapula|humerus|forearm|hand|alula)$/.test(e),foot:/^(toe_|leg_.*_(bot0|foot))/.test(e),claw:/^toe_.*_1$/.test(e),footBounds:[1/0,-1/0],bounds:[1/0,-1/0,0,1/0]})),s=new Uint16Array(a.count),l=new Float32Array(4*a.count),c=new Float32Array(a.count),d=new Float32Array(3*a.count),u=new Float32Array(2*a.count),h=new Float32Array(3*a.count),p=new Float32Array(3*a.count),m=new tt.Pq0;for(let b=0;b<a.count;b+=1){let n=0;for(let e=1;e<4;e+=1)o.getComponent(b,e)>o.getComponent(b,n)&&(n=e);const d=r[i.getComponent(b,n)];s[b]=d.index;for(let e=0;e<4;e+=1)r[i.getComponent(b,e)].foot&&(c[b]+=o.getComponent(b,e)),r[i.getComponent(b,e)].covert&&(h[3*b]+=o.getComponent(b,e)),r[i.getComponent(b,e)].tailCore&&(h[3*b+1]+=o.getComponent(b,e));(d.flight||d.foot||d.covert)&&(m.fromBufferAttribute(a,b).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[d.index]),d.foot&&(u[2*b]=m.y/t,d.footBounds[0]=Math.min(d.footBounds[0],m.y/t),d.footBounds[1]=Math.max(d.footBounds[1],m.y/t)),(d.flight||d.covert)&&(l[4*b]=m.x/t,l[4*b+1]=m.y/t,d.bounds[0]=Math.min(d.bounds[0],m.x/t),d.bounds[1]=Math.max(d.bounds[1],m.x/t),d.bounds[2]=Math.max(d.bounds[2],m.y/t),d.bounds[3]=Math.min(d.bounds[3],m.y/t)))}let f=0,g=0;const x=r.find(e=>e.tail).index;for(const b of r)b.primary&&(f=Math.max(f,b.bounds[2])),b.tail&&(g=Math.max(g,b.bounds[2]));const v=new Float32Array(a.count);for(let b=0;b<a.count;b+=1){const n=r[s[b]];if((h[3*b+1]>0||n.tail)&&(m.fromBufferAttribute(a,b).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[x]),p[3*b]=m.x/t,p[3*b+1]=Math.max(0,m.y/(t*g)),p[3*b+2]=n.tail?1:h[3*b+1],h[3*b+2]=p[3*b+1]),n.claw&&(u[2*b+1]=Math.max(0,(u[2*b]-n.footBounds[0])/Math.max(n.footBounds[1]-n.footBounds[0],1e-6))),n.flight||n.covert){const e=n.tail||n.covert?.5*(n.bounds[0]+n.bounds[1]):0,t=l[4*b]-e,a=t<0?e-n.bounds[0]:n.bounds[1]-e;l[4*b]=t;const i=n.covert?n.bounds[3]:0;l[4*b+2]=Math.max(0,(l[4*b+1]-i)/Math.max(n.bounds[2]-i,1e-6)),l[4*b+3]=t/Math.max(a,1e-6);const o=n.primary?n.bounds[2]/f:0;d[3*b]=n.tail?.985:n.primary?.9+.1*o:.96,d[3*b+1]=n.tail?.72:n.primary?.58+.14*o:.55,d[3*b+2]=n.tail?.12:n.primary?.23:.17,v[b]=n.flight?1:0}}return n.setAttribute("plumageFlight",new tt.THS(v,1)),n.setAttribute("plumageVane",new tt.THS(l,4)),n.setAttribute("plumageFoot",new tt.THS(c,1)),n.setAttribute("plumageTip",new tt.THS(d,3)),n.setAttribute("plumageFootDetail",new tt.THS(u,2)),n.setAttribute("plumageContour",new tt.THS(h,3)),n.setAttribute("plumageTail",new tt.THS(p,3)),n},Hc=(e,t,n,a)=>{const i=new tt.LoY;i.attributes=t.geometry.attributes;const{position:o,plumageFlight:r,plumageFoot:s,plumageContour:l}=i.attributes,c=t.geometry.index,d=c?c.count:o.count,u=[],h=e=>r.getX(e)>.1||s.getX(e)>.2||l.getX(e)>.45||l.getY(e)>.45;for(let f=0;f<d;f+=3){const e=c?c.getX(f):f,t=c?c.getX(f+1):f+1,n=c?c.getX(f+2):f+2;h(e)||h(t)||h(n)||u.push(e,t,n)}i.setIndex(u);const p=new tt.G_z({transparent:!0,depthWrite:!1,fog:!1});p.customProgramCacheKey=()=>"ksm-canary-contour-veil",p.onBeforeCompile=e=>{a(e,n),e.vertexShader=`uniform float uPlumageDetail;\n${e.vertexShader}`.replace("#include <begin_vertex>","\n  #include <begin_vertex>\n  vec3 contourP = (position - uPlumageMin) / uPlumageDepth;\n  vec3 contourFlow = vec3(0.0, -0.46, -0.89);\n  vec3 contourTangent = contourFlow - normal * dot(normal, contourFlow);\n  float contourLift = mix(0.0023, 0.0011, smoothstep(0.75, 0.92, contourP.z));\n  contourLift *= 1.0 - smoothstep(0.02, 0.45, max(plumageContour.x, plumageContour.y));\n  transformed += (normal + contourTangent * 0.62) * contourLift * uPlumageDepth * uPlumageDetail;\n"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`\n        #include <common>\n        ${Ec}\n        uniform vec3 uPlumageExtent;\n        uniform float uPlumageDetail;\n        uniform float uMaxDpr;\n        uniform sampler2D uDownTexture;\n        varying vec3 vPlumagePosition;\n        varying vec3 vPlumageContour;\n      `).replace("#include <color_fragment>","\n  vec3 p = vPlumagePosition;\n  float side = abs(p.x - uPlumageExtent.x * 0.5);\n  vec3 eye = (vec3(side, p.y, p.z) - vec3(0.054, 0.559, 0.887)) * vec3(48.0, 83.0, 83.0);\n  float soft = smoothstep(1.2, 2.3, dot(eye, eye)) * (1.0 - smoothstep(0.914, 0.926, p.z));\n  soft *= 1.0 - smoothstep(0.02, 0.45, max(vPlumageContour.x, vPlumageContour.y));\n  float facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));\n  float rim = (0.32 + 0.68 * smoothstep(0.0, 0.10, facing))\n    * (1.0 - smoothstep(0.09, 0.32, facing));\n  float reveal = plumageReveal(plumageFillDistance());\n  float veil = rim * soft * reveal * uPlumageDetail * (1.0 - smoothstep(0.0, 0.35, uGlitch));\n\n  // Keep the photograph elongated along the same neck-to-back sweep as the lifted tips.\n  vec2 uv = vec2(0.89 * p.y - 0.46 * p.z + 0.62 * p.x, -0.89 * p.z - 0.46 * p.y);\n  uv = uv * vec2(6.8, 1.65) + vec2(0.35, 0.17);\n  vec2 dx = dFdx(uv), dy = dFdy(uv);\n  // Measure scale along the silhouette, not across its foreshortened surface.\n  vec3 px = dFdx(p), py = dFdy(p);\n  vec3 area = cross(px, py);\n  float footprint = dot(area, area) / max(dot(px, px) + dot(py, py), 1e-12);\n  float resolved = 1.0 - smoothstep(0.000001, 0.000016, footprint);\n  veil *= resolved;\n  if (veil < 0.004) discard;\n  float fibers = textureGrad(uDownTexture, uv, dx, dy).r;\n  float contrast = resolved * (1.0 - smoothstep(0.0004, 0.0036, dot(dx, dx) + dot(dy, dy)));\n  float coverage = mix(0.075, 0.025 + 0.17 * smoothstep(0.43, 0.64, fibers), contrast);\n  if (uMaxDpr > 0.0) {\n    // Break the veil into narrow tufts. The broad texture groups the finer\n    // hairs; both fall back to their average at grazing angles.\n    vec2 stretch = vec2(2.7, 0.78);\n    float tufts = textureGrad(uDownTexture, uv * stretch, dx * stretch, dy * stretch).r;\n    float strand = smoothstep(0.45, 0.59, mix(fibers, tufts, 0.62));\n    coverage = mix(0.085, 0.01 + 0.29 * strand * strand, contrast);\n  }\n  diffuseColor.a *= veil * coverage;\n  diffuseColor.rgb *= mix(vec3(0.99, 0.80, 0.23), vec3(1.0, 0.74, 0.045), smoothstep(0.26, 0.51, p.y));\n")};const m=new tt.I46(i,p);return m.name="contour-plumage-1",m.skeleton=t.skeleton,m.bindMatrix.copy(t.bindMatrix),m.bindMatrixInverse.copy(t.bindMatrixInverse),m.bindMode=t.bindMode,m.frustumCulled=!1,m.renderOrder=t.renderOrder+1,t.add(m),e.push(i,p),m},Wc=(e,t)=>{Object.assign(e.uniforms,t),e.vertexShader=`\n    uniform vec3 uPlumageMin;\n    uniform float uPlumageDepth;\n    uniform float uGlitch;\n    uniform float uGlitchTime;\n    attribute float scanArrival;\n    attribute float plumageFlight;\n    attribute vec4 plumageVane;\n    attribute float plumageFoot;\n    attribute vec2 plumageFootDetail;\n    attribute vec3 plumageTip;\n    attribute vec3 plumageContour;\n    attribute vec3 plumageTail;\n    varying float vScanArrival;\n    varying vec3 vPlumagePosition;\n    varying vec3 vPlumageNormal;\n    varying float vPlumageFlight;\n    varying vec4 vPlumageVane;\n    varying float vPlumageFoot;\n    varying vec2 vPlumageFootDetail;\n    varying vec3 vPlumageTip;\n    varying vec3 vPlumageContour;\n    varying vec3 vPlumageTail;\n    ${e.vertexShader}\n  `.replace("#include <begin_vertex>","\n    #include <begin_vertex>\n    if (uGlitch > 0.001) {\n      float gNormY = (position.y - uPlumageMin.y) / max(uPlumageDepth, 0.001);\n      float gTick = floor(uGlitchTime * 28.0);\n      float gBand = floor(gNormY * 11.0 + gTick * 0.43);\n      float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);\n      float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uPlumageDepth * 0.07;\n      transformed.x += gShift;\n    }\n  ").replace("#include <skinning_vertex>","\n    vPlumagePosition = (position - uPlumageMin) / uPlumageDepth;\n    vPlumageNormal = normal;\n    vPlumageFlight = plumageFlight;\n    vPlumageVane = plumageVane;\n    vPlumageFoot = plumageFoot;\n    vPlumageFootDetail = plumageFootDetail;\n    vPlumageTip = plumageTip;\n    vPlumageContour = plumageContour;\n    vPlumageTail = plumageTail;\n    #include <skinning_vertex>\n    vScanArrival = scanArrival;\n  ")};function qc(e,t){const n=e.geometry,{skinIndex:a,skinWeight:i}=n.attributes,{bones:o,boneInverses:r}=e.skeleton,s=o.map(e=>e.name.startsWith("tail_fan_")),l=o.findIndex(e=>"tail0"===e.name),{position:c,normal:d}=t.attributes,u=function(e,t){const n=new tt.Pq0,a=new Map,i=(e,t,n)=>131072*(131072*e+t)+n,o=1e4;for(let s=0;s<e.geometry.attributes.position.count;s+=1)e.getVertexPosition(s,n).applyMatrix4(e.matrixWorld).multiplyScalar(o).round(),a.set(i(n.x,n.y,n.z),s);const r=new Int32Array(t.count).fill(-1);for(let s=0;s<t.count;s+=1){const e=Math.floor(t.getX(s)*o),n=Math.floor(-t.getZ(s)*o),l=Math.floor(t.getY(s)*o);for(let t=0;t<8;t+=1){const o=a.get(i(e+(1&t),n+(t>>1&1),l+(t>>2)));if(void 0!==o){r[s]=o;break}}}return r}(e,c),h=[];for(let j=0;j<t.index.count;j+=3){const e=t.index.getX(j),n=t.index.getX(j+1),a=t.index.getX(j+2);(u[e]<0||u[n]<0||u[a]<0)&&h.push(e,n,a)}const p=new tt.LoY,m=h.length+n.index.count;for(const[j,k]of Object.entries(n.attributes)){const e=new k.array.constructor(m*k.itemSize);p.setAttribute(j,new tt.THS(e,k.itemSize,k.normalized))}const f=p.attributes;function g(e,t){f.position.copyAt(e,n.attributes.position,t),f.normal.copyAt(e,n.attributes.normal,t),f.skinIndex.copyAt(e,a,t),f.skinWeight.copyAt(e,i,t)}const x=(new tt.kn4).multiplyMatrices(o[l].matrixWorld,r[l]).multiply(e.bindMatrix).invert().multiply((new tt.kn4).makeRotationX(Math.PI/2)),v=new tt.Pq0;for(let j=0;j<h.length;j+=1){const e=h[j];u[e]>=0?g(j,u[e]):(v.fromBufferAttribute(c,e).applyMatrix4(x),f.position.setXYZ(j,v.x,v.y,v.z),v.fromBufferAttribute(d,e).transformDirection(x),f.normal.setXYZ(j,v.x,v.y,v.z),f.skinIndex.setX(j,l),f.skinWeight.setX(j,1))}const b=e=>{for(let t=0;t<4;t+=1)if(s[a.getComponent(e,t)]&&i.getComponent(e,t)>0)return!0;return!1};let y=h.length,w=m;for(let j=0;j<n.index.count;j+=3){const e=n.index.getX(j),t=n.index.getX(j+1),a=n.index.getX(j+2),i=b(e)||b(t)||b(a);i&&(w-=3);const o=i?w:y;g(o,e),g(o+1,t),g(o+2,a),i||(y+=3)}return p.setDrawRange(0,y),p.userData.restRange={start:0,count:y},p.userData.flightRange={start:h.length,count:n.index.count},p}const Oc=["none","idle","walk","hop","takeoff"],Vc=["flap","glide","bound","bank_left","bank_right","land"],Gc=["idle","walk","hop"],Uc=["flap","glide","bound"],Yc={takeoff:"flap",land:"idle"};function Xc(e){return Gc.includes(e)?"ground":Uc.includes(e)?"flight":"takeoff"===e?"takeoff":"landing"}function Kc(e,t){const n=Xc(t);return"ground"===n?Oc.includes(e):"flight"===n&&Vc.includes(e)}function Qc(e,t){return Yc[e]===t?t:e}const Zc=1e4;function Jc(e,t,n){const a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)}const ed="/static/canary.glb",td=.4,nd=Math.PI/2,ad={paper:{fill:"#ffffff",line:"#030305",node:"#050505"},blueprint:{fill:"#06132b",line:"#01ffff",node:"#ffffff"},neon:{fill:"#050505",line:"#e6007a",node:"#01ffff"}},id={fine:[1,1],bold:[1.9,1],none:[1,0]};function od(e){return Math.max(0,Math.min(1,e))}const rd=.01;function sd(e,t){const n=e.attributes.position,a=function(e){const t=e.attributes.position,n=e.index,a=n?n.count:t.count,i=e=>{const a=n?n.getX(e):e;return[t.getX(a)*td,-t.getZ(a)*td,t.getY(a)*td]};let o=1/0,r=1/0,s=-1/0,l=-1/0;for(let h=0;h<t.count;h+=1){const e=-t.getZ(h)*td,n=t.getY(h)*td;o=Math.min(o,n),s=Math.max(s,n),r=Math.min(r,e),l=Math.max(l,e)}const c=Math.ceil((s-o)/rd)+1,d=Math.ceil((l-r)/rd)+1,u=new Float32Array(c*d).fill(1/0);for(let h=0;h+2<a;h+=3){const[e,t,n]=i(h),[a,s,l]=i(h+1),[p,m,f]=i(h+2),g=(l-n)*(m-t)-(f-n)*(s-t);if(Math.abs(g)<1e-12)continue;const x=Math.max(0,Math.floor((Math.min(n,l,f)-o)/rd)),v=Math.min(c-1,Math.ceil((Math.max(n,l,f)-o)/rd)),b=Math.max(0,Math.floor((Math.min(t,s,m)-r)/rd)),y=Math.min(d-1,Math.ceil((Math.max(t,s,m)-r)/rd));for(let i=b;i<=y;i+=1){const d=r+i*rd;for(let r=x;r<=v;r+=1){const h=o+r*rd,x=((l-h)*(m-d)-(f-h)*(s-d))/g,v=((f-h)*(t-d)-(n-h)*(m-d))/g,b=1-x-v;if(x<-1e-4||v<-1e-4||b<-1e-4)continue;const y=x*e+v*a+b*p,w=i*c+r;y<u[w]&&(u[w]=y)}}}return(e,t,n)=>{const a=Math.round((n-o)/rd),i=Math.round((t-r)/rd);for(let o=Math.max(0,i-1);o<=Math.min(d-1,i+1);o+=1)for(let t=Math.max(0,a-1);t<=Math.min(c-1,a+1);t+=1)if(u[o*c+t]<e-.02)return!1;return!0}}(e),i=[],o=new Set;for(let c=0;c<n.count;c+=1){const e=n.getX(c)*td,t=-n.getZ(c)*td,r=n.getY(c)*td,s=`${Math.round(140*t)},${Math.round(140*r)}`;!o.has(s)&&a(e,t,r)&&(o.add(s),i.push({index:c,wx:e,wy:t,wz:r}))}if(i.sort((e,t)=>e.wz-t.wz||e.wy-t.wy),i.length<=t)return i.map(e=>[e.wx-.008,e.wy,e.wz]);const r=[],s=new Float32Array(i.length).fill(1/0);let l=Math.floor(.5*i.length);for(let c=0;c<t;c+=1){const e=i[l];r.push([e.wx-.008,e.wy,e.wz]),s[l]=-1;let t=0,n=-1;for(let a=0;a<i.length;a+=1){if(s[a]<0)continue;const o=i[a],r=(o.wy-e.wy)*(o.wy-e.wy)+(o.wz-e.wz)*(o.wz-e.wz);r<s[a]&&(s[a]=r),s[a]>n&&(n=s[a],t=a)}l=t}return r}function ld({stageRef:e}){const{nodes:t}=(0,Ke.p)(ed),n=(0,a.useRef)(null),i=(0,a.useMemo)(()=>function(e){const t=e.index?e.toNonIndexed():e.clone();t.computeVertexNormals(),t.computeBoundingBox();const n=t.attributes.position,a=n.count,i=new Float32Array(3*a),o=new Float32Array(a),r=new Float32Array(a),{min:s,max:l}=t.boundingBox,c=(new tt.Pq0).subVectors(l,s),d=Math.max(c.y,.001),u=[new tt.Pq0(0,.92*l.y,.7*s.z),new tt.Pq0(.3*-c.x,s.y+.55*c.y,s.z+.45*c.z),new tt.Pq0(.3*c.x,s.y+.55*c.y,s.z+.45*c.z),new tt.Pq0(0,s.y+.2*c.y,s.z+.5*c.z)],h=new tt.Pq0;let p=1/0,m=-1/0;for(let g=0;g<a;g+=1){i[3*g+g%3]=1,h.fromBufferAttribute(n,g);let e=1/0;for(let n=0;n<u.length;n+=1)e=Math.min(e,h.distanceTo(u[n])/d+.04*n);const t=Math.sin(h.x/d*22+h.y/d*17)*Math.cos(h.z/d*19-h.y/d*11)*.025;o[g]=e+t,p=Math.min(p,o[g]),m=Math.max(m,o[g]);const a=(h.x-s.x)/d,l=(h.y-s.y)/d,c=(h.z-s.z)/d;r[g]=.5+.5*Math.sin(19*a+13*l)*Math.cos(15*c-8*l)}const f=Math.max(m-p,.001);for(let g=0;g<a;g+=1)o[g]=.06+(o[g]-p)/f*.76;return t.setAttribute("barycentric",new tt.THS(i,3)),t.setAttribute("scanArrival",new tt.THS(o,1)),t.setAttribute("scanTint",new tt.THS(r,1)),t}(t.canary.geometry),[t.canary.geometry]),o=(0,a.useMemo)(()=>new tt.BKk({uniforms:{uReveal:{value:0},uOpacity:{value:1},uFill:{value:new tt.Q1f(ad.paper.fill)},uLine:{value:new tt.Q1f(ad.paper.line)},uLines:{value:new tt.I9Y(1,1)}},vertexShader:"\n  attribute vec3 barycentric;\n  attribute float scanArrival;\n  attribute float scanTint;\n  varying vec3 vBarycentric;\n  varying float vScanArrival;\n  varying float vScanTint;\n  varying vec3 vViewPos;\n\n  void main() {\n    vBarycentric = barycentric;\n    vScanArrival = scanArrival;\n    vScanTint = scanTint;\n    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n    vViewPos = mvPosition.xyz;\n    gl_Position = projectionMatrix * mvPosition;\n  }\n",fragmentShader:"\n  uniform float uReveal;\n  uniform float uOpacity;\n  uniform vec3 uFill;\n  uniform vec3 uLine;\n  uniform vec2 uLines;\n  varying vec3 vBarycentric;\n  varying float vScanArrival;\n  varying float vScanTint;\n  varying vec3 vViewPos;\n\n  void main() {\n    if (uOpacity <= 0.003) discard;\n\n    float sweep = uReveal * 1.15;\n    float dist = sweep - vScanArrival;\n\n    // Behind the scan wave the solid 2D white surface dissolves cleanly away.\n    float dissolved = smoothstep(0.02, 0.12, dist);\n    if (uReveal > 0.001 && dissolved > 0.99) discard;\n\n    // Anti-aliased screen-space barycentric polygon lines (adapted from cinematicScan.js).\n    vec3 grad = sqrt(dFdx(vBarycentric) * dFdx(vBarycentric) + dFdy(vBarycentric) * dFdy(vBarycentric));\n    vec3 altitude = 1.0 / max(grad, vec3(0.00001));\n    vec3 pixels = vBarycentric * altitude;\n    float spacing = min(altitude.x, min(altitude.y, altitude.z));\n\n    vec3 faceNormal = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));\n    float facing = abs(dot(faceNormal, normalize(vViewPos)));\n    float contour = 1.0 - smoothstep(0.06, 0.26, facing);\n\n    // Thin dense micro-triangles (claws/beak tip) so the white canary stays crisp and graphic.\n    float density = mix(smoothstep(2.0, 5.8, spacing), 0.78, contour);\n    float edgeDist = min(pixels.x, min(pixels.y, pixels.z));\n    float line = (1.0 - smoothstep(0.38 * uLines.x, 1.25 * uLines.x, edgeDist)) * density * uLines.y;\n\n    // Palette fill with crisp polygon lines (white and black by default).\n    vec3 baseColor = mix(uFill, uLine, line * 0.96);\n\n    // Glowing cyan/magenta scan front during 2D <-> 3D transition.\n    float scanActive = smoothstep(0.0, 0.05, uReveal) * (1.0 - smoothstep(0.92, 1.0, uReveal));\n    float front = exp(-(dist * dist) / (0.065 * 0.065)) * scanActive;\n    vec3 cyan = vec3(0.004, 1.0, 1.0);\n    vec3 magenta = vec3(0.902, 0.0, 0.478);\n    vec3 frontColor = mix(cyan, magenta, step(0.5, vScanTint));\n\n    vec3 color = mix(baseColor, frontColor * 1.35, clamp(front * (0.45 + line * 0.85), 0.0, 1.0));\n    float alpha = (1.0 - dissolved) * uOpacity;\n    alpha = max(alpha, front * (0.35 + line * 0.65) * uOpacity);\n    if (alpha < 0.005) discard;\n\n    gl_FragColor = vec4(color, alpha);\n    #include <colorspace_fragment>\n  }\n",transparent:!0,depthWrite:!0,side:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),[]);return(0,a.useLayoutEffect)(()=>{n.current.layers.enable(1)},[]),(0,a.useEffect)(()=>()=>{i.dispose(),o.dispose()},[i,o]),(0,Je.F)(()=>{const t=e.current,a=n.current;if(!a)return;const{uniforms:i}=o,r=ad[t.look.palette2d];i.uReveal.value=t.polyReveal,i.uOpacity.value=t.polyOpacity,i.uFill.value.set(r.fill),i.uLine.value.set(r.line),i.uLines.value.fromArray(id[t.look.lines2d]),a.visible=t.polyOpacity>.005&&t.polyReveal<.995}),(0,q.jsx)("group",{scale:td,rotation:[nd,0,0],children:(0,q.jsx)("mesh",{ref:n,geometry:i,material:o,renderOrder:13})})}new tt.Q1f;const cd=new tt.Q1f,dd=new tt.Q1f,ud=new tt.Q1f("#ffffff"),hd=new tt.Q1f(ml.magenta);function pd({nodeId:e,pos2d:t,pos3d:n,active:i,stageRef:o,onNodeSelect:r,onNodeHover:s,gesture:l,nodeRefs:c,hitGeometry:d,hitMaterial:u,nodeScale:h}){const p=(0,a.useRef)(null),m=(0,a.useRef)(null),f=(0,a.useRef)(!1),[g,x]=(0,a.useState)(!1),v=tt.cj9.lerp(tt.cj9.lerp(h,1,h),1,h),b=1.15*v;return(0,Je.F)(e=>{const a=o.current,r=p.current,s=m.current;if(!r||!s)return;const l=od(a.node3dBlend),c=od(a.nodesOpacity);if(r.visible=c>.01,!r.visible)return void s.scale.setScalar(1e-6);a.rigShowcase?a.sampleRigNode(n,r.position):r.position.set(t[0]+(n[0]-t[0])*l,t[1]+(n[1]-t[1])*l,t[2]+(n[2]-t[2])*l);const d=b+(v-b)*l,u=i?1.65+.22*Math.sin(4*e.clock.getElapsedTime()):1,h=i?u:g?1.85:1;s.scale.setScalar(d*h*c),i||g?cd.copy(hd):cd.copy(dd.set(ad[a.look.palette2d].node)).lerp(ud,l),s.color.lerp(cd,f.current?i||g?.85:.25:1),f.current=!0}),(0,q.jsxs)("group",{ref:t=>{p.current=t,t?c.set(e,t):c.delete(e)},position:t,children:[(0,q.jsx)(Qe.cw,{ref:m,scale:b}),(0,q.jsx)("mesh",{geometry:d,material:u,scale:1.15*v,onPointerOver:t=>{o.current.canaryInteractive&&("mouse"!==t.pointerType||l.pointers.size||(t.stopPropagation(),x(!0),s?.(e)))},onPointerOut:e=>{"mouse"===e.pointerType&&(x(!1),o.current.canaryInteractive&&s?.(null))},onPointerUp:t=>{o.current.canaryInteractive&&(t.stopPropagation(),l.isTap(t)&&(l.hit=!0,r?.(e)))}})]})}function md({nodesData:e=[],selectedNodeId:t,onNodeSelect:n,onNodeHover:i,gesture:o,stageRef:r,config:s}){const{nodes:l}=(0,Ke.p)(ed),{camera:c,gl:d}=(0,Je.D)(),u=(0,a.useMemo)(()=>new Map,[]),h=(0,a.useRef)(null),p=l.canary?.geometry??null,m=p?.attributes?.position??null,f=m?.count??0,g=f?e.length:0,{positions2d:x,positions3d:v}=(0,a.useMemo)(()=>{if(!m||!g)return{positions2d:[],positions3d:[]};const e=s.nodeSigns??[1,1,-1],t=function(e,t,n=[1,1,-1]){const a=e.attributes.position,i=a.count;if(!i||t<=0)return[];const o=new Float64Array(i),r=e.index,s=r?r.count:i;for(let P=0;P+2<s;P+=3){const e=r?r.getX(P):P,t=r?r.getX(P+1):P+1,n=r?r.getX(P+2):P+2,i=a.getX(t)-a.getX(e),s=a.getY(t)-a.getY(e),l=a.getZ(t)-a.getZ(e),c=a.getX(n)-a.getX(e),d=a.getY(n)-a.getY(e),u=a.getZ(n)-a.getZ(e),h=s*u-l*d,p=l*c-i*u,m=i*d-s*c,f=Math.sqrt(h*h+p*p+m*m)/6;o[e]+=f,o[t]+=f,o[n]+=f}const l=new Map,c=[],d=[],u=[],h=[],p=[];for(let P=0;P<i;P+=1){const e=a.getX(P),t=a.getY(P),n=a.getZ(P),i=`${Math.round(e*Zc)},${Math.round(t*Zc)},${Math.round(n*Zc)}`,r=l.get(i);void 0===r?(l.set(i,c.length),c.push(P),d.push(e),u.push(t),h.push(n),p.push(o[P])):p[r]+=o[P]}const m=c.length;let f=1/0,g=-1/0,x=0;for(let P=0;P<m;P+=1){const e=h[P]*n[2];e<f&&(f=e),e>g&&(g=e),x+=p[P]}const v=g-f||1,b=x/m||1,y=new Float64Array(m);let w=0,j=-1/0;for(let P=0;P<m;P+=1){const e=(h[P]*n[2]-f)/v,t=(.04+.96*Jc(.1,.24,e))*Math.max(.3,Math.min(1,Math.sqrt(p[P]/b)));y[P]=t*t;const a=t-Math.abs(e-.5)-Math.abs(d[P])/v;a>j&&(j=a,w=P)}const k=Math.min(t,m),A=new Array(k),M=new Float64Array(m).fill(1/0);let S=w;for(let P=0;P<k;P+=1){A[P]=c[S],M[S]=-1;const e=d[S],t=u[S],n=h[S];let a=-1,i=-1;for(let o=0;o<m;o+=1){if(M[o]<0)continue;const r=d[o]-e,s=u[o]-t,l=h[o]-n,c=r*r+s*s+l*l;c<M[o]&&(M[o]=c);const p=M[o]*y[o];p>i&&(i=p,a=o)}S=a}return A}(p,g,e),n=t.map(t=>[m.getX(t)*e[0]*td,m.getZ(t)*e[2]*td,m.getY(t)*e[1]*td]);return{positions2d:sd(p,g),positions3d:n}},[p,m,f,g,s.nodeSigns]);(0,Je.F)(()=>{h.current&&(h.current.depthTest=r.current.node3dBlend>.5)});const b=(0,a.useMemo)(()=>new tt.Gu$(.14,8,8),[]),y=(0,a.useMemo)(()=>new tt.V9B({visible:!1}),[]);return(0,a.useEffect)(()=>()=>{b.dispose(),y.dispose()},[b,y]),(0,a.useEffect)(()=>{const e=new tt.Pq0,t=()=>{if(!r.current.canaryInteractive)return[];const t=d.domElement.getBoundingClientRect(),n=[];return c.updateMatrixWorld(),u.forEach((a,i)=>{if(!a.visible)return;if(a.getWorldPosition(e),e.project(c),e.z<-1||e.z>1||Math.abs(e.x)>1||Math.abs(e.y)>1)return;const o=t.left+(e.x+1)*t.width/2,r=t.top+(1-e.y)*t.height/2;o>=0&&o<=window.innerWidth&&r>=0&&r<=window.innerHeight&&n.push({hash:i,x:o,y:r})}),n};return r.current.getCanaryNodes=t,()=>{r.current.getCanaryNodes===t&&(r.current.getCanaryNodes=null)}},[c,d,u,r]),(0,q.jsxs)(Qe.X8,{limit:Math.max(1,g),range:g,renderOrder:14,children:[(0,q.jsx)("meshBasicMaterial",{ref:h,transparent:!0,toneMapped:!1}),(0,q.jsx)("sphereGeometry",{args:[.04,14,14]}),g>0&&e.map((e,a)=>(0,q.jsx)(pd,{nodeId:e.hash,pos2d:x[a%x.length],pos3d:v[a%v.length],active:t===e.hash,stageRef:r,onNodeSelect:n,onNodeHover:i,gesture:o,nodeRefs:u,hitGeometry:b,hitMaterial:y,nodeScale:s.nodeScale??.12},e.hash))]},g)}const fd="/static/canary-rigged.glb",gd=.146595744680851,xd=Math.atan2(Vl.x,Vl.z),vd=new tt.Pq0(0,1,0),bd=new tt.Pq0(1,0,0),yd=new tt.Pq0(0,0,1),wd=["flap","glide","bound"];function jd(e){return Math.max(0,Math.min(1,e))}function kd(e,t,n){const a=jd((n-e)/(t-e));return a*a*(3-2*a)}function Ad(e,t,n){return e+(t-e)*n}function Md(e){const t="takeoff"===e.name,{crossover:n,touchdown:a}=e.userData,i=t?.1:n-a,o=e.tracks.find(e=>"wing_left_humerus.scale"===e.name);e.tracks=e.tracks.map(e=>{const a=e.name.startsWith("legacy_wing_");if(!e.name.endsWith(".scale")||!a&&!/^wing_(left|right)_(humerus|scapula)\./.test(e.name))return e;const r=e.name.endsWith("_scapula.scale"),s=e.clone();for(let l=0;l<s.times.length;l++){const e=kd(n-i,n+i,s.times[l]),c=Ad(.001,1,t===a?1-e:e),d=3*l;if(r){const e=c/o.values[d];for(let t=0;t<3;t++)s.values[d+t]*=e}else s.values.fill(c,d,d+3)}return s})}function Sd(e,t,n,a){const i=window.matchMedia?.("(pointer: coarse)").matches&&Math.min(window.screen.width,window.screen.height)<768,o=t.capabilities.maxTextureSize<4096||i?"low":"high",r=new tt.YJl,s=new tt.YJl,l=[],c=new Set,d=[],u=(0,mc.o8)(e.scene),h=(e=>{const t=e.parser?.json?.animations||[];return e.animations.forEach((e,n)=>{const a=t[n];!a||a.name&&a.name!==e.name||a.extras&&"object"===typeof a.extras&&Object.assign(e.userData,a.extras)}),e.animations})({parser:e.parser,animations:e.animations.map(e=>{const t=new tt.tz3(e.name,e.duration,e.tracks,e.blendMode);return t.userData={...e.userData},t})});for(const E of h)"takeoff"!==E.name&&"land"!==E.name||Md(E);const p=new Mc(u,h,{initial:"idle",cruise:!1});p.freeze(0),u.updateMatrixWorld(!0),n.computeBoundingBox();const m=n.boundingBox.max.y-n.boundingBox.min.y,f=.4*m,g={value:1},x={value:0},v={value:0},b={value:0};u.traverse(e=>{e.isMesh&&(e.frustumCulled=!1,e.castShadow=!0,e.layers.enable(1),e.renderOrder=10,e.skeleton&&c.add(e.skeleton),e.isSkinnedMesh&&(e.geometry=((e,t)=>{const n=qc(e,t),{position:a,normal:i,skinIndex:o,skinWeight:r}=n.attributes;n.boundingBox||n.computeBoundingBox();const{min:s,max:l}=n.boundingBox,c=l.z-s.z,d=1e6/c,u=new Uint32Array(a.count),h=new Map;let p=0;const m=e.skeleton.bones.map(({name:e})=>/^wing_(left|right)_[ps]\d+$/.test(e)||e.startsWith("tail_fan_")),f=e.skeleton.bones.map(({name:e})=>/^(toe_|leg_.*_(bot0|foot))/.test(e));for(let w=0;w<a.count;w+=1){let e=0,t=0;for(let a=0;a<4;a+=1)r.getComponent(w,a)>r.getComponent(w,e)&&(e=a),f[o.getComponent(w,a)]&&(t+=r.getComponent(w,a));const n=o.getComponent(w,e),g=(a.getX(w)-s.x)/c,x=(a.getY(w)-s.y)/c,v=(a.getZ(w)-s.z)/c,b=Math.hypot(48*(Math.abs(g-(l.x-s.x)/c*.5)-.054),83*(x-.559),83*(v-.887));if(t>.35||v>.925||b<1.15){u[w]=p++;continue}const y=`${Math.round(a.getX(w)*d)},${Math.round(a.getY(w)*d)},${Math.round(a.getZ(w)*d)},${m[n]?n:-1}`;let j=h.get(y);j||(j=[],h.set(y,j));let k=j.find(({vertex:e})=>!m[n]||i.getX(e)*i.getX(w)+i.getY(e)*i.getY(w)+i.getZ(e)*i.getZ(w)>0);k||(k={vertex:w,group:p++},j.push(k)),u[w]=k.group}const g=new Float32Array(3*p),x=new Uint8Array(3*a.count),v=new tt.Pq0,b=new tt.Pq0,y=new tt.Pq0;for(let w=0;w<a.count;w+=3){v.fromBufferAttribute(a,w),b.fromBufferAttribute(a,w+1).sub(v),y.fromBufferAttribute(a,w+2).sub(v);const e=b.cross(y);for(let t=0;t<3;t+=1){const n=w+t;x[3*n+t]=1;const a=3*u[n];g[a]+=e.x,g[a+1]+=e.y,g[a+2]+=e.z}}for(let w=0;w<g.length;w+=3)v.fromArray(g,w).normalize().toArray(g,w);for(let w=0;w<a.count;w+=1)v.fromArray(g,3*u[w]),v.lengthSq()>0&&i.setXYZ(w,v.x,v.y,v.z);return n.setAttribute("scanCoarseBarycentric",new tt.THS(x,3)),n})(e,n),l.push(e.geometry)),d.push(e))});const y=((e,t,{quality:n="high",uMaxDpr:a={value:0},downTexture:i,surfaceFill:o={value:.7},uScan:r,uGlitch:s,uGlitchTime:l}={})=>{const c=new tt.NRn;for(const v of t)v.geometry.boundingBox||v.geometry.computeBoundingBox(),c.union(v.geometry.userData.plumageBounds||v.geometry.boundingBox);const d=c.getSize(new tt.Pq0),u={uScan:r,uGlitch:s,uGlitchTime:l,uMaxDpr:a,uBlink:{value:0},uSurfaceFill:o,uPlumageDetail:{value:1}},h={...u,uDownTexture:{value:i},uPlumageMin:{value:c.min},uPlumageDepth:{value:d.z},uPlumageExtent:{value:d.clone().multiplyScalar(1/d.z)}},p=e=>{Wc(e,h),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`\n        #include <lights_pars_begin>\n        ${Ec}\n        \n  uniform float uSurfaceFill;\n  uniform float uBlink;\n  uniform vec3 uPlumageExtent;\n  varying vec3 vPlumagePosition;\n  varying vec3 vPlumageNormal;\n  varying float vPlumageFlight;\n  varying vec4 vPlumageVane;\n  varying float vPlumageFoot;\n  varying vec2 vPlumageFootDetail;\n  varying vec3 vPlumageTip;\n  varying vec3 vPlumageContour;\n  varying vec3 vPlumageTail;\n  uniform sampler2D uDownTexture;\n  uniform float uPlumageDetail;\n  uniform float uMaxDpr;\n  \n  float downFiber(vec2 uv) {\n    #ifndef PLUMAGE_LOW\n      if (uMaxDpr > 0.0) {\n        // Split elongated footprints along the longer screen axis so the\n        // receding flank keeps its transverse detail without a negative mip bias.\n        vec2 dx = dFdx(uv), dy = dFdy(uv);\n        float xx = dot(dx, dx), yy = dot(dy, dy);\n        float ratio = min(xx, yy) / max(max(xx, yy), 1e-12);\n        if (ratio < 0.64) {\n          vec2 major = xx > yy ? dx : dy;\n          vec2 minor = xx > yy ? dy : dx;\n          float spread = 0.5 * (1.0 - smoothstep(0.25, 0.64, ratio));\n          vec2 offset = 0.5 * spread * major;\n          major *= 1.0 - spread;\n          float a = textureGrad(uDownTexture, uv - offset, major, minor).r;\n          float b = textureGrad(uDownTexture, uv + offset, major, minor).r;\n          return clamp((0.5 * (a + b) - 0.515) * 12.0, -2.4, 2.0);\n        }\n        return clamp((textureGrad(uDownTexture, uv, dx, dy).r - 0.515) * 12.0, -2.4, 2.0);\n      }\n    #endif\n    return clamp((texture2D(uDownTexture, uv).r - 0.515) * 12.0, -2.4, 2.0);\n  }\n\n  void shadeDown(inout vec3 color, inout float height) {\n    vec3 p = vPlumagePosition;\n    float x = p.x - 0.5 * uPlumageExtent.x;\n    float side = abs(x);\n    float sweep = 0.53 - p.z;\n    float folded = smoothstep(0.085, 0.112, side)\n      * (1.0 - smoothstep(0.145, 0.20, abs(sweep)))\n      * (1.0 - smoothstep(0.065, 0.12, abs(p.y - 0.35 + 0.30 * sweep)));\n    float covert = max(folded, smoothstep(0.08, 0.88, vPlumageContour.x));\n    vec2 face = p.zy - vec2(0.887, 0.559);\n    float cheek = 1.0 - smoothstep(0.012, 0.065, length(face + vec2(0.026, 0.026)));\n    float belly = 1.0 - smoothstep(0.245, 0.41, p.y + 0.42 * side - 0.21 * (p.z - 0.58));\n    float mantle = (1.0 - smoothstep(0.68, 0.86, p.z)) * smoothstep(0.29, 0.46, p.y);\n    float crown = smoothstep(0.48, 0.60, p.y) * smoothstep(0.69, 0.84, p.z);\n    color = mix(vec3(0.99, 0.755, 0.022), vec3(0.88, 0.565, 0.016), mantle);\n    color = mix(color, vec3(1.0, 0.825, 0.065), crown);\n    color = mix(color, vec3(1.0, 0.89, 0.24), max(belly, cheek * 0.46));\n    color = mix(color, vec3(0.90, 0.65, 0.045), covert * 0.68);\n    #ifdef PLUMAGE_LOW\n      vec2 uv = vec2(x + 0.84 * p.y - 0.4 * p.z, p.z + 0.54 * p.y - 1.5 * x * x);\n      float fiber = downFiber(uv * vec2(4.2, 2.7)) * uPlumageDetail;\n      color *= 1.0 + vec3(0.068, 0.095, 0.11) * fiber;\n      height = 0.0;\n    #else\n      // The photograph's overlapping tips point toward decreasing V. Fan them\n      // out below the throat and turn them back over the crown toward the nape.\n      float throat = max(face.y + 0.13, 0.0);\n      float brow = max(face.x + 0.16, 0.0);\n      vec2 groom = face + vec2(brow * brow, throat * throat) * 2.4;\n      vec2 breast = vec2(x * (1.0 + 0.68 * face.y + 1.6 * throat),\n                         groom.x + groom.y * (0.84 - 0.58 * crown) - 2.8 * x * x);\n      vec2 flank = vec2(groom.y - 0.46 * groom.x - 0.44 * groom.x * groom.x,\n                        groom.x + 0.47 * groom.y - 0.68 * groom.y * groom.y);\n      vec2 wing = vec2(p.y - 0.35 + 0.32 * sweep + 0.70 * sweep * sweep + 0.55 * side,\n                       sweep + 0.76 * side - 0.30 * p.y);\n\n      float lateral = smoothstep(0.28, 0.86, abs(vPlumageNormal.x));\n      float front = downFiber(breast * vec2(3.75, 2.85) + vec2(0.66, 0.18));\n      float outer = downFiber(flank * vec2(3.65, 2.8) + vec2(0.47, 0.32));\n      float coverts = downFiber(wing * vec2(2.65, -2.3) + vec2(0.28, 0.51));\n      float tract = mix(mix(front, outer, lateral), coverts, covert);\n\n      // Let the photographed clefts recess and warm the bases, rather than\n      // drawing a regular rim around each feather.\n      float recess = smoothstep(0.12, 1.65, -tract);\n      float tip = smoothstep(0.08, 1.35, tract);\n      float relief = (1.0 - 0.32 * crown) * uPlumageDetail;\n      color *= 1.0 + (vec3(0.061, 0.074, 0.082) * tract\n        - vec3(0.033, 0.066, 0.088) * recess) * relief;\n      color += vec3(0.018, 0.031, 0.045) * tip * relief;\n\n      vec2 wisps = vec2(x + flank.x, flank.y - 1.6 * x * x) * vec2(9.4, 2.1);\n      vec2 footprint = fwidth(wisps);\n      float resolved = 1.0 - smoothstep(0.012, 0.052, max(footprint.x, footprint.y));\n      float fine = downFiber(wisps + vec2(0.19, 0.73))\n        * resolved * (1.0 - 0.76 * covert) * uPlumageDetail;\n      color *= 1.0 + 0.038 * fine;\n      height = (0.00014 * tract + 0.00012 * tip - 0.00019 * recess) * relief\n        + 0.000052 * fine;\n      if (uMaxDpr > 0.0) {\n        // A tighter, lengthwise grain follows each tract, including the folded wing.\n        float chestGrain = downFiber(breast * vec2(15.5, 3.2) + vec2(0.17, 0.61));\n        float sideGrain = downFiber(flank * vec2(14.5, 3.0) + vec2(0.32, 0.18));\n        float wingGrain = downFiber(wing * vec2(11.5, -2.5) + vec2(0.58, 0.71));\n        float grain = mix(mix(chestGrain, sideGrain, lateral), wingGrain, covert);\n        float strands = grain * (0.65 + 0.35 * tip) * relief;\n        color *= 1.0 + vec3(0.048, 0.058, 0.065) * strands\n          - vec3(0.018, 0.035, 0.046) * recess * relief;\n        height += 0.000075 * strands + 0.00006 * (tip - recess) * relief;\n      }\n    #endif\n  }\n\n  \n  float vaneTailTip(float center, float offset) {\n    return 0.1975 + 0.0175 * sin(center * 2.4)\n      + 0.12 * sqrt(max(0.0, 1.0 - pow2(offset / 0.60)));\n  }\n\n  void shadeVanes(inout vec3 color, inout float height, out float flight,\n                  out float edge, out float coverage) {\n    vec4 vane = vPlumageVane;\n    vec3 tip = vPlumageTip;\n    vec3 tail = vPlumageTail;\n    vec2 coverts = vPlumageContour.xy;\n    float along = vane.z / max(mix(tip.x, 1.0, tail.z), 0.001);\n    float primary = smoothstep(0.17, 0.23, tip.z);\n    float taper = mix(0.19, 0.56, primary) * tip.y;\n    float span = 1.06 - taper * smoothstep(0.72, 0.98, along);\n    float cap = saturate((1.0 - along) / max(0.55 * tip.z, 0.001));\n    float profile = mix(span * sqrt(cap * (2.0 - cap)), 1.0, tail.z);\n    float margin = profile - abs(vane.w);\n    float across = vane.x - 0.008 * along * (1.0 - along);\n    // Take derivatives before region branches, in continuous bone-local coordinates.\n    float marginAA = clamp(0.5 * fwidth(margin), 0.002, 0.14);\n    float alongAA = clamp(fwidth(along), 0.0001, 0.025);\n    float shaftAA = max(fwidth(across), 0.0001);\n    vec2 pixel = fwidth(vane.xz);\n    vec2 tailPixel = fwidth(tail.xy);\n    #ifndef PLUMAGE_LOW\n      // Barbs sweep farther toward the tip on the narrow web.\n      float sweep = abs(across) * (420.0 + 245.0 * along + 95.0 * abs(vane.w))\n        - 105.0 * across;\n      float phase = 940.0 * vane.y - sweep;\n      phase += 0.85 * sin(phase * 0.18 + 53.0 * across);\n      float phaseAA = fwidth(phase);\n      if (uMaxDpr > 0.0) {\n        phaseAA = length(vec2(dFdx(phase), dFdy(phase)));\n        shaftAA = max(length(vec2(dFdx(across), dFdy(across))), 0.0001);\n      }\n    #endif\n\n    coverage = 1.0;\n    edge = 0.0;\n    flight = 0.0;\n    // The proximal coverts and secondaries form a continuous trailing edge.\n    // Clipping their bone-local tips separates the two sides of the wing.\n    float lateral = abs(vPlumagePosition.x - 0.5 * uPlumageExtent.x);\n    float outerWing = smoothstep(0.135, 0.195, lateral);\n    if (coverts.x > 0.0 && outerWing > 0.0) {\n      float strand = fract(vane.x * 110.0 + 0.5) * 2.0 - 1.0;\n      float end = 0.94 + 0.06 * sqrt(max(0.0, 1.0 - strand * strand));\n      end = mix(end, 0.987, smoothstep(0.002, 0.009, pixel.x));\n      float aa = clamp(pixel.y, 0.018, 0.055);\n      float lip = outerWing * coverts.x * smoothstep(end - aa, end + aa, vane.z);\n      color *= 1.0 - 0.12 * lip;\n      height -= 0.00035 * lip;\n    }\n\n    float tailDistance = 0.0;\n    float tailReveal = 0.0;\n    if (tail.z > 0.0) {\n      // Only the nearest two overlapping scallops can reach this point.\n      float lane = tail.x * 36.0;\n      float center = floor(lane);\n      float offset = lane - center;\n      float end = max(vaneTailTip(center, offset), vaneTailTip(center + 1.0, offset - 1.0));\n      tailDistance = tail.y - (0.14 + mix(end, 0.302, smoothstep(0.006, 0.028, tailPixel.x)));\n      float aa = clamp(tailPixel.y, 0.012, 0.05);\n      tailReveal = smoothstep(-aa, aa, tailDistance);\n      // The tail core backs the fan, including the gaps between spread vanes.\n      float underlap = coverts.y * tailReveal;\n      vec3 tailBase = mix(vec3(0.74, 0.51, 0.09), vec3(0.72, 0.63, 0.39),\n        smoothstep(0.0, 0.32, tailDistance));\n      color = mix(color, tailBase, underlap);\n      height = mix(height, -0.00035, underlap);\n    }\n    if (vPlumageFlight <= 0.0) return;\n\n    float silhouette = smoothstep(-marginAA, 0.35 * marginAA, margin)\n      * (1.0 - smoothstep(1.0 - 0.5 * alongAA, 1.0 + 0.5 * alongAA, along));\n    silhouette = mix(1.0, silhouette, smoothstep(0.64, 0.80, along));\n    // The authored fan and its backing stay opaque, even on mixed triangles.\n    if (tail.z <= 0.0) {\n      float trim = max(outerWing, primary) * smoothstep(0.96, 1.0, vPlumageFlight);\n      coverage = mix(1.0, silhouette, trim);\n    }\n    float scallop = fract(vane.x * 140.0 + 0.5) - 0.5;\n    float root = vane.z - mix(0.165 - 0.18 * pow2(scallop), 0.15, smoothstep(0.002, 0.007, pixel.x));\n    float rootAA = max(0.045, pixel.y);\n    flight = vPlumageFlight * mix(smoothstep(-rootAA, rootAA, root), tailReveal, tail.z);\n\n    float rim = 1.0 - smoothstep(0.0, 0.38 * span + marginAA, margin);\n    float endFade = smoothstep(0.78, 1.0, along);\n    edge = max(rim, endFade);\n\n    float width = mix(0.0016, 0.00035, saturate(along));\n    float shaft = (1.0 - smoothstep(0.0, width + shaftAA, abs(across)))\n      * width / (width + 0.45 * shaftAA) * (1.0 - endFade);\n    #ifndef PLUMAGE_LOW\n      float fine = 1.0 - smoothstep(0.36, 1.42, phaseAA);\n      float resolved = 1.0 - smoothstep(0.8, 3.1, phaseAA);\n      float bundle = 1.0 - smoothstep(2.5, 9.0, phaseAA);\n      float barb = (sin(phase) * resolved + 0.38 * sin(2.13 * phase) * fine\n        + 0.46 * sin(0.32 * phase) * bundle) * uPlumageDetail * (1.0 - shaft);\n      if (uMaxDpr > 0.0) {\n        // Narrow grooves separate bundles at the free edge of the vane.\n        // Fade each frequency before it drops below two samples per period.\n        float split = smoothstep(0.62, 1.0, sin(phase * 0.46 + 1.7 * sin(phase * 0.12)));\n        split *= (1.0 - smoothstep(1.2, 4.4, phaseAA)) * edge;\n        float rib = sin(phase * 3.4 + 0.6 * sin(phase * 0.51))\n          * (1.0 - smoothstep(0.32, 0.82, phaseAA));\n        barb += (0.54 * rib + 0.42 * sin(phase) * resolved - 2.15 * split)\n          * uPlumageDetail * (1.0 - shaft);\n      }\n    #endif\n    float overlap = 1.0 - smoothstep(0.0, 0.085, abs(mix(root, tailDistance, tail.z) - 0.018));\n    float inner = smoothstep(-0.005, 0.006, across);\n    float wash = smoothstep(0.16, 0.83, along + 0.12 * inner);\n    vec3 pigment = mix(vec3(0.94, 0.68, 0.105), vec3(0.86, 0.79, 0.56), wash);\n    float fringe = 1.0 - smoothstep(0.0, 0.12 + marginAA, abs(margin));\n    fringe *= 0.12 / (0.12 + marginAA) * (1.0 - 0.68 * inner);\n    pigment = mix(pigment, vec3(1.0, 0.93, 0.74), 0.18 * endFade + 0.36 * fringe);\n    pigment = mix(pigment, vec3(0.99, 0.91, 0.70), shaft * 0.80);\n    #ifdef PLUMAGE_LOW\n      pigment *= 0.99 - 0.20 * overlap - 0.14 * rim - 0.085 * inner;\n      color = mix(color, pigment, flight);\n    #else\n    float camber = mix(0.009, 0.016, inner) * span;\n    float ridge = 1.0 - smoothstep(0.0, camber + shaftAA, abs(across));\n    ridge *= (1.0 - smoothstep(0.004, 0.018, shaftAA)) * (1.0 - endFade);\n    // One web catches light along its lip; the other sits under the next vane.\n    float lip = rim * (1.0 - inner) * (1.0 - endFade);\n    float occlusion = rim * inner * (1.0 - 0.62 * endFade);\n    pigment *= 0.94 + 0.14 * ridge - 0.26 * overlap - 0.09 * rim\n      - 0.085 * inner + 0.058 * barb + 0.10 * lip - 0.18 * occlusion;\n    color = mix(color, pigment, flight);\n    height = mix(height, 0.00029 * shaft + 0.00093 * ridge - 0.00042 * rim\n      - 0.00024 * overlap + 0.000065 * barb + 0.00019 * lip - 0.00015 * occlusion\n      + 0.000095 * fringe, flight);\n    #endif\n  }\n\n  \n  void shadeFace(inout vec3 color, inout float height, inout float rough,\n    out float eye, out float beak, out float glint) {\n    eye = 0.0;\n    beak = 0.0;\n    glint = 0.0;\n    vec3 p = vPlumagePosition;\n    vec2 pixel = fwidth(p.zy);\n    if (p.z < 0.86 || p.y < 0.46) return;\n\n    float side = abs(p.x - 0.5 * uPlumageExtent.x);\n    if (p.z < 0.92) {\n      vec2 q = (p.zy - vec2(0.887, 0.559)) / vec2(0.0094, 0.0102);\n      float radius = length(q);\n      float aa = clamp(57.0 * max(pixel.x, pixel.y), 0.035, 0.85);\n      float socket = smoothstep(0.031, 0.046, side);\n      eye = socket * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, radius));\n      float lid = socket * (1.0 - smoothstep(1.17 - aa, 1.23 + aa, radius));\n      float shade = socket * (1.0 - smoothstep(1.08, 1.65 + aa, radius));\n      color *= 1.0 - shade * 0.29;\n      vec3 rim = mix(vec3(0.51, 0.31, 0.105), vec3(0.105, 0.048, 0.012),\n        smoothstep(-0.85, 0.5, q.y));\n      color = mix(color, rim, lid * 0.85);\n      float iris = smoothstep(0.50 - aa, 0.66 + aa, radius)\n        * (1.0 - smoothstep(0.78 - aa, 0.97 + aa, radius));\n      float lidShadow = smoothstep(-0.48, 0.68, q.y);\n      vec3 globe = vec3(0.002, 0.0016, 0.0013)\n        + iris * (1.0 - 0.76 * lidShadow) * vec3(0.049, 0.022, 0.007);\n      float membrane = 0.0;\n      if (uBlink > 0.0 && eye > 0.0) {\n        // Both eyes face the beak along +z. Bow the leading edge toward the rear.\n        float span = 1.0 + aa;\n        float softness = aa + 0.045;\n        float front = (1.0 - 2.0 * uBlink) * (span + softness);\n        float across = q.x + 0.28 * q.y * q.y / span;\n        membrane = smoothstep(-softness, softness, across - front);\n        vec3 film = vec3(0.105, 0.125, 0.13) * (1.0 - 0.42 * lidShadow);\n        globe = mix(globe, film, 0.62 * membrane);\n      }\n      color = mix(color, globe, eye);\n      rough = mix(rough, 0.20 + 0.14 * aa + 0.19 * membrane, eye);\n      height = mix(height, -0.00034, lid);\n      float dome = saturate(1.0 - radius * radius);\n      height += eye * 0.0026 * dome * (1.35 - 0.35 * dome);\n\n      // Broaden the corneal reflection as it falls below a pixel, preserving its energy.\n      vec2 light = q - vec2(0.29, 0.36);\n      float variance = 0.026 + 0.55 * aa * aa;\n      glint = eye * (0.042 / variance) * exp2(-dot(light, light) / variance);\n      #ifndef PLUMAGE_LOW\n        float sky = smoothstep(0.02 - aa, 0.52 + aa, q.y + 0.28 * q.x * q.x)\n          * (1.0 - smoothstep(0.56, 0.98 + aa, radius));\n        glint += eye * 0.048 * sky * uPlumageDetail;\n      #endif\n      glint *= 1.0 - 0.88 * membrane;\n      return;\n    }\n\n    float root = 0.934 + 0.32 * abs(p.y - 0.522) - 0.19 * side;\n    float aa = clamp(0.55 * (pixel.y + 0.34 * pixel.x), 0.00025, 0.004);\n    beak = smoothstep(root - 0.006, root + 0.004, p.z) * smoothstep(0.92, 0.927, p.z);\n    float t = saturate((p.z - 0.93) / 0.053);\n    float jaw = p.y - (0.521 - 0.009 * t * t);\n    float lower = 1.0 - smoothstep(-aa, aa, jaw);\n    float seam = (1.0 - smoothstep(0.0003, 0.00145 + aa, abs(jaw)))\n      * (1.0 - smoothstep(0.72, 0.97, t)) / (1.0 + 430.0 * aa);\n    vec2 pore = p.zy - vec2(0.946, 0.534);\n    pore.y += 0.32 * pore.x;\n    float distanceToPore = length(pore * vec2(0.56, 1.0));\n    float flank = smoothstep(0.004, 0.012, side) / (1.0 + 240.0 * aa);\n    float nostril = (1.0 - smoothstep(0.001, 0.0025 + aa, distanceToPore)) * flank;\n    vec3 horn = mix(vec3(0.79, 0.435, 0.26), vec3(0.89, 0.657, 0.46), t);\n    float ridge = (1.0 - smoothstep(0.0, 0.014, side)) * (1.0 - lower);\n    float relief = 0.00018 * ridge;\n    horn += vec3(0.055, 0.068, 0.052) * ridge;\n    #ifndef PLUMAGE_LOW\n      float rim = (1.0 - smoothstep(0.002, 0.0039 + aa, distanceToPore))\n        * flank * uPlumageDetail;\n      float grain = sin(1040.0 * jaw + 4.0 * t) * (1.0 - smoothstep(0.00045, 0.0015, aa))\n        * uPlumageDetail * (1.0 - t);\n      horn += vec3(0.064, 0.048, 0.032) * (rim + 0.24 * grain);\n      relief += 0.00024 * rim + 0.000018 * grain;\n    #endif\n    horn *= (1.0 - 0.16 * lower - 0.72 * seam) * (1.0 - 0.88 * nostril);\n    color = mix(color, horn, beak);\n    rough = mix(rough, 0.42 - 0.085 * t + 0.18 * nostril, beak);\n    height = mix(height, relief - 0.00045 * seam - 0.00094 * nostril, beak);\n  }\n\n  \n  void shadeFeet(inout vec3 color, inout float height, inout float rough, out float foot) {\n    foot = smoothstep(0.28, 0.88, vPlumageFoot);\n    float shaft = vPlumageFootDetail.x;\n    #ifndef PLUMAGE_LOW\n      float footprint = fwidth(shaft);\n    #endif\n    if (foot == 0.0) return;\n\n    float toe = vPlumageFootDetail.y;\n    float horn = smoothstep(0.64, 0.82, toe);\n    float joint = 1.0 - smoothstep(0.001, 0.011, abs(shaft));\n    float upper = saturate(0.5 + 0.5 * vPlumageNormal.y);\n    vec3 skin = mix(vec3(0.68, 0.30, 0.22), vec3(0.88, 0.50, 0.37), upper);\n    skin -= vec3(0.08, 0.095, 0.065) * joint;\n    float pad = (1.0 - smoothstep(0.04, 0.52, upper)) * (1.0 - horn);\n    skin *= (0.82 + 0.18 * foot) * (1.0 - 0.17 * pad);\n    skin -= vec3(0.075, 0.064, 0.046) * smoothstep(0.48, 0.68, toe);\n\n    float relief = 0.0;\n    #ifndef PLUMAGE_LOW\n      // Bow the overlapping plates around the toe and fade at grazing angles.\n      float side = pow2(vPlumageNormal.x);\n      float resolved = uPlumageDetail * (1.0 - smoothstep(0.0016, 0.004, footprint));\n      float row = shaft * 138.0 + 0.21 * side + 0.13 * sin(shaft * 205.0);\n      float phase = fract(row) - 0.5;\n      float groove = 1.0 - smoothstep(0.0, 0.25, abs(phase));\n      float edge = 1.0 - smoothstep(0.0, 0.22, abs(phase + 0.22));\n      float plate = (0.12 + 0.58 * edge - groove) * resolved\n        * (0.35 + 0.65 * upper) * (1.0 - joint);\n      skin += vec3(0.105, 0.085, 0.072) * plate;\n      relief = 0.000068 * plate;\n    #endif\n\n    float tip = smoothstep(0.81, 1.0, toe);\n    vec3 keratin = mix(vec3(0.86, 0.64, 0.43), vec3(0.24, 0.145, 0.085), tip);\n    keratin += vec3(0.12, 0.095, 0.07) * upper * (1.0 - tip);\n    color = mix(color, mix(skin, keratin, horn), foot);\n    rough = mix(rough, mix(0.59 + 0.10 * pad, 0.36, horn), foot);\n    height = mix(height, mix(relief - 0.00014 * joint, 0.00003 * (1.0 - tip), horn), foot);\n  }\n\n  \n  vec3 lightPlumage(vec3 lit, vec3 albedo, vec3 n, vec3 viewDir,\n                    vec3 shaftDir, float flight, float edge, float bare) {\n    float down = 1.0 - flight;\n    float under = down * (1.0 - smoothstep(-0.85, 0.25, vPlumageNormal.y));\n    float grazing = pow2(1.0 - saturate(dot(n, viewDir)));\n    float fill = saturate(uSurfaceFill);\n    float occlusion = under * (1.0 - grazing) * (0.085 - 0.045 * fill);\n    vec3 scattered = lit * (1.0 - occlusion);\n    scattered += albedo * (under * fill * 0.025);\n\n    // Wrap a little of the incident key around the body; thin vanes pass more.\n    #if NUM_DIR_LIGHTS > 0\n      vec3 through = vec3(0.0);\n      for (int i = 0; i < NUM_DIR_LIGHTS; ++i) {\n        vec3 lightDir = directionalLights[i].direction;\n        float incidence = dot(n, lightDir);\n        float back = saturate(0.18 - 0.82 * incidence);\n        through += directionalLights[i].color * back;\n        #ifndef PLUMAGE_LOW\n          // A broad reflection across the barbs, narrow along the shaft.\n          vec3 halfSum = lightDir + viewDir;\n          vec3 h = halfSum * inversesqrt(max(dot(halfSum, halfSum), 1e-6));\n          float nh = saturate(dot(n, h));\n          float tilt = dot(shaftDir, h - n * nh);\n          float lobe = exp2(-7.0 * (1.0 - nh) - 18.0 * tilt * tilt);\n          scattered += directionalLights[i].color * mix(vec3(1.0), albedo, 0.55)\n            * (0.022 * flight * lobe * saturate(incidence) * (1.0 - 0.7 * edge));\n        #endif\n      }\n      float wrap = down * (0.018 + 0.038 * fill) * (0.65 + 0.35 * grazing);\n      float vane = flight * (0.065 + 0.075 * edge + 0.025 * grazing);\n      #ifndef PLUMAGE_LOW\n        through *= mix(vec3(1.0), vec3(1.0, 0.94, 0.72), flight);\n      #endif\n      scattered += albedo * through * (wrap + vane);\n    #endif\n\n    // Keep the contour diffuse and in the local feather color.\n    scattered *= 1.0 + grazing * (0.045 + 0.065 * down);\n\n    // Roll off bright keys together so yellow highlights retain their hue.\n    float peak = max(scattered.r, max(scattered.g, scattered.b));\n    float excess = max(peak - 0.74, 0.0);\n    scattered *= 1.0 - excess * excess / (max(peak, 0.74) * (0.26 + excess));\n    return mix(scattered, lit, bare);\n  }\n\n\n  #ifndef PLUMAGE_LOW\n  vec3 plumageBump(vec3 surfaceNormal, float height, out vec3 shaftDir) {\n    vec3 dx = dFdx(-vViewPosition);\n    vec3 dy = dFdy(-vViewPosition);\n    // A line of constant transverse coordinate follows the shaft after skinning.\n    vec3 shaft = dx * dFdy(vPlumageVane.x) - dy * dFdx(vPlumageVane.x);\n    shaftDir = shaft * inversesqrt(max(dot(shaft, shaft), 1e-24));\n    vec3 restDx = dFdx(vPlumagePosition);\n    vec3 restDy = dFdy(vPlumagePosition);\n    float scale = sqrt((dot(dx, dx) + dot(dy, dy))\n      / max(dot(restDx, restDx) + dot(restDy, restDy), 1e-12));\n    vec3 rx = cross(dy, surfaceNormal);\n    vec3 ry = cross(surfaceNormal, dx);\n    float determinant = dot(dx, rx) * (gl_FrontFacing ? 1.0 : -1.0);\n    vec3 gradient = (dFdx(height) * rx + dFdy(height) * ry) * scale;\n    return normalize(surfaceNormal - sign(determinant) * gradient / max(abs(determinant), 1e-10));\n  }\n  #endif\n\n      `).replace("#include <color_fragment>","\n        #include <color_fragment>\n        float plumageHeight, flight, vaneEdge, coverage;\n        float eye, beak, glint, foot;\n        shadeDown(diffuseColor.rgb, plumageHeight);\n        shadeVanes(diffuseColor.rgb, plumageHeight, flight, vaneEdge, coverage);\n        #ifdef PLUMAGE_LOW\n          float plumageRoughness = 1.0;\n        #else\n          float plumageRoughness = mix(roughness, 0.54 + 0.12 * vaneEdge, flight);\n          if (uMaxDpr > 0.0) {\n            float crest = smoothstep(-0.00012, 0.00036, plumageHeight);\n            plumageRoughness -= mix(0.12, 0.09, flight) * crest * uPlumageDetail;\n          }\n        #endif\n        shadeFace(diffuseColor.rgb, plumageHeight, plumageRoughness, eye, beak, glint);\n        shadeFeet(diffuseColor.rgb, plumageHeight, plumageRoughness, foot);\n        float bare = max(eye, max(beak, foot));\n        float scanDistance = plumageFillDistance();\n        float revealed = plumageReveal(scanDistance);\n        float paper = 1.0 - smoothstep(-0.012, 0.048, plumageWireDistance());\n        diffuseColor.a *= paper + coverage * revealed;\n      ").replace("#include <roughnessmap_fragment>","\n        float roughnessFactor = plumageRoughness;\n      ").replace("#include <normal_fragment_maps>","\n        #include <normal_fragment_maps>\n        vec3 shaftDir = vec3(0.0);\n        #ifndef PLUMAGE_LOW\n          normal = plumageBump(normal, plumageHeight, shaftDir);\n        #endif\n      ").replace("#include <opaque_fragment>","\n        outgoingLight = lightPlumage(outgoingLight, diffuseColor.rgb, normal,\n          normalize(vViewPosition), shaftDir, flight, vaneEdge, bare) + vec3(glint);\n        if (uScan < 0.5) {\n          outgoingLight = vec3(1.0);\n        } else if (uScan < 1.0) {\n          float scanBand = (1.0 - smoothstep(0.018, 0.14, scanDistance)) * plumageFillActive();\n          outgoingLight *= 1.0 - scanBand * 0.48;\n          outgoingLight += vec3(0.34, 0.002, 0.16) * scanBand * (0.3 + vaneEdge);\n        }\n        // During brand-book wireframe glitches, punch out bands (or full body at peak) so the cyan/magenta wireframe shows cleanly.\n        if (uGlitch > 0.01) {\n          float gMask = glitchBandMask(vPlumagePosition.y);\n          float fullWire = smoothstep(0.72, 0.95, uGlitch);\n          float cut = max(uGlitch * max(0.25, gMask), fullWire);\n          if (cut > 0.55) discard;\n          vec3 glitchTint = mix(vec3(0.004, 1.0, 1.0), vec3(0.902, 0.0, 0.478),\n            step(0.5, glitchHash(floor(vPlumagePosition.y * 17.0) + floor(uGlitchTime * 24.0))));\n          outgoingLight = mix(outgoingLight, glitchTint, cut * 0.75);\n        }\n        #include <opaque_fragment>\n      ")},m={side:2,fog:!1,transparent:!0,alphaTest:.001,forceSinglePass:!0},f=new tt.G_z(m);f.defines={PLUMAGE_LOW:1},f.customProgramCacheKey=()=>"ksm-canary-feathers-low",f.onBeforeCompile=p,e.push(f);const g="low"===n?f:new tt._4j({...m,roughness:.87});g!==f&&(g.customProgramCacheKey=()=>"ksm-canary-feathers-high",g.onBeforeCompile=p,e.push(g),Object.defineProperty(g.userData,"reflectionMaterial",{value:f})),Object.defineProperty(f.userData,"reflectionMaterial",{value:f});const x=[];for(const v of t)v.isSkinnedMesh&&(v.geometry=Bc(v,d.z),"low"!==n&&x.push(Hc(e,v,h,Wc)));return{material:g,uniforms:u,contours:x}})(l,d,{downTexture:a,surfaceFill:{value:.78},uMaxDpr:b,uScan:g,uGlitch:x,uGlitchTime:v}),w=Rc(l,d,{uMaxDpr:b,uScan:g,uGlitch:x,uGlitchTime:v,quality:o});d.forEach(e=>{e.material=y.material});const j={realistic:y.material,wireframe:w.wires[0].material,solid:new tt._4j({color:"#d9dee8",metalness:.35,roughness:.42,flatShading:!0,transparent:!0,alphaTest:.001})};j.solid.onBeforeCompile=e=>{e.uniforms.uScan=g,e.vertexShader="attribute float scanArrival; varying float vScanArrival;\n"+e.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvScanArrival = scanArrival;"),e.fragmentShader=Ec+e.fragmentShader.replace("#include <color_fragment>","\n      #include <color_fragment>\n      diffuseColor.a *= plumageReveal(plumageFillDistance());\n    ")},l.push(j.solid);const k=function(e){const t=new tt.PTz,n=new tt.PTz,a=new tt.PTz,i=new tt.Pq0,o=new tt.Pq0,r=new tt.Pq0,s={value:0,velocity:0},l={value:0,velocity:0};let c=0;const d=[];let u=!1,h=1;e.updateWorldMatrix(!0,!0),e.getWorldQuaternion(t),o.set(1,0,0).applyQuaternion(t);const p=["left","right"].map(t=>{const n=e.getObjectByName(`leg_${t}_top0`),a=e.getObjectByName(`leg_${t}_top1`),i=e.getObjectByName(`leg_${t}_bot0`),s=e.getObjectByName(`leg_${t}_foot`),l=e.getObjectByName(`leg_${t}_foot_end`),c=l.getWorldPosition(new tt.Pq0),u=c.dot(o);return e.worldToLocal(c),e.worldToLocal(n.getWorldPosition(r)),d.push(n,a,i,s),{thigh:n,knee:a,shank:i,foot:s,contact:l,position:c,lateral:u,length:r.distanceTo(c),side:0,opening:{value:0,velocity:0},toes:[]}});p[0].side=p[0].lateral>p[1].lateral?1:-1,p[1].side=-p[0].side,e.traverse(e=>{const t=/^toe_(left|right)_(1|[234]_[01])$/.exec(e.name);if(!t)return;const n=e.getWorldPosition(r).dot(o),s=Math.abs(n-p[0].lateral)<Math.abs(n-p[1].lateral)?p[0]:p[1];e.getWorldQuaternion(a);const l=Math.sign(i.set(0,0,1).applyQuaternion(a).dot(o)),c=t[2],u="1"===c?14:c.endsWith("_1")?21:16;s.toes.push({bone:e,digit:c,lateral:n,fanDirection:l,fan:0,uncurl:u}),d.push(e)});for(const f of p){const e=f.toes.find(e=>"3_0"===e.digit).lateral;for(const t of f.toes)t.digit.endsWith("_0")?t.fan=Math.sign(t.lateral-e)*t.fanDirection*16:"1"===t.digit&&(t.fan=f.side*t.fanDirection*8)}const m=(e,o,r)=>{const s=Math.hypot(o,r);0!==s&&(e.getWorldQuaternion(n).invert(),i.set(o,0,r).multiplyScalar(1/s).applyQuaternion(t).applyQuaternion(n),a.setFromAxisAngle(i,s),e.quaternion.multiply(a))};return{bones:d,apply:(n,o,r,d)=>{Fc(s,Nc(o/1.5,-1,1),n,20),Fc(l,r?1:0,n,20),r&&(c+=n*d*2*Math.PI),r&&!u&&(h=0),u=r,h=Math.min(1,h+n);const f=r&&h<.45?Math.sin(Math.PI*h/.45):0;if(!r&&0===s.value&&0===l.value){for(const e of p)Fc(e.opening,0,n,18);return}e.getWorldQuaternion(t);let g=0;if(!r){for(const t of p)e.worldToLocal(t.contact.getWorldPosition(t.position));g=Math.min(p[0].position.y,p[1].position.y)}for(const e of p){const t=Math.max(0,-e.side*s.value),o=Math.max(0,e.side*s.value);if(Fc(e.opening,r?.8*f:0,n,18),r){const t=.3*f*l.value*Ic;m(e.thigh,-30*t,8*e.side*t),m(e.knee,-28*t,3*e.side*t),m(e.foot,-8*t,2*e.side*t);const n=(1-f)*l.value,a=5*n*Ic,i=18*n*Ic,o=.45*e.side,r=3.5*n*Math.sin(.55*c+o)*Ic;m(e.thigh,0,e.side*n*1.2*Math.sin(.31*c+3*o)*Ic),m(e.knee,r-a,0),m(e.shank,-.4*r-a,0),m(e.foot,-(.6-.5)*r+2*a-i,0)}else{const n=Nc((e.position.y-g-.03*e.length)/(.12*e.length),0,1),a=n*n*(3-2*n)*.3;m(e.thigh,(2*t-o)*Ic*a,e.side*(4*t-2*o)*Ic*a)}const d=e.opening.value*l.value*Ic;if(0!==d)for(const n of e.toes)i.set(0,0,1),a.setFromAxisAngle(i,-n.uncurl*d),n.bone.quaternion.multiply(a),i.set(0,1,0),a.setFromAxisAngle(i,n.fan*d),n.bone.quaternion.multiply(a)}}}}(u),A={turn:0,airborne:!1,pace:1};p.setPostUpdate((e,t)=>{k.apply(t,A.turn,A.airborne,A.pace)},k.bones),p.on("liftoff",({state:e})=>{"takeoff"===e&&(A.airborne=!0)}),s.add(u),s.scale.setScalar(1/m),r.add(s),r.scale.setScalar(f),r.updateMatrixWorld(!0);const M=function(e){const t=new tt.Pq0,n=[];for(const i of e){if(!i.isSkinnedMesh)continue;const{count:e}=i.geometry.drawRange,a=new Float32Array(3*e);for(let n=0;n<e;n+=1)i.getVertexPosition(n,t).applyMatrix4(i.matrixWorld).toArray(a,3*n);n.push({mesh:i,world:a})}const a=new WeakMap;return(e,i)=>{let o=a.get(e);if(!o){let r=1/0;const s=t.fromArray(e);for(const{mesh:e,world:t}of n)for(let n=0;n<t.length;n+=3){const a=i.fromArray(t,n).distanceToSquared(s);a<r&&(r=a,o={mesh:e,index:n/3})}a.set(e,o)}o.mesh.getVertexPosition(o.index,i).applyMatrix4(o.mesh.matrixWorld)}}(d),S=["leg_left_foot_end","leg_right_foot_end"].map(e=>u.getObjectByName(e)),P=new tt.Pq0,C=new tt.Pq0,$={feet:[P,C],moving:!1,revealing:!1,touchdown:0};p.on("touchdown",()=>{$.touchdown+=1});const z=e=>(r.updateMatrixWorld(!0),S[0]&&S[1]?(S[0].getWorldPosition(P),S[1].getWorldPosition(C),e.set(.5*(P.x+C.x),.5*(P.z+C.z))):e.set(r.position.x,r.position.z)),I=e=>{r.updateMatrixWorld(!0),S[0]&&S[1]?(S[0].getWorldPosition(P),S[1].getWorldPosition(C),r.position.x+=e.x-.5*(P.x+C.x),r.position.y+=e.y-Math.min(P.y,C.y),r.position.z+=e.z-.5*(P.z+C.z)):r.position.copy(e)},N=new tt.Pq0,F=z(new tt.I9Y);N.set(F.x,Math.min(P.y,C.y),F.y),p._go("land",{fade:0}),p.freeze(p._clips.land.userData.touchdown),I(N);const T=r.position.clone();r.position.set(0,0,0),p._go("idle",{fade:0}),p.freeze(0),r.updateMatrixWorld(!0);const L={pos:new tt.Pq0,quat:new tt.PTz},_=Boolean(p.available("glide")&&p._bankActions.some(Boolean)),D=[...p.states,..._?["bank_left","bank_right"]:[]];return{hero:r,length3d:f,animator:p,animations:D,sampleRigNode:M,meshes:d,flightWing:u.getObjectByName("wing_left_humerus"),fanOpen:!1,surfaces:j,fullPlumage:y.material,lowPlumage:y.material.userData.reflectionMaterial,contours:y.contours,detail:y.uniforms.uPlumageDetail,blink:zc(),uBlink:y.uniforms.uBlink,uMaxDpr:b,uScan:g,uGlitch:x,surface:"realistic",showcase:!1,move:null,goal:"none",showcaseReveal:0,showcaseLift:0,scan:w,state:A,placeFeetAt:I,waterTarget:N,landingRoot:T,feetCenter:z,feet:S,floorPose:$,perch:L,setPerch:e=>{r.scale.setScalar(gd),r.quaternion.setFromAxisAngle(vd,e),I(Vl),L.pos.copy(r.position),L.quat.copy(r.quaternion)},perchYaw:.95,transitionId:-1,hop:null,glitchRemaining:0,clock:0,dispose:()=>{p.dispose(),w.dispose(),c.forEach(e=>e.dispose()),l.forEach(e=>e.dispose())}}}const Pd=new tt.Pq0,Cd=new tt.Pq0,$d=new tt.PTz,zd=new tt.Pq0,Id=new tt.Pq0,Nd=new tt.Pq0,Fd=new tt.Pq0;function Td(e){return pc(e,Vl,Cd,Pd),Math.atan2(Pd.x,Pd.z)}function Ld(e,t,n,a,i){e.hero.quaternion.setFromAxisAngle(vd,t+Math.PI*i).multiply($d.setFromAxisAngle(bd,n)).multiply($d.setFromAxisAngle(yd,.76*a)),e.state.turn=2*-a,e.animator.setBank(a)}const _d={wireframe:0,realistic:1,solid:-1};function Dd(e,t){e.showcaseReveal=t,function(e,t){e.surface!==t&&(e.surface=t,e.meshes.forEach(n=>{n.material=e.surfaces[t]}))}(e,0===t?"wireframe":t>0?"realistic":"solid"),e.scan.setScan(.5+.5*kd(0,1,Math.abs(t)))}const Ed=new tt.Pq0,Rd=new tt.Pq0;function Bd(e,t,n,a){const{hero:i,contours:o,detail:r}=e,s=e.flightWing.scale.x>.5;if(s!==e.fanOpen){e.fanOpen=s;for(const{geometry:t}of e.meshes){const e=s?t.userData.flightRange:t.userData.restRange;t.setDrawRange(e.start,e.count)}}const l=a?e.lowPlumage:e.fullPlumage;if(e.surfaces.realistic!==l&&(e.surfaces.realistic=l,"realistic"===e.surface))for(let d=0;d<e.meshes.length;d+=1)e.meshes[d].material=l;let c=!1;if(i.visible&&"realistic"===e.surface&&e.uScan.value>.5){Ed.copy(yd).applyQuaternion(t.quaternion);const o=Rd.subVectors(t.position,i.position).dot(Ed),s=i.scale.x*t.projectionMatrix.elements[5]*n.domElement.height/(2*Math.max(t.near,o));r.value=kd(96,420,s),c=!a&&r.value>0&&e.uGlitch.value<.9}for(let d=0;d<o.length;d+=1)o[d].visible=c}function Hd(e,t=0){e.hero.scale.setScalar(e.length3d),e.hero.quaternion.identity(),e.hero.position.set(0,t,0)}function Wd(e,t,n,a,i=null){const{animator:o}=e;e.showcase||(e.showcase=!0,e.move=null,e.hop=null,e.scan.setGlitch(0,e.clock),e.surfaces.wireframe.opacity=1);const r=i?jd(i.time/1.85):1,s=_d[t.surface],l=jd((r-.43)/.54),c=e.showcaseReveal;let d=s;if(i&&0===l)d=0;else if(i&&i.dir<0){d=c*(l/(i.lastSweep??1))}else if(!a){const e=n/(i?1.85*.54:1.1);d=tt.cj9.clamp(s*l,c-e,c+e)}i&&(i.lastSweep=l),Dd(e,d);const u=i&&(i.dir<0||r<.62)?"none":t.animation;if(u!==e.move&&(e.move=u,e.goal=u,o.setBank("bank_left"===u?-1:"bank_right"===u?1:0)),i&&r<.62&&"idle"!==o.state){const e=1.85*(r-.49);e<=0?(o._fade&&o.freeze(0),o._go("idle",{fade:0})):o._fade||o._go("idle",{fade:.65*e})}const h=function(e,t){const n=function(e){return"none"===e?"idle":"bank_left"===e||"bank_right"===e?"glide":e}(t);if(e===n||"hop"===e||"takeoff"===e||"land"===e)return null;const a=Uc.includes(e);return a!==(Uc.includes(n)||"land"===n)?a?"land":"takeoff":"glide"===e&&"bound"===n||"bound"===e&&"glide"===n?"flap":n}(o.state,e.goal);h&&o.request(h);const p=wd.includes(o.state);e.state.airborne=p,e.state.turn=0;const m="none"===e.goal&&"idle"===o.state;m&&i&&r>.49?o._fade?o.update(n):o.freeze(o._action.time*jd(1-n/(1.85*(r-.49)))):m?o.freeze(0):o.update(n),e.showcaseLift=tt.cj9.damp(e.showcaseLift,p?.13:0,4,n),i&&(e.showcaseLift=Math.min(e.showcaseLift,.13*kd(.49,.85,r))),e.hero.visible=!0,Hd(e,e.showcaseLift),e.hero.updateMatrixWorld(!0);const{floorPose:f}=e,g=!m||e.showcaseLift>1e-4;f.revealing=d!==s,(g||f.moving)&&(f.feet[0].setFromMatrixPosition(e.feet[0].matrixWorld),f.feet[1].setFromMatrixPosition(e.feet[1].matrixWorld)),f.moving=g}function qd(e,t){t.feet??=new tt.I9Y,e.feetCenter(t.feet)}function Od({stageRef:e,reducedMotion:t,onReady:n,onAnimationsChange:i,onAnimationStateChange:o}){const r=(0,Ke.p)(fd),s=(0,Je.H)(tt.Tap,"/static/canary-down.webp"),{nodes:l}=(0,Ke.p)(ed),{gl:c,camera:d}=(0,Je.D)(),u=(0,a.useRef)(null),h=(0,a.useRef)(null),p=(0,a.useRef)(t);return p.current=t,(0,a.useEffect)(()=>{const t=u.current;if(!t)return;const a=e.current;1e3===s.wrapS&&1e3===s.wrapT||(s.wrapS=s.wrapT=1e3,s.needsUpdate=!0),c.initTexture(s);const m=Sd(r,c,l.canary.geometry,s);a.sampleRigNode=m.sampleRigNode,a.floorPose=m.floorPose,h.current=m,t.add(m.hero),m.hero.visible=!1,a.triggerCanaryGlitch=()=>{m.glitchRemaining=.6},a.canaryHit=(e,t,n)=>{if("david"!==a.phase||!m.hero.visible)return!1;const i=c.domElement.getBoundingClientRect();m.hero.getWorldPosition(Nd),Nd.y+=.04397872340425529,Fd.set(1,0,0).applyQuaternion(d.quaternion).multiplyScalar(.0732978723404255).add(Nd),Nd.project(d),Fd.project(d);const o=i.left+(Nd.x+1)/2*i.width,r=i.top+(1-Nd.y)/2*i.height,s=Math.hypot((Fd.x-Nd.x)*i.width,(Fd.y-Nd.y)*i.height)/2,l=Math.max(1.1*s,"mouse"===n?12:26);return Math.hypot(e-o,t-r)<=l},a.pokeCanary=()=>{if(!p.current&&"david"===a.phase&&!m.hop&&"idle"===m.animator.state&&m.animator.request("hop")){const e=(.5+.9*Math.random())*(Math.random()<.5?-1:1);m.hop={fromYaw:m.perchYaw,toYaw:m.perchYaw+e}}};const f=m.animator.on("state",e=>{m.goal=Qc(m.goal,e),o?.(e)});return n?.(!0,m),i?.(m.animations),o?.(m.animator.state),()=>{f(),a.rigShowcase=!1,a.blinkActive=!1,a.blinkAt=1/0,a.sampleRigNode=null,a.floorPose=null,i?.([]),o?.(null),a.triggerCanaryGlitch=null,a.canaryHit=null,a.pokeCanary=null,n?.(!1),t.remove(m.hero),m.dispose(),h.current=null}},[r,s,l,c,d,e,n,i,o]),(0,Je.F)(({clock:t},n)=>{const a=h.current;if(!a)return;const i=Math.min(n,.05),o=e.current;a.uMaxDpr.value="max"===o.look.quality?c.getPixelRatio():0,a.scan.setWireStyle(o.look.wireStyle,"water"===o.look.floor?o.waterMirror:null);const r=o.transition;a.clock+=i;const s=o.phase,l="david"===s||!!r||"3d"===s&&("realistic"===o.look.surface||a.showcaseReveal>0),u=l&&!p.current&&!o.paused,m=a.uBlink.value>0;if(a.uBlink.value=u?a.blink.update(t.elapsedTime,a.animator.state):0,o.blinkActive=l&&(m||u&&a.blink.active),o.blinkAt=u?a.blink.nextAt:1/0,o.rigShowcase="3d"===s&&!r,o.rigShowcase){const e=!a.showcase;return Wd(a,o.look,i,p.current),e&&qd(a,o),Bd(a,d,c,o.degraded)}if("2d->3d"===r?.key){const e=!a.showcase;return Wd(a,o.look,i,p.current,r),a.hero.visible=o.wireOpacity>.005,a.surfaces.wireframe.opacity=o.wireOpacity,o.rigShowcase=1===o.node3dBlend,e&&qd(a,o),Bd(a,d,c,o.degraded)}a.showcase&&function(e){e.showcase=!1,e.showcaseLift=0,e.animator.setBank(0),e.surfaces.wireframe.opacity=1}(a);const f="3d->david"===s||"david"===s;if(a.hero.visible=f,!f)return Bd(a,d,c,o.degraded);const g=a.floorPose.touchdown;if("3d->david"===s){const{time:e,dir:t,returnFlight:n}=r,{animator:s,floorPose:l}=a,c=n?ac-oc:tc,u=n?ac-ic:nc;if(r.id!==a.transitionId){if(a.transitionId=r.id,r.launchLift=a.hero.position.y,r.initialCoverage=a.showcaseReveal,r.previousTime=n?ac:0,r.turn=0,n){a.hop&&(Pd.copy(yd).applyQuaternion(a.hero.quaternion),a.perchYaw=Math.atan2(Pd.x,Pd.z)),o.feet??=new tt.I9Y,o.feet.set(a.waterTarget.x,a.waterTarget.z);const e=Td(0),t=a.perchYaw-e;r.launchYaw=e+Math.atan2(Math.sin(t),Math.cos(t))}else a.perchYaw=.95;a.hop=null,a.state.airborne=!1,a.state.turn=0,s._fade&&s.freeze(s._action.time),"idle"!==s.state&&s._go("idle",{fade:.26}),a.setPerch(a.perchYaw)}const h=kd(.12,n?1.48:.56,e),p=n?_d[o.look.surface]:r.initialCoverage;Dd(a,Ad(p,1,h));const m=t>0?c-e:e-u,f=t>0?u-e:e-c,x=s.state,v=n?ac-e:e,{liftoff:b}=s._clips.takeoff.userData,{touchdown:y}=s._clips.land.userData,w=n?v>1.86&&v<3.12:e>2.06&&e<3.04;s._fade||("idle"===x&&m<=b&&m>=-i?(s.request("takeoff"),r.clipDir=t):wd.includes(x)&&f<=y?(s.request("land"),r.clipDir=t):"flap"===x&&w&&!s._pending?s.request("glide"):w||"glide"!==x&&!s._pending||s.request("flap"));let j=i;const k="takeoff"===s.state;if(k||"land"===s.state){const e=s._action,n=r.clipDir!==t,a=k?b+(n?f:-m):y+(n?m:-f);n||a<=0?(e.timeScale=0,e.time=Math.max(0,a),n&&!s._fade&&(k&&a<=0?s._go("idle",{fade:.12}):!k&&a<=.25&&s.request("flap"))):(j=Math.min(i,a),e.timeScale=1,e.time=a-j)}if(a.state.airborne=wd.includes(s.state)||k&&e>c&&e<u,r.beatRate??=1.7+.16*Math.random(),"flap"===s.state||"takeoff"===s.state){const e=1-kd(.5,1.12,-m),t=1-kd(y,y+.62,f),n=Ad(1.3,r.beatRate,e+.8*t);s.setFlapRate(tt.cj9.damp(s.flapRate,n,10,i))}else"idle"===s.state&&1!==s.flapRate&&s.setFlapRate(1);const A=n?t>0:t<0,M=kd(0,.62,Math.min(e-c,u-e));if(r.turn=Math.min(M,tt.cj9.damp(r.turn,A?1:0,6,i)),n?function(e,t){const n=ac-t.time,a=jd((n-ic)/(oc-ic)),i=kd(.11,.91,a),o=kd(0,.23,a),r=kd(.36,1,a),s=kd(.2,.5,a),l=kd(.36,.69,a)*(1-kd(.69,.92,a)),c=Math.sin(Math.PI*kd(.76,1,a)),d=Math.sin(Math.PI*kd(0,.32,n-oc)),u=.48*kd(.43,.68,a)*(1-kd(.68,.85,a));Ld(e,Ad(t.launchYaw,Td(a),kd(0,.18,a)),-.39*o*(1-s)+.27*l-.11*c+.035*d,u,t.turn),e.hero.scale.setScalar(Ad(gd,e.length3d,i)),Cd.y=t.cameraTarget.y+.29*o*(1-r),Pd.subVectors(e.perch.pos,Vl),e.hero.position.copy(Cd).addScaledVector(Pd,1-o)}(a,r):function(e,t,n){const a=t.time;if(a<=tc)return void Hd(e,t.launchLift*(1-kd(0,tc,a)));const i=jd((a-tc)/(nc-tc)),o=kd(0,.34,i),r=kd(.56,.88,i),s=-.38*kd(.08,.29,i)*(1-kd(.29,.48,i))+.16*kd(.48,.56,i)*(1-kd(.56,.72,i));e.hero.scale.setScalar(Ad(e.length3d,gd,kd(0,.7,i)));const l=kd(.61,.82,i),c=kd(0,.28,i)*(1-l),d=-.34*Math.min(1,n.aspect)*c;Cd.set(d,.38*c,.48*c).applyQuaternion(n.quaternion).add(t.cameraTarget).addScaledVector(t.from.target,o-1);const u=.12460638297872334*(1-kd(.78,1,i));e.hero.position.lerpVectors(Cd,e.perch.pos,l),e.hero.position.y+=u*l;const h=xd*o+.62*s,p=-.29*kd(0,.18,i)+.36*kd(.23,.6,i)-.29*kd(.63,.79,i)+.22*kd(.79,.96,i);Ld(e,Ad(h,e.perchYaw,r),p,s,t.turn)}(a,r,d),t<0&&e<.32&&"idle"===s.state&&!s._fade){const t=kd(0,.32,r.previousTime),n=t>0?kd(0,.32,e)/t:0,a=s._action,i=a.getClip().duration,o=a.time>i/2?a.time-i:a.time;s.freeze(o*n)}else s.update(j);const S=n?kd(u-.29,u,e):kd(u-.6,u-.16,e),P=e-c,C=n?1-kd(.95,1.65,P):0;if(S>0||C>0)if(zd.copy(a.hero.position),S>0)a.placeFeetAt(Vl),n||(a.hero.position.y+=zd.y-a.perch.pos.y),a.hero.position.lerpVectors(zd,a.hero.position,S);else if(P<=0)a.placeFeetAt(a.waterTarget);else{const e=P*(.8+.2*P);a.hero.position.addScaledVector(a.landingRoot,1-kd(.28,.86,P)),a.hero.position.y=Ad(zd.y,a.landingRoot.y+e,C),k&&P<.2&&(zd.copy(a.hero.position),a.placeFeetAt(a.waterTarget),a.hero.position.y+=e,a.hero.position.lerp(zd,kd(0,.2,P)))}l.moving=!0,l.revealing=h>0&&h<1&&1!==p,o.gridOpacity>0&&(a.hero.updateMatrixWorld(!0),l.feet[0].setFromMatrixPosition(a.feet[0].matrixWorld),l.feet[1].setFromMatrixPosition(a.feet[1].matrixWorld)),t<0&&r.previousTime>c&&e<=c&&o.gridOpacity>0?l.touchdown=g+1:l.touchdown=g,r.previousTime=e}else if("david"===s){Dd(a,1),p.current&&(a.hop=null,"idle"!==a.animator.state&&a.animator._go("idle",{fade:0}),a.animator.freeze(0)),a.state.airborne=!1,a.state.turn=0,a.animator.setBank(0),p.current||a.animator.update(i),a.hero.scale.setScalar(gd);let e=a.perchYaw,t=0;if(a.hop){const n=a.animator._actions.hop;if("hop"===a.animator.state&&n){const{liftoff:i,touchdown:o}=n.getClip().userData,r=jd((n.time-i)/(o-i));e=Ad(a.hop.fromYaw,a.hop.toYaw,r*r*(3-2*r)),t=.06596808510638294*Math.sin(Math.PI*r)}else a.perchYaw=a.hop.toYaw,e=a.perchYaw,a.hop=null}if(a.hero.quaternion.setFromAxisAngle(vd,e),a.placeFeetAt(Id.copy(Vl).addScaledVector(vd,t)),a.glitchRemaining>0){const e=Math.floor(24*a.clock);if(e%3){const t=t=>43758.5453*Math.sin(e*t)%1;a.hero.position.x+=t(12.9898)*gd*.5,a.hero.position.z+=t(78.233)*gd*.5}}}"3d->david"!==s&&(a.floorPose.touchdown=g),a.glitchRemaining>0?(a.scan.setGlitch(function(e){const t=e/.6;return t<0||t>=1?0:t<.22?.98:t<.34?.15:t<.56?.92:t<.68?.08:t<.84?.65:0}(.6-a.glitchRemaining),a.clock),a.glitchRemaining=Math.max(0,a.glitchRemaining-i),0===a.glitchRemaining&&a.scan.setGlitch(0,a.clock)):a.scan.setGlitch(0,a.clock),Bd(a,d,c,o.degraded)},-.5),(0,q.jsx)("group",{ref:u})}const Vd=["pointerdown","pointermove","pointerup","pointerleave","wheel","keydown"];function Gd({stageRef:e,wrapperRef:t,reducedMotion:n,selectedNodeId:i,glitching:o,adjustDpr:r,settled:s,onSlow:l}){const c=(0,Je.D)(e=>e.invalidate),d=(0,Je.D)(e=>e.set),u=(0,Je.D)(e=>e.clock),h=(0,a.useRef)({timer:0,until:0,last:0,elapsed:0,frames:0,fast:0,slow:0,lag:0});return(0,a.useLayoutEffect)(()=>{const n=h.current,a=e.current,i=t.current;let o=!0;const r=()=>{a.paused||(n.until=performance.now()+350,c())},s=()=>{const e=document.hidden||!o;e!==a.paused&&(a.paused=e,d({frameloop:e?"never":"demand"}),e?(clearTimeout(n.timer),n.timer=n.timerAt=0,n.last=0):(u.oldTime=performance.now(),r()))},l=new IntersectionObserver(([e])=>{o=e.isIntersecting,s()});l.observe(i),document.addEventListener("visibilitychange",s);for(const e of Vd)i.addEventListener(e,r,{capture:!0,passive:!0});return n.tick=()=>{n.timer=n.timerAt=0,c()},s(),()=>{clearTimeout(n.timer),n.timer=n.timerAt=0,l.disconnect(),document.removeEventListener("visibilitychange",s);for(const e of Vd)i.removeEventListener(e,r,!0)}},[e,t,c,d,u]),(0,a.useLayoutEffect)(()=>{h.current.until=performance.now()+350,c()}),(0,Je.F)(()=>{const t=e.current;if(t.paused)return;const a=h.current,d=performance.now(),{look:p,floorPose:m}=t,f="3d"===t.phase,g="water"===p.floor?u.elapsedTime<t.rippleUntil:"off"!==p.floor;if(f&&!n&&!0===t.blinkActive||t.transition||"david"===t.phase||null!=i||o||d<a.until||f&&("none"!==p.animation||m?.moving||m?.revealing||!n&&(g||"storm"===p.lighting||"aurora"===p.lighting)))a.timer&&(clearTimeout(a.timer),a.timer=a.timerAt=0),"2d"!==t.phase||t.transition?function(e,t,n,a){let i=!1;if(e.last){if(e.elapsed+=Math.min(t-e.last,100),e.frames++,e.elapsed>=650){const t=1e3*e.frames/e.elapsed;e.fast=t>=55?e.fast+1:0,e.slow=t<36?e.slow+1:0,e.lag=a&&t<36?e.lag+1:0,e.lag>=4&&(i=!0,e.lag=0),e.slow>=2?(n(-.25),e.slow=0):e.fast>=9&&(n(.25),e.fast=0),e.elapsed=0,e.frames=0}}else e.frames=e.elapsed=e.slow=e.fast=e.lag=0;return e.last=t,i}(a,d,r,s&&!t.transition)&&l?.(p.quality):a.last=0,c();else{a.last=0;let e=1/0;if(f&&!n&&(p.particles&&(e=t.degraded?48:32),Number.isFinite(t.blinkAt)&&(e=Math.min(e,Math.max(0,1e3*(t.blinkAt-u.elapsedTime))))),e!==1/0){const t=d+e;(!a.timer||t<a.timerAt-1)&&(clearTimeout(a.timer),a.timerAt=t,a.timer=window.setTimeout(a.tick,e))}}}),null}var Ud=n(4359);const Yd=l.Ay.div`
  position: relative;
  width: 100%;
  height: 100%;
  canvas {
    opacity: 0;
    transition: opacity .45s ease;
  }
  &[data-ready='true'] canvas { opacity: 1; }
  @media (prefers-reduced-motion: reduce) {
    canvas { transition: none; }
  }
`,Xd=l.i7`
  from { opacity: .2; transform: scaleX(.65); }
  to { opacity: .8; transform: scaleX(1); }
`,Kd=l.Ay.div`
  position: absolute;
  z-index: 1;
  left: 50%;
  width: min(320px, 60vw);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: opacity .4s ease, visibility .4s;
  &[aria-hidden='true'] { opacity: 0; visibility: hidden; }

  .loading-label {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 16px;
    color: #9099a8;
    font: 500 .5625rem/1.5 'Unbounded', sans-serif;
    letter-spacing: .22em;
    text-transform: uppercase;
  }
  .loading-percentage { font-variant-numeric: tabular-nums; letter-spacing: .08em; }
  .loading-track {
    position: relative;
    height: 2px;
    background: rgb(255 255 255 / .15);
  }
  .loading-fill {
    position: absolute;
    inset: 0;
    transform-origin: left;
    background: linear-gradient(90deg, #e6007a, #01ffff);
    transition: transform .45s cubic-bezier(.2, .65, .3, 1);
  }
  .loading-fill::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 2px;
    height: 100%;
    background: #01ffff;
    box-shadow: 0 0 8px 2px #01ffff;
  }
  &:where(:not([aria-valuenow]), [aria-valuenow='0']) .loading-track::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, #e6007a, #01ffff, transparent);
    animation: ${Xd} 1.2s ease-in-out infinite alternate;
  }
  @media (prefers-reduced-motion: reduce) {
    &, .loading-fill { transition: none; }
    .loading-track::before { animation: none; }
  }
`;function Qd({ready:e,switching:t,bleedTop:n}){const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(!1);(0,a.useEffect)(()=>{if(!t)return void s(!1);const e=window.setTimeout(()=>s(!0),180);return()=>window.clearTimeout(e)},[t]),(0,a.useEffect)(()=>{if(!e)return Ud.p.subscribe(({progress:e})=>{o(t=>Math.max(t,Math.round(.9*e)))})},[e]);const l=t?void 0:e?100:i;return(0,q.jsxs)(Kd,{role:"progressbar","aria-label":"Loading canary","aria-hidden":e&&!(t&&r),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l,style:{top:`calc(50% + ${n/2}px)`},children:[(0,q.jsxs)("div",{className:"loading-label","aria-hidden":"true",children:[(0,q.jsx)("span",{children:"Loading"}),!t&&(0,q.jsxs)("span",{className:"loading-percentage",children:[l,"%"]})]}),(0,q.jsx)("div",{className:"loading-track",children:!t&&(0,q.jsx)("div",{className:"loading-fill",style:{transform:`scaleX(${l/100})`}})})]})}const Zd={"2d->3d":{from:"2d",to:"3d",duration:1.85},"3d->david":{from:"3d",to:"david",duration:ac}},Jd={"2d":0,"3d":1,david:2},eu=new tt.Pq0(0,.4,.004);function tu(e){return Math.max(0,Math.min(1,e))}function nu(e,t,n){const a=tu((n-e)/(t-e));return a*a*(3-2*a)}function au(e,t){const{from:n,to:a}=Zd[e];return t>0?e:`${a}->${n}`}function iu({pos:e,target:t,fov:n}){return{pos:e.clone(),target:t.clone(),fov:n}}function ou({config:e,stageRef:t,reducedMotion:n}){const i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useRef)(null);return(0,Je.F)(a=>{const{lights3d:d,look:u}=t.current,h="storm"===u.lighting?d*u.lightIntensity:0;if(!h&&!s.current.visible)return;const p=n?.75:.55*a.clock.elapsedTime,m=12+2*Math.sin(1.7*p),f=Math.sin(p)/4,g=Math.cos(p)/4;i.current.position.set(f*m,g*m,g*m),o.current.position.set(10*g,10*f,10*f),r.current.position.set(10*f,10*g,10*f),$l(s.current,3*e.pointLight.intensity[0]*h),$l(l.current,3*e.pointLight.intensity[1]*h),$l(c.current,3*e.pointLight.intensity[2]*h)}),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("group",{ref:i,children:(0,q.jsx)("pointLight",{ref:s,color:ml[e.pointLight.color[0]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})}),(0,q.jsx)("group",{ref:o,children:(0,q.jsx)("pointLight",{ref:l,color:ml[e.pointLight.color[1]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})}),(0,q.jsx)("group",{ref:r,children:(0,q.jsx)("pointLight",{ref:c,color:ml[e.pointLight.color[2]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})})]})}function ru({stageRef:e}){const t=(0,a.useRef)(null),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null);return(0,Je.F)(()=>{const{lightsDavid:a,lights3d:s,look:l}=e.current,c=Pl[l.davidLighting],d=s*l.lightIntensity*("studio"===l.lighting?1:"storm"===l.lighting?.72:0),u="neon"===l.lighting;$l(t.current,1.25*(a*c[0]+d)+(u?1.35*s*l.lightIntensity:0)),$l(n.current,2.35*(a*c[1]+d)),d>0||a>0?(e.current.keyLight=n.current,e.current.rimLight=i.current):s||(e.current.keyLight=null,e.current.rimLight=null),$l(i.current,.42*(a*c[2]+d)),$l(o.current,.36*(a*c[3]+d)),$l(r.current,.65*(a*c[4]+d))}),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("hemisphereLight",{ref:t,args:["#ffffff","#4a4347",0]}),(0,q.jsx)("directionalLight",{ref:n,position:[2.5,4.5,5.2],intensity:0,color:"#fff7eb",...zl}),(0,q.jsx)("directionalLight",{ref:i,position:[-4,2,-3],intensity:0,color:"#e6007a"}),(0,q.jsx)("directionalLight",{ref:o,position:[4,1.5,-4],intensity:0,color:"#01ffff"}),(0,q.jsx)("directionalLight",{ref:r,position:[-2,-2,4],intensity:0,color:"#ffe8b8"})]})}const su=[9,4.2,8],lu=`\n  attribute vec4 seed;\n  uniform float uTime;\n  uniform float uFloor;\n  uniform float uPixels;\n  uniform float uBaseCount;\n  uniform float uExtraOpacity;\n  uniform vec2 uCenter;\n  uniform vec2 uOrigin;\n  uniform float uDensity;\n  uniform vec3 uMagenta;\n  uniform vec3 uCyan;\n  varying vec3 vColor;\n  varying float vAlpha;\n  varying float vSpin;\n  varying float vTilt;\n  varying float vBlur;\n  varying float vShape;\n  varying float vHaze;\n  void main() {\n    vec3 box = vec3(${su.join(", ")});\n    float fall = 0.07 + 0.1 * seed.x;\n    float t = uTime + seed.w * 40.0;\n    vec3 p = position;\n    p.y = uFloor + mod(p.y - uTime * fall, box.y);\n    p.x += uTime * 0.035 + sin(t * (0.35 + 0.3 * seed.y)) * 0.22;\n    p.z += cos(t * (0.28 + 0.25 * seed.z)) * 0.16;\n    // The field repeats across the world; the box only picks the copy around the orbit target,\n    // so flakes hold their place while the camera flies to David.\n    p.xz = uOrigin + mod(p.xz - uOrigin + box.xz * 0.5, box.xz) - box.xz * 0.5;\n    vec2 edge = 1.0 - smoothstep(box.xz * 0.5 - 0.7, box.xz * 0.5, abs(p.xz - uOrigin));\n    float height = p.y - uFloor;\n    float reflectance = 1.0;\n    #ifdef MIRROR\n      p.y = uFloor - height;\n      p.xz += sin(uTime * 1.7 + p.zx * 9.0) * min(height * 0.016, 0.012);\n      // Where the eye ray to the mirrored flake crosses the surface, as in the water shader.\n      vec3 surface = mix(cameraPosition, p, (cameraPosition.y - uFloor) / (cameraPosition.y - p.y));\n      float radius = length(surface.xz - uCenter);\n      float facing = clamp(normalize(cameraPosition - p).y, 0.0, 1.0);\n      float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);\n      reflectance = min(fresnel * 2.65, 0.82) * exp(-radius * 0.62) * (1.0 - smoothstep(1.4, 7.5, radius));\n    #endif\n    vec4 mv = modelViewMatrix * vec4(p, 1.0);\n    gl_Position = projectionMatrix * mv;\n    float depth = -mv.z;\n    // Flakes of 0.014 to 0.054 units (the bird stands about 0.6 tall), capped so the ones\n    // grazing the lens stay cheap to fill.\n    gl_PointSize = min(uPixels * (0.014 + 0.04 * seed.y * seed.y) / depth, uPixels * 0.05);\n    vSpin = seed.z * 6.2832 + t * (seed.x - 0.5) * 1.6;\n    vTilt = abs(cos(t * (0.6 + seed.y) + seed.z * 3.0)) * 0.7 + 0.3;\n    vBlur = 0.35 - smoothstep(0.8, 3.0, depth) * 0.27;\n    vShape = seed.w * 6.2832;\n    vHaze = mix(1.0, 0.5, smoothstep(2.0, 9.0, depth));\n    vColor = fract(seed.z * 7.13) < 0.55 ? uMagenta : uCyan;\n    float ground = smoothstep(0.0, 0.12, height);\n    float top = 1.0 - smoothstep(box.y - 0.6, box.y, height);\n    float far = 1.0 - smoothstep(6.0, 11.0, depth);\n    vAlpha = ground * top * far * edge.x * edge.y * (0.55 + 0.45 * seed.x) * reflectance;\n    if (float(gl_VertexID) >= uBaseCount) vAlpha *= uExtraOpacity;\n    // Each flake has its own cutoff, so thinning fades flakes out one by one.\n    vAlpha *= 1.0 - smoothstep(uDensity, uDensity + 0.08, fract(seed.x * 37.1 + seed.w * 11.3));\n  }\n`;function cu({isMobile:e,degraded:t,stageRef:n,reducedMotion:i}){const o=e?400:1100,r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useMemo)(()=>{const e=new Float32Array(3*o),t=new Float32Array(4*o);for(let a=0;a<o;a++){e[3*a]=(Math.random()-.5)*su[0],e[3*a+1]=Math.random()*su[1],e[3*a+2]=(Math.random()-.5)*su[2];for(let e=0;e<4;e++)t[4*a+e]=Math.random()}const n=new tt.LoY;return n.setAttribute("position",new tt.THS(e,3)),n.setAttribute("seed",new tt.THS(t,4)),n},[o]);(0,a.useEffect)(()=>()=>l.dispose(),[l]);const[c,d]=(0,a.useMemo)(()=>{const t={uMagenta:{value:new tt.Q1f(ml.magenta)},uCyan:{value:new tt.Q1f(ml.ciano)},uOpacity:{value:0},uTime:{value:0},uFloor:{value:-.128},uPixels:{value:1},uBaseCount:{value:e?240:550},uExtraOpacity:{value:-1},uCenter:{value:new tt.I9Y},uOrigin:{value:new tt.I9Y},uDensity:{value:1}},n=(e,t)=>new tt.BKk({uniforms:e,defines:t,vertexShader:lu,fragmentShader:"\n  uniform float uOpacity;\n  varying vec3 vColor;\n  varying float vAlpha;\n  varying float vSpin;\n  varying float vTilt;\n  varying float vBlur;\n  varying float vShape;\n  varying float vHaze;\n  void main() {\n    vec2 q = gl_PointCoord - 0.5;\n    float halo = exp(-dot(q, q) * 19.0);\n    #ifdef MIRROR\n      // Water spreads the glint sideways and erases the flake's jagged silhouette.\n      q.y *= 1.55;\n      float flake = exp(-dot(q, q) * 12.0);\n    #else\n      q = mat2(cos(vSpin), -sin(vSpin), sin(vSpin), cos(vSpin)) * q;\n      q.y /= vTilt;\n      float a = atan(q.y, q.x);\n      float edge = 0.32 + 0.04 * sin(a * 3.0 + vShape) + 0.02 * sin(a * 7.0 + vShape * 2.3);\n      float flake = 1.0 - smoothstep(edge - vBlur, edge, length(q));\n    #endif\n    float alpha = mix(flake, 1.0, halo * 0.55);\n    if (alpha < 0.01) discard;\n    vec3 color = vColor * (0.9 + 0.6 * flake * vTilt) * vHaze;\n    gl_FragColor = vec4(color, alpha * uOpacity * vAlpha);\n    #include <colorspace_fragment>\n  }\n",transparent:!0,depthWrite:!1});return[n(t,{}),n({...t,uOpacity:{value:0}},{MIRROR:1})]},[e]);(0,a.useEffect)(()=>()=>{c.dispose(),d.dispose()},[c,d]);const{uniforms:u}=c;return(0,Je.F)(({clock:e,gl:a,camera:c,size:h,controls:p},m)=>{const{look:f,particlesOpacity:g,gridOpacity:x,lightsDavid:v,feet:b}=n.current,y=r.current,w=s.current;if(y.visible=f.particles&&g>.005,w.visible=y.visible&&"water"===f.floor&&x>.005&&c.position.y>-.128,!y.visible)return void(u.uExtraOpacity.value=-1);const j=t?0:1,k=u.uExtraOpacity.value;if(k!==j){const e=4*Math.min(m,.05),n=k<0?j:tu(k+(t?-e:e));u.uExtraOpacity.value=n,l.setDrawRange(0,n?o:u.uBaseCount.value)}u.uTime.value=i?0:e.elapsedTime,u.uOpacity.value=.85*g,d.uniforms.uOpacity.value=u.uOpacity.value*x,b&&u.uCenter.value.set(b.x,b.y),p&&u.uOrigin.value.set(p.target.x,p.target.z),u.uDensity.value=1-.6*v,u.uPixels.value=h.height*a.getPixelRatio()*.5*c.projectionMatrix.elements[5]}),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("points",{ref:r,geometry:l,material:c,visible:!1,frustumCulled:!1}),(0,q.jsx)("points",{ref:s,geometry:l,material:d,visible:!1,frustumCulled:!1})]})}const du=new tt.Pq0,uu=new tt.YHV,hu=new tt.YHV,pu=new tt.YHV,mu=new tt.Pq0,fu=new tt.Pq0,gu={pos:new tt.Pq0,target:new tt.Pq0,fov:35},xu=Math.atan2(Ml.x,Ml.z);function vu({mode:e,phase:t,reducedMotion:n,stageRef:i,bleedTop:o,davidFocus:r,davidAutoRotate:s,onDavidInteract:l,onPhaseChange:c,readyFlags:d}){const{camera:u,size:h}=(0,Je.D)(),p=(0,a.useRef)(null),m=(0,a.useRef)(null),f=(0,a.useRef)(e),g=(0,a.useRef)(0),x=Math.max(h.height-o,1),v=(0,a.useMemo)(()=>function(e){const t=Math.max(e||1,.35),n=Math.max(7.2,10.6/t),a=Math.max(2.1,2.6/t),i=a-2.1,o=1.65*a,r=new tt.Pq0(.02*i-.06,tt.cj9.clamp(.35-.2*i,.1-.128,.16),.16-.03*i),s=Gl.clone(),l=Math.max(5.2,2.4/t),c=new tt.Pq0(.85,.28,4.1).normalize();return{"2d":{pos:new tt.Pq0(-n,eu.y,eu.z),target:eu.clone(),fov:14},"3d":{pos:new tt.Pq0(r.x+.776*o,r.y+.299*o,r.z+.555*o),target:r,fov:35},david:{pos:s.clone().addScaledVector(c,l),target:s,fov:30}}}(h.width/x),[h.width,x]);(0,a.useLayoutEffect)(()=>{o>0?u.setViewOffset(h.width,x,0,-o,h.width,h.height):(u.aspect=h.width/x,u.clearViewOffset())},[u,h.width,h.height,x,o]),(0,a.useEffect)(()=>{m.current=r?Math.atan2(r.normal[0],r.normal[2]):null},[r]);const b=e=>{u.near!==e&&(u.near=e,u.updateProjectionMatrix())},y=(e,t,n)=>{u.position.copy(e),u.fov!==n&&(u.fov=n,u.updateProjectionMatrix()),u.lookAt(t),p.current&&p.current.target.copy(t)},w=e=>{const t=i.current,[n,a]=function(e,t){return"2d"===e?["2d->3d",1]:"3d"===e?"2d"===t?["2d->3d",-1]:["3d->david",1]:["3d->david",-1]}(e,f.current),o=Zd[n],r={pos:u.position.clone(),target:(p.current?p.current.target:v["2d"].target).clone(),fov:u.fov};t.transitionCount+=1,t.transition={id:t.transitionCount,key:n,dir:a,returnFlight:"3d->david"===n&&"david"===e,cameraTarget:r.target,time:a>0?0:o.duration,from:a>0?r:iu(v[o.from]),to:a>0?iu(v[o.to]):r},t.phase=n,c?.(au(n,a))},j=e=>{const t=i.current;t.transition=null,t.phase=e,b(.1),e===f.current?c?.(e):w(e)},k=e=>{const t=i.current;t.transition=null,t.phase=e,b(.1);const n=v[e];y(n.pos,n.target,n.fov),c?.(e)};(0,a.useLayoutEffect)(()=>{k(e),g.current=h.width/x},[u]),(0,a.useEffect)(()=>{const t=i.current;if(f.current===e&&(!n||!t.transition))return;if(f.current=e,n)return void k(e);const a=t.transition;if(!a)return void w(t.phase);const o=Zd[a.key],r=a.dir>0?o.to:o.from,s=a.dir>0?o.from:o.to;Math.abs(Jd[e]-Jd[s])<Math.abs(Jd[e]-Jd[r])&&(a.dir=-a.dir,c?.(au(a.key,a.dir)))},[e,n]),(0,a.useLayoutEffect)(()=>{const e=h.width/x;if(Math.abs(e-g.current)<.005)return;g.current=e;const{phase:t}=i.current;if("2d"===t||"3d"===t){const e=v[t];y(e.pos,e.target,e.fov)}},[h.width,x,v]);const A={"2d->3d":(e,t)=>{const{from:n,to:a}=t,i=tu(t.time/Zd["2d->3d"].duration),o=nu(0,1,i);hu.setFromVector3(du.copy(n.pos).sub(n.target)),pu.setFromVector3(du.copy(a.pos).sub(a.target));let r=pu.theta-hu.theta;r<-Math.PI&&(r+=2*Math.PI),r>Math.PI&&(r-=2*Math.PI);let s=n.fov+(a.fov-n.fov)*o;const l=2*hu.radius*Math.tan(n.fov*Math.PI/360),c=2*pu.radius*Math.tan(a.fov*Math.PI/360),d=Math.exp(Math.log(Math.max(l,.01))+(Math.log(Math.max(c,.01))-Math.log(Math.max(l,.01)))*o);if(uu.set(d/(2*Math.tan(s*Math.PI/360)),hu.phi+(pu.phi-hu.phi)*o,hu.theta+r*o),uu.radius>12){const e=Math.cos(uu.theta-xu);uu.radius-=(uu.radius-12)*nu(.72,.97,e),s=360/Math.PI*Math.atan(d/(2*uu.radius))}mu.lerpVectors(n.target,a.target,o),fu.setFromSpherical(uu).add(mu),y(fu,mu,s),e.polyReveal=nu(.05,.49,i),e.polyOpacity=1-nu(.42,.49,i),e.wireOpacity=nu(.01,.14,i),e.node3dBlend=nu(.08,.49,i),e.nodesOpacity=1,e.gridOpacity=nu(.08,.92,i),e.particlesOpacity=nu(.24,.95,i),e.lights3d=nu(.02,.74,i),e.lightsDavid=0},"3d->david":(e,t)=>{const n=t.time;!function(e,t,n,a,i,o,r){const s=i?n:t,l=i?t:n;if(sc.setFromVector3(rc.subVectors(s.pos,s.target)),lc.setFromVector3(rc.subVectors(l.pos,l.target)),i){const i=ac-e,r=dc(0,ic,i),s=cc((i-ic)/(oc-ic)),l=dc(.06,.92,s),c=Math.sin(Math.PI*l);sc.theta+=hc(lc.theta-sc.theta)*l-.38*c,sc.phi=uc(uc(sc.phi,1.32,r),lc.phi,l)-.15*c,sc.radius=uc(uc(sc.radius,2.25,r),lc.radius,l);const d=1+.95*dc(.46,2.48,i),u=dc(oc,ac,i);sc.radius/=uc(1/d,1,u),a.target.copy(n.target).lerp(o,r),s>0&&pc(s,o,a.target),a.target.y=uc(a.target.y,t.target.y,l)+.42*c,a.target.x+=t.target.x*l,a.target.z+=t.target.z*l,a.fov=uc(n.fov,t.fov,l)}else{const i=cc((e-tc)/(nc-tc)),s=dc(0,tc,e),l=dc(0,.42,i),c=dc(.42,1,i),d=dc(tc+.66*(nc-tc),ac,e),u=1.46;sc.theta+=hc(u-sc.theta)*l+(lc.theta-u)*c,sc.phi=uc(uc(sc.phi,1.33,l),lc.phi,c);const h=5.8/Math.min(1,Math.max(.35,r)),p=Math.min(10,h),m=uc(sc.radius,Math.max(sc.radius,p),s);if(sc.radius=uc(uc(m,p,l),lc.radius,c),a.fov=uc(t.fov,n.fov,c),h>p){const e=360*Math.atan(Math.tan(t.fov*Math.PI/360)*h/p)/Math.PI;a.fov+=(e-t.fov)*s*(1-c)}a.target.lerpVectors(t.target,o,dc(.1,.81,i)),a.target.y=uc(t.target.y,o.y,dc(0,.56,i)),a.target.lerp(n.target,d)}a.pos.setFromSpherical(sc).add(a.target)}(n,t.from,t.to,gu,t.returnFlight,Vl,u.aspect),b(.01),y(gu.pos,gu.target,gu.fov),t.cameraTarget=gu.target;const a=t.returnFlight,i=a?1-nu(.55,2.35,n):1-nu(0,.55,n);e.polyOpacity=0,e.polyReveal=1,e.wireOpacity=i,e.node3dBlend=1,e.nodesOpacity=1-nu(0,a?.72:.4,n);const o=tc+.23;a?(e.waterBlend=nu(1.22,2.46,n),e.gridOpacity=1-e.waterBlend,e.lights3d=i):(e.gridOpacity=1-nu(tc,o,n),e.waterBlend=nu(o,2.15,n),e.lights3d=1-nu(tc,2.15,n)),e.particlesOpacity=1,e.lightsDavid=1-e.lights3d}};(0,Je.F)((e,t)=>{const a=Math.min(t,.05),o=i.current,r=p.current;o.waterOpacity=1,o.waterBlend="david"===o.phase?1:0;const s=o.transition;if(s){const e=Zd[s.key];return!d.current.rig||"3d->david"===s.key&&!d.current.david||(s.time=Math.max(0,Math.min(e.duration,s.time+a*s.dir))),o.canaryInteractive=!1,o.davidInteractive=!1,A[s.key](o,s),void(s.dir>0&&s.time>=e.duration?j(e.to):s.dir<0&&s.time<=0&&j(e.from))}if("2d"===o.phase){const e=v["2d"];y(e.pos,e.target,e.fov),o.polyOpacity=1,o.polyReveal=0,o.wireOpacity=0,o.node3dBlend=0,o.nodesOpacity=1,o.gridOpacity=0,o.particlesOpacity=0,o.lights3d=0,o.lightsDavid=0,o.canaryInteractive=!0,o.davidInteractive=!1}else if("3d"===o.phase)o.polyOpacity=0,o.polyReveal=1,o.wireOpacity=1,o.node3dBlend=1,o.nodesOpacity=1,o.gridOpacity=1,o.particlesOpacity=1,o.lights3d=1,o.lightsDavid=0,o.canaryInteractive=!0,o.davidInteractive=!1;else if("david"===o.phase){if(o.polyOpacity=0,o.polyReveal=1,o.wireOpacity=0,o.node3dBlend=1,o.nodesOpacity=0,o.gridOpacity=0,o.particlesOpacity=1,o.lights3d=0,o.lightsDavid=1,o.canaryInteractive=!1,o.davidInteractive=!0,r&&"water"===o.look.floor){const e=u.position.distanceTo(r.target);r.maxPolarAngle=Math.min(.64*Math.PI,Math.acos((.05-r.target.y)/e)),u.position.y<.04&&(uu.setFromVector3(du.copy(u.position).sub(r.target)),uu.phi=r.maxPolarAngle,u.position.setFromSpherical(uu).add(r.target),u.lookAt(r.target))}else r&&(r.maxPolarAngle=.64*Math.PI);if(null!==m.current&&r){uu.setFromVector3(du.copy(u.position).sub(r.target));const e=Math.atan2(Math.sin(m.current-uu.theta),Math.cos(m.current-uu.theta));Math.abs(e)<.01?m.current=null:(uu.theta+=e*(n?1:Math.min(1,5*a)),u.position.setFromSpherical(uu).add(r.target),r.update())}}},-.75);const M="3d"===t||"david"===t,S="david"===t;return(0,q.jsx)(Ze.N,{ref:p,makeDefault:!0,target:eu,enabled:M,enablePan:!1,enableDamping:S,minDistance:S?1.1:1,maxDistance:S?7.5:"3d"===t?12:40,minPolarAngle:S?.16*Math.PI:Math.PI/2.8,maxPolarAngle:S?.64*Math.PI:Math.PI/2-.04,autoRotate:S&&s&&!n,autoRotateSpeed:.65,onStart:()=>{m.current=null,S&&l?.()}})}function bu(e){return{...(0,Je.f)(e),compute(e,{gl:t,pointer:n,raycaster:a,camera:i}){const o=t.domElement.getBoundingClientRect();n.set((e.clientX-o.left)/o.width*2-1,1-(e.clientY-o.top)/o.height*2),a.setFromCamera(n,i)}}}function yu({stageRef:e}){return(0,a.useEffect)(()=>{const t={nodes:()=>e.current.davidInteractive&&e.current.getDavidNodes?e.current.getDavidNodes():e.current.getCanaryNodes?e.current.getCanaryNodes():[],phase:()=>e.current.phase,triggerGlitch:()=>e.current.triggerCanaryGlitch?.(),pokeCanary:()=>e.current.pokeCanary?.()};return void 0!==window.Cypress&&(window.__interactiveModel=t),()=>{window.__interactiveModel===t&&delete window.__interactiveModel}},[e]),null}function wu({stageRef:e,readyFlags:t,request:n,reveal:i}){const o=(0,Je.D)(e=>e.invalidate),r=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{r.current=null,o()},[n,o]),(0,Je.F)(({gl:a})=>{const{phase:s,look:l,waterOpacity:c,waterRendered:d}=e.current;if("2d"!==s&&!t.current.rig)return;if("david"===s&&!t.current.david)return;const u=a.info.render.frame;null===r.current&&(r.current=u,e.current.waterRendered=!1),r.current===u||"water"===l.floor&&c>.005&&!d?o():i(n)}),null}function ju({stageRef:e,config:t,degraded:n,glitching:i,multisampling:o,sceneEffects:r,low:s}){const l=(0,a.useCallback)(e=>{e&&(e.multisampling=o)},[o]),c=(0,a.useRef)(null),d=(0,a.useRef)(null),u=(0,a.useRef)(null),h=(0,a.useRef)(null),[p,m]=(0,a.useState)(!n),f=(0,a.useRef)(n?0:1),g=r&&!s,x=(0,a.useMemo)(()=>{const{lights3d:t,lightsDavid:n}=e.current,a=new tt.nc$(1-tu(t+n));return{effect:new Al.Mj("PaperAlpha","\n  uniform float paperWeight;\n  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {\n    outputColor = inputColor;\n    float a = inputColor.a;\n    if (paperWeight > 0.0 && a < 1.0) {\n      vec3 straight = clamp(inputColor.rgb / max(a, 1e-6), 0.0, 1.0);\n      vec3 encoded = sRGBTransferOETF(vec4(straight, a)).rgb * a;\n      // The pass still applies its normal output transfer after all effects.\n      vec3 paper = sRGBTransferEOTF(vec4(encoded, a)).rgb;\n      outputColor.rgb = mix(inputColor.rgb, paper, paperWeight);\n    }\n  }\n",{blendFunction:Al.cf.SRC,uniforms:new Map([["paperWeight",a]])}),weight:a}},[e]);return(0,a.useEffect)(()=>()=>x.effect.dispose(),[x]),(0,Je.F)((a,i)=>{const{lights3d:o,lightsDavid:r}=e.current,s=tu(o+r);if(x.weight.value=1-s,d.current&&(d.current.blendMode.opacity.value=s),c.current){const e=4*Math.min(i,.05);f.current=tu(f.current+(n?-e:e)),c.current.intensity=t.bloom.intensity*o*f.current,n&&p&&!f.current&&m(!1)}else g||(f.current=n?0:1);n||p||m(!0),u.current&&(u.current.blendMode.opacity.value=o),h.current&&(h.current.blendMode.opacity.value=.35*o)}),(0,q.jsxs)(kl.s0,{ref:l,multisampling:0,children:[g&&p&&(0,q.jsx)(kl.mK,{ref:c,mipmapBlur:!1,kernelSize:Al.h_.SMALL,luminanceThreshold:t.bloom.luminanceThreshold,luminanceSmoothing:t.bloom.luminanceSmoothing,intensity:t.bloom.intensity}),i&&(0,q.jsx)(kl.yO,{active:!0,mode:Al.Tg.CONSTANT_WILD,strength:t.glitch.strength}),(0,q.jsx)(kl.bt,{ref:d,mode:Al.se.NEUTRAL,blendFunction:Al.cf.NORMAL}),r&&(0,q.jsx)(kl.fE,{ref:u,offset:.3,darkness:.55}),r&&(0,q.jsx)(kl.fL,{ref:h,premultiply:!0,blendFunction:Al.cf.SOFT_LIGHT,opacity:.35}),(0,q.jsx)("primitive",{object:x.effect})]})}function ku(e,t,n){const a=new tt.Z58,i="studio"===e||"storm"===e,o=t&&Pl[t];if((i||o||"neon"===e)&&a.add(new tt.dth),i||o){const e=i||o[4]?4:3;for(let t=0;t<e;t++){const e=new tt.ZyN;e.castShadow=n&&i&&0===t,a.add(e)}}if("storm"===e)a.add(new tt.HiM,new tt.HiM,new tt.HiM);else if("noir"===e){const e=new tt.ZyN;e.castShadow=n,a.add(e,new tt.ZyN)}else El[e]&&El[e].forEach(({type:e},t)=>{if("ambient"===e)return;const i="spot"===e?new tt.nCl:"point"===e?new tt.HiM:"hemisphere"===e?new tt.dth:new tt.ZyN;i.castShadow=n&&0===t,a.add(i)});return a}function Au({runtime:e,children:t,look:n,degraded:i}){const{gl:o,camera:r}=(0,Je.D)(),s=(0,a.useRef)(null),{lighting:l,davidLighting:c}=n,d="off"!==n.floor;return(0,a.useEffect)(()=>{if(!e&&!s.current)return;const t=new tt.YJl;if(e){for(const n of e.meshes){const a=n.clone(!1);a.material=i?e.lowPlumage:e.fullPlumage,t.add(a)}if(!i)for(const n of e.contours)t.add(n.clone(!1))}else s.current.traverse(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&t.add(e.clone(!1))});const n=new tt.nWS(1,1,{type:1016,depthBuffer:!1}),a=o.getRenderTarget();try{o.setRenderTarget(n),o.compileAsync(t,r,ku(l,c,d)),o.compileAsync(t,r,ku(null,c,!1)),e&&"studio"!==l&&"storm"!==l&&o.compileAsync(t,r,ku(l,null,d))}finally{o.setRenderTarget(a),n.dispose()}},[o,r,e,i,l,c,d]),t?(0,q.jsx)("group",{ref:s,children:t}):null}function Mu({mode:e="2d",reducedMotion:t=!1,bleedTop:n=0,nodes:i=[],selectedNodeId:o=null,onNodeHover:r,onNodeSelect:s,placements:l=[],heat:c=[],davidFocus:d=null,davidAutoRotate:u=!1,davidHoveredId:h=null,davidSelectedId:p=null,onDavidHover:m,onDavidSelect:f,onDavidInteract:g,onPhaseChange:x,look:v,onAnimationsChange:b,onAnimationStateChange:y,onSlow:w,ariaLabel:j}){const k=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),[A]=(0,a.useState)(()=>window.matchMedia("(pointer: coarse)")),M=A.matches&&Math.min(window.innerWidth,window.innerHeight)<=600||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4,S=fl.canary,P=(0,a.useRef)(null),[C,$]=(0,a.useState)(()=>window.innerWidth*window.innerHeight);(0,a.useLayoutEffect)(()=>{const e=new ResizeObserver(([e])=>{const{width:t,height:n}=e.contentRect;t&&n&&$(t*n)});return e.observe(P.current),()=>e.disconnect()},[]);const z="low"===v.quality,I="max"===v.quality,[N,F]=(0,a.useState)(()=>window.devicePixelRatio||1);(0,a.useEffect)(()=>{const e=window.matchMedia(`(resolution: ${N}dppx)`),t=()=>F(window.devicePixelRatio||1);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[N]);const T=Math.min(N,M?1:k?1.25:1.5),[L,_]=(0,a.useState)(()=>k?Math.min(1,T):T),D=M||k?4e6:64e5,E=I?D:z?14e5:M?18e5:28e5,R=Math.sqrt(E/Math.max(1,C)),B=Math.min(T,R),H=I?Math.min(2.5,Math.max(2,1.25*N),R):z?Math.min(N,.85,R):Math.min(L,B),W=z||!I&&(M||H<1),O=I?!M&&!k&&C*H*H*2<=D:!W&&H<1.5&&H<R,V=(0,a.useCallback)(e=>{z||I||_(t=>{const n=Math.min(t,B),a=Math.min(B,Math.max(.75,n+e));return a===n?t:a})},[z,I,B]),[G,U]=(0,a.useState)(e),Y=(0,a.useMemo)(()=>({quality:v.quality,degraded:W}),[v.quality,W]),[X,K]=(0,a.useState)(null),Q=null!==X,Z=X!==Y,J=(0,a.useRef)({rig:!1,david:!1}),ee=(0,a.useRef)({phase:e,transition:null,transitionCount:0,degraded:W,paused:!1,polyOpacity:"2d"===e?1:0,polyReveal:"2d"===e?0:1,wireOpacity:"3d"===e?1:0,node3dBlend:"3d"===e?1:0,nodesOpacity:"david"===e?0:1,gridOpacity:"3d"===e?1:0,waterBlend:"david"===e?1:0,waterOpacity:1,particlesOpacity:"2d"===e?0:1,lights3d:"3d"===e?1:0,lightsDavid:"david"===e?1:0,canaryInteractive:"david"!==e,davidInteractive:"david"===e,getCanaryNodes:null,getDavidNodes:null,canaryHit:null,pokeCanary:null,look:v,waterRendered:!1,rigShowcase:!1});ee.current.look=v,ee.current.degraded=W;const te=v.pokeNonce;(0,a.useEffect)(()=>{te&&ee.current.pokeCanary?.()},[te]);const ne=v.glitchNonce,[ae,ie]=(0,a.useState)(!1);(0,a.useEffect)(()=>{if(!ne)return;if("david"===ee.current.phase)return void ee.current.triggerCanaryGlitch?.("tap");ie(!0);const e=window.setTimeout(()=>ie(!1),650);return()=>window.clearTimeout(e)},[ne]);const oe=(0,a.useCallback)(e=>{U(e),x?.(e)},[x]),[re,se]=(0,a.useState)(null),le=(0,a.useCallback)((e,t)=>{J.current.rig=e,se(e?t:null)},[]),ce=(0,a.useCallback)(e=>{J.current.david=e},[]);(0,a.useEffect)(()=>{Ke.p.preload(ed);const e=window.setTimeout(()=>{Ke.p.preload(fd),Ke.p.preload(Wl,Ol),Ke.p.preload(ql,Ol)},300);return()=>window.clearTimeout(e)},[]);const de=(0,a.useMemo)(()=>({pointers:new Map,dragged:!1,hit:!1,move(e){const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,a=e.clientY-t.y;n*n+a*a>36&&(this.dragged=!0)},isTap(e){return this.pointers.has(e.pointerId)&&!this.dragged&&0===e.button}}),[]);(0,a.useEffect)(()=>{const e=P.current;if(!e)return;const t=t=>{ee.current.canaryInteractive&&(e.contains(t.target)||de.pointers.size)&&(de.pointers.size?de.dragged=!0:(de.dragged=!1,de.hit=!1,r?.(null)),de.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},n=e=>de.move(e),a=e=>{ee.current.canaryInteractive&&de.isTap(e)&&!de.hit&&s?.(null)},i=e=>{de.pointers.delete(e.pointerId)},o=e=>{de.dragged=!0,i(e)};return window.addEventListener("pointerdown",t,!0),window.addEventListener("pointermove",n,!0),window.addEventListener("pointerup",n,!0),e.addEventListener("pointerup",a),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",o),()=>{window.removeEventListener("pointerdown",t,!0),window.removeEventListener("pointermove",n,!0),window.removeEventListener("pointerup",n,!0),e.removeEventListener("pointerup",a),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",o)}},[de,s,r]);const ue="2d"!==G;return(0,q.jsxs)(Yd,{ref:P,"data-ready":Q,"aria-busy":Z,children:[(0,q.jsx)(Qd,{ready:Q,switching:Q&&Z,bleedTop:n}),(0,q.jsxs)(et.Hl,{events:bu,frameloop:ee.current.paused?"never":"demand",gl:{antialias:!1},camera:{manual:!0,near:.1,far:1e3,fov:35},shadows:"percentage",dpr:H,role:"img","aria-label":j,children:[(0,q.jsx)(ou,{config:S,stageRef:ee,reducedMotion:t}),(0,q.jsx)(ru,{stageRef:ee}),(0,q.jsx)(Hl,{stageRef:ee}),(0,q.jsx)(Bl,{stageRef:ee,reducedMotion:t}),(0,q.jsx)(cu,{isMobile:k,degraded:W,stageRef:ee,reducedMotion:t}),(0,q.jsxs)(a.Suspense,{fallback:null,children:[(0,q.jsx)(ld,{stageRef:ee}),(0,q.jsx)(md,{nodesData:i,selectedNodeId:o,onNodeSelect:s,onNodeHover:r,gesture:de,stageRef:ee,config:S}),(0,q.jsx)(yu,{stageRef:ee}),Z&&(0,q.jsx)(wu,{stageRef:ee,readyFlags:J,request:Y,reveal:K})]}),(0,q.jsx)(a.Suspense,{fallback:null,children:(0,q.jsx)(Au,{look:v,children:(0,q.jsx)(ec,{stageRef:ee,placements:l,heat:c,hoveredId:h,selectedId:p,onHover:m,onSelect:f,onReady:ce})})}),(0,q.jsx)(a.Suspense,{fallback:null,children:(0,q.jsx)(Od,{stageRef:ee,reducedMotion:t,onReady:le,onAnimationsChange:b,onAnimationStateChange:y})}),re&&(0,q.jsx)(Au,{look:v,runtime:re,degraded:W}),ue&&(0,q.jsx)(ju,{stageRef:ee,config:S,degraded:W,glitching:ae,multisampling:O?2:0,sceneEffects:"david"!==G,low:z}),(0,q.jsx)(vu,{mode:e,phase:G,reducedMotion:t,stageRef:ee,bleedTop:n,davidFocus:d,davidAutoRotate:u,onDavidInteract:g,onPhaseChange:oe,readyFlags:J}),(0,q.jsx)(Dl,{stageRef:ee,y:-.128,reducedMotion:t,isMobile:k,degraded:W}),(0,q.jsx)(Gd,{stageRef:ee,wrapperRef:P,reducedMotion:t,selectedNodeId:o,glitching:ae,adjustDpr:V,settled:!Z,onSlow:w})]})]})}var Su=n(6520);const Pu=e=>{const t=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),n=e.config?e.config:fl.canary,i=(0,a.useRef)(null),o=(0,a.useMemo)(()=>({pointers:new Map,dragged:!1,hit:!1,move(e){const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,a=e.clientY-t.y;n*n+a*a>36&&(this.dragged=!0)},isTap(e){return this.pointers.has(e.pointerId)&&!this.dragged&&0===e.button}}),[]);return(0,a.useEffect)(()=>{const t=i.current,n=n=>{(t.contains(n.target)||o.pointers.size)&&(o.pointers.size?o.dragged=!0:(o.dragged=!1,o.hit=!1,e.onNodeHover?.(null)),o.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}))},a=e=>o.move(e),r=t=>{o.isTap(t)&&!o.hit&&e.onNodeSelect?.(null)},s=e=>{o.pointers.delete(e.pointerId)},l=e=>{o.dragged=!0,s(e)};return window.addEventListener("pointerdown",n,!0),window.addEventListener("pointermove",a,!0),window.addEventListener("pointerup",a,!0),t.addEventListener("pointerup",r),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",l),()=>{window.removeEventListener("pointerdown",n,!0),window.removeEventListener("pointermove",a,!0),window.removeEventListener("pointerup",a,!0),t.removeEventListener("pointerup",r),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",l)}},[o,e.onNodeSelect,e.onNodeHover]),(0,q.jsx)("div",{ref:i,style:{width:"100%",height:"100%"},children:(0,q.jsxs)(et.Hl,{shadows:!0,dpr:[1,2],performance:{min:.1},role:"img","aria-label":e.ariaLabel,children:[(0,q.jsx)(Su.u,{makeDefault:!0,position:n.cameraPosition,fov:n.cameraFov??50,near:.1,far:1e3,zoom:1}),(0,q.jsx)(yl,{config:n}),(0,q.jsx)("gridHelper",{position:n.gridPosition,color:ml.black,args:[40,40]}),(0,q.jsxs)(a.Suspense,{fallback:null,children:[(0,q.jsx)(bl,{scale:n.model.scale,objectUrl:e.objectUrl??n.objectUrl,meshColorIndex:n.meshColorIndex,meshScale:n.meshScale,model:n.model}),(0,q.jsx)(xl,{objectUrl:e.objectUrl,nodesData:e.nodes,selectedNodeId:e.selectedNodeId,onNodeSelect:e.onNodeSelect,onNodeHover:e.onNodeHover,gesture:o,config:n}),(0,q.jsx)(wl,{count:t?50:200}),(0,q.jsxs)(kl.s0,{multisampling:16,children:[(0,q.jsx)(kl.mK,{mipmapBlur:!1,kernelSize:Al.h_.SMALL,luminanceThreshold:n.bloom.luminanceThreshold,luminanceSmoothing:n.bloom.luminanceSmoothing,intensity:n.bloom.intensity}),(0,q.jsx)(kl.yO,{delay:n.glitch.delay,strength:n.glitch.strength,duration:n.glitch.duration})]})]}),(0,q.jsx)(jl,{config:n})]})})},Cu={...fl.gil,bloom:{kernelSize:1,luminanceThreshold:.1,luminanceSmoothing:.05,intensity:.1}},$u=()=>{window.scrollTo(0,0);const e=(0,o.Zp)(),t=re().memberEntries,n=(0,a.useMemo)(()=>t.data?.map(({accountId:e})=>e),[t.data]),[i,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)({}),c=(0,a.useMemo)(()=>Object.fromEntries((n??[]).map(e=>[e,{hash:e,name:"unknown",level:"cyborg"}])),[n]),d=()=>r(!1),{search:u}=(0,o.zy)(),h=t=>e(t+u);return(0,q.jsxs)(q.Fragment,{children:[s?.hash&&(0,q.jsx)(Vt,{accountId:s.hash,show:i,onClose:d,placement:"start"}),(0,q.jsxs)(Nu,{nogutters:"true",children:[(0,q.jsx)("div",{className:"position-absolute h-100",children:n?(0,q.jsx)(Pu,{objectUrl:"./static/gil.glb",nodes:n.map(e=>({hash:e,name:"Unknown",level:c[e]?.level})),selectedNodeId:i?s.hash:null,onNodeSelect:e=>{null!==e?(r(!0),l(c[e])):d()},ariaLabel:"Interactive Gilberto Gil: Kappa Sigma Mu members",config:Cu}):(0,q.jsx)(Ht,{})}),(0,q.jsx)(Fu,{xs:0,lg:8}),(0,q.jsxs)(Fu,{xs:12,lg:4,children:[(0,q.jsx)("h1",{className:"d-none d-lg-block",children:"Join the"}),(0,q.jsx)(Iu,{className:"d-none d-lg-block",src:Hs,alt:"Kappa Sigma Mu Title",width:800,style:{margin:"-140px -180px"}}),(0,q.jsxs)(zu,{children:[(0,q.jsxs)(yi,{onClick:()=>h("/explore/bidders"),children:["Explore",(0,q.jsx)("br",{}),"Society"]}),(0,q.jsxs)(yi,{onClick:()=>h("/guide"),children:["Cyborg",(0,q.jsx)("br",{}),"Guide"]}),(0,q.jsxs)(wi,{onClick:()=>h("/futurivel"),children:["About the",(0,q.jsx)("br",{})," partnership"]})]})]})]})]})},zu=l.Ay.div`
  @media (min-width: 1024px) {
    .btn {
      margin-right: 1rem;
    }
  }
  @media (max-width: 1024px) {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 0.5rem;
    position: absolute;
    left: 0vh;
    bottom: 2vh;
    .btn {
      font-size: 4.5vmin;
    }
  }
`,Iu=l.Ay.img`
  margin: 50px 0;
  display: block;
  @media (max-width: 1024px) {
    width: 80px;
    height: 80px;
    margin: 10px 0;
  }
`,Nu=(0,l.Ay)(Tt.A)`
  --bs-gutter-x: 0;
  height: 85vh;
  width: 100%;
`,Fu=(0,l.Ay)(Lt.A)`
  align-items: center;
  margin-bottom: auto;
  margin-top: auto;
  z-index: 1;
`,Tu=()=>{const{search:e,hash:t}=(0,o.zy)();return(0,q.jsx)(r.C5,{replace:!0,to:{pathname:"/profile",search:e,hash:t}})};function Lu({accountId:e,strikes:t,onClose:n,onViewProfile:i}){const o=(0,a.useId)();return(0,q.jsxs)(_u,{"data-testid":"member-preview-card",role:"region","aria-labelledby":o,children:[(0,q.jsx)(Du,{children:(0,q.jsx)(Ne,{accountId:e,thumbnail:!0})}),(0,q.jsxs)(Eu,{children:[(0,q.jsx)(Ru,{"aria-label":"Close",variant:"white",onClick:n}),(0,q.jsx)(Bu,{id:o,tabIndex:-1,children:(0,q.jsx)(me,{accountId:e})}),(0,q.jsxs)("div",{className:"d-flex flex-wrap gap-2",children:[(0,q.jsx)(y.A,{pill:!0,bg:"primary",children:Ta.cyborg.name}),(0,q.jsxs)(y.A,{pill:!0,bg:"danger",children:["Strikes: ",t]})]}),(0,q.jsx)(Hu,{children:e}),(0,q.jsxs)(Wu,{variant:"link",onClick:i,children:["View Profile ",(0,q.jsx)(j.Z0P,{"aria-hidden":"true"})]})]})]})}const _u=l.Ay.section`
  display: grid;
  grid-template-columns: minmax(100px, 2fr) minmax(0, 3fr);
  overflow: hidden;
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 12px;
  background: ${e=>e.theme.colors.darkGrey};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`,Du=l.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>e.theme.colors.black};

  > img {
    width: 100%;
    height: 100%;
    max-height: none;
    border-radius: 0;
    object-fit: cover;
  }
`,Eu=l.Ay.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
`,Ru=(0,l.Ay)(w.A)`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 8px;
  font-size: 10px;
`,Bu=l.Ay.h2`
  font-size: 1rem;
  padding-right: 24px;
  margin-bottom: 10px;
  overflow-wrap: anywhere;
  font-weight: 600;

  > div {
    justify-content: flex-start !important;
  }
`,Hu=l.Ay.p`
  margin: 14px 0 8px;
  font-size: 12px;
  overflow-wrap: anywhere;
  color: ${e=>e.theme.colors.grey};
`,Wu=(0,l.Ay)(d.A)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 14px;
  text-decoration: none;
  color: ${e=>e.theme.colors.white};

  &:hover, &:focus-visible {
    color: ${e=>e.theme.colors.secondary};
  }
`,qu={surface:"wireframe",animation:"none",lighting:"storm",lightIntensity:1,floor:"water",particles:!0,palette2d:"paper",lines2d:"fine",davidLighting:"neon",quality:"max",wireStyle:"mirror",pokeNonce:0,glitchNonce:0},Ou={none:"Still",idle:"Idle",walk:"Walk",hop:"Hop",takeoff:"Takeoff",flap:"Flap",glide:"Glide",bound:"Bound",land:"Land",bank_left:"Bank left",bank_right:"Bank right"},Vu={ground:"On the ground. Take off to fly.",takeoff:"Taking off\u2026",flight:"In flight. Land to walk.",landing:"Landing\u2026"},Gu={"2d":"2D","3d":"3D",david:"David"};function Uu({legend:e,value:t,options:n,onChange:i}){const o=(0,a.useId)();return(0,q.jsxs)(ah,{children:[(0,q.jsx)("legend",{children:e}),(0,q.jsx)(ih,{children:n.map(e=>(0,q.jsxs)(oh,{$disabled:e.disabled,children:[(0,q.jsx)("input",{type:"radio",name:o,value:e.value,checked:e.value===t,disabled:e.disabled,onChange:()=>i(e.value)}),(0,q.jsx)("span",{children:e.label})]},e.value))})]})}function Yu({mode:e,look:t,onLookChange:n,animations:i,canaryState:o,backdrop:r,onBackdropChange:s,davidSpin:l,onDavidSpinChange:c,reducedMotion:d,laggedAt:u}){const[h,p]=(0,a.useState)(!1),[m,f]=(0,a.useState)(!1),g=(0,a.useRef)(null),x=(0,a.useRef)(null),v=(0,a.useId)(),b=i.length>0,y=`${Gu[e]} view settings`;(0,a.useEffect)(()=>{if(!h)return;const e=e=>{const t=g.current?.parentElement;t?.contains(e.target)||p(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[h]);const w=e=>e.filter(e=>"none"===e||i.includes(e)).map(e=>({value:e,label:Ou[e],disabled:o?!Kc(e,o):"none"!==e})),k=w(Vc),A=(0,q.jsx)(ch,{type:"button",disabled:d,onClick:()=>n({glitchNonce:t.glitchNonce+1}),children:"Glitch"}),M=(0,q.jsxs)(lh,{children:[(0,q.jsx)("input",{type:"checkbox",checked:t.particles,onChange:e=>n({particles:e.target.checked})}),(0,q.jsx)("span",{children:"Particles"})]}),S="max"===t.quality?"medium":"low",P=u===t.quality&&"low"!==t.quality&&!m&&!h;let C;return C="3d"===e?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Uu,{legend:"Surface",value:t.surface,options:[{value:"wireframe",label:"Wireframe"},{value:"solid",label:"Solid",disabled:!b},{value:"realistic",label:"Realistic",disabled:!b}],onChange:e=>n({surface:e})}),"wireframe"===t.surface&&(0,q.jsx)(Uu,{legend:"Wireframe style",value:t.wireStyle,options:[{value:"xray",label:"X-ray"},{value:"hidden-line",label:"Hidden-line"},{value:"mirror",label:"Mirror"}],onChange:e=>n({wireStyle:e})}),(0,q.jsx)(Uu,{legend:"On the ground",value:t.animation,options:w(Oc),onChange:e=>n({animation:e})}),k.length>0&&(0,q.jsx)(Uu,{legend:"In flight",value:t.animation,options:k,onChange:e=>n({animation:e})}),(0,q.jsx)(rh,{role:"status","data-testid":"canary-phase",children:b&&o?Vu[Xc(o)]:"Loading the animated canary\u2026"}),(0,q.jsx)(Uu,{legend:"Lighting",value:t.lighting,options:[{value:"storm",label:"Storm"},{value:"studio",label:"Studio"},{value:"noir",label:"Noir"},{value:"neon",label:"Neon"},{value:"sunset",label:"Sunset"},{value:"aurora",label:"Aurora"},{value:"spotlight",label:"Spotlight"}],onChange:e=>n({lighting:e})}),(0,q.jsxs)(sh,{children:[(0,q.jsx)("span",{children:"Intensity"}),(0,q.jsx)("input",{type:"range",min:.25,max:2,step:.05,value:t.lightIntensity,onChange:e=>n({lightIntensity:Number(e.target.value)})})]}),(0,q.jsx)(Uu,{legend:"Floor",value:t.floor,options:[{value:"water",label:"Water"},{value:"rings",label:"Circular grid"},{value:"square",label:"Square grid"},{value:"dots",label:"Dots"},{value:"off",label:"Off"}],onChange:e=>n({floor:e})}),M,A]}):"2d"===e?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Uu,{legend:"Palette",value:t.palette2d,options:[{value:"paper",label:"Paper"},{value:"blueprint",label:"Blueprint"},{value:"neon",label:"Neon"}],onChange:e=>n({palette2d:e})}),(0,q.jsx)(Uu,{legend:"Lines",value:t.lines2d,options:[{value:"fine",label:"Fine"},{value:"bold",label:"Bold"},{value:"none",label:"None"}],onChange:e=>n({lines2d:e})})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Uu,{legend:"Lighting",value:t.davidLighting,options:[{value:"gallery",label:"Gallery"},{value:"neon",label:"Neon"},{value:"noir",label:"Noir"}],onChange:e=>n({davidLighting:e})}),(0,q.jsxs)(lh,{children:[(0,q.jsx)("input",{type:"checkbox",checked:l,onChange:e=>c(e.target.checked)}),(0,q.jsx)("span",{children:"Auto-rotate"})]}),M,(0,q.jsx)(ch,{type:"button",disabled:d,onClick:()=>n({pokeNonce:t.pokeNonce+1}),children:"Poke canary"}),A]}),(0,q.jsxs)(Xu,{ref:g,onKeyDown:e=>{"Escape"===e.key&&h&&(e.stopPropagation(),p(!1),x.current?.focus())},children:[(0,q.jsx)(Ku,{ref:x,type:"button","data-testid":"view-studio-toggle","aria-label":"View settings","aria-expanded":h,"aria-controls":v,$open:h,onClick:()=>p(e=>!e),children:(0,q.jsx)(j.MuF,{"aria-hidden":"true"})}),(0,q.jsxs)(Qu,{id:v,role:"group","aria-label":y,"data-testid":"view-studio-panel",hidden:!h,children:[(0,q.jsxs)(eh,{children:[(0,q.jsx)(nh,{children:y}),(0,q.jsx)(th,{type:"button","aria-label":"Close view settings",onClick:()=>{p(!1),x.current?.focus()},children:"\xd7"})]}),C,(0,q.jsx)(Uu,{legend:"Quality",value:t.quality,options:[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"max",label:"Max"}],onChange:e=>n({quality:e})}),(0,q.jsx)(Uu,{legend:"Backdrop",value:r,options:[{value:"void",label:"Void"},{value:"aurora",label:"Aurora"},{value:"eclipse",label:"Eclipse"},{value:"dusk",label:"Dusk"}],onChange:s})]}),P&&(0,q.jsxs)(Zu,{role:"status","data-testid":"lag-hint",children:[(0,q.jsx)("span",{children:"Running slow?"}),(0,q.jsxs)(ch,{type:"button",onClick:()=>n({quality:S}),children:["Use ","medium"===S?"Medium":"Low"," quality"]}),(0,q.jsx)(Ju,{type:"button","aria-label":"Dismiss hint",onClick:()=>f(!0),children:"\xd7"})]})]})}const Xu=l.Ay.div`
  display: inline-flex;
  margin-left: 2px;
  padding-left: 6px;
  border-left: 1px solid rgba(255, 255, 255, 0.18);
`,Ku=l.Ay.button`
  display: inline-flex;
  color: ${({$open:e,theme:t})=>e?t.colors.secondary:"rgba(255, 255, 255, 0.62)"};
  font-size: 13px;
  transition: color 160ms ease;

  &:hover {
    color: ${e=>e.theme.colors.secondary};
  }
`,Qu=l.Ay.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  display: flex;
  width: min(300px, calc(100vw - 24px));
  max-height: min(70vh, 560px);
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 14px;
  border: 1px solid rgba(1, 255, 255, 0.32);
  border-radius: 4px;
  background:
    linear-gradient(135deg, rgba(1, 255, 255, 0.07), transparent 40%, rgba(230, 0, 122, 0.08)),
    rgba(5, 5, 5, 0.92);
  backdrop-filter: blur(10px);
  box-shadow: 0 0 28px rgba(1, 255, 255, 0.14), 0 0 48px rgba(230, 0, 122, 0.1);
  text-transform: none;
  letter-spacing: normal;
  text-align: left;

  &[hidden] {
    display: none;
  }

  @media (max-width: 768px) {
    position: fixed;
    right: 12px;
    bottom: max(8px, env(safe-area-inset-bottom));
    width: calc(100vw - 24px);
    max-height: clamp(180px, 33svh, 330px);
    overscroll-behavior: contain;

    > * {
      flex-shrink: 0;
    }

    label span {
      padding-block: 8px;
    }
  }
`,Zu=l.Ay.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  display: flex;
  align-items: center;
  gap: 8px;
  width: max-content;
  max-width: calc(100vw - 24px);
  padding: 6px 6px 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 4px;
  background: rgba(5, 5, 5, 0.92);
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;

  > button {
    align-self: center;
  }

  /* The switcher sits at the top of the stage on phones. */
  @media (max-width: 768px) {
    top: calc(100% + 8px);
    bottom: auto;
  }
`,Ju=l.Ay.button`
  color: rgba(255, 255, 255, 0.6);

  && {
    font-size: 16px;
    line-height: 1;
  }

  &:hover {
    color: ${e=>e.theme.colors.white};
  }
`,eh=l.Ay.div`
  position: sticky;
  top: -14px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -14px -14px 0;
  padding: 10px 14px 6px;
  background: rgba(5, 5, 5, 0.96);
`,th=l.Ay.button`
  display: none;
  min-width: 32px;
  min-height: 32px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 20px;
  line-height: 1;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`,nh=l.Ay.span`
  color: ${e=>e.theme.colors.secondary};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,ah=l.Ay.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;

  legend {
    margin-bottom: 6px;
    padding: 0;
    color: rgba(255, 255, 255, 0.55);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
`,ih=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`,oh=l.Ay.label`
  position: relative;
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  opacity: ${({$disabled:e})=>e?.38:1};

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  span {
    display: inline-block;
    padding: 4px 9px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    color: rgba(255, 255, 255, 0.72);
    font-size: 12px;
    font-weight: 500;
    transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
  }

  &:hover span {
    border-color: rgba(1, 255, 255, 0.6);
  }

  input:checked + span {
    border-color: ${e=>e.theme.colors.primary};
    background: rgba(230, 0, 122, 0.18);
    color: ${e=>e.theme.colors.white};
    box-shadow: 0 0 10px rgba(230, 0, 122, 0.35);
  }

  input:focus-visible + span {
    outline: 1px solid ${e=>e.theme.colors.secondary};
    outline-offset: 2px;
  }
`,rh=l.Ay.span`
  margin-top: -6px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 11px;
`,sh=l.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  input {
    flex: 1;
    accent-color: ${e=>e.theme.colors.secondary};
  }
`,lh=l.Ay.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  cursor: pointer;

  input {
    accent-color: ${e=>e.theme.colors.primary};
  }
`,ch=l.Ay.button`
  align-self: flex-start;
  padding: 5px 12px !important;
  border: 1px solid ${e=>e.theme.colors.secondary} !important;
  border-radius: 999px;
  color: ${e=>e.theme.colors.secondary};
  font-size: 12px;

  &:hover:not(:disabled) {
    background: rgba(1, 255, 255, 0.12) !important;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,dh=n.p+"static/media/grid-canary-red.45dcb14f.png",uh=["2d","3d","david"],hh={"2d":"2D","3d":"3D",david:"David"};class ph extends a.Component{constructor(...e){super(...e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?(0,q.jsx)(gh,{src:dh,alt:"Kappa Sigma Mu canary"}):this.props.children}}function mh(){const{memberEntries:e}=re(),t=Z(f,[]),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(0),s=(0,a.useRef)(!1),l=(0,a.useRef)(!1),c=(0,a.useId)(),[d,u]=(0,a.useState)("3d"),[h,p]=(0,a.useState)("3d"),[m,g]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),[v,b]=(0,a.useState)("right"),[y,w]=(0,a.useState)(null),[k,A]=(0,a.useState)(null),[M,S]=(0,a.useState)(null),[P,C]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),[$,z]=(0,a.useState)(null),[I,N]=(0,a.useState)(qu),[F,T]=(0,a.useState)(null),[L,_]=(0,a.useState)([]),[D,E]=(0,a.useState)(null),[R,B]=(0,a.useState)("aurora"),[H,W]=(0,a.useState)(!0),O=(0,a.useCallback)(e=>N(t=>({...t,...e})),[]),V=(0,a.useCallback)(e=>{E(e),e&&N(t=>{const n=Qc(t.animation,e);return n===t.animation?t:{...t,animation:n}})},[]),[G,U]=(0,a.useState)(0);(0,a.useEffect)(()=>{const e=window.matchMedia?.("(prefers-reduced-motion: reduce)");if(!e)return;const t=()=>g(e.matches);return e.addEventListener?.("change",t),()=>e.removeEventListener?.("change",t)},[]),(0,a.useLayoutEffect)(()=>{const e=n.current;if(!e)return;const t=()=>U(e.offsetTop);t();const a=new ResizeObserver(t);return a.observe(e),e.parentElement&&a.observe(e.parentElement),()=>a.disconnect()},[]);const Y=(0,a.useMemo)(()=>(e.data??[]).map(({accountId:e})=>({hash:e,name:"Unknown",level:"cyborg"})),[e.data]),X=(0,a.useMemo)(()=>{if(!t.data)return[];const e=Object.keys(t.data.regions);return[...t.data.placements].sort((t,n)=>e.indexOf(t.region)-e.indexOf(n.region)||n.p-t.p)},[t.data]),K="david"===d,Q="david"===h,J=k??y,ee=K?void 0:e.data?.find(({accountId:e})=>e===J),te=K?X.find(({address:e})=>e===J):void 0,ne=K?X.find(({address:e})=>e===M)??null:null,ae=(0,a.useMemo)(()=>te&&t.data?x(te,t.data.regions):[],[te,t.data]),ie=(0,a.useCallback)(()=>{null!==o.current&&(clearTimeout(o.current),o.current=null)},[]);(0,a.useEffect)(()=>ie,[ie]);const oe=(0,a.useCallback)(()=>{(l.current||i.current?.contains(document.activeElement))&&(n.current?.focus({preventScroll:!0}),l.current=!1)},[]),se=(0,a.useCallback)(()=>{ie(),k||(o.current=window.setTimeout(()=>{oe(),w(null),o.current=null},250))},[ie,oe,k]),le=(0,a.useCallback)(()=>{const e=n.current?.getBoundingClientRect();e&&b(r.current<e.left+e.width/2?"right":"left")},[]),ce=(0,a.useCallback)(e=>{null!==e?(ie(),k||le(),w(e)):se()},[ie,se,le,k]),de=(0,a.useCallback)(()=>{ie(),oe(),A(null),w(null),S(null)},[ie,oe]);(0,a.useEffect)(()=>{if(K)return;const t=e.data;t&&(k&&!t.some(({accountId:e})=>e===k)&&(oe(),A(null)),y&&!t.some(({accountId:e})=>e===y)&&(ie(),w(null)))},[K,e.data,k,y,ie,oe]),(0,a.useEffect)(()=>{k&&s.current&&(i.current?.querySelector("h2")?.focus({preventScroll:!0}),s.current=!1)},[k]),(0,a.useEffect)(()=>{if(!J)return;const e=e=>{"Escape"===e.key&&de()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[J,de]);const ue=(0,a.useCallback)(e=>{null!==e?(ie(),le(),s.current=!0,S(null),e===k&&(i.current?.querySelector("h2")?.focus({preventScroll:!0}),s.current=!1),A(e)):de()},[ie,de,le,k]),he=(0,a.useCallback)(e=>{e!==d&&(de(),"david"===e&&C(m),u(e))},[de,d,m]),pe=(0,a.useCallback)(()=>C(!0),[]),me=(e=>uh[(uh.indexOf(e)+1)%uh.length])(d),fe=h!==d;return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(fh,{ref:n,tabIndex:0,role:"group","aria-label":"Interactive Canary: Kappa Sigma Mu members","aria-describedby":c,onPointerMoveCapture:e=>{r.current=e.clientX},onKeyDown:e=>{if(document.activeElement!==e.currentTarget)return;const t=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;if(!t)return;if(e.preventDefault(),K){if(!X.length)return;ie(),s.current=!1,b("right");const e=X.findIndex(({address:e})=>e===k),n=-1===e?1===t?0:X.length-1:(e+t+X.length)%X.length;return C(!0),A(X[n].address),void S(X[n].address)}if(!Y.length)return;ie(),s.current=!1,b("right");const n=Y.findIndex(({hash:e})=>e===k),a=-1===n?1===t?0:Y.length-1:(n+t+Y.length)%Y.length;A(Y[a].hash)},children:[(0,q.jsx)("p",{id:c,className:"visually-hidden",children:"Use the arrow keys to select members. Press Escape to dismiss the preview. Tab to the preview to view a member's profile."}),(0,q.jsx)("p",{role:"status","aria-live":"polite","aria-atomic":"true",className:"visually-hidden",children:k&&(K&&te&&t.data?`Selected tattoo of ${k}: ${t.data.regions[te.region].label}`:`Selected member: ${k}`)}),(0,q.jsx)(vh,{$kind:R,"data-testid":"stage-backdrop","data-backdrop":R}),(0,q.jsx)(ph,{children:(0,q.jsx)(bh,{style:{top:-G},children:(0,q.jsx)(Mu,{mode:d,reducedMotion:m,bleedTop:G,nodes:Y,selectedNodeId:K?null:k,onNodeHover:ce,onNodeSelect:ue,placements:X,heat:ae,davidFocus:ne,davidAutoRotate:H&&!P&&!J,davidHoveredId:K?y:null,davidSelectedId:K?k:null,onDavidHover:ce,onDavidSelect:ue,onDavidInteract:pe,onPhaseChange:p,look:I,onAnimationsChange:_,onAnimationStateChange:V,onSlow:T,ariaLabel:K?"Michelangelo's David marked with Proof-of-Ink placements and the Kusama canary":"Interactive Kappa Sigma Mu canary"})})}),(0,q.jsxs)(yh,{role:"group","aria-label":"Visualization",onPointerDown:e=>e.stopPropagation(),onPointerUp:e=>e.stopPropagation(),children:[(0,q.jsx)(wh,{type:"button","data-testid":"rotate-visualization-button","data-mode":d,"data-transitioning":fe,"aria-label":`Rotate visualization: ${hh[d]} to ${hh[me]}`,onClick:()=>he(me),children:(0,q.jsx)(jh,{$spinning:fe,"aria-hidden":"true",children:(0,q.jsx)(j.BVQ,{})})}),uh.map(e=>(0,q.jsx)(kh,{type:"button",$active:e===d,"aria-pressed":e===d,"aria-label":`Show ${hh[e]}`,onClick:()=>he(e),children:hh[e]},e)),(0,q.jsx)(Yu,{mode:d,look:I,onLookChange:O,animations:L,canaryState:D,backdrop:R,onBackdropChange:B,davidSpin:H&&!P,onDavidSpinChange:e=>{W(e),e&&C(!1)},reducedMotion:m,laggedAt:F})]}),Q&&(0,q.jsxs)(Ah,{children:[(0,q.jsx)("span",{children:"Placement confidence"}),(0,q.jsxs)(Mh,{children:[(0,q.jsx)("span",{children:"low"}),(0,q.jsxs)(Sh,{"aria-hidden":"true",children:[(0,q.jsx)("i",{}),(0,q.jsx)("i",{}),(0,q.jsx)("i",{}),(0,q.jsx)("i",{})]}),(0,q.jsx)("span",{children:"high"})]}),(0,q.jsxs)("span",{children:["Model: ",(0,q.jsx)("a",{href:"https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl",target:"_blank",rel:"noopener noreferrer",children:"David, Scan the World"})," ","(",(0,q.jsx)("a",{href:"https://creativecommons.org/licenses/by-sa/4.0/",target:"_blank",rel:"noopener noreferrer",children:"CC BY-SA 4.0"}),")"]})]}),ee&&(0,q.jsx)(Ph,{ref:i,$side:v,onPointerEnter:ie,onPointerLeave:se,onFocusCapture:()=>{l.current=!0},onBlurCapture:e=>{l.current=e.currentTarget.contains(e.relatedTarget)},children:(0,q.jsx)(Lu,{accountId:ee.accountId,strikes:ee.member.strikes,onClose:de,onViewProfile:()=>{z(ee.accountId),de()}})}),te&&t.data&&(0,q.jsx)(Ph,{ref:i,$side:v,onPointerEnter:ie,onPointerLeave:se,onFocusCapture:()=>{l.current=!0},onBlurCapture:e=>{l.current=e.currentTarget.contains(e.relatedTarget)},children:(0,q.jsx)(De,{placement:te,regions:t.data.regions,onClose:de,onViewProfile:()=>{z(te.address),de()}})})]}),$&&(0,q.jsx)(Vt,{accountId:$,show:!0,onClose:()=>z(null),placement:"start"})]})}const fh=l.Ay.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;

  &:focus, h2[tabindex='-1']:focus {
    outline: none;
  }

  canvas {
    touch-action: none;
  }
`,gh=l.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 16px 24px 24px;
  object-fit: contain;
`,xh={void:"none",aurora:"radial-gradient(52% 54% at 17% 24%, transparent 48%, rgba(1, 255, 255, 0.13) 67%, transparent 92%),\n    radial-gradient(57% 57% at 84% 80%, transparent 44%, rgba(255, 38, 155, 0.16) 65%, transparent 93%),\n    radial-gradient(42% 48% at 26% 61%, rgba(1, 255, 255, 0.32), transparent 88%),\n    radial-gradient(43% 42% at 73% 39%, rgba(230, 0, 122, 0.42), transparent 92%),\n    radial-gradient(60% 50% at 53% 54%, rgba(89, 58, 197, 0.26), transparent 94%)",eclipse:"radial-gradient(circle at 50% 52%, #000 0 17%, rgba(1, 255, 255, 0.28) 18.5%,\n    rgba(230, 0, 122, 0.14) 25%, transparent 46%)",dusk:"linear-gradient(180deg, transparent 0%, rgba(230, 0, 122, 0.1) 55%, rgba(1, 255, 255, 0.12) 100%)"},vh=l.Ay.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: ${({$kind:e})=>xh[e]};
  mask-image: ${({$kind:e})=>"aurora"===e?"radial-gradient(ellipse 70% 50%, black 56%, transparent 100%)":"none"};
`,bh=l.Ay.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`,yh=l.Ay.div`
  position: absolute;
  z-index: 3;
  right: 20px;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 4px;
  background: rgba(5, 5, 5, 0.82);
  backdrop-filter: blur(8px);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: border-color 160ms ease, box-shadow 160ms ease;

  ${fh}:focus-visible &, &:hover, &:focus-within {
    border-color: ${e=>e.theme.colors.secondary};
    box-shadow: 0 0 20px rgba(1, 255, 255, 0.22);
  }

  button {
    padding: 5px 6px;
    border: 0;
    background: none;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;

    &:focus-visible {
      outline: 1px solid ${e=>e.theme.colors.secondary};
      outline-offset: 1px;
    }
  }

  @media (max-width: 768px) {
    top: 8px;
    right: 12px;
    bottom: auto;
    backdrop-filter: none;
    padding: 3px 4px;
    font-size: 11px;
  }
`,wh=l.Ay.button`
  display: inline-flex;

  &:active {
    transform: scale(0.94);
  }
`,jh=l.Ay.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.secondary};
  font-size: 13px;
  transition: transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
  transform: ${({$spinning:e})=>e?"rotate(180deg)":"rotate(0deg)"};
`,kh=l.Ay.button`
  position: relative;
  color: ${({$active:e,theme:t})=>e?t.colors.white:"rgba(255, 255, 255, 0.42)"};
  transition: color 160ms ease;

  &:hover {
    color: ${e=>e.theme.colors.white};
  }

  &::after {
    content: '';
    position: absolute;
    left: 6px;
    right: 6px;
    bottom: 1px;
    height: 2px;
    background: ${e=>e.theme.colors.primary};
    opacity: ${({$active:e})=>e?1:0};
    transition: opacity 160ms ease;
  }
`,Ah=l.Ay.div`
  position: absolute;
  z-index: 1;
  left: 16px;
  bottom: 16px;
  display: flex;
  width: 200px;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: ${e=>e.theme.colors.grey};

  a {
    color: inherit;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    left: 12px;
    bottom: 12px;
    width: auto;
    font-size: 10px;
  }
`,Mh=l.Ay.span`
  display: flex;
  min-width: 120px;
  align-items: center;
  gap: 6px;
`,Sh=l.Ay.span`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding: 3px 8px;
  border-radius: 999px;
  background: #202529;

  i {
    display: block;
    flex: none;
    border-radius: 50%;
    background: ${p};
  }

  i:nth-child(1) { width: 6px; height: 6px; }
  i:nth-child(2) { width: 8px; height: 8px; }
  i:nth-child(3) { width: 10px; height: 10px; }
  i:nth-child(4) { width: 12px; height: 12px; }
`,Ph=l.Ay.div`
  position: absolute;
  z-index: 4;
  top: 50%;
  left: ${({$side:e})=>"left"===e?"16px":"auto"};
  right: ${({$side:e})=>"right"===e?"16px":"auto"};
  width: min(440px, calc(50% - 32px));
  transform: translateY(-50%);

  @media (max-width: 768px) {
    top: auto;
    bottom: 16px;
    left: 16px;
    right: 16px;
    width: auto;
    transform: none;
  }
`,Ch=()=>{const e=(0,o.Zp)(),{search:t}=(0,o.zy)();return(0,a.useEffect)(()=>{window.scrollTo(0,0)},[]),(0,q.jsxs)($h,{children:[(0,q.jsxs)(zh,{children:[(0,q.jsx)("h1",{children:"A NEW SOCIETY"}),(0,q.jsx)("p",{children:"Explore our project and be part of this revolution"}),(0,q.jsx)(bi,{onClick:()=>e("/guide"+t),children:"Join Society"})]}),(0,q.jsx)(mh,{})]})},$h=l.Ay.main`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`,zh=l.Ay.div`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  padding: 40px 16px 0;
  text-align: center;
  pointer-events: none;

  h1 {
    margin: 0 0 12px;
    font-size: clamp(24px, 3vw, 36px);
  }

  p {
    margin: 0 0 20px;
    font-size: 14px;
    color: ${e=>e.theme.colors.white};
  }

  button {
    padding: 12px 24px;
    pointer-events: auto;
  }

  @media (max-width: 768px) {
    padding-top: 28px;

    p {
      font-size: 12px;
      margin-bottom: 16px;
    }

    button {
      padding: 10px 20px;
    }
  }
`;var Ih=n(7472);const Nh=Math.floor(42949672.95);const Fh=({show:e,onHide:t,onIndexChange:n})=>{const{api:i}=X(),{activeAccount:o,txCreator:r,isSignerLoading:s}=ai(),[l,c]=(0,a.useState)(0),[h,p]=(0,a.useState)("1"),[m,f]=(0,a.useState)(!0),[g,x]=(0,a.useState)(null),[v,b]=(0,a.useState)(null),[w,k]=(0,a.useState)(!1),[A,M]=(0,a.useState)(!1),[S,P]=(0,a.useState)(!1),C=(0,a.useRef)(null),$=Z(()=>i?Nt(i):void 0,[i]),z=Z(()=>i?function(e){return e.constants.Indices.Deposit()}(i):void 0,[i]),I=(0,a.useMemo)(()=>{if(o?.address&&$.data)for(const[e,t]of $.data)if(t.frozen&&St(t.owner,o.address))return{index:e,short:Ct(e)}},[o?.address,$.data]),N=(0,a.useMemo)(()=>{if(o?.address&&$.data)for(const[e,t]of $.data)if(St(t.owner,o.address))return e},[o?.address,$.data]),F=(0,a.useMemo)(()=>{if(void 0!==N)return{id:N,short:Ct(N),claimed:$.data?.get(N)}},[N,$.data]),T=(0,a.useMemo)(()=>$.data?[...$.data.keys()].sort((e,t)=>e-t):[],[$.data]),L=(0,a.useMemo)(()=>{const e=4294967296-T.length;return Math.max(0,Math.ceil(e/100)-1)},[T]),_=m?L:Nh,D=(0,a.useMemo)(()=>{const e=$.data,t=[];if(m){let n=function(e,t){let n=0,a=e.length;for(;n<a;){const i=Math.floor((n+a)/2);e[i]-i>t?a=i:n=i+1}return t+n}(T,100*l);for(;t.length<100&&n<=4294967295;)e?.has(n)||t.push({id:n,short:Ct(n),claimed:void 0}),n+=1;return t}const{start:n,end:a}=function(e,t=100){const n=Math.max(0,e)*t;return{start:n,end:n+t-1}}(l);for(let i=n;i<=a;i+=1)i!==N&&t.push({id:i,short:Ct(i),claimed:e?.get(i)});return t},[T,m,N,l,$.data]),E=D.length>0?`${D[0].id.toLocaleString()}\u2013${D[D.length-1].id.toLocaleString()}`:"\u2014";(0,a.useEffect)(()=>{p(String(l+1))},[l]),(0,a.useEffect)(()=>{c(0),x(null)},[m]);const R=null===g?void 0:$.data?.get(g),B=null!==g&&!R,H=null!==g&&Boolean(R)&&!R.frozen&&St(R.owner,o?.address),W=w||A||S||s,O=Boolean(i&&r&&B&&!W),V=null!==g&&(v===g||H),G=Boolean(i&&r&&V&&!W),U=Boolean(i&&r&&V&&!W),Y=Boolean(R)&&!V,K=e=>{const t=Math.min(_,Math.max(0,e));c(t),x(null),C.current&&(C.current.scrollTop=0)},Q=()=>{const e=Number.parseInt(h.replace(/[,\s]/g,""),10);!Number.isFinite(e)||e<1?p(String(l+1)):K(e-1)},J=()=>{i&&It(i),$.refetch()},ee=()=>{x(null),b(null),c(0),p("1"),f(!0),t()},te=Boolean(o&&r),ne=Boolean(I),ae=e=>{const t=g===e.id,n=Boolean(e.claimed),a=n&&St(e.claimed.owner,o?.address);return(0,q.jsxs)(Xh,{type:"button",$selected:t,$claimed:n,$own:a,onClick:()=>x(t?null:e.id),"data-test":`index-row-${e.id}`,children:[(0,q.jsxs)(Kh,{children:[(0,q.jsx)(Qh,{title:e.short,children:e.short}),(0,q.jsxs)(Zh,{children:["ID: ",e.id]})]}),n?(0,q.jsxs)(Jh,{children:[a&&(0,q.jsx)(ep,{pill:!0,className:"p-2",$tone:"pink",children:"Yours"}),e.claimed.frozen?(0,q.jsx)(y.A,{pill:!0,bg:"dark",className:"p-2",children:"Frozen"}):(0,q.jsx)(ep,{pill:!0,className:"p-2",$tone:"yellow",children:"Claimed"})]}):(0,q.jsx)(ep,{pill:!0,className:"p-2",$tone:"cyan",children:"Available"})]},e.id)};return(0,q.jsxs)(Th,{show:e,onHide:ee,centered:!0,scrollable:!0,animation:!1,enforceFocus:!1,restoreFocus:!1,"data-test":"index-selector-modal",children:[(0,q.jsxs)(Lh,{children:[(0,q.jsx)(gs.A.Title,{children:"Select Account Index"}),(0,q.jsx)(_h,{onClick:ee,role:"button","aria-label":"Close","data-test":"index-selector-close"})]}),(0,q.jsx)(gs.A.Body,{children:(0,q.jsxs)(Dh,{children:[(0,q.jsxs)(Eh,{children:[(0,q.jsxs)(Rh,{children:[(0,q.jsxs)(Bh,{children:[(0,q.jsx)("strong",{children:"Indices"}),(0,q.jsx)(Hh,{title:E,children:E})]}),(0,q.jsxs)(Wh,{htmlFor:"only-available-indices",children:[(0,q.jsxs)(qh,{children:[(0,q.jsx)(Oh,{type:"checkbox",id:"only-available-indices",checked:m,onChange:e=>f(e.currentTarget.checked),"data-test":"only-available-checkbox"}),(0,q.jsx)(Vh,{"aria-hidden":"true"})]}),(0,q.jsx)("span",{children:"Hide unavailable"})]})]}),F&&ae(F),(0,q.jsx)(Gh,{ref:C,"data-test":"index-list",children:$.isLoading?(0,q.jsxs)(Uh,{children:[(0,q.jsx)(u.A,{size:"sm",animation:"border"}),(0,q.jsx)("span",{children:"Loading indices\u2026"})]}):$.error?(0,q.jsxs)(Uh,{children:[(0,q.jsx)("span",{children:"Failed to load indices."}),(0,q.jsx)(d.A,{size:"sm",variant:"outline-light",onClick:J,children:"Retry"})]}):0===D.length?(0,q.jsx)(Uh,{"data-empty":"true",children:(0,q.jsx)(Yh,{children:"No indices to show on this page."})}):D.map(ae)}),(0,q.jsxs)(tp,{"data-test":"index-pagination",children:[(0,q.jsxs)(np,{children:[(0,q.jsx)(ap,{type:"button",size:"sm",variant:"outline-light",disabled:0===l||W,onClick:()=>K(0),"data-test":"index-page-first","aria-label":"First page",children:(0,q.jsx)(j.FsX,{"aria-hidden":"true"})}),(0,q.jsx)(ap,{type:"button",size:"sm",variant:"outline-light",disabled:0===l||W,onClick:()=>K(l-1),"data-test":"index-page-prev","aria-label":"Previous page",children:(0,q.jsx)(j._Jj,{"aria-hidden":"true"})}),(0,q.jsx)(ap,{type:"button",size:"sm",variant:"outline-light",disabled:W||l>=_,onClick:()=>K(l+1),"data-test":"index-page-next","aria-label":"Next page",children:(0,q.jsx)(j.X6T,{"aria-hidden":"true"})}),(0,q.jsx)(ap,{type:"button",size:"sm",variant:"outline-light",disabled:W||l===_,onClick:()=>K(_),"data-test":"index-page-last","aria-label":"Last page",children:(0,q.jsx)(j.iXv,{"aria-hidden":"true"})})]}),(0,q.jsxs)(ip,{onSubmit:e=>{e.preventDefault(),Q()},children:[(0,q.jsx)(op,{htmlFor:"index-go-to-page",children:"Go to page:"}),(0,q.jsx)(rp,{id:"index-go-to-page",type:"text",inputMode:"numeric",pattern:"[0-9]*",value:h,disabled:W,onChange:e=>p(e.currentTarget.value),onBlur:Q,style:{width:`${Math.min(10,Math.max(3.75,.75*h.length+1.5))}rem`},"data-test":"index-page-input","aria-label":"Go to page number"})]})]})]}),(0,q.jsx)(sp,{children:ne&&I?(0,q.jsxs)(lp,{"data-test":"owned-frozen-index",children:[(0,q.jsx)(cp,{children:"Your frozen index"}),(0,q.jsx)(up,{title:I.short,children:I.short}),(0,q.jsxs)(dp,{children:["ID: ",I.index]}),(0,q.jsx)(hp,{children:"This index is permanently bound to your account."})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(pp,{"data-test":"selected-index-summary",children:null===g?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h6",{children:"No index selected"}),(0,q.jsx)("p",{children:"Pick an available index from the list to claim it."})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("h6",{children:(0,q.jsx)(fp,{children:Ct(g)})}),(0,q.jsxs)(mp,{children:["ID: ",g]}),R?(0,q.jsx)("p",{children:R.frozen?"This index is permanently frozen to its owner.":H?"You own this index. Freeze it to bind it permanently, or free it to release it.":"This index is already claimed by another account."}):(0,q.jsx)("p",{children:"Available to claim. Claiming reserves a deposit from your account."})]})}),!Y&&(0,q.jsxs)(q.Fragment,{children:[!te&&(0,q.jsx)(gp,{"data-test":"index-wallet-hint",children:"Connect a wallet to claim, freeze, or free an index."}),(0,q.jsxs)(vp,{children:[(0,q.jsx)(d.A,{variant:O?"secondary":"outline-secondary",disabled:!O||W,onClick:()=>{(async()=>{if(!i||null===g||!O)return;await Ui(function(e,t){return e.tx.Indices.claim({index:t})}(i,g),r,{label:`Claim index ${g}`,successText:`Index ${g} claimed`,onStatusChange:({status:e})=>{k("loading"===e),"success"===e&&(b(g),J(),n?.())}})})()},"data-test":"claim-index-button",children:w?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):"Claim"}),(0,q.jsx)(d.A,{variant:U?"danger":"outline-danger",disabled:!U||W,onClick:()=>{(async()=>{if(!i||null===g||!U)return;await Ui(function(e,t){return e.tx.Indices.free({index:t})}(i,g),r,{label:`Free index ${g}`,successText:`Index ${g} freed`,onStatusChange:({status:e})=>{P("loading"===e),"success"===e&&(b(null),J(),n?.())}})})()},"data-test":"free-index-button",children:S?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):"Free"}),(0,q.jsx)(d.A,{variant:G?"secondary":"outline-secondary",disabled:!G||W,onClick:()=>{(async()=>{if(!i||null===g||!G)return;await Ui(function(e,t){return e.tx.Indices.freeze({index:t})}(i,g),r,{label:`Freeze index ${g}`,successText:`Index ${g} frozen permanently`,onStatusChange:({status:e})=>{M("loading"===e),"success"===e&&(b(null),J(),n?.())}})})()},"data-test":"freeze-index-button",children:A?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):"Freeze"})]}),(0,q.jsxs)(bp,{"data-test":"index-deposit",children:[(0,q.jsxs)("span",{children:["Deposit required to claim:"," ",z.isLoading?(0,q.jsx)(u.A,{size:"sm",animation:"border"}):void 0!==z.data?(0,q.jsx)(Xi,{balance:z.data}):"\u2014"]}),(0,q.jsx)(Po.A,{trigger:"click",placement:"left",rootClose:!0,overlay:(0,q.jsx)(wp,{id:"index-process-popover",children:(0,q.jsx)(Ih.A.Body,{children:(0,q.jsxs)(jp,{"data-test":"index-process-hint",children:[(0,q.jsx)(kp,{children:"An account index is a short alias for your address. After you claim membership in the Society, you become the next Head; having an index gives the next candidates more tattoo design choices to choose from."}),(0,q.jsx)("strong",{children:"How it works"}),(0,q.jsxs)(Ap,{children:[(0,q.jsxs)("li",{children:[(0,q.jsx)("strong",{children:"1a. Claim"}),": Pick an available index. Locks a small deposit."]}),(0,q.jsxs)("li",{children:[(0,q.jsx)("strong",{children:"1b. Free"}),": Release a claimed-but-unfrozen index and get your deposit back."]}),(0,q.jsxs)("li",{children:[(0,q.jsx)("strong",{children:"2. Freeze"}),": Makes it permanent. Deposit is spent."]})]}),"If your account's balance ever drops to zero, an unfrozen index can be reassigned to someone else. Freeze it to keep it permanently."]})})}),children:(0,q.jsx)(yp,{type:"button","aria-label":"How claiming works","data-test":"index-process-help",children:(0,q.jsx)(j.CgP,{"aria-hidden":"true"})})})]})]})]})})]})})]})},Th=(0,l.Ay)(gs.A)`
  .modal-dialog {
    max-width: 920px;
    margin: 1.75rem auto;
    pointer-events: none;
  }

  .modal-content {
    display: flex;
    max-height: min(85vh, 85dvh);
    flex-direction: column;
    overflow: hidden;
    pointer-events: auto;
    background-color: ${e=>e.theme.colors.darkGrey};
    color: #e4e5e6;
  }

  .modal-body {
    display: flex;
    min-height: 0;
    flex: 1;
    flex-direction: column;
    padding: 0;
    overflow: hidden;
  }

  /* Match app tablet/mobile breakpoint used by Navbar / Explore */
  @media (max-width: 991.98px) {
    .modal-dialog {
      max-width: min(920px, calc(100vw - 24px));
      margin: 12px auto;
    }

    .modal-content {
      max-height: min(92vh, 92dvh);
    }
  }

  @media (max-width: 575.98px) {
    .modal-dialog {
      max-width: none;
      width: calc(100% - 16px);
      margin: 8px auto;
    }

    .modal-content {
      max-height: min(96vh, 96dvh);
      border-radius: 8px;
    }
  }
`,Lh=(0,l.Ay)(gs.A.Header)`
  display: flex;
  width: 100%;
  min-height: 52px;
  padding: 12px 16px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  .modal-title {
    margin-bottom: 0;
    font-size: 1.15rem;
  }

  @media (max-width: 575.98px) {
    min-height: 48px;
    padding: 10px 14px;

    .modal-title {
      font-size: 1.05rem;
    }
  }
`,_h=(0,l.Ay)(j.V2x)`
  flex-shrink: 0;
  margin-left: auto;
  padding: 4px;
  cursor: pointer;
  font-size: 1.15rem;
`,Dh=l.Ay.div`
  display: grid;
  min-height: 400px;
  flex: 1;
  grid-template-columns: minmax(0, 1.45fr) minmax(220px, 0.9fr);
  grid-template-rows: minmax(0, 1fr);

  @media (max-width: 991.98px) {
    min-height: 0;
    grid-template-columns: 1fr;
    /* List fills leftover space; actions size to content so nothing is clipped mid-card */
    grid-template-rows: minmax(0, 1fr) max-content;
  }
`,Eh=l.Ay.div`
  display: flex;
  min-height: 0;
  flex-direction: column;
  overflow: hidden;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  background: #3e454c;

  @media (max-width: 991.98px) {
    min-height: 0;
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
`,Rh=l.Ay.div`
  display: flex;
  padding: 12px 14px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 991.98px) {
    padding: 10px 12px;
    flex-wrap: wrap;
    gap: 8px 12px;
  }
`,Bh=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
`,Hh=l.Ay.span`
  min-width: 0;
  overflow: hidden;
  color: #9aa0a6;
  font-size: 0.85rem;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 575.98px) {
    width: 100%;
    font-size: 0.78rem;
  }
`,Wh=l.Ay.label`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: #cfd1d3;
  font-size: 0.88rem;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;

  @media (max-width: 575.98px) {
    font-size: 0.84rem;
  }
`,qh=l.Ay.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
`,Oh=l.Ay.input`
  width: 1.05rem;
  height: 1.05rem;
  margin: 0;
  appearance: none;
  border: 2px solid #9aa0a6;
  border-radius: 3px;
  background: #2b3035;
  cursor: pointer;

  &:checked {
    border-color: ${e=>e.theme.colors.primary};
    background-color: ${e=>e.theme.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
    outline-offset: 2px;
  }
`,Vh=(0,l.Ay)(j.CMH)`
  position: absolute;
  top: 50%;
  left: 50%;
  color: ${e=>e.theme.colors.white};
  font-size: 0.65rem;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%);

  ${Oh}:checked + & {
    opacity: 1;
  }
`,Gh=l.Ay.div`
  display: flex;
  min-height: 0;
  max-height: 48vh;
  flex: 1 1 auto;
  flex-direction: column;
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.25) transparent;
  /* Avoid a half-cut last row feeling “stuck” under the pager */
  scroll-padding-bottom: 4px;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
    background-color: rgba(255, 255, 255, 0.25);
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.4);
  }

  /* Let empty state fill height so the title can sit on the vertical center */
  &:has(> [data-empty='true']) {
    overflow: hidden;
  }

  @media (max-width: 991.98px) {
    max-height: none;
  }
`,Uh=l.Ay.div`
  display: flex;
  width: 100%;
  min-height: 100%;
  flex: 1 1 auto;
  padding: 20px 16px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: center;

  .btn-outline-light {
    border-color: rgba(255, 255, 255, 0.28);
    background: transparent;
    color: #e4e5e6;

    &:hover,
    &:focus,
    &:focus-visible,
    &:active {
      border-color: ${e=>e.theme.colors.primary} !important;
      background: rgba(230, 0, 122, 0.12) !important;
      color: #fff !important;
      box-shadow: none !important;
    }
  }

  @media (max-width: 575.98px) {
    padding: 16px 12px;
    gap: 12px;
  }
`,Yh=l.Ay.span`
  color: #e4e5e6;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;

  @media (max-width: 575.98px) {
    font-size: 1.05rem;
  }
`,Xh=l.Ay.button`
  display: flex;
  width: 100%;
  min-height: 44px;
  padding: 8px 12px 8px 11px;
  border: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  border-left: 2px solid
    ${e=>e.$selected?e.theme.colors.secondary:e.$own?e.theme.colors.primary:"transparent"};
  border-radius: 0;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${e=>e.$selected?"rgba(1, 255, 255, 0.1)":e.$own?"rgba(230, 0, 122, 0.1)":"transparent"};
  color: inherit;
  text-align: left;
  cursor: pointer;
  opacity: ${e=>!e.$claimed||e.$selected||e.$own?1:.85};
  transition: border-color 120ms ease, background-color 120ms ease;

  &:hover,
  &:focus-visible {
    border-left-color: ${e=>e.$own&&!e.$selected?e.theme.colors.primary:e.theme.colors.secondary} !important;
    background: ${e=>e.$own&&!e.$selected?"rgba(230, 0, 122, 0.14)":e.$selected?"rgba(1, 255, 255, 0.14)":"rgba(1, 255, 255, 0.06)"} !important;
    outline: none;
  }

  &:active {
    border-left-color: ${e=>e.$own&&!e.$selected?e.theme.colors.primary:e.theme.colors.secondary} !important;
    background: ${e=>e.$own&&!e.$selected?"rgba(230, 0, 122, 0.18)":"rgba(1, 255, 255, 0.12)"} !important;
  }

  @media (max-width: 575.98px) {
    min-height: 48px;
    padding: 8px 12px 8px 11px;
    gap: 8px;
  }
`,Kh=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
`,Qh=l.Ay.span`
  overflow: hidden;
  color: ${e=>e.theme.colors.white};
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 575.98px) {
    font-size: 0.98rem;
  }
`,Zh=l.Ay.span`
  overflow: hidden;
  margin-top: 1px;
  color: #9aa0a6;
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.15;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 575.98px) {
    font-size: 0.74rem;
  }
`,Jh=l.Ay.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
`,ep=(0,l.Ay)(y.A)`
  flex-shrink: 0;
  background-color: ${e=>"pink"===e.$tone?e.theme.colors.primary:"cyan"===e.$tone?e.theme.colors.secondary:"#ffc629"} !important;
  color: ${e=>"pink"===e.$tone?e.theme.colors.white:e.theme.colors.black} !important;
  white-space: nowrap;
`,tp=l.Ay.div`
  display: flex;
  z-index: 1;
  padding: 10px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  align-items: center;
  justify-content: space-between;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 8px;
  background: #3e454c;

  @media (max-width: 575.98px) {
    padding: 10px 8px;
    gap: 8px;
  }
`,np=l.Ay.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
`,ap=(0,l.Ay)(d.A)`
  display: inline-flex;
  min-width: 2.25rem;
  min-height: 2.25rem;
  padding: 0.25rem;
  border-color: rgba(255, 255, 255, 0.28) !important;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  background: transparent !important;
  color: #e4e5e6 !important;
  font-size: 0.78rem;
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;

  &:hover,
  &:focus,
  &:focus-visible {
    border-color: ${e=>e.theme.colors.primary} !important;
    background: rgba(230, 0, 122, 0.12) !important;
    color: #fff !important;
    box-shadow: none !important;
  }

  &:active,
  &:active:focus {
    border-color: ${e=>e.theme.colors.primary} !important;
    background: rgba(230, 0, 122, 0.2) !important;
    color: #fff !important;
    box-shadow: none !important;
  }

  &:disabled,
  &.disabled {
    border-color: rgba(255, 255, 255, 0.12) !important;
    background: transparent !important;
    color: rgba(255, 255, 255, 0.35) !important;
    opacity: 1;

    svg,
    svg * {
      color: rgba(255, 255, 255, 0.35) !important;
    }
  }

  @media (max-width: 575.98px) {
    min-width: 2.4rem;
    min-height: 2.4rem;
  }
`,ip=l.Ay.form`
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
  margin-left: auto;
`,op=l.Ay.label`
  margin: 0;
  color: #cfd1d3;
  font-size: 0.82rem;
  white-space: nowrap;
`,rp=l.Ay.input`
  box-sizing: border-box;
  min-width: 3.75rem;
  min-height: 1.85rem;
  padding: 0.25rem 0.55rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 4px;
  background: #2b3035;
  color: #fff;
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  text-align: center;

  &:focus {
    border-color: ${e=>e.theme.colors.primary};
    outline: none;
    box-shadow: 0 0 0 2px rgba(230, 0, 122, 0.25);
  }

  &:disabled {
    opacity: 0.6;
  }

  @media (max-width: 575.98px) {
    min-height: 1.9rem;
  }
`,sp=l.Ay.div`
  display: flex;
  min-width: 0;
  padding: 16px 14px;
  flex-direction: column;
  gap: 14px;
  overflow: visible;
  background: ${e=>e.theme.colors.darkGrey};

  @media (max-width: 991.98px) {
    flex-shrink: 0;
    padding: 14px 14px 16px;
    gap: 10px;
  }

  @media (max-width: 575.98px) {
    padding: 12px 12px 14px;
    gap: 8px;
  }
`,lp=l.Ay.div`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
  padding: 4px 0;
  overflow: visible;
`,cp=l.Ay.span`
  color: #9aa0a6;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,dp=l.Ay.span`
  color: #9aa0a6;
  font-size: 0.85rem;
  font-weight: 500;
`,up=l.Ay.span`
  max-width: 100%;
  color: ${e=>e.theme.colors.white};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: anywhere;
  word-break: break-word;

  @media (max-width: 575.98px) {
    font-size: 1.2rem;
  }
`,hp=l.Ay.p`
  margin: 8px 0 0;
  color: #b0b4b8;
  font-size: 0.88rem;
`,pp=l.Ay.div`
  h6 {
    margin: 0 0 8px;
    font-size: 1.15rem;
  }

  p {
    margin: 0;
    color: #b0b4b8;
    font-size: 0.9rem;
  }

  @media (max-width: 575.98px) {
    h6 {
      font-size: 1.05rem;
    }

    p {
      font-size: 0.85rem;
    }
  }
`,mp=l.Ay.div`
  margin: -4px 0 8px;
  color: #9aa0a6;
  font-size: 0.82rem;
  font-weight: 500;
`,fp=l.Ay.span`
  color: ${e=>e.theme.colors.white};
  font-size: 1.1rem;
  font-weight: 600;
  word-break: break-all;
`,gp=l.Ay.div`
  padding: 10px 12px;
  border: 1px solid rgba(255, 193, 7, 0.35);
  border-radius: 6px;
  background: rgba(255, 193, 7, 0.08);
  color: #ffe08a;
  font-size: 0.88rem;

  @media (max-width: 575.98px) {
    padding: 8px 10px;
    font-size: 0.82rem;
  }
`,xp="#00cfcf",vp=l.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  button {
    min-height: 44px;
  }

  .btn-secondary {
    &:hover,
    &:focus,
    &:focus-visible,
    &:active {
      background-color: ${xp} !important;
      border-color: ${xp} !important;
    }
  }

  .btn-outline-secondary,
  .btn-outline-danger {
    &:disabled,
    &.disabled {
      border-color: rgba(255, 255, 255, 0.12) !important;
      background: transparent !important;
      color: rgba(255, 255, 255, 0.35) !important;
      box-shadow: none !important;
      opacity: 1;
    }
  }

  @media (max-width: 575.98px) {
    flex-direction: row;
    gap: 8px;

    button {
      min-height: 48px;
      flex: 1;
    }
  }
`,bp=l.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #cfd1d3;
  font-size: 0.86rem;

  @media (max-width: 575.98px) {
    font-size: 0.8rem;
  }
`,yp=l.Ay.button`
  display: inline-flex;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: #9aa0a6;
  font-size: 1rem;
  line-height: 1;

  &:hover,
  &:focus-visible {
    color: ${e=>e.theme.colors.secondary};
    outline: none;
  }
`,wp=(0,l.Ay)(Ih.A)`
  --bs-popover-max-width: 300px;
  --bs-popover-bg: ${e=>e.theme.colors.darkGrey};
  --bs-popover-border-color: rgba(255, 255, 255, 0.12);
  --bs-popover-body-color: #e4e5e6;
  --bs-popover-body-padding-x: 14px;
  --bs-popover-body-padding-y: 12px;
`,jp=l.Ay.div`
  color: #9aa0a6;
  font-size: 0.8rem;
  line-height: 1.4;

  strong {
    color: #cfd1d3;
  }
`,kp=l.Ay.p`
  margin: 0 0 10px;
  color: #cfd1d3;
`,Ap=l.Ay.ol`
  margin: 6px 0 6px;
  padding-left: 0;
  list-style: none;

  li {
    margin-bottom: 4px;
  }
`,Mp=({level:e,current:t})=>(0,q.jsxs)(Sp,{children:[(0,q.jsxs)(y.A,{pill:!0,bg:"secondary",text:"dark",children:["Step ",Na(e),"defender"===e&&" \xb7 Challenge"]}),(0,q.jsx)(ki,{level:e,current:t}),(0,q.jsx)("h2",{children:Ta[e].name})]}),Sp=l.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px;
  border-radius: 12px;
  background: ${e=>e.theme.colors.black};
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  min-height: 280px;
`,Pp={bid:{label:"Submit a Bid",to:"/explore/bidders"},unbid:{label:"Remove Bid"},proof:{label:"Submit Proof of Ink",to:"/explore/poi/submit"},claim:{label:"Claim Membership"},vote:{label:"Vote on Candidates",to:"/explore/candidates"},defenderVote:{label:"Vote on the Defender",to:"/explore/members"},vouch:{label:"Vouch for someone",to:"/explore/bidders"},payouts:{label:"View Payouts",to:"/explore/payouts"}},Cp=({level:e,state:t,onConnect:n})=>{const{api:i}=X(),{txCreator:r}=ai(),{search:l}=(0,o.zy)(),c=new URLSearchParams(l);c.set("claim","true");const[u,h]=(0,a.useState)(!1),p=({status:e})=>h("loading"===e);return(0,q.jsxs)($p,{"aria-labelledby":"profile-actions-title",children:[(0,q.jsxs)("div",{className:"d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3",children:[(0,q.jsx)("h2",{id:"profile-actions-title",className:"h4 mb-0",children:"Actions"}),(0,q.jsx)(Ii,{to:"/guide",className:"btn btn-sm btn-outline-light",children:"Learn More"})]}),(0,q.jsx)("p",{children:Ta[e].description}),!t.connected&&(0,q.jsx)(d.A,{onClick:n,className:"mb-3",children:"Connect Wallet"}),t.connected&&e!==t.level&&(0,q.jsx)("p",{className:"small",children:"Previewing this stage. Actions are available only at your current level."}),(0,q.jsx)(zp,{children:Ta[e].actions.map(n=>{const{label:a,to:o}=Pp[n],s=!u&&La(n,e,t);return(0,q.jsx)("li",{children:o&&s?(0,q.jsx)(Ii,{to:o,className:"btn btn-outline-secondary",children:a}):(0,q.jsx)(d.A,{variant:"outline-secondary",disabled:!s,"aria-busy":u,"data-test":"claim"===n?"claim-membership-button":void 0,onClick:()=>{(async n=>{i&&!u&&La(n,e,t)&&await Ui("claim"===n?i.tx.Society.claim_membership():i.tx.Society.unbid(),r,"claim"===n?{label:"Claim membership",successText:"Claim request sent",onStatusChange:p}:{label:"Remove bid",successText:"Bid removed. You are Human again",onStatusChange:p})})(n)},children:a})},n)})}),"candidate"===e&&(0,q.jsxs)(q.Fragment,{children:[t.isClaimPeriod&&(0,q.jsx)("h5",{className:"mt-3",children:"It's claim time!"}),(0,q.jsx)("p",{className:"small mt-3 mb-1",children:t.isClaimPeriod?"If you were approved, you can claim your membership.":"Claim membership becomes available after the voting period."}),(0,q.jsx)(Ii,{to:"/explore/poi/rules",children:"Proof of Ink rules"})," and ",(0,q.jsx)(Ii,{to:"/explore/poi/gallery",children:"Proof of Ink gallery"}),!t.isClaimPeriod&&(0,q.jsx)(s.N_,{to:{pathname:"/profile",search:c.toString()},className:"d-block mt-2",children:"I've already submitted Proof of Ink"})]}),"bidder"===e&&(0,q.jsx)(Ii,{to:"/explore/bidders",className:"d-inline-block mt-3",children:"Check Bids"}),"bidder"===e&&t.connected&&e===t.level&&!t.hasDepositBid&&(0,q.jsx)("p",{className:"small mt-3 mb-0",children:"Your voucher manages this bid. Only the voucher can withdraw it."}),"defender"===e&&(0,q.jsx)("p",{className:"small mt-3 mb-0",children:"Defenders are selected automatically. Members decide whether your membership continues."})]})},$p=l.Ay.section`
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 12px;
  padding: 24px;
`,zp=l.Ay.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
`;function Ip(e){var t;return`wallet-${(t=e,t.toLowerCase().replace(/[.\s]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")).replace(/-js$/,"")}`}function Np(e){return"pending"===e.status?"signing"===e.stage?"tx-signing":"tx-pending":`tx-${e.status}`}const Fp=Number("2");function Tp(e){return"ethereum"!==e.type}function Lp({show:e,setShow:t}){const{activeAccount:n,setActiveAccount:i}=ai(),[o,r]=(0,a.useState)(void 0),[s,l]=(0,a.useState)(void 0);return(0,a.useEffect)(()=>{if(!e||!n)return;const t=Wa.find(e=>e.title===n.wallet?.title);l(t)},[n,e]),(0,a.useEffect)(()=>{if(!s)return void r(void 0);let e=!1;return s.getAccounts().then(t=>{e||r(function(e){return e.filter(Tp).map(e=>({...e,address:At(e.address,Fp)}))}(t))}).catch(t=>{e||(Xa.message("error","Could not load wallet accounts",{detail:t instanceof Error?t.message:String(t),id:"wallet-accounts"}),r([]))}),()=>{e=!0}},[s]),(0,a.useEffect)(()=>{e||(l(void 0),r(void 0))},[e]),(0,q.jsx)(q.Fragment,{children:(0,q.jsxs)(Dp,{show:e,onHide:()=>t(!1),centered:!0,scrollable:!0,animation:!1,enforceFocus:!1,restoreFocus:!1,"data-test":"wallet-modal",children:[(0,q.jsxs)(Ep,{className:"px-4",children:[(0,q.jsx)(gs.A.Title,{children:s?"Accounts":"Wallets"}),(0,q.jsx)(Rp,{onClick:()=>t(!1),role:"button","aria-label":"Close","data-test":"wallet-modal-close"})]}),(0,q.jsxs)(gs.A.Body,{children:[!s&&Wa.map(e=>(0,q.jsx)(_p,{wallet:e,setSelectedWallet:l},e.title)),s&&o&&o.map(e=>(0,q.jsxs)(Hp,{onClick:()=>(e=>{t(!1),i(e)})(e),"data-test":"account-switcher",children:[(0,q.jsx)(Lt.A,{xs:2,children:(0,q.jsx)(Ie,{value:e.address,size:42,theme:"polkadot"})}),(0,q.jsxs)(Lt.A,{xs:10,children:[(0,q.jsxs)("div",{className:"d-flex justify-content-start align-items-center",children:[(0,q.jsx)("span",{children:e.name}),n&&n.address===e.address&&(0,q.jsx)(j.cxC,{className:"ms-2"})]}),(0,q.jsx)(qp,{className:"text-start mb-1",children:e.address})]})]},e.address)),s&&0===o?.length&&(0,q.jsx)("div",{className:"text-center mt-3",children:(0,q.jsx)("p",{children:"No accounts connected"})})]}),(0,q.jsx)(gs.A.Footer,{style:{borderTop:"0px"},children:(0,q.jsxs)(Tt.A,{className:"d-flex w-100 align-items-center justify-content-between",children:[(0,q.jsxs)(Lt.A,{className:"d-flex align-items-center justify-content-start",onClick:()=>{t(!1),i(void 0),l(void 0),r(void 0)},role:"button","data-test":"disconnect-button",children:["Disconnect ",(0,q.jsx)(j.e9S,{className:"mx-2"})]}),s&&(0,q.jsxs)(Lt.A,{className:"d-flex align-items-center justify-content-end",onClick:()=>{l(void 0),r(void 0)},role:"button",children:[(0,q.jsx)(Bp,{src:s.logo.src,alt:s.logo.alt,size:30}),(0,q.jsx)("div",{children:s.title}),(0,q.jsx)(j._Jj,{className:"mx-2"})]})]})})]})})}const _p=({wallet:e,setSelectedWallet:t})=>(0,q.jsxs)(Wp,{onClick:()=>async function(e,t){if(e.installed)try{await e.enable("Kusama Society"),t(e)}catch(n){Xa.message("error","Could not connect wallet",{detail:n instanceof Error?n.message:String(n),id:"wallet-connect"})}else window.open(e.installUrl,"_blank")}(e,t),"data-test":Ip(e.title),children:[(0,q.jsx)(Bp,{src:e.logo.src,alt:e.logo.alt}),(0,q.jsx)("div",{children:e.title}),(0,q.jsx)("div",{className:"ms-auto",children:e.installed?(0,q.jsxs)("label",{children:["Use ",(0,q.jsx)(j.X6T,{className:"ms-2"})]}):(0,q.jsxs)("label",{children:["Install ",(0,q.jsx)(j.WCW,{className:"ms-2"})]})})]}),Dp=(0,l.Ay)(gs.A)`
  .modal-dialog {
    pointer-events: none;
  }

  .modal-content {
    pointer-events: auto;
    max-height: 65vh;
    background-color: ${e=>e.theme.colors.darkGrey};

    .modal-body {
      background-color: #3e454c;
      padding: 0;
      margin: 0;
    }
  }
`,Ep=(0,l.Ay)(gs.A.Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border-bottom: 0;

  .modal-title {
    margin-bottom: 0;
  }
`,Rp=(0,l.Ay)(j.V2x)`
  cursor: pointer;
  flex-shrink: 0;
  margin-left: auto;
`,Bp=l.Ay.img`
  width: ${e=>e.size?`${e.size}px`:"50px"};
  height: ${e=>e.size?`${e.size}px`:"50px"};
  margin-right: 15px;
`,Hp=l.Ay.div`
  display: flex;
  align-items: center;
  padding-block: 1rem;
  padding-inline: 5%;
  cursor: pointer;
  color: ${e=>e.theme.colors.primary} !important;

  &:hover {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
`,Wp=l.Ay.div`
  display: flex;
  align-items: center;
  padding-block: 1rem;
  padding-inline: 2rem;
  cursor: pointer;
  color: ${e=>e.theme.colors.primary} !important;

  &:hover {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
`,qp=l.Ay.div`
  color: ${e=>e.theme.colors.secondary};
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Op=()=>{const e=function(){const{account:e,level:t,member:n,error:a,loading:i,bids:r,info:s}=fi(),l=e.activeAccount?.address,{search:c}=(0,o.zy)(),{state:d}=X(),u=mi(),{votingPeriod:h,claimPeriod:p}=pi(),m=void 0!==u&&null!==u&&h>0&&p>0,f=m&&ui(h,p,u),g={level:t,connected:Boolean(l),ready:!i&&!a&&d===O.ready,canSign:Boolean(e.txCreator)&&!e.isSignerLoading,isClaimPeriod:"true"===new URLSearchParams(c).get("claim")||m&&!f,isVotingPeriod:f,hasDepositBid:Boolean(r.data?.some(e=>St(e.who,l)&&"Deposit"===e.kind.type)),hasDefender:Boolean(s.data?.defender)};return{activeAccount:e.activeAccount,level:t,loading:i,error:a,member:n,actionState:g}}(),t=`${e.activeAccount?.address??"disconnected"}:${e.level}`;return(0,q.jsx)(Vp,{profile:e},t)},Vp=({profile:e})=>{const{activeAccount:t,level:n,loading:i,error:o,member:r,actionState:s}=e,[l,u]=(0,a.useState)(n),[h,p]=(0,a.useState)(!1),[m,f]=(0,a.useState)(!1),[g,x]=(0,a.useState)(!1),{api:v}=X(),b=Z(()=>v&&t?Ft(v,t.address):void 0,[v,t?.address]),w=Na(l)-1,k="defender"===l?"cyborg":Ia[w-1],A=t&&!o?n:void 0,M=e=>(0,q.jsxs)(em,{type:"button",$selected:l===e,"aria-pressed":l===e,"aria-current":A===e?"step":void 0,onClick:()=>u(e),children:[(0,q.jsx)(ki,{level:e,current:A===e,thumbnail:!0}),(0,q.jsx)("span",{className:"small",children:"defender"===e?"Side path":`Step ${Na(e)}`}),(0,q.jsx)("strong",{children:Ta[e].name}),A===e&&(0,q.jsx)("span",{className:"small",children:"You are here"})]});return(0,q.jsxs)(Gp,{as:"main",children:[(0,q.jsx)(Up,{children:"Profile"}),!t&&(0,q.jsx)(c.A,{variant:"secondary",children:"Connect a wallet to see your status and available actions. You can explore every stage below."}),o&&(0,q.jsxs)(c.A,{variant:"danger",children:["Unable to load your Society status: ",o.message,". Actions are disabled until the connection recovers."]}),i&&!o?(0,q.jsx)(Ht,{}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(Yp,{children:[(0,q.jsxs)(Xp,{children:[(0,q.jsx)(Mp,{level:l,current:A===l}),(0,q.jsx)(Ii,{to:"/explore/poi/gallery",className:"btn btn-outline-light w-100 mt-3",children:"View Gallery"})]}),(0,q.jsxs)(Kp,{children:[(0,q.jsxs)("dl",{children:[(0,q.jsx)("dt",{children:"Identity"}),(0,q.jsxs)("dd",{className:"identity",children:[t?(0,q.jsx)(me,{accountId:t.address}):"No wallet connected",t&&(0,q.jsx)(y.A,{bg:"cyborg"===n?"primary":"secondary",text:"cyborg"===n?"light":"dark",children:Ta[n].name}),r&&(0,q.jsxs)(y.A,{bg:"danger",children:["Strikes: ",r.strikes]})]}),(0,q.jsx)("dt",{children:"Index"}),(0,q.jsxs)("dd",{className:"d-flex align-items-center gap-3 flex-wrap",children:[(0,q.jsx)("span",{children:t?b.isLoading?"Loading\u2026":b.error?"Unavailable":b.data??"Not set":"\u2014"}),t&&(0,q.jsx)(d.A,{size:"sm",variant:"outline-light",onClick:()=>{v&&It(v),f(!0)},children:"Set Index"})]}),(0,q.jsx)("dt",{children:"Address"}),(0,q.jsx)("dd",{children:t?(0,q.jsxs)(Qp,{children:[(0,q.jsx)(Ie,{value:t.address,size:32,theme:"polkadot"}),(0,q.jsx)("span",{children:t.address}),(0,q.jsx)(d.A,{size:"sm",variant:"outline-secondary","aria-label":g?"Address copied":"Copy address",onClick:()=>{(async()=>{if(t)try{await navigator.clipboard.writeText(t.address),x(!0)}catch{Xa.message("error","Could not copy the address",{detail:"Select and copy it below.",id:"copy-profile-address"})}})()},children:g?(0,q.jsx)(j.CMH,{}):(0,q.jsx)(j.paH,{})})]}):"\u2014"})]}),(0,q.jsx)(Cp,{level:l,state:s,onConnect:()=>p(!0)})]})]}),(0,q.jsxs)(Zp,{"aria-labelledby":"journey-title",children:[(0,q.jsxs)("div",{className:"d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4",children:[(0,q.jsx)("h2",{id:"journey-title",className:"h4 mb-0",children:"Your Journey"}),t&&l!==n&&(0,q.jsx)(d.A,{variant:"outline-secondary",size:"sm",onClick:()=>u(n),children:"Back to my level"})]}),(0,q.jsx)(Jp,{"aria-label":"Journey levels",children:Ia.map(e=>(0,q.jsxs)("li",{children:[M(e),"cyborg"===e&&(0,q.jsx)(tm,{children:M("defender")})]},e))}),(0,q.jsxs)("div",{className:"d-flex justify-content-between gap-3 mt-3",children:[(0,q.jsx)(d.A,{variant:"outline-light",disabled:0===w,onClick:()=>u(k),children:"Previous level"}),(0,q.jsx)(d.A,{variant:"outline-light",disabled:w===Ia.length-1,onClick:()=>u(Ia[w+1]),children:"Next level"})]})]})]}),(0,q.jsx)(Lp,{show:h,setShow:p}),m&&(0,q.jsx)(Fh,{show:m,onHide:()=>{f(!1),b.refetch()},onIndexChange:b.refetch})]})},Gp=l.Ay.main`
  width: 100%;
  max-width: 1248px;
  margin-inline: auto;
  padding: 40px 24px 64px;
  @media (max-width: 575px) { padding: 24px 16px 40px; }
`,Up=l.Ay.h1`
  text-transform: uppercase;
  font-size: 40px;
  border-bottom: 2px solid ${e=>e.theme.colors.lightGrey};
  padding-bottom: 16px;
  margin-bottom: 40px;
`,Yp=l.Ay.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px;
  @media (max-width: 767px) { grid-template-columns: 1fr; gap: 24px; }
`,Xp=l.Ay.div`
  min-width: 0;
  @media (max-width: 767px) { width: min(100%, 320px); margin-inline: auto; }
`,Kp=l.Ay.div`
  min-width: 0;
  dt { font-weight: 400; color: ${e=>e.theme.colors.grey}; margin-bottom: 4px; }
  dd { margin-bottom: 24px; }
  .identity { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 24px; }
  .identity > div { min-width: 0; overflow-wrap: anywhere; }
  .identity .badge { font-size: 12px; }
`,Qp=l.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  > span { overflow-wrap: anywhere; min-width: 0; }
  > :first-child, > button { flex-shrink: 0; }
`,Zp=l.Ay.section`
  margin-top: 48px;
`,Jp=l.Ay.ol`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
  li { display: grid; grid-template-rows: subgrid; grid-row: span 2; }
  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 8px;
    li { display: block; grid-row: auto; }
  }
`,em=l.Ay.button`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 8px;
  border-radius: 12px;
  color: ${e=>e.theme.colors.white};
  border: 1px solid ${e=>e.$selected?e.theme.colors.secondary:e.theme.colors.lightGrey};
  background: ${e=>e.$selected?e.theme.colors.darkGrey:"transparent"};
  @media (max-width: 767px) {
    --thumbnail: 44px;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 10px;
    padding: 10px;
    strong { margin-right: auto; }
    &[aria-current='step'] span:last-child { margin-left: auto; }
  }
  &[aria-current='step'] strong { color: ${e=>e.theme.colors.secondary}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.colors.secondary}; outline-offset: 3px; }
`,tm=l.Ay.div`
  position: relative;
  padding-left: 20px;
  &::before {
    content: '';
    position: absolute;
    left: 6px;
    top: -12px;
    width: 14px;
    height: calc(50% + 12px);
    border: dashed ${e=>e.theme.colors.secondary};
    border-width: 0 0 1px 1px;
    border-radius: 0 0 0 10px;
  }
  ${em} {
    --thumbnail: 42px;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    padding: 8px;
    column-gap: 8px;
  }
  @media (max-width: 767px) {
    margin-top: 10px;
    ${em} { justify-content: flex-start; }
  }
`,nm=n.p+"static/media/discord-logo.023684f9.svg",am=n.p+"static/media/element-logo.9a5a405c.svg",im=n.p+"static/media/twitter-logo.7a9247c3.svg",om=()=>(0,q.jsxs)("div",{className:"me-1",children:[(0,q.jsx)(vi,{href:"https://kusa.ma/discord",children:(0,q.jsx)("img",{src:nm,alt:"Discord Logo"})}),"\xa0",(0,q.jsx)(vi,{href:"https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io",children:(0,q.jsx)("img",{src:am,alt:"Element Logo"})}),"\xa0",(0,q.jsx)(vi,{href:"https://twitter.com/kusamanetwork",children:(0,q.jsx)("img",{src:im,alt:"Twitter Logo",style:{color:"red"}})})]}),rm=n.p+"static/media/map-icon.95057c80.svg",sm=()=>{const{level:e,account:t,loading:n,error:a}=fi();return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(cm,{children:(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Lt.A,{children:n?(0,q.jsx)(Ht,{}):(0,q.jsx)(Mp,{level:e,current:Boolean(t.activeAccount&&!a)})})})}),(0,q.jsxs)(lm,{children:[(0,q.jsx)(Tt.A,{className:"mb-5",children:(0,q.jsx)(Lt.A,{children:(0,q.jsx)(y.A,{pill:!0,children:"WALLET CONNECTED"})})}),(0,q.jsx)(Tt.A,{className:"mb-5",children:(0,q.jsx)(Lt.A,{children:(0,q.jsx)("h1",{children:"Welcome, Human."})})}),(0,q.jsxs)(Tt.A,{children:[(0,q.jsxs)(Lt.A,{children:[(0,q.jsx)("h4",{children:"JOIN THE LOUNGE"}),(0,q.jsx)("p",{children:"Meet other Cyborgs."})]}),(0,q.jsxs)(Lt.A,{children:[(0,q.jsx)("h4",{children:"CHECK THE GAME GUIDE"}),(0,q.jsx)("p",{children:"Learn how to become a Cyborg."})]})]}),(0,q.jsxs)(Tt.A,{className:"mb-5",children:[(0,q.jsx)(Lt.A,{children:(0,q.jsx)(om,{})}),(0,q.jsx)(Lt.A,{children:(0,q.jsxs)(Ii,{to:"/guide",className:"btn btn-outline-secondary",role:"button",children:["Cyborg Guide \xa0\xa0",(0,q.jsx)("span",{className:"btn-label",children:(0,q.jsx)("img",{src:rm,alt:"Map Icon"})})]})})]}),(0,q.jsx)(Tt.A,{children:(0,q.jsx)(Lt.A,{children:(0,q.jsx)(Ii,{to:"/journey",className:"btn btn-primary",role:"button",children:"Begin Journey"})})})]})]})},lm=(0,l.Ay)(yt.A)`
  position: absolute;
  width: min(564px, calc(100% - 24px));
  min-height: 492px;
  border-radius: 12px;
  background: rgba(52, 58, 64, 0.5);
  text-align: center;

  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  padding: 59px;

  @media (max-width: 575.98px) {
    position: relative;
    top: auto;
    left: auto;
    margin: 24px auto;
    padding: 24px 16px;
    transform: none;

    .col {
      min-width: 0;
    }
  }
`,cm=(0,l.Ay)(yt.A)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  .col { min-width: 0; }
`,dm=()=>{const[e,t]=(0,a.useState)("");return(0,a.useEffect)(()=>{let e=!1;return fetch("/wiki/Cyborg-Guide.md").then(e=>e.text()).then(n=>{e||t(n)}).catch(t=>{e||console.error("Error fetching wiki content:",t)}),()=>{e=!0}},[]),(0,q.jsx)(um,{children:(0,q.jsxs)(hm,{children:[(0,q.jsx)(pm,{children:(0,q.jsx)("h1",{children:"Wiki"})}),(0,q.jsx)(mm,{src:dh,alt:"","aria-hidden":"true"}),(0,q.jsx)(fm,{children:(0,q.jsx)(zs,{markdownText:e})})]})})},um=l.Ay.main`
  min-height: calc(100vh - 64px);
  overflow-x: clip;
  background: #212529;

  @media (max-width: 991.98px) {
    min-height: calc(100vh - 56px);
  }
`,hm=l.Ay.div`
  position: relative;
  width: calc(100% - 48px);
  max-width: 1020px;
  margin: 0 auto;
  padding: 72px 0 96px;

  @media (max-width: 767.98px) {
    width: auto;
    margin: 0;
    padding: 52px 18px 72px;
  }
`,pm=l.Ay.header`
  position: relative;
  z-index: 2;
  padding-bottom: 16px;
  border-bottom: 2px solid #454a4f;
  margin-bottom: 40px;

  h1 {
    margin: 0;
    color: #fff;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.15;
    text-transform: uppercase;
  }

  @media (max-width: 767.98px) {
    padding-bottom: 20px;
    margin-bottom: 20px;
    text-align: center;
  }
`,mm=l.Ay.img`
  position: fixed;
  z-index: 0;
  top: clamp(220px, 32vh, 320px);
  right: max(calc((100vw - 1020px) / 2 - 210px), -210px);
  width: 500px;
  height: 500px;
  object-fit: contain;
  pointer-events: none;
  user-select: none;

  @media (max-width: 767.98px) {
    top: clamp(180px, 30vh, 250px);
    right: -82px;
    width: 390px;
    height: 390px;
    opacity: 0.28;
  }
`,fm=l.Ay.article`
  position: relative;
  z-index: 1;
  width: min(100%, 660px);
  min-width: 0;
  color: #d2d4d5;
  font-size: 16px;
  line-height: 1.5;

  p,
  li,
  details {
    color: #d2d4d5;
  }

  p {
    margin: 0 0 22px;
  }

  h1 {
    margin: 38px 0 12px;
    color: #fff;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.2;
  }

  ul,
  ol {
    margin: 0 0 24px;
    padding-left: 22px;
  }

  li::marker {
    color: #01ffff;
  }

  a {
    color: #01ffff;
    text-decoration: none;
    overflow-wrap: anywhere;

    &:hover,
    &:focus-visible {
      color: #fff;
      text-decoration: underline;
    }
  }

  strong {
    color: #fff;
    font-weight: 700;
  }

  > div > ul:first-child {
    margin-bottom: 48px;

    li {
      margin-bottom: 2px;
    }
  }

  h1[id='faq'] {
    margin-bottom: 4px;
  }

  details {
    border-bottom: 1px solid #a4a9ad;
    line-height: 1.5;
  }

  summary {
    position: relative;
    display: flex;
    min-height: 42px;
    padding: 10px 30px 10px 0;
    align-items: center;
    color: #01ffff;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      position: absolute;
      top: 14px;
      right: 5px;
      width: 9px;
      height: 9px;
      border-right: 2px solid #fff;
      border-bottom: 2px solid #fff;
      content: '';
      transform: rotate(45deg);
      transition: transform 140ms ease, top 140ms ease;
    }

    b {
      color: inherit;
    }
  }

  details[open] {
    padding-bottom: 12px;

    summary::after {
      top: 18px;
      transform: rotate(225deg);
    }
  }

  h1[id='links'] + ul {
    margin-bottom: 0;
  }

  @media (max-width: 767.98px) {
    width: 100%;
    font-size: 16px;
    line-height: 1.52;
    text-shadow: 1px 1px 2px #000;

    h1 {
      margin-top: 36px;
      font-size: 28px;
    }

    > div > ul:first-child {
      margin-bottom: 52px;
    }

    details {
      font-size: 14px;
      text-shadow: none;
    }

    summary {
      min-height: 44px;
      padding-top: 10px;
      padding-bottom: 10px;
    }
  }
`;var gm=n(8347);const xm=({activeAccount:e})=>{const{level:t,isLevelLoading:n}=ai(),{state:a}=X(),i=a!==O.ready||n;return(0,q.jsxs)("div",{className:"d-flex align-items-center",role:"button",children:[(0,q.jsx)("div",{className:"align-top d-inline-block me-2",children:(0,q.jsx)(Ie,{value:e.address,size:26,theme:"polkadot"})}),(0,q.jsxs)("label",{style:{fontSize:"10px",cursor:"pointer",lineHeight:"15px"},children:[(0,q.jsx)(ym,{className:"text-start",children:se(e.name||"",20)}),(0,q.jsx)(bm,{"data-test":"account-balance",children:i?(0,q.jsx)(u.A,{animation:"border",variant:"primary",size:"sm",style:{width:12,height:12,borderWidth:2}}):(0,q.jsx)("label",{"data-test":"account-level",children:t.toUpperCase()})})]}),(0,q.jsx)(j.Vr3,{className:"ms-2"})]})},vm=()=>{const{activeAccount:e,isSignerLoading:t}=ai();return!e||t?(0,q.jsx)(u.A,{animation:"border",variant:"primary"}):(0,q.jsx)(xm,{activeAccount:e})},bm=l.Ay.div`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  label {
    color: ${e=>e.theme.colors.white};
    font-weight: 600;
    cursor: pointer;
  }
`,ym=l.Ay.div`
  color: ${e=>e.theme.colors.white};
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.5px;
`,wm="connection",jm=e=>{try{return e?new URL(e).host:"the provider"}catch{return"the provider"}};const km={};new Set;const Am=()=>km;var Mm=n(398);const Sm=(0,l.I4)(Mm.A.Menu)`
  background-color: ${e=>e.theme.colors.darkGrey};

  & a,
  & span {
    display: flex;
    align-items: center;
    text-decoration: none;

    & svg {
      margin-right: 5px;
    }
  }

  & a,
  & a:link,
  & a:visited,
  & span {
    color: ${e=>e.theme.colors.white};
  }

  & a:hover,
  & a:active {
    color: ${e=>e.theme.colors.darkGrey};
    & svg {
      flex-shrink: 0;

      & path {
        fill: ${e=>e.theme.colors.black};
      }
    }
  }
`,Pm={connecting:"#ffc107",ready:"#28a745",offline:"#dc3545"},Cm={connecting:"Connecting\u2026",ready:"Kusama",offline:"Offline \xb7 retrying"},$m={connecting:"Connecting",ready:"Connected",offline:"Not responding. Pick another provider below."},zm=_.filter(e=>!e.dev),Im=_.filter(e=>e.dev),Nm=({items:e,active:t})=>{const[n,i]=(0,a.useState)(""),o=new URL(window.location.href);return e.map(({name:e,url:a})=>a===t?(0,q.jsxs)(Mm.A.ItemText,{"aria-current":"true",children:[(0,q.jsx)(j.cxC,{size:14}),e]},a):(o.searchParams.set("rpc",a),(0,q.jsxs)(Mm.A.Item,{href:o.toString(),onMouseEnter:()=>i(a),onMouseLeave:()=>i(""),children:[n===a?(0,q.jsx)(j.cxC,{size:14}):(0,q.jsx)(j.Qp1,{size:14}),e]},a)))},Fm=({view:e})=>{const t=_.find(({url:t})=>t===e.provider)?.name??e.provider??"\u2014";return(0,q.jsxs)(Mm.A,{align:"end",children:[(0,q.jsxs)(Tm,{variant:"link",$phase:e.phase,"data-test":"network-menu","aria-label":`Network: ${Cm[e.phase]}. Change RPC provider`,children:[(0,q.jsx)("i",{className:"dot","aria-hidden":"true"}),(0,q.jsx)("span",{className:"label",children:Cm[e.phase]})]}),(0,q.jsxs)(Lm,{children:[(0,q.jsx)(Mm.A.Header,{children:"Kusama Asset Hub"}),(0,q.jsxs)(_m,{"data-test":"network-status",children:[(0,q.jsx)("dt",{children:"Status"}),(0,q.jsx)("dd",{style:{color:"ready"===e.phase?void 0:Pm[e.phase]},children:$m[e.phase]}),(0,q.jsx)("dt",{children:"Provider"}),(0,q.jsx)("dd",{children:t}),e.block&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("dt",{children:"Finalized block"}),(0,q.jsxs)("dd",{children:["#",e.block.toLocaleString("en-US")]})]})]}),(0,q.jsx)(Mm.A.Divider,{}),(0,q.jsx)(Mm.A.Header,{children:"RPC providers"}),(0,q.jsx)(Nm,{items:zm,active:e.provider}),Im.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Mm.A.Divider,{}),(0,q.jsx)(Nm,{items:Im,active:e.provider})]})]})]})},Tm=(0,l.Ay)(Mm.A.Toggle)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid ${({$phase:e})=>"ready"===e?"#495057":Pm[e]};
  background: #23272b;
  color: #fff;
  font-size: 0.9rem;
  white-space: nowrap;
  text-decoration: none;

  &::after {
    display: none;
  }

  &:hover,
  &:focus-visible,
  &:active,
  &.show {
    border-color: ${({$phase:e})=>"ready"===e?"#adb5bd":Pm[e]} !important;
    background: #2f343a !important;
    color: #fff !important;
    box-shadow: none !important;
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({$phase:e})=>Pm[e]};
    animation: ${({$phase:e})=>"connecting"===e?"network-pulse 1.2s infinite":"none"};
  }

  @keyframes network-pulse {
    50% {
      opacity: 0.3;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .dot {
      animation: none;
    }
  }

  @media (max-width: 575.98px) {
    width: 38px;
    padding: 0;
    justify-content: center;

    .label {
      display: none;
    }
  }
`,Lm=(0,l.Ay)(Sm)`
  min-width: 260px;

  .dropdown-header {
    color: #adb5bd;
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`,_m=l.Ay.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
  margin: 0;
  padding: 2px 16px 6px;
  font-size: 0.82rem;

  dt {
    color: #adb5bd;
    font-weight: 400;
  }

  dd {
    margin: 0;
    color: #fff;
    font-weight: 600;
    text-align: right;
  }
`,Dm={pending:"#E6007A",success:"#28a745",error:"#dc3545",unknown:"#ffc107",info:"#adb5bd"},Em=({status:e})=>{const t=Dm[e];if("pending"===e)return(0,q.jsx)(u.A,{size:"sm",animation:"border",style:{color:t,width:16,height:16}});const n="success"===e?j.CMH:"error"===e?j.bT0:"unknown"===e?j.qQC:j.sv1;return(0,q.jsx)(n,{"aria-hidden":"true",style:{color:t}})},Rm=["signing","submitted","inBlock","finalized"],Bm=[{key:"signing",label:"Sign"},{key:"submitted",label:"In block"},{key:"inBlock",label:"Finalized"}],Hm=({entry:e})=>{if("tx"!==e.kind||!e.stage)return null;const t=Rm.indexOf(e.stage);return(0,q.jsxs)(Wm,{"aria-hidden":"true",children:[(0,q.jsx)("div",{className:"bars",children:Bm.map(({key:n},a)=>{const i=a<t||"finalized"===e.stage,o=a===t&&"pending"===e.status,r=a===t&&"error"===e.status?Dm.error:i?Dm.success:o?Dm.pending:"#555";return(0,q.jsx)("i",{style:{background:r}},n)})}),(0,q.jsx)("div",{className:"labels",children:Bm.map(({key:e,label:t})=>(0,q.jsx)("span",{children:t},e))})]})},Wm=l.Ay.div`
  margin-top: 8px;

  .bars {
    display: flex;
    gap: 4px;
  }

  .bars i {
    height: 3px;
    flex: 1;
    border-radius: 2px;
  }

  .labels {
    display: flex;
    justify-content: space-between;
    margin-top: 3px;
    font-size: 0.65rem;
    color: #adb5bd;
  }
`,qm=l.Ay.a`
  color: ${({theme:e})=>e.colors.secondary};
  font-size: 0.78rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`,Om=l.Ay.button`
  color: #fff;
  background: transparent;
  border: 1px solid #6c757d;
  border-radius: 6px;
  padding: 2px 10px;
  font-size: 0.78rem;

  &:hover {
    border-color: #fff;
  }
`,Vm=L[1],Gm="#ffc107",Um=e=>{const t=Math.max(0,Math.round((Date.now()-e)/1e3));return t<10?"now":t<60?`${t}s`:t<3600?`${Math.round(t/60)}m`:t<86400?`${Math.round(t/3600)}h`:`${Math.round(t/86400)}d`},Ym=({task:e,busy:t,onAction:n})=>{const a="claim"===e.phase;return(0,q.jsxs)(tf,{"data-test":"index-card",children:[(0,q.jsx)("div",{className:"pin",children:"Action needed"}),(0,q.jsx)("div",{className:"title",children:a?"Claim your account index":`Freeze index ${e.index??""}`}),(0,q.jsx)("div",{className:"detail",children:a?"Step 1 of 2. An index is a short, human-friendly alias for your account.":"Step 2 of 2. Freeze it so the index stays yours permanently."}),(0,q.jsxs)("div",{className:"steps","aria-hidden":"true",children:[(0,q.jsx)("i",{style:{background:Gm}}),(0,q.jsx)("i",{style:{background:a?"#555":Gm}})]}),(0,q.jsx)(Om,{type:"button",onClick:n,disabled:t,className:"mt-2",children:t?"Waiting for transaction\u2026":a?"Choose an index":"Freeze index"})]})},Xm=({entry:e})=>{const[t,n]=(0,a.useState)(!1),i=Boolean(e.technical||e.txHash||e.retryable),o="connection"===e.kind&&"error"===e.status?(e=>{const t=new URL(window.location.href);return t.searchParams.set("rpc",e),t.toString()})(Vm.url):void 0,r=[e.technical,e.txHash&&`tx ${e.txHash}`,e.block&&`block #${e.block}`].filter(Boolean).join("\n");return(0,q.jsxs)(af,{$open:t,"data-test":"tx"===e.kind?Np(e):`notice-${e.status}`,children:[(0,q.jsxs)("button",{type:"button",className:"head",onClick:()=>i&&n(!t),"aria-expanded":i?t:void 0,children:[(0,q.jsx)("span",{className:"icon",children:(0,q.jsx)(Em,{status:e.status})}),(0,q.jsxs)("span",{className:"main",children:[(0,q.jsx)("span",{className:"title","data-test":"tx-message",children:e.title}),e.detail&&(0,q.jsx)("span",{className:"detail",children:e.detail}),"pending"===e.status&&(0,q.jsx)(Hm,{entry:e})]}),(0,q.jsx)("span",{className:"time",children:Um(e.updatedAt)})]}),(t||o||e.retryable&&"error"===e.status)&&(0,q.jsxs)("div",{className:"more",children:[t&&r&&(0,q.jsx)("pre",{children:r}),(0,q.jsxs)("div",{className:"actions",children:[e.retryable&&(0,q.jsx)(Om,{type:"button",onClick:()=>Xa.retry(e.id),children:"Retry"}),o&&(0,q.jsxs)(qm,{href:o,children:["Switch provider (",Vm.name,")"]}),e.txHash&&(0,q.jsxs)(qm,{href:(s=e.txHash,`https://assethub-kusama.subscan.io/extrinsic/${s}`),target:"_blank",rel:"noreferrer",children:["Subscan ",(0,q.jsx)(j.hUl,{size:10})]}),t&&(0,q.jsx)(qm,{as:"button",type:"button",className:"plain",onClick:()=>navigator.clipboard?.writeText([e.title,e.detail,r].filter(Boolean).join("\n")),children:"Copy details"})]})]})]});var s},Km=({label:e,entries:t})=>t.length>0?(0,q.jsxs)("section",{children:[(0,q.jsx)(nf,{children:e}),t.map(e=>(0,q.jsx)(Xm,{entry:e},e.id))]}):null,Qm=({indexTask:e,indexBusy:t=!1,onIndexAction:n})=>{const{entries:i,pulse:o}=(0,a.useSyncExternalStore)(Ka,Qa),[r,s]=(0,a.useState)(!1),[l,c]=(0,a.useState)(!1),[d,u]=(0,a.useState)(!1),h=(0,a.useRef)(null),p=(0,a.useRef)(o),m=i.filter(e=>"pending"===e.status),f=i.some(e=>"connection"===e.kind&&("pending"===e.status||"error"===e.status)),g=i.filter(e=>!e.seen&&("error"===e.status||"unknown"===e.status)),x=Boolean(e&&"done"!==e.phase),v=i.reduce((e,t)=>!e||t.updatedAt>e.updatedAt?t:e,void 0),b="error"===v?.status||"unknown"===v?.status;(0,a.useEffect)(()=>{o!==p.current&&(p.current=o,s(!0),c(!0))},[o]),(0,a.useEffect)(()=>{if(!r||!l||d||f||m.length>0||g.length>0)return;const e=setTimeout(()=>s(!1),6e3);return()=>clearTimeout(e)},[r,l,d,f,m.length,g.length,v?.updatedAt]),(0,a.useEffect)(()=>{if(!r)return;const e=e=>{f||h.current?.contains(e.target)||s(!1)},t=e=>"Escape"===e.key&&s(!1);return document.addEventListener("pointerdown",e),document.addEventListener("keydown",t),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",t)}},[r,f]);const y=["Notifications",m.length&&`${m.length} in progress`,g.length&&`${g.length} need attention`,x&&"account index not finished"].filter(Boolean).join(", ");return(0,q.jsxs)(Zm,{ref:h,children:[(0,q.jsx)("span",{className:"visually-hidden",role:"status",children:b||!v?"":`${v.title}. ${v.detail??""}`}),(0,q.jsx)("span",{className:"visually-hidden",role:"alert",children:b&&v?`${v.title}. ${v.detail??""}`:""}),(0,q.jsxs)(Jm,{type:"button",onClick:()=>{c(!1),s(!r),r||Xa.markAllSeen()},"aria-label":y,"aria-expanded":r,"aria-controls":"notification-panel",$index:x,"data-test":"notification-bell",children:[(0,q.jsx)(j.jNV,{"aria-hidden":"true"}),m.length>0&&(0,q.jsx)("i",{className:"ring"}),g.length>0?(0,q.jsx)("b",{className:"count",children:g.length}):x&&(0,q.jsx)("b",{className:"count index",children:"!"})]}),r&&(0,q.jsxs)(ef,{id:"notification-panel",role:"region","aria-label":"Notifications",onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),onPointerDown:Xa.markAllSeen,"data-test":"notification-panel",children:[(0,q.jsxs)("header",{children:[(0,q.jsx)("strong",{children:"Notifications"}),i.some(e=>"pending"!==e.status)&&(0,q.jsx)(qm,{as:"button",type:"button",className:"plain",onClick:Xa.clearCompleted,children:"Clear completed"})]}),(0,q.jsxs)("div",{className:"scroll",children:[e&&"done"!==e.phase&&(0,q.jsx)(Ym,{task:e,busy:t,onAction:()=>n?.()}),(0,q.jsx)(Km,{label:"In progress",entries:m}),(0,q.jsx)(Km,{label:"Recent",entries:i.filter(e=>"pending"!==e.status)}),0===i.length&&!x&&(0,q.jsx)("p",{className:"empty",children:"Nothing yet. Transactions and network events show up here."})]})]})]})},Zm=l.Ay.div`
  position: relative;
`,Jm=l.Ay.button`
  position: relative;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid ${({$index:e})=>e?Gm:"#495057"};
  background: transparent;
  color: ${({$index:e})=>e?Gm:"#fff"};

  .ring {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid transparent;
    border-top-color: ${Dm.pending};
    animation: bell-spin 1s linear infinite;
  }

  .count {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 999px;
    background: ${Dm.error};
    color: #fff;
    font-size: 0.65rem;
    display: grid;
    place-items: center;
  }

  .count.index {
    background: ${Gm};
    color: #212529;
  }

  @keyframes bell-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ring {
      animation: none;
    }
  }
`,ef=l.Ay.div`
  position: absolute;
  z-index: 1080;
  top: calc(100% + 10px);
  right: 0;
  width: 380px;
  max-width: calc(100vw - 16px);
  background: #212529;
  color: #fff;
  border: 1px solid #495057;
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
  overflow: hidden;

  @media (max-width: 575.98px) {
    position: fixed;
    top: 60px;
    left: 8px;
    right: 8px;
    width: auto;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid #343a40;
  }

  .scroll {
    max-height: min(60vh, 520px);
    overflow-y: auto;
  }

  .empty {
    margin: 0;
    padding: 20px 16px;
    color: #adb5bd;
    font-size: 0.85rem;
  }

  .plain {
    background: none;
    border: 0;
    padding: 0;
  }
`,tf=l.Ay.div`
  margin: 12px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${Gm};
  background: rgba(255, 193, 7, 0.08);

  .pin {
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${Gm};
  }

  .title {
    font-weight: 600;
    margin-top: 2px;
  }

  .detail {
    color: #ced4da;
    font-size: 0.8rem;
    margin-top: 2px;
  }

  .steps {
    display: flex;
    gap: 4px;
    margin-top: 8px;
  }

  .steps i {
    flex: 1;
    height: 3px;
    border-radius: 2px;
  }
`,nf=l.Ay.div`
  padding: 10px 16px 4px;
  font-size: 0.68rem;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #adb5bd;
`,af=l.Ay.div`
  border-top: 1px solid #2c3136;
  background: ${({$open:e})=>e?"#272b30":"transparent"};

  .head {
    display: flex;
    gap: 10px;
    width: 100%;
    padding: 10px 16px;
    background: none;
    border: 0;
    color: inherit;
    text-align: left;
  }

  .icon {
    flex: none;
    width: 18px;
    display: grid;
    place-items: center;
    margin-top: 2px;
  }

  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .title {
    font-weight: 600;
  }

  .detail,
  .time {
    color: #adb5bd;
    font-size: 0.78rem;
  }

  .more {
    padding: 0 16px 12px 44px;
  }

  pre {
    margin: 0 0 8px;
    padding: 7px 9px;
    border-radius: 6px;
    background: #1a1d20;
    color: #d0d4d8;
    font-size: 0.7rem;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    align-items: center;
  }

  .plain {
    background: none;
    border: 0;
    padding: 0;
  }
`;function of(){const{api:e}=X(),{activeAccount:t}=ai(),n=t?.address,i=Z(()=>e&&n?Nt(e):void 0,[e,n]),{refetch:o}=i;return(0,a.useEffect)(()=>{return e=o,zt.add(e),()=>zt.delete(e);var e},[o]),(0,a.useMemo)(()=>{if(n&&i.data){for(const[e,t]of i.data)if(St(t.owner,n))return{phase:t.frozen?"done":"freeze",index:Ct(e)};return{phase:"claim"}}},[n,i.data])}const rf=()=>{const e=X(),t=Am().connection??{phase:(n=e).state===O.ready?"ready":n.state===O.error||n.state===O.disconnected?"offline":"connecting",provider:n.activeProviderEndpoint};var n;return function(e){const t=(0,a.useRef)("first"),{phase:n,provider:i}=e;(0,a.useEffect)(()=>{if("ready"===n){const e="retrying"===t.current;return t.current="ready",void(e&&Xa.upsert(wm,{kind:"connection",status:"success",title:"Back online",detail:`Connected to ${jm(i)}.`}))}if("connecting"===n){if("first"===t.current)return;return t.current="retrying",void Xa.upsert(wm,{kind:"connection",status:"pending",title:"Reconnecting\u2026",detail:jm(i)})}if("offline"===n){const e=()=>{t.current="retrying",Xa.upsert(wm,{kind:"connection",status:"error",title:"Can't reach Kusama",detail:`${jm(i)} is not responding. Retrying automatically.`})};if("ready"===t.current||"retrying"===t.current)return void e();t.current="failed";const n=setTimeout(e,8e3);return()=>clearTimeout(n)}},[n,i])}(t),(0,q.jsx)(Fm,{view:t})},sf=({onIndexAction:e})=>{const t=of(),n=Am();return(0,q.jsx)(Qm,{indexTask:void 0===n.indexTask?t:n.indexTask??void 0,indexBusy:n.indexBusy,onIndexAction:n.onIndexAction??e})},lf=n.p+"static/media/kappa-sigma-mu-logo-trimmed.fd89bfac.svg",cf=[{label:"Home",to:"/",testId:"nav-link-home"},{label:"Explore",to:"/explore",testId:"nav-link-explore"},{label:"Profile",to:"/profile",testId:"nav-link-journey"},{label:"Wiki",to:"/wiki",testId:"nav-link-wiki"},{label:"Anatomy",to:"/anatomy",testId:"nav-link-anatomy"},{label:"Ink Chain",to:"/blockchain",testId:"nav-link-blockchain"},{label:"Gilberto Gil Partnership",to:"/gilbertogil",testId:"nav-link-gilberto-gil"}],df=({showAccount:e=!1,showBrandIcon:t=!1,showNavLinks:n=!1,showSocialIcons:i=!1})=>{const[o,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)(!1),[c,u]=(0,a.useState)(!1),h=(0,a.useRef)(!1),{activeAccount:p,setActiveAccount:m}=ai();(0,a.useEffect)(()=>{const e=window.matchMedia("(min-width: 992px)"),t=e=>{e.matches&&r(!1)};return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]);const f=()=>r(!1),g=()=>{o?(h.current=!0,f()):u(!0)};return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(pf,{children:(0,q.jsxs)(mf,{children:[(0,q.jsxs)(ff,{children:[t&&(0,q.jsx)(uf,{}),n&&(0,q.jsx)(vf,{"aria-label":"Primary navigation",children:cf.map(e=>(0,q.jsx)(bf,{to:e.to,"data-test":e.testId,onClick:e=>e.currentTarget.blur(),children:e.label},e.to))}),(0,q.jsx)(yf,{children:i&&(0,q.jsx)(om,{})})]}),(0,q.jsxs)(wf,{children:[t&&(0,q.jsx)(uf,{}),(0,q.jsx)(kf,{type:"button",onClick:()=>r(!0),"aria-label":"Open navigation menu","aria-expanded":o,"aria-controls":"mobile-navigation","data-test":"mobile-menu-open",children:(0,q.jsx)(j.OXb,{})})]}),(0,q.jsx)(rf,{}),e&&(0,q.jsx)(hf,{onClick:g}),(0,q.jsx)(sf,{onIndexAction:()=>{r(!1),l(!0)}})]})}),(0,q.jsxs)(Af,{id:"mobile-navigation",show:o,onHide:f,onExited:()=>{h.current&&(h.current=!1,u(!0))},placement:"start","aria-label":"Mobile navigation","data-test":"mobile-menu",children:[(0,q.jsxs)(Mf,{children:[t&&(0,q.jsx)(uf,{onClick:f}),(0,q.jsx)(Sf,{type:"button",onClick:f,"aria-label":"Close navigation menu",children:(0,q.jsx)(j.V2x,{})})]}),n&&(0,q.jsx)(Pf,{"aria-label":"Primary navigation",children:cf.map(e=>(0,q.jsx)(Cf,{to:e.to,"data-test":e.testId,onClick:f,children:e.label},e.to))}),e&&(0,q.jsx)($f,{children:(0,q.jsx)(d.A,{variant:p?"outline-primary":"primary",onClick:p?()=>{m(void 0),f()}:g,children:p?"Log out":"Connect Wallet"})})]}),c&&(0,q.jsx)(Lp,{show:c,setShow:u}),s&&(0,q.jsx)(Fh,{show:s,onHide:()=>l(!1)})]})},uf=({onClick:e})=>(0,q.jsx)(gf,{as:Ii,to:"/",onClick:e,"aria-label":"Kappa Sigma Mu home",allowActiveClick:!0,children:(0,q.jsx)(xf,{src:lf,alt:"Kappa Sigma Mu"})}),hf=({onClick:e})=>{const{activeAccount:t}=ai();return(0,q.jsx)(jf,{children:(0,q.jsx)(d.A,{className:t?"p-0 px-2":void 0,variant:t?"outline-primary":"primary",onClick:e,style:{minHeight:"38px"},"data-test":t?"connected-account":"connect-wallet-button",children:t?(0,q.jsx)(vm,{}):"Connect Wallet"})})},pf=(0,l.Ay)(gm.A)`
  position: sticky;
  top: 0;
  min-height: 64px;
  padding: 0;
  background: #2b3035;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.24);
  z-index: 1030;

  @media (max-width: 991.98px) {
    min-height: 56px;
  }
`,mf=l.Ay.div`
  display: flex;
  width: 100%;
  max-width: 1440px;
  min-height: 64px;
  margin: 0 auto;
  padding: 0 24px;
  gap: 10px;
  align-items: center;

  @media (max-width: 991.98px) {
    min-height: 56px;
    padding: 0 16px;
  }
`,ff=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1;
  min-height: 64px;
  align-items: stretch;

  @media (max-width: 991.98px) {
    display: none;
  }
`,gf=(0,l.Ay)(gm.A.Brand)`
  display: flex;
  width: 76px;
  margin: 0 12px 0 0;
  padding: 0;
  align-items: center;
  justify-content: center;
`,xf=l.Ay.img`
  width: 76px;
  height: 60px;
  object-fit: contain;
  transition: filter 160ms ease;

  ${gf}:hover &,
  ${gf}:focus-visible & {
    filter: drop-shadow(0 0 7px rgba(255, 255, 255, 0.72));
  }
`,vf=l.Ay.nav`
  display: flex;
  min-width: 0;
  align-items: stretch;
`,bf=(0,l.Ay)(Ii)`
  position: relative;
  display: flex;
  padding: 0 16px;
  align-items: center;
  color: #d7d9db;
  font-size: 1rem;
  font-weight: 400;
  white-space: nowrap;
  transition: color 150ms ease, background-color 150ms ease;

  &:hover,
  &:focus-visible {
    color: #fff;
    background: rgba(255, 255, 255, 0.035);
  }

  &[aria-current='page'] {
    color: #fff;
    font-weight: 700;
  }

  &[aria-current='page']::after {
    position: absolute;
    right: 14px;
    bottom: 0;
    left: 14px;
    height: 3px;
    background: #e6007a;
    content: '';
  }
`,yf=l.Ay.div`
  display: flex;
  min-width: 0;
  margin-left: auto;
  gap: 10px;
  align-items: center;
`,wf=l.Ay.div`
  display: none;

  @media (max-width: 991.98px) {
    display: flex;
    min-width: 0;
    min-height: 56px;
    flex: 1;
    gap: 2px;
    align-items: center;
    justify-content: flex-start;
  }

  ${gf} {
    width: 64px;
    margin-right: 0;
  }

  ${xf} {
    width: 64px;
    height: 50px;
  }
`,jf=l.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
`,kf=l.Ay.button`
  display: inline-flex;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: #fff;
  font-size: 18px;

  &:hover,
  &:focus-visible {
    background: rgba(255, 255, 255, 0.08);
  }
`,Af=(0,l.Ay)(Wt.A)`
  --bs-offcanvas-width: min(375px, 100vw);
  height: 100dvh;
  overflow-y: auto;
  background: #22272b;
  box-shadow: 8px 0 24px rgba(0, 0, 0, 0.35);

  > * {
    flex-shrink: 0;
  }
`,Mf=l.Ay.div`
  display: flex;
  min-height: 56px;
  padding: 0 16px;
  align-items: center;
  justify-content: space-between;

  ${gf} {
    width: 64px;
    margin: 0;
  }

  ${xf} {
    width: 64px;
    height: 50px;
  }
`,Sf=(0,l.Ay)(kf)`
  font-size: 20px;
`,Pf=l.Ay.nav`
  display: flex;
  flex-direction: column;
`,Cf=(0,l.Ay)(Ii)`
  position: relative;
  display: flex;
  min-height: 48px;
  padding: 0 18px;
  align-items: center;
  color: #e4e5e6;
  font-size: 1rem;
  transition: color 150ms ease, background-color 150ms ease;

  &:hover,
  &:focus-visible {
    color: #fff;
    background: rgba(255, 255, 255, 0.045);
  }

  &[aria-current='page'] {
    padding-left: 22px;
    background: rgba(230, 0, 122, 0.08);
    color: #fff;
    font-weight: 700;
  }

  &[aria-current='page']::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 3px;
    background: #e6007a;
    content: '';
  }
`,$f=l.Ay.div`
  margin-top: auto;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  .btn {
    width: 100%;
    min-height: 44px;
  }
`,zf=l.DU`
  * {
    color: white;
  }

  html {
    background-color: #212529;
    font-family: Roboto, sans-serif !important;
    font-style: normal;
    overscroll-behavior-y: none;
  }

  body {
    background-color: #212529;
    overflow: auto;
    overscroll-behavior-y: none;
  }

  h1 {
    font-size: 36px;
    font-weight: bold;
  }

  h4 {
    font-size: 16px;
    font-weight: bold;
  }

  h2, h3, h4, h5 {
    color: white;
  }

  a {
    color: #01ffff;
    text-decoration: none;
  }

  a:hover {
    color: white;
  }

  .navbar-light .navbar-nav .nav-link {
    color: #01ffff;
  }

  p {
    color: #c4c4c4;
  }

  div[role="status"] {
    justify-content: flex-start;
  }
`,If={darkBg:"#212529",lightBg:"#ffffff",colors:{primary:"#E6007A",success:"#28a745",danger:"#dc3545",secondary:"#01FFFF",white:"#FFFFFF",black:"#212529",grey:"#ced4da",lightGrey:"#6c757d",darkGrey:"#343A40"}},Nf=()=>{const e=(0,o.zy)(),t="/"===e.pathname||""===e.pathname||"/blockchain"===e.pathname;return(0,q.jsxs)(q.Fragment,{children:[t&&(0,q.jsx)(Ff,{}),(0,q.jsx)(df,{showAccount:!0,showNavLinks:!0,showBrandIcon:!0}),(0,q.jsx)(r.sv,{})]})},Ff=l.DU`
  body {
    overflow: hidden;
  }
`,Tf=()=>(0,q.jsx)(s.Kd,{children:(0,q.jsx)(r.BV,{children:(0,q.jsxs)(r.qh,{element:(0,q.jsx)(Nf,{}),children:[(0,q.jsx)(r.qh,{path:"/",element:(0,q.jsx)(Ch,{})}),(0,q.jsx)(r.qh,{path:"/gilbertogil",element:(0,q.jsx)($u,{})}),(0,q.jsx)(r.qh,{path:"/anatomy",element:(0,q.jsx)(Xt,{})}),(0,q.jsx)(r.qh,{path:"/blockchain",element:(0,q.jsx)(na,{})}),(0,q.jsx)(r.qh,{path:"/welcome",element:(0,q.jsx)(sm,{})}),(0,q.jsx)(r.qh,{path:"/journey",element:(0,q.jsx)(Tu,{})}),(0,q.jsx)(r.qh,{path:"/profile",element:(0,q.jsx)(Op,{})}),(0,q.jsx)(r.qh,{path:"/account",element:(0,q.jsx)(Tu,{})}),(0,q.jsx)(r.qh,{path:"/explore/*",element:(0,q.jsx)(Rs,{})}),(0,q.jsx)(r.qh,{path:"/guide",element:(0,q.jsx)(Ti,{})}),(0,q.jsx)(r.qh,{path:"/futurivel",element:(0,q.jsx)(Zs,{})}),(0,q.jsx)(r.qh,{path:"/wiki",element:(0,q.jsx)(dm,{})}),null,(0,q.jsx)(r.qh,{path:"*",element:(0,q.jsx)(q.Fragment,{children:"NOT FOUND"})})]})})}),Lf=()=>(0,q.jsx)(U,{chain:"assetHub",children:(0,q.jsx)(U,{chain:"people",children:(0,q.jsx)(oe,{children:(0,q.jsxs)(ni,{children:[(0,q.jsx)(zf,{}),(0,q.jsxs)(l.NP,{theme:If,children:[(0,q.jsx)(zf,{}),(0,q.jsx)(a.Suspense,{fallback:(0,q.jsx)("p",{children:"ERROR/LOADING..."}),children:(0,q.jsx)(Tf,{})})]})]})})})}),_f=document.getElementById("root");(0,i.createRoot)(_f).render((0,q.jsx)(a.StrictMode,{children:(0,q.jsx)(Lf,{})}))},7790(){}},e=>{e.O(0,[96],()=>e(7652));e.O()}]);
//# sourceMappingURL=main.5da6a4df.js.map