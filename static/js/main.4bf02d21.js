(Array.isArray(this.webpackChunkksm_app)?this.webpackChunkksm_app:this.webpackChunkksm_app=[]).push([[792],{6451(e,t,n){"use strict";"function"!==typeof BigInt.prototype.toJSON&&Object.defineProperty(BigInt.prototype,"toJSON",{value:function(){return this.toString()},configurable:!0,writable:!0});var a=n(9993),i=n(8001),o=n(8274),r=n(3908),s=n(427),l=n(5584),c=n(2504),d=n(5360),u=n(8311),h=n(9505),p=n(272);const m={x:.5,y:.5,zoom:1};let f=null;function g(){return f||(f=fetch("/poi-photo-focus.json").then(e=>{if(!e.ok)throw new Error(`Failed to load photo focus (${e.status})`);return e.json()})),f}function x(e,t){return e?.[t]??m}function v(e,t,n,a,i){const o=Math.max(n/e,a/t)*i.zoom,r=n/o,s=a/o;return{sx:Math.min(Math.max(i.x*e-r/2,0),e-r),sy:Math.min(Math.max(i.y*t-s/2,0),t-s),sw:r,sh:s}}let b=null;function y(){return b||(b=fetch("/poi-chain.json").then(e=>{if(!e.ok)throw new Error(`Failed to load Proof-of-Ink chain (${e.status})`);return e.json()})),b}function w(e,t){return e.cid?`${t.replace(/\/$/,"")}/ipfs/${e.cid}`:null}function j(e,t){return"all"===t||("head"===t?e.isFounder||e.isCurrentHead||e.wasHead:e.state===t)}const k={founder:{label:"Founder",color:"#E6007A"},head:{label:"Current Head",color:"#E6007A"},active:{label:"Active",color:"#E2E8F0"},suspended:{label:"Suspended",color:"#F59E0B"},former:{label:"Former",color:"#64748B"}};function A(e){const t="assethub"===e.joinedChain?"Asset Hub ":"";return`${e.joinedAt.slice(0,10)} \xb7 ${t}#${e.joinedBlock.toLocaleString("en-US")}`}var M=n(7933);const S={genesis:"genesis",ink:"on ink",chain:"on chain",round:"round"},C={index_text:"Index text",radial_barcode:"Radial barcode",dot_binary:"Dot binary",hex_hash:"Hex hash",qr_code:"QR code",canary_only:"Canary",unknown:"Unrecorded"};function P({node:e,parentNode:t,childNodes:n,gateway:i,onClose:o,onSelectNode:r,onOpenProfile:s}){const l=w(e,i),[c,d]=(0,a.useState)(l?"loading":"error");(0,a.useEffect)(()=>{d(l?"loading":"error")},[l,e.id]);const[u,h]=(0,a.useState)(null),[m,f]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=!0;return g().then(t=>{e&&h(t)}).catch(()=>{}),()=>{e=!1}},[]);const b=m?v(m.iw,m.ih,m.bw,m.bh,x(u,e.id)):null,y=m&&b?{left:-b.sx/b.sw*100+"%",top:-b.sy/b.sh*100+"%",width:m.iw/b.sw*100+"%",height:m.ih/b.sh*100+"%"}:void 0,j=k[e.state],P=e.name?`${e.name}${e.index?` (${e.index})`:""}`:e.index?e.index:e.short;return(0,M.jsxs)($,{role:"dialog","aria-label":`Member ${P}`,children:[(0,M.jsxs)(z,{children:[(0,M.jsxs)(I,{children:[(0,M.jsxs)(F,{children:[(0,M.jsx)(N,{$color:j.color}),(0,M.jsx)("span",{children:j.label}),e.wasHead&&!e.isFounder&&!e.isCurrentHead&&(0,M.jsx)(Z,{children:"\xb7 Past Head"})]}),(0,M.jsx)(T,{children:P}),(0,M.jsx)(L,{children:e.id})]}),(0,M.jsx)(D,{type:"button",onClick:o,"aria-label":"Close inspector",children:(0,M.jsx)(p.V2x,{size:13})})]}),(0,M.jsx)(_,{children:l&&"error"!==c?(0,M.jsxs)(M.Fragment,{children:["loading"===c&&(0,M.jsx)(R,{children:"Loading Proof-of-Ink\u2026"}),(0,M.jsx)(E,{src:l,alt:`Proof-of-Ink tattoo for ${P}`,$loaded:"loaded"===c,style:y,onLoad:e=>{const t=e.currentTarget,n=t.parentElement;f({iw:t.naturalWidth||1,ih:t.naturalHeight||1,bw:n?.clientWidth||1,bh:n?.clientHeight||1}),d("loaded")},onError:()=>d("error")})]}):(0,M.jsx)(R,{children:e.isFounder?"Genesis Founder \xb7 no gallery photo":e.hasPhoto?"Photo unavailable":"No Proof-of-Ink photo archived for this Head"})}),(0,M.jsxs)(B,{children:[(0,M.jsxs)(H,{$wide:!0,children:[(0,M.jsx)(W,{children:"Joined"}),(0,M.jsx)(q,{title:`Society membership began at block ${e.joinedBlock}`,children:A(e)})]}),(0,M.jsxs)(H,{children:[(0,M.jsx)(W,{children:"Ink"}),(0,M.jsx)(q,{children:C[e.style]})]}),(0,M.jsxs)(H,{children:[(0,M.jsx)(W,{children:e.bodyRegion?"Placement":"Strikes"}),(0,M.jsx)(q,{children:e.bodyRegion??`${e.strikes}`})]})]}),e.note&&(0,M.jsx)(O,{children:e.note}),(0,M.jsxs)(V,{children:[(0,M.jsxs)(G,{children:[(0,M.jsx)(U,{children:"Previous Head"}),t?(0,M.jsxs)(K,{type:"button",onClick:()=>r(t.id),children:[(0,M.jsx)(p.QVr,{size:10}),(0,M.jsx)("span",{children:t.index??t.name??t.short}),(0,M.jsx)(X,{children:S[e.linkSource]})]}):(0,M.jsx)(Z,{children:e.isFounder?"Genesis":"Unrecorded"})]}),(0,M.jsxs)(G,{children:[(0,M.jsxs)(U,{children:["Next (",n.length,")"]}),n.length>0?(0,M.jsxs)(Y,{children:[n.slice(0,8).map(e=>(0,M.jsxs)(K,{type:"button",onClick:()=>r(e.id),children:[(0,M.jsx)("span",{children:e.index??e.name??e.short}),(0,M.jsx)(p.Z0P,{size:9})]},e.id)),n.length>8&&(0,M.jsxs)(Z,{children:["+",n.length-8," more"]})]}):(0,M.jsx)(Z,{children:e.isCurrentHead?"Current tip of the chain":"Leaf in this round"})]})]}),(0,M.jsxs)(Q,{type:"button",onClick:()=>s(e.id),children:[(0,M.jsx)(p.x$1,{size:11}),(0,M.jsx)("span",{children:"View member profile"})]})]})}const $=l.Ay.aside`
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
`,z=l.Ay.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`,I=l.Ay.div`
  min-width: 0;
`,F=l.Ay.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
`,N=l.Ay.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
`,T=l.Ay.h2`
  margin: 2px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
`,L=l.Ay.div`
  margin-top: 2px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.42);
  word-break: break-all;
`,D=l.Ay.button`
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
`,_=l.Ay.div`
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
`,E=l.Ay.img`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  opacity: ${({$loaded:e})=>e?1:0};
  transition: opacity 180ms ease;
`,R=l.Ay.span`
  padding: 16px;
  text-align: center;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.46);
`,B=l.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
`,H=l.Ay.div`
  ${({$wide:e})=>e&&"grid-column: 1 / -1;"}
  padding: 6px 7px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.035);
`,W=l.Ay.div`
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.42);
`,q=l.Ay.div`
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=l.Ay.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.72);
`,V=l.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`,G=l.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,U=l.Ay.div`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.44);
`,Y=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
`,K=l.Ay.button`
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
`,X=l.Ay.span`
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.45);
`,Z=l.Ay.span`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`,Q=l.Ay.button`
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
`,J=13;function ee(e){return e.isFounder||e.isCurrentHead?"#E6007A":"suspended"===e.state?"#F59E0B":"former"===e.state?"#64748B":e.isSpine&&e.wasHead?"#FF4DA6":"#E2E8F0"}function te({nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,cameraTarget:d,reducedMotion:u,onHover:h,onSelect:p}){const m=(0,a.useRef)(null),f=(0,a.useRef)(new Map),b=(0,a.useRef)([]),y=(0,a.useRef)(new Map),A=(0,a.useRef)({x:0,y:0,zoom:.72,tx:0,ty:0,tz:.72,initialized:!1}),S=(0,a.useRef)({kind:"none",nodeId:null,startX:0,startY:0,lastX:0,lastY:0,moved:!1}),C=(0,a.useRef)({nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,reducedMotion:u,onHover:h,onSelect:p});C.current={nodes:e,layout:t,gateway:n,viewMode:i,stateFilter:o,searchQuery:r,selectedId:s,hoveredId:l,visibleCutoffDate:c,reducedMotion:u,onHover:h,onSelect:p};const P=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=!0;return g().then(t=>{e&&(P.current=t)}).catch(()=>{}),()=>{e=!1}},[]),(0,a.useEffect)(()=>{const n=f.current;for(const a of e){const e=t.targets.get(a.id)??{x:0,y:0};n.has(a.id)||n.set(a.id,{x:e.x,y:e.y,vx:0,vy:0,reveal:1,wasVisible:!0})}},[e,t]),(0,a.useEffect)(()=>{const e=m.current;if(!e)return;const n=e.getBoundingClientRect();if(!n.width||!n.height)return;const{minX:a,maxX:o,minY:r,maxY:s}=t.bounds,l=Math.max(400,o-a),c=Math.max(300,s-r),d=Math.min((n.width-96)/l,(n.height-140)/c),u="archipelago"===i?Math.max(.28,Math.min(.95,d)):Math.max(.18,Math.min(.95,d)),h=(a+o)/2,p=(r+s)/2,f=A.current;f.tx=h,f.ty=p,f.tz=u,f.initialized||(f.x=h,f.y=p,f.zoom=u,f.initialized=!0)},[i,t.bounds]),(0,a.useEffect)(()=>{if(!d)return;const e=A.current;e.tx=d.x,e.ty=d.y,e.tz=d.zoom,u&&(e.x=d.x,e.y=d.y,e.zoom=d.zoom)},[d,u]),(0,a.useEffect)(()=>{const e=m.current;if(!e)return;const t=e.getContext("2d");if(!t)return;let n=0,a=0;const i=(e,t)=>{if(!e.cid)return null;const n=y.current.get(e.id);if(n)return n;if(a>=6)return null;const i=w(e,t);if(!i)return null;const o=new Image;o.crossOrigin="anonymous";const r={img:o,loaded:!1,failed:!1};return y.current.set(e.id,r),a++,o.onload=()=>{r.loaded=!0,a=Math.max(0,a-1)},o.onerror=()=>{r.failed=!0,a=Math.max(0,a-1)},o.src=i,r},o=(t,n)=>{const a=e.getBoundingClientRect(),i=t-a.left,o=n-a.top,r=A.current;return{x:(i-a.width/2)/r.zoom+r.x,y:(o-a.height/2)/r.zoom+r.y}},r=(e,t)=>{const{nodes:n,visibleCutoffDate:a}=C.current,i=f.current;let o=null,r=Math.max(19,20/Math.max(.4,A.current.zoom));for(let s=n.length-1;s>=0;s--){const l=n[s];if(a&&l.date>a)continue;const c=i.get(l.id);if(!c)continue;const d=Math.hypot(e-c.x,t-c.y);d<r&&(r=d,o=l.id)}return o},s=t=>{if(0!==t.button)return;e.setPointerCapture(t.pointerId);const n=o(t.clientX,t.clientY),a=r(n.x,n.y);S.current={kind:a?"node":"pan",nodeId:a,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:!1},e.style.cursor="grabbing"},l=t=>{const n=S.current,a=A.current;if("none"!==n.kind){const e=t.clientX-n.lastX,i=t.clientY-n.lastY;if(Math.hypot(t.clientX-n.startX,t.clientY-n.startY)>5&&(n.moved=!0),n.lastX=t.clientX,n.lastY=t.clientY,"pan"===n.kind)a.x-=e/a.zoom,a.y-=i/a.zoom,a.tx=a.x,a.ty=a.y;else if("node"===n.kind&&n.nodeId){const e=o(t.clientX,t.clientY),a=f.current.get(n.nodeId);if(a){const t=.42*(e.x-a.x),i=.42*(e.y-a.y);a.x=e.x,a.y=e.y,a.vx=t,a.vy=i;const{layout:o}=C.current,r=o.parentMap.get(n.nodeId),s=o.childrenMap.get(n.nodeId)??[],l=r?[r,...s]:s;for(const e of l){const n=f.current.get(e);n&&(n.vx+=.28*t,n.vy+=.28*i)}}}return}const i=o(t.clientX,t.clientY),s=r(i.x,i.y);s!==C.current.hoveredId&&C.current.onHover(s),e.style.cursor=s?"pointer":"grab"},c=t=>{const n=S.current;e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),n.moved||("node"===n.kind&&n.nodeId?C.current.onSelect(n.nodeId):"pan"===n.kind&&C.current.onSelect(null)),S.current.kind="none",S.current.nodeId=null,e.style.cursor="grab"},d=e=>{const t=o(e.clientX,e.clientY),n=r(t.x,t.y);if(!n)return;const a=f.current.get(n);a&&(A.current.tx=a.x,A.current.ty=a.y,A.current.tz=Math.max(A.current.zoom,1.45),C.current.onSelect(n))},u=t=>{t.preventDefault();const n=e.getBoundingClientRect(),a=t.clientX-n.left-n.width/2,i=t.clientY-n.top-n.height/2,o=A.current;if(Math.abs(t.deltaX)>1.2*Math.abs(t.deltaY)&&!t.ctrlKey)return o.x+=t.deltaX/o.zoom,void(o.tx=o.x);const r=Math.exp(.0014*-t.deltaY),s=Math.max(.2,Math.min(3.5,o.tz*r)),l=a/o.zoom+o.x,c=i/o.zoom+o.y;o.tz=s,o.zoom+=.55*(s-o.zoom),o.tx=l-a/o.zoom,o.ty=c-i/o.zoom,o.x=o.tx,o.y=o.ty};e.addEventListener("pointerdown",s),e.addEventListener("pointermove",l),e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("dblclick",d),e.addEventListener("wheel",u,{passive:!1});const h=a=>{n=requestAnimationFrame(h);const o=Math.min(window.devicePixelRatio||1,2),r=e.getBoundingClientRect(),s=Math.max(1,Math.round(r.width)),l=Math.max(1,Math.round(r.height));e.width===Math.round(s*o)&&e.height===Math.round(l*o)||(e.width=Math.round(s*o),e.height=Math.round(l*o));const{nodes:c,layout:d,gateway:u,viewMode:p,stateFilter:m,searchQuery:g,selectedId:w,hoveredId:M,visibleCutoffDate:$,reducedMotion:z}=C.current,I=A.current,F=z?1:.14;I.x+=(I.tx-I.x)*F,I.y+=(I.ty-I.y)*F,I.zoom+=(I.tz-I.zoom)*F;const N=f.current,T=S.current,L=g.trim().toLowerCase(),D="all"!==m||L.length>0,_=w??M,E=new Set;if(_){E.add(_);const e=d.parentMap.get(_);e&&E.add(e);for(const t of d.childrenMap.get(_)??[])E.add(t)}const R=new Set,B=new Set;for(const e of c){const t=!$||e.date<=$;t&&R.add(e.id);const n=N.get(e.id),i=d.targets.get(e.id);if(n&&i&&(t&&!n.wasVisible&&(n.reveal=.1,b.current.push({x:n.x,y:n.y,bornAt:a})),n.wasVisible=t,n.reveal+=(1-n.reveal)*(z?1:.18),"node"===T.kind&&T.nodeId===e.id||(z?(n.x=i.x,n.y=i.y,n.vx=0,n.vy=0):(n.vx=.78*(n.vx+.11*(i.x-n.x)),n.vy=.78*(n.vy+.11*(i.y-n.y)),n.x+=n.vx,n.y+=n.vy))),t&&D){const t=j(e,m),n=!L||e.id.toLowerCase().includes(L)||(e.index?.toLowerCase().includes(L)??!1)||(e.name?.toLowerCase().includes(L)??!1);t&&n&&B.add(e.id)}}t.save(),t.scale(o,o),t.fillStyle="#08090c",t.fillRect(0,0,s,l),t.save(),t.translate(s/2,l/2),t.scale(I.zoom,I.zoom),t.translate(-I.x,-I.y);const H=I.x-s/(2*I.zoom)-90,W=I.x+s/(2*I.zoom)+90,q=I.y-l/(2*I.zoom)-90,O=I.y+l/(2*I.zoom)+90;for(const e of d.guides)t.save(),"backbone"===e.kind&&void 0!==e.x2&&void 0!==e.y2?(t.strokeStyle="rgba(255, 255, 255, 0.08)",t.lineWidth=1.5/Math.max(.4,I.zoom),t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x2,e.y2),t.stroke()):"year"===e.kind?(t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=1/Math.max(.4,I.zoom),t.setLineDash([4/I.zoom,6/I.zoom]),t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x,e.y+(e.height??600)),t.stroke(),t.setLineDash([]),t.font=`600 ${Math.round(12/Math.max(.45,Math.min(1.1,I.zoom)))}px ui-monospace, monospace`,t.fillStyle="rgba(255, 255, 255, 0.28)",t.textAlign="left",t.fillText(e.label,e.x+8/I.zoom,e.y+14/I.zoom)):"label"===e.kind&&(t.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(255, 255, 255, 0.26)",t.textAlign="center",t.fillText(e.label,e.x,e.y)),t.restore();for(const e of d.edges){if(!R.has(e.from)||!R.has(e.to))continue;const n=N.get(e.from),a=N.get(e.to);if(!n||!a)continue;const i=!!_&&(E.has(e.from)&&E.has(e.to));let o=e.isSpine?.78:e.verified?.56:.26;!D||B.has(e.from)||B.has(e.to)||(o*=.2),_&&!i&&(o*=.25),i&&(o=.96),ne(t,e,n.x,n.y,a.x,a.y,p,o,i)}if(!z&&b.current.length){const e=[];for(const n of b.current){const i=(a-n.bornAt)/600;i>=1||(e.push(n),t.save(),t.strokeStyle="#E6007A",t.globalAlpha=.55*(1-i),t.lineWidth=1.6,t.beginPath(),t.arc(n.x,n.y,J+28*i,0,2*Math.PI),t.stroke(),t.restore())}b.current=e}for(const e of c){if(!R.has(e.id))continue;const n=N.get(e.id);if(!n)continue;if(n.x<H||n.x>W||n.y<q||n.y>O)continue;const a=e.id===w,o=e.id===M,r=!_||E.has(e.id),s=!D||B.has(e.id);let l=1;D&&!s&&(l=.14),!_||r||a||o||(l=Math.min(l,.25));const c=(e.isFounder||e.isCurrentHead?17:e.isSpine?14.5:11.5)*n.reveal*(a?1.24:o?1.14:1),d=ee(e);t.save(),t.globalAlpha=l,(e.isFounder||e.isCurrentHead||a)&&(t.strokeStyle=a?"#FFFFFF":"#E6007A",t.globalAlpha=.32*l,t.lineWidth=2,t.beginPath(),t.arc(n.x,n.y,c+5.5,0,2*Math.PI),t.stroke(),t.globalAlpha=l),t.beginPath(),t.arc(n.x,n.y,c,0,2*Math.PI),t.fillStyle=e.hasPhoto?"#11141c":"#08090c",t.fill();const h=Boolean(e.cid)&&(I.zoom>=.9||a||o)?i(e,u):y.current.get(e.id);if(h&&h.loaded&&!h.failed){t.save(),t.beginPath(),t.arc(n.x,n.y,c-1,0,2*Math.PI),t.clip(),"former"!==e.state||a||o||(t.filter="grayscale(0.75)");const i=h.img.naturalWidth||1,r=h.img.naturalHeight||1,s=2*c,{sx:l,sy:d,sw:u,sh:p}=v(i,r,s,s,x(P.current,e.id));t.drawImage(h.img,l,d,u,p,n.x-c,n.y-c,s,s),t.restore()}else e.isFounder||e.isCurrentHead?(t.fillStyle="#E6007A",t.beginPath(),t.arc(n.x,n.y,.34*c,0,2*Math.PI),t.fill()):e.isSpine&&e.hasPhoto&&(t.fillStyle="rgba(255, 255, 255, 0.42)",t.beginPath(),t.arc(n.x,n.y,2.5,0,2*Math.PI),t.fill());t.strokeStyle=a?"#FFFFFF":d,t.lineWidth=a?2.6:e.isSpine?2:1.4,e.hasPhoto?"suspended"===e.state&&t.setLineDash([5,3]):t.setLineDash([2.5,2.5]),t.beginPath(),t.arc(n.x,n.y,c,0,2*Math.PI),t.stroke(),t.setLineDash([]);if(e.isFounder||e.isCurrentHead||a||o||I.zoom>=.85&&(e.isSpine||Boolean(e.index))){const i=e.isFounder?"Genesis":e.isCurrentHead?"Head":e.index??e.name??e.short;t.font=(e.isSpine||a?"600":"400")+" 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.textBaseline="top",t.fillStyle=a||o?"#FFFFFF":"rgba(226, 232, 240, 0.72)",t.fillText(i.slice(0,10),n.x,n.y+c+4)}t.restore()}if(M&&M!==w){const e=c.find(e=>e.id===M),n=N.get(M);e&&n&&function(e,t,n,a,i){e.save();const o=1/Math.max(.5,Math.min(1.4,i));e.translate(n,a-24*o),e.scale(o,o);const r=t.name?`${t.name}${t.index?` (${t.index})`:""}`:t.index??t.short,s=`${t.date} \xb7 ${k[t.state].label}`;e.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace";const l=e.measureText(r).width;e.font="400 10px system-ui, -apple-system, sans-serif";const c=e.measureText(s).width,d=Math.max(l,c)+20,u=36;e.fillStyle="rgba(10, 12, 18, 0.94)",e.strokeStyle="rgba(255, 255, 255, 0.18)",e.lineWidth=1,e.beginPath(),e.roundRect(-d/2,-u,d,u,6),e.fill(),e.stroke(),e.textAlign="center",e.fillStyle="#FFFFFF",e.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillText(r,0,14-u),e.fillStyle="rgba(203, 213, 225, 0.72)",e.font="400 10px system-ui, -apple-system, sans-serif",e.fillText(s,0,27-u),e.restore()}(t,e,n.x,n.y,I.zoom)}t.restore(),t.restore()};return n=requestAnimationFrame(h),()=>{cancelAnimationFrame(n),e.removeEventListener("pointerdown",s),e.removeEventListener("pointermove",l),e.removeEventListener("pointerup",c),e.removeEventListener("pointercancel",c),e.removeEventListener("dblclick",d),e.removeEventListener("wheel",u)}},[]),(0,M.jsx)(ae,{children:(0,M.jsx)(ie,{ref:m,role:"img","aria-label":"Proof-of-Ink Chain timeline visualization"})})}function ne(e,t,n,a,i,o,r,s,l){if(e.save(),e.globalAlpha=s,t.isSpine?(e.strokeStyle=l?"#FFFFFF":"#E6007A",e.lineWidth=l?2.6:2.1,t.verified||e.setLineDash([6,4])):(e.strokeStyle=l?"#01FFFF":t.verified?"rgba(226, 232, 240, 0.75)":"rgba(148, 163, 184, 0.6)",e.lineWidth=l?2:t.verified?1.3:1,t.verified||e.setLineDash([3,4])),e.beginPath(),"spine"!==r||t.isSpine)if("river"===r){const t=n+.5*(i-n);e.moveTo(n,a),e.bezierCurveTo(t,a,t,o,i,o)}else e.moveTo(n,a),e.lineTo(i,o);else e.moveTo(n,a),e.lineTo(i,o);e.stroke(),e.setLineDash([]),e.restore()}const ae=l.Ay.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`,ie=l.Ay.canvas`
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
`;function oe(e,t){const n=new Map(e.map(e=>[e.id,e])),a=new Set(t),i=new Map,o=new Map,r=[];for(let l=1;l<t.length;l++){const e=t[l-1],a=t[l],o=n.get(a),s=o?.parentId,c=s===e&&re(o);r.push({id:`spine:${e}->${a}`,from:e,to:a,isSpine:!0,verified:c}),i.set(a,s&&n.has(s)?s:e)}for(const l of e)if(!a.has(l.id)&&l.parentId&&n.has(l.parentId)){i.set(l.id,l.parentId);const e=o.get(l.parentId)??[];e.push(l.id),o.set(l.parentId,e),r.push({id:`rib:${l.parentId}->${l.id}`,from:l.parentId,to:l.id,isSpine:!1,verified:re(l)})}const s=new Map;for(const[l,c]of i){const e=s.get(c)??[];e.push(l),s.set(c,e)}for(const[,l]of o)l.sort((e,t)=>{const a=n.get(e),i=n.get(t);if(!a||!i)return 0;const o=re(a);return o!==re(i)?o?-1:1:a.date.localeCompare(i.date)});return{nodeMap:n,spineSet:a,parentMap:i,ribChildrenMap:o,allChildrenMap:s,edges:r}}function re(e){return"ink"===e?.linkSource||"chain"===e?.linkSource}function se(e,t,n,a,i){let o=1/0,r=-1/0,s=1/0,l=-1/0;for(const c of e.values())c.x<o&&(o=c.x),c.x>r&&(r=c.x),c.y<s&&(s=c.y),c.y>l&&(l=c.y);return{targets:e,edges:t,childrenMap:n,parentMap:a,guides:i,bounds:{minX:Number.isFinite(o)?o-90:-500,maxX:Number.isFinite(r)?r+90:500,minY:Number.isFinite(s)?s-90:-320,maxY:Number.isFinite(l)?l+90:320}}}function le(e,t,n){return"river"===n?function(e,t){const{nodeMap:n,parentMap:a,ribChildrenMap:i,allChildrenMap:o,edges:r}=oe(e,t),s=new Map,l=[];let c=0;const d=new Set;for(let p=0;p<t.length;p++){const e=t[p],a=n.get(e),o=i.get(e)??[];if(p>0){const e=i.get(t[p-1])?.length??0;c+=46+Math.min(50,6*Math.max(e,o.length))}const r=76*Math.sin(.24*p)+32*Math.cos(.11*p);s.set(e,{x:c,y:r});const u=a?.date?.slice(0,4);u&&!d.has(u)&&(d.add(u),l.push({id:`year-${u}`,label:u,x:c,y:-360,height:720,kind:"year"})),o.forEach((e,t)=>{const n=t%2===0?-1:1,a=Math.floor(t/2)+1,o=c+26+24*a,l=r+n*(48+42*a);s.set(e,{x:o,y:l}),(i.get(e)??[]).forEach((e,t)=>{s.set(e,{x:o+42+34*t,y:l+n*(22+20*t)})})})}const u=Array.from(s.values()).map(e=>e.x),h=(Math.min(...u)+Math.max(...u))/2;for(const p of s.values())p.x-=h;for(const p of l)p.x-=h;return se(s,r,o,a,l)}(e,t):"archipelago"===n?function(e,t){const{nodeMap:n,parentMap:a,ribChildrenMap:i,allChildrenMap:o,edges:r}=oe(e,t),s=new Map,l=[],c=[],d=new Set;let u=.75*-Math.PI,h=0;for(let p=0;p<t.length;p++){const e=t[p],a=n.get(e),o=i.get(e)??[],r=0===o.length?28:o.length<=3?62:84+Math.min(34,4*o.length);let m=0,f=0;if(p>0)for(let t=0;t<500;t++){u+=.14/Math.max(1,h/220),h+=2.6;const e=Math.cos(u)*h*1.24,t=Math.sin(u)*h*.92;if(!c.some(n=>Math.hypot(n.x-e,n.y-t)<n.r+r+24)){m=e,f=t;break}}c.push({x:m,y:f,r:r}),s.set(e,{x:m,y:f});const g=a?.date?.slice(0,4);if(g&&!d.has(g)&&(d.add(g),l.push({id:`year-${g}`,label:g,x:m,y:f-r-12,kind:"label"})),o.length){const e=Math.atan2(f,m);o.forEach((t,n)=>{const a=e+n/o.length*Math.PI*2,l=o.length>8&&n%2===1?.96*r:.68*r,c=m+Math.cos(a)*l,d=f+Math.sin(a)*l;s.set(t,{x:c,y:d});const u=i.get(t)??[];u.forEach((e,t)=>{const n=a+.35*(t-(u.length-1)/2);s.set(e,{x:c+42*Math.cos(n),y:d+42*Math.sin(n)})})})}}return se(s,r,o,a,l)}(e,t):function(e,t){const{nodeMap:n,spineSet:a,parentMap:i,ribChildrenMap:o,allChildrenMap:r,edges:s}=oe(e,t),l=new Map,c=[];let d=0;const u=new Map,h=new Set;for(let f=0;f<t.length;f++){const e=t[f],a=n.get(e),i=o.get(e)??[],r=Math.ceil(i.length/2);if(f>0){const e=o.get(t[f-1])?.length??0;d+=46+Math.min(54,6.5*Math.max(e,i.length))}u.set(e,d),l.set(e,{x:d,y:0});const s=a?.date?.slice(0,4);s&&!h.has(s)&&(h.add(s),c.push({id:`year-${s}`,label:s,x:d,y:-310,height:620,kind:"year"}));let p=0,m=0;for(let t=0;t<i.length;t++){const e=i[t],n=t%2===0?-1:1,a=54+44*(-1===n?p++:m++),r=d+.42*a,s=n*a;l.set(e,{x:r,y:s}),(o.get(e)??[]).forEach((e,t)=>{l.set(e,{x:r+48+36*t,y:s+n*(22+24*t)})})}r>=4&&(d+=24)}c.push({id:"backbone-axis",label:"",x:-40,y:0,x2:d+40,y2:0,kind:"backbone"});const p=Array.from(l.values()).map(e=>e.x),m=(Math.min(...p)+Math.max(...p))/2;for(const f of l.values())f.x-=m;for(const f of c)f.x-=m,void 0!==f.x2&&(f.x2-=m);return se(l,s,r,i,c)}(e,t)}const ce=e=>e instanceof Error?e:new Error(String(e));function de(e,t){const n=(0,a.useRef)(e);n.current=e;const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)({data:void 0,error:null,isLoading:!0}),l=(0,a.useCallback)(()=>o(e=>e+1),[]);return(0,a.useEffect)(()=>{let e,t=!1;try{e=n.current()}catch(a){return s({data:void 0,error:ce(a),isLoading:!1}),()=>{t=!0}}return e?(s(e=>({...e,error:null,isLoading:!0})),e.then(e=>{t||s({data:e,error:null,isLoading:!1})}).catch(e=>{t||s({data:void 0,error:ce(e),isLoading:!1})}),()=>{t=!0}):(s({data:void 0,error:null,isLoading:!1}),()=>{t=!0})},[i,...t]),{...r,refetch:l}}function ue(e,t){const n=(0,a.useRef)(e);n.current=e;const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)({data:void 0,error:null,isLoading:!0}),l=(0,a.useCallback)(()=>o(e=>e+1),[]);return(0,a.useEffect)(()=>{let e;try{e=n.current()}catch(a){return void s({data:void 0,error:ce(a),isLoading:!1})}if(!e)return void s({data:void 0,error:null,isLoading:!1});s(e=>({...e,error:null,isLoading:!0}));const t=e.subscribe({next:e=>s({data:e,error:null,isLoading:!1}),error:e=>s({data:void 0,error:ce(e),isLoading:!1})});return()=>t.unsubscribe()},[i,...t]),{...r,refetch:l}}var he=n(9517),pe=n(4129);const me=new Uint8Array(128);for(let gf=0;gf<64;gf++)me[gf<26?gf+65:gf<52?gf+71:gf<62?gf-4:4*gf-205]=gf;const fe=e=>{const t=e.length,n=new Uint8Array(3*(t-Number("="===e[t-1])-Number("="===e[t-2]))/4|0);for(let a=0,i=0;a<t;){const t=me[e.charCodeAt(a++)],o=me[e.charCodeAt(a++)],r=me[e.charCodeAt(a++)],s=me[e.charCodeAt(a++)];n[i++]=t<<2|o>>4,n[i++]=o<<4|r>>2,n[i++]=r<<6|s}return n},ge={descriptors:n.e(883).then(()=>n(1883)).then(e=>e.KsmAssetHub),metadataTypes:n.e(857).then(()=>n(6857)).then(e=>fe("default"in e?e.default:e)),extensions:{},requiredExtensions:{},getMetadata:()=>n.e(986).then(()=>n(2605)).then(e=>fe("default"in e?e.default:e)),genesis:"0x48239ef607d7928874027a43a67689209727dfb3d3dc5e5b03a39bdc2eda771a"},xe={descriptors:n.e(883).then(()=>n(1883)).then(e=>e.KsmPeople),metadataTypes:n.e(857).then(()=>n(6857)).then(e=>fe("default"in e?e.default:e)),extensions:{},requiredExtensions:{},getMetadata:()=>n.e(219).then(()=>n(4600)).then(e=>fe("default"in e?e.default:e)),genesis:"0xc1af4cb4eb3918e5db15086c0cc5ec17fb334f728b7c65dd44bfe1e174ff8b3f"},ve=pe.P;var be=n(1033),ye=n(1671);const we=[{name:"Parity",url:"wss://kusama-asset-hub-rpc.polkadot.io",dev:!1},{name:"Dwellir",url:"wss://asset-hub-kusama-rpc.n.dwellir.com",dev:!1},{name:"Dotters",url:"wss://asset-hub-kusama.dotters.network",dev:!1},{name:"LuckyFriday",url:"wss://rpc-asset-hub-kusama.luckyfriday.io",dev:!1},{name:"OnFinality",url:"wss://assethub-kusama.api.onfinality.io/public-ws",dev:!1},{name:"IBP (legacy)",url:"wss://sys.ibp.network/asset-hub-kusama",dev:!1}],je=[...we,{name:"Local",url:"ws://127.0.0.1:9444",dev:!0},{name:"Chopsticks",url:"ws://127.0.0.1:8000",dev:!0}];function ke(e,t,n=we){if(e)return[e];const a=t?.split(",").map(e=>e.trim()).filter(Boolean);return a?.length?a:n.map(({url:e})=>e)}const Ae=[{name:"Parity",url:"wss://kusama-people-rpc.polkadot.io",dev:!1},{name:"Dwellir",url:"wss://api-people-kusama.n.dwellir.com",dev:!1}];const Me=e=>"undefined"===typeof window?null:new URLSearchParams(window.location.search).get(e),Se=()=>ke(Me("peopleRpc"),void 0,Ae),Ce=e=>"assetHub"===e?ke(Me("rpc"),void 0):Se();function Pe(e,t){return"assetHub"===e?t.getTypedApi(ge):t.getTypedApi(xe)}let $e=function(e){return e[e.initializing=0]="initializing",e[e.connecting=1]="connecting",e[e.connected=2]="connected",e[e.disconnected=3]="disconnected",e[e.error=4]="error",e[e.ready=5]="ready",e}({});const ze=a.createContext({}),Ie={api:null,client:null,state:$e.initializing,error:null,activeProviderEndpoint:null};function Fe({chain:e,children:t}){const n=(0,a.useContext)(ze),[i,o]=(0,a.useState)(Ie);(0,a.useEffect)(()=>{let t=!1,n=null,a=0;const i=e=>{n&&n.getFinalizedBlock().then(()=>{t||e!==a||o(e=>({...e,state:$e.ready,error:null}))}).catch(n=>{t||e!==a||o(e=>({...e,state:$e.error,error:n instanceof Error?n:new Error(String(n))}))})};o({...Ie,state:$e.connecting});const r=function(e,t){const n=Ce(e),a=(0,ye.y8)(n,{onStatusChanged:t});return{client:(0,be.U)(a),endpoint:n[0]??null}}(e,e=>{if(t)return;const n=++a,r=(e=>"uri"in e?e.uri:null)(e);o(t=>({...t,state:"CONNECTED"===e.type?$e.connected:"CONNECTING"===e.type?$e.connecting:"CLOSE"===e.type?$e.disconnected:$e.error,error:"ERROR"===e.type?new Error(String(e.event)):null,activeProviderEndpoint:r??t.activeProviderEndpoint})),"CONNECTED"===e.type&&i(n)});n=r.client;const s=Pe("assetHub"===e?"assetHub":"people",n);return o({api:s,client:n,state:$e.connecting,error:null,activeProviderEndpoint:r.endpoint}),i(a),()=>{t=!0,n?.destroy()}},[e]);const r=(0,a.useMemo)(()=>({...n,[e]:i}),[n,e,i]);return(0,M.jsx)(ze.Provider,{value:r,children:t})}function Ne(e){return(0,a.useContext)(ze)[e]??Ie}const Te=()=>Ne("assetHub"),Le=()=>Ne("people");var De=n(4975),_e=n(1924),Ee=n(3217);function Re(e,t=2){const n=(0,_e.Q)(e);if(!n.isValid)throw new Error("Invalid SS58 address");return(0,_e.I)(t)(n.publicKey)}function Be(e){const t=(0,_e.Q)(e);if(!t.isValid)throw new Error("Invalid SS58 address");return t.publicKey}function He(e,t){if(!e||!t)return!1;try{return n=Be(e),a=Be(t),n.length===a.length&&n.every((e,t)=>e===a[t])}catch{return!1}var n,a}const We=(new TextEncoder).encode("SS58PRE");function qe(e,t=2){if(!Number.isSafeInteger(e)||e<0)return"";const n=e<=239?1:e<65536?2:e<2**32?4:8,a=new Uint8Array(1+n);a[0]=t;let i=BigInt(e);for(let r=0;r<n;r+=1)a[1+r]=Number(0xffn&i),i>>=8n;const o=(0,De.Sx)(Uint8Array.of(...We,...a),{dkLen:64}).subarray(0,1);return Ee.tw.encode(Uint8Array.of(...a,...o))}const Oe=new WeakMap,Ve=new Set;function Ge(e){Oe.delete(e),Ve.forEach(e=>e())}function Ue(e){const t=Oe.get(e);if(t)return t;const n=e.query.Indices.Accounts.getEntries().then(e=>{const t=new Map;return e.forEach(({keyArgs:[e],value:n})=>{const[a,i,o]=n;t.set(e,{owner:a,deposit:i,frozen:o})}),t});return Oe.set(e,n),n}async function Ye(e,t){const n=await function(e){return Ue(e).then(e=>{const t=new Map;return e.forEach((e,n)=>t.set(e.owner,n)),t})}(e),a=[...n.entries()].find(([e])=>He(e,t));return a?qe(a[1]):void 0}var Ke=n(9479);let Xe=null,Ze=null;const Qe=new WeakMap;function Je(e,t){let n=Qe.get(e);if(!n){const t=new Set,a=Promise.resolve().then(()=>(Qe.delete(e),et(e,[...t])));n={accountIds:t,result:a},Qe.set(e,n)}return n.accountIds.add(t),n.result.then(e=>e[t])}const et=(e,t)=>function(e){return Xe===e&&Ze||(Xe=e,Ze=(0,Ke.n)(e)),Ze}(e).getIdentities(t);var tt=n(1519),nt=n(4317),at=n(8929),it=n(4820);const ot=()=>{throw new Error("SocietyProvider is missing")},rt=()=>({data:void 0,error:null,isLoading:!0,refetch:ot}),st=a.createContext({bids:rt(),candidates:rt(),memberEntries:rt(),memberSnapshots:rt(),suspendedMembers:rt(),info:rt(),totals:rt()}),lt=(...e)=>e.find(({error:e})=>e)?.error??null,ct=(e,t)=>e.value===t.value;function dt({children:e}){const{api:t}=Te(),n=ue(()=>t?.query.Society.Bids.watchValue({at:"best"}).pipe((0,tt.F)(ct),(0,nt.T)(({value:e})=>e)),[t]),i=ue(()=>t?.query.Society.Candidates.watchEntries({at:"best"}).pipe((0,at.p)(({deltas:e},t)=>0===t||null!==e),(0,nt.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,candidate:t})))),[t]),o=ue(()=>t?.query.Society.Members.watchEntries({at:"best"}).pipe((0,at.p)(({deltas:e},t)=>0===t||null!==e),(0,nt.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,member:t})))),[t]),r=ue(()=>t?.query.Society.SuspendedMembers.watchEntries({at:"best"}).pipe((0,at.p)(({deltas:e},t)=>0===t||null!==e),(0,nt.T)(({entries:e})=>e.map(({args:[e]})=>e))),[t]),s=ue(()=>t?.query.Society.ChallengeRoundCount.watchValue({at:"best"}).pipe((0,tt.F)(ct),(0,nt.T)(({value:e})=>e)),[t]),l=ue(()=>t&&void 0!==s.data?t.query.Society.DefenderVotes.watchEntries(s.data,{at:"best"}).pipe((0,at.p)(({deltas:e},t)=>0===t||null!==e),(0,nt.T)(({entries:e})=>e.map(({args:[,e],value:t})=>({accountId:e,vote:t})))):void 0,[t,s.data]),c=ue(()=>t?(0,it.z)({founder:t.query.Society.Founder.watchValue({at:"best"}).pipe((0,tt.F)(ct)),head:t.query.Society.Head.watchValue({at:"best"}).pipe((0,tt.F)(ct)),skeptic:t.query.Society.Skeptic.watchValue({at:"best"}).pipe((0,tt.F)(ct)),pot:t.query.Society.Pot.watchValue({at:"best"}).pipe((0,tt.F)(ct)),parameters:t.query.Society.Parameters.watchValue({at:"best"}).pipe((0,tt.F)(ct)),defending:t.query.Society.Defending.watchValue({at:"best"}).pipe((0,tt.F)(ct))}).pipe((0,nt.T)(({founder:e,head:t,skeptic:n,pot:a,parameters:i,defending:o})=>({founder:e.value,head:t.value,skeptic:n.value,pot:a.value,parameters:i.value,defender:o.value?.[0],defenderSkeptic:o.value?.[1]}))):void 0,[t]),d=(0,a.useMemo)(()=>{const e=o.isLoading||l.isLoading||r.isLoading||s.isLoading,t=!e&&o.data&&l.data&&r.data?function(e,t,n){const a=new Map(t.map(({accountId:e,vote:t})=>[e,t])),i=new Set(n);return e.map(({accountId:e,member:t})=>({accountId:e,rank:t.rank,strikes:t.strikes,vouching:t.vouching,payouts:[],paid:0n,vote:a.get(e),isDefenderVoter:a.has(e),isSuspended:i.has(e)}))}(o.data,l.data,r.data):void 0;return{data:t,error:lt(o,l,r,s),isLoading:e,refetch:()=>{o.refetch(),l.refetch(),r.refetch(),s.refetch()}}},[o,l,r,s]),u=(0,a.useMemo)(()=>{const e=n.isLoading||i.isLoading||o.isLoading||r.isLoading||c.isLoading;return{data:!e&&n.data&&i.data&&o.data&&r.data&&c.data?{bidders:n.data.length,candidates:i.data.length,members:o.data.length,maxMembers:c.data.parameters?.max_members??0,suspendedMembers:r.data.length}:void 0,error:lt(n,i,o,r,c),isLoading:e,refetch:()=>{n.refetch(),i.refetch(),o.refetch(),r.refetch(),c.refetch()}}},[n,i,o,r,c]),h=(0,a.useMemo)(()=>({bids:n,candidates:i,memberEntries:o,memberSnapshots:d,suspendedMembers:r,info:c,totals:u}),[n,i,o,d,r,c,u]);return(0,M.jsx)(st.Provider,{value:h,children:e})}function ut(){return(0,a.useContext)(st)}const ht=e=>"string"===typeof e&&/^(Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{55})$/.test(e);async function pt(e,t,n){const a=new AbortController,i=setTimeout(()=>a.abort(),1e4);try{const i=await fetch(e,{...t,signal:a.signal});return i.ok?await n(i):void 0}catch{return}finally{clearTimeout(i)}}const mt=e=>pt(`/${e}`,{cache:"no-cache"},e=>e.json()),ft=async e=>!0===await pt(e,{method:"HEAD"},()=>!0);async function gt(){const e=await mt("poi.json");return ht(e?.folderHash)?e.folderHash:""}async function xt(e){if(!ht(e))return"";const t="https://gateway.pinata.cloud";return await ft(`${t}/ipfs/${e}/`)?t:""}async function vt(){const{gateway:e,images:t}=await mt("poi-bulletin.json")??{},n=Object.values(t??{})[0];if("string"===typeof e&&"string"===typeof n)return await ft(`${e}/ipfs/${n}`)?{gateway:e,images:t}:void 0}const bt=({gateway:e,folderHash:t,bulletin:n,member:a})=>{const i=[];return n?.images[a]&&i.push(`${n.gateway}/ipfs/${n.images[a]}`),e&&t&&i.push(`${e}/ipfs/${t}/${a}.jpg`),i};let yt;async function wt(e){return e?"https://gateway.pinata.cloud":""}function jt(){return de(()=>yt??=async function(){const[e,t]=await Promise.all([gt().then(async e=>({folderHash:e,gateway:await wt(e)})),vt()]);return e.gateway||t?{...e,bulletin:t}:null}().then(e=>(e||(yt=void 0),e),e=>{throw yt=void 0,e}),[])}var kt=n(5994),At=n(7858),Mt=n(6461);const St=({value:e,size:t,theme:n,className:i=""})=>{const o=(0,a.useId)(),r=(0,a.useRef)(null),[s,l]=(0,a.useState)(0);return(0,a.useEffect)(()=>{if(!s)return;const e=setTimeout(()=>l(0),1500);return()=>clearTimeout(e)},[s]),(0,M.jsxs)("span",{ref:r,style:{display:"contents"},children:[(0,M.jsx)(kt.A,{value:e,size:t,theme:n,className:i,onCopy:()=>l(Date.now())}),(0,M.jsx)(At.A,{target:()=>r.current?.firstElementChild,show:s>0,placement:"top",children:(0,M.jsx)(Mt.A,{id:o,children:"Copied"})})]})};function Ct({accountId:e,thumbnail:t=!1}){const n=jt();if(n.isLoading)return(0,M.jsx)($t,{thumbnail:t});if(!n.data)return(0,M.jsx)(Pt,{accountId:e,thumbnail:t});const a=bt({...n.data,member:e});return(0,M.jsx)(zt,{urls:a,accountId:e,thumbnail:t},a.join())}function Pt({accountId:e,thumbnail:t}){return t?(0,M.jsx)("span",{title:"Proof-of-Ink unavailable",children:(0,M.jsx)(St,{value:e,size:40,theme:"polkadot"})}):(0,M.jsx)("p",{children:"Proof-of-Ink unavailable for this account."})}function $t({thumbnail:e}){return(0,M.jsx)(u.A,{animation:"border",size:e?"sm":void 0,role:"status",variant:"secondary",children:(0,M.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink"})})}function zt({urls:e,accountId:t,thumbnail:n=!1}){const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(!1),l=e[i];if(!l)return(0,M.jsx)(Pt,{accountId:t,thumbnail:n});const c=(0,M.jsx)(It,{src:l,alt:`Proof-of-Ink for ${t}`,$thumbnail:n,loading:n?"lazy":"eager",hidden:!r&&!n,onLoad:()=>s(!0),onError:()=>o(i+1)});return(0,M.jsxs)(M.Fragment,{children:[!r&&!n&&(0,M.jsx)($t,{thumbnail:!1}),n?c:(0,M.jsx)("a",{href:l,target:"_blank",rel:"noopener noreferrer","aria-label":"Open Proof-of-Ink image",children:c})]})}const It=l.Ay.img`
  width: ${({$thumbnail:e})=>e?"40px":"100%"};
  height: ${({$thumbnail:e})=>e?"40px":"auto"};
  max-width: 100%;
  max-height: 50vh;
  object-fit: ${({$thumbnail:e})=>e?"cover":"contain"};
  border-radius: 4px;
`;var Ft=n(914),Nt=n(2456);const Tt=n.p+"static/media/copy-icon.36929213.svg";function Lt({content:e}){const t=(0,a.useRef)(null),[n,i]=(0,a.useState)(!1);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("img",{src:Tt,ref:t,className:"mx-auto",style:{cursor:"pointer",width:"36pt",height:"36pt"},onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1e3)}}),(0,M.jsx)(At.A,{target:t.current,show:n,placement:"right",children:e=>(0,M.jsx)(Mt.A,{...e,children:"Copied to clipboard!"})})]})}function Dt({accountId:e}){return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Ft.A,{children:(0,M.jsx)(Nt.A,{className:"d-flex justify-content-center",children:(0,M.jsx)(St,{value:e,size:100,theme:"polkadot"})})}),(0,M.jsx)(Ft.A,{children:(0,M.jsx)(_t,{className:"mx-auto",children:e})}),(0,M.jsx)(Ft.A,{className:"mt-3",children:(0,M.jsx)(Lt,{content:e})})]})}const _t=(0,l.Ay)(Ft.A)`
  margin-top: 30px;
  word-break: break-all;
  display: inline-block;
  width: 27ch;
  font-family: monospace;
`;function Et({error:e,onRetry:t}){return(0,M.jsxs)(c.A,{variant:"danger",className:"text-center",children:[(0,M.jsx)("div",{children:"Unable to load blockchain data."}),(0,M.jsx)("small",{children:e.message}),t&&(0,M.jsx)("div",{children:(0,M.jsx)(d.A,{className:"mt-2",size:"sm",variant:"outline-light",onClick:t,children:"Retry"})})]})}function Rt({center:e=!0,small:t=!1}){const n=e?"mx-auto d-block":"";return t?(0,M.jsx)(u.A,{animation:"border",variant:"primary",className:n,size:"sm","data-test":"loading-spinner"}):(0,M.jsx)(u.A,{animation:"border",variant:"primary",className:n,"data-test":"loading-spinner"})}var Bt=n(3553);function Ht({show:e,placement:t,onClose:n,header:a=(0,M.jsx)("div",{}),children:i}){return(0,M.jsxs)(Wt,{show:e,onHide:n,placement:t,backdrop:!0,children:[(0,M.jsx)(Bt.A.Header,{closeButton:!0,closeVariant:"white",children:a}),(0,M.jsx)(Bt.A.Body,{children:i})]})}const Wt=(0,l.Ay)(Bt.A)`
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
`;function qt({accountId:e,show:t,onClose:n,placement:a="end",title:i="Account details",children:o}){return(0,M.jsx)(Ht,{show:t,placement:a,onClose:n,header:(0,M.jsx)("h3",{children:i}),children:(0,M.jsxs)(M.Fragment,{children:[t&&(0,M.jsx)(Ot,{accountId:e},e),o]})})}function Ot({accountId:e}){const t=Le(),n=Te(),{memberEntries:a}=ut(),i=a.data?.find(t=>He(t.accountId,e))?.member,o=de(()=>t.api&&t.state===$e.ready?Je(t.api,e):void 0,[t.api,t.state,e]),r=de(()=>n.api?Ye(n.api,e):void 0,[n.api,e]),s=o.data?.info,l=t.state===$e.error||t.state===$e.disconnected,c=[["Name",s?.display],["Legal name",s?.legal],["Email",s?.email],["Web",s?.web],["Matrix",s?.matrix],["Twitter",s?.twitter]].filter(([,e])=>e);return(0,M.jsxs)(h.A,{children:[(0,M.jsx)(Dt,{accountId:e}),i&&(0,M.jsxs)("div",{className:"mt-3 d-flex justify-content-center gap-2",children:[(0,M.jsx)(he.A,{pill:!0,children:"CYBORG"}),(0,M.jsxs)(he.A,{pill:!0,children:["Rank: ",i.rank]}),(0,M.jsxs)(he.A,{pill:!0,children:["Strikes: ",i.strikes]})]}),(0,M.jsx)("div",{className:"mt-3 text-center",children:(0,M.jsx)("a",{href:`https://kusama.subscan.io/account/${e}`,target:"_blank",rel:"noopener noreferrer",children:"View on Subscan"})}),r.error?(0,M.jsxs)("section",{className:"mt-4","aria-label":"Account index",children:[(0,M.jsx)("h4",{children:"Index"}),(0,M.jsx)(Et,{error:r.error,onRetry:()=>{n.api&&Ge(n.api),r.refetch()}})]}):void 0!==r.data&&(0,M.jsxs)("p",{className:"mt-4",children:["Index: ",r.data]}),(0,M.jsxs)("section",{className:"mt-4","aria-label":"On-chain identity",children:[(0,M.jsx)("h4",{children:"Identity"}),o.error?(0,M.jsx)(Et,{error:o.error,onRetry:o.refetch}):l?(0,M.jsx)("p",{children:"Identity unavailable while People chain is disconnected."}):o.isLoading||t.state!==$e.ready?(0,M.jsx)(Rt,{}):c.length?(0,M.jsx)(Vt,{children:c.map(([e,t])=>(0,M.jsxs)("div",{children:[(0,M.jsx)("dt",{children:e}),(0,M.jsx)("dd",{children:t})]},e))}):(0,M.jsx)("p",{children:"No on-chain identity set."})]}),(0,M.jsxs)("section",{className:"mt-4","aria-label":"Proof-of-Ink",children:[(0,M.jsx)("h4",{children:"Proof-of-Ink"}),(0,M.jsx)(Ct,{accountId:e})]})]})}const Vt=l.Ay.dl`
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
`,Gt=[{id:"spine",label:"Spine"},{id:"river",label:"Chain River"},{id:"archipelago",label:"Archipelago"}],Ut=[{id:"head",label:"Head",color:"#E6007A"},{id:"active",label:"Active",color:"#E2E8F0"},{id:"suspended",label:"Suspended",color:"#F59E0B",dashed:!0},{id:"former",label:"Former",color:"#64748B"}];function Yt(){const e=de(y,[]),[t,n]=(0,a.useState)("spine"),[i,o]=(0,a.useState)("all"),[r,s]=(0,a.useState)(""),[l,m]=(0,a.useState)(null),[f,g]=(0,a.useState)(null),[x,v]=(0,a.useState)(null),[b,w]=(0,a.useState)(null),[j,k]=(0,a.useState)(!1),[S,C]=(0,a.useState)(null),[$,z]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),I=(0,a.useRef)(0);(0,a.useEffect)(()=>{window.scrollTo(0,0);const e=window.matchMedia?.("(prefers-reduced-motion: reduce)");if(!e)return;const t=()=>z(e.matches);return e.addEventListener?.("change",t),()=>e.removeEventListener?.("change",t)},[]);const F=(0,a.useMemo)(()=>e.data?.nodes??[],[e.data]),N=(0,a.useMemo)(()=>e.data?.spine??[],[e.data]),T=(0,a.useMemo)(()=>new Map(F.map(e=>[e.id,e])),[F]),L=(0,a.useMemo)(()=>le(F,N,t),[F,N,t]),D=(0,a.useMemo)(()=>Array.from(new Set(F.map(e=>e.date))).sort(),[F]),_=(0,a.useMemo)(()=>null!==S&&D.length?S>=D.length-1?null:D[Math.max(0,S)]:null,[S,D]);(0,a.useEffect)(()=>{if(!j||!D.length)return;const e=window.setInterval(()=>{C(e=>{const t=(e??0)+1;return t>=D.length-1?(k(!1),null):t})},110);return()=>clearInterval(e)},[j,D]),(0,a.useEffect)(()=>{const e=e=>{"Escape"===e.key&&g(null)};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]);const E=(0,a.useCallback)((e,t=1.35)=>{const n=L.targets.get(e);n&&(I.current+=1,w({x:n.x,y:n.y,zoom:t,nonce:I.current}))},[L.targets]),R=(0,a.useCallback)(()=>{const{minX:e,maxX:t,minY:n,maxY:a}=L.bounds,i=Math.max(400,t-e),o=Math.max(300,a-n),r=Math.max(320,window.innerWidth-96),s=Math.max(300,window.innerHeight-160),l=Math.max(.18,Math.min(.95,Math.min(r/i,s/o)));I.current+=1,w({x:(e+t)/2,y:(n+a)/2,zoom:l,nonce:I.current})},[L.bounds]),B=(0,a.useCallback)(e=>{g(e),E(e,1.35)},[E]),H=(0,a.useCallback)(()=>{j?k(!1):(g(null),(null===S||S>=D.length-1)&&C(0),k(!0))},[j,S,D.length]),W=f?T.get(f)??null:null,q=W?L.parentMap.get(W.id)??null:null,O=x?T.get(x)??null:null,V=q?T.get(q)??null:null,G=(0,a.useMemo)(()=>W?(L.childrenMap.get(W.id)??[]).map(e=>T.get(e)).filter(e=>Boolean(e)):[],[W,L.childrenMap,T]);return(0,M.jsxs)(Kt,{children:[e.error&&(0,M.jsx)(Xt,{children:(0,M.jsxs)(c.A,{variant:"warning",children:[(0,M.jsx)("p",{className:"mb-2",children:"Could not load the Proof-of-Ink chain."}),(0,M.jsx)(d.A,{variant:"outline-light",size:"sm",onClick:e.refetch,children:"Retry"})]})}),!e.data&&!e.error&&(0,M.jsx)(Xt,{children:(0,M.jsx)(u.A,{animation:"border",role:"status",variant:"primary",children:(0,M.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink chain"})})}),e.data&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(te,{nodes:F,layout:L,gateway:e.data.gateway,viewMode:t,stateFilter:i,searchQuery:r,selectedId:f,hoveredId:l,visibleCutoffDate:_,cameraTarget:b,reducedMotion:$,onHover:m,onSelect:g}),(0,M.jsxs)(Zt,{children:[(0,M.jsxs)(Qt,{children:[(0,M.jsx)(Jt,{children:"Proof-of-Ink Chain"}),(0,M.jsxs)(en,{children:[e.data.stats.total," proofs"]})]}),(0,M.jsx)(tn,{role:"tablist","aria-label":"Chain layout",children:Gt.map(e=>(0,M.jsx)(nn,{type:"button",role:"tab","aria-selected":t===e.id,$active:t===e.id,onClick:()=>n(e.id),children:e.label},e.id))}),(0,M.jsxs)(an,{children:[(0,M.jsxs)(on,{children:[(0,M.jsx)(p.VxX,{size:11}),(0,M.jsx)(rn,{type:"text",value:r,placeholder:"Index or address\u2026","aria-label":"Search by index or address",onChange:e=>{const t=e.target.value;if(s(t),t.trim().length>=3){const e=t.trim().toLowerCase(),n=F.find(t=>t.index?.toLowerCase()===e||t.name?.toLowerCase()===e||t.id.toLowerCase().startsWith(e));n&&E(n.id,1.4)}}}),r&&(0,M.jsx)(sn,{type:"button",onClick:()=>s(""),"aria-label":"Clear search",children:(0,M.jsx)(p.V2x,{size:11})})]}),(0,M.jsx)(ln,{type:"button",onClick:R,title:"Fit view","aria-label":"Fit view",children:(0,M.jsx)(p._AH,{size:11})})]})]}),W&&(0,M.jsx)(P,{node:W,parentNode:V,childNodes:G,gateway:e.data.gateway,onClose:()=>g(null),onSelectNode:B,onOpenProfile:e=>v(e)}),(0,M.jsxs)(cn,{children:[(0,M.jsx)(dn,{"aria-label":"Filter by member state",children:Ut.map(e=>{const t=i===e.id;return(0,M.jsxs)(un,{type:"button",$active:t,$dimmed:"all"!==i&&!t,onClick:()=>o(t=>t===e.id?"all":e.id),children:[(0,M.jsx)(hn,{$color:e.color,$dashed:e.dashed}),(0,M.jsx)("span",{children:e.label})]},e.id)})}),(0,M.jsxs)(pn,{children:[(0,M.jsx)(mn,{type:"button",onClick:H,"aria-label":j?"Pause timeline":"Play timeline",children:j?(0,M.jsx)(p.kwt,{size:10}):(0,M.jsx)(p.gSK,{size:10})}),(0,M.jsx)(fn,{type:"range",min:0,max:Math.max(0,D.length-1),value:S??Math.max(0,D.length-1),"aria-label":"Timeline scrubber",onChange:e=>{k(!1);const t=Number(e.target.value);C(t>=D.length-1?null:t)}}),(0,M.jsx)(gn,{children:_??"2020 \u2014 2026"}),null!==S&&(0,M.jsx)(xn,{type:"button",onClick:()=>{k(!1),C(null)},"aria-label":"Reset timeline",children:(0,M.jsx)(p.CLj,{size:10})})]})]})]}),x&&(0,M.jsx)(qt,{accountId:x,show:!0,onClose:()=>v(null),placement:"start",children:O&&(0,M.jsxs)(h.A,{as:"section",className:"mb-4","aria-label":"Society membership",children:[(0,M.jsx)("h4",{children:"Society membership"}),(0,M.jsxs)("p",{children:["Joined ",A(O)]})]})})]})}const Kt=l.Ay.main`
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
`,Xt=l.Ay.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
`,Zt=l.Ay.header`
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
`,Qt=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  padding: 7px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`,Jt=l.Ay.h1`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #ffffff;
`,en=l.Ay.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`,tn=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`,nn=l.Ay.button`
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
`,an=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`,on=l.Ay.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  color: rgba(255, 255, 255, 0.45);
`,rn=l.Ay.input`
  width: 132px;
  border: 0;
  background: transparent;
  color: #ffffff;
  font-size: 11.5px;
  outline: none;

  &::placeholder {
    color: rgba(255, 255, 255, 0.36);
  }
`,sn=l.Ay.button`
  border: 0;
  padding: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
`,ln=l.Ay.button`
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
`,cn=l.Ay.div`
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
`,dn=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`,un=l.Ay.button`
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
`,hn=l.Ay.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px ${({$dashed:e})=>e?"dashed":"solid"} ${({$color:e})=>e};
`,pn=l.Ay.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`,mn=l.Ay.button`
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
`,fn=l.Ay.input`
  width: 180px;
  accent-color: ${e=>e.theme.colors.primary};
  cursor: pointer;

  @media (max-width: 768px) {
    width: 120px;
  }
`,gn=l.Ay.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  min-width: 78px;
  text-align: right;
`,xn=l.Ay.button`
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
`,vn=n.p+"static/media/canary-bidder.3134d839.webp",bn=n.p+"static/media/canary-candidate.cbb015ba.webp",yn=n.p+"static/media/canary-cyborg.d779f811.webp",wn=n.p+"static/media/canary-defender.55cfbf3b.webp",jn=n.p+"static/media/canary-human.0849fc50.webp",kn=n.p+"static/media/canary-ranked.63ce5e71.webp",An=["human","bidder","candidate","cyborg","ranked"],Mn=e=>An.indexOf("defender"===e?"cyborg":e)+1,Sn=["vote","defenderVote","vouch","payouts"],Cn={human:{name:"Human",canary:jn,description:"Your journey starts here. Submit a bid to join the Kusama Society.",actions:["bid"]},bidder:{name:"Bidder",canary:vn,description:"Your bid is waiting to be accepted. Once selected, you become a Candidate.",actions:["unbid"]},candidate:{name:"Candidate",canary:bn,description:"Provide Proof of Ink for members to review. If approved, claim membership after the voting period.",actions:["proof","claim"]},cyborg:{name:"Cyborg",canary:yn,description:"Welcome to the Kusama Society. Vote on candidates, vouch for new members and join the collective.",actions:Sn},ranked:{name:"Ranked",canary:kn,description:"You\u2019re a ranked member of the Society. Vote on candidates, vouch for bidders and review challenges.",actions:Sn},defender:{name:"Defender",canary:wn,description:"Your membership is being challenged. Show members that your Proof of Ink still exists.",actions:["proof","vote","vouch","payouts"]}};function Pn(e,t,n){return!(!n.connected||!n.ready||t!==n.level)&&(!!Cn[n.level].actions.includes(e)&&("claim"===e?n.canSign&&n.isClaimPeriod:"unbid"===e?n.canSign&&n.hasDepositBid:"vote"===e?n.isVotingPeriod:"defenderVote"!==e||n.hasDefender))}var $n=n(2242);function zn(e,t,n,a){return a.some(({accountId:t})=>He(t,e))?"cyborg":n.some(({accountId:t})=>He(t,e))?"candidate":t.some(({who:t})=>He(t,e))?"bidder":"human"}var In=n(857);const Fn=n.p+"static/media/nova-wallet-logo.3d4d2ad1.svg";class Nn extends In.g1{constructor(...e){super(...e),this.extensionName="polkadot-js",this.title="Nova Wallet",this.installUrl="https://novawallet.io",this.logo={src:Fn,alt:"Nova Wallet Logo"}}get installed(){const e=window?.injectedWeb3?.[this.extensionName],t=window?.walletExtension?.isNovaWallet;return!(!e||!t)}}const Tn=["talisman","subwallet-js","polkadot-js","enkrypt","polkagate"],Ln=[...(0,In.dz)().filter(({extensionName:e})=>Tn.includes(e)),new Nn],Dn="ksm-activity",_n=new Map,En=new Set;let Rn={entries:(()=>{try{const e="undefined"===typeof localStorage?null:localStorage.getItem(Dn);return(e?JSON.parse(e):[]).filter(e=>"connection"!==e.kind||"success"===e.status).map(e=>"pending"===e.status?{...e,status:"unknown",detail:"The page was reloaded before the result was known. Check the explorer before retrying.",retryable:!1,seen:!1}:{...e,retryable:!1})}catch{return[]}})(),pulse:0};const Bn=e=>{Rn=e;try{localStorage.setItem(Dn,JSON.stringify(e.entries))}catch{}En.forEach(e=>e())},Hn=(e,t,n)=>{const a=t,i=Date.now(),o=Rn.entries.find(t=>t.id===e),r=a.status??o?.status??"info",s="error"===r||"unknown"===r,l={kind:"info",title:"",...o,...a,id:e,status:r,createdAt:o?.createdAt??i,updatedAt:i,seen:!o||s&&o.status!==r?!s:o.seen};n&&_n.set(e,n);const c=(o?Rn.entries.map(t=>t.id===e?l:t):[l,...Rn.entries]).filter((e,t)=>t<20||"pending"===e.status),d=o?.status!==r,u=!o&&"tx"===l.kind||d&&(s||"connection"===l.kind);Bn({entries:c,pulse:u?Rn.pulse+1:Rn.pulse})},Wn={upsert:Hn,message:(e,t,{detail:n,id:a=`msg-${Date.now()}-${Math.random().toString(36).slice(2,7)}`}={})=>Hn(a,{kind:"info",status:e,title:t,detail:n}),markAllSeen:()=>{Rn.entries.some(e=>!e.seen)&&Bn({...Rn,entries:Rn.entries.map(e=>({...e,seen:!0}))})},clearCompleted:()=>Bn({...Rn,entries:Rn.entries.filter(e=>"pending"===e.status)}),reset:()=>{_n.clear(),Bn({entries:[],pulse:Rn.pulse})},retry:e=>_n.get(e)?.()},qn=e=>(En.add(e),()=>En.delete(e)),On=()=>Rn,Vn=localStorage.getItem("activeAccount");let Gn;if(Vn&&"undefined"!==Vn)try{Gn=JSON.parse(Vn)}catch(ff){console.error(ff)}const Un={activeAccount:Gn,setActiveAccount:()=>{},level:"human",isLevelLoading:!1,isSignerLoading:!1,txCreator:void 0},Yn=a.createContext(Un),Kn=({children:e})=>{const{bids:t,candidates:n,memberEntries:i}=ut(),[o,r]=(0,a.useState)(Gn),[s,l]=(0,a.useState)(void 0),[c,d]=(0,a.useState)(Boolean(Gn));(0,a.useEffect)(()=>{if(!o)return l(void 0),void d(!1);let e=!1;d(!0);return(async()=>{const t=Ln.find(e=>e.extensionName===o.source);try{await(t?.enable("Kusama Society"));const n=t?.signer;if(!n?.signPayload||!n.signRaw)throw new Error("This wallet does not expose a compatible signer.");const a=(0,$n.q)(o.address,n.signPayload,n.signRaw);e||(l(()=>a),d(!1))}catch(ff){e||(l(void 0),d(!1),Wn.message("error","Wallet signer unavailable",{detail:ff instanceof Error?ff.message:String(ff),id:"wallet-signer"}))}})(),()=>{e=!0}},[o]);const u=Boolean(o&&(t.isLoading||n.isLoading||i.isLoading||!t.data||!n.data||!i.data)),h=(0,a.useMemo)(()=>o&&t.data&&n.data&&i.data?zn(o.address,t.data,n.data,i.data):"human",[o,t.data,n.data,i.data]);return(0,M.jsx)(Yn.Provider,{value:{level:h,isLevelLoading:u,isSignerLoading:c,activeAccount:o,setActiveAccount:e=>{r(e),l(void 0),localStorage.setItem("activeAccount",JSON.stringify(e))},txCreator:s},children:e})},Xn=()=>({...(0,a.useContext)(Yn)});function Zn(e,t=!0,n=!1){if(void 0===e||null===e)return t?"0 KSM":"0";const a="bigint"===typeof e?e:BigInt(e),i=a<0n,o=i?-a:a,r=o/10n**BigInt(12),s=(o%10n**BigInt(12)).toString().padStart(12,"0").slice(0,4),l=`${i?"-":""}${new Intl.NumberFormat("en-US",{maximumFractionDigits:0}).format(r)}${n?"":`.${s}`}`;return t?`${l} KSM`:l}function Qn(e){const t=Math.floor(Math.abs(e)/1e3);return{days:Math.floor(t/86400),hours:Math.floor(t%86400/3600),minutes:Math.floor(t%3600/60),seconds:t%60}}function Jn(e){const t=Qn(e);return[t.days?`${t.days} ${1===t.days?"day":"days"}`:null,t.hours?`${t.hours} ${1===t.hours?"hr":"hrs"}`:null,t.minutes?`${t.minutes} ${1===t.minutes?"min":"mins"}`:null,t.seconds?`${t.seconds} ${t.seconds,"s"}`:null].filter(e=>Boolean(e)).slice(0,2).join(" ")}const ea=e=>Qn(Math.abs(6e3*e));function ta(e,t,n,a){const i=n-(e%(t+n)-t);return{percentageDone:100-100*i/n,time:ea(i)}}function na(e,t,n,a){const i=t-e%(t+n);return{percentageDone:100-100*i/t,time:ea(i)}}function aa(e,t,n){const a=t-e%t;return{percentageDone:100-100*a/t,time:ea(a)}}function ia(e,t,n){return n%(e+t)<e}const oa={candidateDeposit:0n,challengePeriod:0,maxCandidateIntake:0,graceStrikes:0,palletId:"",periodSpend:0n,rotationPeriod:0,votingPeriod:0,claimPeriod:0,wrongSideDeduction:0n};function ra(){const{api:e}=Te(),{info:t}=ut(),n=de(()=>e?Promise.all([e.constants.Society.PalletId(),e.constants.Society.GraceStrikes(),e.constants.Society.PeriodSpend(),e.constants.Society.VotingPeriod(),e.constants.Society.ClaimPeriod(),e.constants.Society.ChallengePeriod()]).then(([e,n,a,i,o,r])=>({palletId:e,graceStrikes:n,periodSpend:a,votingPeriod:i,claimPeriod:o,rotationPeriod:i+o,challengePeriod:r,maxCandidateIntake:t.data?.parameters?.max_intake??0,candidateDeposit:t.data?.parameters?.candidate_deposit??0n,wrongSideDeduction:0n})):void 0,[e,t.data?.parameters]);return{...n,error:n.error??t.error,isLoading:n.isLoading||t.isLoading,refetch:()=>{n.refetch(),t.refetch()},...n.data??oa}}function sa(e){const{api:t}=Te(),n=ue(()=>t?.query.ParachainSystem.LastRelayChainBlockNumber.watchValue({at:"best"}),[t]);return n.data?.value??null}function la(){const e=Xn(),{info:t,bids:n,candidates:a,memberEntries:i}=ut(),o=e.activeAccount?.address,r="cyborg"===e.level?i.data?.find(({accountId:e})=>He(e,o))?.member:void 0,s=function(e,t,n,a=0){return e?"cyborg"!==t?t:He(e,n)?"defender":a>0?"ranked":"cyborg":"human"}(o,e.level,t.data?.defender,r?.rank);return{account:e,level:s,member:r,error:n.error??a.error??i.error??t.error,loading:Boolean(o&&(e.isLevelLoading||t.isLoading||!t.data)),bids:n,info:t}}const ca=(0,l.Ay)(Ft.A)`
  line-height: 3;

  & .text-end {
    padding-right: 36px;
  }

  * {
    color: ${e=>e.theme.colors.lightGrey};
  }
`,da=(0,l.Ay)(ca)`
  background-color: ${e=>e.theme.colors.darkGrey};
  border-radius: 6px;
  margin-top: 10px;

  * {
    color: ${e=>e.theme.colors.white};
  }
`,ua=l.Ay.a.attrs(()=>({target:"_blank",rel:"noreferrer"}))``,ha=(0,l.Ay)(d.A).attrs(()=>({variant:"primary"}))``,pa=((0,l.Ay)(ha).attrs(()=>({size:"lg"}))``,(0,l.Ay)(d.A).attrs(()=>({variant:"outline-primary",size:"lg"}))`
  text-shadow: 2px 2px #000;
  &:hover {
    text-shadow: none;
  }
`),ma=((0,l.Ay)(d.A).attrs(()=>({variant:"secondary",size:"lg"}))``,(0,l.Ay)(d.A).attrs(()=>({variant:"outline-secondary",size:"lg"}))`
  text-shadow: 2px 2px #000;
  &:hover {
    text-shadow: none;
  }
`),fa={human:[77.5,42.5],bidder:[74.9,43.875],candidate:[70.9,44.25],cyborg:[72.8,67.75],defender:[39.7,51.625],ranked:[67.1,38.375]},ga=({level:e,current:t,waypoint:n,thumbnail:a})=>{const i=Cn[e],[o,r]=fa[e],s=n&&("bidder"===e||"cyborg"===e);return(0,M.jsxs)(ba,{"data-artwork":e,$thumbnail:a,children:[(0,M.jsx)("img",{src:i.canary,alt:a?"":`${i.name} journey canary`,loading:"lazy",style:s?{transform:"scaleX(-1)"}:void 0}),(n||t)&&(0,M.jsx)(va,{"data-waypoint":e,"data-current":t,"aria-hidden":"true",style:{left:`${s?100-o:o}%`,top:`${r}%`}})]})},xa=l.i7`
  from { opacity: 0.9; transform: scale(1); }
  to { opacity: 0; transform: scale(3); }
`,va=l.Ay.span`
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
      @media (prefers-reduced-motion: no-preference) { animation: ${xa} 2.2s ease-out infinite; }
    }
  }
`,ba=l.Ay.span`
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
    ${va}:not([data-current='true']) {
      background: #111820;
      border-color: ${e=>e.theme.colors.secondary};
    }
  }
`;function ya({children:e}){const t=(0,a.useRef)(null),[n,i]=(0,a.useState)();return(0,a.useLayoutEffect)(()=>{const e=t.current,n=new ResizeObserver(()=>{const{left:t,top:n,width:a}=e.getBoundingClientRect(),o=window.innerWidth<768,r=a=>{const i=e.querySelector(`[data-waypoint="${a}"]`),o=i.getBoundingClientRect(),r=i.closest("[data-artwork]").getBoundingClientRect();return{x:o.left+o.width/2-t,y:o.top+o.height/2-n,top:r.top-n,bottom:r.bottom-n}},s=An.map(r),l=s[An.indexOf("cyborg")],c=r("defender"),d=s.slice(1).map((e,t)=>{const n=n=>function(e,t,n,a,i,o){const r=`M${e.x} ${e.y}`,s=i%2===0?1:-1;if(a){const n=e.bottom+6,a=t.top-6,i=s*(13+2*o);return`${r} C${e.x-24} ${e.y+28} 22 ${n-30} 22 ${n}\n      ${function(e,t,n){const a=n=>e+(t-e)*n;return`C${22+n} ${a(.16)} ${22-1.35*n} ${a(.24)} 18 ${a(.41)}\n    S${22+1.6*n} ${a(.65)} 22 ${a(.77)}\n    Q${22-n} ${a(.92)} 22 ${t}`}(n,a,i)} C34 ${a+28} ${t.x-46} ${t.y-34} ${t.x} ${t.y}`}const l=.5*n,c=s*n*(.085+.014*o),d=n=>e.y+(t.y-e.y)*n,u=[.32,.41,.29,.24][i]+s*o*.025;return`${r} C${e.x+c} ${d(.06)} ${l+c} ${d(.12)} ${l+.52*c} ${d(u)}\n    C${l+.25*c} ${d(u+.08)} ${l-c} ${d(.55)} ${l-.58*c} ${d(.66)}\n    S${t.x-c} ${d(.82)} ${t.x} ${t.y}`}(s[t],e,a,o,t,n).replace(/\s+/g," ");return{d:n(-1),style:{"--sway":`path("${n(1)}")`}}}),u=.46*(c.y-l.y),h=`M${l.x} ${l.y} C${l.x-16} ${l.y+u}\n        ${c.x+16} ${c.y-u} ${c.x} ${c.y}`;i({main:d,branch:h})});return n.observe(e),e.querySelectorAll("li, aside").forEach(e=>n.observe(e)),()=>n.disconnect()},[]),(0,M.jsxs)(ka,{ref:t,children:[n?.main.map(({d:e,style:t},a)=>(0,M.jsxs)("svg",{"aria-hidden":"true",style:{zIndex:a+1},children:[(0,M.jsx)("path",{d:e,style:t}),"cyborg"===An[a]&&(0,M.jsx)("path",{d:n.branch,stroke:"#01ffff",strokeDasharray:"1 5.5"})]},An[a])),(0,M.jsx)("ol",{"aria-label":"The journey",children:e})]})}const wa=l.i7`to { stroke-dashoffset: -52; }`,ja=l.i7`to { d: var(--sway); }`,ka=l.Ay.div`
  position: relative;
  isolation: isolate;
  ol { margin: 0; padding: 0; list-style: none; }
  ${An.map(e=>`\n    [data-artwork='${e}'] img { z-index: ${Mn(e)-1}; }\n  `).join("")}
  [data-artwork='defender'] img { z-index: ${Mn("cyborg")}; }
  [data-artwork] img { position: relative; }
  [data-waypoint] { z-index: ${An.length}; }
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
      animation: ${wa} 5s linear infinite;
      path:first-child { animation: ${ja} 4s ease-in-out infinite alternate; }
    }
  }
`,Aa=({children:e,to:t,allowActiveClick:n=!1,...a})=>{const{search:i,pathname:r}=(0,o.zy)(),s=r===t||r===t+"/"||r.startsWith(t+"/");return(0,M.jsx)(Ma,{to:t+i,...a,$selected:s,$allowActiveClick:n,"aria-current":s?"page":void 0,children:e})},Ma=(0,l.Ay)(s.N_)`
  color: ${e=>e.$selected&&"white !important"};
  pointer-events: ${e=>e.$selected&&!e.$allowActiveClick?"none":"auto"};
  cursor: ${e=>e.$selected&&!e.$allowActiveClick?"default":"pointer"};
`,Sa={human:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h3",{children:"Connect your wallet"}),(0,M.jsxs)("p",{children:["Choose a Polkadot account in ",(0,M.jsx)(Aa,{to:"/profile",children:"your profile"}),". Use this account throughout the journey, from your first bid to your membership claim."]}),(0,M.jsxs)("p",{children:["Before you bid, check the ",(0,M.jsx)(Aa,{to:"/explore/poi/rules",children:"Proof of Ink rules"}),"."]})]}),bidder:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h3",{children:"Place a Bid"}),(0,M.jsxs)("p",{children:[(0,M.jsx)(Aa,{to:"/explore/bidders",children:"Bid the amount of KSM"})," you want to receive for getting your tattoo. Keep enough KSM in your account for transaction fees."]}),(0,M.jsx)("p",{children:"It\u2019s a reverse auction. The lowest bids go first, until the round runs out of places or the pot can\u2019t cover the next bid. Wait for acceptance before getting inked."})]}),candidate:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h3",{children:"Show your Proof of Ink"}),(0,M.jsxs)("p",{children:["Once your bid is accepted, get a permanent tattoo that identifies both Kusama and the Society\u2019s current Head. Check the ",(0,M.jsx)(Aa,{to:"/explore/poi/rules",children:"design requirements"})," first."]}),(0,M.jsxs)("p",{children:[(0,M.jsx)(Aa,{to:"/explore/poi/submit",children:"Submit a photo or video"})," in time for members to vote this round. If approved, ",(0,M.jsx)(Aa,{to:"/profile",children:"claim membership"})," during the claim period."]})]}),cyborg:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h3",{children:"Take part as a member"}),(0,M.jsxs)("p",{children:["Vote on ",(0,M.jsx)(Aa,{to:"/explore/candidates",children:"new candidates"})," and vouch for bidders. If you\u2019re selected as a Skeptic, missing a vote can cost you a strike. Ten strikes can suspend your membership."]}),(0,M.jsx)("h3",{children:"Request a Payout"}),(0,M.jsxs)("p",{children:["After the lock-up period, ",(0,M.jsx)(Aa,{to:"/explore/payouts",children:"collect your bid reward"}),"."]})]}),defender:(0,M.jsxs)("p",{children:["If your membership is challenged, ",(0,M.jsx)(Aa,{to:"/explore/poi/submit",children:"show your ink again"}),". Members vote on whether you stay. You can rank up without facing a challenge."]}),ranked:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h3",{children:"Earn your rank. Learn to fly."}),(0,M.jsxs)("p",{children:["Wait for your payout to mature or give it up to rank up. You can check the timing in ",(0,M.jsx)(Aa,{to:"/explore/payouts",children:"Payouts"}),"."]}),(0,M.jsxs)("p",{children:["Find your Ranked badge in the ",(0,M.jsx)(Aa,{to:"/explore/members",children:"Members list"}),"."]})]})},Ca=()=>{const{account:e,level:t,loading:n,error:a}=la(),i=e.activeAccount&&(n||a)?void 0:t;return(0,M.jsxs)(za,{children:[(0,M.jsxs)(Ia,{children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("span",{children:"The journey"}),(0,M.jsx)("h1",{children:"Cyborg Guide"})]}),(0,M.jsxs)("div",{children:[(0,M.jsx)("p",{children:"Joining Kappa Sigma Mu takes more than a wallet. Your tattoo links you to the member before you."}),(0,M.jsx)(Aa,{to:"/profile",children:"View my journey"}),(0,M.jsx)(Aa,{to:"/wiki",children:"Society Wiki"})]})]}),(0,M.jsx)(ya,{children:An.map((t,n)=>(0,M.jsx)("li",{children:(0,M.jsxs)(Na,{"aria-current":i===t?"step":void 0,children:[(0,M.jsx)(ga,{level:t,waypoint:!0,current:i===t}),(0,M.jsxs)("div",{children:[(0,M.jsxs)(Fa,{children:["Step 0",n+1,i===t&&(e.activeAccount?" \xb7 You are here":" \xb7 Start here")]}),(0,M.jsx)("h2",{children:Cn[t].name}),Sa[t]]}),"cyborg"===t&&(0,M.jsxs)("aside",{"aria-label":"Defender challenge","aria-current":"defender"===i?"step":void 0,children:[(0,M.jsx)(ga,{level:"defender",waypoint:!0,current:"defender"===i}),(0,M.jsxs)("div",{children:[(0,M.jsxs)(Fa,{children:["Proof of Ink check","defender"===i&&" \xb7 You are here"]}),(0,M.jsx)("h2",{children:"Defender"}),Sa.defender]})]})]})},t))}),(0,M.jsx)($a,{"aria-label":"Cyborg guide resources",children:(0,M.jsx)(Ft.A,{className:"g-4",children:Pa.map(({title:e,links:t})=>(0,M.jsxs)(Nt.A,{xs:12,md:4,children:[(0,M.jsx)("h2",{children:e}),(0,M.jsx)("ul",{children:t.map(({label:e,href:t})=>(0,M.jsx)("li",{children:(0,M.jsx)(ua,{href:t,children:e})},t))})]},e))})})]})},Pa=[{title:"About",links:[{label:"Become a Cyborg",href:"/wiki"},{label:"Kusama Network",href:"https://kusama.network/"}]},{title:"Community",links:[{label:"Cyborg Lounge",href:"https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io"},{label:"Subsocial",href:"https://docs.subsocial.network/"},{label:"The Third Generation",href:"https://www.youtube.com/watch?v=-JfQ2vCipWU"}]},{title:"Development",links:[{label:"GitHub",href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io"},{label:"Brand Guide (Google Drive)",href:"https://drive.google.com/drive/u/1/folders/1ReG63yRvPgIRRyryDTbrACHELcZoMkA3"},{label:"Brand Guide (IPFS)",href:"https://gateway.pinata.cloud/ipfs/QmdPbLxVDZAWyt3w8tpaa92CC3dkMTVfCvV8K9ZYkiSUBh"}]}],$a=l.Ay.footer`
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
`,za=l.Ay.main`
  width: min(1100px, 100% - 48px);
  margin: 0 auto;
  padding-top: clamp(36px, 6vw, 88px);

  p { color: ${e=>e.theme.colors.grey}; line-height: 1.65; }
  a:hover, a:focus-visible { text-decoration: underline; }

  @media (max-width: 767px) { width: min(520px, 100% - 32px); }
`,Ia=l.Ay.header`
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
`,Fa=l.Ay.span`
  display: block;
  color: #ff58ac;
  font: 600 0.875rem 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 8px;
`,Na=l.Ay.section`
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
  &[aria-current='step'] ${Fa}, aside ${Fa} { color: ${e=>e.theme.colors.secondary}; }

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
`;var Ta=n(6346);const La={"Society.NotMember":"Only society members can do this.","Society.AlreadyMember":"You are already a member of the society.","Society.Suspended":"This account is suspended.","Society.NoPayout":"There is no payout ready to claim yet.","Society.InsufficientPot":"The society pot cannot cover this payout right now.","Society.AlreadyVouching":"You are already vouching for someone.","Society.NotVouchingOnBidder":"You are not vouching for this bidder.","Society.Head":"The head of the society cannot do this.","Society.Founder":"The founder cannot do this.","Society.AlreadyBid":"You already have an active bid.","Society.AlreadyCandidate":"This account is already a candidate.","Society.NotCandidate":"This account is not a candidate.","Society.MaxMembers":"The society is full.","Society.NotApproved":"The candidacy has not been approved.","Society.NotRejected":"The candidacy has not been rejected.","Society.Approved":"The candidacy was already approved.","Society.Rejected":"The candidacy was rejected.","Society.InProgress":"Voting is still in progress.","Society.TooEarly":"It is too early for this; wait for the period to end.","Society.Voted":"You already voted.","Society.Expired":"The voting period has expired.","Society.NotBidder":"There is no active bid for this account.","Society.NoDefender":"There is no defender this period.","Society.NotGroup":"This action is not available to your group.","Society.InsufficientFunds":"Not enough free balance to reserve the deposit.","Society.NoVotes":"There are no votes to count.","Indices.InUse":"Someone else claimed this index. Pick another one.","Indices.NotAssigned":"This index is not assigned.","Indices.NotOwner":"You do not own this index.","Indices.NotTransfer":"This index cannot be transferred.","Indices.Permanent":"This index is frozen and cannot be changed.","Balances.InsufficientBalance":"Not enough free balance for this transaction.","Token.FundsUnavailable":"Not enough free balance for this transaction.",BadOrigin:"This account is not allowed to do this.","Invalid.Payment":"Not enough balance to pay the network fee.","Invalid.Stale":"Another transaction from this account was processed first. Try again.","Invalid.Future":"Another transaction from this account is still pending. Wait for it, then try again.","Invalid.ExhaustsResources":"The network is busy. Try again in a moment."},Da=/cancel|reject|denied|declin/i,_a=e=>{const t=[];let n=e;for(;n&&"object"===typeof n&&"type"in n;)t.push(String(n.type)),n="value"in n?n.value:void 0;return"Module"===t[0]&&t.shift(),t.join(".")||"Unknown"},Ea=e=>e&&"object"===typeof e&&"error"in e&&e.error&&"object"===typeof e.error?_a(e.error):void 0;let Ra=0;function Ba(e,t,n){const{label:a,successText:i,onStatusChange:o}=n,r=`tx-${Date.now()}-${++Ra}`,s=()=>{Ba(e,t,n)};if(!t)return Wn.upsert(r,{kind:"tx",status:"error",title:`${a} failed`,detail:"Connect a wallet first."}),o?.({status:"error"}),Promise.resolve();Wn.upsert(r,{kind:"tx",status:"pending",stage:"signing",title:a,detail:"Confirm in your wallet\u2026"}),o?.({status:"loading"});let l=()=>{};const c=new Promise(e=>{l=e});let d=!1,u=!1;const h=new Ta.yU,p=()=>h.unsubscribe(),m=e=>{const{message:t,technical:n}=(e=>({message:La[e]??"The network rejected this transaction.",technical:e}))(e);Wn.upsert(r,{status:"error",title:`${a} failed`,detail:t,technical:n,retryable:!0},s),u||o?.({status:"error"}),p(),l()};return h.add(e.createSubmitAndWatch(t).subscribe({next:e=>{switch(e.type){case"created":return void Wn.upsert(r,{stage:"submitted",txHash:e.txHash,detail:"Signed \xb7 sending to the network"});case"broadcasted":return d=!0,void Wn.upsert(r,{stage:"submitted",txHash:e.txHash,detail:"Sent \xb7 waiting for a block"});case"notInBestBlock":return void(u&&Wn.upsert(r,{stage:"submitted",detail:"Block reorganized \xb7 waiting for a block"}));case"inBestBlock":return e.ok?(Wn.upsert(r,{stage:"inBlock",txHash:e.txHash,block:e.block.number,detail:`Included in block #${e.block.number.toLocaleString("en-US")} \xb7 waiting for finality`}),void(u||(u=!0,o?.({status:"success"}),l()))):m(_a(e.dispatchError));case"finalized":if(!e.ok)return m(_a(e.dispatchError));Wn.upsert(r,{status:"success",stage:"finalized",title:i,txHash:e.txHash,block:e.block.number,detail:`Finalized in block #${e.block.number.toLocaleString("en-US")}`}),u||o?.({status:"success"}),p(),l()}},error:e=>{console.error(e);const t=e instanceof Error?e.message:String(e);return!d&&Da.test(t)?(Wn.upsert(r,{status:"info",title:`${a} cancelled`,detail:"You declined the request in your wallet."}),o?.({status:"error"}),void l()):d&&!Ea(e)?(Wn.upsert(r,{status:"unknown",title:`${a}: no answer`,detail:"The connection dropped after sending. It may still land; check the explorer before retrying.",technical:t}),u||o?.({status:"error"}),void l()):void m(Ea(e)??t)}})),c}function Ha(e,t=15,n="..."){if(e.length<=t)return e;const a=t-n.length,i=Math.ceil(a/2),o=Math.floor(a/2);return e.substring(0,i)+n+e.substring(e.length-o)}const Wa=({accountId:e,hideNotSet:t,truncateLength:n=20})=>{const a=function(e){const{api:t,state:n}=Le();return de(()=>t&&n===$e.ready&&e?Je(t,e):void 0,[t,n,e]).data??null}(e),i=a?.info.display,o=Boolean(a?.judgements.length)?(0,M.jsx)(qa,{className:"me-2"}):(0,M.jsx)(Oa,{className:"me-2"});return!i&&t?(0,M.jsx)(M.Fragment,{}):i?(0,M.jsxs)("div",{className:"d-flex align-items-center justify-content-center justify-content-lg-start",children:[o,i]}):(0,M.jsx)(M.Fragment,{children:Ha(e?.toString(),n)})},qa=(0,l.I4)(p.cxC)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.secondary};
  }
`,Oa=(0,l.I4)(p._un)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.lightGrey};
  }
`,Va=(e,t=!0,n=!1)=>(0,M.jsx)(M.Fragment,{children:Zn(void 0===e?void 0:"object"===typeof e?e.toString():e,t,n)}),Ga=({balance:e,withCurrency:t=!0,isShort:n=!1})=>(0,M.jsx)(M.Fragment,{children:Va(e,t,n)});function Ua(e){if("Vouch"===e.kind.type){const[t,n]=e.kind.value;return{who:e.who,kindType:"Vouch",value:e.value,vouchAccount:t,vouchTip:n}}return{who:e.who,kindType:"Deposit",value:e.value}}const Ya=({bids:e,activeAccount:t})=>{const{api:n}=Te(),{txCreator:i}=Xn(),[o,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)(null),c=({status:e})=>r("loading"===e),d=e=>He(t?.address,e.who),u=e=>Boolean(t&&"Vouch"===e.kindType&&e.vouchAccount&&He(t.address,e.vouchAccount));return 0===e.length?(0,M.jsx)(M.Fragment,{children:"No bids"}):(0,M.jsxs)("div",{"data-test":"bidders-list",children:[s&&(0,M.jsx)(qt,{accountId:s,show:!0,onClose:()=>l(null)}),(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,children:"#"}),(0,M.jsx)(Nt.A,{lg:3,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Bid Kind"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Value"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Tip"})]}),e.map(e=>{const t="Deposit"===e.kindType?d(e):u(e),a="Deposit"===e.kindType?d(e):u(e);return(0,M.jsxs)(Ka,{$isOwner:t,"data-test":`bid-row-${e.who}`,children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:e.who,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{lg:3,className:"text-center text-lg-start text-truncate",role:"button",tabIndex:0,onClick:()=>l(e.who),onKeyDown:t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),l(e.who))},children:(0,M.jsx)(Wa,{accountId:e.who})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(r=e.kindType,s=e.vouchAccount,"Vouch"===r?`Vouch: ${s??""}`:"Deposit"===r?"Deposit":"Unknown")}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,M.jsx)(Ga,{balance:e.value})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:"Vouch"===e.kindType&&e.vouchTip?(0,M.jsx)(Ga,{balance:e.vouchTip}):null}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:a&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Xa,{$disabled:o,onClick:t=>{t.preventDefault(),"Deposit"===e.kindType?n&&Ba(n.tx.Society.unbid(),i,{label:"Remove bid",successText:"Bid removed. You are Human again",onStatusChange:c}):n&&Ba(n.tx.Society.unvouch(),i,{label:"Remove vouch",successText:"Vouch removed",onStatusChange:c})},href:"#","data-test":"Deposit"===e.kindType?"unbid-button":"unvouch-button",children:"Deposit"===e.kindType?"UNBID":"UNVOUCH"}),(0,M.jsx)(he.A,{pill:!0,bg:"primary",children:"Deposit"===e.kindType?"My bid":"My vouch"})]})})]},e.who);var r,s})]})},Ka=(0,l.Ay)(da)`
  background-color: ${e=>e.$isOwner?"#73003d":""};
  border: ${e=>e.$isOwner?"2px solid #E6007A":""};
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,Xa=l.Ay.a`
  color: ${e=>e.$disabled?"grey":"#E6007A"};
  margin-right: 3%;
  font-weight: 800;
  font-size: 13px;
  pointer-events: ${e=>e.$disabled?"none":""};
`;var Za=n(5389),Qa=n(2296),Ja=n(4661),ei=n(77),ti=n(9672),ni=n(1120);function ai(){const e=sa(),{votingPeriod:t,claimPeriod:n,challengePeriod:a}=ra();return function(e,t,n,a){return null===e||t<=0||n<=0||a<=0?null:{isVoting:ia(t,n,e),claim:ta(e,t,n),voting:na(e,t,n),challenge:aa(e,a)}}(e,t,n,a)}const ii=()=>{const e=ai();if(!e)return(0,M.jsx)(Rt,{center:!1,small:!0});const{isVoting:t}=e,n=t?"Waiting for voting period to end":"Waiting for claim period to end";return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(oi,{title:"Claim Period",inactive:t,text:n,info:e.claim}),(0,M.jsx)(oi,{title:"Voting Period",inactive:!t,text:n,info:e.voting}),(0,M.jsx)(oi,{title:"Challenge Period",inactive:!1,info:e.challenge})]})},oi=({title:e,inactive:t,text:n,info:a})=>{const{days:i,hours:o,minutes:r,seconds:s}=a.time;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Ft.A,{className:"mt-4 mb-1",children:(0,M.jsx)(Nt.A,{children:(0,M.jsx)("h4",{children:e})})}),(0,M.jsxs)(Ft.A,{children:[(0,M.jsx)(Nt.A,{children:(0,M.jsx)(ri,{percentageDone:t?100:a.percentageDone})}),(0,M.jsx)(Nt.A,{className:"ps-0",children:t?(0,M.jsx)("h6",{className:"mt-4",children:n}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(li,{children:i}),"\xa0",(0,M.jsx)(si,{children:"day"}),(0,M.jsx)("br",{}),(0,M.jsx)(li,{children:o}),"\xa0",(0,M.jsx)(si,{children:"hrs."}),(0,M.jsx)("br",{}),(0,M.jsx)(li,{children:r}),"\xa0",(0,M.jsx)(si,{children:"mins."}),(0,M.jsx)("br",{}),(0,M.jsx)(li,{children:s}),"\xa0",(0,M.jsx)(si,{children:"secs."})]})})]})]})},ri=({percentageDone:e})=>(0,M.jsx)("div",{style:{width:100,height:100},children:(0,M.jsx)(ni.QF,{value:e,styles:(0,ni.Hf)({pathColor:"#E6007A",trailColor:"#fff",strokeLinecap:"butt"})})}),si=l.Ay.span`
  color: ${e=>e.theme.colors.lightGrey};
`,li=l.Ay.span`
  color: ${e=>e.theme.colors.white};
`,ci=e=>{const[t="0",n=""]=e.trim().split("."),a=n.replace(/[^0-9]/g,"").slice(0,12).padEnd(12,"0");return 1000000000000n*BigInt(t||"0")+BigInt(a||"0")},di=({dashboard:e=!1,compact:t=!1})=>{const{api:n}=Te(),{txCreator:i,isSignerLoading:o}=Xn(),r=ut().info,[s,l]=(0,a.useState)(null),[c,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(!1),[f,g]=(0,a.useState)(!1),x=({status:e})=>m("loading"===e);(0,a.useEffect)(()=>{n&&null!==s&&(Ba(n.tx.Society.bid({value:s}),i,{label:"Place bid",successText:"Bid placed. You are now a Bidder",onStatusChange:x}),l(null))},[n,s,i]),(0,a.useEffect)(()=>{n&&c&&(Ba(n.tx.Society.vouch({who:ve.Id(c.address),value:c.value,tip:c.tip}),i,{label:"Vouch for account",successText:"Vouch submitted",onStatusChange:x}),h(null))},[n,i,c]);return(0,M.jsxs)(Za.A.Container,{defaultActiveKey:"bid",children:[(0,M.jsxs)(gi,{variant:"tabs",$dashboard:e,children:[(0,M.jsx)(Qa.A.Item,{children:(0,M.jsx)(Qa.A.Link,{eventKey:"bid","data-test":"bid-tab",children:"Place Bid"})}),(0,M.jsx)(Qa.A.Item,{children:(0,M.jsx)(Qa.A.Link,{eventKey:"vouch","data-test":"vouch-tab",children:"Vouch"})})]}),(0,M.jsxs)(xi,{$dashboard:e,children:[(0,M.jsxs)(Za.A.Pane,{eventKey:"bid",children:[(0,M.jsxs)(Ja.A,{onSubmit:e=>{e.preventDefault(),l(ci(e.currentTarget[0].value))},className:e?"d-flex flex-column":"d-flex flex-lg-column flex-row align-items-center parent",children:[(0,M.jsxs)(Ja.A.Group,{className:e?"":"me-3 me-lg-0",children:[(0,M.jsx)(ui,{$dashboard:e,children:"Bid amount"}),(0,M.jsxs)(fi,{children:[(0,M.jsx)(hi,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Bid amount","data-test":"bid-amount-input"}),(0,M.jsx)(mi,{$dashboard:e,children:"KSM"})]})]}),(0,M.jsx)(d.A,{disabled:p||o,variant:"primary",type:"submit",className:e?"w-100 mt-4":"w-100 mt-0 mt-lg-3 child align-self-end","data-test":"submit-bid-button",children:p||o?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):"Submit"})]}),!t&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("hr",{}),(0,M.jsx)("div",{className:"align-self-center","data-test":"society-pot-value",children:(0,M.jsxs)("h6",{children:["POT:"," ",r.isLoading?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):(0,M.jsx)(Ga,{balance:r.data?.pot})]})}),(0,M.jsx)("hr",{}),(0,M.jsx)("div",{className:"align-self-center",children:(0,M.jsx)(ii,{})})]})]}),(0,M.jsxs)(Za.A.Pane,{eventKey:"vouch",children:[(0,M.jsxs)(Ja.A,{onSubmit:e=>{e.preventDefault();const t=e.currentTarget[0].value;(e=>null!==e&&(0,_e.Q)(e).isValid)(t)?h({address:t,value:ci(e.currentTarget[1].value),tip:ci(e.currentTarget[2].value)}):g(!0)},children:[(0,M.jsxs)(Ja.A.Group,{className:"mb-3",children:[(0,M.jsx)(ui,{$dashboard:e,children:"Vouch for"}),(0,M.jsxs)(fi,{className:"mb-3",hasValidation:!0,children:[(0,M.jsx)(hi,{$dashboard:e,type:"text",placeholder:"Address to vouch for","aria-label":"Address",isInvalid:f,onChange:()=>g(!1),"data-test":"vouch-address-input"}),(0,M.jsx)(Ja.A.Control.Feedback,{type:"invalid","data-test":"vouch-address-feedback",children:"The provided address is not a valid Kusama address."})]})]}),(0,M.jsxs)(Ja.A.Group,{className:"mb-3",children:[(0,M.jsx)(ui,{$dashboard:e,children:"Bid amount"}),(0,M.jsxs)(fi,{className:"mb-3",children:[(0,M.jsx)(hi,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Bid amount","data-test":"vouch-amount-input"}),(0,M.jsx)(mi,{$dashboard:e,children:"KSM"})]})]}),(0,M.jsxs)(Ja.A.Group,{className:"mb-3",children:[(0,M.jsx)(ui,{$dashboard:e,children:"Tip amount"}),(0,M.jsxs)(fi,{className:"mb-3",children:[(0,M.jsx)(hi,{$dashboard:e,type:"number",step:"0.01",placeholder:"0","aria-label":"Tip amount","data-test":"vouch-tip-input"}),(0,M.jsx)(mi,{$dashboard:e,children:"KSM"})]})]}),(0,M.jsx)(d.A,{disabled:p||o,variant:"primary",type:"submit",className:"w-100","data-test":"submit-vouch-button",children:p||o?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):"Submit"}),!t&&(0,M.jsx)(pi,{className:"text-muted",children:"*Plus 0.0045 KSM fee"})]}),!t&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("hr",{}),(0,M.jsx)("div",{className:"align-self-center",children:(0,M.jsx)(ii,{})})]})]})]})]})},ui=(0,l.Ay)(Ja.A.Label)`
  color: ${e=>e.$dashboard?"#ced4da":"#6c757d"};
`,hi=(0,l.Ay)(ei.A)`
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
`,pi=(0,l.Ay)(Ja.A.Text)`
  font-style: italic;
  font-size: 12px;
`,mi=(0,l.Ay)(ti.A.Text)`
  border-color: #495057 #495057 #495057 transparent;
  background-color: ${e=>e.$dashboard?"#343a40":"black"};
  color: ${e=>e.$dashboard?"#8b9298":"#6c757d"};
`,fi=(0,l.Ay)(ti.A)`
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type='number'] {
    -moz-appearance: textfield;
  }
`,gi=(0,l.Ay)(Qa.A)`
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
`,xi=(0,l.Ay)(Za.A.Content)`
  border-bottom-right-radius: 6px;
  border-bottom-left-radius: 6px;
  background-color: ${e=>e.$dashboard?"transparent":"#343a40"};
  padding: ${e=>e.$dashboard?"18px 0 0":"10% 7%"};
  @media (max-width: 992px) {
    padding: ${e=>e.$dashboard?"14px 0 0":"3% 3%"};
  }
`,vi=()=>{const{activeAccount:e}=Xn(),t=ut().bids,n=t.data?.map(Ua);return t.error?(0,M.jsx)(Et,{error:t.error,onRetry:t.refetch}):n?(0,M.jsxs)(Ft.A,{children:[(0,M.jsx)(Nt.A,{xs:12,lg:3,children:(0,M.jsx)(bi,{children:(0,M.jsx)(di,{dashboard:!0})})}),(0,M.jsx)(Nt.A,{xs:12,lg:9,children:(0,M.jsx)(Ya,{bids:n,activeAccount:e})})]}):(0,M.jsx)(Rt,{})},bi=l.Ay.section`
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
`;function yi({candidateId:e,show:t,onClose:n}){const{api:a}=Te(),i=ut().memberEntries,o=de(()=>a&&i.data?a.query.Society.Votes.getValues(i.data.map(({accountId:t})=>[e,t])):void 0,[a,e,i.data]),r=i.data&&o.data?function(e,t){const n={Approve:[],Reject:[],Skeptic:[]};return t.forEach((t,a)=>{t&&n[t.approve?"Approve":"Reject"].push(e[a])}),n}(i.data.map(({accountId:e})=>e),o.data):null;return(0,M.jsx)(qt,{accountId:e,show:t,onClose:n,title:"Candidate",children:i.error||o.error?(0,M.jsx)(Et,{error:i.error??o.error,onRetry:()=>{i.refetch(),o.refetch()}}):r?(0,M.jsx)(wi,{votes:r}):(0,M.jsx)(Rt,{})})}function wi({votes:e}){return(0,M.jsx)(M.Fragment,{children:Object.entries(e).map(([e,t])=>0===t.length?null:(0,M.jsx)(ji,{type:e,memberIds:t},e))})}function ji({type:e,memberIds:t}){return(0,M.jsxs)("div",{className:"mt-4",children:[(0,M.jsxs)("h4",{children:[e,"s"]}),t.map(e=>(0,M.jsxs)("div",{className:"mb-2 ms-2",children:[(0,M.jsx)(St,{value:e,size:22,theme:"polkadot",className:"me-2"}),(0,M.jsx)(Wa,{accountId:e})]},e))]})}var ki=n(8664);function Ai({drop:e,disabled:t,onStatusChange:n,handleUpdate:i,...o}){const{api:r}=Te(),{txCreator:s,isSignerLoading:l}=Xn(),[c,u]=(0,a.useState)(!1),h=e=>{u("loading"===e.status),n(e),"success"===e.status&&i()};return c||l?(0,M.jsx)("div",{className:"mx-2",children:(0,M.jsx)(Rt,{center:!1,small:!0})}):(0,M.jsx)(ki.A,{placement:"top",overlay:(0,M.jsx)(Mt.A,{id:"button-tooltip",children:"This candidate can be dropped, this action will remove the candidate from the list."}),children:(0,M.jsx)(d.A,{disabled:t||!s,variant:"link",onClick:async()=>{r&&await Ba(r.tx.Society.drop_candidate({candidate:e.accountId}),s,{label:"Drop candidate",successText:"Candidate dropped",onStatusChange:h})},size:"sm",className:"p-2",...o,children:(0,M.jsx)(Mi,{size:20})})})}const Mi=(0,l.I4)(p.QhV)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.white};
  }
`;function Si({icon:e,loading:t,...n}){return t?(0,M.jsx)("div",{className:"mx-2",children:(0,M.jsx)(Rt,{center:!0,small:!0})}):(0,M.jsx)(Ci,{"aria-label":"approve"===e?"Approve":"Reject",variant:"link",size:"sm",...n,children:"approve"===e?(0,M.jsx)(Pi,{size:20}):(0,M.jsx)($i,{size:20})})}const Ci=(0,l.I4)(d.A)`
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
`,Pi=(0,l.I4)(p.gb0)`
  flex-shrink: 0;

  & path {
    fill: ${e=>e.theme.colors.success};
  }
`,$i=(0,l.I4)(p.b7w)`
  flex-shrink: 0;

  & path {
    fill: ${e=>e.theme.colors.danger};
  }
`;function zi({vote:e,disabled:t,onStatusChange:n,icon:i,handleUpdate:o,...r}){const{api:s}=Te(),{txCreator:l,isSignerLoading:c}=Xn(),[d,u]=(0,a.useState)(!1),h=e=>{u("loading"===e.status),n(e),"success"===e.status&&o?.()};return(0,M.jsx)(Si,{disabled:t||c||!l,loading:d||c,icon:i,onClick:async()=>{if(!s)return;const t="candidate"===e.type?s.tx.Society.vote({candidate:ve.Id(e.accountId),approve:e.approve}):s.tx.Society.defender_vote({approve:e.approve});await Ba(t,l,{label:`${e.approve?"Approve":"Reject"} ${e.type}`,successText:(e.approve?"Approval":"Rejection")+" vote sent",onStatusChange:h})},...r})}const Ii=(0,l.Ay)(Nt.A)`
  &:hover {
    cursor: pointer;
  }
`,Fi=({activeAccount:e,candidates:t,handleUpdate:n})=>{const{api:i}=Te(),{level:o,isLevelLoading:r,isSignerLoading:s}=Xn(),[l,c]=(0,a.useState)(null),[d,u]=(0,a.useState)(!1),[h,p]=(0,a.useState)(!1),m=ue(()=>i?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,tt.F)((e,t)=>e.value===t.value)),[i]),f=de(()=>i&&e?i.query.Society.Votes.getValues(t.map(({accountId:t})=>[t,e.address])):void 0,[i,e,t]),g=m.data?.value??0,x=f.data??[],v=({status:e})=>{p("loading"===e),"success"===e&&f.refetch()},b=t=>He(e?.address,t.accountId),y=e=>e.tally.rejections>=Math.max(2*e.tally.approvals,1)&&g>e.round+1,w=e=>{c(e),u(!0)};return e&&(r||s)||m.isLoading||f.isLoading?(0,M.jsx)(Rt,{}):0===t.length?(0,M.jsx)(M.Fragment,{children:"No candidates"}):(0,M.jsxs)("div",{"data-test":"candidates-list",children:[l&&(0,M.jsx)("div",{"data-test":"candidate-detail-panel",children:(0,M.jsx)(yi,{candidateId:l,show:d,onClose:()=>u(!1)})}),(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,children:"#"}),(0,M.jsx)(Nt.A,{lg:2,children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:1,className:"d-none d-lg-inline",children:"Bid Kind"}),(0,M.jsx)(Nt.A,{lg:2,children:"Amount"}),(0,M.jsx)(Nt.A,{lg:3,children:"Tally"}),(0,M.jsx)(Nt.A,{lg:2,children:"cyborg"===o&&"Vote"}),(0,M.jsx)(Nt.A,{lg:1,children:"Status"})]}),t.map((t,a)=>(0,M.jsxs)(Ni,{className:"text-center",$isOwner:b(t),"data-test":`candidate-row-${t.accountId}`,children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:t.accountId,size:32,theme:"polkadot"})}),(0,M.jsx)(Ii,{lg:2,className:"text-truncate",role:"button",tabIndex:0,onClick:()=>w(t.accountId),onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),w(t.accountId))},children:(0,M.jsx)(Wa,{accountId:t.accountId})}),(0,M.jsx)(Nt.A,{lg:1,className:"d-none d-lg-inline",children:"Deposit"===t.kindType?"Deposit":"Vouch"}),(0,M.jsx)(Nt.A,{lg:2,children:(0,M.jsx)(Ga,{balance:t.bid})}),(0,M.jsxs)(Nt.A,{lg:3,"data-test":`vote-tally-${t.accountId}`,children:[t.tally.approvals," approvals and ",t.tally.rejections," rejections"]}),(0,M.jsxs)(Nt.A,{lg:2,className:"d-flex align-items-center justify-content-center",children:["cyborg"===o&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(zi,{disabled:h,onStatusChange:v,vote:{approve:!0,voterAccount:e,accountId:t.accountId,type:"candidate"},icon:"approve",handleUpdate:n,"data-test":`candidate-approve-button-${t.accountId}`}),(0,M.jsx)(zi,{disabled:h,onStatusChange:v,vote:{approve:!1,voterAccount:e,accountId:t.accountId,type:"candidate"},icon:"reject",handleUpdate:n,"data-test":`candidate-reject-button-${t.accountId}`})]}),y(t)&&(0,M.jsx)(Ai,{disabled:h,onStatusChange:v,drop:{callerAccount:e,accountId:t.accountId},handleUpdate:n,"data-test":`candidate-drop-button-${t.accountId}`})]}),(0,M.jsxs)(Nt.A,{lg:1,className:"d-flex align-items-center justify-content-center",children:[x[a]&&(0,M.jsx)(he.A,{bg:"secondary",text:"black","data-test":`candidate-voted-badge-${t.accountId}`,children:"Voted"}),b(t)&&(0,M.jsx)(he.A,{bg:"primary",children:"You"})]})]},t.accountId))]})},Ni=(0,l.Ay)(da)`
  background-color: ${e=>e.$isOwner?"#73003d":""};
  border: ${e=>e.$isOwner?"2px solid #E6007A":""};
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;function Ti(e){return e.map(({accountId:e,candidate:t})=>({accountId:e,round:t.round,kindType:t.kind.type,bid:t.bid,tally:t.tally,skepticStruck:t.skeptic_struck}))}const Li=(e,t)=>e.isDefender!==t.isDefender?e.isDefender?-1:1:e.isSkeptic!==t.isSkeptic?e.isSkeptic?-1:1:e.isHead!==t.isHead?e.isHead?-1:1:e.isFounder!==t.isFounder?e.isFounder?-1:1:e.rank>0!==t.rank>0?e.rank>0?-1:1:e.isDefenderVoter!==t.isDefenderVoter?e.isDefenderVoter?-1:1:0;function Di(e,t,n){return e.map(e=>({accountId:e.accountId,hasPayouts:e.payouts.length>0,hasStrikes:e.strikes>0,isDefender:He(e.accountId,t?.defender),isDefenderVoter:e.isDefenderVoter,isFounder:He(e.accountId,t?.founder),isHead:He(e.accountId,t?.head),isSkeptic:He(e.accountId,t?.skeptic),isSuspended:e.isSuspended,isWarned:!e.isSuspended&&e.strikes>n,payouts:e.payouts,strikes:e.strikes,strikesCount:e.strikes,vouching:e.vouching?{isBanned:"Banned"===e.vouching.type,isVouching:"Vouching"===e.vouching.type}:void 0,vote:e.vote,rank:e.rank})).sort(Li)}function _i(e,t,n){const a=Di(e,t,n),i=new Map(e.map(e=>[e.accountId,e]));return a.map(e=>{const t=i.get(e.accountId),n=t?.payouts??[],a=n.length>0?Math.max(...n.map(([e])=>e)):0,o=n.reduce((e,[,t])=>e+t,0n);return{...e,extendedPayouts:{block:a,pending:o,paid:t?.paid??0n}}}).sort((e,t)=>(0===e.extendedPayouts.block?Number.MAX_SAFE_INTEGER:e.extendedPayouts.block)-(0===t.extendedPayouts.block?Number.MAX_SAFE_INTEGER:t.extendedPayouts.block)||Number(t.extendedPayouts.pending-e.extendedPayouts.pending)||Number(t.extendedPayouts.paid-e.extendedPayouts.paid))}const Ei=()=>{const{activeAccount:e}=Xn(),t=ut().candidates,n=t.data?Ti(t.data):null;return t.error?(0,M.jsx)(Et,{error:t.error,onRetry:t.refetch}):null===n?(0,M.jsx)(Rt,{}):(0,M.jsx)(Fi,{activeAccount:e,candidates:n,handleUpdate:()=>{}})},Ri=({totals:e,loading:t=!1})=>{const[n,i]=(0,a.useState)(!1),r=(0,o.zy)();return(0,a.useLayoutEffect)(()=>{i(r.pathname.startsWith("/explore/poi"))},[r]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(Bi,{defaultActiveKey:"/explore/bidders",className:n?"py-2 mt-4":"py-2 my-4",children:[(0,M.jsx)(Hi,{children:(0,M.jsxs)(Qa.A.Link,{as:Aa,to:"/explore/bidders",children:["Bidders ",t?(0,M.jsx)(Rt,{center:!1,small:!0}):`(${e.bidders})`]})}),(0,M.jsx)(Hi,{children:(0,M.jsxs)(Qa.A.Link,{as:Aa,to:"/explore/candidates",children:["Candidates ",t?(0,M.jsx)(Rt,{center:!1,small:!0}):`(${e.candidates})`]})}),(0,M.jsx)(Hi,{children:(0,M.jsxs)(Qa.A.Link,{as:Aa,to:"/explore/members",children:["Members ",t?(0,M.jsx)(Rt,{center:!1,small:!0}):`(${e.members}/${e.maxMembers})`]})}),(0,M.jsx)(Hi,{children:(0,M.jsxs)(Qa.A.Link,{as:Aa,to:"/explore/suspended",children:["Suspended Members ",t?(0,M.jsx)(Rt,{center:!1,small:!0}):`(${e.suspendedMembers})`]})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/poi",children:"Proof of Ink"})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/payouts",children:"Payouts"})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/profile",children:"Profile"})})]}),n&&(0,M.jsxs)(Bi,{defaultActiveKey:"/explore/poi/examples",className:"py-2 mb-4",children:[(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/poi/examples",children:"Examples"})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/poi/rules",children:"Rules"})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/poi/gallery",children:"Gallery"})}),(0,M.jsx)(Hi,{children:(0,M.jsx)(Qa.A.Link,{as:Aa,to:"/explore/poi/next-head",children:"Next Head"})})]})]})},Bi=(0,l.Ay)(Qa.A)`
  border-bottom: 1px solid ${e=>e.theme.colors.darkGrey};
  border-top: 1px solid ${e=>e.theme.colors.darkGrey};

  @media (max-width: 991.98px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Hi=(0,l.Ay)(Qa.A.Item)`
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
`;function Wi(){const{api:e}=Te(),t=ai(),n=ue(()=>e?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,tt.F)((e,t)=>e.value===t.value)),[e]);return(0,M.jsxs)(Oi,{"aria-label":"Society periods",children:[(0,M.jsxs)(Vi,{children:[(0,M.jsxs)("span",{"data-test":"dashboard-round",children:["ROUND ",(0,M.jsx)(Gi,{children:n.data?.value??"\u2014"})]}),(0,M.jsx)(Aa,{to:"/guide",children:"Cyborg guide"})]}),t?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(qi,{title:t.isVoting?"Voting Period":"Claim Period",info:t.isVoting?t.voting:t.claim}),(0,M.jsx)(qi,{title:"Challenge Period",info:t.challenge})]}):(0,M.jsx)("span",{role:"status",children:"Loading periods\u2026"})]})}function qi({title:e,info:t}){const n=(({days:e,hours:t,minutes:n,seconds:a})=>`${e}d ${t}h ${n}m ${a}s`)(t.time);return(0,M.jsxs)("div",{children:[(0,M.jsxs)(Vi,{children:[(0,M.jsx)("span",{children:e}),(0,M.jsxs)(Ui,{children:[n," remaining"]})]}),(0,M.jsx)(Yi,{role:"progressbar","aria-label":`${e} progress`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(t.percentageDone),"aria-valuetext":`${n} remaining`,children:(0,M.jsx)(Ki,{$percentage:t.percentageDone})})]})}const Oi=l.Ay.section`
  min-width: 0;
  display: grid;
  gap: 12px;
  margin: 20px 0;
  color: ${e=>e.theme.colors.white};
  font-size: 0.875rem;

  a { color: ${e=>e.theme.colors.secondary}; }
`,Vi=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
`,Gi=l.Ay.strong`
  color: ${e=>e.theme.colors.secondary};
`,Ui=l.Ay.span`
  color: ${e=>e.theme.colors.grey};
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
`,Yi=l.Ay.div`
  height: 8px;
  margin-top: 4px;
  overflow: hidden;
  border-radius: 3px;
  background: ${e=>e.theme.colors.darkGrey};
`,Ki=l.Ay.div`
  width: ${e=>e.$percentage}%;
  height: 100%;
  border-radius: inherit;
  background: ${e=>e.theme.colors.secondary};
  transition: width 300ms ease;
`,Xi=()=>{const{api:e}=Te(),{activeAccount:t}=Xn(),{bids:n,candidates:i,memberSnapshots:o,info:r,totals:s}=ut(),{graceStrikes:l,maxCandidateIntake:c,periodSpend:d}=ra(),h=ue(()=>e?.query.Society.RoundCount.watchValue({at:"best"}).pipe((0,tt.F)((e,t)=>e.value===t.value)),[e]),m=(0,a.useMemo)(()=>n.data?.map(Ua)??null,[n.data]),f=(0,a.useMemo)(()=>i.data?Ti(i.data):null,[i.data]),g=de(()=>e&&t&&f?e.query.Society.Votes.getValues(f.map(({accountId:e})=>[e,t.address])):void 0,[e,t,f]),x=r.data?.head,v=x?.toString(),b=de(()=>e&&x?Ye(e,x):void 0,[e,v]),[y,w]=(0,a.useState)(!1),j=(0,a.useMemo)(()=>o.data?Di(o.data,r.data??null,l):null,[o.data,r.data,l]),k=(0,a.useMemo)(()=>(j??[]).reduce((e,t)=>(t.vote&&(t.vote.approve?e.approvals++:e.rejections++),e),{approvals:0,rejections:0}),[j]),A=Boolean(t&&o.data?.some(e=>e.isDefenderVoter&&He(e.accountId,t.address))),S=(0,a.useMemo)(()=>{if(!r.data)return null;return[{accountId:r.data.defender,label:"Defender",tone:"pink",showVotes:!0},{accountId:r.data.defenderSkeptic,label:"Defender Skeptic",tone:"yellow",showVotes:!1,warning:"If they don't vote for the Defender, they become the Defender next round."},{accountId:r.data.skeptic,label:"Candidate Skeptic",tone:"yellow",showVotes:!1}].flatMap(e=>e.accountId?[{...e,accountId:e.accountId}]:[])},[r.data]),C=(r.data?.pot??0n)+d,P=Math.max(0,(r.data?.parameters?.max_members??0)-(s.data?.members??0)),$=(0,a.useMemo)(()=>function(e,t,n){const a=new Set;let i=0n;for(const o of e){i+=o.value;const e=0n!==o.value||0===a.size;a.size<n&&e&&i<=t&&a.add(o.who)}return a}(m??[],C,Math.min(c,P)),[m,C,c,P]),z=({status:e})=>{w("loading"===e),"success"===e&&g.refetch()};return(0,M.jsxs)(oo,{"data-test":"explore-dashboard",children:[(0,M.jsxs)(ro,{children:[(0,M.jsx)(so,{children:"ROUND OVERVIEW"}),(0,M.jsx)(Wi,{})]}),(0,M.jsxs)(lo,{children:[(0,M.jsxs)(co,{$area:"pot","data-test":"dashboard-pot",children:[(0,M.jsxs)(po,{children:[(0,M.jsx)(mo,{children:"Pot"}),(0,M.jsxs)(fo,{to:"/explore/bidders",children:["Place bid ",(0,M.jsx)(p.X6T,{"aria-hidden":"true"})]})]}),(0,M.jsx)(go,{children:(0,M.jsxs)(xo,{children:[(0,M.jsxs)(vo,{children:[(0,M.jsx)(bo,{children:"Current"}),(0,M.jsxs)(ko,{children:[(0,M.jsx)(yo,{children:r.isLoading?(0,M.jsx)(u.A,{animation:"border",size:"sm"}):(0,M.jsx)(Ga,{balance:r.data?.pot,withCurrency:!1})}),(0,M.jsx)(jo,{children:"KSM"})]})]}),(0,M.jsxs)(vo,{children:[(0,M.jsx)(bo,{children:"Next Update"}),(0,M.jsxs)(ko,{children:[(0,M.jsx)(wo,{children:r.isLoading?(0,M.jsx)(u.A,{animation:"border",size:"sm"}):(0,M.jsx)(Ga,{balance:C,withCurrency:!1})}),(0,M.jsx)(jo,{children:"KSM"})]})]})]})})]}),(0,M.jsxs)(co,{$area:"bidders","data-test":"dashboard-bidders",children:[(0,M.jsx)(Zi,{title:`Bidders (${s.data?.bidders??0})`,to:"/explore/bidders",label:"View all"}),(0,M.jsx)(Ao,{children:null===m?(0,M.jsx)(io,{}):m.length?m.slice(0,3).map(e=>(0,M.jsx)(eo,{bid:e,willFit:$.has(e.who)},e.who)):(0,M.jsx)(Uo,{children:"No bidders yet"})})]}),(0,M.jsxs)(ho,{children:[(0,M.jsxs)(co,{$area:"candidates","data-test":"dashboard-candidates",children:[(0,M.jsx)(Zi,{title:`Candidates (${s.data?.candidates??0})`,to:"/explore/candidates",label:"View all"}),(0,M.jsx)(Ao,{children:null===f?(0,M.jsx)(io,{}):f.length?f.map((e,t)=>(0,M.jsx)(no,{candidate:e,currentRound:h.data?.value??0,disabledVote:y,handleUpdate:i.refetch,onVoteStatusChange:z,voted:Boolean(g.data?.[t])},e.accountId)):(0,M.jsx)(Uo,{children:"No candidates this round"})})]}),(0,M.jsxs)(co,{$area:"proof","data-test":"dashboard-proof-of-ink",children:[(0,M.jsx)(Zi,{title:"Proof of Ink Examples",to:"/explore/poi/examples",label:"Generate"}),(0,M.jsx)(Ao,{children:r.isLoading?(0,M.jsx)(io,{}):x?(0,M.jsxs)(Co,{children:[(0,M.jsxs)(Po,{children:[(0,M.jsx)(Qi,{accountId:x}),(0,M.jsx)(zo,{"data-test":"society-head-index",children:b.isLoading?null:b.error?"(index unavailable)":b.data?(0,M.jsxs)(M.Fragment,{children:["Index: ",b.data]}):"(index not set)"})]}),(0,M.jsxs)($o,{children:[!b.isLoading&&!b.error&&!b.data&&(0,M.jsx)(ki.A,{placement:"top",overlay:(0,M.jsx)(Mt.A,{id:"society-head-index-warning-tooltip",children:"The Society Head has not set up an index yet."}),children:(0,M.jsx)(Fo,{"aria-label":"The Society Head has not set up an index yet.","data-test":"society-head-index-warning",type:"button",children:(0,M.jsx)(p.Ddf,{"aria-hidden":"true"})})}),(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"p-2","data-test":"society-head-badge",children:"Society Head"})]})]}):(0,M.jsx)(Uo,{children:"(head not set)"})})]})]}),(0,M.jsxs)(uo,{children:[(0,M.jsxs)(co,{$area:"members","data-test":"dashboard-members",children:[(0,M.jsx)(Zi,{title:`Members (${s.data?.members??0})`,to:"/explore/members",label:"View all"}),(0,M.jsx)(Ao,{children:null===S?(0,M.jsx)(io,{}):S.length?S.map(e=>(0,M.jsx)(ao,{disabledVote:y,member:e,onVoteStatusChange:z,tally:k,voted:e.showVotes&&A},e.accountId)):(0,M.jsx)(Uo,{children:"No members yet"})})]}),(0,M.jsx)(co,{$area:"suspended","data-test":"dashboard-suspended",children:(0,M.jsx)(Zi,{title:`Suspended Members (${s.data?.suspendedMembers??0})`,to:"/explore/suspended",label:"View all"})})]})]})]})},Zi=({title:e,to:t,label:n})=>(0,M.jsxs)(po,{children:[(0,M.jsx)(mo,{children:e}),(0,M.jsxs)(fo,{to:t,children:[n," ",(0,M.jsx)(p.X6T,{"aria-hidden":"true"})]})]}),Qi=({accountId:e,size:t=28})=>(0,M.jsxs)(_o,{children:[(0,M.jsx)(St,{value:e,size:t,theme:"polkadot"}),(0,M.jsx)(Eo,{title:e.toString(),children:(0,M.jsx)(Wa,{accountId:e,truncateLength:13})})]}),Ji=({accountId:e,children:t})=>(0,M.jsxs)(Io,{children:[(0,M.jsx)(Qi,{accountId:e}),(0,M.jsxs)(No,{children:[(0,M.jsx)(To,{"aria-hidden":"true"}),t]})]}),eo=({bid:e,willFit:t})=>(0,M.jsxs)(Mo,{children:[(0,M.jsx)(Qi,{accountId:e.who}),(0,M.jsx)(Ro,{$willFit:t,children:(0,M.jsx)(Ga,{balance:e.value})})]}),to=({approvals:e,rejections:t})=>(0,M.jsxs)(qo,{children:[(0,M.jsxs)("span",{children:[(0,M.jsx)(p.U2A,{"aria-label":"Approvals"})," ",e]}),(0,M.jsxs)("span",{children:[(0,M.jsx)(p.rYl,{"aria-label":"Rejections"})," ",t]})]}),no=({candidate:e,currentRound:t,disabledVote:n,handleUpdate:a,onVoteStatusChange:i,voted:o})=>{const{activeAccount:r,level:s}=Xn(),l=e.tally.rejections>=Math.max(2*e.tally.approvals,1)&&t>e.round+1;return(0,M.jsxs)(So,{children:[(0,M.jsxs)(Ji,{accountId:e.accountId,children:["cyborg"===s?(0,M.jsxs)(Lo,{children:[(0,M.jsxs)(Do,{children:[(0,M.jsx)(zi,{disabled:n,onStatusChange:i,vote:{approve:!0,voterAccount:r,accountId:e.accountId,type:"candidate"},icon:"approve",handleUpdate:a,"data-test":`candidate-approve-button-${e.accountId}`}),(0,M.jsx)("span",{children:e.tally.approvals})]}),(0,M.jsxs)(Do,{children:[(0,M.jsx)(zi,{disabled:n,onStatusChange:i,vote:{approve:!1,voterAccount:r,accountId:e.accountId,type:"candidate"},icon:"reject",handleUpdate:a,"data-test":`candidate-reject-button-${e.accountId}`}),(0,M.jsx)("span",{children:e.tally.rejections})]})]}):(0,M.jsx)(to,{approvals:e.tally.approvals,rejections:e.tally.rejections}),o&&(0,M.jsx)(he.A,{bg:"secondary",text:"black","data-test":`candidate-voted-badge-${e.accountId}`,children:"Voted"}),He(r?.address,e.accountId)&&(0,M.jsx)(he.A,{bg:"primary",children:"You"})]}),(0,M.jsxs)(Bo,{$isDroppable:l,children:[(0,M.jsx)("span",{children:"Entry Round"}),(0,M.jsxs)(Ho,{children:[(0,M.jsx)("strong",{children:e.round}),l&&(0,M.jsx)(Wo,{children:(0,M.jsx)(Ai,{className:"p-0",disabled:n,onStatusChange:i,drop:{callerAccount:r,accountId:e.accountId},handleUpdate:a,"data-test":`candidate-drop-button-${e.accountId}`})})]})]})]})},ao=({disabledVote:e,member:t,onVoteStatusChange:n,tally:a,voted:i})=>{const{activeAccount:o,level:r}=Xn();return(0,M.jsxs)(So,{children:[t.showVotes?(0,M.jsxs)(Ji,{accountId:t.accountId,children:["cyborg"===r?(0,M.jsxs)(Lo,{children:[(0,M.jsxs)(Do,{children:[(0,M.jsx)(zi,{disabled:e,onStatusChange:n,vote:{approve:!0,voterAccount:o,accountId:t.accountId,type:"defender"},icon:"approve","data-test":"defender-approve-button"}),(0,M.jsx)("span",{children:a.approvals})]}),(0,M.jsxs)(Do,{children:[(0,M.jsx)(zi,{disabled:e,onStatusChange:n,vote:{approve:!1,voterAccount:o,accountId:t.accountId,type:"defender"},icon:"reject","data-test":"defender-reject-button"}),(0,M.jsx)("span",{children:a.rejections})]})]}):(0,M.jsx)(to,{approvals:a.approvals,rejections:a.rejections}),i&&(0,M.jsx)(he.A,{bg:"secondary",text:"black",children:"Voted"})]}):(0,M.jsx)(Qi,{accountId:t.accountId}),(0,M.jsxs)(Oo,{children:[t.warning&&(0,M.jsx)(ki.A,{placement:"top",overlay:(0,M.jsx)(Mt.A,{id:"defender-skeptic-warning-tooltip",children:t.warning}),children:(0,M.jsx)(Fo,{"aria-label":t.warning,"data-test":"defender-skeptic-warning",type:"button",children:(0,M.jsx)(p.Ddf,{"aria-hidden":"true"})})}),(0,M.jsx)(Vo,{pill:!0,className:"p-2",$tone:t.tone,children:t.label})]})]})},io=({compact:e=!1})=>(0,M.jsx)(Go,{$compact:e,children:(0,M.jsx)(u.A,{animation:"border",size:"sm"})}),oo=l.Ay.main`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0 72px;

  @media (max-width: 991.98px) {
    padding: 30px 0 48px;
  }
`,ro=l.Ay.header`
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
`,so=l.Ay.h1`
  grid-column: 1 / span 2;
  margin: 0;
  font-size: clamp(2rem, 3vw, 2.5rem);
  line-height: 1;

  @media (max-width: 991.98px) {
    grid-column: 1;
    font-size: 1.55rem;
    text-align: center;
  }
`,lo=l.Ay.div`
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
`,co=l.Ay.section`
  grid-area: ${e=>e.$area};
  overflow: hidden;
  border: 1px solid #495057;
  border-radius: 8px;
  background: #212529;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.22);
`,uo=l.Ay.div`
  display: flex;
  grid-area: right;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 991.98px) {
    gap: 14px;
  }
`,ho=(0,l.Ay)(uo)`
  grid-area: center;
`,po=l.Ay.header`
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
`,mo=l.Ay.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 400;

  @media (max-width: 991.98px) {
    font-size: 0.9rem;
  }
`,fo=(0,l.Ay)(Aa)`
  display: inline-flex;
  gap: 12px;
  align-items: center;
  color: #e4e5e6;
  font-size: 0.92rem;
  white-space: nowrap;

  svg { font-size: 0.8rem; }
`,go=l.Ay.div`
  padding: 16px;

  @media (max-width: 991.98px) {
    padding: 12px;
  }
`,xo=l.Ay.div`
  display: grid;
  margin-bottom: 6px;
  grid-template-columns: 1fr 1fr;
`,vo=l.Ay.div`
  display: grid;
  min-width: 0;
  padding: 2px 10px 0;
  gap: 4px;
  text-align: center;

  &:first-child { border-right: 2px solid #343a40; }
`,bo=l.Ay.span`
  color: #e1e3e5;
  font-size: 0.9rem;
`,yo=l.Ay.strong`
  color: #fff;
  font-size: clamp(1.25rem, 1.8vw, 1.65rem);
  line-height: 1.25;
`,wo=(0,l.Ay)(yo)`
  color: #01ffff;
`,jo=l.Ay.span`
  color: #ced4da;
  font-size: 0.72rem;
`,ko=l.Ay.div`
  display: flex;
  min-width: 0;
  gap: 6px;
  align-items: baseline;
  justify-content: center;
  white-space: nowrap;
`,Ao=l.Ay.div`
  display: flex;
  flex-direction: column;
`,Mo=l.Ay.div`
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
`,So=(0,l.Ay)(Mo)`
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
`,Co=(0,l.Ay)(Mo)`
  grid-template-columns: minmax(0, 1fr) auto;
`,Po=l.Ay.div`
  display: grid;
  min-width: 0;
  gap: 5px;
`,$o=l.Ay.div`
  display: flex;
  gap: 3px;
  align-items: center;
`,zo=l.Ay.span`
  margin-left: 36px;
  color: #ced4da;
  font-size: 0.74rem;
  white-space: nowrap;
`,Io=l.Ay.div`
  display: grid;
  min-width: 0;
  gap: 5px;
`,Fo=l.Ay.button`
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
`,No=l.Ay.div`
  display: flex;
  min-width: 0;
  margin-left: 13px;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
`,To=l.Ay.span`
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
`,Lo=l.Ay.div`
  display: flex;
  gap: 9px;
  align-items: center;

  .btn {
    width: 22px;
    height: 22px;
    padding: 0;
  }
`,Do=l.Ay.span`
  display: grid;
  grid-template-columns: 22px auto;
  gap: 5px;
  align-items: center;
  color: #e1e3e5;
  font-size: 0.82rem;
  line-height: 1;
`,_o=l.Ay.div`
  display: flex;
  min-width: 0;
  gap: 8px;
  align-items: center;

  > div, > svg { flex: 0 0 auto; }
`,Eo=l.Ay.div`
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
`,Ro=l.Ay.span`
  color: ${e=>e.$willFit?"#01ffff":"#fff"};
  font-size: 0.84rem;
  white-space: nowrap;

  * { color: inherit; }
`,Bo=l.Ay.span`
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
`,Ho=l.Ay.span`
  display: flex;
  min-height: 20px;
  gap: 4px;
  align-items: center;
  justify-content: center;
`,Wo=l.Ay.span`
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
`,qo=l.Ay.div`
  display: flex;
  gap: 9px;
  font-size: 0.82rem;

  span { display: flex; gap: 7px; align-items: center; color: #e1e3e5; line-height: 1; }
  svg { display: block; }
  span:first-child svg { color: ${e=>e.theme.colors.success}; }
  span:last-child svg { color: ${e=>e.theme.colors.danger}; }
`,Oo=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  align-items: center;
  justify-content: center;
`,Vo=(0,l.Ay)(he.A)`
  background-color: ${e=>"pink"===e.$tone?e.theme.colors.primary:"#ffc629"} !important;
  color: ${e=>"yellow"===e.$tone?e.theme.colors.black:e.theme.colors.white} !important;
  white-space: nowrap;
`,Go=l.Ay.div`
  display: grid;
  min-height: ${e=>e.$compact?"34px":"72px"};
  place-items: center;
`,Uo=l.Ay.div`
  min-height: 72px;
  padding: 24px 16px;
  color: #adb5bd;
  text-align: center;
`,Yo=({accountId:e,callback:t,api:n})=>{const{api:i}=Te(),o=de(()=>i?Ye(i,e):void 0,[i,e]).data??"";return(0,a.useEffect)(()=>{o&&t?.(o)},[t,o]),(0,M.jsx)(M.Fragment,{children:o})},Ko=(0,l.Ay)(da)`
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
`,Xo=({members:e,activeAccount:t,handleUpdate:n})=>{const{level:i,isLevelLoading:o,isSignerLoading:r}=Xn(),[s,l]=(0,a.useState)(!1),[c,d]=(0,a.useState)(!1),[u,h]=(0,a.useState)(null),[p,m]=(0,a.useState)(!1);(0,a.useEffect)(()=>{l(e.some(e=>e.isDefenderVoter&&He(e.accountId,t?.address)))},[e,t]);const f=({status:e})=>d("loading"===e);return t&&(o||r)?(0,M.jsx)(Rt,{}):0===e.length?(0,M.jsx)(M.Fragment,{children:"No members"}):(0,M.jsxs)("div",{"data-test":"members-list",children:[u&&(0,M.jsx)("div",{"data-test":"member-detail-panel",children:(0,M.jsx)(qt,{accountId:u,show:p,onClose:()=>m(!1)})}),(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,children:"#"}),(0,M.jsx)(Nt.A,{lg:3,className:"text-center text-lg-start",children:"Account"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"cyborg"===i&&"Defender Vote"}),(0,M.jsx)(Nt.A,{lg:1,className:"text-center text-lg-start",children:"Strikes"}),(0,M.jsx)(Nt.A,{lg:3})]}),e.map(e=>(0,M.jsxs)(Ko,{$isDefender:e.isDefender,"data-test":`member-row-${e.accountId}`,children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)("button",{type:"button",className:"border-0 bg-transparent p-0","aria-label":`View Proof-of-Ink and account details for ${e.accountId}`,onClick:()=>{h(e.accountId),m(!0)},children:(0,M.jsx)(Ct,{accountId:e.accountId,thumbnail:!0})})}),(0,M.jsx)(Nt.A,{lg:3,className:"text-center text-lg-start text-truncate",role:"button",tabIndex:0,onKeyDown:t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),h(e.accountId),m(!0))},onClick:()=>{h(e.accountId),m(!0)},children:(0,M.jsx)(Wa,{accountId:e.accountId})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,M.jsx)(Yo,{accountId:e.accountId})}),(0,M.jsx)(Nt.A,{lg:2,className:"d-flex justify-content-lg-start justify-content-center align-items-center py-2 "+(e.isDefender&&"cyborg"===i?"d-inline":"d-none d-lg-inline p-0"),"data-test":e.isDefender?"defender-section":void 0,children:e.isDefender&&"cyborg"===i&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(zi,{disabled:c,onStatusChange:f,vote:{approve:!0,voterAccount:t,accountId:e.accountId,type:"defender"},icon:"approve",handleUpdate:n,"data-test":"defender-approve-button"}),(0,M.jsx)(zi,{disabled:c,onStatusChange:f,vote:{approve:!1,voterAccount:t,accountId:e.accountId,type:"defender"},icon:"reject",handleUpdate:n,"data-test":"defender-reject-button"})]})}),(0,M.jsx)(Nt.A,{lg:1,className:"text-center text-lg-start","data-test":`member-strikes-${e.accountId}`,children:(0,M.jsxs)("span",{style:{color:e.strikes>5?"red":"white"},children:[e.strikes,(0,M.jsx)("span",{style:{color:e.strikes>5?"red":"white"},className:"d-inline d-lg-none",children:"\xa0strikes"})]})}),(0,M.jsxs)(Nt.A,{lg:3,className:"text-center text-lg-end","data-test":`member-badges-${e.accountId}`,children:[e.isDefender&&(0,M.jsx)(he.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Defender"}),e.isFounder&&(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Founder"}),e.isHead&&(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Society Head"}),e.isSkeptic&&(0,M.jsx)(he.A,{pill:!0,bg:"danger",className:"me-2 p-2",children:"Round Skeptic"}),e.rank>0&&(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Ranked"}),e.isDefender&&s&&(0,M.jsx)(he.A,{bg:"secondary",text:"black",children:"Voted"})]})]},e.accountId))]})},Zo=()=>{const{activeAccount:e}=Xn(),{graceStrikes:t}=ra(),{memberSnapshots:n,info:i}=ut(),o=(0,a.useMemo)(()=>n.data&&i.data?Di(n.data,i.data,t):null,[n.data,i.data,t]),r=n.error??i.error;return r?(0,M.jsx)(Et,{error:r,onRetry:()=>{n.refetch(),i.refetch()}}):o?(0,M.jsx)(Xo,{members:o,activeAccount:e,handleUpdate:()=>{}}):(0,M.jsx)(Rt,{})};function Qo({activeAccount:e,handleUpdate:t,...n}){const{api:i}=Te(),{txCreator:o}=Xn(),[r,s]=(0,a.useState)(!1),l=({status:e})=>{s("loading"===e),"success"===e&&t()};return r?(0,M.jsx)("span",{className:"mx-2",children:(0,M.jsx)(Rt,{center:!1,small:!0})}):(0,M.jsx)(ki.A,{placement:"top",overlay:(0,M.jsx)(Mt.A,{id:"claim-payout-tooltip",children:"Claim your matured payout from the society."}),children:(0,M.jsx)(d.A,{variant:"link",onClick:async()=>{i&&await Ba(i.tx.Society.payout(),o,{label:"Claim payout",successText:"Payout claimed",onStatusChange:l})},size:"sm",className:"p-2",...n,children:(0,M.jsx)(Jo,{size:16})})})}const Jo=(0,l.I4)(p.OPt)`
  flex-shrink: 0;
  & path {
    fill: ${e=>e.theme.colors.white};
  }
`;const er=(0,l.Ay)(da)`
  background-color: ${e=>e.$isDefender?e.theme.colors.black:""};
  border: ${e=>e.$isDefender?`2px solid ${e.theme.colors.secondary}`:""};
  &:hover {
    cursor: pointer;
  }
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,tr=({block:e,latestBlock:t,member:n,activeAccount:i,handleUpdate:o,dataTest:r})=>{const s=null===t?0:e-t,[,l]=function(e=1,t,n=!1){return(0,a.useMemo)(()=>{const t=n?6e3:12e3,a=t*Number(e);return[t,`${a<0?"+":""}${Jn(a)}`,Qn(Math.abs(a))]},[e,n])}(s,0,!0);return null!==t&&l?s<=0?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(he.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Matured"}),i&&He(i.address,n.accountId)&&(0,M.jsx)(Qo,{activeAccount:i,handleUpdate:o,disabled:!1,"data-test":r})]}):(0,M.jsxs)(he.A,{pill:!0,bg:"secondary",text:"black",className:"me-2 p-2",children:["Maturing in ",l]}):(0,M.jsx)(he.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Calculating..."})},nr=({members:e,activeAccount:t,handleUpdate:n})=>{const a=sa();return 0===e.length?(0,M.jsx)(M.Fragment,{children:"No members"}):(0,M.jsxs)("div",{"data-test":"payouts-list",children:[(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,children:"#"}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Paid"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Pending"}),(0,M.jsx)(Nt.A,{lg:2})]}),e.map(e=>(0,M.jsxs)(er,{"data-test":`payout-row-${e.accountId}`,children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:e.accountId,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start",children:e.accountId}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start","data-test":`payout-total-${e.accountId}`,children:(0,M.jsx)(Ga,{balance:e.extendedPayouts.paid})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start","data-test":`payout-pending-${e.accountId}`,children:(0,M.jsx)(Ga,{balance:e.extendedPayouts.pending})}),(0,M.jsxs)(Nt.A,{lg:2,className:"text-center text-lg-end","data-test":`payout-maturity-${e.accountId}`,children:[e.isFounder&&(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Founder"}),e.rank>0&&(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"me-2 p-2",children:"Ranked"}),e.hasPayouts&&(0,M.jsx)(tr,{block:e.extendedPayouts.block,latestBlock:a,member:e,activeAccount:t,handleUpdate:n,dataTest:`claim-payout-button-${e.accountId}`}),0n===e.extendedPayouts.pending&&e.extendedPayouts.paid>0n&&(0,M.jsx)(he.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Paid"}),!e.hasPayouts&&0n===e.extendedPayouts.paid&&(0,M.jsx)(he.A,{pill:!0,bg:"black",className:"me-2 p-2",children:"Paid V1"})]})]},e.accountId))]})},ar=()=>{const{activeAccount:e}=Xn(),{graceStrikes:t}=ra(),{memberEntries:n,info:i}=ut(),o=function(){const{api:e}=Te();return ue(()=>e?.query.Society.Payouts.watchEntries({at:"best"}).pipe((0,at.p)(({deltas:e},t)=>0===t||null!==e),(0,nt.T)(({entries:e})=>e.map(({args:[e],value:t})=>({accountId:e,payout:t})))),[e])}(),r=(0,a.useMemo)(()=>{if(n.isLoading||i.isLoading||o.isLoading||!n.data||!i.data||!o.data)return null;const e=new Map(o.data.map(({accountId:e,payout:t})=>[e,t]));return _i(n.data.map(({accountId:t,member:n})=>{const a=e.get(t);return{accountId:t,rank:n.rank,strikes:n.strikes,vouching:n.vouching,payouts:a?.payouts??[],paid:a?.paid??0n,isDefenderVoter:!1,isSuspended:!1}}),i.data,t)},[n,i,o,t]),s=n.error??i.error??o.error;return s?(0,M.jsx)(Et,{error:s,onRetry:()=>{n.refetch(),i.refetch(),o.refetch()}}):r?(0,M.jsx)(nr,{members:r,activeAccount:e,handleUpdate:o.refetch}):(0,M.jsx)(Rt,{})},ir=300;function or(e,t,n,a,i){const o=new Path2D("M373.1,126.9c-5.2-4.1-11.4-9.7-22.7-11.1c-10.6-1.4-21.4,5.7-28.7,10.4c-7.3,4.7-21.1,18.5-26.8,22.7 c-5.7,4.2-20.3,8.1-43.8,22.2s-115.7,73.3-115.7,73.3l24,0.3L52.4,299.8h10.7l-15.4,11.7c0,0,13.6,3.6,25-3.6l0,3.3 c0,0,127.4-50.2,152-37.2l-15,4.4c1.3,0,25.5,1.6,25.5,1.6s0.8,15.1,15.4,24.8c14.6,9.6,14.9,14.9,14.9,14.9s-7.6,3.1-7.6,7 c0,0,11.2-3.4,21.6-3.1c10.4,0.3,19.5,3.1,19.5,3.1s-0.8-4.2-10.9-7c-10.2-2.9-20.1-13.8-25-19.8c-4.9-6-8.3-16.7-4.1-27.4 c3.5-9.1,15.7-14.1,40.9-27.1c29.7-15.4,36.5-26.8,40.7-35.7c4.2-8.9,10.4-26.6,13.9-34.9c4.4-10.7,9.8-16.4,14.3-19.8 c4.4-3.4,24.5-10.9,24.5-10.9S378,130.8,373.1,126.9z");e.save(),e.translate(t/2,n/2),e.scale(a/440,a/440),e.translate(-220,-220),i(e,o),e.restore()}function rr(e,t,n,a){e.save(),e.translate(.5,.5);for(let i=0;i<n.length;i++)e.save(),e.rotate(2*Math.PI/n.length*i),e.translate(0,-t),a(e,n[i]),e.restore();e.restore()}function sr(e,t){let n=0;return t.map(t=>e.slice(n,n+=t))}function lr(e,t){e.save(),e.translate(500,920),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.save(),e.translate(210,700),e.scale(ir,ir),function(e,t,n,a){const i=new Path2D("M631.44,140.4v-.59a21.61,21.61,0,0,0-21.57-21.32H595.54a2,2,0,0,1-2.29-2.29v-13c0-.19,0-.39,0-.6a24.82,24.82,0,1,0-49.63,0V116.2a2,2,0,0,1-2.29,2.29H495a2,2,0,0,1-2.29-2.29V101.31a23.55,23.55,0,0,0-47.1,0V116.2c0,1.53-.68,2.29-2,2.29H429a21.62,21.62,0,0,0,0,43.23,8.51,8.51,0,0,1,1.08.05h13.46c1.35,0,2,.76,2,2.29v20a23.56,23.56,0,0,0,47.1.93v-20.9a2,2,0,0,1,2.29-2.29h46.33a2,2,0,0,1,2.29,2.29V174.5q0,19.6-3.31,31.94a48.46,48.46,0,0,1-12,21.39q-8.65,9-22.79,13.87a167.15,167.15,0,0,1-29.24,6.59,22.13,22.13,0,0,0,4.63,43.78c.53,0,1.05,0,1.57-.05q58.08-7.63,83.89-34.15,26.85-27.62,26.85-83.37V164a2,2,0,0,1,2.29-2.29h14.3A21.61,21.61,0,0,0,631.44,140.4Z"),o=new Path2D("M839,94.82a13.92,13.92,0,0,0-10.18-4.33H655.55a22.28,22.28,0,0,0,0,44.55H787a1.49,1.49,0,0,1,1.27.76c.34.51.34.94,0,1.27q-18.84,32.85-62.37,57.54-1.79,1.27-3.31-.77c-2.84-3.84-5.34-7.22-7.53-10.16h0a25.27,25.27,0,0,0-34-6.28l-1,.65A25.24,25.24,0,0,0,673.92,213q24.24,33.34,46,65.05a25.45,25.45,0,0,0,41.69-29c-2.21-3.24-4.76-6.93-7.66-11.13-.85-1.18-.59-2.12.77-2.8q31.31-18.33,51-39a169.23,169.23,0,0,0,32-47.6,68.81,68.81,0,0,0,5.6-28V105A14,14,0,0,0,839,94.82Z"),r=new Path2D("M393.36,104.87a14,14,0,0,0-10.31-4.2H294.6s-7.68.28-7.72-.24A23.2,23.2,0,0,0,241.32,96a.67.67,0,0,1-.08.17,194.56,194.56,0,0,1-36.3,73,23.08,23.08,0,0,0,4.15,30.59l.37.32a23.09,23.09,0,0,0,30.7-1.36A222.9,222.9,0,0,0,274.6,146a3,3,0,0,1,3.06-2h65.17c1.69,0,2.37.68,2,2q-5.61,49.65-31.44,72.56-23.9,21.18-74,29.3h0a22.15,22.15,0,0,0,3.19,44.06,23.06,23.06,0,0,0,3.23-.23,6,6,0,0,1,1-.07Q322.78,281.17,358.61,242q37.68-41.25,38.95-126.78A14,14,0,0,0,393.36,104.87Z"),s=new Path2D("M492.24,21.51a10.75,10.75,0,0,0-5.72-2.8c-2.68-.35-5.39,1.43-7.23,2.62S474,26,472.52,27s-5.12,2-11,5.59-29.17,18.46-29.17,18.46l6.05.06L411.42,65.08h2.69l-3.87,3a8.67,8.67,0,0,0,6.3-.92l0,.83s32.09-12.65,38.32-9.37L451.1,59.7c.33,0,6.44.39,6.44.39a8.61,8.61,0,0,0,3.88,6.24c3.68,2.43,3.74,3.75,3.74,3.75s-1.9.78-1.9,1.77a17.4,17.4,0,0,1,10.38,0s-.2-1-2.76-1.77-5.06-3.49-6.31-5a7,7,0,0,1-1-6.9c.88-2.28,4-3.55,10.31-6.83,7.49-3.87,9.19-6.77,10.24-9s2.63-6.7,3.5-8.8a11.6,11.6,0,0,1,3.6-5,46.77,46.77,0,0,1,6.18-2.76S493.49,22.5,492.24,21.51Z");e.save(),e.translate(t/2,n/2),e.scale(a/440,a/440),e.translate(-220,-220),e.fill(i),e.fill(o),e.fill(r),e.fill(s),e.restore()}(e,1,1,.68),e.restore()}function cr(e,t,n){console.log(`Generating ink for ${t} as ${t}`);const a=Be(t).reduce((e,t)=>{for(let n=0;n<8;++n)e.push(0!==(t&1<<7-n));return e},[]);e.save(),e.translate(0,0),e.scale(ir,ir),function(e,t){const n=sr(t,[71,61,51,41,32]);for(let a=0;a<n.length;++a)rr(e,.5-.062*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.arc(0,0,.016,0,2*Math.PI),e.fillStyle="black",e.fill())});e.lineWidth=10,or(e,1,1,.4,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(350,0),e.scale(ir,ir),function(e,t){const n=sr(t,[71,61,51,41,32]);for(let a=0;a<n.length;++a)rr(e,.5-.062*(a+.5),n[a],(e,t)=>{e.beginPath(),e.arc(0,0,(t?8:4)/500,0,2*Math.PI),e.fillStyle=t?"black":"#e6007a",e.fill()});or(e,1,1,.44,(e,t)=>e.fill(t))}(e,a),e.restore(),e.save(),e.translate(0,350),e.scale(ir,ir),function(e,t){const n=sr(t,[64,64,64,64]);for(let a=0;a<n.length;++a)rr(e,.5-.072*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.moveTo(0,-.036),e.lineTo(0,.036),e.lineWidth=.01,e.stroke())});or(e,1,1,.44,(e,t)=>e.fill(t))}(e,a),e.restore(),e.save(),e.translate(350,350),e.scale(ir,ir),function(e,t){e.lineWidth=.01;for(let n=0;n<8;++n)for(let a=0;a<32;++a)t[32*n+a]&&(e.save(),e.translate((a+.5)/32,n/8),e.beginPath(),e.moveTo(0,0),e.lineTo(0,1/8),e.stroke(),e.restore());e.fillStyle="rgba(255, 255, 255, 0.8)",or(e,1,1,1,(e,t)=>e.fill(t)),e.lineWidth=6,or(e,1,1,1,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(700,0),e.scale(ir,ir),function(e,t){const n=.016;e.save(),e.translate(.484,.516),e.fillStyle="black";let a=.484;for(let i=0,o=t.length;i<o;i++)a-=.5/o*.75/(4*a),e.rotate(2*Math.PI/o*8/(4*a)),e.save(),e.translate(0,-a),e.beginPath(),e.arc(0,0,t[i]?n:.008,0,2*Math.PI),e.fillStyle=t[i]?"black":"#e6007a",e.fill(),e.restore();e.restore(),e.lineWidth=10,or(e,.984,1.016,.44,(e,t)=>e.stroke(t))}(e,a),e.restore(),e.save(),e.translate(700,350),e.scale(ir,ir),function(e,t){const n=sr(t,[128,128]);for(let a=0;a<n.length;++a)rr(e,.5-.072*(a+.5),n[a],(e,t)=>{t&&(e.beginPath(),e.moveTo(0,-.036),e.lineTo(0,.036),e.lineWidth=.01,e.stroke())});e.lineWidth=6,or(e,1,1,.7,(e,t)=>e.stroke(t))}(e,a),e.restore(),n&&(function(e,t){e.save(),e.translate(185,850),e.rotate(Math.PI/180*330),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.lineWidth=6,e.save(),e.translate(0,700),e.scale(ir,ir),or(e,1,1,1,(e,t)=>e.stroke(t)),e.restore()}(e,n),lr(e,n),function(e,t){e.save(),e.translate(850,930),e.font="20px Helvetica",e.fillStyle="black",e.textAlign="center",e.fillText(t,0,0),e.restore(),e.lineWidth=6,e.save(),e.translate(700,700),e.scale(ir,ir),or(e,1,1,.7,(e,t)=>e.fill(t)),e.restore()}(e,n))}const dr=()=>{const e=ut().info,[t,n]=(0,a.useState)(""),i=e.data?.head;return e.error?(0,M.jsx)(Et,{error:e.error,onRetry:e.refetch}):i?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:"#"}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Identity"}),(0,M.jsx)(Nt.A,{lg:2})]}),(0,M.jsxs)(hr,{children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:i,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start text-truncate",children:i}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:(0,M.jsx)(Yo,{accountId:i,callback:n})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,M.jsx)(Wa,{accountId:i,hideNotSet:!0})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-end",children:(0,M.jsx)(he.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Society Head"})})]}),(0,M.jsx)("br",{}),(0,M.jsx)(Ft.A,{className:"justify-content-center",children:(0,M.jsx)("h1",{className:"text-center",children:"Proof-of-Ink Examples"})}),(0,M.jsx)(Ft.A,{className:"justify-content-center",children:(0,M.jsx)("h6",{className:"text-center",children:"(auto-generated based on the current head)"})}),(0,M.jsx)("br",{}),(0,M.jsx)("div",{className:"d-flex justify-content-center",style:{width:"100%",padding:"5vw",backgroundColor:"white",marginBottom:"100px"},children:(0,M.jsx)("div",{className:"align-items-center",style:{width:"70vw"},children:(0,M.jsx)(ur,{accountId:i,accountIndex:t})})})]}):(0,M.jsx)(Rt,{})};function ur({accountId:e,accountIndex:t}){const n=t?3:2,i=(0,a.useRef)(null);return(0,a.useEffect)(()=>{const n=i.current?.getContext("2d");n&&cr(n,e,t)},[e,t]),(0,M.jsx)("canvas",{height:300*n+50,ref:i,style:{display:"block",margin:"0 auto",backgroundColor:"white",letterSpacing:"0.015em",width:"100%"},width:1e3})}const hr=(0,l.I4)(da)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;var pr=n(7584);const mr=({urls:e,member:t,onUnavailable:n})=>{const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(0===e.length),[l,c]=(0,a.useState)(!0),[d,h]=(0,a.useState)(!1),p=(0,a.useId)(),[m,f]=(0,a.useState)(!1),g=e[i],x=i<e.length-1;return(0,a.useEffect)(()=>{if(!l||r)return;const e=new AbortController,t=setTimeout(x?()=>o(e=>e+1):n,1e4);return d&&fetch(g,{method:"HEAD",cache:"no-store",signal:e.signal}).then(t=>{e.signal.aborted||(404===t.status?(s(!0),c(!1)):n())}).catch(()=>{e.signal.aborted||n()}),()=>{clearTimeout(t),e.abort()}},[l,r,d,g,x,n]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Nt.A,{xs:12,sm:6,md:6,lg:3,className:"mb-3",children:(0,M.jsxs)(gr,{children:[(0,M.jsxs)(vr,{type:"button","aria-label":`View proof of ink for ${t}`,disabled:l||r,onClick:()=>f(!0),children:[l&&!r&&(0,M.jsx)(u.A,{className:"m-0",animation:"border",role:"status",variant:"secondary"}),r&&(0,M.jsx)("span",{children:"Missing Proof-of-Ink"}),(0,M.jsx)(br,{src:g,alt:`Proof of ink for ${t}`,onLoad:()=>{s(!1),c(!1)},onError:()=>x?o(i+1):h(!0),style:l||r?{display:"none"}:void 0})]}),(0,M.jsx)(xr,{children:(0,M.jsxs)(Ft.A,{className:"d-flex align-items-center",children:[(0,M.jsx)(Nt.A,{xs:2,className:"text-center",children:(0,M.jsx)(St,{value:t,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{xs:9,md:9,lg:10,className:"text-center text-truncate",children:(0,M.jsx)(Wa,{accountId:t})})]})})]})}),(0,M.jsxs)(fr,{size:"lg",show:m,onHide:()=>f(!1),"aria-labelledby":p,centered:!0,children:[(0,M.jsx)(pr.A.Header,{closeButton:!0,closeVariant:"white",children:(0,M.jsx)(pr.A.Title,{id:p,children:"Proof of ink"})}),(0,M.jsx)(pr.A.Body,{children:(0,M.jsx)(yr,{src:g,alt:`Proof of ink for ${t}`})})]})]})},fr=(0,l.Ay)(pr.A)`
  .modal-content {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
  .modal-body {
    display: flex;
    justify-content: center;
    padding: 12px;
  }
`,gr=l.Ay.div`
  border: 3px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`,xr=l.Ay.div`
  padding: 13px 10px 10px;
  background-color: ${e=>e.theme.colors.lightGrey};
`,vr=l.Ay.button`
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
`,br=l.Ay.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`,yr=l.Ay.img`
  max-width: 100%;
  max-height: calc(100dvh - 160px);
  object-fit: contain;
`,wr=()=>{const{memberEntries:e,suspendedMembers:t,info:n}=ut(),i=e.data?.map(({accountId:e})=>e).filter(e=>e!==n.data?.founder),o=t.data,[r,s]=(0,a.useState)(null),[l,p]=(0,a.useState)(!1),[m,f]=(0,a.useState)(0),g=(0,a.useCallback)(()=>p(!0),[]);(0,a.useEffect)(()=>{let e=!1;return p(!1),s(null),(async()=>{const[t,n]=await Promise.all([gt().then(async e=>({folderHash:e,gateway:await xt(e)})),vt()]);e||(t.gateway||n?s({...t,bulletin:n}):p(!0))})(),()=>{e=!0}},[m]);const x=e.error??t.error??n.error,v=new Set([...i??[],...o??[],n.data?.founder]),b=Object.keys(r?.bulletin?.images??{}).filter(e=>!v.has(e)),y=(e,t)=>(0,M.jsx)(Ft.A,{children:e.map(e=>(0,M.jsx)(mr,{urls:bt({...t,member:e}),member:e,onUnavailable:g},`${m}:${e}`))});return(0,M.jsxs)(h.A,{children:[(0,M.jsx)("h1",{children:"Proof-of-Ink Gallery"}),(0,M.jsxs)("p",{children:["Member photos are hosted on IPFS. ",(0,M.jsx)(Aa,{to:"/explore/poi/submit",children:"How to submit your PoI"})]}),l?(0,M.jsxs)(c.A,{variant:"warning",children:[(0,M.jsx)("p",{children:"The Proof-of-Ink gallery is temporarily unavailable. Your membership is not affected."}),(0,M.jsx)(d.A,{variant:"outline-light",onClick:()=>f(e=>e+1),children:"Retry gallery"})]}):x?(0,M.jsx)(Et,{error:x,onRetry:()=>{e.refetch(),t.refetch(),n.refetch()}}):r&&i&&o&&n.data?i.length+o.length+b.length===0?(0,M.jsx)("p",{children:"No member photos to display yet."}):(0,M.jsxs)(M.Fragment,{children:[y(i,r),o.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h2",{className:"h4 mt-4",children:"Suspended members"}),y(o,r)]}),b.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h2",{className:"h4 mt-4",children:"Former members"}),y(b,r)]})]}):(0,M.jsx)(u.A,{className:"mx-auto d-block",animation:"border",role:"status",variant:"primary",children:(0,M.jsx)("span",{className:"visually-hidden",children:"Loading Proof-of-Ink gallery"})})]})},jr=()=>{const{api:e}=Te(),t=de(()=>e?.query.Society.NextHead.getValue(),[e]),n=t.data?.who;return t.error?(0,M.jsx)(Et,{error:t.error,onRetry:t.refetch}):n?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:"#"}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Index"}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:"Identity"}),(0,M.jsx)(Nt.A,{lg:2})]}),(0,M.jsxs)(kr,{children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:n,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{lg:5,className:"text-center text-lg-start text-truncate",children:n}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start",children:(0,M.jsx)(Yo,{accountId:n})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-start text-truncate",children:(0,M.jsx)(Wa,{accountId:n,hideNotSet:!0})}),(0,M.jsx)(Nt.A,{lg:2,className:"text-center text-lg-end",children:(0,M.jsx)(he.A,{pill:!0,bg:"primary",className:"me-2 p-2",children:"Society Next Head"})})]}),(0,M.jsx)(c.A,{variant:"warning",style:{textAlign:"center"},children:(0,M.jsx)("b",{children:"This may change if new members are approved"})})]}):(0,M.jsx)(Rt,{})},kr=(0,l.Ay)(da)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`;var Ar=n(9686),Mr=n(5454),Sr=n.n(Mr);const Cr=({markdownText:e})=>{const t=(0,a.useMemo)(()=>{const t=new Ar.A4;t.heading=function({tokens:e,depth:t}){const n=this.parser.parseInline(e,this.parser.textRenderer);return`<h${t} id="${Sr()(n,{lower:!0,strict:!0,remove:/[*+~.()'"!:@]/g})}">${this.parser.parseInline(e)}</h${t}>`},t.link=function(e){const t=e.href.replace(/\s/g,"");if(/^[^/?#]*:/.test(t)&&!/^(?:https?|mailto):/i.test(t))return this.parser.parseInline(e.tokens);const n=Ar.A4.prototype.link.call(this,e);return/^(?:https?:)?\/\//i.test(e.href)?n.replace("<a ",'<a target="_blank" rel="noopener noreferrer" '):n},t.html=function({text:e,block:t}){if(!t||!/<\/?(?:details|summary)\b/i.test(e))return e;const i=new Ar.JG(n.defaults);return i.tokens.links=a.links,this.parser.parseInline(i.inlineTokens(e))};const n=new Ar.Dz({renderer:t}),a=n.lexer(e);return n.parser(a,n.defaults)},[e]);return(0,M.jsx)("div",{dangerouslySetInnerHTML:{__html:t}})},Pr=()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)(Cr,{markdownText:"# Proof-of-Ink Rules\n\n(# Kappa Sigma Mu (K\u03a3M): The Kusama Fratority\n\n#### Or, _Kusama Human Blockchain Project_\n\n\n## Preamble\n\nKappa Sigma Mu is a membership club using the the Substrate _Society_ pallet. Society pallet defines most of the process behind becoming a member, however it leaves undefined the specific qualities by which members should be judging member-candidates and challenged-members. This is what is refered to by the `rules` that are passed into the `found` transaction.\n\n## `rules`: Convention of Approval of Membership\n\nNew candidate members shall be judged on their ability to provide *Proof-of-Ink* to existing members, where the *Ink* shall be a **permanent tattoo** including at least two elements:\n\n1. **An identifier of the Kusama network.** One or more of: the Kusama network's canary symbol; the typography; the full logo; or the Kusama genesis hash. Designs may be filled and in outline. The hash must be rendered in full as a barcode, binary or in hex. An artistic derivative of one or more of these is also acceptable, but may not deviate from the style, design or content sufficently that it be no longer obviously identifiable as Kusama.\n2. **An identifier of the parent member.** The parent member, as defined by the society pallet instance's `Head` storage item at the time of candidacy. This should be rendered as one of: an SS58 account or index address; decimal accout index; binary account ID; or a machine-readable image capable of being recognised by a mainstream Kusama wallet.\n\nThe proof should contain compelling evidence that the tattoo:\n- exists on the body;\n- could fit into a circle no smaller than 2.54cm; and\n- is permanent.\n\nIn proving each of these, we recommend:\n- at least t high-quality well-lit photographs;\n- a video of it being done where the equipment is visible is better;\n- live witnessing by other members is best, together with pre-publication of the location and time that the tattooing takes place to allow other members to gather and witness.\n\nThe identity of the member need *not* be discernable nor the specific part of the body on which it is placed.\n\n### Founder\n\nExactly as per the standard convention, but there is no need for the second, \"identifier of the parent member\" since there is no parent member to identify.\n\n### Existing Members (Challenges)\n\nEvidence of the continued existence of the tattoo should be provided; high-resolution photographic evidence in good light from a variety of angles and with proof that it was taken after the challenge as announced, such as a recent kusama block hash in frame."})}),$r=()=>(0,M.jsx)(h.A,{children:(0,M.jsx)(Ft.A,{className:"justify-content-center",children:(0,M.jsxs)(Nt.A,{xs:12,lg:8,children:[(0,M.jsx)("h1",{children:"Submit Proof-of-Ink"}),(0,M.jsx)("p",{children:"Share evidence of your tattoo with the Society for review."}),(0,M.jsxs)(c.A,{variant:"info",children:[(0,M.jsx)("h2",{className:"h5",children:"Website uploads are coming soon"}),(0,M.jsx)("p",{id:"poi-upload-status",children:"Direct photo and video uploads are not available yet. This page does not collect or upload files."}),(0,M.jsx)(d.A,{disabled:!0,"aria-describedby":"poi-upload-status",children:"Upload Proof-of-Ink"})]}),(0,M.jsx)("h2",{className:"h4",children:"How to submit now"}),(0,M.jsxs)("ol",{children:[(0,M.jsxs)("li",{children:["Read the ",(0,M.jsx)(Aa,{to:"/explore/poi/rules",children:"Proof-of-Ink rules"})," ","before preparing your evidence."]}),(0,M.jsxs)("li",{children:["Follow the ",(0,M.jsx)(Aa,{to:"/guide",children:"Cyborg Guide"})," for the existing Society review process."]}),(0,M.jsx)("li",{children:"Ask the Society reviewers how to share your photo or video and associate it with your account."})]}),(0,M.jsx)("p",{children:"Only share evidence you consent to publish. Gallery photos are public and stored on IPFS."}),(0,M.jsx)("p",{children:"Submitting evidence does not automatically approve membership or cast a vote."}),(0,M.jsx)(Aa,{to:"/explore/poi/gallery",children:"View the Proof-of-Ink gallery"})]})})}),zr=({to:e,...t})=>{const{search:n}=(0,o.zy)();return(0,M.jsx)(r.C5,{to:e+n,...t})},Ir=()=>(0,M.jsxs)(r.BV,{children:[(0,M.jsx)(r.qh,{path:"/",element:(0,M.jsx)(zr,{to:"/explore/poi/examples",replace:!0})}),(0,M.jsx)(r.qh,{path:"/examples",element:(0,M.jsx)(dr,{})}),(0,M.jsx)(r.qh,{path:"/rules",element:(0,M.jsx)(Pr,{})}),(0,M.jsx)(r.qh,{path:"/gallery",element:(0,M.jsx)(wr,{})}),(0,M.jsx)(r.qh,{path:"/next-head",element:(0,M.jsx)(jr,{})}),(0,M.jsx)(r.qh,{path:"/submit",element:(0,M.jsx)($r,{})})]}),Fr=({members:e})=>0===e.length?(0,M.jsx)(M.Fragment,{children:"No suspended members"}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(ca,{className:"d-none d-lg-flex text-center",children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:"#"}),(0,M.jsx)(Nt.A,{lg:7,className:"text-center text-lg-start",children:"Wallet Hash"}),(0,M.jsx)(Nt.A,{lg:4,className:"text-center text-lg-start"})]}),e.map(e=>(0,M.jsxs)(Nr,{children:[(0,M.jsx)(Nt.A,{lg:1,className:"text-center",children:(0,M.jsx)(St,{value:e,size:32,theme:"polkadot"})}),(0,M.jsx)(Nt.A,{lg:7,className:"text-center text-lg-start text-truncate",children:e}),(0,M.jsx)(Nt.A,{lg:4,className:"text-center text-lg-end",children:(0,M.jsx)(he.A,{pill:!0,bg:"danger",className:"me-2 p-2",children:"Suspended Member"})})]},e))]}),Nr=(0,l.I4)(da)`
  @media (max-width: 992px) {
    padding-block: 12px;
    margin-inline: 2px;
  }
`,Tr=()=>{const e=ut().suspendedMembers;return e.error?(0,M.jsx)(Et,{error:e.error,onRetry:e.refetch}):e.data?(0,M.jsx)(Fr,{members:e.data}):(0,M.jsx)(Rt,{})},Lr={bidders:0,candidates:0,members:0,maxMembers:0,suspendedMembers:0},Dr=()=>{const{state:e}=Te(),{totals:t}=ut(),{pathname:n}=(0,o.zy)(),a=t.data??Lr,i="/explore"===n||"/explore/"===n;return(0,M.jsxs)(h.A,{children:[!i&&(0,M.jsx)(Wi,{}),!i&&(0,M.jsx)(Ft.A,{children:(0,M.jsx)(Nt.A,{children:(0,M.jsx)(Ri,{totals:a,loading:t.isLoading})})}),t.error&&(0,M.jsx)(Et,{error:t.error,onRetry:t.refetch}),(0,M.jsx)(Ft.A,{children:(0,M.jsx)(Nt.A,{children:e!==$e.ready?(0,M.jsx)("div",{className:"d-flex align-items-center justify-content-center",style:{minHeight:"calc(100vh - 160px)"},children:(0,M.jsx)(Rt,{center:!1})}):(0,M.jsx)("div",{"data-test":"blockchain-data",children:(0,M.jsxs)(r.BV,{children:[(0,M.jsx)(r.qh,{path:"/",element:(0,M.jsx)(Xi,{})}),(0,M.jsx)(r.qh,{path:"/bidders",element:(0,M.jsx)(vi,{})}),(0,M.jsx)(r.qh,{path:"/candidates",element:(0,M.jsx)(Ei,{})}),(0,M.jsx)(r.qh,{path:"/members",element:(0,M.jsx)(Zo,{})}),(0,M.jsx)(r.qh,{path:"/payouts",element:(0,M.jsx)(ar,{})}),(0,M.jsx)(r.qh,{path:"/suspended",element:(0,M.jsx)(Tr,{})}),(0,M.jsx)(r.qh,{path:"/poi/*",element:(0,M.jsx)(Ir,{})})]})})})})]})},_r=n.p+"static/media/gil-wireframe.ee982c58.png",Er=n.p+"static/media/kappa-sigma-mu-title.0283b668.svg",Rr=(0,l.Ay)(ua).attrs(()=>({href:"https://docs.google.com/document/d/1trsjncEMSRT2u2eSh1IsQfB9o7tfh9s4moMbA2op6RA/edit"}))`
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
`,Br=(0,l.Ay)(ua).attrs(()=>({href:"https://www.youtube.com/watch?v=n6wnhLqJqVE"}))`
  text-decoration: none;
`,Hr=(0,l.Ay)(ua).attrs(()=>({href:"https://en.wikipedia.org/wiki/Caetano_Veloso"}))`
  text-decoration: none;
`,Wr=(0,l.Ay)(ua).attrs(()=>({href:"https://en.wikipedia.org/wiki/Tropic%C3%A1lia:_ou_Panis_et_Circencis"}))`
  text-decoration: none;
`,qr=(0,l.Ay)(ua).attrs(()=>({href:"https://en.wikipedia.org/wiki/Gilberto_Gil_(1969_album)"}))`
  text-decoration: none;
`,Or=(0,l.Ay)(ua).attrs(()=>({href:"https://www.youtube.com/watch?v=sAyGHbFx0V0"}))`
  text-decoration: none;
`,Vr=(0,l.Ay)(ua).attrs(()=>({href:"https://www.americasquarterly.org/article/50-years-ago-brazil-virtually-legalized-torture-and-censorship"}))`
  text-decoration: none;
`,Gr=(0,l.Ay)(ua).attrs(()=>({href:"https://en.wikipedia.org/wiki/Institutional_Act_Number_Five"}))`
  text-decoration: none;
`,Ur=(0,l.Ay)(ua).attrs(()=>({href:"https://en.wikipedia.org/wiki/A_Cyborg_Manifesto"}))`
  text-decoration: none;
`,Yr=(0,l.Ay)(ua).attrs(()=>({href:"https://web.archive.org/web/20120214194015/http://www.stanford.edu/dept/HPS/Haraway/CyborgManifesto.html"}))`
  text-decoration: none;
`,Kr=()=>{const e=(0,o.Zp)(),{search:t}=(0,o.zy)(),n=n=>e(n+t);return(0,M.jsxs)(as,{children:[(0,M.jsxs)(is,{children:[(0,M.jsx)(Jr,{className:"d-flex align-items-center",children:(0,M.jsx)(es,{xs:!0,className:"display-1 text-uppercase d-flex align-items-center",children:"Gil Futur\xedvel"})}),(0,M.jsxs)(Qr,{children:[(0,M.jsx)(Nt.A,{xs:!0,lg:"12",children:(0,M.jsx)(ts,{className:"h1 text-uppercase font-weight-bold",children:"HAPPINESS IS MADE OF METAL"})}),(0,M.jsxs)(Nt.A,{xs:!0,lg:"6",children:[(0,M.jsx)(ns,{className:"mb-1",children:"A partnership between Gilberto Gil and Kappa Sigma Mu: using bleeding-edge technologies to immortalize the memory of one of the greatest singer-songwriters of all time and an avid activist for open source technologies and free digital societies."}),(0,M.jsx)("div",{children:(0,M.jsx)(Rr,{children:"You can learn more about how everything started in this proposal."})}),(0,M.jsx)(rs,{className:"float-end"})]})]})]}),(0,M.jsxs)(os,{className:"born",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1942"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Born"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["Gilberto Passos Gil Moreira, known professionally as Gilberto Gil, was born in 26 June 1942 in Salvador, Bahia, Brazil.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"Gilberto Gil is widely known for both his musical innovation and political activism."]})})})]}),(0,M.jsxs)(os,{className:"early-career",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1963-1968"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Early Career"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["Gil started playing bossa nova and traditional Brazilian songs and he met guitarist and singer"," ",(0,M.jsx)(Hr,{children:"Caetano Veloso"})," at the Federal University of Bahia in 1963. The two began collaborating and performing together, releasing a single and EP.",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"Along with Gal Costa, and Tom Z\xe9, Gil and Veloso formed a collective on the landmark 1968 album",(0,M.jsx)(Wr,{children:" Tropic\xe1lia: ou Panis et Circenses"}),", whose style was influenced by The Beatles' Sgt. Pepper's Lonely Hearts Club Band, an album Gil listened to constantly.",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"Gil describes Tropic\xe1lia: ou Panis et Circenses as the birth of the tropic\xe1lia movement. To him tropic\xe1lia, or tropicalismo, was a conflation of musical and cultural developments that had occurred in Brazil during the 1950s and 1960s\u2014primarily bossa nova and the Jovem Guarda (Young Wave) collective\u2014with rock and roll music from the United States and Europe,",(0,M.jsx)("span",{color:"white",children:" a movement deemed threatening by the Brazilian government of the time"}),".",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"This apparent threat put Veloso and Gil in trouble."]})})})]}),(0,M.jsxs)(os,{className:"dictatorship",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1964-1985"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Brazilian dictatorship"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["The military dictatorship in Brazil was established on 1 April 1964, after a coup d'\xe9tat by the Brazilian Armed Forces, with support from the United States government.",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"In 1968 things became dangerous for free thinkers, when the Brazilian military dictatorship",(0,M.jsx)(Vr,{children:" virtually legalized torture and censorship"}),".",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"Among other things, the ",(0,M.jsx)(Gr,{children:"Institutional Act Number Five "}),"allowed the government to censor every medium of mass communication and art, criminalize political meetings that didn't have police authorization, limit anyone's right to gather and protest for up to ten years and even restore the death penalty",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"On November 22, 1968, the Superior Council of Censorship was created, based on the American model of 1939. After this, Gil and Veloso became targets."]})})})]}),(0,M.jsxs)(os,{className:"censorship",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1969"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Censored, imprisoned and exiled, but not stopped"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["In February 1969 Gil and Veloso were arrested by the Brazilian military government, brought from S\xe3o Paulo to Rio de Janeiro.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"They were given no reason or charge for their arrest.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"Their heads were shaved and they were jailed in a solitary confinement wing, where they could hear the screams of other prisoners being tortured. They spent three months in prison and another four under house arrest, before being freed on the condition that they leave the country.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"Gil believes that the government felt his actions"," ",(0,M.jsx)("span",{color:"white",children:"\"represented a threat to them, something new, something that can't quite be understood, something that doesn't fit into any of the clear compartments of existing cultural practices, and that won't do. That is dangerous.\""}),(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"But, that didn't stop him..."]})})})]}),(0,M.jsxs)(os,{className:"censored",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1969"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"The Electronic Brain"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["In August 1969, Gil released a new album called",(0,M.jsx)(qr,{children:" C\xe9rebro Eletr\xf4nico (Electronic Brain) "}),"He composed four songs during his imprisonment that ended up featuring in the album, among them"," ",(0,M.jsx)(Or,{children:"Futur\xedvel (Futurable)"}),".",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"Gilberto Gil wrote ",(0,M.jsx)(Or,{children:"Futur\xedvel"})," anticipating the cultural and technological movements that would bring human beings and machines together. Futur\xedvel brings its lyrical content a concrete vision of the cyborg, with inorganic material body members, a superior intelligence, an ability to move beyond physical limits, being transmuted into energy, and a future where"," ",(0,M.jsx)("span",{color:"white",children:'"happiness is made of metal"'}),".",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"We understand this song as a small poetic predecessor to the"," ",(0,M.jsx)(Yr,{children:"Cyborg Manifesto"}),"."]})})})]}),(0,M.jsxs)(os,{className:"self-obliteration",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1967-1972"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Kusama's Self-Obliteration"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["On a seemengly unrelated note but around the same time, Yayoi Kusama releases her highly experimental short film:",(0,M.jsx)(Br,{children:" Kusama's Self-Obliteration"}),".",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"The artist used polka dots to cover and conceal people, animals, the environment, and everything around. It can be understood as a metaphor of giving up identity, abolishing uniqueness, and becoming one with the universe-or ",(0,M.jsx)("i",{children:"self-obliteration"}),".",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"It is not clear if both artists know about each others work, but they were facing similar issues and fighting for similar things around the same time.",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"Several years later their work met in a very unusual way..."]})})})]}),(0,M.jsxs)(os,{className:"cyborg-manifesto",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"1985"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"A Cyborg Manifesto"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:[(0,M.jsx)(Yr,{children:"A Cyborg Manifesto"})," was written by Donna Haraway in 1985.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"The essay explores the concept of the cyborg and it's ramifications for the future, and effectively inaugurating the academic study of cyborgs.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"The cyborg for Haraway can be understood as a metaphor for merging biology and technology. But more than that, it blurs the borders between the real and the imagined, also eliminating the division between the human body and other living beings; or between culture and nature itself.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),(0,M.jsx)("i",{children:'"The cyborg is a dualism, as opposed to a dichotomy; there is value perceived in the confusion of the borders of bounded categories. The need for the divide between culture and nature is no longer relevant, and the cyborg emerges from the blending of that boundary."'}),"- from ",(0,M.jsx)(Ur,{children:"Wikipedia article"})," about the manifesto",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"Again is unclear if Donna Haraway knew about Yayoi's Kusama and Gilberto Gil's early works, but they all shared the same subject."]})})})]}),(0,M.jsxs)(os,{className:"minister",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2003-2008"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"The Minister of Counterculture"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["Three decades after being exiled, he is invited to become Minister of Culture of Brazil, where he became a strong advocate of open-source solutions and advocated for what he called ",(0,M.jsx)("i",{children:"free digital societies"}),".",(0,M.jsx)("br",{}),(0,M.jsx)("br",{}),"This uncommon characteristics alongside his dreadlocks at the time gave him the nickname of"," ",(0,M.jsx)("b",{children:"Minister of Counterculture"}),"."]})})})]}),(0,M.jsxs)(os,{className:"kusama-launch",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2019"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Kusama Network Launch"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsx)("p",{className:"mb-1",children:"The Kusama Network, the canary network, the wild sister of Polkadot, is launched."})})})]}),(0,M.jsxs)(os,{className:"kusama-launch",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2020"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Kusama Society Begins"})})}),(0,M.jsx)(Qr,{className:"pb-5",children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["Some months later, the capalities of the Kusama Network were put to test with the launch of the Kusama Society, also known as Kappa Sigma Mu, which was founded by an anonymous member.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"In technical terms, Kappa Sigma Mu is a collective created using the society pallet on Substrate, which in principle, is defined as an economic game incentivizing users to participate and maintain membership through rewards paid by the collective treasury. But in actuality, the Society is more than just that: It aims to make the Kusama network and its functionalities known to non-technical users, raise awareness of new forms of organization and identify the link between the onchain and offchain worlds.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"THIS IS AN ALLIANCE BETWEEN HUMANS AND MACHINES.",(0,M.jsx)("br",{}),"We are a product of science and technology, we cannot distance ourselves from it. We can forge an alliance to embrace what technology can do for us and what we can do for others.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"WE ARE PART HUMAN AND MACHINE.",(0,M.jsx)("br",{}),"We are part of hybrid networks living and reproducing in our bodies. The dichotomy of natural/artificial is no longer relevant in our times. We are here to understand how hybrid networks can help human development. We are cyborgs.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"The Kusama Human Blockchain Project aims to forge an eternal alliance between human and machine, and to make this alliance tangible through the Kusama network. By joining the collective, we live in the machine and the machine lives in us. This is a social movement triggered by the immutable hash-chain as a concept, with the goal of erasing the division between human and machine. By erasing the division between both worlds, self-obliteration is achieved."]})})})]}),(0,M.jsxs)(os,{className:"happiness mb-5",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",children:(0,M.jsx)("span",{className:"badge rounded-pill bg-primary text-uppercase",children:"2022"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:"6",className:"mb-2",children:(0,M.jsx)("div",{className:"h1",children:"Happiness is made of metal"})})}),(0,M.jsx)(Qr,{children:(0,M.jsx)(Nt.A,{xs:!0,lg:6,children:(0,M.jsxs)("p",{className:"mb-1",children:["Finally, our history converges to this unexpected partnership between Gilberto Gil and a digital society inspired by the Cyborg Manifesto and Yayoi's Kusama early work.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"This project uses volumetric image capture techniques to generate a 3D model of Gilberto Gil, one of the greatest singer-songwriters of all time and an avid activist for open source technologies and free digital societies.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"Through this project we celebrate Gilberto Gil's work on his 80th birthday creating an immortal and uncensorable symbolic memory on the Kusama blockchain.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),'His song Futur\xedvel comes full circle and becomes a self-fulfilling prophecy, Gilberto Gil is "transmuted into energy", achieving self-obliteration.',(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),"We are Kappa Sigma Mu. We are cyborgs, a cyborg community. We are an alliance between humans and machine because happiness is made of metal.",(0,M.jsx)("br",{})," ",(0,M.jsx)("br",{}),(0,M.jsx)("strong",{children:"Watch this conceptual video to have a better visual understanding of the project:"})]})})}),(0,M.jsx)(Qr,{className:"pb-0",children:(0,M.jsx)(Nt.A,{xs:!0,sm:"12",lg:"6",children:(0,M.jsx)(ss,{src:"https://drive.google.com/file/d/12UKovpx6gH7WN2q7wpeRrh4YRAqezBHG/preview",loading:"lazy",allow:"accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})})})]}),(0,M.jsx)(h.A,{className:"pt-2",children:(0,M.jsxs)(Nt.A,{xs:!0,lg:"6",children:[(0,M.jsx)(Qr,{children:(0,M.jsx)("div",{className:"h1 text-center",children:"Want to know more?"})}),(0,M.jsxs)(Xr,{children:[(0,M.jsxs)("div",{className:"",children:[(0,M.jsx)("span",{children:"Join the"}),(0,M.jsx)(Zr,{className:"d-none d-lg-block",src:Er,alt:"Kappa Sigma Mu Title",width:800,style:{margin:"-140px -180px"}})]}),(0,M.jsxs)(pa,{onClick:()=>n("/guide"),children:["Cyborg",(0,M.jsx)("br",{}),"Guide"]}),(0,M.jsxs)(ma,{onClick:()=>n("/"),children:["Return",(0,M.jsx)("br",{}),"Home"]})]})]})})]})},Xr=l.Ay.div`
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
`,Zr=l.Ay.img`
  display: block;
  width: 6vw;
  @media (max-width: 1024px) {
    width: 80px;
    height: 80px;
  }
`,Qr=(0,l.Ay)(h.A)`
  padding-left: 12px;
  padding-bottom: 20px;
  * {
    position: relative;
    z-index: 2;
  }
`,Jr=(0,l.Ay)(h.A)`
  display: flex;
`,es=(0,l.Ay)(Nt.A)`
  font-size: 10vmin;
  color: white;
  font-weight: bolder;
  display: inline-block;
  @media (max-width: 1024px) {
    font-size: 11vmin;
  }
`,ts=l.Ay.div`
  font-size: 4.5vmin;
  color: white;
  font-weight: bold;
  display: inline-block;
  @media (max-width: 1024px) {
    margin-top: 5px;
    font-size: 5vmin;
  }
`,ns=l.Ay.p`
  @media (max-width: 1024px) {
    font-size: 3vmin;
  }
`,as=l.Ay.div`
  position: relative;
`,is=(0,l.Ay)(h.A)`
  padding-top: 5vh;
  padding-bottom: 5vh;
`,os=(0,l.Ay)(h.A)`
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
`,rs=l.Ay.div`
  background: url(${_r});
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
`,ss=l.Ay.iframe`
  width: 100%;
  min-height: 36vh;
`;var ls=n(3030),cs=n(2996),ds=n(5229),us=n(1203),hs=n(2248),ps=n(9845),ms=n(1805);const fs=(e,t)=>Math.floor(Math.random()*(t-e))+e,gs={ciano:"#01ffff",magenta:"#e6007a",white:"#ffffff",black:"#000000"},xs={canary:{objectUrl:"/static/canary.glb",nodeCoords:"canary.geometry.attributes.position",nodeSigns:[1,1,-1],nodeScale:.12,nodeGroupScale:.4,meshColorIndex:"ciano",meshScale:4,debug:!1,model:{material:"Default OBJ",scale:.1,metalness:.45,roughness:.4,opacity:1,color:"white"},gridPosition:[0,-.12,.28],cameraPosition:[1.4,2,1],pointColorIndex:{primary:"ciano",hovered:"magenta",active:"magenta"},pointLight:{position:[0,0,0],intensity:[2,2,2],distance:15,color:["ciano","magenta","magenta"]},bloom:{kernelSize:1,luminanceThreshold:.68,luminanceSmoothing:.12,intensity:.035},glitch:{delay:[20,30],duration:[.3,.5],strength:[.1,.3]},lights:{front:{color:"ciano"},left:{color:"white"},right:{color:"magenta"}}},gil:{objectUrl:"/static/gil.glb",nodeCoords:"Baked_GIL_BUSTO003_1.geometry.attributes.position",nodeSigns:[-1,1,-1],nodeScale:1.8,nodeGroupScale:.1,meshColorIndex:"black",meshScale:null,debug:!1,model:{material:"MatWireframe",scale:.2,metalness:.1,roughness:.1,opacity:.1,color:"black"},gridPosition:[0,-.35,0,0],cameraPosition:[-1,1.5,3.75],targetPosition:[2,.25,-.15],pointColorIndex:{primary:"ciano",hovered:"white",active:"white"},pointLight:{position:[0,5,0],intensity:[20,55,55],distance:15,color:["ciano","magenta","white"]},bloom:{kernelSize:1,luminanceThreshold:.1,luminanceSmoothing:.05,intensity:.5},glitch:{delay:[20,30],duration:[.3,.5],strength:[.1,.3]}}},vs=new ps.Q1f,bs=({objectUrl:e,nodesData:t=[],selectedNodeId:n,onNodeSelect:i,onNodeHover:o,gesture:r,config:s})=>{const{nodes:l}=(0,ls.p)(e??s.objectUrl),{camera:c,gl:d}=(0,hs.D)(),u=(0,a.useMemo)(()=>new Map,[]),h=s.nodeCoords?((e,t,n=".")=>(Array.isArray(e)?e:e.split(n)).reduce((e,t)=>e&&e[t],t))(s.nodeCoords,l):null,p=h?.count??0,m=p?t.length:0,f=(0,a.useMemo)(()=>((e,t,n)=>{let a=[];for(;a.length<n;){let n=fs(e,t);a.includes(n)||a.push(n)}return a})(0,p,Math.min(p,m)),[p,m]),g=(0,a.useMemo)(()=>f.map(e=>[h.getX(e)*s.nodeSigns[0],h.getZ(e)*s.nodeSigns[2],h.getY(e)*s.nodeSigns[1]]),[h,f,s.nodeSigns]),x=(0,a.useMemo)(()=>new ps.Gu$(.3,8,8),[]),v=(0,a.useMemo)(()=>new ps.V9B({visible:!1}),[]);return(0,a.useEffect)(()=>()=>{x.dispose(),v.dispose()},[x,v]),(0,a.useEffect)(()=>{if(void 0===window.Cypress)return;const e=new ps.Pq0,t={nodes:()=>{const t=d.domElement.getBoundingClientRect(),n=[];return c.updateMatrixWorld(),u.forEach((a,i)=>{if(a.getWorldPosition(e),e.project(c),e.z<-1||e.z>1||Math.abs(e.x)>1||Math.abs(e.y)>1)return;const o=t.left+(e.x+1)*t.width/2,r=t.top+(1-e.y)*t.height/2;o>=0&&o<=window.innerWidth&&r>=0&&r<=window.innerHeight&&n.push({hash:i,x:o,y:r})}),n}};return window.__interactiveModel=t,()=>{window.__interactiveModel===t&&delete window.__interactiveModel}},[c,d,u]),(0,M.jsxs)(cs.X8,{limit:Math.max(1,m),range:m,scale:s.nodeGroupScale,children:[(0,M.jsx)("meshBasicMaterial",{toneMapped:!1}),(0,M.jsx)("sphereGeometry",{args:[.1]}),m>0&&t.map((e,t)=>(0,M.jsx)(ys,{nodeId:e.hash,position:g[t%g.length],active:n===e.hash,onNodeSelect:i,onNodeHover:o,gesture:r,nodeRefs:u,hitGeometry:x,hitMaterial:v,config:s,primaryColor:s.pointColorIndex.primary,hoveredColor:s.pointColorIndex.hovered,activeColor:s.pointColorIndex.active},e.hash))]},m)},ys=({nodeId:e,position:t,active:n,onNodeSelect:i,onNodeHover:o,gesture:r,nodeRefs:s,hitGeometry:l,hitMaterial:c,config:d,primaryColor:u,hoveredColor:h,activeColor:p})=>{const m=(0,a.useRef)(null),[f,g]=(0,a.useState)(!1),x=ps.cj9.lerp(ps.cj9.lerp(d.nodeScale,1,d.nodeScale),1,d.nodeScale);return(0,hs.F)(e=>{const t=n?1.6+Math.sin(e.clock.getElapsedTime())/4:1;m.current.scale.setScalar(x*(n?t:f?1.8:1)),m.current.color.lerp(vs.set(gs[n?p:f?h:u]),n||f?1:Math.min(d.nodeScale,1))}),(0,M.jsxs)("group",{position:t,ref:t=>{t?s.set(e,t):s.delete(e)},children:[(0,M.jsx)(cs.cw,{ref:m,scale:x}),(0,M.jsx)("mesh",{geometry:l,material:c,scale:x,onPointerOver:t=>{"mouse"!==t.pointerType||r.pointers.size||(t.stopPropagation(),g(!0),o?.(e))},onPointerOut:e=>{"mouse"===e.pointerType&&(g(!1),o?.(null))},onPointerUp:t=>{t.stopPropagation(),r.isTap(t)&&(r.hit=!0,i?.(e))}})]})},ws=e=>{const{scene:t,nodes:n,materials:i}=(0,ls.p)(e.objectUrl);return(0,a.useLayoutEffect)(()=>{e.meshScale&&n.canary&&n.canary.scale.set(4,4,4),t.traverse(e=>{"Mesh"===e.type&&(e.receiveShadow=e.castShadow=!0)});const a=i[e.model.material];Object.assign(a,{wireframe:!0,metalness:e.model.metalness,roughness:Math.min(e.model.roughness??e.model.moughness??.5,1),opacity:e.model.opacity,color:new ps.Q1f(gs[e.model.color])}),a.needsUpdate=!0},[t,n,i]),(0,M.jsx)("primitive",{object:t,...e})},js=({config:e})=>{const t=(n=e.pointLight.intensity,Math.max(...n)<10?100:10);var n;const i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useRef)(null);return(0,hs.F)(e=>{const t=e.clock.getElapsedTime();let n=15;parseInt(t)%4===1&&(n=15*Math.random()|0),i.current.position.x=Math.sin(t)/4*n,i.current.position.y=Math.cos(t)/4*n,i.current.position.z=Math.cos(t)/4*n,o.current.position.x=Math.cos(t)/4*10,o.current.position.y=Math.sin(t)/4*10,o.current.position.z=Math.sin(t)/4*10,r.current.position.x=Math.sin(t)/4*10,r.current.position.y=Math.cos(t)/4*10,r.current.position.z=Math.sin(t)/4*10}),!0===e.debug&&((0,ds._)(s,ps.F1l),(0,ds._)(l,ps.F1l),(0,ds._)(c,ps.F1l)),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("group",{ref:i,children:(0,M.jsx)("pointLight",{ref:s,color:gs[e.pointLight.color[0]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[0]*t})}),(0,M.jsx)("group",{ref:o,children:(0,M.jsx)("pointLight",{ref:l,color:gs[e.pointLight.color[1]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[1]*t})}),(0,M.jsx)("group",{ref:r,children:(0,M.jsx)("pointLight",{ref:c,color:gs[e.pointLight.color[2]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:e.pointLight.intensity[2]*t})})]})},ks=({count:e})=>{const t=(0,a.useRef)(null),n=(0,a.useMemo)(()=>new ps.B69,[]),i=(0,a.useMemo)(()=>{const t=[];for(let n=0;n<e;n++){const e=100*Math.random(),n=20+10*Math.random(),a=.01+Math.random()/200,i=10*Math.random()-5,o=10*Math.random()-5,r=10*Math.random()-5;t.push({t:e,factor:n,speed:a,xFactor:i,yFactor:o,zFactor:r,mx:0,my:0})}return t},[e]);return(0,hs.F)(()=>{i.forEach((e,a)=>{let{t:i,factor:o,speed:r,xFactor:s,yFactor:l,zFactor:c}=e;i=e.t+=r/4;const d=Math.cos(i)+Math.sin(1*i)/10,u=Math.sin(i)+Math.cos(2*i)/10,h=Math.cos(i)/6;n.position.set(e.mx/10*d+s+Math.cos(i/10*o)+Math.sin(1*i)*o/10,e.my/10*u+l+Math.sin(i/10*o)+Math.cos(2*i)*o/10,e.my/10*u+c+Math.cos(i/10*o)+Math.sin(3*i)*o/10),n.scale.set(h,h,h),n.rotation.set(5*h,5*h,5*h),n.updateMatrix(),t.current.setMatrixAt(a,n.matrix)}),t.current.instanceMatrix.needsUpdate=!0}),(0,M.jsx)(M.Fragment,{children:(0,M.jsxs)("instancedMesh",{ref:t,args:[null,null,e],children:[(0,M.jsx)("boxGeometry",{args:[1]}),(0,M.jsx)("pointsMaterial",{color:gs.magenta,size:.02,transparent:!0,sizeAttenuation:!1,opacity:.3})]})})};(0,hs.e)({OC:ms.N});const As=({config:e})=>{const t=(0,a.useRef)(null),{camera:n,gl:i}=(0,hs.D)();return(0,a.useEffect)(()=>{if(!e.debug)return;const a=new ms.N(n,i.domElement);return a.addEventListener("change",()=>{console.log(n.position),console.log(t.current.target)}),()=>a.dispose()},[t,n,i.domElement]),(0,a.useEffect)(()=>{t.current&&e.targetPosition&&(t.current.target.set(e.targetPosition[0],e.targetPosition[1],e.targetPosition[2]),t.current.update())},[t,n,i,e.targetPosition]),(0,M.jsx)(us.N,{ref:t,args:[n,i.domElement],minPolarAngle:Math.PI/2.8,maxPolarAngle:Math.PI/1.8})};var Ms=n(3768),Ss=n(9082),Cs=n(9137);const Ps="#e6007a";let $s;function zs(){return $s??=fetch("/poi-anatomy.json").then(e=>{if(!e.ok)throw new Error(`Anatomy data unavailable (${e.status})`);return e.json()}).catch(e=>{throw $s=void 0,e})}function Is(e,t){const{left:n,right:a,center:i}=t.patches;if(!n||!a)return{center:1};if("center"===e.side&&i)return{center:1};const o=e.sideKnown&&null!==e.pLeft?e.pLeft:.5;return{left:o,right:1-o}}function Fs({side:e,sideKnown:t,sideConfirmed:n}){return"center"===e?"centre":n?`${e}, confirmed`:t?e:"side unknown"}const Ns=e=>`${Math.round(100*e)}%`;const Ts=new WeakMap;function Ls(e,t,n){const a=t.version,i=n.version,o=()=>e.attributes.position===t&&t.version===a&&e.index===n&&n.version===i&&!e.attributes.normal,r=function*(e,t){const n=new Float32Array(e.length);for(let a=0;a<t.length;a+=3){const i=3*t[a],o=3*t[a+1],r=3*t[a+2],s=e[r]-e[o],l=e[r+1]-e[o+1],c=e[r+2]-e[o+2],d=e[i]-e[o],u=e[i+1]-e[o+1],h=e[i+2]-e[o+2],p=l*h-c*u,m=c*d-s*h,f=s*u-l*d;n[i]+=p,n[i+1]+=m,n[i+2]+=f,o!==i&&(n[o]+=p,n[o+1]+=m,n[o+2]+=f),r!==i&&r!==o&&(n[r]+=p,n[r+1]+=m,n[r+2]+=f),(a+3)%1536===0&&(yield)}for(let a=0;a<n.length;a+=3){const e=n[a],t=n[a+1],i=n[a+2],o=1/(Math.sqrt(e*e+t*t+i*i)||1);n[a]=e*o,n[a+1]=t*o,n[a+2]=i*o,(a+3)%1536===0&&(yield)}return new ps.THS(n,3)}(t.array,n.array);let s,l;const c=new Promise(e=>{l=e}),d={current:o,promise:c,owners:new Set,finish:u};function u(){if(Ts.get(e)===d){Ts.delete(e),s&&(s.port1.onmessage=null,s.port1.onmessageerror=null,s.port1.close(),s.port2.close());for(const e of d.owners)e.jobs.delete(d);r.return(),l()}}function h(){Ts.get(e)===d&&(u(),o()&&e.computeVertexNormals())}Ts.set(e,d);try{s=new MessageChannel,s.port1.onmessage=function(){if(Ts.get(e)===d){if(!o())return u();try{const t=performance.now()+1.25;do{const t=r.next();if(t.done)return e.setAttribute("normal",t.value),u()}while(performance.now()<t&&!navigator.scheduling?.isInputPending?.());s.port2.postMessage(0)}catch{h()}}},s.port1.onmessageerror=h,s.port2.postMessage(0)}catch{return h(),null}return d}const Ds=new ps.Pq0(-8,-.128,11);var _s=n(4860);const Es={gallery:[1,1,1,1,1],neon:[.3,.4,4.5,4.5,.35],noir:[.1,1.3,.15,.15,0]},Rs={rings:1,square:2,dots:3};function Bs(e,t){e.intensity=t,e.visible=t>0}const Hs={"shadow-camera-left":-1.8,"shadow-camera-right":1.8,"shadow-camera-top":1.8,"shadow-camera-bottom":-1.8,"shadow-camera-far":12,"shadow-intensity":.75};function Ws(){const e=128,t=new Uint8Array(65536),n=[[3,1],[-1,4],[5,-4],[-5,-7],[2,11],[-14,3],[16,13],[7,-21]];for(let i=0;i<16384;i++){let a=0,o=0,r=0;for(let t=0;t<n.length;t++){const[s,l]=n[t],c=(s*(i%e)+l*Math.floor(i/e))*(2*Math.PI/e)+t*t,d=Math.cos(c)/Math.sqrt(s*s+l*l);a+=s*d,o+=l*d,r+=Math.sin(c)}t[4*i]=128+20*a,t[4*i+1]=128+20*o,t[4*i+2]=128+15*r,t[4*i+3]=255}const a=new ps.GYF(t,e,e);return a.wrapS=a.wrapT=1e3,a.magFilter=1006,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,a}const qs={name:"CanaryWater",uniforms:{..._s.J.ReflectorShader.uniforms,uTime:{value:0},uOpacity:{value:0},uNormal:{value:null},uDepth:{value:null},uWorldFromClip:{value:new ps.kn4},uPedestal:{value:Ds},uRimColor:{value:new ps.Q1f},uDrops:{value:null}},vertexShader:"\n    uniform mat4 textureMatrix;\n    uniform vec3 uPedestal;\n    varying vec4 vReflection;\n    varying vec3 vWorld;\n    varying vec3 vXZ;\n    varying vec2 vMirrorScale;\n    void main() {\n      // The 14-degree paper camera pulls back as the viewport narrows. The\n      // 30/35-degree statue and orbit cameras keep the original footprint.\n      float paper = smoothstep(3.8, 8.0, projectionMatrix[1][1]);\n      float reach = max(1.0, length(cameraPosition.xz) / 7.2);\n      float extent = mix(1.0, reach, paper);\n      vMirrorScale = vec2(1.0 / extent, mix(1.0, 0.34 / reach, paper));\n      // One continuous patch follows the corridor between the two landings.\n      // Keep its projection in the reflector's local XY, even at the far end.\n      vec2 route = uPedestal.xz - modelMatrix[3].xz;\n      float halfLength = 0.5 * length(route);\n      vec2 axis = route / (2.0 * halfLength);\n      vec2 patchSize = vec2(halfLength, 0.0) + 8.0 * extent;\n      vXZ = vec3(position.xy * (patchSize / 40.0), halfLength);\n      vec2 offset = route * 0.5 + axis * vXZ.x + vec2(axis.y, -axis.x) * vXZ.y;\n      vec4 plane = vec4(offset.x, -offset.y, 0.0, 1.0);\n      vWorld = (modelMatrix * plane).xyz;\n      vReflection = textureMatrix * plane;\n      gl_Position = projectionMatrix * modelViewMatrix * plane;\n    }\n  ",fragmentShader:"\n    uniform sampler2D tDiffuse;\n    uniform sampler2D uNormal;\n    uniform float uTime;\n    uniform float uOpacity;\n    uniform vec3 uRimColor;\n    uniform mat4 textureMatrix;\n    #ifndef LOW_WATER\n      uniform sampler2D uDepth;\n      uniform mat4 uWorldFromClip;\n    #endif\n    uniform vec4 uDrops[4];\n    uniform vec3 uFeet[2];\n    varying vec4 vReflection;\n    varying vec3 vWorld;\n    varying vec3 vXZ;\n    varying vec2 vMirrorScale;\n\n    // A dispersing packet: the short waves trail the leading edge, then die away.\n    vec2 ring(vec4 drop) {\n      float age = uTime - drop.z;\n      if (drop.w == 0.0 || age <= 0.0 || age >= 3.8) return vec2(0.0);\n      vec2 delta = vWorld.xz - drop.xy;\n      float dist = length(delta);\n      float offset = dist - 0.39 * age;\n      float width = 0.095 + 0.045 * age;\n      float band = offset / width;\n      float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);\n      float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, 3.8, age));\n      float phase = offset * (50.0 - 18.0 * offset);\n      // Fade subpixel crests before their reflected highlights start to flicker.\n      float resolved = 1.0 - smoothstep(1.0, 3.1, fwidth(phase));\n      return delta / max(dist, 0.045) * cos(phase) * envelope * amplitude * resolved * drop.w;\n    }\n\n    // Filter radiance and coverage together. The transparent target already\n    // contains coverage-weighted RGB, including along the feather tips.\n    vec4 reflection(vec2 uv, float roughness) {\n      #ifdef LOW_WATER\n        return textureLod(tDiffuse, uv, 0.85 * roughness);\n      #elif defined(MAX_WATER)\n        // Resolve the projected pixel even at a sharp contact. Ripple compression\n        // can span several mirror texels, independent of the capture scale.\n        vec2 size = vec2(textureSize(tDiffuse, 0));\n        vec2 dx = dFdx(uv) * size;\n        vec2 dy = dFdy(uv) * size;\n        float footprint = max(dot(dx, dx), dot(dy, dy));\n        float lod = max(0.0, 0.5 * log2(max(1.0, footprint)) - 0.35);\n        // Keep a narrow core across feather barbs. Only the long axis of the\n        // reflection spreads appreciably with the depth-derived optical path.\n        vec2 radius = vec2(0.38, 0.38) + vec2(0.18, 0.72) * roughness;\n        vec2 tap = min(radius, (size - 1.0) * vec2(0.5, 0.25)) / size;\n        vec2 bounds = min(vec2(0.5), vec2(0.5) / size + tap * vec2(1.0, 2.0));\n        uv = clamp(uv, bounds, 1.0 - bounds);\n        vec4 core = textureLod(tDiffuse, uv, lod);\n        vec4 inner = textureLod(tDiffuse, uv + tap, lod)\n                   + textureLod(tDiffuse, uv - tap, lod);\n        tap.x = -tap.x;\n        inner += textureLod(tDiffuse, uv + tap, lod)\n               + textureLod(tDiffuse, uv - tap, lod);\n        vec2 tail = vec2(0.0, 2.0 * tap.y);\n        vec4 outer = textureLod(tDiffuse, uv + tail, lod)\n                   + textureLod(tDiffuse, uv - tail, lod);\n        return mix(mix(core, 0.25 * inner, 0.44 + 0.14 * roughness),\n                   0.5 * outer, 0.14 * roughness);\n      #else\n        vec4 center = textureLod(tDiffuse, uv, 0.65 * roughness);\n        if (roughness < 0.02) return center;\n        vec2 stepUV = vec2(0.8, 1.35) * roughness / vec2(textureSize(tDiffuse, 0));\n        float lod = 1.4 * roughness;\n        vec4 sides = textureLod(tDiffuse, uv + stepUV, lod)\n                   + textureLod(tDiffuse, uv - stepUV, lod);\n        stepUV.x = -stepUV.x;\n        sides += textureLod(tDiffuse, uv + stepUV, lod)\n               + textureLod(tDiffuse, uv - stepUV, lod);\n        return mix(center, 0.25 * sides, 0.56 * roughness);\n      #endif\n    }\n\n    void main() {\n      float radius = length(vec2(max(0.0, abs(vXZ.x) - vXZ.z), vXZ.y));\n      float fade = 1.0 - smoothstep(1.4, 7.5, radius);\n      float mirrorFade = 1.0 - smoothstep(1.4, 7.5, radius * vMirrorScale.x);\n      if (mirrorFade <= 0.0) discard;\n      vec3 view = normalize(cameraPosition - vWorld);\n      vec2 p = vWorld.xz * 0.56;\n      vec2 rings = ring(uDrops[0]) + ring(uDrops[1]) + ring(uDrops[2]) + ring(uDrops[3]);\n      // Limit constructive interference between overlapping footfalls smoothly.\n      rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));\n      vec2 slope = (texture2D(uNormal, p).rg - 0.5) * 0.018 + rings;\n      vec3 normal = normalize(vec3(slope.x, 1.0, slope.y));\n      float cosine = clamp(dot(normal, view), 0.0, 1.0);\n      float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);\n\n      // Only contact waves deflect rays. Project the displacement in the plane's\n      // own basis, so orbit, camera roll and asymmetric frusta stay registered.\n      float foot = min(distance(vWorld, uFeet[0]), distance(vWorld, uFeet[1]));\n      float freeWater = smoothstep(0.13, 0.38, foot);\n      vec2 offset = rings * freeWater * 0.32;\n      vec4 projected = vReflection + textureMatrix * vec4(offset.x, -offset.y, 0.0, 0.0);\n      vec2 uv = projected.xy / max(projected.w, 0.0001);\n      vec2 edge = min(uv, 1.0 - uv);\n      float inFrame = smoothstep(0.0, 0.005, min(edge.x, edge.y));\n      float path = max(0.0, foot * vMirrorScale.y - 0.12);\n      #ifndef LOW_WATER\n        // Oblique clipping changes the depth row. Unproject the actual skinned\n        // surface rather than estimating its height from conventional near/far.\n        float depth = texture2D(uDepth, uv).r;\n        if (depth < 1.0) {\n          vec4 hit = uWorldFromClip * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);\n          float height = max(0.0, hit.y / max(hit.w, 0.00001) - vWorld.y);\n          path = height * vMirrorScale.y / max(view.y, 0.18 * vMirrorScale.y);\n        }\n      #endif\n      float roughness = smoothstep(0.075, 1.85, path);\n      float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);\n      vec4 mirror = reflection(uv, roughness) * (inFrame * strength * exp(-0.27 * path));\n      vec4 water = mirror * mirrorFade;\n      vec2 ray = view.xz / max(0.1, view.y);\n      float mist = texture2D(uNormal, p * 0.095 + ray * 0.004).b;\n      if (fade > 0.0) {\n        vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uRimColor) * length(rings) * (0.42 + fresnel);\n\n        // Keep highlights additive: bright rims must not turn clear water opaque.\n        float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);\n        vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uRimColor;\n        water += vec4(sheen + sky * film * (0.72 + mist * mist), film) * fade;\n      }\n      if (water.a <= 0.0) discard;\n      gl_FragColor = vec4(water.rgb / water.a, water.a * uOpacity);\n      #include <colorspace_fragment>\n    }\n  "},Os={low:{pixels:196608,scale:1,shadowSize:128,blur:1.2,active:.032,idle:.08,david:.16,orbit:.05},medium:{pixels:786432,scale:1,shadowSize:384,blur:3,active:0,idle:.04,david:.1,orbit:.032},max:{pixels:3686400,scale:1.5,shadowSize:768,blur:4,active:0,idle:0,david:.032,orbit:0}};function Vs(e){e.uniforms.uFeet=this.userData.contacts,e.vertexShader=`varying vec2 vFloor; varying vec3 vWorld;\n${e.vertexShader}`.replace("#include <begin_vertex>","#include <begin_vertex>\n      vFloor = position.xy;\n      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;"),e.fragmentShader=`\n    uniform vec3 uFeet[2];\n    varying vec2 vFloor;\n    varying vec3 vWorld;\n    float footprint(vec3 foot) {\n      vec3 d = vWorld - foot;\n      // Height of the toe above this floor point: the patch widens and fades as it lifts.\n      float h = max(0.0, -d.y - 0.026);\n      float spread = 1.0 + h * 9.0;\n      d.y = 0.0;\n      d.xz *= vec2(16.0, 9.0) / spread;\n      float r2 = dot(d, d);\n      float lift = 1.0 - smoothstep(0.06, 0.34, h);\n      float fall = lift / (spread * spread);\n      return fall * (0.76 * exp(-r2) + 0.24 * exp(-0.25 * r2));\n    }\n    ${e.fragmentShader}\n  `.replace("#include <tonemapping_fragment>","\n    float contact = max(footprint(uFeet[0]), footprint(uFeet[1]));\n    gl_FragColor.a += (opacity - gl_FragColor.a) * contact * 0.86;\n    gl_FragColor.a *= 1.0 - smoothstep(1.1, 4.0, length(vFloor));\n  ")}function Gs(e,t){const{shadow:n}=e,a=t.shadowSize,{map:i,mapPass:o}=n;(i&&(i.width!==a||i.height!==a)||o&&(o.width!==a||o.height!==a))&&(n.dispose(),n.map=null,n.mapPass=null),n.mapSize.set(a,a),n.radius=t.blur}function Us(e,t,n){if(n&&(e.touchdown=n.touchdown),e.pendingUntil=0,e.rippleUntil=0,e.pending[0]=e.pending[1]=!1,e.lifted[0]=e.lifted[1]=!1,e.stepAt[0]=e.stepAt[1]=-1,t)for(let a=0;a<t.uDrops.value.length;a++)t.uDrops.value[a].w=0}function Ys({stageRef:e,y:t,reducedMotion:n,isMobile:i,degraded:o}){const r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useMemo)(()=>({contacts:{value:[new ps.Pq0(0,10,0),new ps.Pq0(0,10,0)]}}),[]),d=(0,a.useMemo)(()=>({uOpacity:{value:0},uTime:{value:0},uStyle:{value:0}}),[]),u=e.current.look.quality??"medium",h="low"===u||"medium"===u&&(i||o||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4),p=h?Os.low:Os[u],m=(0,a.useMemo)(Ws,[]),f=(0,a.useMemo)(()=>({drops:Array.from({length:4},()=>new ps.IUQ(0,0,-10,0)),rippleUntil:0,waterVisible:!1,waterStart:0,lastShadow:-1,key:null,shadowKeys:[],tier:null,pose:null,moving:!1,revealing:!1,blinking:!1,animation:null,showcase:!1,degraded:null,phase:null,davidNodes:null,paperNodes:null,davidLighting:null,davidHeat:null,heatStep:0,palette:null,lines:null,lights3d:0,lightsDavid:0,lighting:null,intensity:0,surface:null,wireStyle:null,reducedMotion:null,lifted:[!1,!1],pending:[!1,!1],pendingUntil:0,stepAt:[-1,-1],drop:0,touchdown:0}),[]),g=p===Os.max&&i,x=(0,a.useMemo)(()=>{const t=function(e,t,n,a){const i=e===Os.low,o=e===Os.max,r=a?1769472:e.pixels,s=o&&!a?3072:2048,l=new _s.J(new ps.bdM(80,80),{textureWidth:1,textureHeight:1,multisample:0,shader:qs}),{material:c}=l;c.uniforms.uNormal.value=n,c.uniforms.uFeet=t,c.transparent=!0,c.depthWrite=!1,l.visible=!1,i&&(c.defines.LOW_WATER=1),o&&(c.defines.MAX_WATER=1);const d=l.getRenderTarget();if(!i){const e=o?1015:1014;d.depthTexture=new ps.VCu(d.width,d.height,e),c.uniforms.uDepth.value=d.depthTexture}const{texture:u}=d;u.magFilter=1006,u.generateMipmaps=!0,u.minFilter=1008;const h=new ps.kn4,p=new ps.kn4,m=new ps.kn4;let f=0,g=0;l.lastCapture=-1;const x=[],v=[],b=[],y=e=>{if(e.isLight)e.layers.enable(1);else if(e.isMesh&&e.layers.isEnabled(1)){if(l.facetUniforms??=e.material.userData?.facetUniforms,!i)return;e.name.startsWith("contour-plumage-")?b.push(e):x.push(e)}};l.bindRig=e=>{l.facetUniforms=null,x.length=b.length=0,e.traverse(y),v.length=x.length};const w=l.onBeforeRender;return l.onBeforeRender=(t,n,a)=>{if(a.matrixWorld.elements[13]<=l.matrixWorld.elements[13]+1e-4)return;const{width:o,height:u}=t.domElement;if(o!==f||u!==g){f=o,g=u;const n=Math.min(s,t.capabilities.maxTextureSize),a=Math.min(e.scale,Math.sqrt(r/(o*u)),n/Math.max(o,u));d.setSize(Math.max(1,Math.round(o*a)),Math.max(1,Math.round(u*a))),l.forceUpdate=!0}if(!l.forceUpdate&&p.equals(a.projectionMatrix)&&m.equals(l.matrixWorld)&&(h.equals(a.matrixWorld)||l.frameTime-l.lastCapture<l.orbitInterval))return;const y=l.getReflectionCamera(a);y.layers.set(1);for(let e=0;e<b.length;e++)b[e].layers.disable(1);for(let e=0;e<x.length;e++){const t=x[e];v[e]=t.material;const n=t.material.userData?.reflectionMaterial;n&&(t.material=n)}const j=l.facetUniforms,k=j?.uFacetWaterMap.value,A=j?.uFacetWaterOn.value;j&&(j.uFacetWaterMap.value=null,j.uFacetWaterOn.value=0);try{w.call(l,t,n,a),l.lastCapture=l.frameTime,h.copy(a.matrixWorld),p.copy(a.projectionMatrix),m.copy(l.matrixWorld),i||c.uniforms.uWorldFromClip.value.copy(y.projectionMatrix).invert().premultiply(y.matrixWorld)}finally{j&&(j.uFacetWaterMap.value=k,j.uFacetWaterOn.value=A);for(let e=0;e<x.length;e++)x[e].material=v[e];for(let e=0;e<b.length;e++)b[e].layers.enable(1)}},l}(p,c.contacts,m,g);return t.material.uniforms.uDrops.value=f.drops,t.onAfterRender=()=>{e.current.waterRendered=!0},t},[p,c,m,f,e,g]);return(0,a.useLayoutEffect)(()=>{const t=e.current;return t.waterMirror=x,()=>{t.waterMirror=null}},[e,x]),(0,a.useEffect)(()=>()=>m.dispose(),[m]),(0,a.useEffect)(()=>()=>{x.geometry.dispose(),x.dispose()},[x]),(0,hs.F)(({clock:a,scene:i,controls:d,invalidate:u})=>{const{feet:m,gridOpacity:g,waterBlend:v,waterOpacity:b,look:y,keyLight:w,rimLight:j,floorPose:k,rigShowcase:A,blinkActive:M,phase:S,transition:C,getDavidNodes:P,getCanaryNodes:$,lights3d:z,lightsDavid:I,davidHeat:F,davidHeatFade:N}=e.current;e.current.rippleUntil=0;const T="water"===y.floor,L=(T?b:g)>.005,D=g>.005&&!!k&&(!T||0===v),_=z>0&&"off"!==y.floor?w:null,E=!!_&&L&&D,R=f.tier!==p;if(R){for(let e=0;e<f.shadowKeys.length;e++)Gs(f.shadowKeys[e],p);f.tier=p}const B=E&&(R||!l.current.visible||f.key!==_);if(l.current.visible=E,f.key!==_&&(f.key&&(f.key.castShadow=!1),_&&(f.shadowKeys.includes(_)||(f.shadowKeys.push(_),Gs(_,p)),_.castShadow=!0,_.shadow.autoUpdate=!1),f.key=_),_&&!E&&(_.shadow.needsUpdate=!1),r.current.visible=L,!L)return x.visible=f.waterVisible=!1,void Us(f,null,k);const H=T?e.current.node3dBlend*(1-v):1;r.current.position.set(m?m.x*H:0,t,m?m.y*H:0);const W=a.elapsedTime,q=f.pose!==k,O=!!C||A&&k?.moving,V=O!==f.moving||q||f.lighting!==y.lighting||f.surface!==y.surface||f.reducedMotion!==n;f.moving=O,f.pose=k;const G=c.contacts.value;D?(G[0].copy(k.feet[0]),G[1].copy(k.feet[1])):(G[0].copy(r.current.position),G[1].copy(Ds));const U=z>0&&!n&&("aurora"===y.lighting||"storm"===y.lighting),Y=f.lights3d!==z||f.lightsDavid!==I||f.intensity!==y.lightIntensity;f.lights3d=z,f.lightsDavid=I,f.lighting=y.lighting,f.intensity=y.lightIntensity,f.surface=y.surface,f.reducedMotion=n;const K="david"===S,X=A&&k?.revealing,Z=!!C||X||O&&"idle"!==y.animation,Q=K?p.david:Z?p.active:p.idle,J="2d"!==S&&!!M,ee=O||X||U||K&&!n&&k,te=T&&(J||f.blinking||ee&&W-x.lastCapture>=Q);if(l.current.opacity=g*("water"===y.floor?.58:.8),E){const e=O||"aurora"===y.lighting&&!n,t=h?!te&&W-f.lastShadow>=.064||W-f.lastShadow>.1:Z||W-f.lastShadow>=p.idle,a=B||V||e&&t;a&&(f.lastShadow=W),_.shadow.needsUpdate=a}if(s.current.visible=void 0!==Rs[y.floor],s.current.visible){const{uniforms:e}=s.current.material;e.uOpacity.value=g,e.uStyle.value=Rs[y.floor],e.uTime.value=n?5.9375:a.elapsedTime}const ne=x.visible;if(x.visible=T,!x.visible)return f.waterVisible=!1,void Us(f,null,k);const ae=!ne||q||f.davidNodes!==P||f.paperNodes!==$;ae&&x.bindRig(i),f.davidNodes=P,f.paperNodes=$,f.waterVisible||(Us(f,x.material.uniforms,k),f.waterStart=W),f.waterVisible=!0,x.frameTime=W;const ie=K&&d?.autoRotate?p.orbit:0,oe=Math.round(32*(N??0)),re=!h&&K&&(f.davidHeat!==F||f.heatStep!==oe);x.forceUpdate||=V||te||Y||ae||re||f.degraded!==o||f.revealing!==X||f.animation!==y.animation||f.showcase!==A||f.phase!==S||x.orbitInterval!==ie||f.davidLighting!==y.davidLighting||f.palette!==y.palette2d||f.lines!==y.lines2d||f.wireStyle!==y.wireStyle,x.orbitInterval=ie,f.wireStyle=y.wireStyle,f.phase=S,f.davidLighting=y.davidLighting,f.davidHeat=F,f.heatStep=oe,f.palette=y.palette2d,f.lines=y.lines2d,f.blinking=J,f.revealing=X,f.animation=y.animation,f.showcase=A,f.degraded=o;const se=x.material.uniforms,le=n?1:ps.cj9.smoothstep(W-f.waterStart,0,.4);"2d"===S&&le<1&&u(),se.uOpacity.value=b*le,se.uTime.value=n?0:W,n||!D||"3d"!==S&&"3d->david"!==S?Us(f,se,k):function(e,t,n,a,i,o){const r=t.uDrops.value;n.touchdown<e.touchdown&&Us(e,t,n),n.touchdown>e.touchdown&&(e.touchdown=n.touchdown,e.pendingUntil=a+1.2,e.pending[0]=e.pending[1]=!0);const s=a<e.pendingUntil;for(let l=0;l<2;l++){const t=n.feet[l],c=t.y-o,d=c<.045;i?c>.09&&(e.lifted[l]=!0):e.lifted[l]=!1;const u=s&&e.pending[l]&&d,h=d&&e.lifted[l]&&a-e.stepAt[l]>.18;(u||h)&&(r[e.drop].set(t.x,t.z,a,u?.068:.038),e.drop=(e.drop+1)%r.length,e.stepAt[l]=a,e.rippleUntil=a+3.8,e.pending[l]=!1),d&&(e.lifted[l]=!1)}}(f,se,k,W,A&&"walk"===y.animation,t),e.current.rippleUntil=le<1?f.waterStart+.4:f.rippleUntil,j&&(z||I)?se.uRimColor.value.copy(j.color).multiplyScalar(j.intensity/(1.5+j.intensity)):se.uRimColor.value.setRGB(0,0,0)}),(0,M.jsx)(M.Fragment,{children:(0,M.jsxs)("group",{ref:r,position:[0,t,0],visible:!1,rotation:[-Math.PI/2,0,0],children:[(0,M.jsx)("primitive",{object:x,renderOrder:-2}),(0,M.jsxs)("mesh",{ref:s,renderOrder:-2,children:[(0,M.jsx)("planeGeometry",{args:[28,28]}),(0,M.jsx)("shaderMaterial",{uniforms:d,vertexShader:"\n  varying vec2 vXZ;\n  void main() {\n    vXZ = vec2(position.x, -position.y);\n    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  }\n",fragmentShader:"\n  uniform float uOpacity;\n  uniform float uTime;\n  uniform float uStyle;\n  varying vec2 vXZ;\n\n  float lineAA(float coord, float width) {\n    float d = abs(fract(coord + 0.5) - 0.5);\n    return 1.0 - smoothstep(0.0, fwidth(coord) * width, d);\n  }\n\n  void main() {\n    vec2 q = vXZ;\n    float r = length(q);\n    float falloff = exp(-r * r / 12.0);\n    vec3 cyan = vec3(0.004, 1.0, 1.0);\n    vec3 magenta = vec3(0.902, 0.0, 0.478);\n    vec3 tint = mix(cyan, magenta, smoothstep(0.7, 4.8, r));\n\n    float wave = fract(uTime * 0.16);\n    float offset = (r - wave * 7.0) / 0.22;\n    float pulse = exp(-offset * offset) * (1.0 - wave);\n    float alpha;\n\n    if (uStyle < 1.5) {\n      float rings = lineAA(r * 2.0, 1.2) * 0.32;\n      float major = lineAA(r * 0.5, 1.6) * 0.3;\n      float spokes = lineAA(atan(q.y, q.x) / 6.2831853 * 24.0, 1.0)\n        * smoothstep(0.85, 1.4, r) * 0.13;\n      alpha = max(max(rings, major), spokes) * (1.0 + pulse * 2.4) + pulse * 0.08;\n    } else if (uStyle < 2.5) {\n      vec2 g = q * 2.0;\n      float minor = max(lineAA(g.x, 1.1), lineAA(g.y, 1.1)) * 0.26;\n      float major = max(lineAA(q.x * 0.5, 1.5), lineAA(q.y * 0.5, 1.5)) * 0.3;\n      alpha = max(minor, major) * (1.0 + pulse * 2.4) + pulse * 0.06;\n    } else {\n      vec2 p = q / 0.26;\n      vec2 cell = vec2(1.0, 1.7320508);\n      vec2 a = mod(p, cell) - cell * 0.5;\n      vec2 b = mod(p - cell * 0.5, cell) - cell * 0.5;\n      float d = length(dot(a, a) < dot(b, b) ? a : b);\n      float radius = 0.045 + pulse * 0.05;\n      float dots = 1.0 - smoothstep(radius, radius + fwidth(d) * 1.5, d);\n      alpha = dots * (0.42 + pulse * 1.6);\n    }\n\n    alpha = (alpha * falloff + 0.016 * exp(-r * r / 1.5)) * uOpacity;\n    gl_FragColor = vec4(tint, alpha);\n  }\n",transparent:!0,depthWrite:!1,toneMapped:!1})]}),(0,M.jsxs)("mesh",{receiveShadow:!0,renderOrder:-1,children:[(0,M.jsx)("planeGeometry",{args:[8,8]}),(0,M.jsx)("shadowMaterial",{ref:l,depthWrite:!1,userData:c,onBeforeCompile:Vs})]})]})})}const Ks={neon:[{type:"directional",color:"#ff2fa0",position:[-2.5,1.5,3],intensity:2.6},{type:"directional",color:"#01ffff",position:[-3,.6,-2.2],intensity:3},{type:"directional",color:"#ffffff",position:[3,2,2],intensity:.5},{type:"ambient",color:"#2a1030",intensity:.25}],sunset:[{type:"directional",color:"#ffb347",position:[4,.6,1.5],intensity:3},{type:"directional",color:"#7b4dff",position:[-3,2.5,-2],intensity:1.4},{type:"hemisphere",color:"#ffcf8a",ground:"#3b1f4a",intensity:.5}],aurora:[{type:"spot",color:"#fff3dc",position:[1.2,2.6,2.1],intensity:8.6,angle:.85,penumbra:.84},{type:"point",color:"#01ffff",position:[-2.1,.85,.55],intensity:10.5,drift:.29,phase:0},{type:"point",color:"#ff168e",position:[.38,1.1,-2.15],intensity:13,drift:.23,phase:2.4},{type:"hemisphere",color:"#efeaff",ground:"#744b9b",intensity:.92,breathe:!0}],spotlight:[{type:"spot",color:"#ffffff",position:[.4,4.5,.8],intensity:60,angle:.42,penumbra:.55},{type:"directional",color:"#01ffff",position:[-2.5,.8,-3],intensity:.6},{type:"ambient",color:"#ffffff",intensity:.04}]};function Xs({spec:e,mood:t,stageRef:n,reducedMotion:i,index:o}){const r=(0,a.useRef)(null),{type:s,color:l,ground:c,position:d,angle:u,penumbra:h}=e;return(0,hs.F)(a=>{const s=r.current,{lights3d:l,look:c}=n.current,u=c.lighting===t?l*c.lightIntensity:0;if(!u)return void(s.visible&&Bs(s,0));0===o&&(n.current.keyLight=s),1===o&&(n.current.rimLight=s);const h=i?1:a.clock.elapsedTime;let p=e.intensity*u;if(e.drift){const t=e.phase+h*e.drift,n=Math.sin(t);s.position.set(d[0]+.32*n,d[1]+.46*Math.cos(t),d[2]+.24*n),p*=1+.16*n}e.breathe&&(p*=1+.09*Math.sin(.42*h)),Bs(s,p)}),"ambient"===s?(0,M.jsx)("ambientLight",{ref:r,color:l,intensity:0}):"hemisphere"===s?(0,M.jsx)("hemisphereLight",{ref:r,args:[l,c,0]}):"point"===s?(0,M.jsx)("pointLight",{ref:r,color:l,distance:8,decay:1.4,intensity:0}):"spot"===s?(0,M.jsx)("spotLight",{ref:r,color:l,position:d,angle:u,penumbra:h,decay:1.2,intensity:0,"shadow-intensity":.75}):(0,M.jsx)("directionalLight",{ref:r,color:l,position:d,intensity:0,...0===o&&Hs})}function Zs({stageRef:e,reducedMotion:t}){return Object.entries(Ks).flatMap(([n,a])=>a.map((a,i)=>(0,M.jsx)(Xs,{spec:a,mood:n,index:i,stageRef:e,reducedMotion:t},`${n}-${i}`)))}function Qs({stageRef:e}){const t=(0,a.useRef)(null),n=(0,a.useRef)(null),i=(0,a.useRef)(null);return(0,hs.F)(()=>{const{lights3d:a,look:o}=e.current,r="noir"===o.lighting?a*o.lightIntensity:0;Bs(t.current,3.2*r),r>0&&(e.current.keyLight=t.current,e.current.rimLight=n.current),Bs(n.current,.9*r),Bs(i.current,.08*r)}),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("directionalLight",{ref:t,position:[1.2,5,1.6],intensity:0,color:"#ffffff",...Hs}),(0,M.jsx)("directionalLight",{ref:n,position:[-3,1.2,-3.5],intensity:0,color:"#e6007a"}),(0,M.jsx)("ambientLight",{ref:i,intensity:0})]})}const Js="/static/david.glb",el="/static/fig-leaf.glb",tl="/static/draco/",nl=new ps.Pq0(-.108,1.992,.002).add(Ds),al=new ps.Pq0(-.03,.96,0).add(Ds),il={color:"#e6e1d8",roughness:.56,metalness:0};const ol=1536;function rl(e,t){const n=e.getObjectByProperty("isMesh",!0);if(!n||n.isSkinnedMesh||n.isInstancedMesh||n.morphTargetInfluences)return;const{geometry:a}=n,{index:i,attributes:{position:o}}=a;if(!i||a.groups.length||35044!==i.usage||35044!==o.usage)return;const r=i.version,s=o.version,l=new Float32Array(6*Math.ceil(i.count/ol)),c=new ps.NRn,d=new Float64Array(24),u=new ps.NRn,h=new ps.Pq0,p=new ps.kn4,m=new Uint32Array(16),f=t.onBeforeRender,g=n.onAfterRender,x=new ps.LoY,v=[t];v.userData=t.userData;const b={start:0,count:0};let y={start:0,count:1/0,materialIndex:0},w=0;function j(e,a,u,h,g,w){if(f.call(t,e,a,u,h,g,w),g!==n||h!==x||n.material!==v||a.overrideMaterial||!w||2e3!==u.coordinateSystem||u.reversedDepth||0!==x.drawRange.start||x.drawRange.count!==1/0||x.index!==i||i.version!==r||x.attributes.position!==o||o.version!==s)return;p.multiplyMatrices(u.projectionMatrix,n.modelViewMatrix);const j=function(e,t,n,a,i,o){const{min:r,max:s}=t;let l=0;for(let d=0;d<3;d++)for(let e=-1;e<=1;e+=2){const t=a[3]+e*a[d],n=a[7]+e*a[d+4],o=a[11]+e*a[d+8],c=a[15]+e*a[d+12];t*(t>0?r.x:s.x)+n*(n>0?r.y:s.y)+o*(o>0?r.z:s.z)+c>=0||(i[l++]=t,i[l++]=n,i[l++]=o,i[l++]=c)}if(!l)return-1;let c=0;e:for(let d=0,u=0;d<e.length;d+=6,u+=ol){for(let t=0;t<l;t+=4){const n=i[t],a=i[t+1],o=i[t+2];if(n*e[d+(n>0?3:0)]+a*e[d+(a>0?4:1)]+o*e[d+(o>0?5:2)]+i[t+3]<-1e-4)continue e}if(!c||u-o[c-1]>9216){if(c===o.length)return-1;o[c]=u,c+=2}o[c-1]=Math.min(u+ol,n)}return c}(l,c,i.count,p.elements,d,m);if(!(j<0||2===j&&0===m[0]&&m[1]===i.count)){for(let i=0;i+2<j;i+=2)b.start=m[i],b.count=m[i+1]-b.start,e.renderBufferDirect(u,a,x,t,n,b);x.groups[0]===w&&(y.start=0,y.count=1/0,x.groups[0]=y,y=w),w.start=j?m[j-2]:0,w.count=j?m[j-1]-w.start:0}}function k(e,t,a,i,o,r){i===x&&r&&(r.start=0,r.count=1/0),g.call(n,e,t,a,i,o,r)}let A=setTimeout(function e(){const r=performance.now()+.5,s=Math.min(l.length,w+144);do{u.makeEmpty();const e=w/6*ol,t=Math.min(e+ol,i.count);for(let n=e;n<t;n++)u.expandByPoint(h.fromBufferAttribute(o,i.getX(n)));c.union(u),u.min.toArray(l,w),u.max.toArray(l,w+3),w+=6}while(w<s&&performance.now()<r);w<l.length?A=setTimeout(e,0):n.geometry===a&&a.index===i&&a.attributes.position===o&&0===a.drawRange.start&&a.drawRange.count===1/0&&(x.index=i,x.attributes=a.attributes,x.boundingBox=a.boundingBox,x.boundingSphere=a.boundingSphere,x.addGroup(0,1/0,0),n.geometry=x,n.material=v,t.onBeforeRender=j,n.onAfterRender=k)},0);return()=>{clearTimeout(A),t.onBeforeRender=f,n.onAfterRender=g,n.geometry===x&&(n.geometry=a),n.material===v&&(n.material=t),x.index=null,x.attributes={},x.dispose()}}function sl(e,t){e.traverse(e=>{e instanceof ps.eaF&&(e.geometry.getAttribute("normal")||e.geometry.computeVertexNormals(),e.material=t,e.layers.enable(1),e.raycast=()=>{})})}const ll=new ps.Pq0(0,0,1),cl=a.memo(function({placements:e,material:t,hoveredId:n,selectedId:i}){const o=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{const t=o.current,a=new ps.B69,r=new ps.Pq0,s=new ps.Q1f;e.forEach(({address:e,pos:o,normal:l,p:c},d)=>{const u=e===n||e===i,h=ps.cj9.clamp((c-.15)/.7,0,1);r.fromArray(l),a.position.fromArray(o).addScaledVector(r,.0015),a.quaternion.setFromUnitVectors(ll,r),a.scale.setScalar((.009+.004*h)*(u?1.6:1)),a.updateMatrix(),t.setMatrixAt(d,a.matrix),t.setColorAt(d,s.set(u?"#01ffff":Ps))}),t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,t.computeBoundingSphere()},[e,n,i]),(0,M.jsx)("instancedMesh",{ref:o,args:[void 0,t,e.length],children:(0,M.jsx)("circleGeometry",{args:[1,24]})})}),dl=new ps.Pq0,ul=new ps.Pq0;function hl({placements:e,stageRef:t,onHover:n,onSelect:i}){const o=(0,hs.D)(e=>e.camera),r=(0,hs.D)(e=>e.gl.domElement),s=(0,a.useMemo)(()=>e.map(({address:e,pos:t,normal:n})=>({address:e,position:new ps.Pq0(...t).add(Ds),normal:new ps.Pq0(...n)})),[e]);return(0,a.useEffect)(()=>{const e=new Map;let a=!1,l=null;const c=e=>{const t=r.getBoundingClientRect(),n="mouse"===e.pointerType?10:28;let a=null,i=1/0;for(const{address:r,position:l,normal:c}of s){const s=dl.copy(o.position).sub(l).length();if(dl.dot(c)<=0)continue;ul.copy(l).project(o);const d=Math.hypot(t.left+(ul.x+1)/2*t.width-e.clientX,t.top+(1-ul.y)/2*t.height-e.clientY),u=d+60*s;d<=n&&u<i&&(a=r,i=u)}return a},d=e=>{e!==l&&(l=e,n?.(e))},u=e=>Boolean(t.current.canaryHit?.(e.clientX,e.clientY,e.pointerType)),h=n=>{t.current.davidInteractive&&(a=e.size>0,e.set(n.pointerId,{x:n.clientX,y:n.clientY,canary:u(n)}))},p=n=>{if(!t.current.davidInteractive)return null!==l&&d(null),void(r.style.cursor="");const i=e.get(n.pointerId);if(i)Math.hypot(n.clientX-i.x,n.clientY-i.y)>6&&(a=!0);else{if("mouse"!==n.pointerType)return;const e=u(n);d(e?null:c(n)),r.style.cursor=e||l?"pointer":""}},m=n=>{const o=e.get(n.pointerId);e.delete(n.pointerId)&&t.current.davidInteractive&&!a&&0===n.button&&(o.canary&&u(n)?t.current.pokeCanary?.():i?.(c(n)))},f=t=>{e.delete(t.pointerId)},g=e=>{"mouse"===e.pointerType&&(d(null),r.style.cursor="")};return r.addEventListener("pointerdown",h),r.addEventListener("pointermove",p),r.addEventListener("pointerup",m),r.addEventListener("pointercancel",f),r.addEventListener("pointerleave",g),()=>{r.removeEventListener("pointerdown",h),r.removeEventListener("pointermove",p),r.removeEventListener("pointerup",m),r.removeEventListener("pointercancel",f),r.removeEventListener("pointerleave",g),r.style.cursor=""}},[o,r,s,t,n,i]),(0,a.useEffect)(()=>(t.current.getDavidNodes=()=>{if(!t.current.davidInteractive)return[];const e=r.getBoundingClientRect(),n=[];o.updateMatrixWorld();for(const{address:t,position:a,normal:i}of s){if(dl.copy(o.position).sub(a).dot(i)<=0)continue;if(ul.copy(a).project(o),ul.z<-1||ul.z>1||Math.abs(ul.x)>1||Math.abs(ul.y)>1)continue;const r=e.left+(ul.x+1)*e.width/2,s=e.top+(1-ul.y)*e.height/2;r>=0&&r<=window.innerWidth&&s>=0&&s<=window.innerHeight&&n.push({hash:t,x:r,y:s})}return n},()=>{t.current.getDavidNodes=null}),[o,r,s,t]),null}function pl({normalOwner:e,stageRef:t,placements:n=[],heat:i=[],hoveredId:o,selectedId:r,onHover:s,onSelect:l,onReady:c}){const{scene:d}=(0,ls.p)(Js,tl),{scene:u}=(0,ls.p)(el,tl),[h,p]=(0,a.useMemo)(()=>(function(e,t,n){if(e.blocking||"undefined"===typeof MessageChannel)return;const a=[];function i(t){if(!t.isMesh)return;const n=t.geometry,{position:i,normal:o}=n.attributes,{index:r}=n;if(o||!i?.isBufferAttribute||3!==i.itemSize||i.normalized||!(i.array instanceof Float32Array)||!r?.isBufferAttribute||1!==r.itemSize||r.normalized||r.count%3!==0||!(r.array instanceof Uint32Array||r.array instanceof Uint16Array))return;let s=Ts.get(n);s?.current()||(s?.finish(),s=Ls(n,i,r)),s&&(s.owners.add(e),e.jobs.add(s),a.push(s.promise))}if(t.traverse(i),n.traverse(i),a.length)throw Promise.all(a)}(e,d,u),[d.clone(!0),u.clone(!0)]),[e,d,u]),{material:m,uniforms:f}=(0,a.useMemo)(()=>function(){const e=()=>Array.from({length:8},()=>new ps.Pq0),t={uHeatA:{value:e()},uHeatB:{value:e()},uHeatO:{value:e()},uHeatP:{value:Array.from({length:8},()=>new ps.IUQ)},uHeatCount:{value:0},uHeatFade:{value:0},uHeatColor:{value:new ps.Q1f(Ps)}},n=new ps._4j(il);return n.customProgramCacheKey=()=>"david-marble-v2",n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vHeatPos;\nvarying vec3 vHeatNormal;").replace("#include <begin_vertex>","#include <begin_vertex>\nvHeatPos = position;\nvHeatNormal = normal;"),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>\n\n  uniform vec3 uHeatA[8];\n  uniform vec3 uHeatB[8];\n  uniform vec3 uHeatO[8];\n  uniform vec4 uHeatP[8];\n  uniform int uHeatCount;\n  uniform float uHeatFade;\n  uniform vec3 uHeatColor;\n  varying vec3 vHeatPos;\n  varying vec3 vHeatNormal;\n").replace("#include <color_fragment>","#include <color_fragment>\n\n  float heat = 0.0;\n  vec3 heatNormal = normalize(vHeatNormal);\n  for (int i = 0; i < 8; i++) {\n    if (uHeatFade == 0.0 || i >= uHeatCount) break;\n    vec3 ab = uHeatB[i] - uHeatA[i];\n    float len = dot(ab, ab);\n    float t = len < 1e-8 ? 0.0 : clamp(dot(vHeatPos - uHeatA[i], ab) / len, 0.0, 1.0);\n    vec3 off = vHeatPos - (uHeatA[i] + t * ab);\n    float inside = 1.0 - smoothstep(uHeatP[i].x * 0.6, uHeatP[i].x, length(off));\n    float facing = smoothstep(uHeatP[i].y - 0.1, uHeatP[i].y + 0.1, dot(heatNormal, uHeatO[i]));\n    float beyond = smoothstep(uHeatP[i].z - 0.01, uHeatP[i].z + 0.01, dot(off, uHeatO[i]));\n    heat = max(heat, inside * facing * beyond * uHeatP[i].w);\n  }\n  heat *= uHeatFade;\n  diffuseColor.rgb = mix(diffuseColor.rgb, uHeatColor, heat * 0.85);\n").replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeatColor * heat * 0.3;")},{material:n,uniforms:t}}(),[]),g=(0,a.useMemo)(()=>new ps._4j(il),[]),x=(0,a.useMemo)(()=>new ps.V9B({toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),[]);return(0,a.useLayoutEffect)(()=>(m.userData.reflectionMaterial=g,sl(h,m),sl(p,g),rl(h,m)),[h,p,m,g]),(0,a.useEffect)(()=>(c?.(!0),()=>c?.(!1)),[c]),(0,a.useEffect)(()=>()=>{m.dispose(),g.dispose(),x.dispose()},[m,g,x]),(0,a.useEffect)(()=>{i.length&&(i.forEach(({a:e,b:t,o:n,r:a,cos:o,m:r,weight:s},l)=>{f.uHeatA.value[l].fromArray(e),f.uHeatB.value[l].fromArray(t),f.uHeatO.value[l].fromArray(n),f.uHeatP.value[l].set(a,o,r,Math.pow(s/i[0].weight,.7))}),f.uHeatCount.value=i.length)},[i,f]),(0,hs.F)((e,n)=>{const a=t.current,o=f.uHeatFade,r=i.length&&a.davidInteractive?1:0;o.value!==r&&(o.value=Math.abs(r-o.value)<.001?r:ps.cj9.damp(o.value,r,8,n)),a.davidHeat=i,a.davidHeatFade=o.value}),(0,M.jsxs)("group",{position:Ds,children:[(0,M.jsx)("primitive",{object:h}),(0,M.jsx)("primitive",{object:p}),n.length>0&&(0,M.jsx)(cl,{placements:n,material:x,hoveredId:o,selectedId:r}),(0,M.jsx)(hl,{placements:n,stageRef:t,onHover:s,onSelect:l})]})}const ml=.89,fl=4.3,gl=4.95,xl=.96,vl=4.18,bl=new ps.Pq0,yl=new ps.YHV,wl=new ps.YHV;function jl(e){return Math.max(0,Math.min(1,e))}function kl(e,t,n){const a=jl((n-e)/(t-e));return a*a*(3-2*a)}function Al(e,t,n){return e+(t-e)*n}function Ml(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Sl(e,t,n,a){const i=jl((e-.04)/.96)**3,o=Al(i*(2-i),kl(.04,1,e),kl(.6,.85,e)),r=1-o;n.x=t.x*r**3,n.z=t.z*r**4-9*o*r,a&&a.set(-3*t.x*r**2,0,-4*t.z*r**3+9*(2*o-1))}var Cl=n(3490);const Pl=["idle","walk","hop","takeoff","flap","glide","bound","land"],$l={idle:!0,walk:!0,hop:!1,takeoff:!1,flap:!0,glide:!0,bound:!0,land:!1},zl={idle:["walk","hop","takeoff"],walk:["idle","hop","takeoff"],hop:["takeoff"],takeoff:[],flap:["glide","bound","land"],glide:["flap","land"],bound:["flap","land"],land:["flap"]},Il={hop:["idle"],takeoff:["flap"],glide:["flap"],bound:["flap"],land:["idle"]},Fl={ground:.25,hop:.12,hopEnd:.2,takeoff:.15,takeoffToFlap:1/30,toGlide:.2,glideToFlap:.2,toBound:.1,boundToFlap:.1,toLand:.25,landAbort:.25,landEnd:.15},Nl=["bank_left","bank_right"],Tl=/^(wing_(left|right)_(humerus|scapula)|legacy_wing_\w+)\.scale$/,Ll=["flap","glide","bound"],Dl=(e,t,n)=>Math.min(n,Math.max(t,e)),_l=e=>e-Math.floor(e);class El{constructor(e,t,n={}){this._root=e,this._mixer=new ps.Iw4(e),this._random=n.random||Math.random,this._cruise=Boolean(n.cruise),this._flapRate=Dl(n.flapRate??1,1,2.4),this._listeners={state:new Set,liftoff:new Set,touchdown:new Set},this._disposed=!1,this._clips={},t.forEach(e=>{this._clips[e.name]=e}),this._actions={},Pl.forEach(e=>{const t=this._clips[e];if(!t)return;const n=this._mixer.clipAction(t);("boolean"===typeof t.userData?.loop?t.userData.loop:$l[e])?n.setLoop(2201,1/0):(n.setLoop(2200,1),n.clampWhenFinished=!0),this._actions[e]=n}),this._finished=new Set,this._mixer.addEventListener("finished",e=>this._finished.add(e.action)),this._state=null,this._action=null,this._fade=null,this._queued=null,this._pending=null,this._fired={liftoff:!1,touchdown:!1},this._stateTime=0,this._flapsLeft=0,this._boundHold=0,this._post=null,this._initBank();const a=[n.initial,...Pl].find(e=>e&&this.available(e));a&&this._go(a,{fade:0})}get state(){return this._state}get cruise(){return this._cruise}get flapRate(){return this._flapRate}get bank(){return this._bank}get states(){return Pl.filter(e=>this.available(e))}available(e){return!(!Pl.includes(e)||!this._actions[e])&&(!!(Il[e]||[]).every(e=>this._actions[e])&&("glide"!==e&&"bound"!==e||null!==this._syncPhase(e)))}request(e){return!(this._disposed||!this.available(e))&&(this._fade?e===this._state?(this._queued=null,this._pending=null,!0):!!this._canGo(this._state,e)&&(this._queued=e,!0):this._begin(e))}setBank(e){this._bank=Dl(Number.isFinite(e)?e:0,-1,1)}setFlapRate(e){this._flapRate=Dl(Number.isFinite(e)?e:1,1,2.4);const t=this._actions.flap;t&&(t.timeScale=this._flapRate)}setCruise(e){this._cruise=Boolean(e)}setPostUpdate(e,t=[]){this._restorePost(),this._post=e?{fn:e,bones:t,cache:t.map(()=>new ps.PTz),primed:!1}:null}on(e,t){const n=this._listeners[e];if(!n)throw new Error(`CanaryAnimator: unknown event '${e}'`);return n.add(t),()=>n.delete(t)}update(e){if(this._disposed)return;e=Number.isFinite(e)?Dl(e,0,.05):0;const t=this._action;if(!t)return;const n=t.time;if(this._tickBank(e),this._evaluate(e),this._stateTime+=e,this._fireMarkers(t),"flap"===this._state&&this._countFlaps(n,e),this._fade){if(this._fade.remaining-=e,this._fade.remaining>0)return;if(this._endFade(),this._fade||this._action!==t)return}if(this._finished.has(t))return this._finished.delete(t),void this._onFinished();"flap"===this._state?this._tickFlap(n,t.time,e):"bound"===this._state&&this._tickBound()}freeze(e){const t=this._action;if(this._disposed||!t)return;this._fade&&this._endFade();const n=this._action,a=n.getClip().duration,i=Number.isFinite(e)?e:0;n.time=2201===n.loop&&a>0?(i%a+a)%a:Dl(i,0,a),this._tickBank(0,!0),this._evaluate(0)}dispose(){this._disposed||(this._disposed=!0,this._restorePost(),this._post=null,this._mixer.stopAllAction(),this._mixer.uncacheRoot(this._root),Object.values(this._listeners).forEach(e=>e.clear()),this._finished.clear(),this._fade=null,this._queued=null,this._pending=null)}_canGo(e,t){return(zl[e]||[]).includes(t)}_syncPhase(e){const t=this._clips.flap?.userData?.syncPhases?.[e];return Number.isFinite(t)&&t>=0&&t<1?t:null}_flapTime(e){return e*this._clips.flap.duration}_begin(e){const t=this._state;if(e===t)return this._pending=null,!0;if(!this._canGo(t,e))return!1;if("flap"===t&&("glide"===e||"bound"===e))return this._pending={to:e},!0;if("flap"===e&&("glide"===t||"bound"===t))return this._go("flap",{fade:"glide"===t?Fl.glideToFlap:Fl.boundToFlap,startTime:this._flapTime(this._syncPhase(t))}),!0;if("land"===t&&"flap"===e)return!this._touchedDown()&&(this._go("flap",{fade:Fl.landAbort}),!0);if("land"===e)return this._go("land",{fade:Fl.toLand}),!0;const n="hop"===e?Fl.hop:"takeoff"===e?Fl.takeoff:Fl.ground;return this._go(e,{fade:n}),!0}_touchedDown(){const e=this._actions.land,t=this._clips.land.userData?.touchdown,n=Number.isFinite(t)?t:this._clips.land.duration;return e.time>=n}_go(e,{fade:t,startTime:n=0,pauseFromAt:a}={}){const i=this._action,o=this._actions[e],r=this._state;if(this._pending=null,this._queued=null,this._finished.delete(o),o.reset(),o.time=n,o.timeScale="flap"===e?this._flapRate:1,o.play(),i&&i!==o&&t>0){const e=i.getClip().userData?.crossover;void 0===a&&Number.isFinite(e)&&i.time<e&&i.time+t*i.timeScale>=e&&(a=i.time),void 0!==a&&(i.time=a,i.paused=!0),i.crossFadeTo(o,t,!1),this._fade={from:i,to:o,remaining:t}}else i&&i!==o&&i.stop(),this._fade=null;this._action=o,this._state=e,this._stateTime=0,this._fired={liftoff:!1,touchdown:!1},"flap"===e&&(this._flapsLeft=3+Math.floor(4*this._random())),"bound"===e&&(this._boundHold=.2+.1*this._random()),this._emit("state",e,r)}_endFade(){const{from:e,to:t}=this._fade;this._fade=null,t.setEffectiveWeight(1),e.stop(),this._finished.delete(e);const n=this._queued;this._queued=null,n&&this._begin(n)}_onFinished(){switch(this._state){case"hop":this._go("idle",{fade:Fl.hopEnd});break;case"takeoff":this._go("flap",{fade:Fl.takeoffToFlap});break;case"land":this._go("idle",{fade:Fl.landEnd})}}_countFlaps(e,t){if(this._flapsLeft<=0)return;const n=this._action,a=Math.floor((e+t*n.timeScale)/n.getClip().duration);this._flapsLeft=Math.max(0,this._flapsLeft-a)}_tickFlap(e,t,n){const a=this._action,i=a.getClip().duration,o=_l(e/i),r=_l(t/i),s=n*a.timeScale/i;if(!this._pending&&this._cruise&&this._flapsLeft<=0&&this.available("bound")&&(this._pending={to:"bound"}),!this._pending)return;const l=this._pending.to,c=this._syncPhase(l);null!==c&&(e=>s>=1||((e,t,n)=>t>=e?e<n&&n<=t:n>e||n<=t)(o,r,e))(c)&&(this._go(l,{fade:"glide"===l?Fl.toGlide:Fl.toBound,pauseFromAt:this._flapTime(c)}),this._evaluate(0))}_tickBound(){!this._cruise||this._stateTime<this._boundHold||this._go("flap",{fade:Fl.boundToFlap,startTime:this._flapTime(this._syncPhase("bound"))})}_evaluate(e){this._restorePost(),this._mixer.update(e);const t=this._post;t&&(t.bones.forEach((e,n)=>t.cache[n].copy(e.quaternion)),t.primed=!0,t.fn(this._root,e))}_restorePost(){const e=this._post;e&&e.primed&&(e.bones.forEach((t,n)=>t.quaternion.copy(e.cache[n])),e.primed=!1)}_fireMarkers(e){if(e!==this._action)return;const t=e.getClip().userData||{};["liftoff","touchdown"].forEach(n=>{const a=t[n];this._fired[n]||!Number.isFinite(a)||e.time<a||(this._fired[n]=!0,this._emit(n,{state:this._state,time:a}))})}_initBank(){this._bank=0,this._bankWeights=[0,0],this._bankActions=[null,null];const e=this._clips.glide;if(!e)return;const t=new Map(e.tracks.map(e=>[e.name,e.ValueTypeName]));Nl.forEach((n,a)=>{const i=this._clips[n];if(!i)return;const o=i.duration<=0?"has duration 0 (a 1-key clip drives action.time to NaN)":i.tracks.find(e=>t.get(e.name)!==e.ValueTypeName)?"has tracks that `glide` lacks (they would stay absolute)":null;if(o)return void console.warn(`CanaryAnimator: ${n} ${o}; bank is disabled for it`);const r=i.clone();r.tracks=r.tracks.filter(e=>!Tl.test(e.name)),ps.AKb.makeClipAdditive(r,0,e);const s=this._mixer.clipAction(r,void 0,2501);s.setLoop(2201,1/0),s.play(),s.enabled=!1,this._bankActions[a]=s})}_tickBank(e,t=!1){const n=Ll.includes(this._state)?this._bank:0,a=this._bankWeights[1]-this._bankWeights[0];let i=a+(n-a)*(t?1:1-Math.exp(-10*e));0===n&&Math.abs(i)<.001&&(i=0);for(let o=0;o<this._bankActions.length;o++){const e=this._bankActions[o];if(!e)continue;const t=Math.max(0,0===o?-i:i);this._bankWeights[o]=t,e.enabled=t>0,e.setEffectiveWeight(t)}}_emit(e,...t){[...this._listeners[e]].forEach(e=>e(...t))}}const Rl={interval:2,duration:.08},Bl={interval:3,duration:.05},Hl={interval:5,duration:.04},Wl={interval:30,duration:.03};function ql(e=Math.random){let t,n=0,a=0;function i(n){o.nextAt=n+t.interval*(.4+1.2*e())}const o={active:!1,nextAt:1/0,update(r,s){const l=function(e){switch(e){case"takeoff":return Hl;case"flap":case"glide":case"bound":return Bl;case"land":return Wl;default:return Rl}}(s);if(t?l!==t&&(r<o.nextAt&&(o.nextAt=r+(o.nextAt-r)*l.interval/t.interval),t=l):(t=l,i(r)),r>=o.nextAt&&(n=o.nextAt,a=t.duration*(.9+.2*e()),i(r>=n+a?r:n)),o.active=r<n+a,!o.active)return 0;const c=(r-n)/a,d=c<.4?c/.4:(1-c)/.6;return d*d*(3-2*d)}};return o}const Ol=Math.PI/180,Vl=(e,t,n)=>Math.min(n,Math.max(t,e)),Gl=(e,t,n,a)=>{const i=e.value-t,o=e.velocity+a*i,r=Math.exp(-a*n);e.value=t+(i+o*n)*r,e.velocity=(e.velocity-a*o*n)*r,Math.abs(e.value-t)<1e-5&&Math.abs(e.velocity)<1e-4&&(e.value=t,e.velocity=0)};const Ul=new ps.Pq0,Yl=new ps.kn4,Kl=new Float32Array(6),Xl=new Float32Array(16);const Zl="\n  uniform float uScan;\n  uniform float uGlitch;\n  uniform float uGlitchTime;\n  varying float vScanArrival;\n\n  // uScan runs two passes: 0..0.5 sweeps the wireframe over the white bird, 0.5..1 fills the\n  // plumage in under it.\n  float plumageWireProgress() {\n    return clamp(uScan * 2.0, 0.0, 1.0);\n  }\n\n  float plumageFillProgress() {\n    return clamp(uScan * 2.0 - 1.0, 0.0, 1.0);\n  }\n\n  float plumageWireDistance() {\n    return plumageWireProgress() - vScanArrival;\n  }\n\n  float plumageFillDistance() {\n    return plumageFillProgress() - vScanArrival;\n  }\n\n  float plumageWireActive() {\n    return smoothstep(0.0, 0.04, plumageWireProgress())\n      * (1.0 - smoothstep(0.96, 1.0, plumageFillProgress()));\n  }\n\n  float plumageFillActive() {\n    float fill = plumageFillProgress();\n    return smoothstep(0.0, 0.04, fill) * (1.0 - smoothstep(0.96, 1.0, fill));\n  }\n\n  float plumageReveal(float distanceBehind) {\n    return smoothstep(-0.012, 0.054, distanceBehind);\n  }\n\n  float glitchHash(float n) {\n    return fract(sin(n * 127.1 + 311.7) * 43758.5453123);\n  }\n\n  // Brand-book horizontal slice mask: returns 1 inside glitching strata.\n  float glitchBandMask(float yCoord) {\n    if (uGlitch <= 0.001) return 0.0;\n    float tick = floor(uGlitchTime * 28.0);\n    float bandA = floor(yCoord * 9.0 + tick * 0.37);\n    float bandB = floor(yCoord * 23.0 - tick * 0.71);\n    float rA = glitchHash(bandA + tick * 13.7);\n    float rB = glitchHash(bandB + tick * 29.3);\n    float hitA = step(1.0 - uGlitch * 0.85, rA);\n    float hitB = step(1.0 - uGlitch * 0.65, rB);\n    return clamp(max(hitA, hitB), 0.0, 1.0);\n  }\n",Ql=(e,t,{uScan:n,uGlitch:a,uGlitchTime:i,uMaxDpr:o={value:0},quality:r="high"})=>{const s=new ps.NRn;for(const b of t)b.geometry.boundingBox||b.geometry.computeBoundingBox(),s.union(b.geometry.userData.plumageBounds||b.geometry.boundingBox);const l=s.getSize(new ps.Pq0),c=s.min.x+.5*l.x;let d=1/0,u=-1/0;const h=new ps.Pq0;for(const b of t){if(!b.isSkinnedMesh)continue;const{position:e}=b.geometry.attributes,t=new Float32Array(e.count);for(let n=0;n<e.count;n+=1){h.fromBufferAttribute(e,n);const a=Math.abs(h.x-c)/l.z,i=.56-(h.y-s.min.y)/l.z,o=.92-(h.z-s.min.z)/l.z;t[n]=Math.sqrt(o*o+.72*i*i+1.35*a*a)+.22*o+.12*i,d=Math.min(d,t[n]),u=Math.max(u,t[n])}b.geometry.setAttribute("scanArrival",new ps.THS(t,1))}for(const b of t){if(!b.isSkinnedMesh)continue;const e=b.geometry.attributes.scanArrival.array;for(let t=0;t<e.length;t+=1)e[t]=.085+(e[t]-d)/(u-d)*.735}const p=function(){const e={value:0,water:null},t=(t,n)=>({get value(){return e.water?e.water.material.uniforms[t].value:n}});return{uFacetWaterOn:e,uFacetWaterMap:{value:null},uFacetPedestal:{value:Ds},uFacetPlane:{get value(){return e.water?.matrixWorld??Yl}},uFacetProjection:t("textureMatrix",Yl),uFacetOpacity:{get value(){return e.water?.visible?e.water.material.uniforms.uOpacity.value:0}},uFacetTime:t("uTime",0),uFacetDrops:t("uDrops",Xl),uFacetFeet:t("uFeet",Kl),uFacetRimColor:t("uRimColor",Ul)}}(),m={value:2},f=new ps.V9B({transparent:!0,depthWrite:!0,toneMapped:!1,side:2,forceSinglePass:!0,fog:!1});Object.defineProperty(f.userData,"facetUniforms",{value:p});f.customProgramCacheKey=()=>`ksm-canary-discovery-${r}`,f.onBeforeCompile=e=>{Object.assign(e.uniforms,p),e.uniforms.uWireStyle=m,e.uniforms.uMaxDpr=o,e.uniforms.uScan=n,e.uniforms.uGlitch=a,e.uniforms.uGlitchTime=i,e.uniforms.uBoundsMin={value:s.min},e.uniforms.uBoundsDepth={value:l.z},e.vertexShader=`\n      uniform float uMaxDpr;\n      uniform float uGlitch;\n      uniform float uGlitchTime;\n      uniform vec3 uBoundsMin;\n      uniform float uBoundsDepth;\n      attribute vec3 scanCoarseBarycentric;\n      attribute float scanArrival;\n      varying vec3 vBarycentric;\n      varying float vScanArrival;\n      varying vec3 vScanViewPosition;\n      varying float vNormY;\n      ${e.vertexShader}\n    `.replace("#include <begin_vertex>","\n      #include <begin_vertex>\n      vBarycentric = scanCoarseBarycentric;\n      vScanArrival = scanArrival;\n      vNormY = (position.y - uBoundsMin.y) / max(uBoundsDepth, 0.001);\n      if (uGlitch > 0.001) {\n        float gTick = floor(uGlitchTime * 28.0);\n        float gBand = floor(vNormY * 11.0 + gTick * 0.43);\n        float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);\n        float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uBoundsDepth * 0.07;\n        transformed.x += gShift;\n      }\n    ").replace("#include <project_vertex>","\n      #include <project_vertex>\n      vScanViewPosition = mvPosition.xyz;\n      // Cancel perspective interpolation for screen-space edge distances.\n      if (uMaxDpr > 0.0) vBarycentric *= gl_Position.w;\n    "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>\n${Zl}\n        \n  uniform float uFacetWaterOn, uFacetOpacity, uFacetTime;\n  uniform sampler2D uFacetWaterMap;\n  uniform mat4 uFacetPlane, uFacetProjection;\n  uniform vec3 uFacetPedestal;\n  uniform vec4 uFacetDrops[4];\n  uniform vec3 uFacetFeet[2];\n  uniform vec3 uFacetRimColor;\n\n  vec2 facetWave(vec2 hit, vec4 drop) {\n    float age = uFacetTime - drop.z;\n    if (drop.w == 0.0 || age < 0.0 || age >= 3.8) return vec2(0.0);\n    vec2 delta = hit - drop.xy;\n    float dist = length(delta);\n    float offset = dist - 0.39 * age;\n    float band = offset / (0.095 + 0.045 * age);\n    if (abs(band) > 3.0) return vec2(0.0);\n    float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);\n    float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, 3.8, age));\n    return delta / max(dist, 0.045) * cos(offset * (50.0 - 18.0 * offset)) * envelope * amplitude * drop.w;\n  }\n\n  vec3 facetWater(vec3 base, vec3 ray, vec3 viewPosition) {\n    vec3 world = cameraPosition + transpose(mat3(viewMatrix)) * viewPosition;\n    vec3 center = uFacetPlane[3].xyz;\n    float travel = (center.y - world.y) / ray.y;\n    if (travel <= 0.0) return base;\n    vec3 hit = world + ray * travel;\n    vec2 local = hit.xz - center.xz;\n    vec2 route = uFacetPedestal.xz - center.xz;\n    float along = clamp(dot(local, route) / dot(route, route), 0.0, 1.0);\n    float fade = 1.0 - smoothstep(1.4, 7.5, length(local - along * route));\n    if (fade <= 0.0) return base;\n\n    vec2 rings = facetWave(hit.xz, uFacetDrops[0]) + facetWave(hit.xz, uFacetDrops[1])\n               + facetWave(hit.xz, uFacetDrops[2]) + facetWave(hit.xz, uFacetDrops[3]);\n    rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));\n    float foot = min(distance(hit, uFacetFeet[0]), distance(hit, uFacetFeet[1]));\n    float freeWater = smoothstep(0.13, 0.38, foot);\n    // Reflector projects local XY; the floor's -90 degree X rotation maps Y to -Z.\n    local += rings * freeWater * 0.32;\n    vec4 projected = uFacetProjection * vec4(local.x, -local.y, 0.0, 1.0);\n    vec2 uv = projected.xy / max(projected.w, 0.0001);\n    vec2 edge = min(uv, 1.0 - uv);\n    float inFrame = smoothstep(0.0, 0.015, min(edge.x, edge.y));\n    float cosine = clamp(dot(-ray, normalize(vec3(rings.x, 1.0, rings.y))), 0.0, 1.0);\n    float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);\n    float path = max(0.0, foot - 0.12);\n    float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);\n    vec4 mirror = textureLod(uFacetWaterMap, uv, 0.85 * smoothstep(0.075, 1.85, path))\n                * (inFrame * strength * exp(-0.27 * path));\n\n    vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uFacetRimColor) * length(rings) * (0.42 + fresnel);\n    float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);\n    vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uFacetRimColor;\n    vec3 water = base * (1.0 - mirror.a - film) + mirror.rgb + sheen + sky * film;\n    return mix(base, water, fade * uFacetOpacity);\n  }\n\n  vec3 facetMirror(vec3 ray, float fresnel, vec3 viewPosition) {\n    float sky = smoothstep(0.025, 0.78, ray.y);\n    vec3 silver = mix(vec3(0.006, 0.012, 0.021), vec3(0.20, 0.255, 0.29), sky);\n\n    float cyan = dot(ray, vec3(-0.901, 0.365, 0.236));\n    float pink = dot(ray, vec3(0.155, 0.450, -0.879));\n    vec3 rims = vec3(0.008, 0.48, 0.56) * smoothstep(0.48, 0.99, cyan)\n              + vec3(0.58, 0.012, 0.20) * smoothstep(0.52, 0.99, pink);\n    silver += rims * smoothstep(0.015, 0.16, ray.y);\n\n    // Long studio panel facing the warm key.\n    float across = abs(dot(ray.xz, vec2(0.868, -0.496)));\n    float along = dot(ray.xz, vec2(0.496, 0.868));\n    float panel = max(across * 1.85, abs(ray.y - 0.73) * 5.5);\n    float key = smoothstep(0.0, 0.38, along) * (1.0 - smoothstep(0.70, 1.16, panel));\n    silver += vec3(0.88, 0.84, 0.75) * key;\n    if (uFacetWaterOn > 0.5 && uFacetOpacity > 0.0 && ray.y < -0.0001) {\n      silver = facetWater(silver, ray, viewPosition);\n    }\n    return silver * (0.78 + 0.22 * fresnel) + vec3(0.055, 0.078, 0.09) * fresnel;\n  }\n\n        uniform int uWireStyle;\n        uniform float uMaxDpr;\n        varying vec3 vBarycentric;\n        varying vec3 vScanViewPosition;\n        varying float vNormY;\n\n        float scanFilament(float d, float width, float pixel) {\n          return (1.0 - smoothstep(width, width + pixel, abs(d))) * width / max(width, pixel);\n        }\n      `).replace("#include <opaque_fragment>",`\n        float wireDistance = plumageWireDistance();\n        float fillDistance = plumageFillDistance();\n        float d = uScan < 0.5 ? wireDistance : fillDistance;\n        float pixel = clamp(fwidth(d), 0.001, 0.035);\n        float scanActive = plumageWireActive();\n        float front = smoothstep(-0.018, 0.028, wireDistance) * scanActive;\n        float envelope = front * (1.0 - smoothstep(0.012, 0.104, fillDistance));\n        float core = scanFilament(d, 0.007, pixel);\n        float halo = 1.0 - smoothstep(0.0, 0.043, abs(d));\n        float wake = smoothstep(0.0, 0.024, d) * (1.0 - smoothstep(0.024, 0.138, d));\n        float tracer = scanFilament(d + 0.036, 0.0025, pixel);\n        ${"low"===r?"if (uMaxDpr > 0.0)":""}\n          tracer += 0.45 * scanFilament(d + 0.061, 0.0015, pixel);\n\n        float gBand = glitchBandMask(vNormY);\n        float fullWire = smoothstep(0.72, 0.95, uGlitch);\n        float glitchWire = max(uGlitch * max(0.35, gBand), fullWire);\n        float combinedEnvelope = max(envelope, glitchWire);\n\n        bool maxDetail = uMaxDpr > 0.0;\n        vec3 bary = maxDetail ? vBarycentric * gl_FragCoord.w : vBarycentric;\n        vec3 bx = dFdx(bary), by = dFdy(bary);\n        vec3 gradient = ${"low"===r?"maxDetail ? sqrt(pow2(bx) + pow2(by)) : abs(bx) + abs(by)":"sqrt(pow2(bx) + pow2(by))"};\n        vec3 altitude = 1.0 / max(gradient, vec3(0.00001));\n        vec3 pixels = bary * altitude;\n        float spacing = min(altitude.x, min(altitude.y, altitude.z));\n        vec3 faceNormal = normalize(cross(dFdx(vScanViewPosition), dFdy(vScanViewPosition)));\n        vec3 incident = normalize(vScanViewPosition);\n        float facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);\n        float contour = 1.0 - smoothstep(0.08, 0.30, facing);\n        float density = mix(smoothstep(1.3, 4.8, spacing), 1.0, max(contour, glitchWire));\n        float edgeDistance = min(pixels.x, min(pixels.y, pixels.z));\n        float line;\n        float bevel = 0.0;\n        vec2 bevelDir = vec2(0.0);\n        if (maxDetail) {\n          // Scale the stroke in CSS pixels, but filter its boundary in device pixels.\n          float radius = max(0.5, (0.43 + 0.16 * contour) * uMaxDpr);\n          float aa = 0.62;\n          line = 1.0 - smoothstep(radius - aa, radius + aa, edgeDistance);\n          if (uWireStyle != 0) {\n            float shoulder = radius + 0.85 * uMaxDpr;\n            vec3 weights = 1.0 - smoothstep(vec3(radius), vec3(shoulder), pixels);\n            vec3 slope = weights * altitude;\n            bevelDir = -vec2(dot(bx, slope), dot(by, slope));\n            bevel = (1.0 - smoothstep(radius, shoulder, edgeDistance)) * density;\n          }\n        } else {\n          line = 1.0 - smoothstep(0.14, 0.9, edgeDistance);\n        }\n        float ink = line * density * combinedEnvelope;\n        float pulse = (core + 0.32 * halo + 0.58 * tracer) * scanActive;\n        float afterglow = wake * (0.26 + 0.38 * line * density) * scanActive;\n        float glitchDark = glitchWire * gBand * 0.45;\n        // Keep the facet opaque until the underlying fill has reached full coverage.\n        float facet = uWireStyle == 0 ? 0.0 : front * (1.0 - smoothstep(0.054, 0.104, fillDistance));\n        diffuseColor.a = clamp(max(facet, max(ink, glitchDark)) + pulse + afterglow, 0.0, 1.0);\n        if (diffuseColor.a < 0.003) discard;\n        vec3 cyan = vec3(0.004, 1.0, 1.0);\n        vec3 magenta = vec3(0.902, 0.0, 0.478);\n        float tint = smoothstep(0.37, 0.68, vScanArrival + (0.32 - vNormY) * 0.65);\n        if (uGlitch > 0.01) tint = step(0.5, fract(tint + floor(uGlitchTime * 22.0) * 0.37));\n        vec3 edgeColor = mix(cyan, magenta, tint);\n        vec3 faceColor = vec3(0.012, 0.015, 0.020);\n        if (uWireStyle == 2) {\n          if (maxDetail) {\n            vec3 tilt = vec3(bevelDir, 0.0);\n            faceNormal = normalize(faceNormal + 0.18 * density * tilt);\n            facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);\n          }\n          vec3 ray = inverseTransformDirection(reflect(incident, faceNormal), viewMatrix);\n          float fresnel = pow(1.0 - facing, 5.0);\n          faceColor = facetMirror(ray, fresnel, vScanViewPosition);\n        } else if (maxDetail && uWireStyle == 1) {\n          float catchLight = saturate(dot(bevelDir, vec2(-0.6, 0.8)));\n          faceColor += edgeColor * bevel * (0.045 + 0.14 * catchLight);\n        }\n        float faceWeight = max(0.0, facet - ink - pulse - afterglow);\n        outgoingLight = (faceColor * faceWeight\n          + edgeColor * ink * (0.86 + contour * 0.4 + glitchWire * 1.5)\n          + cyan * pulse * (1.05 + core * 0.54) + magenta * afterglow * 1.35) / diffuseColor.a;\n        diffuseColor.a *= opacity;\n        #include <opaque_fragment>\n      `)},e.push(f);const g=[],x=[];for(const b of t){if(!b.isSkinnedMesh)continue;const e=new ps.I46(b.geometry,f);e.name=`${b.name}-surface-discovery`,e.skeleton=b.skeleton,e.bindMode=b.bindMode,e.bindMatrix.copy(b.bindMatrix),e.bindMatrixInverse.copy(b.bindMatrixInverse),e.morphTargetInfluences=b.morphTargetInfluences,e.frustumCulled=!1,e.visible=!1,e.renderOrder=b.renderOrder+2,e.layers.mask=b.layers.mask,b.add(e),g.push(e),x.push(b)}const v=()=>{const e=n.value>0&&n.value<1||a.value>.01;for(let t=0;t<g.length;t+=1){const n=g[t],a=x[t];n.visible=e&&a.visible&&a.material!==f}};return{wires:g,uniforms:{uScan:n,uGlitch:a,uGlitchTime:i},setScan:e=>{n.value=Math.max(0,Math.min(1,e)),v()},setGlitch:(e,t=0)=>{a.value=Math.max(0,Math.min(1,e)),i.value=t,v()},setWireStyle:(e="mirror",t=null)=>{m.value="mirror"===e?2:"hidden-line"===e?1:0,f.depthWrite=0!==m.value,function(e,t){const n=e.uFacetWaterOn;n.water=t,n.value=t?1:0,e.uFacetWaterMap.value=t?t.getRenderTarget().texture:null}(p,"mirror"===e?t:null)},dispose:()=>{for(const e of g)e.removeFromParent()}}},Jl=(e,t)=>{const n=e.geometry,{position:a,skinIndex:i,skinWeight:o}=n.attributes,r=e.skeleton.bones.map(({name:e},t)=>({index:t,flight:/^wing_(left|right)_[ps]\d+$/.test(e)||e.startsWith("tail_fan_"),tail:e.startsWith("tail_fan_"),primary:/^wing_(left|right)_p\d+$/.test(e),tailCore:/^tail\d+$/.test(e),covert:/^wing_(left|right)_(scapula|humerus|forearm|hand|alula)$/.test(e),foot:/^(toe_|leg_.*_(bot0|foot))/.test(e),claw:/^toe_.*_1$/.test(e),footBounds:[1/0,-1/0],bounds:[1/0,-1/0,0,1/0]})),s=new Uint16Array(a.count),l=new Float32Array(4*a.count),c=new Float32Array(a.count),d=new Float32Array(3*a.count),u=new Float32Array(2*a.count),h=new Float32Array(3*a.count),p=new Float32Array(3*a.count),m=new ps.Pq0;for(let b=0;b<a.count;b+=1){let n=0;for(let e=1;e<4;e+=1)o.getComponent(b,e)>o.getComponent(b,n)&&(n=e);const d=r[i.getComponent(b,n)];s[b]=d.index;for(let e=0;e<4;e+=1)r[i.getComponent(b,e)].foot&&(c[b]+=o.getComponent(b,e)),r[i.getComponent(b,e)].covert&&(h[3*b]+=o.getComponent(b,e)),r[i.getComponent(b,e)].tailCore&&(h[3*b+1]+=o.getComponent(b,e));(d.flight||d.foot||d.covert)&&(m.fromBufferAttribute(a,b).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[d.index]),d.foot&&(u[2*b]=m.y/t,d.footBounds[0]=Math.min(d.footBounds[0],m.y/t),d.footBounds[1]=Math.max(d.footBounds[1],m.y/t)),(d.flight||d.covert)&&(l[4*b]=m.x/t,l[4*b+1]=m.y/t,d.bounds[0]=Math.min(d.bounds[0],m.x/t),d.bounds[1]=Math.max(d.bounds[1],m.x/t),d.bounds[2]=Math.max(d.bounds[2],m.y/t),d.bounds[3]=Math.min(d.bounds[3],m.y/t)))}let f=0,g=0;const x=r.find(e=>e.tail).index;for(const b of r)b.primary&&(f=Math.max(f,b.bounds[2])),b.tail&&(g=Math.max(g,b.bounds[2]));const v=new Float32Array(a.count);for(let b=0;b<a.count;b+=1){const n=r[s[b]];if((h[3*b+1]>0||n.tail)&&(m.fromBufferAttribute(a,b).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[x]),p[3*b]=m.x/t,p[3*b+1]=Math.max(0,m.y/(t*g)),p[3*b+2]=n.tail?1:h[3*b+1],h[3*b+2]=p[3*b+1]),n.claw&&(u[2*b+1]=Math.max(0,(u[2*b]-n.footBounds[0])/Math.max(n.footBounds[1]-n.footBounds[0],1e-6))),n.flight||n.covert){const e=n.tail||n.covert?.5*(n.bounds[0]+n.bounds[1]):0,t=l[4*b]-e,a=t<0?e-n.bounds[0]:n.bounds[1]-e;l[4*b]=t;const i=n.covert?n.bounds[3]:0;l[4*b+2]=Math.max(0,(l[4*b+1]-i)/Math.max(n.bounds[2]-i,1e-6)),l[4*b+3]=t/Math.max(a,1e-6);const o=n.primary?n.bounds[2]/f:0;d[3*b]=n.tail?.985:n.primary?.9+.1*o:.96,d[3*b+1]=n.tail?.72:n.primary?.58+.14*o:.55,d[3*b+2]=n.tail?.12:n.primary?.23:.17,v[b]=n.flight?1:0}}return n.setAttribute("plumageFlight",new ps.THS(v,1)),n.setAttribute("plumageVane",new ps.THS(l,4)),n.setAttribute("plumageFoot",new ps.THS(c,1)),n.setAttribute("plumageTip",new ps.THS(d,3)),n.setAttribute("plumageFootDetail",new ps.THS(u,2)),n.setAttribute("plumageContour",new ps.THS(h,3)),n.setAttribute("plumageTail",new ps.THS(p,3)),n},ec=(e,t,n,a)=>{const i=new ps.LoY;i.attributes=t.geometry.attributes;const{position:o,plumageFlight:r,plumageFoot:s,plumageContour:l}=i.attributes,c=t.geometry.index,d=c?c.count:o.count,u=[],h=e=>r.getX(e)>.1||s.getX(e)>.2||l.getX(e)>.45||l.getY(e)>.45;for(let f=0;f<d;f+=3){const e=c?c.getX(f):f,t=c?c.getX(f+1):f+1,n=c?c.getX(f+2):f+2;h(e)||h(t)||h(n)||u.push(e,t,n)}i.setIndex(u);const p=new ps.G_z({transparent:!0,depthWrite:!1,fog:!1});p.customProgramCacheKey=()=>"ksm-canary-contour-veil",p.onBeforeCompile=e=>{a(e,n),e.vertexShader=`uniform float uPlumageDetail;\n${e.vertexShader}`.replace("#include <begin_vertex>","\n  #include <begin_vertex>\n  vec3 contourP = (position - uPlumageMin) / uPlumageDepth;\n  vec3 contourFlow = vec3(0.0, -0.46, -0.89);\n  vec3 contourTangent = contourFlow - normal * dot(normal, contourFlow);\n  float contourLift = mix(0.0023, 0.0011, smoothstep(0.75, 0.92, contourP.z));\n  contourLift *= 1.0 - smoothstep(0.02, 0.45, max(plumageContour.x, plumageContour.y));\n  transformed += (normal + contourTangent * 0.62) * contourLift * uPlumageDepth * uPlumageDetail;\n"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`\n        #include <common>\n        ${Zl}\n        uniform vec3 uPlumageExtent;\n        uniform float uPlumageDetail;\n        uniform float uMaxDpr;\n        uniform sampler2D uDownTexture;\n        varying vec3 vPlumagePosition;\n        varying vec3 vPlumageContour;\n      `).replace("#include <color_fragment>","\n  vec3 p = vPlumagePosition;\n  float side = abs(p.x - uPlumageExtent.x * 0.5);\n  vec3 eye = (vec3(side, p.y, p.z) - vec3(0.054, 0.559, 0.887)) * vec3(48.0, 83.0, 83.0);\n  float soft = smoothstep(1.2, 2.3, dot(eye, eye)) * (1.0 - smoothstep(0.914, 0.926, p.z));\n  soft *= 1.0 - smoothstep(0.02, 0.45, max(vPlumageContour.x, vPlumageContour.y));\n  float facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));\n  float rim = (0.32 + 0.68 * smoothstep(0.0, 0.10, facing))\n    * (1.0 - smoothstep(0.09, 0.32, facing));\n  float reveal = plumageReveal(plumageFillDistance());\n  float veil = rim * soft * reveal * uPlumageDetail * (1.0 - smoothstep(0.0, 0.35, uGlitch));\n\n  // Keep the photograph elongated along the same neck-to-back sweep as the lifted tips.\n  vec2 uv = vec2(0.89 * p.y - 0.46 * p.z + 0.62 * p.x, -0.89 * p.z - 0.46 * p.y);\n  uv = uv * vec2(6.8, 1.65) + vec2(0.35, 0.17);\n  vec2 dx = dFdx(uv), dy = dFdy(uv);\n  // Measure scale along the silhouette, not across its foreshortened surface.\n  vec3 px = dFdx(p), py = dFdy(p);\n  vec3 area = cross(px, py);\n  float footprint = dot(area, area) / max(dot(px, px) + dot(py, py), 1e-12);\n  float resolved = 1.0 - smoothstep(0.000001, 0.000016, footprint);\n  veil *= resolved;\n  if (veil < 0.004) discard;\n  float fibers = textureGrad(uDownTexture, uv, dx, dy).r;\n  float contrast = resolved * (1.0 - smoothstep(0.0004, 0.0036, dot(dx, dx) + dot(dy, dy)));\n  float coverage = mix(0.075, 0.025 + 0.17 * smoothstep(0.43, 0.64, fibers), contrast);\n  if (uMaxDpr > 0.0) {\n    // Break the veil into narrow tufts. The broad texture groups the finer\n    // hairs; both fall back to their average at grazing angles.\n    vec2 stretch = vec2(2.7, 0.78);\n    float tufts = textureGrad(uDownTexture, uv * stretch, dx * stretch, dy * stretch).r;\n    float strand = smoothstep(0.45, 0.59, mix(fibers, tufts, 0.62));\n    coverage = mix(0.085, 0.01 + 0.29 * strand * strand, contrast);\n  }\n  diffuseColor.a *= veil * coverage;\n  diffuseColor.rgb *= mix(vec3(0.99, 0.80, 0.23), vec3(1.0, 0.74, 0.045), smoothstep(0.26, 0.51, p.y));\n")};const m=new ps.I46(i,p);return m.name="contour-plumage-1",m.skeleton=t.skeleton,m.bindMatrix.copy(t.bindMatrix),m.bindMatrixInverse.copy(t.bindMatrixInverse),m.bindMode=t.bindMode,m.frustumCulled=!1,m.renderOrder=t.renderOrder+1,t.add(m),e.push(i,p),m},tc=(e,t)=>{Object.assign(e.uniforms,t),e.vertexShader=`\n    uniform vec3 uPlumageMin;\n    uniform float uPlumageDepth;\n    uniform float uGlitch;\n    uniform float uGlitchTime;\n    attribute float scanArrival;\n    attribute float plumageFlight;\n    attribute vec4 plumageVane;\n    attribute float plumageFoot;\n    attribute vec2 plumageFootDetail;\n    attribute vec3 plumageTip;\n    attribute vec3 plumageContour;\n    attribute vec3 plumageTail;\n    varying float vScanArrival;\n    varying vec3 vPlumagePosition;\n    varying vec3 vPlumageNormal;\n    varying float vPlumageFlight;\n    varying vec4 vPlumageVane;\n    varying float vPlumageFoot;\n    varying vec2 vPlumageFootDetail;\n    varying vec3 vPlumageTip;\n    varying vec3 vPlumageContour;\n    varying vec3 vPlumageTail;\n    ${e.vertexShader}\n  `.replace("#include <begin_vertex>","\n    #include <begin_vertex>\n    if (uGlitch > 0.001) {\n      float gNormY = (position.y - uPlumageMin.y) / max(uPlumageDepth, 0.001);\n      float gTick = floor(uGlitchTime * 28.0);\n      float gBand = floor(gNormY * 11.0 + gTick * 0.43);\n      float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);\n      float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uPlumageDepth * 0.07;\n      transformed.x += gShift;\n    }\n  ").replace("#include <skinning_vertex>","\n    vPlumagePosition = (position - uPlumageMin) / uPlumageDepth;\n    vPlumageNormal = normal;\n    vPlumageFlight = plumageFlight;\n    vPlumageVane = plumageVane;\n    vPlumageFoot = plumageFoot;\n    vPlumageFootDetail = plumageFootDetail;\n    vPlumageTip = plumageTip;\n    vPlumageContour = plumageContour;\n    vPlumageTail = plumageTail;\n    #include <skinning_vertex>\n    vScanArrival = scanArrival;\n  ")};function nc(e,t){const n=e.geometry,{skinIndex:a,skinWeight:i}=n.attributes,{bones:o,boneInverses:r}=e.skeleton,s=o.map(e=>e.name.startsWith("tail_fan_")),l=o.findIndex(e=>"tail0"===e.name),{position:c,normal:d}=t.attributes,u=function(e,t){const n=new ps.Pq0,a=new Map,i=(e,t,n)=>131072*(131072*e+t)+n,o=1e4;for(let s=0;s<e.geometry.attributes.position.count;s+=1)e.getVertexPosition(s,n).applyMatrix4(e.matrixWorld).multiplyScalar(o).round(),a.set(i(n.x,n.y,n.z),s);const r=new Int32Array(t.count).fill(-1);for(let s=0;s<t.count;s+=1){const e=Math.floor(t.getX(s)*o),n=Math.floor(-t.getZ(s)*o),l=Math.floor(t.getY(s)*o);for(let t=0;t<8;t+=1){const o=a.get(i(e+(1&t),n+(t>>1&1),l+(t>>2)));if(void 0!==o){r[s]=o;break}}}return r}(e,c),h=[];for(let j=0;j<t.index.count;j+=3){const e=t.index.getX(j),n=t.index.getX(j+1),a=t.index.getX(j+2);(u[e]<0||u[n]<0||u[a]<0)&&h.push(e,n,a)}const p=new ps.LoY,m=h.length+n.index.count;for(const[j,k]of Object.entries(n.attributes)){const e=new k.array.constructor(m*k.itemSize);p.setAttribute(j,new ps.THS(e,k.itemSize,k.normalized))}const f=p.attributes;function g(e,t){f.position.copyAt(e,n.attributes.position,t),f.normal.copyAt(e,n.attributes.normal,t),f.skinIndex.copyAt(e,a,t),f.skinWeight.copyAt(e,i,t)}const x=(new ps.kn4).multiplyMatrices(o[l].matrixWorld,r[l]).multiply(e.bindMatrix).invert().multiply((new ps.kn4).makeRotationX(Math.PI/2)),v=new ps.Pq0;for(let j=0;j<h.length;j+=1){const e=h[j];u[e]>=0?g(j,u[e]):(v.fromBufferAttribute(c,e).applyMatrix4(x),f.position.setXYZ(j,v.x,v.y,v.z),v.fromBufferAttribute(d,e).transformDirection(x),f.normal.setXYZ(j,v.x,v.y,v.z),f.skinIndex.setX(j,l),f.skinWeight.setX(j,1))}const b=e=>{for(let t=0;t<4;t+=1)if(s[a.getComponent(e,t)]&&i.getComponent(e,t)>0)return!0;return!1};let y=h.length,w=m;for(let j=0;j<n.index.count;j+=3){const e=n.index.getX(j),t=n.index.getX(j+1),a=n.index.getX(j+2),i=b(e)||b(t)||b(a);i&&(w-=3);const o=i?w:y;g(o,e),g(o+1,t),g(o+2,a),i||(y+=3)}return p.setDrawRange(0,y),p.userData.restRange={start:0,count:y},p.userData.flightRange={start:h.length,count:n.index.count},p}const ac=["none","idle","walk","hop","takeoff"],ic=["flap","glide","bound","bank_left","bank_right","land"],oc=["idle","walk","hop"],rc=["flap","glide","bound"],sc={takeoff:"flap",land:"idle"};function lc(e){return oc.includes(e)?"ground":rc.includes(e)?"flight":"takeoff"===e?"takeoff":"landing"}function cc(e,t){const n=lc(t);return"ground"===n?ac.includes(e):"flight"===n&&ic.includes(e)}function dc(e,t){return sc[e]===t?t:e}const uc=1e4;function hc(e,t,n){const a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)}const pc="/static/canary.glb",mc=.4,fc=Math.PI/2,gc={paper:{fill:"#ffffff",line:"#030305",node:"#050505"},blueprint:{fill:"#06132b",line:"#01ffff",node:"#ffffff"},neon:{fill:"#050505",line:"#e6007a",node:"#01ffff"}},xc={fine:[1,1],bold:[1.9,1],none:[1,0]};function vc(e){return Math.max(0,Math.min(1,e))}const bc=.01;function yc(e,t){const n=e.attributes.position,a=function(e){const t=e.attributes.position,n=e.index,a=n?n.count:t.count,i=e=>{const a=n?n.getX(e):e;return[t.getX(a)*mc,-t.getZ(a)*mc,t.getY(a)*mc]};let o=1/0,r=1/0,s=-1/0,l=-1/0;for(let h=0;h<t.count;h+=1){const e=-t.getZ(h)*mc,n=t.getY(h)*mc;o=Math.min(o,n),s=Math.max(s,n),r=Math.min(r,e),l=Math.max(l,e)}const c=Math.ceil((s-o)/bc)+1,d=Math.ceil((l-r)/bc)+1,u=new Float32Array(c*d).fill(1/0);for(let h=0;h+2<a;h+=3){const[e,t,n]=i(h),[a,s,l]=i(h+1),[p,m,f]=i(h+2),g=(l-n)*(m-t)-(f-n)*(s-t);if(Math.abs(g)<1e-12)continue;const x=Math.max(0,Math.floor((Math.min(n,l,f)-o)/bc)),v=Math.min(c-1,Math.ceil((Math.max(n,l,f)-o)/bc)),b=Math.max(0,Math.floor((Math.min(t,s,m)-r)/bc)),y=Math.min(d-1,Math.ceil((Math.max(t,s,m)-r)/bc));for(let i=b;i<=y;i+=1){const d=r+i*bc;for(let r=x;r<=v;r+=1){const h=o+r*bc,x=((l-h)*(m-d)-(f-h)*(s-d))/g,v=((f-h)*(t-d)-(n-h)*(m-d))/g,b=1-x-v;if(x<-1e-4||v<-1e-4||b<-1e-4)continue;const y=x*e+v*a+b*p,w=i*c+r;y<u[w]&&(u[w]=y)}}}return(e,t,n)=>{const a=Math.round((n-o)/bc),i=Math.round((t-r)/bc);for(let o=Math.max(0,i-1);o<=Math.min(d-1,i+1);o+=1)for(let t=Math.max(0,a-1);t<=Math.min(c-1,a+1);t+=1)if(u[o*c+t]<e-.02)return!1;return!0}}(e),i=[],o=new Set;for(let c=0;c<n.count;c+=1){const e=n.getX(c)*mc,t=-n.getZ(c)*mc,r=n.getY(c)*mc,s=`${Math.round(140*t)},${Math.round(140*r)}`;!o.has(s)&&a(e,t,r)&&(o.add(s),i.push({index:c,wx:e,wy:t,wz:r}))}if(i.sort((e,t)=>e.wz-t.wz||e.wy-t.wy),i.length<=t)return i.map(e=>[e.wx-.008,e.wy,e.wz]);const r=[],s=new Float32Array(i.length).fill(1/0);let l=Math.floor(.5*i.length);for(let c=0;c<t;c+=1){const e=i[l];r.push([e.wx-.008,e.wy,e.wz]),s[l]=-1;let t=0,n=-1;for(let a=0;a<i.length;a+=1){if(s[a]<0)continue;const o=i[a],r=(o.wy-e.wy)*(o.wy-e.wy)+(o.wz-e.wz)*(o.wz-e.wz);r<s[a]&&(s[a]=r),s[a]>n&&(n=s[a],t=a)}l=t}return r}function wc({stageRef:e}){const{nodes:t}=(0,ls.p)(pc,!1),n=(0,a.useRef)(null),i=(0,a.useMemo)(()=>function(e){const t=e.index?e.toNonIndexed():e.clone();t.computeVertexNormals(),t.computeBoundingBox();const n=t.attributes.position,a=n.count,i=new Float32Array(3*a),o=new Float32Array(a),r=new Float32Array(a),{min:s,max:l}=t.boundingBox,c=(new ps.Pq0).subVectors(l,s),d=Math.max(c.y,.001),u=[new ps.Pq0(0,.92*l.y,.7*s.z),new ps.Pq0(.3*-c.x,s.y+.55*c.y,s.z+.45*c.z),new ps.Pq0(.3*c.x,s.y+.55*c.y,s.z+.45*c.z),new ps.Pq0(0,s.y+.2*c.y,s.z+.5*c.z)],h=new ps.Pq0;let p=1/0,m=-1/0;for(let g=0;g<a;g+=1){i[3*g+g%3]=1,h.fromBufferAttribute(n,g);let e=1/0;for(let n=0;n<u.length;n+=1)e=Math.min(e,h.distanceTo(u[n])/d+.04*n);const t=Math.sin(h.x/d*22+h.y/d*17)*Math.cos(h.z/d*19-h.y/d*11)*.025;o[g]=e+t,p=Math.min(p,o[g]),m=Math.max(m,o[g]);const a=(h.x-s.x)/d,l=(h.y-s.y)/d,c=(h.z-s.z)/d;r[g]=.5+.5*Math.sin(19*a+13*l)*Math.cos(15*c-8*l)}const f=Math.max(m-p,.001);for(let g=0;g<a;g+=1)o[g]=.06+(o[g]-p)/f*.76;return t.setAttribute("barycentric",new ps.THS(i,3)),t.setAttribute("scanArrival",new ps.THS(o,1)),t.setAttribute("scanTint",new ps.THS(r,1)),t}(t.canary.geometry),[t.canary.geometry]),o=(0,a.useMemo)(()=>new ps.BKk({uniforms:{uReveal:{value:0},uOpacity:{value:1},uFill:{value:new ps.Q1f(gc.paper.fill)},uLine:{value:new ps.Q1f(gc.paper.line)},uLines:{value:new ps.I9Y(1,1)}},vertexShader:"\n  attribute vec3 barycentric;\n  attribute float scanArrival;\n  attribute float scanTint;\n  varying vec3 vBarycentric;\n  varying float vScanArrival;\n  varying float vScanTint;\n  varying vec3 vViewPos;\n\n  void main() {\n    vBarycentric = barycentric;\n    vScanArrival = scanArrival;\n    vScanTint = scanTint;\n    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n    vViewPos = mvPosition.xyz;\n    gl_Position = projectionMatrix * mvPosition;\n  }\n",fragmentShader:"\n  uniform float uReveal;\n  uniform float uOpacity;\n  uniform vec3 uFill;\n  uniform vec3 uLine;\n  uniform vec2 uLines;\n  varying vec3 vBarycentric;\n  varying float vScanArrival;\n  varying float vScanTint;\n  varying vec3 vViewPos;\n\n  void main() {\n    if (uOpacity <= 0.003) discard;\n\n    float sweep = uReveal * 1.15;\n    float dist = sweep - vScanArrival;\n\n    // Behind the scan wave the solid 2D white surface dissolves cleanly away.\n    float dissolved = smoothstep(0.02, 0.12, dist);\n    if (uReveal > 0.001 && dissolved > 0.99) discard;\n\n    // Anti-aliased screen-space barycentric polygon lines (adapted from cinematicScan.js).\n    vec3 grad = sqrt(dFdx(vBarycentric) * dFdx(vBarycentric) + dFdy(vBarycentric) * dFdy(vBarycentric));\n    vec3 altitude = 1.0 / max(grad, vec3(0.00001));\n    vec3 pixels = vBarycentric * altitude;\n    float spacing = min(altitude.x, min(altitude.y, altitude.z));\n\n    vec3 faceNormal = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));\n    float facing = abs(dot(faceNormal, normalize(vViewPos)));\n    float contour = 1.0 - smoothstep(0.06, 0.26, facing);\n\n    // Thin dense micro-triangles (claws/beak tip) so the white canary stays crisp and graphic.\n    float density = mix(smoothstep(2.0, 5.8, spacing), 0.78, contour);\n    float edgeDist = min(pixels.x, min(pixels.y, pixels.z));\n    float line = (1.0 - smoothstep(0.38 * uLines.x, 1.25 * uLines.x, edgeDist)) * density * uLines.y;\n\n    // Palette fill with crisp polygon lines (white and black by default).\n    vec3 baseColor = mix(uFill, uLine, line * 0.96);\n\n    // Glowing cyan/magenta scan front during 2D <-> 3D transition.\n    float scanActive = smoothstep(0.0, 0.05, uReveal) * (1.0 - smoothstep(0.92, 1.0, uReveal));\n    float front = exp(-(dist * dist) / (0.065 * 0.065)) * scanActive;\n    vec3 cyan = vec3(0.004, 1.0, 1.0);\n    vec3 magenta = vec3(0.902, 0.0, 0.478);\n    vec3 frontColor = mix(cyan, magenta, step(0.5, vScanTint));\n\n    vec3 color = mix(baseColor, frontColor * 1.35, clamp(front * (0.45 + line * 0.85), 0.0, 1.0));\n    float alpha = (1.0 - dissolved) * uOpacity;\n    alpha = max(alpha, front * (0.35 + line * 0.65) * uOpacity);\n    if (alpha < 0.005) discard;\n\n    gl_FragColor = vec4(color, alpha);\n    #include <colorspace_fragment>\n  }\n",transparent:!0,depthWrite:!0,side:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),[]);return(0,a.useLayoutEffect)(()=>{n.current.layers.enable(1)},[]),(0,a.useEffect)(()=>()=>{i.dispose(),o.dispose()},[i,o]),(0,hs.F)(()=>{const t=e.current,a=n.current;if(!a)return;const{uniforms:i}=o,r=gc[t.look.palette2d];i.uReveal.value=t.polyReveal,i.uOpacity.value=t.polyOpacity,i.uFill.value.set(r.fill),i.uLine.value.set(r.line),i.uLines.value.fromArray(xc[t.look.lines2d]),a.visible=t.polyOpacity>.005&&t.polyReveal<.995}),(0,M.jsx)("group",{scale:mc,rotation:[fc,0,0],children:(0,M.jsx)("mesh",{ref:n,geometry:i,material:o,renderOrder:13})})}const jc=new ps.Q1f,kc=new ps.Q1f("#ffffff"),Ac=new ps.Q1f(gs.magenta);function Mc({nodesData:e=[],selectedNodeId:t,onNodeSelect:n,onNodeHover:i,gesture:o,stageRef:r,config:s}){const{nodes:l}=(0,ls.p)(pc,!1),{camera:c,gl:d}=(0,hs.D)(),u=(0,a.useRef)(null),h=l.canary?.geometry??null,p=h?.attributes?.position??null,m=p?.count??0,f=m?e.length:0,g=(0,a.useMemo)(()=>new Array(f),[f]),x=s.nodeScale??.12,v=ps.cj9.lerp(ps.cj9.lerp(x,1,x),1,x),b=1.15*v,{positions2d:y,positions3d:w}=(0,a.useMemo)(()=>{if(!p||!f)return{positions2d:[],positions3d:[]};const e=s.nodeSigns??[1,1,-1],t=function(e,t,n=[1,1,-1]){const a=e.attributes.position,i=a.count;if(!i||t<=0)return[];const o=new Float64Array(i),r=e.index,s=r?r.count:i;for(let C=0;C+2<s;C+=3){const e=r?r.getX(C):C,t=r?r.getX(C+1):C+1,n=r?r.getX(C+2):C+2,i=a.getX(t)-a.getX(e),s=a.getY(t)-a.getY(e),l=a.getZ(t)-a.getZ(e),c=a.getX(n)-a.getX(e),d=a.getY(n)-a.getY(e),u=a.getZ(n)-a.getZ(e),h=s*u-l*d,p=l*c-i*u,m=i*d-s*c,f=Math.sqrt(h*h+p*p+m*m)/6;o[e]+=f,o[t]+=f,o[n]+=f}const l=new Map,c=[],d=[],u=[],h=[],p=[];for(let C=0;C<i;C+=1){const e=a.getX(C),t=a.getY(C),n=a.getZ(C),i=`${Math.round(e*uc)},${Math.round(t*uc)},${Math.round(n*uc)}`,r=l.get(i);void 0===r?(l.set(i,c.length),c.push(C),d.push(e),u.push(t),h.push(n),p.push(o[C])):p[r]+=o[C]}const m=c.length;let f=1/0,g=-1/0,x=0;for(let C=0;C<m;C+=1){const e=h[C]*n[2];e<f&&(f=e),e>g&&(g=e),x+=p[C]}const v=g-f||1,b=x/m||1,y=new Float64Array(m);let w=0,j=-1/0;for(let C=0;C<m;C+=1){const e=(h[C]*n[2]-f)/v,t=(.04+.96*hc(.1,.24,e))*Math.max(.3,Math.min(1,Math.sqrt(p[C]/b)));y[C]=t*t;const a=t-Math.abs(e-.5)-Math.abs(d[C])/v;a>j&&(j=a,w=C)}const k=Math.min(t,m),A=new Array(k),M=new Float64Array(m).fill(1/0);let S=w;for(let C=0;C<k;C+=1){A[C]=c[S],M[S]=-1;const e=d[S],t=u[S],n=h[S];let a=-1,i=-1;for(let o=0;o<m;o+=1){if(M[o]<0)continue;const r=d[o]-e,s=u[o]-t,l=h[o]-n,c=r*r+s*s+l*l;c<M[o]&&(M[o]=c);const p=M[o]*y[o];p>i&&(i=p,a=o)}S=a}return A}(h,f,e),n=t.map(t=>[p.getX(t)*e[0]*mc,p.getZ(t)*e[2]*mc,p.getY(t)*e[1]*mc]);return{positions2d:yc(h,f),positions3d:n}},[h,p,m,f,s.nodeSigns]);(0,hs.F)(({clock:e})=>{const n=r.current,a=u.current,i=vc(n.nodesOpacity);if(a.visible=f>0&&i>.01,!a.visible)return;const o=vc(n.node3dBlend),s=b+(v-b)*o;jc.set(gc[n.look.palette2d].node).lerp(kc,o),a.material.depthTest=o>.5;const l=a.instanceMatrix.array;for(let r=0;r<f;r++){const{position:c,name:d,userData:u}=g[r],h=w[r%w.length];if(n.rigShowcase)n.sampleRigNode(h,c);else{const e=y[r%y.length];c.set(e[0]+(h[0]-e[0])*o,e[1]+(h[1]-e[1])*o,e[2]+(h[2]-e[2])*o)}const p=t===d,m=p?1.65+.22*Math.sin(4*e.getElapsedTime()):u.hovered?1.85:1,f=16*r;l[f]=l[f+5]=l[f+10]=s*m*i,l[f+12]=c.x,l[f+13]=c.y,l[f+14]=c.z;const x=p||u.hovered,v=x?Ac:jc;u.color?u.color.lerp(v,x?.85:.25):u.color=v.clone(),a.setColorAt(r,u.color)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0});const j=(0,a.useMemo)(()=>new ps.Gu$(.14,8,8),[]),k=(0,a.useMemo)(()=>new ps.V9B({visible:!1}),[]);return(0,a.useEffect)(()=>()=>{j.dispose(),k.dispose()},[j,k]),(0,a.useEffect)(()=>{const e=new ps.Pq0,t=()=>{if(!r.current.canaryInteractive||!u.current.visible)return[];const t=d.domElement.getBoundingClientRect(),n=[];return c.updateMatrixWorld(),g.forEach(a=>{if(a.getWorldPosition(e),e.project(c),e.z<-1||e.z>1||Math.abs(e.x)>1||Math.abs(e.y)>1)return;const i=t.left+(e.x+1)*t.width/2,o=t.top+(1-e.y)*t.height/2;i>=0&&i<=window.innerWidth&&o>=0&&o<=window.innerHeight&&n.push({hash:a.name,x:i,y:o})}),n};return r.current.getCanaryNodes=t,()=>{r.current.getCanaryNodes===t&&(r.current.getCanaryNodes=null)}},[c,d,g,r]),(0,M.jsxs)("instancedMesh",{ref:u,args:[void 0,void 0,f],renderOrder:14,children:[(0,M.jsx)("meshBasicMaterial",{transparent:!0,toneMapped:!1}),(0,M.jsx)("sphereGeometry",{args:[.04,14,14]}),f>0&&e.map(({hash:e},t)=>(0,M.jsx)("mesh",{ref:e=>{g[t]=e},name:e,geometry:j,material:k,scale:b,onPointerOver:t=>{r.current.canaryInteractive&&"mouse"===t.pointerType&&!o.pointers.size&&(t.stopPropagation(),t.object.userData.hovered=!0,i?.(e))},onPointerOut:e=>{"mouse"===e.pointerType&&(e.object.userData.hovered=!1,r.current.canaryInteractive&&i?.(null))},onPointerUp:t=>{r.current.canaryInteractive&&(t.stopPropagation(),o.isTap(t)&&(o.hit=!0,n?.(e)))}},e))]},f)}const Sc="/static/canary-rigged.glb",Cc="/static/canary-down.webp",Pc=.146595744680851,$c=Math.atan2(nl.x,nl.z),zc=new ps.Pq0(0,1,0),Ic=new ps.Pq0(1,0,0),Fc=new ps.Pq0(0,0,1),Nc=["flap","glide","bound"];function Tc(e){return Math.max(0,Math.min(1,e))}function Lc(e,t,n){const a=Tc((n-e)/(t-e));return a*a*(3-2*a)}function Dc(e,t,n){return e+(t-e)*n}function _c(e){const t="takeoff"===e.name,{crossover:n,touchdown:a}=e.userData,i=t?.1:n-a,o=e.tracks.find(e=>"wing_left_humerus.scale"===e.name);e.tracks=e.tracks.map(e=>{const a=e.name.startsWith("legacy_wing_");if(!e.name.endsWith(".scale")||!a&&!/^wing_(left|right)_(humerus|scapula)\./.test(e.name))return e;const r=e.name.endsWith("_scapula.scale"),s=e.clone();for(let l=0;l<s.times.length;l++){const e=Lc(n-i,n+i,s.times[l]),c=Dc(.001,1,t===a?1-e:e),d=3*l;if(r){const e=c/o.values[d];for(let t=0;t<3;t++)s.values[d+t]*=e}else s.values.fill(c,d,d+3)}return s})}function Ec(e,t,n,a){const i=window.matchMedia?.("(pointer: coarse)").matches&&Math.min(window.screen.width,window.screen.height)<768,o=t.capabilities.maxTextureSize<4096||i?"low":"high",r=new ps.YJl,s=new ps.YJl,l=[],c=new Set,d=[],u=(0,Cl.o8)(e.scene),h=(e=>{const t=e.parser?.json?.animations||[];return e.animations.forEach((e,n)=>{const a=t[n];!a||a.name&&a.name!==e.name||a.extras&&"object"===typeof a.extras&&Object.assign(e.userData,a.extras)}),e.animations})({parser:e.parser,animations:e.animations.map(e=>{const t=new ps.tz3(e.name,e.duration,e.tracks,e.blendMode);return t.userData={...e.userData},t})});for(const E of h)"takeoff"!==E.name&&"land"!==E.name||_c(E);const p=new El(u,h,{initial:"idle",cruise:!1});p.freeze(0),u.updateMatrixWorld(!0),n.computeBoundingBox();const m=n.boundingBox.max.y-n.boundingBox.min.y,f=.4*m,g={value:1},x={value:0},v={value:0},b={value:0};u.traverse(e=>{e.isMesh&&(e.frustumCulled=!1,e.castShadow=!0,e.layers.enable(1),e.renderOrder=10,e.skeleton&&c.add(e.skeleton),e.isSkinnedMesh&&(e.geometry=((e,t)=>{const n=nc(e,t),{position:a,normal:i,skinIndex:o,skinWeight:r}=n.attributes;n.boundingBox||n.computeBoundingBox();const{min:s,max:l}=n.boundingBox,c=l.z-s.z,d=1e6/c,u=new Uint32Array(a.count),h=new Map;let p=0;const m=e.skeleton.bones.map(({name:e})=>/^wing_(left|right)_[ps]\d+$/.test(e)||e.startsWith("tail_fan_")),f=e.skeleton.bones.map(({name:e})=>/^(toe_|leg_.*_(bot0|foot))/.test(e));for(let w=0;w<a.count;w+=1){let e=0,t=0;for(let a=0;a<4;a+=1)r.getComponent(w,a)>r.getComponent(w,e)&&(e=a),f[o.getComponent(w,a)]&&(t+=r.getComponent(w,a));const n=o.getComponent(w,e),g=(a.getX(w)-s.x)/c,x=(a.getY(w)-s.y)/c,v=(a.getZ(w)-s.z)/c,b=Math.hypot(48*(Math.abs(g-(l.x-s.x)/c*.5)-.054),83*(x-.559),83*(v-.887));if(t>.35||v>.925||b<1.15){u[w]=p++;continue}const y=`${Math.round(a.getX(w)*d)},${Math.round(a.getY(w)*d)},${Math.round(a.getZ(w)*d)},${m[n]?n:-1}`;let j=h.get(y);j||(j=[],h.set(y,j));let k=j.find(({vertex:e})=>!m[n]||i.getX(e)*i.getX(w)+i.getY(e)*i.getY(w)+i.getZ(e)*i.getZ(w)>0);k||(k={vertex:w,group:p++},j.push(k)),u[w]=k.group}const g=new Float32Array(3*p),x=new Uint8Array(3*a.count),v=new ps.Pq0,b=new ps.Pq0,y=new ps.Pq0;for(let w=0;w<a.count;w+=3){v.fromBufferAttribute(a,w),b.fromBufferAttribute(a,w+1).sub(v),y.fromBufferAttribute(a,w+2).sub(v);const e=b.cross(y);for(let t=0;t<3;t+=1){const n=w+t;x[3*n+t]=1;const a=3*u[n];g[a]+=e.x,g[a+1]+=e.y,g[a+2]+=e.z}}for(let w=0;w<g.length;w+=3)v.fromArray(g,w).normalize().toArray(g,w);for(let w=0;w<a.count;w+=1)v.fromArray(g,3*u[w]),v.lengthSq()>0&&i.setXYZ(w,v.x,v.y,v.z);return n.setAttribute("scanCoarseBarycentric",new ps.THS(x,3)),n})(e,n),l.push(e.geometry)),d.push(e))});const y=((e,t,{quality:n="high",uMaxDpr:a={value:0},downTexture:i,surfaceFill:o={value:.7},uScan:r,uGlitch:s,uGlitchTime:l}={})=>{const c=new ps.NRn;for(const v of t)v.geometry.boundingBox||v.geometry.computeBoundingBox(),c.union(v.geometry.userData.plumageBounds||v.geometry.boundingBox);const d=c.getSize(new ps.Pq0),u={uScan:r,uGlitch:s,uGlitchTime:l,uMaxDpr:a,uBlink:{value:0},uSurfaceFill:o,uPlumageDetail:{value:1}},h={...u,uDownTexture:{value:i},uPlumageMin:{value:c.min},uPlumageDepth:{value:d.z},uPlumageExtent:{value:d.clone().multiplyScalar(1/d.z)}},p=e=>{tc(e,h),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`\n        #include <lights_pars_begin>\n        ${Zl}\n        \n  uniform float uSurfaceFill;\n  uniform float uBlink;\n  uniform vec3 uPlumageExtent;\n  varying vec3 vPlumagePosition;\n  varying vec3 vPlumageNormal;\n  varying float vPlumageFlight;\n  varying vec4 vPlumageVane;\n  varying float vPlumageFoot;\n  varying vec2 vPlumageFootDetail;\n  varying vec3 vPlumageTip;\n  varying vec3 vPlumageContour;\n  varying vec3 vPlumageTail;\n  uniform sampler2D uDownTexture;\n  uniform float uPlumageDetail;\n  uniform float uMaxDpr;\n  \n  float downFiber(vec2 uv) {\n    #ifndef PLUMAGE_LOW\n      if (uMaxDpr > 0.0) {\n        // Split elongated footprints along the longer screen axis so the\n        // receding flank keeps its transverse detail without a negative mip bias.\n        vec2 dx = dFdx(uv), dy = dFdy(uv);\n        float xx = dot(dx, dx), yy = dot(dy, dy);\n        float ratio = min(xx, yy) / max(max(xx, yy), 1e-12);\n        if (ratio < 0.64) {\n          vec2 major = xx > yy ? dx : dy;\n          vec2 minor = xx > yy ? dy : dx;\n          float spread = 0.5 * (1.0 - smoothstep(0.25, 0.64, ratio));\n          vec2 offset = 0.5 * spread * major;\n          major *= 1.0 - spread;\n          float a = textureGrad(uDownTexture, uv - offset, major, minor).r;\n          float b = textureGrad(uDownTexture, uv + offset, major, minor).r;\n          return clamp((0.5 * (a + b) - 0.515) * 12.0, -2.4, 2.0);\n        }\n        return clamp((textureGrad(uDownTexture, uv, dx, dy).r - 0.515) * 12.0, -2.4, 2.0);\n      }\n    #endif\n    return clamp((texture2D(uDownTexture, uv).r - 0.515) * 12.0, -2.4, 2.0);\n  }\n\n  void shadeDown(inout vec3 color, inout float height) {\n    vec3 p = vPlumagePosition;\n    float x = p.x - 0.5 * uPlumageExtent.x;\n    float side = abs(x);\n    float sweep = 0.53 - p.z;\n    float folded = smoothstep(0.085, 0.112, side)\n      * (1.0 - smoothstep(0.145, 0.20, abs(sweep)))\n      * (1.0 - smoothstep(0.065, 0.12, abs(p.y - 0.35 + 0.30 * sweep)));\n    float covert = max(folded, smoothstep(0.08, 0.88, vPlumageContour.x));\n    vec2 face = p.zy - vec2(0.887, 0.559);\n    float cheek = 1.0 - smoothstep(0.012, 0.065, length(face + vec2(0.026, 0.026)));\n    float belly = 1.0 - smoothstep(0.245, 0.41, p.y + 0.42 * side - 0.21 * (p.z - 0.58));\n    float mantle = (1.0 - smoothstep(0.68, 0.86, p.z)) * smoothstep(0.29, 0.46, p.y);\n    float crown = smoothstep(0.48, 0.60, p.y) * smoothstep(0.69, 0.84, p.z);\n    color = mix(vec3(0.99, 0.755, 0.022), vec3(0.88, 0.565, 0.016), mantle);\n    color = mix(color, vec3(1.0, 0.825, 0.065), crown);\n    color = mix(color, vec3(1.0, 0.89, 0.24), max(belly, cheek * 0.46));\n    color = mix(color, vec3(0.90, 0.65, 0.045), covert * 0.68);\n    #ifdef PLUMAGE_LOW\n      vec2 uv = vec2(x + 0.84 * p.y - 0.4 * p.z, p.z + 0.54 * p.y - 1.5 * x * x);\n      float fiber = downFiber(uv * vec2(4.2, 2.7)) * uPlumageDetail;\n      color *= 1.0 + vec3(0.068, 0.095, 0.11) * fiber;\n      height = 0.0;\n    #else\n      // The photograph's overlapping tips point toward decreasing V. Fan them\n      // out below the throat and turn them back over the crown toward the nape.\n      float throat = max(face.y + 0.13, 0.0);\n      float brow = max(face.x + 0.16, 0.0);\n      vec2 groom = face + vec2(brow * brow, throat * throat) * 2.4;\n      vec2 breast = vec2(x * (1.0 + 0.68 * face.y + 1.6 * throat),\n                         groom.x + groom.y * (0.84 - 0.58 * crown) - 2.8 * x * x);\n      vec2 flank = vec2(groom.y - 0.46 * groom.x - 0.44 * groom.x * groom.x,\n                        groom.x + 0.47 * groom.y - 0.68 * groom.y * groom.y);\n      vec2 wing = vec2(p.y - 0.35 + 0.32 * sweep + 0.70 * sweep * sweep + 0.55 * side,\n                       sweep + 0.76 * side - 0.30 * p.y);\n\n      float lateral = smoothstep(0.28, 0.86, abs(vPlumageNormal.x));\n      float front = downFiber(breast * vec2(3.75, 2.85) + vec2(0.66, 0.18));\n      float outer = downFiber(flank * vec2(3.65, 2.8) + vec2(0.47, 0.32));\n      float coverts = downFiber(wing * vec2(2.65, -2.3) + vec2(0.28, 0.51));\n      float tract = mix(mix(front, outer, lateral), coverts, covert);\n\n      // Let the photographed clefts recess and warm the bases, rather than\n      // drawing a regular rim around each feather.\n      float recess = smoothstep(0.12, 1.65, -tract);\n      float tip = smoothstep(0.08, 1.35, tract);\n      float relief = (1.0 - 0.32 * crown) * uPlumageDetail;\n      color *= 1.0 + (vec3(0.061, 0.074, 0.082) * tract\n        - vec3(0.033, 0.066, 0.088) * recess) * relief;\n      color += vec3(0.018, 0.031, 0.045) * tip * relief;\n\n      vec2 wisps = vec2(x + flank.x, flank.y - 1.6 * x * x) * vec2(9.4, 2.1);\n      vec2 footprint = fwidth(wisps);\n      float resolved = 1.0 - smoothstep(0.012, 0.052, max(footprint.x, footprint.y));\n      float fine = downFiber(wisps + vec2(0.19, 0.73))\n        * resolved * (1.0 - 0.76 * covert) * uPlumageDetail;\n      color *= 1.0 + 0.038 * fine;\n      height = (0.00014 * tract + 0.00012 * tip - 0.00019 * recess) * relief\n        + 0.000052 * fine;\n      if (uMaxDpr > 0.0) {\n        // A tighter, lengthwise grain follows each tract, including the folded wing.\n        float chestGrain = downFiber(breast * vec2(15.5, 3.2) + vec2(0.17, 0.61));\n        float sideGrain = downFiber(flank * vec2(14.5, 3.0) + vec2(0.32, 0.18));\n        float wingGrain = downFiber(wing * vec2(11.5, -2.5) + vec2(0.58, 0.71));\n        float grain = mix(mix(chestGrain, sideGrain, lateral), wingGrain, covert);\n        float strands = grain * (0.65 + 0.35 * tip) * relief;\n        color *= 1.0 + vec3(0.048, 0.058, 0.065) * strands\n          - vec3(0.018, 0.035, 0.046) * recess * relief;\n        height += 0.000075 * strands + 0.00006 * (tip - recess) * relief;\n      }\n    #endif\n  }\n\n  \n  float vaneTailTip(float center, float offset) {\n    return 0.1975 + 0.0175 * sin(center * 2.4)\n      + 0.12 * sqrt(max(0.0, 1.0 - pow2(offset / 0.60)));\n  }\n\n  void shadeVanes(inout vec3 color, inout float height, out float flight,\n                  out float edge, out float coverage) {\n    vec4 vane = vPlumageVane;\n    vec3 tip = vPlumageTip;\n    vec3 tail = vPlumageTail;\n    vec2 coverts = vPlumageContour.xy;\n    float along = vane.z / max(mix(tip.x, 1.0, tail.z), 0.001);\n    float primary = smoothstep(0.17, 0.23, tip.z);\n    float taper = mix(0.19, 0.56, primary) * tip.y;\n    float span = 1.06 - taper * smoothstep(0.72, 0.98, along);\n    float cap = saturate((1.0 - along) / max(0.55 * tip.z, 0.001));\n    float profile = mix(span * sqrt(cap * (2.0 - cap)), 1.0, tail.z);\n    float margin = profile - abs(vane.w);\n    float across = vane.x - 0.008 * along * (1.0 - along);\n    // Take derivatives before region branches, in continuous bone-local coordinates.\n    float marginAA = clamp(0.5 * fwidth(margin), 0.002, 0.14);\n    float alongAA = clamp(fwidth(along), 0.0001, 0.025);\n    float shaftAA = max(fwidth(across), 0.0001);\n    vec2 pixel = fwidth(vane.xz);\n    vec2 tailPixel = fwidth(tail.xy);\n    #ifndef PLUMAGE_LOW\n      // Barbs sweep farther toward the tip on the narrow web.\n      float sweep = abs(across) * (420.0 + 245.0 * along + 95.0 * abs(vane.w))\n        - 105.0 * across;\n      float phase = 940.0 * vane.y - sweep;\n      phase += 0.85 * sin(phase * 0.18 + 53.0 * across);\n      float phaseAA = fwidth(phase);\n      if (uMaxDpr > 0.0) {\n        phaseAA = length(vec2(dFdx(phase), dFdy(phase)));\n        shaftAA = max(length(vec2(dFdx(across), dFdy(across))), 0.0001);\n      }\n    #endif\n\n    coverage = 1.0;\n    edge = 0.0;\n    flight = 0.0;\n    // The proximal coverts and secondaries form a continuous trailing edge.\n    // Clipping their bone-local tips separates the two sides of the wing.\n    float lateral = abs(vPlumagePosition.x - 0.5 * uPlumageExtent.x);\n    float outerWing = smoothstep(0.135, 0.195, lateral);\n    if (coverts.x > 0.0 && outerWing > 0.0) {\n      float strand = fract(vane.x * 110.0 + 0.5) * 2.0 - 1.0;\n      float end = 0.94 + 0.06 * sqrt(max(0.0, 1.0 - strand * strand));\n      end = mix(end, 0.987, smoothstep(0.002, 0.009, pixel.x));\n      float aa = clamp(pixel.y, 0.018, 0.055);\n      float lip = outerWing * coverts.x * smoothstep(end - aa, end + aa, vane.z);\n      color *= 1.0 - 0.12 * lip;\n      height -= 0.00035 * lip;\n    }\n\n    float tailDistance = 0.0;\n    float tailReveal = 0.0;\n    if (tail.z > 0.0) {\n      // Only the nearest two overlapping scallops can reach this point.\n      float lane = tail.x * 36.0;\n      float center = floor(lane);\n      float offset = lane - center;\n      float end = max(vaneTailTip(center, offset), vaneTailTip(center + 1.0, offset - 1.0));\n      tailDistance = tail.y - (0.14 + mix(end, 0.302, smoothstep(0.006, 0.028, tailPixel.x)));\n      float aa = clamp(tailPixel.y, 0.012, 0.05);\n      tailReveal = smoothstep(-aa, aa, tailDistance);\n      // The tail core backs the fan, including the gaps between spread vanes.\n      float underlap = coverts.y * tailReveal;\n      vec3 tailBase = mix(vec3(0.74, 0.51, 0.09), vec3(0.72, 0.63, 0.39),\n        smoothstep(0.0, 0.32, tailDistance));\n      color = mix(color, tailBase, underlap);\n      height = mix(height, -0.00035, underlap);\n    }\n    if (vPlumageFlight <= 0.0) return;\n\n    float silhouette = smoothstep(-marginAA, 0.35 * marginAA, margin)\n      * (1.0 - smoothstep(1.0 - 0.5 * alongAA, 1.0 + 0.5 * alongAA, along));\n    silhouette = mix(1.0, silhouette, smoothstep(0.64, 0.80, along));\n    // The authored fan and its backing stay opaque, even on mixed triangles.\n    if (tail.z <= 0.0) {\n      float trim = max(outerWing, primary) * smoothstep(0.96, 1.0, vPlumageFlight);\n      coverage = mix(1.0, silhouette, trim);\n    }\n    float scallop = fract(vane.x * 140.0 + 0.5) - 0.5;\n    float root = vane.z - mix(0.165 - 0.18 * pow2(scallop), 0.15, smoothstep(0.002, 0.007, pixel.x));\n    float rootAA = max(0.045, pixel.y);\n    flight = vPlumageFlight * mix(smoothstep(-rootAA, rootAA, root), tailReveal, tail.z);\n\n    float rim = 1.0 - smoothstep(0.0, 0.38 * span + marginAA, margin);\n    float endFade = smoothstep(0.78, 1.0, along);\n    edge = max(rim, endFade);\n\n    float width = mix(0.0016, 0.00035, saturate(along));\n    float shaft = (1.0 - smoothstep(0.0, width + shaftAA, abs(across)))\n      * width / (width + 0.45 * shaftAA) * (1.0 - endFade);\n    #ifndef PLUMAGE_LOW\n      float fine = 1.0 - smoothstep(0.36, 1.42, phaseAA);\n      float resolved = 1.0 - smoothstep(0.8, 3.1, phaseAA);\n      float bundle = 1.0 - smoothstep(2.5, 9.0, phaseAA);\n      float barb = (sin(phase) * resolved + 0.38 * sin(2.13 * phase) * fine\n        + 0.46 * sin(0.32 * phase) * bundle) * uPlumageDetail * (1.0 - shaft);\n      if (uMaxDpr > 0.0) {\n        // Narrow grooves separate bundles at the free edge of the vane.\n        // Fade each frequency before it drops below two samples per period.\n        float split = smoothstep(0.62, 1.0, sin(phase * 0.46 + 1.7 * sin(phase * 0.12)));\n        split *= (1.0 - smoothstep(1.2, 4.4, phaseAA)) * edge;\n        float rib = sin(phase * 3.4 + 0.6 * sin(phase * 0.51))\n          * (1.0 - smoothstep(0.32, 0.82, phaseAA));\n        barb += (0.54 * rib + 0.42 * sin(phase) * resolved - 2.15 * split)\n          * uPlumageDetail * (1.0 - shaft);\n      }\n    #endif\n    float overlap = 1.0 - smoothstep(0.0, 0.085, abs(mix(root, tailDistance, tail.z) - 0.018));\n    float inner = smoothstep(-0.005, 0.006, across);\n    float wash = smoothstep(0.16, 0.83, along + 0.12 * inner);\n    vec3 pigment = mix(vec3(0.94, 0.68, 0.105), vec3(0.86, 0.79, 0.56), wash);\n    float fringe = 1.0 - smoothstep(0.0, 0.12 + marginAA, abs(margin));\n    fringe *= 0.12 / (0.12 + marginAA) * (1.0 - 0.68 * inner);\n    pigment = mix(pigment, vec3(1.0, 0.93, 0.74), 0.18 * endFade + 0.36 * fringe);\n    pigment = mix(pigment, vec3(0.99, 0.91, 0.70), shaft * 0.80);\n    #ifdef PLUMAGE_LOW\n      pigment *= 0.99 - 0.20 * overlap - 0.14 * rim - 0.085 * inner;\n      color = mix(color, pigment, flight);\n    #else\n    float camber = mix(0.009, 0.016, inner) * span;\n    float ridge = 1.0 - smoothstep(0.0, camber + shaftAA, abs(across));\n    ridge *= (1.0 - smoothstep(0.004, 0.018, shaftAA)) * (1.0 - endFade);\n    // One web catches light along its lip; the other sits under the next vane.\n    float lip = rim * (1.0 - inner) * (1.0 - endFade);\n    float occlusion = rim * inner * (1.0 - 0.62 * endFade);\n    pigment *= 0.94 + 0.14 * ridge - 0.26 * overlap - 0.09 * rim\n      - 0.085 * inner + 0.058 * barb + 0.10 * lip - 0.18 * occlusion;\n    color = mix(color, pigment, flight);\n    height = mix(height, 0.00029 * shaft + 0.00093 * ridge - 0.00042 * rim\n      - 0.00024 * overlap + 0.000065 * barb + 0.00019 * lip - 0.00015 * occlusion\n      + 0.000095 * fringe, flight);\n    #endif\n  }\n\n  \n  void shadeFace(inout vec3 color, inout float height, inout float rough,\n    out float eye, out float beak, out float glint) {\n    eye = 0.0;\n    beak = 0.0;\n    glint = 0.0;\n    vec3 p = vPlumagePosition;\n    vec2 pixel = fwidth(p.zy);\n    if (p.z < 0.86 || p.y < 0.46) return;\n\n    float side = abs(p.x - 0.5 * uPlumageExtent.x);\n    if (p.z < 0.92) {\n      vec2 q = (p.zy - vec2(0.887, 0.559)) / vec2(0.0094, 0.0102);\n      float radius = length(q);\n      float aa = clamp(57.0 * max(pixel.x, pixel.y), 0.035, 0.85);\n      float socket = smoothstep(0.031, 0.046, side);\n      eye = socket * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, radius));\n      float lid = socket * (1.0 - smoothstep(1.17 - aa, 1.23 + aa, radius));\n      float shade = socket * (1.0 - smoothstep(1.08, 1.65 + aa, radius));\n      color *= 1.0 - shade * 0.29;\n      vec3 rim = mix(vec3(0.51, 0.31, 0.105), vec3(0.105, 0.048, 0.012),\n        smoothstep(-0.85, 0.5, q.y));\n      color = mix(color, rim, lid * 0.85);\n      float iris = smoothstep(0.50 - aa, 0.66 + aa, radius)\n        * (1.0 - smoothstep(0.78 - aa, 0.97 + aa, radius));\n      float lidShadow = smoothstep(-0.48, 0.68, q.y);\n      vec3 globe = vec3(0.002, 0.0016, 0.0013)\n        + iris * (1.0 - 0.76 * lidShadow) * vec3(0.049, 0.022, 0.007);\n      float membrane = 0.0;\n      if (uBlink > 0.0 && eye > 0.0) {\n        // Both eyes face the beak along +z. Bow the leading edge toward the rear.\n        float span = 1.0 + aa;\n        float softness = aa + 0.045;\n        float front = (1.0 - 2.0 * uBlink) * (span + softness);\n        float across = q.x + 0.28 * q.y * q.y / span;\n        membrane = smoothstep(-softness, softness, across - front);\n        vec3 film = vec3(0.105, 0.125, 0.13) * (1.0 - 0.42 * lidShadow);\n        globe = mix(globe, film, 0.62 * membrane);\n      }\n      color = mix(color, globe, eye);\n      rough = mix(rough, 0.20 + 0.14 * aa + 0.19 * membrane, eye);\n      height = mix(height, -0.00034, lid);\n      float dome = saturate(1.0 - radius * radius);\n      height += eye * 0.0026 * dome * (1.35 - 0.35 * dome);\n\n      // Broaden the corneal reflection as it falls below a pixel, preserving its energy.\n      vec2 light = q - vec2(0.29, 0.36);\n      float variance = 0.026 + 0.55 * aa * aa;\n      glint = eye * (0.042 / variance) * exp2(-dot(light, light) / variance);\n      #ifndef PLUMAGE_LOW\n        float sky = smoothstep(0.02 - aa, 0.52 + aa, q.y + 0.28 * q.x * q.x)\n          * (1.0 - smoothstep(0.56, 0.98 + aa, radius));\n        glint += eye * 0.048 * sky * uPlumageDetail;\n      #endif\n      glint *= 1.0 - 0.88 * membrane;\n      return;\n    }\n\n    float root = 0.934 + 0.32 * abs(p.y - 0.522) - 0.19 * side;\n    float aa = clamp(0.55 * (pixel.y + 0.34 * pixel.x), 0.00025, 0.004);\n    beak = smoothstep(root - 0.006, root + 0.004, p.z) * smoothstep(0.92, 0.927, p.z);\n    float t = saturate((p.z - 0.93) / 0.053);\n    float jaw = p.y - (0.521 - 0.009 * t * t);\n    float lower = 1.0 - smoothstep(-aa, aa, jaw);\n    float seam = (1.0 - smoothstep(0.0003, 0.00145 + aa, abs(jaw)))\n      * (1.0 - smoothstep(0.72, 0.97, t)) / (1.0 + 430.0 * aa);\n    vec2 pore = p.zy - vec2(0.946, 0.534);\n    pore.y += 0.32 * pore.x;\n    float distanceToPore = length(pore * vec2(0.56, 1.0));\n    float flank = smoothstep(0.004, 0.012, side) / (1.0 + 240.0 * aa);\n    float nostril = (1.0 - smoothstep(0.001, 0.0025 + aa, distanceToPore)) * flank;\n    vec3 horn = mix(vec3(0.79, 0.435, 0.26), vec3(0.89, 0.657, 0.46), t);\n    float ridge = (1.0 - smoothstep(0.0, 0.014, side)) * (1.0 - lower);\n    float relief = 0.00018 * ridge;\n    horn += vec3(0.055, 0.068, 0.052) * ridge;\n    #ifndef PLUMAGE_LOW\n      float rim = (1.0 - smoothstep(0.002, 0.0039 + aa, distanceToPore))\n        * flank * uPlumageDetail;\n      float grain = sin(1040.0 * jaw + 4.0 * t) * (1.0 - smoothstep(0.00045, 0.0015, aa))\n        * uPlumageDetail * (1.0 - t);\n      horn += vec3(0.064, 0.048, 0.032) * (rim + 0.24 * grain);\n      relief += 0.00024 * rim + 0.000018 * grain;\n    #endif\n    horn *= (1.0 - 0.16 * lower - 0.72 * seam) * (1.0 - 0.88 * nostril);\n    color = mix(color, horn, beak);\n    rough = mix(rough, 0.42 - 0.085 * t + 0.18 * nostril, beak);\n    height = mix(height, relief - 0.00045 * seam - 0.00094 * nostril, beak);\n  }\n\n  \n  void shadeFeet(inout vec3 color, inout float height, inout float rough, out float foot) {\n    foot = smoothstep(0.28, 0.88, vPlumageFoot);\n    float shaft = vPlumageFootDetail.x;\n    #ifndef PLUMAGE_LOW\n      float footprint = fwidth(shaft);\n    #endif\n    if (foot == 0.0) return;\n\n    float toe = vPlumageFootDetail.y;\n    float horn = smoothstep(0.64, 0.82, toe);\n    float joint = 1.0 - smoothstep(0.001, 0.011, abs(shaft));\n    float upper = saturate(0.5 + 0.5 * vPlumageNormal.y);\n    vec3 skin = mix(vec3(0.68, 0.30, 0.22), vec3(0.88, 0.50, 0.37), upper);\n    skin -= vec3(0.08, 0.095, 0.065) * joint;\n    float pad = (1.0 - smoothstep(0.04, 0.52, upper)) * (1.0 - horn);\n    skin *= (0.82 + 0.18 * foot) * (1.0 - 0.17 * pad);\n    skin -= vec3(0.075, 0.064, 0.046) * smoothstep(0.48, 0.68, toe);\n\n    float relief = 0.0;\n    #ifndef PLUMAGE_LOW\n      // Bow the overlapping plates around the toe and fade at grazing angles.\n      float side = pow2(vPlumageNormal.x);\n      float resolved = uPlumageDetail * (1.0 - smoothstep(0.0016, 0.004, footprint));\n      float row = shaft * 138.0 + 0.21 * side + 0.13 * sin(shaft * 205.0);\n      float phase = fract(row) - 0.5;\n      float groove = 1.0 - smoothstep(0.0, 0.25, abs(phase));\n      float edge = 1.0 - smoothstep(0.0, 0.22, abs(phase + 0.22));\n      float plate = (0.12 + 0.58 * edge - groove) * resolved\n        * (0.35 + 0.65 * upper) * (1.0 - joint);\n      skin += vec3(0.105, 0.085, 0.072) * plate;\n      relief = 0.000068 * plate;\n    #endif\n\n    float tip = smoothstep(0.81, 1.0, toe);\n    vec3 keratin = mix(vec3(0.86, 0.64, 0.43), vec3(0.24, 0.145, 0.085), tip);\n    keratin += vec3(0.12, 0.095, 0.07) * upper * (1.0 - tip);\n    color = mix(color, mix(skin, keratin, horn), foot);\n    rough = mix(rough, mix(0.59 + 0.10 * pad, 0.36, horn), foot);\n    height = mix(height, mix(relief - 0.00014 * joint, 0.00003 * (1.0 - tip), horn), foot);\n  }\n\n  \n  vec3 lightPlumage(vec3 lit, vec3 albedo, vec3 n, vec3 viewDir,\n                    vec3 shaftDir, float flight, float edge, float bare) {\n    float down = 1.0 - flight;\n    float under = down * (1.0 - smoothstep(-0.85, 0.25, vPlumageNormal.y));\n    float grazing = pow2(1.0 - saturate(dot(n, viewDir)));\n    float fill = saturate(uSurfaceFill);\n    float occlusion = under * (1.0 - grazing) * (0.085 - 0.045 * fill);\n    vec3 scattered = lit * (1.0 - occlusion);\n    scattered += albedo * (under * fill * 0.025);\n\n    // Wrap a little of the incident key around the body; thin vanes pass more.\n    #if NUM_DIR_LIGHTS > 0\n      vec3 through = vec3(0.0);\n      for (int i = 0; i < NUM_DIR_LIGHTS; ++i) {\n        vec3 lightDir = directionalLights[i].direction;\n        float incidence = dot(n, lightDir);\n        float back = saturate(0.18 - 0.82 * incidence);\n        through += directionalLights[i].color * back;\n        #ifndef PLUMAGE_LOW\n          // A broad reflection across the barbs, narrow along the shaft.\n          vec3 halfSum = lightDir + viewDir;\n          vec3 h = halfSum * inversesqrt(max(dot(halfSum, halfSum), 1e-6));\n          float nh = saturate(dot(n, h));\n          float tilt = dot(shaftDir, h - n * nh);\n          float lobe = exp2(-7.0 * (1.0 - nh) - 18.0 * tilt * tilt);\n          scattered += directionalLights[i].color * mix(vec3(1.0), albedo, 0.55)\n            * (0.022 * flight * lobe * saturate(incidence) * (1.0 - 0.7 * edge));\n        #endif\n      }\n      float wrap = down * (0.018 + 0.038 * fill) * (0.65 + 0.35 * grazing);\n      float vane = flight * (0.065 + 0.075 * edge + 0.025 * grazing);\n      #ifndef PLUMAGE_LOW\n        through *= mix(vec3(1.0), vec3(1.0, 0.94, 0.72), flight);\n      #endif\n      scattered += albedo * through * (wrap + vane);\n    #endif\n\n    // Keep the contour diffuse and in the local feather color.\n    scattered *= 1.0 + grazing * (0.045 + 0.065 * down);\n\n    // Roll off bright keys together so yellow highlights retain their hue.\n    float peak = max(scattered.r, max(scattered.g, scattered.b));\n    float excess = max(peak - 0.74, 0.0);\n    scattered *= 1.0 - excess * excess / (max(peak, 0.74) * (0.26 + excess));\n    return mix(scattered, lit, bare);\n  }\n\n\n  #ifndef PLUMAGE_LOW\n  vec3 plumageBump(vec3 surfaceNormal, float height, out vec3 shaftDir) {\n    vec3 dx = dFdx(-vViewPosition);\n    vec3 dy = dFdy(-vViewPosition);\n    // A line of constant transverse coordinate follows the shaft after skinning.\n    vec3 shaft = dx * dFdy(vPlumageVane.x) - dy * dFdx(vPlumageVane.x);\n    shaftDir = shaft * inversesqrt(max(dot(shaft, shaft), 1e-24));\n    vec3 restDx = dFdx(vPlumagePosition);\n    vec3 restDy = dFdy(vPlumagePosition);\n    float scale = sqrt((dot(dx, dx) + dot(dy, dy))\n      / max(dot(restDx, restDx) + dot(restDy, restDy), 1e-12));\n    vec3 rx = cross(dy, surfaceNormal);\n    vec3 ry = cross(surfaceNormal, dx);\n    float determinant = dot(dx, rx) * (gl_FrontFacing ? 1.0 : -1.0);\n    vec3 gradient = (dFdx(height) * rx + dFdy(height) * ry) * scale;\n    return normalize(surfaceNormal - sign(determinant) * gradient / max(abs(determinant), 1e-10));\n  }\n  #endif\n\n      `).replace("#include <color_fragment>","\n        #include <color_fragment>\n        float plumageHeight, flight, vaneEdge, coverage;\n        float eye, beak, glint, foot;\n        shadeDown(diffuseColor.rgb, plumageHeight);\n        shadeVanes(diffuseColor.rgb, plumageHeight, flight, vaneEdge, coverage);\n        #ifdef PLUMAGE_LOW\n          float plumageRoughness = 1.0;\n        #else\n          float plumageRoughness = mix(roughness, 0.54 + 0.12 * vaneEdge, flight);\n          if (uMaxDpr > 0.0) {\n            float crest = smoothstep(-0.00012, 0.00036, plumageHeight);\n            plumageRoughness -= mix(0.12, 0.09, flight) * crest * uPlumageDetail;\n          }\n        #endif\n        shadeFace(diffuseColor.rgb, plumageHeight, plumageRoughness, eye, beak, glint);\n        shadeFeet(diffuseColor.rgb, plumageHeight, plumageRoughness, foot);\n        float bare = max(eye, max(beak, foot));\n        float scanDistance = plumageFillDistance();\n        float revealed = plumageReveal(scanDistance);\n        float paper = 1.0 - smoothstep(-0.012, 0.048, plumageWireDistance());\n        diffuseColor.a *= paper + coverage * revealed;\n      ").replace("#include <roughnessmap_fragment>","\n        float roughnessFactor = plumageRoughness;\n      ").replace("#include <normal_fragment_maps>","\n        #include <normal_fragment_maps>\n        vec3 shaftDir = vec3(0.0);\n        #ifndef PLUMAGE_LOW\n          normal = plumageBump(normal, plumageHeight, shaftDir);\n        #endif\n      ").replace("#include <opaque_fragment>","\n        outgoingLight = lightPlumage(outgoingLight, diffuseColor.rgb, normal,\n          normalize(vViewPosition), shaftDir, flight, vaneEdge, bare) + vec3(glint);\n        if (uScan < 0.5) {\n          outgoingLight = vec3(1.0);\n        } else if (uScan < 1.0) {\n          float scanBand = (1.0 - smoothstep(0.018, 0.14, scanDistance)) * plumageFillActive();\n          outgoingLight *= 1.0 - scanBand * 0.48;\n          outgoingLight += vec3(0.34, 0.002, 0.16) * scanBand * (0.3 + vaneEdge);\n        }\n        // During brand-book wireframe glitches, punch out bands (or full body at peak) so the cyan/magenta wireframe shows cleanly.\n        if (uGlitch > 0.01) {\n          float gMask = glitchBandMask(vPlumagePosition.y);\n          float fullWire = smoothstep(0.72, 0.95, uGlitch);\n          float cut = max(uGlitch * max(0.25, gMask), fullWire);\n          if (cut > 0.55) discard;\n          vec3 glitchTint = mix(vec3(0.004, 1.0, 1.0), vec3(0.902, 0.0, 0.478),\n            step(0.5, glitchHash(floor(vPlumagePosition.y * 17.0) + floor(uGlitchTime * 24.0))));\n          outgoingLight = mix(outgoingLight, glitchTint, cut * 0.75);\n        }\n        #include <opaque_fragment>\n      ")},m={side:2,fog:!1,transparent:!0,alphaTest:.001,forceSinglePass:!0},f=new ps.G_z(m);f.defines={PLUMAGE_LOW:1},f.customProgramCacheKey=()=>"ksm-canary-feathers-low",f.onBeforeCompile=p,e.push(f);const g="low"===n?f:new ps._4j({...m,roughness:.87});g!==f&&(g.customProgramCacheKey=()=>"ksm-canary-feathers-high",g.onBeforeCompile=p,e.push(g),Object.defineProperty(g.userData,"reflectionMaterial",{value:f})),Object.defineProperty(f.userData,"reflectionMaterial",{value:f});const x=[];for(const v of t)v.isSkinnedMesh&&(v.geometry=Jl(v,d.z),"low"!==n&&x.push(ec(e,v,h,tc)));return{material:g,uniforms:u,contours:x}})(l,d,{downTexture:a,surfaceFill:{value:.78},uMaxDpr:b,uScan:g,uGlitch:x,uGlitchTime:v}),w=Ql(l,d,{uMaxDpr:b,uScan:g,uGlitch:x,uGlitchTime:v,quality:o});d.forEach(e=>{e.material=y.material});const j={realistic:y.material,wireframe:w.wires[0].material,solid:new ps._4j({color:"#d9dee8",metalness:.35,roughness:.42,flatShading:!0,transparent:!0,alphaTest:.001})};j.solid.onBeforeCompile=e=>{e.uniforms.uScan=g,e.vertexShader="attribute float scanArrival; varying float vScanArrival;\n"+e.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvScanArrival = scanArrival;"),e.fragmentShader=Zl+e.fragmentShader.replace("#include <color_fragment>","\n      #include <color_fragment>\n      diffuseColor.a *= plumageReveal(plumageFillDistance());\n    ")},l.push(j.solid);const k=function(e){const t=new ps.PTz,n=new ps.PTz,a=new ps.PTz,i=new ps.Pq0,o=new ps.Pq0,r=new ps.Pq0,s={value:0,velocity:0},l={value:0,velocity:0};let c=0;const d=[];let u=!1,h=1;e.updateWorldMatrix(!0,!0),e.getWorldQuaternion(t),o.set(1,0,0).applyQuaternion(t);const p=["left","right"].map(t=>{const n=e.getObjectByName(`leg_${t}_top0`),a=e.getObjectByName(`leg_${t}_top1`),i=e.getObjectByName(`leg_${t}_bot0`),s=e.getObjectByName(`leg_${t}_foot`),l=e.getObjectByName(`leg_${t}_foot_end`),c=l.getWorldPosition(new ps.Pq0),u=c.dot(o);return e.worldToLocal(c),e.worldToLocal(n.getWorldPosition(r)),d.push(n,a,i,s),{thigh:n,knee:a,shank:i,foot:s,contact:l,position:c,lateral:u,length:r.distanceTo(c),side:0,opening:{value:0,velocity:0},toes:[]}});p[0].side=p[0].lateral>p[1].lateral?1:-1,p[1].side=-p[0].side,e.traverse(e=>{const t=/^toe_(left|right)_(1|[234]_[01])$/.exec(e.name);if(!t)return;const n=e.getWorldPosition(r).dot(o),s=Math.abs(n-p[0].lateral)<Math.abs(n-p[1].lateral)?p[0]:p[1];e.getWorldQuaternion(a);const l=Math.sign(i.set(0,0,1).applyQuaternion(a).dot(o)),c=t[2],u="1"===c?14:c.endsWith("_1")?21:16;s.toes.push({bone:e,digit:c,lateral:n,fanDirection:l,fan:0,uncurl:u}),d.push(e)});for(const f of p){const e=f.toes.find(e=>"3_0"===e.digit).lateral;for(const t of f.toes)t.digit.endsWith("_0")?t.fan=Math.sign(t.lateral-e)*t.fanDirection*16:"1"===t.digit&&(t.fan=f.side*t.fanDirection*8)}const m=(e,o,r)=>{const s=Math.hypot(o,r);0!==s&&(e.getWorldQuaternion(n).invert(),i.set(o,0,r).multiplyScalar(1/s).applyQuaternion(t).applyQuaternion(n),a.setFromAxisAngle(i,s),e.quaternion.multiply(a))};return{bones:d,apply:(n,o,r,d)=>{Gl(s,Vl(o/1.5,-1,1),n,20),Gl(l,r?1:0,n,20),r&&(c+=n*d*2*Math.PI),r&&!u&&(h=0),u=r,h=Math.min(1,h+n);const f=r&&h<.45?Math.sin(Math.PI*h/.45):0;if(!r&&0===s.value&&0===l.value){for(const e of p)Gl(e.opening,0,n,18);return}e.getWorldQuaternion(t);let g=0;if(!r){for(const t of p)e.worldToLocal(t.contact.getWorldPosition(t.position));g=Math.min(p[0].position.y,p[1].position.y)}for(const e of p){const t=Math.max(0,-e.side*s.value),o=Math.max(0,e.side*s.value);if(Gl(e.opening,r?.8*f:0,n,18),r){const t=.3*f*l.value*Ol;m(e.thigh,-30*t,8*e.side*t),m(e.knee,-28*t,3*e.side*t),m(e.foot,-8*t,2*e.side*t);const n=(1-f)*l.value,a=5*n*Ol,i=18*n*Ol,o=.45*e.side,r=3.5*n*Math.sin(.55*c+o)*Ol;m(e.thigh,0,e.side*n*1.2*Math.sin(.31*c+3*o)*Ol),m(e.knee,r-a,0),m(e.shank,-.4*r-a,0),m(e.foot,-(.6-.5)*r+2*a-i,0)}else{const n=Vl((e.position.y-g-.03*e.length)/(.12*e.length),0,1),a=n*n*(3-2*n)*.3;m(e.thigh,(2*t-o)*Ol*a,e.side*(4*t-2*o)*Ol*a)}const d=e.opening.value*l.value*Ol;if(0!==d)for(const n of e.toes)i.set(0,0,1),a.setFromAxisAngle(i,-n.uncurl*d),n.bone.quaternion.multiply(a),i.set(0,1,0),a.setFromAxisAngle(i,n.fan*d),n.bone.quaternion.multiply(a)}}}}(u),A={turn:0,airborne:!1,pace:1};p.setPostUpdate((e,t)=>{k.apply(t,A.turn,A.airborne,A.pace)},k.bones),p.on("liftoff",({state:e})=>{"takeoff"===e&&(A.airborne=!0)}),s.add(u),s.scale.setScalar(1/m),r.add(s),r.scale.setScalar(f),r.updateMatrixWorld(!0);const M=function(e){const t=new ps.Pq0,n=[];for(const i of e){if(!i.isSkinnedMesh)continue;const{count:e}=i.geometry.drawRange,a=new Float32Array(3*e);for(let n=0;n<e;n+=1)i.getVertexPosition(n,t).applyMatrix4(i.matrixWorld).toArray(a,3*n);n.push({mesh:i,world:a})}const a=new WeakMap;return(e,i)=>{let o=a.get(e);if(!o){let r=1/0;const s=t.fromArray(e);for(const{mesh:e,world:t}of n)for(let n=0;n<t.length;n+=3){const a=i.fromArray(t,n).distanceToSquared(s);a<r&&(r=a,o={mesh:e,index:n/3})}a.set(e,o)}o.mesh.getVertexPosition(o.index,i).applyMatrix4(o.mesh.matrixWorld)}}(d),S=["leg_left_foot_end","leg_right_foot_end"].map(e=>u.getObjectByName(e)),C=new ps.Pq0,P=new ps.Pq0,$={feet:[C,P],moving:!1,revealing:!1,touchdown:0};p.on("touchdown",()=>{$.touchdown+=1});const z=e=>(r.updateMatrixWorld(!0),S[0]&&S[1]?(S[0].getWorldPosition(C),S[1].getWorldPosition(P),e.set(.5*(C.x+P.x),.5*(C.z+P.z))):e.set(r.position.x,r.position.z)),I=e=>{r.updateMatrixWorld(!0),S[0]&&S[1]?(S[0].getWorldPosition(C),S[1].getWorldPosition(P),r.position.x+=e.x-.5*(C.x+P.x),r.position.y+=e.y-Math.min(C.y,P.y),r.position.z+=e.z-.5*(C.z+P.z)):r.position.copy(e)},F=new ps.Pq0,N=z(new ps.I9Y);F.set(N.x,Math.min(C.y,P.y),N.y),p._go("land",{fade:0}),p.freeze(p._clips.land.userData.touchdown),I(F);const T=r.position.clone();r.position.set(0,0,0),p._go("idle",{fade:0}),p.freeze(0),r.updateMatrixWorld(!0);const L={pos:new ps.Pq0,quat:new ps.PTz},D=Boolean(p.available("glide")&&p._bankActions.some(Boolean)),_=[...p.states,...D?["bank_left","bank_right"]:[]];return{hero:r,length3d:f,animator:p,animations:_,sampleRigNode:M,meshes:d,flightWing:u.getObjectByName("wing_left_humerus"),fanOpen:!1,surfaces:j,fullPlumage:y.material,lowPlumage:y.material.userData.reflectionMaterial,contours:y.contours,detail:y.uniforms.uPlumageDetail,blink:ql(),uBlink:y.uniforms.uBlink,uMaxDpr:b,uScan:g,uGlitch:x,surface:"realistic",showcase:!1,move:null,goal:"none",showcaseReveal:0,showcaseLift:0,scan:w,state:A,placeFeetAt:I,waterTarget:F,landingRoot:T,feetCenter:z,feet:S,floorPose:$,perch:L,setPerch:e=>{r.scale.setScalar(Pc),r.quaternion.setFromAxisAngle(zc,e),I(nl),L.pos.copy(r.position),L.quat.copy(r.quaternion)},perchYaw:.95,transitionId:-1,hop:null,glitchRemaining:0,clock:0,dispose:()=>{p.dispose(),w.dispose(),c.forEach(e=>e.dispose()),l.forEach(e=>e.dispose())}}}const Rc=new ps.Pq0,Bc=new ps.Pq0,Hc=new ps.PTz,Wc=new ps.Pq0,qc=new ps.Pq0,Oc=new ps.Pq0,Vc=new ps.Pq0;function Gc(e){return Sl(e,nl,Bc,Rc),Math.atan2(Rc.x,Rc.z)}function Uc(e,t,n,a,i){e.hero.quaternion.setFromAxisAngle(zc,t+Math.PI*i).multiply(Hc.setFromAxisAngle(Ic,n)).multiply(Hc.setFromAxisAngle(Fc,.76*a)),e.state.turn=2*-a,e.animator.setBank(a)}const Yc={wireframe:0,realistic:1,solid:-1};function Kc(e,t){e.showcaseReveal=t,function(e,t){e.surface!==t&&(e.surface=t,e.meshes.forEach(n=>{n.material=e.surfaces[t]}))}(e,0===t?"wireframe":t>0?"realistic":"solid"),e.scan.setScan(.5+.5*Lc(0,1,Math.abs(t)))}const Xc=new ps.Pq0,Zc=new ps.Pq0;function Qc(e,t,n,a){const{hero:i,contours:o,detail:r}=e,s=e.flightWing.scale.x>.5;if(s!==e.fanOpen){e.fanOpen=s;for(const{geometry:t}of e.meshes){const e=s?t.userData.flightRange:t.userData.restRange;t.setDrawRange(e.start,e.count)}}const l=a?e.lowPlumage:e.fullPlumage;if(e.surfaces.realistic!==l&&(e.surfaces.realistic=l,"realistic"===e.surface))for(let d=0;d<e.meshes.length;d+=1)e.meshes[d].material=l;let c=!1;if(i.visible&&"realistic"===e.surface&&e.uScan.value>.5){Xc.copy(Fc).applyQuaternion(t.quaternion);const o=Zc.subVectors(t.position,i.position).dot(Xc),s=i.scale.x*t.projectionMatrix.elements[5]*n.domElement.height/(2*Math.max(t.near,o));r.value=Lc(96,420,s),c=!a&&r.value>0&&e.uGlitch.value<.9}for(let d=0;d<o.length;d+=1)o[d].visible=c}function Jc(e,t=0){e.hero.scale.setScalar(e.length3d),e.hero.quaternion.identity(),e.hero.position.set(0,t,0)}function ed(e,t,n,a,i=null){const{animator:o}=e;e.showcase||(e.showcase=!0,e.move=null,e.hop=null,e.scan.setGlitch(0,e.clock),e.surfaces.wireframe.opacity=1);const r=i?Tc(i.time/1.85):1,s=Yc[t.surface],l=Tc((r-.43)/.54),c=e.showcaseReveal;let d=s;if(i&&0===l)d=0;else if(i&&i.dir<0){d=c*(l/(i.lastSweep??1))}else if(!a){const e=n/(i?1.85*.54:1.1);d=ps.cj9.clamp(s*l,c-e,c+e)}i&&(i.lastSweep=l),Kc(e,d);const u=i&&(i.dir<0||r<.62)?"none":t.animation;if(u!==e.move&&(e.move=u,e.goal=u,o.setBank("bank_left"===u?-1:"bank_right"===u?1:0)),i&&r<.62&&"idle"!==o.state){const e=1.85*(r-.49);e<=0?(o._fade&&o.freeze(0),o._go("idle",{fade:0})):o._fade||o._go("idle",{fade:.65*e})}const h=function(e,t){const n=function(e){return"none"===e?"idle":"bank_left"===e||"bank_right"===e?"glide":e}(t);if(e===n||"hop"===e||"takeoff"===e||"land"===e)return null;const a=rc.includes(e);return a!==(rc.includes(n)||"land"===n)?a?"land":"takeoff":"glide"===e&&"bound"===n||"bound"===e&&"glide"===n?"flap":n}(o.state,e.goal);h&&o.request(h);const p=Nc.includes(o.state);e.state.airborne=p,e.state.turn=0;const m="none"===e.goal&&"idle"===o.state;m&&i&&r>.49?o._fade?o.update(n):o.freeze(o._action.time*Tc(1-n/(1.85*(r-.49)))):m?o.freeze(0):o.update(n),e.showcaseLift=ps.cj9.damp(e.showcaseLift,p?.13:0,4,n),i&&(e.showcaseLift=Math.min(e.showcaseLift,.13*Lc(.49,.85,r))),e.hero.visible=!0,Jc(e,e.showcaseLift),e.hero.updateMatrixWorld(!0);const{floorPose:f}=e,g=!m||e.showcaseLift>1e-4;f.revealing=d!==s,(g||f.moving)&&(f.feet[0].setFromMatrixPosition(e.feet[0].matrixWorld),f.feet[1].setFromMatrixPosition(e.feet[1].matrixWorld)),f.moving=g}function td(e,t){t.feet??=new ps.I9Y,e.feetCenter(t.feet)}function nd({stageRef:e,reducedMotion:t,onReady:n,onAnimationsChange:i,onAnimationStateChange:o}){const r=(0,ls.p)(Sc,!1),s=(0,hs.H)(ps.Tap,Cc),{nodes:l}=(0,ls.p)(pc,!1),{gl:c,camera:d}=(0,hs.D)(),u=(0,a.useRef)(null),h=(0,a.useRef)(null),p=(0,a.useRef)(t);return p.current=t,(0,a.useEffect)(()=>{const t=u.current;if(!t)return;const a=e.current;1e3===s.wrapS&&1e3===s.wrapT||(s.wrapS=s.wrapT=1e3,s.needsUpdate=!0),c.initTexture(s);const m=Ec(r,c,l.canary.geometry,s);a.sampleRigNode=m.sampleRigNode,a.floorPose=m.floorPose,h.current=m,t.add(m.hero),m.hero.visible=!1,a.triggerCanaryGlitch=()=>{m.glitchRemaining=.6},a.canaryHit=(e,t,n)=>{if("david"!==a.phase||!m.hero.visible)return!1;const i=c.domElement.getBoundingClientRect();m.hero.getWorldPosition(Oc),Oc.y+=.04397872340425529,Vc.set(1,0,0).applyQuaternion(d.quaternion).multiplyScalar(.0732978723404255).add(Oc),Oc.project(d),Vc.project(d);const o=i.left+(Oc.x+1)/2*i.width,r=i.top+(1-Oc.y)/2*i.height,s=Math.hypot((Vc.x-Oc.x)*i.width,(Vc.y-Oc.y)*i.height)/2,l=Math.max(1.1*s,"mouse"===n?12:26);return Math.hypot(e-o,t-r)<=l},a.pokeCanary=()=>{if(!p.current&&"david"===a.phase&&!m.hop&&"idle"===m.animator.state&&m.animator.request("hop")){const e=(.5+.9*Math.random())*(Math.random()<.5?-1:1);m.hop={fromYaw:m.perchYaw,toYaw:m.perchYaw+e}}};const f=m.animator.on("state",e=>{m.goal=dc(m.goal,e),o?.(e)});return n?.(!0,m),i?.(m.animations),o?.(m.animator.state),()=>{f(),a.rigShowcase=!1,a.blinkActive=!1,a.blinkAt=1/0,a.sampleRigNode=null,a.floorPose=null,i?.([]),o?.(null),a.triggerCanaryGlitch=null,a.canaryHit=null,a.pokeCanary=null,n?.(!1),t.remove(m.hero),m.dispose(),h.current=null}},[r,s,l,c,d,e,n,i,o]),(0,hs.F)(({clock:t},n)=>{const a=h.current;if(!a)return;const i=Math.min(n,.05),o=e.current;a.uMaxDpr.value="max"===o.look.quality?c.getPixelRatio():0,a.scan.setWireStyle(o.look.wireStyle,"water"===o.look.floor?o.waterMirror:null);const r=o.transition;a.clock+=i;const s=o.phase,l="david"===s||!!r||"3d"===s&&("realistic"===o.look.surface||a.showcaseReveal>0),u=l&&!p.current&&!o.paused,m=a.uBlink.value>0;if(a.uBlink.value=u?a.blink.update(t.elapsedTime,a.animator.state):0,o.blinkActive=l&&(m||u&&a.blink.active),o.blinkAt=u?a.blink.nextAt:1/0,o.rigShowcase="3d"===s&&!r,o.rigShowcase){const e=!a.showcase;return ed(a,o.look,i,p.current),e&&td(a,o),Qc(a,d,c,o.degraded)}if("2d->3d"===r?.key){const e=!a.showcase;return ed(a,o.look,i,p.current,r),a.hero.visible=o.wireOpacity>.005,a.surfaces.wireframe.opacity=o.wireOpacity,o.rigShowcase=1===o.node3dBlend,e&&td(a,o),Qc(a,d,c,o.degraded)}a.showcase&&function(e){e.showcase=!1,e.showcaseLift=0,e.animator.setBank(0),e.surfaces.wireframe.opacity=1}(a);const f="3d->david"===s||"david"===s;if(a.hero.visible=f,!f)return Qc(a,d,c,o.degraded);const g=a.floorPose.touchdown;if("3d->david"===s){const{time:e,dir:t,returnFlight:n}=r,{animator:s,floorPose:l}=a,c=n?gl-vl:ml,u=n?gl-xl:fl;if(r.id!==a.transitionId){if(a.transitionId=r.id,r.launchLift=a.hero.position.y,r.initialCoverage=a.showcaseReveal,r.previousTime=n?gl:0,r.turn=0,n){a.hop&&(Rc.copy(Fc).applyQuaternion(a.hero.quaternion),a.perchYaw=Math.atan2(Rc.x,Rc.z)),o.feet??=new ps.I9Y,o.feet.set(a.waterTarget.x,a.waterTarget.z);const e=Gc(0),t=a.perchYaw-e;r.launchYaw=e+Math.atan2(Math.sin(t),Math.cos(t))}else a.perchYaw=.95;a.hop=null,a.state.airborne=!1,a.state.turn=0,s._fade&&s.freeze(s._action.time),"idle"!==s.state&&s._go("idle",{fade:.26}),a.setPerch(a.perchYaw)}const h=Lc(.12,n?1.48:.56,e),p=n?Yc[o.look.surface]:r.initialCoverage;Kc(a,Dc(p,1,h));const m=t>0?c-e:e-u,f=t>0?u-e:e-c,x=s.state,v=n?gl-e:e,{liftoff:b}=s._clips.takeoff.userData,{touchdown:y}=s._clips.land.userData,w=n?v>1.86&&v<3.12:e>2.06&&e<3.04;s._fade||("idle"===x&&m<=b&&m>=-i?(s.request("takeoff"),r.clipDir=t):Nc.includes(x)&&f<=y?(s.request("land"),r.clipDir=t):"flap"===x&&w&&!s._pending?s.request("glide"):w||"glide"!==x&&!s._pending||s.request("flap"));let j=i;const k="takeoff"===s.state;if(k||"land"===s.state){const e=s._action,n=r.clipDir!==t,a=k?b+(n?f:-m):y+(n?m:-f);n||a<=0?(e.timeScale=0,e.time=Math.max(0,a),n&&!s._fade&&(k&&a<=0?s._go("idle",{fade:.12}):!k&&a<=.25&&s.request("flap"))):(j=Math.min(i,a),e.timeScale=1,e.time=a-j)}if(a.state.airborne=Nc.includes(s.state)||k&&e>c&&e<u,r.beatRate??=1.7+.16*Math.random(),"flap"===s.state||"takeoff"===s.state){const e=1-Lc(.5,1.12,-m),t=1-Lc(y,y+.62,f),n=Dc(1.3,r.beatRate,e+.8*t);s.setFlapRate(ps.cj9.damp(s.flapRate,n,10,i))}else"idle"===s.state&&1!==s.flapRate&&s.setFlapRate(1);const A=n?t>0:t<0,M=Lc(0,.62,Math.min(e-c,u-e));if(r.turn=Math.min(M,ps.cj9.damp(r.turn,A?1:0,6,i)),n?function(e,t){const n=gl-t.time,a=Tc((n-xl)/(vl-xl)),i=Lc(.11,.91,a),o=Lc(0,.23,a),r=Lc(.36,1,a),s=Lc(.2,.5,a),l=Lc(.36,.69,a)*(1-Lc(.69,.92,a)),c=Math.sin(Math.PI*Lc(.76,1,a)),d=Math.sin(Math.PI*Lc(0,.32,n-vl)),u=.48*Lc(.43,.68,a)*(1-Lc(.68,.85,a));Uc(e,Dc(t.launchYaw,Gc(a),Lc(0,.18,a)),-.39*o*(1-s)+.27*l-.11*c+.035*d,u,t.turn),e.hero.scale.setScalar(Dc(Pc,e.length3d,i)),Bc.y=t.cameraTarget.y+.29*o*(1-r),Rc.subVectors(e.perch.pos,nl),e.hero.position.copy(Bc).addScaledVector(Rc,1-o)}(a,r):function(e,t,n){const a=t.time;if(a<=ml)return void Jc(e,t.launchLift*(1-Lc(0,ml,a)));const i=Tc((a-ml)/(fl-ml)),o=Lc(0,.34,i),r=Lc(.56,.88,i),s=-.38*Lc(.08,.29,i)*(1-Lc(.29,.48,i))+.16*Lc(.48,.56,i)*(1-Lc(.56,.72,i));e.hero.scale.setScalar(Dc(e.length3d,Pc,Lc(0,.7,i)));const l=Lc(.61,.82,i),c=Lc(0,.28,i)*(1-l),d=-.34*Math.min(1,n.aspect)*c;Bc.set(d,.38*c,.48*c).applyQuaternion(n.quaternion).add(t.cameraTarget).addScaledVector(t.from.target,o-1);const u=.12460638297872334*(1-Lc(.78,1,i));e.hero.position.lerpVectors(Bc,e.perch.pos,l),e.hero.position.y+=u*l;const h=$c*o+.62*s,p=-.29*Lc(0,.18,i)+.36*Lc(.23,.6,i)-.29*Lc(.63,.79,i)+.22*Lc(.79,.96,i);Uc(e,Dc(h,e.perchYaw,r),p,s,t.turn)}(a,r,d),t<0&&e<.32&&"idle"===s.state&&!s._fade){const t=Lc(0,.32,r.previousTime),n=t>0?Lc(0,.32,e)/t:0,a=s._action,i=a.getClip().duration,o=a.time>i/2?a.time-i:a.time;s.freeze(o*n)}else s.update(j);const S=n?Lc(u-.29,u,e):Lc(u-.6,u-.16,e),C=e-c,P=n?1-Lc(.95,1.65,C):0;if(S>0||P>0)if(Wc.copy(a.hero.position),S>0)a.placeFeetAt(nl),n||(a.hero.position.y+=Wc.y-a.perch.pos.y),a.hero.position.lerpVectors(Wc,a.hero.position,S);else if(C<=0)a.placeFeetAt(a.waterTarget);else{const e=C*(.8+.2*C);a.hero.position.addScaledVector(a.landingRoot,1-Lc(.28,.86,C)),a.hero.position.y=Dc(Wc.y,a.landingRoot.y+e,P),k&&C<.2&&(Wc.copy(a.hero.position),a.placeFeetAt(a.waterTarget),a.hero.position.y+=e,a.hero.position.lerp(Wc,Lc(0,.2,C)))}l.moving=!0,l.revealing=h>0&&h<1&&1!==p,o.gridOpacity>0&&(a.hero.updateMatrixWorld(!0),l.feet[0].setFromMatrixPosition(a.feet[0].matrixWorld),l.feet[1].setFromMatrixPosition(a.feet[1].matrixWorld)),t<0&&r.previousTime>c&&e<=c&&o.gridOpacity>0?l.touchdown=g+1:l.touchdown=g,r.previousTime=e}else if("david"===s){Kc(a,1),p.current&&(a.hop=null,"idle"!==a.animator.state&&a.animator._go("idle",{fade:0}),a.animator.freeze(0)),a.state.airborne=!1,a.state.turn=0,a.animator.setBank(0),p.current||a.animator.update(i),a.hero.scale.setScalar(Pc);let e=a.perchYaw,t=0;if(a.hop){const n=a.animator._actions.hop;if("hop"===a.animator.state&&n){const{liftoff:i,touchdown:o}=n.getClip().userData,r=Tc((n.time-i)/(o-i));e=Dc(a.hop.fromYaw,a.hop.toYaw,r*r*(3-2*r)),t=.06596808510638294*Math.sin(Math.PI*r)}else a.perchYaw=a.hop.toYaw,e=a.perchYaw,a.hop=null}if(a.hero.quaternion.setFromAxisAngle(zc,e),a.placeFeetAt(qc.copy(nl).addScaledVector(zc,t)),a.glitchRemaining>0){const e=Math.floor(24*a.clock);if(e%3){const t=t=>43758.5453*Math.sin(e*t)%1;a.hero.position.x+=t(12.9898)*Pc*.5,a.hero.position.z+=t(78.233)*Pc*.5}}}"3d->david"!==s&&(a.floorPose.touchdown=g),a.glitchRemaining>0?(a.scan.setGlitch(function(e){const t=e/.6;return t<0||t>=1?0:t<.22?.98:t<.34?.15:t<.56?.92:t<.68?.08:t<.84?.65:0}(.6-a.glitchRemaining),a.clock),a.glitchRemaining=Math.max(0,a.glitchRemaining-i),0===a.glitchRemaining&&a.scan.setGlitch(0,a.clock)):a.scan.setGlitch(0,a.clock),Qc(a,d,c,o.degraded)},-.5),(0,M.jsx)("group",{ref:u})}const ad=["pointerdown","pointermove","pointerup","pointerleave","wheel","keydown"];function id({stageRef:e,wrapperRef:t,reducedMotion:n,selectedNodeId:i,glitching:o,adjustDpr:r,settled:s,onSlow:l}){const c=(0,hs.D)(e=>e.invalidate),d=(0,hs.D)(e=>e.set),u=(0,hs.D)(e=>e.clock),h=(0,a.useRef)({timer:0,until:0,last:0,elapsed:0,frames:0,fast:0,slow:0,lag:0});return(0,a.useLayoutEffect)(()=>{const n=h.current,a=e.current,i=t.current;let o=!0;const r=()=>{a.paused||(n.until=performance.now()+350,c())},s=()=>{const e=document.hidden||!o;e!==a.paused&&(a.paused=e,d({frameloop:e?"never":"demand"}),e?(clearTimeout(n.timer),n.timer=n.timerAt=0,n.last=0):(u.oldTime=performance.now(),r()))},l=new IntersectionObserver(([e])=>{o=e.isIntersecting,s()});l.observe(i),document.addEventListener("visibilitychange",s);for(const e of ad)i.addEventListener(e,r,{capture:!0,passive:!0});return n.tick=()=>{n.timer=n.timerAt=0,c()},s(),()=>{clearTimeout(n.timer),n.timer=n.timerAt=0,l.disconnect(),document.removeEventListener("visibilitychange",s);for(const e of ad)i.removeEventListener(e,r,!0)}},[e,t,c,d,u]),(0,a.useLayoutEffect)(()=>{h.current.until=performance.now()+350,c()}),(0,hs.F)(()=>{const t=e.current;if(t.paused)return;const a=h.current,d=performance.now(),{look:p,floorPose:m}=t,f="3d"===t.phase,g="water"===p.floor?u.elapsedTime<t.rippleUntil:"off"!==p.floor;if(f&&!n&&!0===t.blinkActive||t.transition||"david"===t.phase||null!=i||o||d<a.until||f&&("none"!==p.animation||m?.moving||m?.revealing||!n&&(g||"storm"===p.lighting||"aurora"===p.lighting)))a.timer&&(clearTimeout(a.timer),a.timer=a.timerAt=0),"2d"!==t.phase||t.transition?function(e,t,n,a){let i=!1;if(e.last){if(e.elapsed+=Math.min(t-e.last,100),e.frames++,e.elapsed>=650){const t=1e3*e.frames/e.elapsed;e.fast=t>=55?e.fast+1:0,e.slow=t<36?e.slow+1:0,e.lag=a&&t<36?e.lag+1:0,e.lag>=4&&(i=!0,e.lag=0),e.slow>=2?(n(-.25),e.slow=0):e.fast>=9&&(n(.25),e.fast=0),e.elapsed=0,e.frames=0}}else e.frames=e.elapsed=e.slow=e.fast=e.lag=0;return e.last=t,i}(a,d,r,s&&!t.transition)&&l?.(p.quality):a.last=0,c();else{a.last=0;let e=1/0;if(f&&!n&&(p.particles&&(e=t.degraded?48:32),Number.isFinite(t.blinkAt)&&(e=Math.min(e,Math.max(0,1e3*(t.blinkAt-u.elapsedTime))))),e!==1/0){const t=d+e;(!a.timer||t<a.timerAt-1)&&(clearTimeout(a.timer),a.timerAt=t,a.timer=window.setTimeout(a.tick,e))}}}),null}var od=n(4359);const rd=l.Ay.div`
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
`,sd=l.i7`
  from { opacity: .2; transform: scaleX(.65); }
  to { opacity: .8; transform: scaleX(1); }
`,ld=l.Ay.div`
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
    animation: ${sd} 1.2s ease-in-out infinite alternate;
  }
  @media (prefers-reduced-motion: reduce) {
    &, .loading-fill { transition: none; }
    .loading-track::before { animation: none; }
  }
`;function cd({ready:e,switching:t,bleedTop:n}){const[i,o]=(0,a.useState)(0),[r,s]=(0,a.useState)(!1);(0,a.useEffect)(()=>{if(!t)return void s(!1);const e=window.setTimeout(()=>s(!0),180);return()=>window.clearTimeout(e)},[t]),(0,a.useEffect)(()=>{if(!e)return od.p.subscribe(({progress:e})=>{o(t=>Math.max(t,Math.round(.9*e)))})},[e]);const l=t?void 0:e?100:i;return(0,M.jsxs)(ld,{role:"progressbar","aria-label":"Loading canary","aria-hidden":e&&!(t&&r),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l,style:{top:`calc(50% + ${n/2}px)`},children:[(0,M.jsxs)("div",{className:"loading-label","aria-hidden":"true",children:[(0,M.jsx)("span",{children:"Loading"}),!t&&(0,M.jsxs)("span",{className:"loading-percentage",children:[l,"%"]})]}),(0,M.jsx)("div",{className:"loading-track",children:!t&&(0,M.jsx)("div",{className:"loading-fill",style:{transform:`scaleX(${l/100})`}})})]})}const dd={"2d->3d":{from:"2d",to:"3d",duration:1.85},"3d->david":{from:"3d",to:"david",duration:gl}},ud={"2d":0,"3d":1,david:2},hd=new ps.Pq0(0,.4,.004);function pd(e){return Math.max(0,Math.min(1,e))}function md(e,t,n){const a=pd((n-e)/(t-e));return a*a*(3-2*a)}function fd(e,t){const{from:n,to:a}=dd[e];return t>0?e:`${a}->${n}`}function gd({pos:e,target:t,fov:n}){return{pos:e.clone(),target:t.clone(),fov:n}}function xd({config:e,stageRef:t,reducedMotion:n}){const i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useRef)(null),c=(0,a.useRef)(null);return(0,hs.F)(a=>{const{lights3d:d,look:u}=t.current,h="storm"===u.lighting?d*u.lightIntensity:0;if(!h&&!s.current.visible)return;const p=n?.75:.55*a.clock.elapsedTime,m=12+2*Math.sin(1.7*p),f=Math.sin(p)/4,g=Math.cos(p)/4;i.current.position.set(f*m,g*m,g*m),o.current.position.set(10*g,10*f,10*f),r.current.position.set(10*f,10*g,10*f),Bs(s.current,3*e.pointLight.intensity[0]*h),Bs(l.current,3*e.pointLight.intensity[1]*h),Bs(c.current,3*e.pointLight.intensity[2]*h)}),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("group",{ref:i,children:(0,M.jsx)("pointLight",{ref:s,color:gs[e.pointLight.color[0]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})}),(0,M.jsx)("group",{ref:o,children:(0,M.jsx)("pointLight",{ref:l,color:gs[e.pointLight.color[1]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})}),(0,M.jsx)("group",{ref:r,children:(0,M.jsx)("pointLight",{ref:c,color:gs[e.pointLight.color[2]],position:e.pointLight.position,distance:e.pointLight.distance,intensity:0})})]})}function vd({stageRef:e}){const t=(0,a.useRef)(null),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(null);return(0,hs.F)(()=>{const{lightsDavid:a,lights3d:s,look:l}=e.current,c=Es[l.davidLighting],d=s*l.lightIntensity*("studio"===l.lighting?1:"storm"===l.lighting?.72:0),u="neon"===l.lighting;Bs(t.current,1.25*(a*c[0]+d)+(u?1.35*s*l.lightIntensity:0)),Bs(n.current,2.35*(a*c[1]+d)),d>0||a>0?(e.current.keyLight=n.current,e.current.rimLight=i.current):s||(e.current.keyLight=null,e.current.rimLight=null),Bs(i.current,.42*(a*c[2]+d)),Bs(o.current,.36*(a*c[3]+d)),Bs(r.current,.65*(a*c[4]+d))}),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("hemisphereLight",{ref:t,args:["#ffffff","#4a4347",0]}),(0,M.jsx)("directionalLight",{ref:n,position:[2.5,4.5,5.2],intensity:0,color:"#fff7eb",...Hs}),(0,M.jsx)("directionalLight",{ref:i,position:[-4,2,-3],intensity:0,color:"#e6007a"}),(0,M.jsx)("directionalLight",{ref:o,position:[4,1.5,-4],intensity:0,color:"#01ffff"}),(0,M.jsx)("directionalLight",{ref:r,position:[-2,-2,4],intensity:0,color:"#ffe8b8"})]})}const bd=[9,4.2,8],yd=`\n  attribute vec4 seed;\n  uniform float uTime;\n  uniform float uFloor;\n  uniform float uPixels;\n  uniform float uBaseCount;\n  uniform float uExtraOpacity;\n  uniform vec2 uCenter;\n  uniform vec2 uOrigin;\n  uniform float uDensity;\n  uniform vec3 uMagenta;\n  uniform vec3 uCyan;\n  varying vec3 vColor;\n  varying float vAlpha;\n  varying float vSpin;\n  varying float vTilt;\n  varying float vBlur;\n  varying float vShape;\n  varying float vHaze;\n  void main() {\n    vec3 box = vec3(${bd.join(", ")});\n    float fall = 0.07 + 0.1 * seed.x;\n    float t = uTime + seed.w * 40.0;\n    vec3 p = position;\n    p.y = uFloor + mod(p.y - uTime * fall, box.y);\n    p.x += uTime * 0.035 + sin(t * (0.35 + 0.3 * seed.y)) * 0.22;\n    p.z += cos(t * (0.28 + 0.25 * seed.z)) * 0.16;\n    // The field repeats across the world; the box only picks the copy around the orbit target,\n    // so flakes hold their place while the camera flies to David.\n    p.xz = uOrigin + mod(p.xz - uOrigin + box.xz * 0.5, box.xz) - box.xz * 0.5;\n    vec2 edge = 1.0 - smoothstep(box.xz * 0.5 - 0.7, box.xz * 0.5, abs(p.xz - uOrigin));\n    float height = p.y - uFloor;\n    float reflectance = 1.0;\n    #ifdef MIRROR\n      p.y = uFloor - height;\n      p.xz += sin(uTime * 1.7 + p.zx * 9.0) * min(height * 0.016, 0.012);\n      // Where the eye ray to the mirrored flake crosses the surface, as in the water shader.\n      vec3 surface = mix(cameraPosition, p, (cameraPosition.y - uFloor) / (cameraPosition.y - p.y));\n      float radius = length(surface.xz - uCenter);\n      float facing = clamp(normalize(cameraPosition - p).y, 0.0, 1.0);\n      float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);\n      reflectance = min(fresnel * 2.65, 0.82) * exp(-radius * 0.62) * (1.0 - smoothstep(1.4, 7.5, radius));\n    #endif\n    vec4 mv = modelViewMatrix * vec4(p, 1.0);\n    gl_Position = projectionMatrix * mv;\n    float depth = -mv.z;\n    // Flakes of 0.014 to 0.054 units (the bird stands about 0.6 tall), capped so the ones\n    // grazing the lens stay cheap to fill.\n    gl_PointSize = min(uPixels * (0.014 + 0.04 * seed.y * seed.y) / depth, uPixels * 0.05);\n    vSpin = seed.z * 6.2832 + t * (seed.x - 0.5) * 1.6;\n    vTilt = abs(cos(t * (0.6 + seed.y) + seed.z * 3.0)) * 0.7 + 0.3;\n    vBlur = 0.35 - smoothstep(0.8, 3.0, depth) * 0.27;\n    vShape = seed.w * 6.2832;\n    vHaze = mix(1.0, 0.5, smoothstep(2.0, 9.0, depth));\n    vColor = fract(seed.z * 7.13) < 0.55 ? uMagenta : uCyan;\n    float ground = smoothstep(0.0, 0.12, height);\n    float top = 1.0 - smoothstep(box.y - 0.6, box.y, height);\n    float far = 1.0 - smoothstep(6.0, 11.0, depth);\n    vAlpha = ground * top * far * edge.x * edge.y * (0.55 + 0.45 * seed.x) * reflectance;\n    if (float(gl_VertexID) >= uBaseCount) vAlpha *= uExtraOpacity;\n    // Each flake has its own cutoff, so thinning fades flakes out one by one.\n    vAlpha *= 1.0 - smoothstep(uDensity, uDensity + 0.08, fract(seed.x * 37.1 + seed.w * 11.3));\n  }\n`;function wd({isMobile:e,degraded:t,stageRef:n,reducedMotion:i}){const o=e?400:1100,r=(0,a.useRef)(null),s=(0,a.useRef)(null),l=(0,a.useMemo)(()=>{const e=new Float32Array(3*o),t=new Float32Array(4*o);for(let a=0;a<o;a++){e[3*a]=(Math.random()-.5)*bd[0],e[3*a+1]=Math.random()*bd[1],e[3*a+2]=(Math.random()-.5)*bd[2];for(let e=0;e<4;e++)t[4*a+e]=Math.random()}const n=new ps.LoY;return n.setAttribute("position",new ps.THS(e,3)),n.setAttribute("seed",new ps.THS(t,4)),n},[o]);(0,a.useEffect)(()=>()=>l.dispose(),[l]);const[c,d]=(0,a.useMemo)(()=>{const t={uMagenta:{value:new ps.Q1f(gs.magenta)},uCyan:{value:new ps.Q1f(gs.ciano)},uOpacity:{value:0},uTime:{value:0},uFloor:{value:-.128},uPixels:{value:1},uBaseCount:{value:e?240:550},uExtraOpacity:{value:-1},uCenter:{value:new ps.I9Y},uOrigin:{value:new ps.I9Y},uDensity:{value:1}},n=(e,t)=>new ps.BKk({uniforms:e,defines:t,vertexShader:yd,fragmentShader:"\n  uniform float uOpacity;\n  varying vec3 vColor;\n  varying float vAlpha;\n  varying float vSpin;\n  varying float vTilt;\n  varying float vBlur;\n  varying float vShape;\n  varying float vHaze;\n  void main() {\n    vec2 q = gl_PointCoord - 0.5;\n    float halo = exp(-dot(q, q) * 19.0);\n    #ifdef MIRROR\n      // Water spreads the glint sideways and erases the flake's jagged silhouette.\n      q.y *= 1.55;\n      float flake = exp(-dot(q, q) * 12.0);\n    #else\n      q = mat2(cos(vSpin), -sin(vSpin), sin(vSpin), cos(vSpin)) * q;\n      q.y /= vTilt;\n      float a = atan(q.y, q.x);\n      float edge = 0.32 + 0.04 * sin(a * 3.0 + vShape) + 0.02 * sin(a * 7.0 + vShape * 2.3);\n      float flake = 1.0 - smoothstep(edge - vBlur, edge, length(q));\n    #endif\n    float alpha = mix(flake, 1.0, halo * 0.55);\n    if (alpha < 0.01) discard;\n    vec3 color = vColor * (0.9 + 0.6 * flake * vTilt) * vHaze;\n    gl_FragColor = vec4(color, alpha * uOpacity * vAlpha);\n    #include <colorspace_fragment>\n  }\n",transparent:!0,depthWrite:!1});return[n(t,{}),n({...t,uOpacity:{value:0}},{MIRROR:1})]},[e]);(0,a.useEffect)(()=>()=>{c.dispose(),d.dispose()},[c,d]);const{uniforms:u}=c;return(0,hs.F)(({clock:e,gl:a,camera:c,size:h,controls:p},m)=>{const{look:f,particlesOpacity:g,gridOpacity:x,lightsDavid:v,feet:b}=n.current,y=r.current,w=s.current;if(y.visible=f.particles&&g>.005,w.visible=y.visible&&"water"===f.floor&&x>.005&&c.position.y>-.128,!y.visible)return void(u.uExtraOpacity.value=-1);const j=t?0:1,k=u.uExtraOpacity.value;if(k!==j){const e=4*Math.min(m,.05),n=k<0?j:pd(k+(t?-e:e));u.uExtraOpacity.value=n,l.setDrawRange(0,n?o:u.uBaseCount.value)}u.uTime.value=i?0:e.elapsedTime,u.uOpacity.value=.85*g,d.uniforms.uOpacity.value=u.uOpacity.value*x,b&&u.uCenter.value.set(b.x,b.y),p&&u.uOrigin.value.set(p.target.x,p.target.z),u.uDensity.value=1-.6*v,u.uPixels.value=h.height*a.getPixelRatio()*.5*c.projectionMatrix.elements[5]}),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("points",{ref:r,geometry:l,material:c,visible:!1,frustumCulled:!1}),(0,M.jsx)("points",{ref:s,geometry:l,material:d,visible:!1,frustumCulled:!1})]})}const jd=new ps.Pq0,kd=new ps.YHV,Ad=new ps.YHV,Md=new ps.YHV,Sd=new ps.Pq0,Cd=new ps.Pq0,Pd={pos:new ps.Pq0,target:new ps.Pq0,fov:35},$d=Math.atan2(Ds.x,Ds.z);function zd({mode:e,phase:t,reducedMotion:n,stageRef:i,bleedTop:o,davidFocus:r,davidAutoRotate:s,onDavidInteract:l,onPhaseChange:c,readyFlags:d}){const{camera:u,size:h,gl:p}=(0,hs.D)();(0,a.useEffect)(()=>{const e=()=>p.setClearAlpha(p.getClearAlpha());return p.domElement.addEventListener("webglcontextrestored",e),()=>p.domElement.removeEventListener("webglcontextrestored",e)},[p]);const m=(0,a.useRef)(null),f=(0,a.useRef)(null),g=(0,a.useRef)(e),x=(0,a.useRef)(0),v=Math.max(h.height-o,1),b=(0,a.useMemo)(()=>function(e){const t=Math.max(e||1,.35),n=Math.max(7.2,10.6/t),a=Math.max(2.1,2.6/t),i=a-2.1,o=1.65*a,r=new ps.Pq0(.02*i-.06,ps.cj9.clamp(.35-.2*i,.1-.128,.16),.16-.03*i),s=al.clone(),l=Math.max(5.2,2.4/t),c=new ps.Pq0(.85,.28,4.1).normalize();return{"2d":{pos:new ps.Pq0(-n,hd.y,hd.z),target:hd.clone(),fov:14},"3d":{pos:new ps.Pq0(r.x+.776*o,r.y+.299*o,r.z+.555*o),target:r,fov:35},david:{pos:s.clone().addScaledVector(c,l),target:s,fov:30}}}(h.width/v),[h.width,v]);(0,a.useLayoutEffect)(()=>{o>0?u.setViewOffset(h.width,v,0,-o,h.width,h.height):(u.aspect=h.width/v,u.clearViewOffset())},[u,h.width,h.height,v,o]),(0,a.useEffect)(()=>{f.current=r?Math.atan2(r.normal[0],r.normal[2]):null},[r]);const y=e=>{u.near!==e&&(u.near=e,u.updateProjectionMatrix())},w=(e,t,n)=>{u.position.copy(e),u.fov!==n&&(u.fov=n,u.updateProjectionMatrix()),u.lookAt(t),m.current&&m.current.target.copy(t)},j=e=>{const t=i.current,[n,a]=function(e,t){return"2d"===e?["2d->3d",1]:"3d"===e?"2d"===t?["2d->3d",-1]:["3d->david",1]:["3d->david",-1]}(e,g.current),o=dd[n],r={pos:u.position.clone(),target:(m.current?m.current.target:b["2d"].target).clone(),fov:u.fov};t.transitionCount+=1,t.transition={id:t.transitionCount,key:n,dir:a,returnFlight:"3d->david"===n&&"david"===e,cameraTarget:r.target,time:a>0?0:o.duration,from:a>0?r:gd(b[o.from]),to:a>0?gd(b[o.to]):r},t.phase=n,c?.(fd(n,a))},k=e=>{const t=i.current;t.transition=null,t.phase=e,y(.1),e===g.current?c?.(e):j(e)},A=e=>{const t=i.current;t.transition=null,t.phase=e,y(.1);const n=b[e];w(n.pos,n.target,n.fov),c?.(e)};(0,a.useLayoutEffect)(()=>{A(e),x.current=h.width/v},[u]),(0,a.useEffect)(()=>{const t=i.current;if(g.current===e&&(!n||!t.transition))return;if(g.current=e,n)return void A(e);const a=t.transition;if(!a)return void j(t.phase);const o=dd[a.key],r=a.dir>0?o.to:o.from,s=a.dir>0?o.from:o.to;Math.abs(ud[e]-ud[s])<Math.abs(ud[e]-ud[r])&&(a.dir=-a.dir,c?.(fd(a.key,a.dir)))},[e,n]),(0,a.useLayoutEffect)(()=>{const e=h.width/v;if(Math.abs(e-x.current)<.005)return;x.current=e;const{phase:t}=i.current;if("2d"===t||"3d"===t){const e=b[t];w(e.pos,e.target,e.fov)}},[h.width,v,b]);const S={"2d->3d":(e,t)=>{const{from:n,to:a}=t,i=pd(t.time/dd["2d->3d"].duration),o=md(0,1,i);Ad.setFromVector3(jd.copy(n.pos).sub(n.target)),Md.setFromVector3(jd.copy(a.pos).sub(a.target));let r=Md.theta-Ad.theta;r<-Math.PI&&(r+=2*Math.PI),r>Math.PI&&(r-=2*Math.PI);let s=n.fov+(a.fov-n.fov)*o;const l=2*Ad.radius*Math.tan(n.fov*Math.PI/360),c=2*Md.radius*Math.tan(a.fov*Math.PI/360),d=Math.exp(Math.log(Math.max(l,.01))+(Math.log(Math.max(c,.01))-Math.log(Math.max(l,.01)))*o);if(kd.set(d/(2*Math.tan(s*Math.PI/360)),Ad.phi+(Md.phi-Ad.phi)*o,Ad.theta+r*o),kd.radius>12){const e=Math.cos(kd.theta-$d);kd.radius-=(kd.radius-12)*md(.72,.97,e),s=360/Math.PI*Math.atan(d/(2*kd.radius))}Sd.lerpVectors(n.target,a.target,o),Cd.setFromSpherical(kd).add(Sd),w(Cd,Sd,s),e.polyReveal=md(.05,.49,i),e.polyOpacity=1-md(.42,.49,i),e.wireOpacity=md(.01,.14,i),e.node3dBlend=md(.08,.49,i),e.nodesOpacity=1,e.gridOpacity=md(.08,.92,i),e.particlesOpacity=md(.24,.95,i),e.lights3d=md(.02,.74,i),e.lightsDavid=0},"3d->david":(e,t)=>{const n=t.time;!function(e,t,n,a,i,o,r){const s=i?n:t,l=i?t:n;if(yl.setFromVector3(bl.subVectors(s.pos,s.target)),wl.setFromVector3(bl.subVectors(l.pos,l.target)),i){const i=gl-e,r=kl(0,xl,i),s=jl((i-xl)/(vl-xl)),l=kl(.06,.92,s),c=Math.sin(Math.PI*l);yl.theta+=Ml(wl.theta-yl.theta)*l-.38*c,yl.phi=Al(Al(yl.phi,1.32,r),wl.phi,l)-.15*c,yl.radius=Al(Al(yl.radius,2.25,r),wl.radius,l);const d=1+.95*kl(.46,2.48,i),u=kl(vl,gl,i);yl.radius/=Al(1/d,1,u),a.target.copy(n.target).lerp(o,r),s>0&&Sl(s,o,a.target),a.target.y=Al(a.target.y,t.target.y,l)+.42*c,a.target.x+=t.target.x*l,a.target.z+=t.target.z*l,a.fov=Al(n.fov,t.fov,l)}else{const i=jl((e-ml)/(fl-ml)),s=kl(0,ml,e),l=kl(0,.42,i),c=kl(.42,1,i),d=kl(ml+.66*(fl-ml),gl,e),u=1.46;yl.theta+=Ml(u-yl.theta)*l+(wl.theta-u)*c,yl.phi=Al(Al(yl.phi,1.33,l),wl.phi,c);const h=5.8/Math.min(1,Math.max(.35,r)),p=Math.min(10,h),m=Al(yl.radius,Math.max(yl.radius,p),s);if(yl.radius=Al(Al(m,p,l),wl.radius,c),a.fov=Al(t.fov,n.fov,c),h>p){const e=360*Math.atan(Math.tan(t.fov*Math.PI/360)*h/p)/Math.PI;a.fov+=(e-t.fov)*s*(1-c)}a.target.lerpVectors(t.target,o,kl(.1,.81,i)),a.target.y=Al(t.target.y,o.y,kl(0,.56,i)),a.target.lerp(n.target,d)}a.pos.setFromSpherical(yl).add(a.target)}(n,t.from,t.to,Pd,t.returnFlight,nl,u.aspect),y(.01),w(Pd.pos,Pd.target,Pd.fov),t.cameraTarget=Pd.target;const a=t.returnFlight,i=a?1-md(.55,2.35,n):1-md(0,.55,n);e.polyOpacity=0,e.polyReveal=1,e.wireOpacity=i,e.node3dBlend=1,e.nodesOpacity=1-md(0,a?.72:.4,n);const o=ml+.23;a?(e.waterBlend=md(1.22,2.46,n),e.gridOpacity=1-e.waterBlend,e.lights3d=i):(e.gridOpacity=1-md(ml,o,n),e.waterBlend=md(o,2.15,n),e.lights3d=1-md(ml,2.15,n)),e.particlesOpacity=1,e.lightsDavid=1-e.lights3d}};(0,hs.F)((e,t)=>{const a=Math.min(t,.05),o=i.current,r=m.current;o.waterOpacity=1,o.waterBlend="david"===o.phase?1:0;const s=o.transition;if(s){const e=dd[s.key];return!d.current.rig||"3d->david"===s.key&&!d.current.david||(s.time=Math.max(0,Math.min(e.duration,s.time+a*s.dir))),o.canaryInteractive=!1,o.davidInteractive=!1,S[s.key](o,s),void(s.dir>0&&s.time>=e.duration?k(e.to):s.dir<0&&s.time<=0&&k(e.from))}if("2d"===o.phase){const e=b["2d"];w(e.pos,e.target,e.fov),o.polyOpacity=1,o.polyReveal=0,o.wireOpacity=0,o.node3dBlend=0,o.nodesOpacity=1,o.gridOpacity=0,o.particlesOpacity=0,o.lights3d=0,o.lightsDavid=0,o.canaryInteractive=!0,o.davidInteractive=!1}else if("3d"===o.phase)o.polyOpacity=0,o.polyReveal=1,o.wireOpacity=1,o.node3dBlend=1,o.nodesOpacity=1,o.gridOpacity=1,o.particlesOpacity=1,o.lights3d=1,o.lightsDavid=0,o.canaryInteractive=!0,o.davidInteractive=!1;else if("david"===o.phase){if(o.polyOpacity=0,o.polyReveal=1,o.wireOpacity=0,o.node3dBlend=1,o.nodesOpacity=0,o.gridOpacity=0,o.particlesOpacity=1,o.lights3d=0,o.lightsDavid=1,o.canaryInteractive=!1,o.davidInteractive=!0,r&&"water"===o.look.floor){const e=u.position.distanceTo(r.target);r.maxPolarAngle=Math.min(.64*Math.PI,Math.acos((.05-r.target.y)/e)),u.position.y<.04&&(kd.setFromVector3(jd.copy(u.position).sub(r.target)),kd.phi=r.maxPolarAngle,u.position.setFromSpherical(kd).add(r.target),u.lookAt(r.target))}else r&&(r.maxPolarAngle=.64*Math.PI);if(null!==f.current&&r){kd.setFromVector3(jd.copy(u.position).sub(r.target));const e=Math.atan2(Math.sin(f.current-kd.theta),Math.cos(f.current-kd.theta));Math.abs(e)<.01?f.current=null:(kd.theta+=e*(n?1:Math.min(1,5*a)),u.position.setFromSpherical(kd).add(r.target),r.update())}}},-.75);const C="3d"===t||"david"===t,P="david"===t;return(0,M.jsx)(us.N,{ref:m,makeDefault:!0,target:hd,enabled:C,enablePan:!1,enableDamping:P,minDistance:P?1.1:1,maxDistance:P?7.5:"3d"===t?12:40,minPolarAngle:P?.16*Math.PI:Math.PI/2.8,maxPolarAngle:P?.64*Math.PI:Math.PI/2-.04,autoRotate:P&&s&&!n,autoRotateSpeed:.65,onStart:()=>{f.current=null,P&&l?.()}})}function Id(e){return{...(0,hs.f)(e),compute(e,{gl:t,pointer:n,raycaster:a,camera:i}){const o=t.domElement.getBoundingClientRect();n.set((e.clientX-o.left)/o.width*2-1,1-(e.clientY-o.top)/o.height*2),a.setFromCamera(n,i)}}}function Fd({stageRef:e}){return(0,a.useEffect)(()=>{const t={nodes:()=>e.current.davidInteractive&&e.current.getDavidNodes?e.current.getDavidNodes():e.current.getCanaryNodes?e.current.getCanaryNodes():[],phase:()=>e.current.phase,triggerGlitch:()=>e.current.triggerCanaryGlitch?.(),pokeCanary:()=>e.current.pokeCanary?.()};return void 0!==window.Cypress&&(window.__interactiveModel=t),()=>{window.__interactiveModel===t&&delete window.__interactiveModel}},[e]),null}function Nd({stageRef:e,readyFlags:t,request:n,reveal:i}){const o=(0,hs.D)(e=>e.invalidate),r=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{r.current=null,o()},[n,o]),(0,hs.F)(({gl:a})=>{const{phase:s,look:l,waterOpacity:c,waterRendered:d}=e.current;if("2d"!==s&&!t.current.rig)return;if("david"===s&&!t.current.david)return;const u=a.info.render.frame;null===r.current&&(r.current=u,e.current.waterRendered=!1),r.current===u||"water"===l.floor&&c>.005&&!d?o():i(n)}),null}function Td(e,t){return e.width===t.width&&e.height===t.height&&e.texture.type===t.texture.type&&e.texture.format===t.texture.format&&e.texture.minFilter===t.texture.minFilter&&e.texture.magFilter===t.texture.magFilter}class Ld extends Cs.bv{constructor(e){super({...e,blendFunction:Cs.cf.ADD,mipmapBlur:!1,kernelSize:Cs.h_.SMALL})}update(e,t,n){const a=this.uniforms.get("map");if(!this.intensity)return void(a.value=null);const i=this.blurPass,{blurMaterial:o,copyMaterial:r,renderTargetA:s,renderTargetB:l}=i,c=this.renderTarget;if(!this.luminancePass.enabled||this.mipmapBlurPass.enabled||i.renderToScreen||o.kernelSize!==Cs.h_.SMALL||r.dithering||r.channelWeights||1!==r.uniforms.opacity.value||r.depthWrite||!r.colorWrite||0!==r.blending||ps.ppV.workingColorSpace!==ps.Zr2||1016!==c.texture.type||1023!==c.texture.format||!Td(s,c)||!Td(l,c))return a.value=this.texture,void super.update(e,t,n);this.luminancePass.render(e,t);let d=this.luminancePass.renderTarget;const u=o.kernelSequence;i.fullscreenMaterial=o;try{for(let t=0;t<u.length;t++){const n=t%2===0?s:l;o.kernel=u[t],o.inputBuffer=d.texture,e.setRenderTarget(n),e.render(i.scene,i.camera),d=n}a.value=d.texture}finally{i.fullscreenMaterial=r}}}const Dd=(0,hs.e)(Ld);function _d({stageRef:e,config:t,degraded:n,glitching:i,multisampling:o,sceneEffects:r,low:s}){const l=(0,a.useCallback)(e=>{e&&(e.multisampling=o)},[o]),c=(0,a.useRef)(null),d=(0,a.useRef)(null),u=(0,a.useRef)(null),h=(0,a.useRef)(null),[p,m]=(0,a.useState)(!n),f=(0,a.useRef)(n?0:1),g=r&&!s,x=(0,a.useMemo)(()=>{const{lights3d:t,lightsDavid:n}=e.current,a=new ps.nc$(1-pd(t+n));return{effect:new Cs.Mj("PaperAlpha","\n  uniform float paperWeight;\n  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {\n    outputColor = inputColor;\n    float a = inputColor.a;\n    if (paperWeight > 0.0 && a < 1.0) {\n      vec3 straight = clamp(inputColor.rgb / max(a, 1e-6), 0.0, 1.0);\n      vec3 encoded = sRGBTransferOETF(vec4(straight, a)).rgb * a;\n      // The pass still applies its normal output transfer after all effects.\n      vec3 paper = sRGBTransferEOTF(vec4(encoded, a)).rgb;\n      outputColor.rgb = mix(inputColor.rgb, paper, paperWeight);\n    }\n  }\n",{blendFunction:Cs.cf.SRC,uniforms:new Map([["paperWeight",a]])}),weight:a}},[e]);return(0,a.useEffect)(()=>()=>x.effect.dispose(),[x]),(0,hs.F)((a,i)=>{const{lights3d:o,lightsDavid:r}=e.current,s=pd(o+r);if(x.weight.value=1-s,d.current&&(d.current.blendMode.opacity.value=s),c.current){const e=4*Math.min(i,.05);f.current=pd(f.current+(n?-e:e)),c.current.intensity=t.bloom.intensity*o*f.current,n&&p&&!f.current&&m(!1)}else g||(f.current=n?0:1);n||p||m(!0),u.current&&(u.current.blendMode.opacity.value=o),h.current&&(h.current.blendMode.opacity.value=.35*o)}),(0,M.jsxs)(Ss.s0,{ref:l,multisampling:0,autoClear:!1,children:[g&&p&&(0,M.jsx)(Dd,{ref:c,args:[t.bloom]}),i&&(0,M.jsx)(Ss.yO,{active:!0,mode:Cs.Tg.CONSTANT_WILD,strength:t.glitch.strength}),(0,M.jsx)(Ss.bt,{ref:d,mode:Cs.se.NEUTRAL,blendFunction:Cs.cf.NORMAL}),r&&(0,M.jsx)(Ss.fE,{ref:u,offset:.3,darkness:.55}),r&&(0,M.jsx)(Ss.fL,{ref:h,premultiply:!0,blendFunction:Cs.cf.SOFT_LIGHT,opacity:.35}),(0,M.jsx)("primitive",{object:x.effect})]})}function Ed(e,t,n){const a=new ps.Z58,i="studio"===e||"storm"===e,o=t&&Es[t];if((i||o||"neon"===e)&&a.add(new ps.dth),i||o){const e=i||o[4]?4:3;for(let t=0;t<e;t++){const e=new ps.ZyN;e.castShadow=n&&i&&0===t,a.add(e)}}if("storm"===e)a.add(new ps.HiM,new ps.HiM,new ps.HiM);else if("noir"===e){const e=new ps.ZyN;e.castShadow=n,a.add(e,new ps.ZyN)}else Ks[e]&&Ks[e].forEach(({type:e},t)=>{if("ambient"===e)return;const i="spot"===e?new ps.nCl:"point"===e?new ps.HiM:"hemisphere"===e?new ps.dth:new ps.ZyN;i.castShadow=n&&0===t,a.add(i)});return a}function Rd({runtime:e,children:t,look:n,degraded:i}){const{gl:o,camera:r}=(0,hs.D)(),s=(0,a.useRef)(null),{lighting:l,davidLighting:c}=n,d="off"!==n.floor;return(0,a.useEffect)(()=>{if(!e&&!s.current)return;const t=new ps.YJl;if(e){for(const n of e.meshes){const a=n.clone(!1);a.material=i?e.lowPlumage:e.fullPlumage,t.add(a)}if(!i)for(const n of e.contours)t.add(n.clone(!1))}else s.current.traverse(e=>{if(!e.isMesh)return;(Array.isArray(e.material)?e.material[0]:e.material).isMeshStandardMaterial&&t.add(e.clone(!1))});const n=new ps.nWS(1,1,{type:1016,depthBuffer:!1}),a=o.getRenderTarget();try{o.setRenderTarget(n),o.compileAsync(t,r,Ed(l,c,d)),o.compileAsync(t,r,Ed(null,c,!1)),e&&"studio"!==l&&"storm"!==l&&o.compileAsync(t,r,Ed(l,null,d))}finally{o.setRenderTarget(a),n.dispose()}},[o,r,e,i,l,c,d]),t?(0,M.jsx)("group",{ref:s,children:t}):null}function Bd({mode:e="2d",reducedMotion:t=!1,bleedTop:n=0,nodes:i=[],selectedNodeId:o=null,onNodeHover:r,onNodeSelect:s,placements:l=[],heat:c=[],davidFocus:d=null,davidAutoRotate:u=!1,davidHoveredId:h=null,davidSelectedId:p=null,onDavidHover:m,onDavidSelect:f,onDavidInteract:g,onPhaseChange:x,look:v,onAnimationsChange:b,onAnimationStateChange:y,onSlow:w,ariaLabel:j}){const k=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),[A]=(0,a.useState)(()=>window.matchMedia("(pointer: coarse)")),S=A.matches&&Math.min(window.innerWidth,window.innerHeight)<=600||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4,C=xs.canary,P=(0,a.useRef)(null),[$,z]=(0,a.useState)(()=>window.innerWidth*window.innerHeight);(0,a.useLayoutEffect)(()=>{const e=new ResizeObserver(([e])=>{const{width:t,height:n}=e.contentRect;t&&n&&z(t*n)});return e.observe(P.current),()=>e.disconnect()},[]);const I="low"===v.quality,F="max"===v.quality,[N,T]=(0,a.useState)(()=>window.devicePixelRatio||1);(0,a.useEffect)(()=>{const e=window.matchMedia(`(resolution: ${N}dppx)`),t=()=>T(window.devicePixelRatio||1);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[N]);const L=Math.min(N,S?1:k?1.25:1.5),[D,_]=(0,a.useState)(()=>k?Math.min(1,L):L),E=S||k?4e6:64e5,R=F?E:I?14e5:S?18e5:28e5,B=Math.sqrt(R/Math.max(1,$)),H=Math.min(L,B),W=F?Math.min(2.5,Math.max(2,1.25*N),B):I?Math.min(N,.85,B):Math.min(D,H),q=I||!F&&(S||W<1),O=F?!S&&!k&&$*W*W*2<=E:!q&&W<1.5&&W<B,V=(0,a.useCallback)(e=>{I||F||_(t=>{const n=Math.min(t,H),a=Math.min(H,Math.max(.75,n+e));return a===n?t:a})},[I,F,H]),[G,U]=(0,a.useState)(e),Y=(0,a.useMemo)(()=>({quality:v.quality,degraded:q}),[v.quality,q]),[K,X]=(0,a.useState)(null),Z=null!==K,Q=K!==Y,J=(0,a.useRef)({rig:!1,david:!1}),ee=(0,a.useRef)({phase:e,transition:null,transitionCount:0,degraded:q,paused:!1,polyOpacity:"2d"===e?1:0,polyReveal:"2d"===e?0:1,wireOpacity:"3d"===e?1:0,node3dBlend:"3d"===e?1:0,nodesOpacity:"david"===e?0:1,gridOpacity:"3d"===e?1:0,waterBlend:"david"===e?1:0,waterOpacity:1,particlesOpacity:"2d"===e?0:1,lights3d:"3d"===e?1:0,lightsDavid:"david"===e?1:0,canaryInteractive:"david"!==e,davidInteractive:"david"===e,getCanaryNodes:null,getDavidNodes:null,canaryHit:null,pokeCanary:null,look:v,waterRendered:!1,rigShowcase:!1});ee.current.look=v,ee.current.degraded=q;const te=v.pokeNonce;(0,a.useEffect)(()=>{te&&ee.current.pokeCanary?.()},[te]);const ne=v.glitchNonce,[ae,ie]=(0,a.useState)(!1);(0,a.useEffect)(()=>{if(!ne)return;if("david"===ee.current.phase)return void ee.current.triggerCanaryGlitch?.("tap");ie(!0);const e=window.setTimeout(()=>ie(!1),650);return()=>window.clearTimeout(e)},[ne]);const oe=(0,a.useCallback)(e=>{U(e),x?.(e)},[x]),[re,se]=(0,a.useState)(null),le=(0,a.useCallback)((e,t)=>{J.current.rig=e,se(e?t:null)},[]),ce=function(e){const[t]=(0,a.useState)(()=>({jobs:new Set,mounted:!1}));return t.blocking=e,(0,a.useLayoutEffect)(()=>(t.mounted=!0,()=>{t.mounted=!1,queueMicrotask(()=>{if(!t.mounted){for(const e of t.jobs)e.owners.delete(t),e.owners.size||e.finish();t.jobs.clear()}})}),[t]),t}(t),de=(0,a.useCallback)(e=>{J.current.david=e},[]);(0,a.useEffect)(()=>{ls.p.preload(pc,!1),ls.p.preload(Sc,!1),hs.H.preload(ps.Tap,Cc),ls.p.preload(Js,tl),ls.p.preload(el,tl)},[]);const ue=(0,a.useMemo)(()=>({pointers:new Map,dragged:!1,hit:!1,move(e){const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,a=e.clientY-t.y;n*n+a*a>36&&(this.dragged=!0)},isTap(e){return this.pointers.has(e.pointerId)&&!this.dragged&&0===e.button}}),[]);(0,a.useEffect)(()=>{const e=P.current;if(!e)return;const t=t=>{ee.current.canaryInteractive&&(e.contains(t.target)||ue.pointers.size)&&(ue.pointers.size?ue.dragged=!0:(ue.dragged=!1,ue.hit=!1,r?.(null)),ue.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))},n=e=>ue.move(e),a=e=>{ee.current.canaryInteractive&&ue.isTap(e)&&!ue.hit&&s?.(null)},i=e=>{ue.pointers.delete(e.pointerId)},o=e=>{ue.dragged=!0,i(e)};return window.addEventListener("pointerdown",t,!0),window.addEventListener("pointermove",n,!0),window.addEventListener("pointerup",n,!0),e.addEventListener("pointerup",a),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",o),()=>{window.removeEventListener("pointerdown",t,!0),window.removeEventListener("pointermove",n,!0),window.removeEventListener("pointerup",n,!0),e.removeEventListener("pointerup",a),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",o)}},[ue,s,r]);const he="2d"!==G;return(0,M.jsxs)(rd,{ref:P,"data-ready":Z,"aria-busy":Q,children:[(0,M.jsx)(cd,{ready:Z,switching:Z&&Q,bleedTop:n}),(0,M.jsxs)(Ms.Hl,{events:Id,frameloop:ee.current.paused?"never":"demand",gl:{antialias:!1},camera:{manual:!0,near:.1,far:1e3,fov:35},shadows:"percentage",dpr:W,role:"img","aria-label":j,children:[(0,M.jsx)(xd,{config:C,stageRef:ee,reducedMotion:t}),(0,M.jsx)(vd,{stageRef:ee}),(0,M.jsx)(Qs,{stageRef:ee}),(0,M.jsx)(Zs,{stageRef:ee,reducedMotion:t}),(0,M.jsx)(wd,{isMobile:k,degraded:q,stageRef:ee,reducedMotion:t}),(0,M.jsxs)(a.Suspense,{fallback:null,children:[(0,M.jsx)(wc,{stageRef:ee}),(0,M.jsx)(Mc,{nodesData:i,selectedNodeId:o,onNodeSelect:s,onNodeHover:r,gesture:ue,stageRef:ee,config:C}),(0,M.jsx)(Fd,{stageRef:ee}),Q&&(0,M.jsx)(Nd,{stageRef:ee,readyFlags:J,request:Y,reveal:X})]}),(0,M.jsx)(a.Suspense,{fallback:null,children:(0,M.jsx)(Rd,{look:v,children:(0,M.jsx)(pl,{normalOwner:ce,stageRef:ee,placements:l,heat:c,hoveredId:h,selectedId:p,onHover:m,onSelect:f,onReady:de})})}),(0,M.jsx)(a.Suspense,{fallback:null,children:(0,M.jsx)(nd,{stageRef:ee,reducedMotion:t,onReady:le,onAnimationsChange:b,onAnimationStateChange:y})}),re&&(0,M.jsx)(Rd,{look:v,runtime:re,degraded:q}),he&&(0,M.jsx)(_d,{stageRef:ee,config:C,degraded:q,glitching:ae,multisampling:O?2:0,sceneEffects:"david"!==G,low:I}),(0,M.jsx)(zd,{mode:e,phase:G,reducedMotion:t,stageRef:ee,bleedTop:n,davidFocus:d,davidAutoRotate:u,onDavidInteract:g,onPhaseChange:oe,readyFlags:J}),(0,M.jsx)(Ys,{stageRef:ee,y:-.128,reducedMotion:t,isMobile:k,degraded:q}),(0,M.jsx)(id,{stageRef:ee,wrapperRef:P,reducedMotion:t,selectedNodeId:o,glitching:ae,adjustDpr:V,settled:!Q,onSlow:w})]})]})}var Hd=n(6520);const Wd=e=>{const t=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),n=e.config?e.config:xs.canary,i=(0,a.useRef)(null),o=(0,a.useMemo)(()=>({pointers:new Map,dragged:!1,hit:!1,move(e){const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,a=e.clientY-t.y;n*n+a*a>36&&(this.dragged=!0)},isTap(e){return this.pointers.has(e.pointerId)&&!this.dragged&&0===e.button}}),[]);return(0,a.useEffect)(()=>{const t=i.current,n=n=>{(t.contains(n.target)||o.pointers.size)&&(o.pointers.size?o.dragged=!0:(o.dragged=!1,o.hit=!1,e.onNodeHover?.(null)),o.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}))},a=e=>o.move(e),r=t=>{o.isTap(t)&&!o.hit&&e.onNodeSelect?.(null)},s=e=>{o.pointers.delete(e.pointerId)},l=e=>{o.dragged=!0,s(e)};return window.addEventListener("pointerdown",n,!0),window.addEventListener("pointermove",a,!0),window.addEventListener("pointerup",a,!0),t.addEventListener("pointerup",r),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",l),()=>{window.removeEventListener("pointerdown",n,!0),window.removeEventListener("pointermove",a,!0),window.removeEventListener("pointerup",a,!0),t.removeEventListener("pointerup",r),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",l)}},[o,e.onNodeSelect,e.onNodeHover]),(0,M.jsx)("div",{ref:i,style:{width:"100%",height:"100%"},children:(0,M.jsxs)(Ms.Hl,{shadows:!0,dpr:[1,2],performance:{min:.1},role:"img","aria-label":e.ariaLabel,children:[(0,M.jsx)(Hd.u,{makeDefault:!0,position:n.cameraPosition,fov:n.cameraFov??50,near:.1,far:1e3,zoom:1}),(0,M.jsx)(js,{config:n}),(0,M.jsx)("gridHelper",{position:n.gridPosition,color:gs.black,args:[40,40]}),(0,M.jsxs)(a.Suspense,{fallback:null,children:[(0,M.jsx)(ws,{scale:n.model.scale,objectUrl:e.objectUrl??n.objectUrl,meshColorIndex:n.meshColorIndex,meshScale:n.meshScale,model:n.model}),(0,M.jsx)(bs,{objectUrl:e.objectUrl,nodesData:e.nodes,selectedNodeId:e.selectedNodeId,onNodeSelect:e.onNodeSelect,onNodeHover:e.onNodeHover,gesture:o,config:n}),(0,M.jsx)(ks,{count:t?50:200}),(0,M.jsxs)(Ss.s0,{multisampling:16,children:[(0,M.jsx)(Ss.mK,{mipmapBlur:!1,kernelSize:Cs.h_.SMALL,luminanceThreshold:n.bloom.luminanceThreshold,luminanceSmoothing:n.bloom.luminanceSmoothing,intensity:n.bloom.intensity}),(0,M.jsx)(Ss.yO,{delay:n.glitch.delay,strength:n.glitch.strength,duration:n.glitch.duration})]})]}),(0,M.jsx)(As,{config:n})]})})},qd={...xs.gil,bloom:{kernelSize:1,luminanceThreshold:.1,luminanceSmoothing:.05,intensity:.1}},Od=()=>{window.scrollTo(0,0);const e=(0,o.Zp)(),t=ut().memberEntries,n=(0,a.useMemo)(()=>t.data?.map(({accountId:e})=>e),[t.data]),[i,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)({}),c=(0,a.useMemo)(()=>Object.fromEntries((n??[]).map(e=>[e,{hash:e,name:"unknown",level:"cyborg"}])),[n]),d=()=>r(!1),{search:u}=(0,o.zy)(),h=t=>e(t+u);return(0,M.jsxs)(M.Fragment,{children:[s?.hash&&(0,M.jsx)(qt,{accountId:s.hash,show:i,onClose:d,placement:"start"}),(0,M.jsxs)(Ud,{nogutters:"true",children:[(0,M.jsx)("div",{className:"position-absolute h-100",children:n?(0,M.jsx)(Wd,{objectUrl:"./static/gil.glb",nodes:n.map(e=>({hash:e,name:"Unknown",level:c[e]?.level})),selectedNodeId:i?s.hash:null,onNodeSelect:e=>{null!==e?(r(!0),l(c[e])):d()},ariaLabel:"Interactive Gilberto Gil: Kappa Sigma Mu members",config:qd}):(0,M.jsx)(Rt,{})}),(0,M.jsx)(Yd,{xs:0,lg:8}),(0,M.jsxs)(Yd,{xs:12,lg:4,children:[(0,M.jsx)("h1",{className:"d-none d-lg-block",children:"Join the"}),(0,M.jsx)(Gd,{className:"d-none d-lg-block",src:Er,alt:"Kappa Sigma Mu Title",width:800,style:{margin:"-140px -180px"}}),(0,M.jsxs)(Vd,{children:[(0,M.jsxs)(pa,{onClick:()=>h("/explore/bidders"),children:["Explore",(0,M.jsx)("br",{}),"Society"]}),(0,M.jsxs)(pa,{onClick:()=>h("/guide"),children:["Cyborg",(0,M.jsx)("br",{}),"Guide"]}),(0,M.jsxs)(ma,{onClick:()=>h("/futurivel"),children:["About the",(0,M.jsx)("br",{})," partnership"]})]})]})]})]})},Vd=l.Ay.div`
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
`,Gd=l.Ay.img`
  margin: 50px 0;
  display: block;
  @media (max-width: 1024px) {
    width: 80px;
    height: 80px;
    margin: 10px 0;
  }
`,Ud=(0,l.Ay)(Ft.A)`
  --bs-gutter-x: 0;
  height: 85vh;
  width: 100%;
`,Yd=(0,l.Ay)(Nt.A)`
  align-items: center;
  margin-bottom: auto;
  margin-top: auto;
  z-index: 1;
`,Kd=()=>{const{search:e,hash:t}=(0,o.zy)();return(0,M.jsx)(r.C5,{replace:!0,to:{pathname:"/profile",search:e,hash:t}})};var Xd=n(7472),Zd=n(3406);function Qd({placement:e,regions:t,onClose:n,onViewProfile:i}){const o=(0,a.useId)(),{memberEntries:r,suspendedMembers:s}=ut(),{address:l,p:c,lo:d,hi:u,alts:h}=e,m=r.data?.find(({accountId:e})=>e===l)?.member,f=m?"Member":s.data?.includes(l)?"Suspended":r.data&&s.data?"Former member":null,g=`${Math.round(100*d)}\u2013${Ns(u)}`;return(0,M.jsxs)(Jd,{"data-testid":"anatomy-card",role:"region","aria-labelledby":o,children:[(0,M.jsx)(eu,{children:(0,M.jsx)(Ct,{accountId:l})}),(0,M.jsxs)(tu,{children:[(0,M.jsx)(nu,{"aria-label":"Close",variant:"white",onClick:n}),(0,M.jsx)(au,{id:o,tabIndex:-1,children:(0,M.jsx)(Wa,{accountId:l})}),(0,M.jsxs)("div",{className:"d-flex flex-wrap gap-2",children:[f&&(0,M.jsx)(he.A,{pill:!0,bg:m?"primary":"secondary",children:f}),m&&(0,M.jsxs)(he.A,{pill:!0,bg:"danger",children:["Strikes: ",m.strikes]})]}),(0,M.jsxs)(iu,{children:[t[e.region].label," ",(0,M.jsxs)("span",{children:["\xb7 ",Fs(e)]})]}),(0,M.jsxs)(ou,{children:[(0,M.jsx)("strong",{children:Ns(c)})," confident ",(0,M.jsxs)("span",{children:["\xb7 95% CI ",g]})]}),(0,M.jsxs)(ru,{role:"img","aria-label":`Placement confidence ${Ns(c)}, 95% confidence interval ${g}`,children:[(0,M.jsx)(su,{style:{left:Ns(d),width:`${Math.max(100*(u-d),1)}%`}}),(0,M.jsx)(lu,{style:{left:Ns(c)}})]}),h.length>0&&(0,M.jsxs)(cu,{children:["Or: ",h.map(([e,n])=>`${t[e].label} ${Ns(n)}`).join(", ")]}),(0,M.jsxs)(du,{type:"button",onClick:i,children:["View Profile ",(0,M.jsx)(p.Z0P,{"aria-hidden":"true"})]})]})]})}const Jd=l.Ay.section`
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
`,eu=l.Ay.div`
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
`,tu=l.Ay.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 14px 12px 8px;
  }
`,nu=(0,l.Ay)(Zd.A)`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 8px;
  font-size: 10px;
`,au=l.Ay.h2`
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
`,iu=l.Ay.p`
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
`,ou=l.Ay.p`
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
`,ru=l.Ay.div`
  position: relative;
  height: 8px;
  margin-bottom: 8px;
  border-radius: 4px;
  background: ${e=>e.theme.colors.black};
`,su=l.Ay.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 4px;
  background: ${e=>e.theme.colors.primary};
  opacity: 0.55;
`,lu=l.Ay.span`
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 2px;
  margin-left: -1px;
  background: ${e=>e.theme.colors.white};
`,cu=l.Ay.p`
  margin: 0 0 6px;
  font-size: 12px;
  color: ${e=>e.theme.colors.grey};
`,du=l.Ay.button`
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
`;function uu({accountId:e,strikes:t,onClose:n,onViewProfile:i}){const o=(0,a.useId)();return(0,M.jsxs)(hu,{"data-testid":"member-preview-card",role:"region","aria-labelledby":o,children:[(0,M.jsx)(pu,{children:(0,M.jsx)(Ct,{accountId:e,thumbnail:!0})}),(0,M.jsxs)(mu,{children:[(0,M.jsx)(fu,{"aria-label":"Close",variant:"white",onClick:n}),(0,M.jsx)(gu,{id:o,tabIndex:-1,children:(0,M.jsx)(Wa,{accountId:e})}),(0,M.jsxs)("div",{className:"d-flex flex-wrap gap-2",children:[(0,M.jsx)(he.A,{pill:!0,bg:"primary",children:Cn.cyborg.name}),(0,M.jsxs)(he.A,{pill:!0,bg:"danger",children:["Strikes: ",t]})]}),(0,M.jsx)(xu,{children:e}),(0,M.jsxs)(vu,{variant:"link",onClick:i,children:["View Profile ",(0,M.jsx)(p.Z0P,{"aria-hidden":"true"})]})]})]})}const hu=l.Ay.section`
  display: grid;
  grid-template-columns: minmax(100px, 2fr) minmax(0, 3fr);
  overflow: hidden;
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 12px;
  background: ${e=>e.theme.colors.darkGrey};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`,pu=l.Ay.div`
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
`,mu=l.Ay.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
`,fu=(0,l.Ay)(Zd.A)`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 8px;
  font-size: 10px;
`,gu=l.Ay.h2`
  font-size: 1rem;
  padding-right: 24px;
  margin-bottom: 10px;
  overflow-wrap: anywhere;
  font-weight: 600;

  > div {
    justify-content: flex-start !important;
  }
`,xu=l.Ay.p`
  margin: 14px 0 8px;
  font-size: 12px;
  overflow-wrap: anywhere;
  color: ${e=>e.theme.colors.grey};
`,vu=(0,l.Ay)(d.A)`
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
`,bu={surface:"wireframe",animation:"none",lighting:"storm",lightIntensity:1,floor:"water",particles:!0,palette2d:"paper",lines2d:"fine",davidLighting:"neon",quality:"max",wireStyle:"mirror",pokeNonce:0,glitchNonce:0},yu={none:"Still",idle:"Idle",walk:"Walk",hop:"Hop",takeoff:"Takeoff",flap:"Flap",glide:"Glide",bound:"Bound",land:"Land",bank_left:"Bank left",bank_right:"Bank right"},wu={ground:"On the ground. Take off to fly.",takeoff:"Taking off\u2026",flight:"In flight. Land to walk.",landing:"Landing\u2026"},ju={"2d":"2D","3d":"3D",david:"David"};function ku({legend:e,value:t,options:n,onChange:i}){const o=(0,a.useId)();return(0,M.jsxs)(Nu,{children:[(0,M.jsx)("legend",{children:e}),(0,M.jsx)(Tu,{children:n.map(e=>(0,M.jsxs)(Lu,{$disabled:e.disabled,children:[(0,M.jsx)("input",{type:"radio",name:o,value:e.value,checked:e.value===t,disabled:e.disabled,onChange:()=>i(e.value)}),(0,M.jsx)("span",{children:e.label})]},e.value))})]})}function Au({mode:e,look:t,onLookChange:n,animations:i,canaryState:o,backdrop:r,onBackdropChange:s,davidSpin:l,onDavidSpinChange:c,reducedMotion:d,laggedAt:u}){const[h,m]=(0,a.useState)(!1),[f,g]=(0,a.useState)(!1),x=(0,a.useRef)(null),v=(0,a.useRef)(null),b=(0,a.useId)(),y=i.length>0,w=`${ju[e]} view settings`;(0,a.useEffect)(()=>{if(!h)return;const e=e=>{const t=x.current?.parentElement;t?.contains(e.target)||m(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[h]);const j=e=>e.filter(e=>"none"===e||i.includes(e)).map(e=>({value:e,label:yu[e],disabled:o?!cc(e,o):"none"!==e})),k=j(ic),A=(0,M.jsx)(Ru,{type:"button",disabled:d,onClick:()=>n({glitchNonce:t.glitchNonce+1}),children:"Glitch"}),S=(0,M.jsxs)(Eu,{children:[(0,M.jsx)("input",{type:"checkbox",checked:t.particles,onChange:e=>n({particles:e.target.checked})}),(0,M.jsx)("span",{children:"Particles"})]}),C="max"===t.quality?"medium":"low",P=u===t.quality&&"low"!==t.quality&&!f&&!h;let $;return $="3d"===e?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ku,{legend:"Surface",value:t.surface,options:[{value:"wireframe",label:"Wireframe"},{value:"solid",label:"Solid",disabled:!y},{value:"realistic",label:"Realistic",disabled:!y}],onChange:e=>n({surface:e})}),"wireframe"===t.surface&&(0,M.jsx)(ku,{legend:"Wireframe style",value:t.wireStyle,options:[{value:"xray",label:"X-ray"},{value:"hidden-line",label:"Hidden-line"},{value:"mirror",label:"Mirror"}],onChange:e=>n({wireStyle:e})}),(0,M.jsx)(ku,{legend:"On the ground",value:t.animation,options:j(ac),onChange:e=>n({animation:e})}),k.length>0&&(0,M.jsx)(ku,{legend:"In flight",value:t.animation,options:k,onChange:e=>n({animation:e})}),(0,M.jsx)(Du,{role:"status","data-testid":"canary-phase",children:y&&o?wu[lc(o)]:"Loading the animated canary\u2026"}),(0,M.jsx)(ku,{legend:"Lighting",value:t.lighting,options:[{value:"storm",label:"Storm"},{value:"studio",label:"Studio"},{value:"noir",label:"Noir"},{value:"neon",label:"Neon"},{value:"sunset",label:"Sunset"},{value:"aurora",label:"Aurora"},{value:"spotlight",label:"Spotlight"}],onChange:e=>n({lighting:e})}),(0,M.jsxs)(_u,{children:[(0,M.jsx)("span",{children:"Intensity"}),(0,M.jsx)("input",{type:"range",min:.25,max:2,step:.05,value:t.lightIntensity,onChange:e=>n({lightIntensity:Number(e.target.value)})})]}),(0,M.jsx)(ku,{legend:"Floor",value:t.floor,options:[{value:"water",label:"Water"},{value:"rings",label:"Circular grid"},{value:"square",label:"Square grid"},{value:"dots",label:"Dots"},{value:"off",label:"Off"}],onChange:e=>n({floor:e})}),S,A]}):"2d"===e?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ku,{legend:"Palette",value:t.palette2d,options:[{value:"paper",label:"Paper"},{value:"blueprint",label:"Blueprint"},{value:"neon",label:"Neon"}],onChange:e=>n({palette2d:e})}),(0,M.jsx)(ku,{legend:"Lines",value:t.lines2d,options:[{value:"fine",label:"Fine"},{value:"bold",label:"Bold"},{value:"none",label:"None"}],onChange:e=>n({lines2d:e})})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ku,{legend:"Lighting",value:t.davidLighting,options:[{value:"gallery",label:"Gallery"},{value:"neon",label:"Neon"},{value:"noir",label:"Noir"}],onChange:e=>n({davidLighting:e})}),(0,M.jsxs)(Eu,{children:[(0,M.jsx)("input",{type:"checkbox",checked:l,onChange:e=>c(e.target.checked)}),(0,M.jsx)("span",{children:"Auto-rotate"})]}),S,(0,M.jsx)(Ru,{type:"button",disabled:d,onClick:()=>n({pokeNonce:t.pokeNonce+1}),children:"Poke canary"}),A]}),(0,M.jsxs)(Mu,{ref:x,onKeyDown:e=>{"Escape"===e.key&&h&&(e.stopPropagation(),m(!1),v.current?.focus())},children:[(0,M.jsx)(Su,{ref:v,type:"button","data-testid":"view-studio-toggle","aria-label":"View settings","aria-expanded":h,"aria-controls":b,$open:h,onClick:()=>m(e=>!e),children:(0,M.jsx)(p.MuF,{"aria-hidden":"true"})}),(0,M.jsxs)(Cu,{id:b,role:"group","aria-label":w,"data-testid":"view-studio-panel",hidden:!h,children:[(0,M.jsxs)(zu,{children:[(0,M.jsx)(Fu,{children:w}),(0,M.jsx)(Iu,{type:"button","aria-label":"Close view settings",onClick:()=>{m(!1),v.current?.focus()},children:"\xd7"})]}),$,(0,M.jsx)(ku,{legend:"Quality",value:t.quality,options:[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"max",label:"Max"}],onChange:e=>n({quality:e})}),(0,M.jsx)(ku,{legend:"Backdrop",value:r,options:[{value:"void",label:"Void"},{value:"aurora",label:"Aurora"},{value:"eclipse",label:"Eclipse"},{value:"dusk",label:"Dusk"}],onChange:s})]}),P&&(0,M.jsxs)(Pu,{role:"status","data-testid":"lag-hint",children:[(0,M.jsx)("span",{children:"Running slow?"}),(0,M.jsxs)(Ru,{type:"button",onClick:()=>n({quality:C}),children:["Use ","medium"===C?"Medium":"Low"," quality"]}),(0,M.jsx)($u,{type:"button","aria-label":"Dismiss hint",onClick:()=>g(!0),children:"\xd7"})]})]})}const Mu=l.Ay.div`
  display: inline-flex;
  margin-left: 2px;
  padding-left: 6px;
  border-left: 1px solid rgba(255, 255, 255, 0.18);
`,Su=l.Ay.button`
  display: inline-flex;
  color: ${({$open:e,theme:t})=>e?t.colors.secondary:"rgba(255, 255, 255, 0.62)"};
  font-size: 13px;
  transition: color 160ms ease;

  &:hover {
    color: ${e=>e.theme.colors.secondary};
  }
`,Cu=l.Ay.div`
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
`,Pu=l.Ay.div`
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
`,$u=l.Ay.button`
  color: rgba(255, 255, 255, 0.6);

  && {
    font-size: 16px;
    line-height: 1;
  }

  &:hover {
    color: ${e=>e.theme.colors.white};
  }
`,zu=l.Ay.div`
  position: sticky;
  top: -14px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -14px -14px 0;
  padding: 10px 14px 6px;
  background: rgba(5, 5, 5, 0.96);
`,Iu=l.Ay.button`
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
`,Fu=l.Ay.span`
  color: ${e=>e.theme.colors.secondary};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,Nu=l.Ay.fieldset`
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
`,Tu=l.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`,Lu=l.Ay.label`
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
`,Du=l.Ay.span`
  margin-top: -6px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 11px;
`,_u=l.Ay.label`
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
`,Eu=l.Ay.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  cursor: pointer;

  input {
    accent-color: ${e=>e.theme.colors.primary};
  }
`,Ru=l.Ay.button`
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
`,Bu=n.p+"static/media/grid-canary-red.45dcb14f.png",Hu=["2d","3d","david"],Wu={"2d":"2D","3d":"3D",david:"David"};class qu extends a.Component{constructor(...e){super(...e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?(0,M.jsx)(Uu,{src:Bu,alt:"Kappa Sigma Mu canary"}):this.props.children}}function Ou(){const{memberEntries:e}=ut(),t=de(zs,[]),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(null),r=(0,a.useRef)(0),s=(0,a.useRef)(!1),l=(0,a.useRef)(!1),c=(0,a.useId)(),[d,u]=(0,a.useState)("3d"),[h,m]=(0,a.useState)("3d"),[f,g]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),[x,v]=(0,a.useState)("right"),[b,y]=(0,a.useState)(null),[w,j]=(0,a.useState)(null),[k,A]=(0,a.useState)(null),[S,C]=(0,a.useState)(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),[P,$]=(0,a.useState)(null),[z,I]=(0,a.useState)(bu),[F,N]=(0,a.useState)(null),[T,L]=(0,a.useState)([]),[D,_]=(0,a.useState)(null),[E,R]=(0,a.useState)("aurora"),[B,H]=(0,a.useState)(!0),W=(0,a.useCallback)(e=>I(t=>({...t,...e})),[]),q=(0,a.useCallback)(e=>{_(e),e&&I(t=>{const n=dc(t.animation,e);return n===t.animation?t:{...t,animation:n}})},[]),[O,V]=(0,a.useState)(0);(0,a.useEffect)(()=>{const e=window.matchMedia?.("(prefers-reduced-motion: reduce)");if(!e)return;const t=()=>g(e.matches);return e.addEventListener?.("change",t),()=>e.removeEventListener?.("change",t)},[]),(0,a.useLayoutEffect)(()=>{const e=n.current;if(!e)return;const t=()=>V(e.offsetTop);t();const a=new ResizeObserver(t);return a.observe(e),e.parentElement&&a.observe(e.parentElement),()=>a.disconnect()},[]);const G=(0,a.useMemo)(()=>(e.data??[]).map(({accountId:e})=>({hash:e,name:"Unknown",level:"cyborg"})),[e.data]),U=(0,a.useMemo)(()=>{if(!t.data)return[];const e=Object.keys(t.data.regions);return[...t.data.placements].sort((t,n)=>e.indexOf(t.region)-e.indexOf(n.region)||n.p-t.p)},[t.data]),Y="david"===d,K="david"===h,X=w??b,Z=Y?void 0:e.data?.find(({accountId:e})=>e===X),Q=Y?U.find(({address:e})=>e===X):void 0,J=Y?U.find(({address:e})=>e===k)??null:null,ee=(0,a.useMemo)(()=>Q&&t.data?function(e,t){const n=[];for(const[a,i]of[[e.region,e.p],...e.alts]){const o=t[a];if(o)for(const[t,a]of Object.entries(Is(e,o))){const e=o.patches[t];e&&a>0&&n.push({...e,weight:i*a})}}return n.sort((e,t)=>t.weight-e.weight).slice(0,8)}(Q,t.data.regions):[],[Q,t.data]),te=(0,a.useCallback)(()=>{null!==o.current&&(clearTimeout(o.current),o.current=null)},[]);(0,a.useEffect)(()=>te,[te]);const ne=(0,a.useCallback)(()=>{(l.current||i.current?.contains(document.activeElement))&&(n.current?.focus({preventScroll:!0}),l.current=!1)},[]),ae=(0,a.useCallback)(()=>{te(),w||(o.current=window.setTimeout(()=>{ne(),y(null),o.current=null},250))},[te,ne,w]),ie=(0,a.useCallback)(()=>{const e=n.current?.getBoundingClientRect();e&&v(r.current<e.left+e.width/2?"right":"left")},[]),oe=(0,a.useCallback)(e=>{null!==e?(te(),w||ie(),y(e)):ae()},[te,ae,ie,w]),re=(0,a.useCallback)(()=>{te(),ne(),j(null),y(null),A(null)},[te,ne]);(0,a.useEffect)(()=>{if(Y)return;const t=e.data;t&&(w&&!t.some(({accountId:e})=>e===w)&&(ne(),j(null)),b&&!t.some(({accountId:e})=>e===b)&&(te(),y(null)))},[Y,e.data,w,b,te,ne]),(0,a.useEffect)(()=>{w&&s.current&&(i.current?.querySelector("h2")?.focus({preventScroll:!0}),s.current=!1)},[w]),(0,a.useEffect)(()=>{if(!X)return;const e=e=>{"Escape"===e.key&&re()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[X,re]);const se=(0,a.useCallback)(e=>{null!==e?(te(),ie(),s.current=!0,A(null),e===w&&(i.current?.querySelector("h2")?.focus({preventScroll:!0}),s.current=!1),j(e)):re()},[te,re,ie,w]),le=(0,a.useCallback)(e=>{e!==d&&(re(),"david"===e&&C(f),u(e))},[re,d,f]),ce=(0,a.useCallback)(()=>C(!0),[]),ue=(e=>Hu[(Hu.indexOf(e)+1)%Hu.length])(d),he=h!==d;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(Gu,{ref:n,tabIndex:0,role:"group","aria-label":"Interactive Canary: Kappa Sigma Mu members","aria-describedby":c,onPointerMoveCapture:e=>{r.current=e.clientX},onKeyDown:e=>{if(document.activeElement!==e.currentTarget)return;const t=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;if(!t)return;if(e.preventDefault(),Y){if(!U.length)return;te(),s.current=!1,v("right");const e=U.findIndex(({address:e})=>e===w),n=-1===e?1===t?0:U.length-1:(e+t+U.length)%U.length;return C(!0),j(U[n].address),void A(U[n].address)}if(!G.length)return;te(),s.current=!1,v("right");const n=G.findIndex(({hash:e})=>e===w),a=-1===n?1===t?0:G.length-1:(n+t+G.length)%G.length;j(G[a].hash)},children:[(0,M.jsx)("p",{id:c,className:"visually-hidden",children:"Use the arrow keys to select members. Press Escape to dismiss the preview. Tab to the preview to view a member's profile."}),(0,M.jsx)("p",{role:"status","aria-live":"polite","aria-atomic":"true",className:"visually-hidden",children:w&&(Y&&Q&&t.data?`Selected tattoo of ${w}: ${t.data.regions[Q.region].label}`:`Selected member: ${w}`)}),(0,M.jsx)(Ku,{$kind:E,"data-testid":"stage-backdrop","data-backdrop":E}),(0,M.jsx)(qu,{children:(0,M.jsx)(Xu,{style:{top:-O},children:(0,M.jsx)(Bd,{mode:d,reducedMotion:f,bleedTop:O,nodes:G,selectedNodeId:Y?null:w,onNodeHover:oe,onNodeSelect:se,placements:U,heat:ee,davidFocus:J,davidAutoRotate:B&&!S&&!X,davidHoveredId:Y?b:null,davidSelectedId:Y?w:null,onDavidHover:oe,onDavidSelect:se,onDavidInteract:ce,onPhaseChange:m,look:z,onAnimationsChange:L,onAnimationStateChange:q,onSlow:N,ariaLabel:Y?"Michelangelo's David marked with Proof-of-Ink placements and the Kusama canary":"Interactive Kappa Sigma Mu canary"})})}),(0,M.jsxs)(Zu,{role:"group","aria-label":"Visualization",onPointerDown:e=>e.stopPropagation(),onPointerUp:e=>e.stopPropagation(),children:[(0,M.jsx)(Qu,{type:"button","data-testid":"rotate-visualization-button","data-mode":d,"data-transitioning":he,"aria-label":`Rotate visualization: ${Wu[d]} to ${Wu[ue]}`,onClick:()=>le(ue),children:(0,M.jsx)(Ju,{$spinning:he,"aria-hidden":"true",children:(0,M.jsx)(p.BVQ,{})})}),Hu.map(e=>(0,M.jsx)(eh,{type:"button",$active:e===d,"aria-pressed":e===d,"aria-label":`Show ${Wu[e]}`,onClick:()=>le(e),children:Wu[e]},e)),(0,M.jsx)(Au,{mode:d,look:z,onLookChange:W,animations:T,canaryState:D,backdrop:E,onBackdropChange:R,davidSpin:B&&!S,onDavidSpinChange:e=>{H(e),e&&C(!1)},reducedMotion:f,laggedAt:F})]}),K&&(0,M.jsx)(Vu,{}),Z&&(0,M.jsx)(rh,{ref:i,$side:x,onPointerEnter:te,onPointerLeave:ae,onFocusCapture:()=>{l.current=!0},onBlurCapture:e=>{l.current=e.currentTarget.contains(e.relatedTarget)},children:(0,M.jsx)(uu,{accountId:Z.accountId,strikes:Z.member.strikes,onClose:re,onViewProfile:()=>{$(Z.accountId),re()}})}),Q&&t.data&&(0,M.jsx)(rh,{ref:i,$side:x,onPointerEnter:te,onPointerLeave:ae,onFocusCapture:()=>{l.current=!0},onBlurCapture:e=>{l.current=e.currentTarget.contains(e.relatedTarget)},children:(0,M.jsx)(Qd,{placement:Q,regions:t.data.regions,onClose:re,onViewProfile:()=>{$(Q.address),re()}})})]}),P&&(0,M.jsx)(qt,{accountId:P,show:!0,onClose:()=>$(null),placement:"start"})]})}function Vu(){const[e,t]=(0,a.useState)(!1),n=(0,a.useRef)(null),i=(0,a.useRef)(null),o=(0,a.useRef)(void 0),r=(0,a.useRef)(0),s=(0,a.useRef)(!1),l=(0,a.useId)(),c=(0,a.useCallback)(()=>{clearTimeout(o.current),t(e=>(e||(r.current=Date.now()),!0))},[]),d=(0,a.useCallback)(()=>{clearTimeout(o.current),o.current=setTimeout(()=>t(!1),250)},[]);return(0,a.useEffect)(()=>()=>clearTimeout(o.current),[]),(0,a.useEffect)(()=>{if(!e)return;const a=e=>{"Escape"===e.key&&(t(!1),s.current=!0,i.current?.focus(),s.current=!1)},o=e=>{n.current?.contains(e.target)||t(!1)};return document.addEventListener("keydown",a),document.addEventListener("pointerdown",o),()=>{document.removeEventListener("keydown",a),document.removeEventListener("pointerdown",o)}},[e]),(0,M.jsxs)(th,{ref:n,onPointerEnter:e=>{"touch"!==e.pointerType&&c()},onPointerLeave:e=>{"touch"!==e.pointerType&&d()},onFocus:()=>{s.current||c()},onBlur:e=>{const n=e.relatedTarget;n&&!e.currentTarget.contains(n)&&t(!1)},children:[(0,M.jsx)(nh,{ref:i,type:"button","aria-label":"About this view","aria-expanded":e,"aria-controls":e?l:void 0,"data-testid":"david-legend-toggle",onClick:()=>t(e=>!e||Date.now()-r.current<400),children:(0,M.jsx)(p.qQC,{"aria-hidden":"true"})}),(0,M.jsx)(At.A,{target:i,container:n,show:e,placement:"top-start",children:(0,M.jsx)(ah,{id:l,"aria-label":"About this view",children:(0,M.jsxs)(Xd.A.Body,{children:[(0,M.jsx)("span",{children:"Placement confidence"}),(0,M.jsxs)(ih,{children:[(0,M.jsx)("span",{children:"low"}),(0,M.jsxs)(oh,{"aria-hidden":"true",children:[(0,M.jsx)("i",{}),(0,M.jsx)("i",{}),(0,M.jsx)("i",{}),(0,M.jsx)("i",{})]}),(0,M.jsx)("span",{children:"high"})]}),(0,M.jsxs)("span",{children:["Model: ",(0,M.jsx)("a",{href:"https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl",target:"_blank",rel:"noopener noreferrer",children:"David, Scan the World"})," ","(",(0,M.jsx)("a",{href:"https://creativecommons.org/licenses/by-sa/4.0/",target:"_blank",rel:"noopener noreferrer",children:"CC BY-SA 4.0"}),")"]})]})})})]})}const Gu=l.Ay.div`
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
`,Uu=l.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 16px 24px 24px;
  object-fit: contain;
`,Yu={void:"none",aurora:"radial-gradient(52% 54% at 17% 24%, transparent 48%, rgba(1, 255, 255, 0.13) 67%, transparent 92%),\n    radial-gradient(57% 57% at 84% 80%, transparent 44%, rgba(255, 38, 155, 0.16) 65%, transparent 93%),\n    radial-gradient(42% 48% at 26% 61%, rgba(1, 255, 255, 0.32), transparent 88%),\n    radial-gradient(43% 42% at 73% 39%, rgba(230, 0, 122, 0.42), transparent 92%),\n    radial-gradient(60% 50% at 53% 54%, rgba(89, 58, 197, 0.26), transparent 94%)",eclipse:"radial-gradient(circle at 50% 52%, #000 0 17%, rgba(1, 255, 255, 0.28) 18.5%,\n    rgba(230, 0, 122, 0.14) 25%, transparent 46%)",dusk:"linear-gradient(180deg, transparent 0%, rgba(230, 0, 122, 0.1) 55%, rgba(1, 255, 255, 0.12) 100%)"},Ku=l.Ay.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: ${({$kind:e})=>Yu[e]};
  mask-image: ${({$kind:e})=>"aurora"===e?"radial-gradient(ellipse 70% 50%, black 56%, transparent 100%)":"none"};
`,Xu=l.Ay.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`,Zu=l.Ay.div`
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

  ${Gu}:focus-visible &, &:hover, &:focus-within {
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
`,Qu=l.Ay.button`
  display: inline-flex;

  &:active {
    transform: scale(0.94);
  }
`,Ju=l.Ay.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.secondary};
  font-size: 13px;
  transition: transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
  transform: ${({$spinning:e})=>e?"rotate(180deg)":"rotate(0deg)"};
`,eh=l.Ay.button`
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
`,th=l.Ay.div`
  position: absolute;
  z-index: 2;
  left: 16px;
  bottom: 16px;

  @media (max-width: 768px) {
    left: 12px;
    bottom: 12px;
  }
`,nh=l.Ay.button`
  display: inline-flex;
  width: 26px;
  height: 26px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 50%;
  background: rgba(5, 5, 5, 0.82);
  backdrop-filter: blur(8px);
  color: rgba(255, 255, 255, 0.62);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease, box-shadow 160ms ease;

  &:hover, &[aria-expanded='true'] {
    border-color: ${e=>e.theme.colors.secondary};
    color: ${e=>e.theme.colors.secondary};
    box-shadow: 0 0 20px rgba(1, 255, 255, 0.22);
  }

  &:focus-visible {
    outline: 1px solid ${e=>e.theme.colors.secondary};
    outline-offset: 1px;
  }
`,ah=(0,l.Ay)(Xd.A)`
  --bs-popover-bg: rgba(5, 5, 5, 0.92);
  --bs-popover-border-color: rgba(255, 255, 255, 0.24);
  --bs-popover-border-radius: 4px;
  --bs-popover-inner-border-radius: 4px;
  --bs-popover-max-width: 260px;
  backdrop-filter: blur(8px);

  /* Bridges the gap down to the button, so the pointer never leaves the anchor on its way up. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: 14px;
  }

  .popover-arrow {
    display: none;
  }

  .popover-body {
    display: flex;
    width: 220px;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px;
    font-size: 12px;
    color: ${e=>e.theme.colors.grey};

    @media (max-width: 768px) {
      width: auto;
      font-size: 10px;
    }
  }

  a {
    color: inherit;
    text-decoration: underline;

    &:focus-visible {
      outline: 1px solid ${e=>e.theme.colors.secondary};
      outline-offset: 1px;
    }
  }
`,ih=l.Ay.span`
  display: flex;
  min-width: 120px;
  align-items: center;
  gap: 6px;
`,oh=l.Ay.span`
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
    background: ${Ps};
  }

  i:nth-child(1) { width: 6px; height: 6px; }
  i:nth-child(2) { width: 8px; height: 8px; }
  i:nth-child(3) { width: 10px; height: 10px; }
  i:nth-child(4) { width: 12px; height: 12px; }
`,rh=l.Ay.div`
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
`,sh=()=>{const e=(0,o.Zp)(),{search:t}=(0,o.zy)();return(0,a.useEffect)(()=>{window.scrollTo(0,0)},[]),(0,M.jsxs)(lh,{children:[(0,M.jsxs)(ch,{children:[(0,M.jsx)("h1",{children:"A NEW SOCIETY"}),(0,M.jsx)("p",{children:"Explore our project and be part of this revolution"}),(0,M.jsx)(ha,{onClick:()=>e("/guide"+t),children:"Join Society"})]}),(0,M.jsx)(Ou,{})]})},lh=l.Ay.main`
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
`,ch=l.Ay.div`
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
`,dh=Math.floor(42949672.95);const uh=({show:e,onHide:t,onIndexChange:n})=>{const{api:i}=Te(),{activeAccount:o,txCreator:r,isSignerLoading:s}=Xn(),[l,c]=(0,a.useState)(0),[h,m]=(0,a.useState)("1"),[f,g]=(0,a.useState)(!0),[x,v]=(0,a.useState)(null),[b,y]=(0,a.useState)(null),[w,j]=(0,a.useState)(!1),[k,A]=(0,a.useState)(!1),[S,C]=(0,a.useState)(!1),P=(0,a.useRef)(null),$=de(()=>i?Ue(i):void 0,[i]),z=de(()=>i?function(e){return e.constants.Indices.Deposit()}(i):void 0,[i]),I=(0,a.useMemo)(()=>{if(o?.address&&$.data)for(const[e,t]of $.data)if(t.frozen&&He(t.owner,o.address))return{index:e,short:qe(e)}},[o?.address,$.data]),F=(0,a.useMemo)(()=>{if(o?.address&&$.data)for(const[e,t]of $.data)if(He(t.owner,o.address))return e},[o?.address,$.data]),N=(0,a.useMemo)(()=>{if(void 0!==F)return{id:F,short:qe(F),claimed:$.data?.get(F)}},[F,$.data]),T=(0,a.useMemo)(()=>$.data?[...$.data.keys()].sort((e,t)=>e-t):[],[$.data]),L=(0,a.useMemo)(()=>{const e=4294967296-T.length;return Math.max(0,Math.ceil(e/100)-1)},[T]),D=f?L:dh,_=(0,a.useMemo)(()=>{const e=$.data,t=[];if(f){let n=function(e,t){let n=0,a=e.length;for(;n<a;){const i=Math.floor((n+a)/2);e[i]-i>t?a=i:n=i+1}return t+n}(T,100*l);for(;t.length<100&&n<=4294967295;)e?.has(n)||t.push({id:n,short:qe(n),claimed:void 0}),n+=1;return t}const{start:n,end:a}=function(e,t=100){const n=Math.max(0,e)*t;return{start:n,end:n+t-1}}(l);for(let i=n;i<=a;i+=1)i!==F&&t.push({id:i,short:qe(i),claimed:e?.get(i)});return t},[T,f,F,l,$.data]),E=_.length>0?`${_[0].id.toLocaleString()}\u2013${_[_.length-1].id.toLocaleString()}`:"\u2014";(0,a.useEffect)(()=>{m(String(l+1))},[l]),(0,a.useEffect)(()=>{c(0),v(null)},[f]);const R=null===x?void 0:$.data?.get(x),B=null!==x&&!R,H=null!==x&&Boolean(R)&&!R.frozen&&He(R.owner,o?.address),W=w||k||S||s,q=Boolean(i&&r&&B&&!W),O=null!==x&&(b===x||H),V=Boolean(i&&r&&O&&!W),G=Boolean(i&&r&&O&&!W),U=Boolean(R)&&!O,Y=e=>{const t=Math.min(D,Math.max(0,e));c(t),v(null),P.current&&(P.current.scrollTop=0)},K=()=>{const e=Number.parseInt(h.replace(/[,\s]/g,""),10);!Number.isFinite(e)||e<1?m(String(l+1)):Y(e-1)},X=()=>{i&&Ge(i),$.refetch()},Z=()=>{v(null),y(null),c(0),m("1"),g(!0),t()},Q=Boolean(o&&r),J=Boolean(I),ee=e=>{const t=x===e.id,n=Boolean(e.claimed),a=n&&He(e.claimed.owner,o?.address);return(0,M.jsxs)(Ch,{type:"button",$selected:t,$claimed:n,$own:a,onClick:()=>v(t?null:e.id),"data-test":`index-row-${e.id}`,children:[(0,M.jsxs)(Ph,{children:[(0,M.jsx)($h,{title:e.short,children:e.short}),(0,M.jsxs)(zh,{children:["ID: ",e.id]})]}),n?(0,M.jsxs)(Ih,{children:[a&&(0,M.jsx)(Fh,{pill:!0,className:"p-2",$tone:"pink",children:"Yours"}),e.claimed.frozen?(0,M.jsx)(he.A,{pill:!0,bg:"dark",className:"p-2",children:"Frozen"}):(0,M.jsx)(Fh,{pill:!0,className:"p-2",$tone:"yellow",children:"Claimed"})]}):(0,M.jsx)(Fh,{pill:!0,className:"p-2",$tone:"cyan",children:"Available"})]},e.id)};return(0,M.jsxs)(hh,{show:e,onHide:Z,centered:!0,scrollable:!0,animation:!1,enforceFocus:!1,restoreFocus:!1,"data-test":"index-selector-modal",children:[(0,M.jsxs)(ph,{children:[(0,M.jsx)(pr.A.Title,{children:"Select Account Index"}),(0,M.jsx)(mh,{onClick:Z,role:"button","aria-label":"Close","data-test":"index-selector-close"})]}),(0,M.jsx)(pr.A.Body,{children:(0,M.jsxs)(fh,{children:[(0,M.jsxs)(gh,{children:[(0,M.jsxs)(xh,{children:[(0,M.jsxs)(vh,{children:[(0,M.jsx)("strong",{children:"Indices"}),(0,M.jsx)(bh,{title:E,children:E})]}),(0,M.jsxs)(yh,{htmlFor:"only-available-indices",children:[(0,M.jsxs)(wh,{children:[(0,M.jsx)(jh,{type:"checkbox",id:"only-available-indices",checked:f,onChange:e=>g(e.currentTarget.checked),"data-test":"only-available-checkbox"}),(0,M.jsx)(kh,{"aria-hidden":"true"})]}),(0,M.jsx)("span",{children:"Hide unavailable"})]})]}),N&&ee(N),(0,M.jsx)(Ah,{ref:P,"data-test":"index-list",children:$.isLoading?(0,M.jsxs)(Mh,{children:[(0,M.jsx)(u.A,{size:"sm",animation:"border"}),(0,M.jsx)("span",{children:"Loading indices\u2026"})]}):$.error?(0,M.jsxs)(Mh,{children:[(0,M.jsx)("span",{children:"Failed to load indices."}),(0,M.jsx)(d.A,{size:"sm",variant:"outline-light",onClick:X,children:"Retry"})]}):0===_.length?(0,M.jsx)(Mh,{"data-empty":"true",children:(0,M.jsx)(Sh,{children:"No indices to show on this page."})}):_.map(ee)}),(0,M.jsxs)(Nh,{"data-test":"index-pagination",children:[(0,M.jsxs)(Th,{children:[(0,M.jsx)(Lh,{type:"button",size:"sm",variant:"outline-light",disabled:0===l||W,onClick:()=>Y(0),"data-test":"index-page-first","aria-label":"First page",children:(0,M.jsx)(p.FsX,{"aria-hidden":"true"})}),(0,M.jsx)(Lh,{type:"button",size:"sm",variant:"outline-light",disabled:0===l||W,onClick:()=>Y(l-1),"data-test":"index-page-prev","aria-label":"Previous page",children:(0,M.jsx)(p._Jj,{"aria-hidden":"true"})}),(0,M.jsx)(Lh,{type:"button",size:"sm",variant:"outline-light",disabled:W||l>=D,onClick:()=>Y(l+1),"data-test":"index-page-next","aria-label":"Next page",children:(0,M.jsx)(p.X6T,{"aria-hidden":"true"})}),(0,M.jsx)(Lh,{type:"button",size:"sm",variant:"outline-light",disabled:W||l===D,onClick:()=>Y(D),"data-test":"index-page-last","aria-label":"Last page",children:(0,M.jsx)(p.iXv,{"aria-hidden":"true"})})]}),(0,M.jsxs)(Dh,{onSubmit:e=>{e.preventDefault(),K()},children:[(0,M.jsx)(_h,{htmlFor:"index-go-to-page",children:"Go to page:"}),(0,M.jsx)(Eh,{id:"index-go-to-page",type:"text",inputMode:"numeric",pattern:"[0-9]*",value:h,disabled:W,onChange:e=>m(e.currentTarget.value),onBlur:K,style:{width:`${Math.min(10,Math.max(3.75,.75*h.length+1.5))}rem`},"data-test":"index-page-input","aria-label":"Go to page number"})]})]})]}),(0,M.jsx)(Rh,{children:J&&I?(0,M.jsxs)(Bh,{"data-test":"owned-frozen-index",children:[(0,M.jsx)(Hh,{children:"Your frozen index"}),(0,M.jsx)(qh,{title:I.short,children:I.short}),(0,M.jsxs)(Wh,{children:["ID: ",I.index]}),(0,M.jsx)(Oh,{children:"This index is permanently bound to your account."})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Vh,{"data-test":"selected-index-summary",children:null===x?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h6",{children:"No index selected"}),(0,M.jsx)("p",{children:"Pick an available index from the list to claim it."})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("h6",{children:(0,M.jsx)(Uh,{children:qe(x)})}),(0,M.jsxs)(Gh,{children:["ID: ",x]}),R?(0,M.jsx)("p",{children:R.frozen?"This index is permanently frozen to its owner.":H?"You own this index. Freeze it to bind it permanently, or free it to release it.":"This index is already claimed by another account."}):(0,M.jsx)("p",{children:"Available to claim. Claiming reserves a deposit from your account."})]})}),!U&&(0,M.jsxs)(M.Fragment,{children:[!Q&&(0,M.jsx)(Yh,{"data-test":"index-wallet-hint",children:"Connect a wallet to claim, freeze, or free an index."}),(0,M.jsxs)(Xh,{children:[(0,M.jsx)(d.A,{variant:q?"secondary":"outline-secondary",disabled:!q||W,onClick:()=>{(async()=>{if(!i||null===x||!q)return;await Ba(function(e,t){return e.tx.Indices.claim({index:t})}(i,x),r,{label:`Claim index ${x}`,successText:`Index ${x} claimed`,onStatusChange:({status:e})=>{j("loading"===e),"success"===e&&(y(x),X(),n?.())}})})()},"data-test":"claim-index-button",children:w?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):"Claim"}),(0,M.jsx)(d.A,{variant:G?"danger":"outline-danger",disabled:!G||W,onClick:()=>{(async()=>{if(!i||null===x||!G)return;await Ba(function(e,t){return e.tx.Indices.free({index:t})}(i,x),r,{label:`Free index ${x}`,successText:`Index ${x} freed`,onStatusChange:({status:e})=>{C("loading"===e),"success"===e&&(y(null),X(),n?.())}})})()},"data-test":"free-index-button",children:S?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):"Free"}),(0,M.jsx)(d.A,{variant:V?"secondary":"outline-secondary",disabled:!V||W,onClick:()=>{(async()=>{if(!i||null===x||!V)return;await Ba(function(e,t){return e.tx.Indices.freeze({index:t})}(i,x),r,{label:`Freeze index ${x}`,successText:`Index ${x} frozen permanently`,onStatusChange:({status:e})=>{A("loading"===e),"success"===e&&(y(null),X(),n?.())}})})()},"data-test":"freeze-index-button",children:k?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):"Freeze"})]}),(0,M.jsxs)(Zh,{"data-test":"index-deposit",children:[(0,M.jsxs)("span",{children:["Deposit required to claim:"," ",z.isLoading?(0,M.jsx)(u.A,{size:"sm",animation:"border"}):void 0!==z.data?(0,M.jsx)(Ga,{balance:z.data}):"\u2014"]}),(0,M.jsx)(ki.A,{trigger:"click",placement:"left",rootClose:!0,overlay:(0,M.jsx)(Jh,{id:"index-process-popover",children:(0,M.jsx)(Xd.A.Body,{children:(0,M.jsxs)(ep,{"data-test":"index-process-hint",children:[(0,M.jsx)(tp,{children:"An account index is a short alias for your address. After you claim membership in the Society, you become the next Head; having an index gives the next candidates more tattoo design choices to choose from."}),(0,M.jsx)("strong",{children:"How it works"}),(0,M.jsxs)(np,{children:[(0,M.jsxs)("li",{children:[(0,M.jsx)("strong",{children:"1a. Claim"}),": Pick an available index. Locks a small deposit."]}),(0,M.jsxs)("li",{children:[(0,M.jsx)("strong",{children:"1b. Free"}),": Release a claimed-but-unfrozen index and get your deposit back."]}),(0,M.jsxs)("li",{children:[(0,M.jsx)("strong",{children:"2. Freeze"}),": Makes it permanent. Deposit is spent."]})]}),"If your account's balance ever drops to zero, an unfrozen index can be reassigned to someone else. Freeze it to keep it permanently."]})})}),children:(0,M.jsx)(Qh,{type:"button","aria-label":"How claiming works","data-test":"index-process-help",children:(0,M.jsx)(p.CgP,{"aria-hidden":"true"})})})]})]})]})})]})})]})},hh=(0,l.Ay)(pr.A)`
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
`,ph=(0,l.Ay)(pr.A.Header)`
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
`,mh=(0,l.Ay)(p.V2x)`
  flex-shrink: 0;
  margin-left: auto;
  padding: 4px;
  cursor: pointer;
  font-size: 1.15rem;
`,fh=l.Ay.div`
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
`,gh=l.Ay.div`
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
`,xh=l.Ay.div`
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
`,vh=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
`,bh=l.Ay.span`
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
`,yh=l.Ay.label`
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
`,wh=l.Ay.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
`,jh=l.Ay.input`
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
`,kh=(0,l.Ay)(p.CMH)`
  position: absolute;
  top: 50%;
  left: 50%;
  color: ${e=>e.theme.colors.white};
  font-size: 0.65rem;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%);

  ${jh}:checked + & {
    opacity: 1;
  }
`,Ah=l.Ay.div`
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
`,Mh=l.Ay.div`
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
`,Sh=l.Ay.span`
  color: #e4e5e6;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;

  @media (max-width: 575.98px) {
    font-size: 1.05rem;
  }
`,Ch=l.Ay.button`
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
`,Ph=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
`,$h=l.Ay.span`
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
`,zh=l.Ay.span`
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
`,Ih=l.Ay.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
`,Fh=(0,l.Ay)(he.A)`
  flex-shrink: 0;
  background-color: ${e=>"pink"===e.$tone?e.theme.colors.primary:"cyan"===e.$tone?e.theme.colors.secondary:"#ffc629"} !important;
  color: ${e=>"pink"===e.$tone?e.theme.colors.white:e.theme.colors.black} !important;
  white-space: nowrap;
`,Nh=l.Ay.div`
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
`,Th=l.Ay.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
`,Lh=(0,l.Ay)(d.A)`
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
`,Dh=l.Ay.form`
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
  margin-left: auto;
`,_h=l.Ay.label`
  margin: 0;
  color: #cfd1d3;
  font-size: 0.82rem;
  white-space: nowrap;
`,Eh=l.Ay.input`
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
`,Rh=l.Ay.div`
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
`,Bh=l.Ay.div`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
  padding: 4px 0;
  overflow: visible;
`,Hh=l.Ay.span`
  color: #9aa0a6;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Wh=l.Ay.span`
  color: #9aa0a6;
  font-size: 0.85rem;
  font-weight: 500;
`,qh=l.Ay.span`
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
`,Oh=l.Ay.p`
  margin: 8px 0 0;
  color: #b0b4b8;
  font-size: 0.88rem;
`,Vh=l.Ay.div`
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
`,Gh=l.Ay.div`
  margin: -4px 0 8px;
  color: #9aa0a6;
  font-size: 0.82rem;
  font-weight: 500;
`,Uh=l.Ay.span`
  color: ${e=>e.theme.colors.white};
  font-size: 1.1rem;
  font-weight: 600;
  word-break: break-all;
`,Yh=l.Ay.div`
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
`,Kh="#00cfcf",Xh=l.Ay.div`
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
      background-color: ${Kh} !important;
      border-color: ${Kh} !important;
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
`,Zh=l.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #cfd1d3;
  font-size: 0.86rem;

  @media (max-width: 575.98px) {
    font-size: 0.8rem;
  }
`,Qh=l.Ay.button`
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
`,Jh=(0,l.Ay)(Xd.A)`
  --bs-popover-max-width: 300px;
  --bs-popover-bg: ${e=>e.theme.colors.darkGrey};
  --bs-popover-border-color: rgba(255, 255, 255, 0.12);
  --bs-popover-body-color: #e4e5e6;
  --bs-popover-body-padding-x: 14px;
  --bs-popover-body-padding-y: 12px;
`,ep=l.Ay.div`
  color: #9aa0a6;
  font-size: 0.8rem;
  line-height: 1.4;

  strong {
    color: #cfd1d3;
  }
`,tp=l.Ay.p`
  margin: 0 0 10px;
  color: #cfd1d3;
`,np=l.Ay.ol`
  margin: 6px 0 6px;
  padding-left: 0;
  list-style: none;

  li {
    margin-bottom: 4px;
  }
`,ap=({level:e,current:t})=>(0,M.jsxs)(ip,{children:[(0,M.jsxs)(he.A,{pill:!0,bg:"secondary",text:"dark",children:["Step ",Mn(e),"defender"===e&&" \xb7 Challenge"]}),(0,M.jsx)(ga,{level:e,current:t}),(0,M.jsx)("h2",{children:Cn[e].name})]}),ip=l.Ay.div`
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
`,op={bid:{label:"Submit a Bid",to:"/explore/bidders"},unbid:{label:"Remove Bid"},proof:{label:"Submit Proof of Ink",to:"/explore/poi/submit"},claim:{label:"Claim Membership"},vote:{label:"Vote on Candidates",to:"/explore/candidates"},defenderVote:{label:"Vote on the Defender",to:"/explore/members"},vouch:{label:"Vouch for someone",to:"/explore/bidders"},payouts:{label:"View Payouts",to:"/explore/payouts"}},rp=({level:e,state:t,onConnect:n})=>{const{api:i}=Te(),{txCreator:r}=Xn(),{search:l}=(0,o.zy)(),c=new URLSearchParams(l);c.set("claim","true");const[u,h]=(0,a.useState)(!1),p=({status:e})=>h("loading"===e);return(0,M.jsxs)(sp,{"aria-labelledby":"profile-actions-title",children:[(0,M.jsxs)("div",{className:"d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3",children:[(0,M.jsx)("h2",{id:"profile-actions-title",className:"h4 mb-0",children:"Actions"}),(0,M.jsx)(Aa,{to:"/guide",className:"btn btn-sm btn-outline-light",children:"Learn More"})]}),(0,M.jsx)("p",{children:Cn[e].description}),!t.connected&&(0,M.jsx)(d.A,{onClick:n,className:"mb-3",children:"Connect Wallet"}),t.connected&&e!==t.level&&(0,M.jsx)("p",{className:"small",children:"Previewing this stage. Actions are available only at your current level."}),(0,M.jsx)(lp,{children:Cn[e].actions.map(n=>{const{label:a,to:o}=op[n],s=!u&&Pn(n,e,t);return(0,M.jsx)("li",{children:o&&s?(0,M.jsx)(Aa,{to:o,className:"btn btn-outline-secondary",children:a}):(0,M.jsx)(d.A,{variant:"outline-secondary",disabled:!s,"aria-busy":u,"data-test":"claim"===n?"claim-membership-button":void 0,onClick:()=>{(async n=>{i&&!u&&Pn(n,e,t)&&await Ba("claim"===n?i.tx.Society.claim_membership():i.tx.Society.unbid(),r,"claim"===n?{label:"Claim membership",successText:"Claim request sent",onStatusChange:p}:{label:"Remove bid",successText:"Bid removed. You are Human again",onStatusChange:p})})(n)},children:a})},n)})}),"candidate"===e&&(0,M.jsxs)(M.Fragment,{children:[t.isClaimPeriod&&(0,M.jsx)("h5",{className:"mt-3",children:"It's claim time!"}),(0,M.jsx)("p",{className:"small mt-3 mb-1",children:t.isClaimPeriod?"If you were approved, you can claim your membership.":"Claim membership becomes available after the voting period."}),(0,M.jsx)(Aa,{to:"/explore/poi/rules",children:"Proof of Ink rules"})," and ",(0,M.jsx)(Aa,{to:"/explore/poi/gallery",children:"Proof of Ink gallery"}),!t.isClaimPeriod&&(0,M.jsx)(s.N_,{to:{pathname:"/profile",search:c.toString()},className:"d-block mt-2",children:"I've already submitted Proof of Ink"})]}),"bidder"===e&&(0,M.jsx)(Aa,{to:"/explore/bidders",className:"d-inline-block mt-3",children:"Check Bids"}),"bidder"===e&&t.connected&&e===t.level&&!t.hasDepositBid&&(0,M.jsx)("p",{className:"small mt-3 mb-0",children:"Your voucher manages this bid. Only the voucher can withdraw it."}),"defender"===e&&(0,M.jsx)("p",{className:"small mt-3 mb-0",children:"Defenders are selected automatically. Members decide whether your membership continues."})]})},sp=l.Ay.section`
  border: 1px solid ${e=>e.theme.colors.lightGrey};
  border-radius: 12px;
  padding: 24px;
`,lp=l.Ay.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
`;function cp(e){var t;return`wallet-${(t=e,t.toLowerCase().replace(/[.\s]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")).replace(/-js$/,"")}`}function dp(e){return"pending"===e.status?"signing"===e.stage?"tx-signing":"tx-pending":`tx-${e.status}`}const up=Number("2");function hp(e){return"ethereum"!==e.type}function pp({show:e,setShow:t}){const{activeAccount:n,setActiveAccount:i}=Xn(),[o,r]=(0,a.useState)(void 0),[s,l]=(0,a.useState)(void 0);return(0,a.useEffect)(()=>{if(!e||!n)return;const t=Ln.find(e=>e.title===n.wallet?.title);l(t)},[n,e]),(0,a.useEffect)(()=>{if(!s)return void r(void 0);let e=!1;return s.getAccounts().then(t=>{e||r(function(e){return e.filter(hp).map(e=>({...e,address:Re(e.address,up)}))}(t))}).catch(t=>{e||(Wn.message("error","Could not load wallet accounts",{detail:t instanceof Error?t.message:String(t),id:"wallet-accounts"}),r([]))}),()=>{e=!0}},[s]),(0,a.useEffect)(()=>{e||(l(void 0),r(void 0))},[e]),(0,M.jsx)(M.Fragment,{children:(0,M.jsxs)(fp,{show:e,onHide:()=>t(!1),centered:!0,scrollable:!0,animation:!1,enforceFocus:!1,restoreFocus:!1,"data-test":"wallet-modal",children:[(0,M.jsxs)(gp,{className:"px-4",children:[(0,M.jsx)(pr.A.Title,{children:s?"Accounts":"Wallets"}),(0,M.jsx)(xp,{onClick:()=>t(!1),role:"button","aria-label":"Close","data-test":"wallet-modal-close"})]}),(0,M.jsxs)(pr.A.Body,{children:[!s&&Ln.map(e=>(0,M.jsx)(mp,{wallet:e,setSelectedWallet:l},e.title)),s&&o&&o.map(e=>(0,M.jsxs)(bp,{onClick:()=>(e=>{t(!1),i(e)})(e),"data-test":"account-switcher",children:[(0,M.jsx)(Nt.A,{xs:2,children:(0,M.jsx)(St,{value:e.address,size:42,theme:"polkadot"})}),(0,M.jsxs)(Nt.A,{xs:10,children:[(0,M.jsxs)("div",{className:"d-flex justify-content-start align-items-center",children:[(0,M.jsx)("span",{children:e.name}),n&&n.address===e.address&&(0,M.jsx)(p.cxC,{className:"ms-2"})]}),(0,M.jsx)(wp,{className:"text-start mb-1",children:e.address})]})]},e.address)),s&&0===o?.length&&(0,M.jsx)("div",{className:"text-center mt-3",children:(0,M.jsx)("p",{children:"No accounts connected"})})]}),(0,M.jsx)(pr.A.Footer,{style:{borderTop:"0px"},children:(0,M.jsxs)(Ft.A,{className:"d-flex w-100 align-items-center justify-content-between",children:[(0,M.jsxs)(Nt.A,{className:"d-flex align-items-center justify-content-start",onClick:()=>{t(!1),i(void 0),l(void 0),r(void 0)},role:"button","data-test":"disconnect-button",children:["Disconnect ",(0,M.jsx)(p.e9S,{className:"mx-2"})]}),s&&(0,M.jsxs)(Nt.A,{className:"d-flex align-items-center justify-content-end",onClick:()=>{l(void 0),r(void 0)},role:"button",children:[(0,M.jsx)(vp,{src:s.logo.src,alt:s.logo.alt,size:30}),(0,M.jsx)("div",{children:s.title}),(0,M.jsx)(p._Jj,{className:"mx-2"})]})]})})]})})}const mp=({wallet:e,setSelectedWallet:t})=>(0,M.jsxs)(yp,{onClick:()=>async function(e,t){if(e.installed)try{await e.enable("Kusama Society"),t(e)}catch(n){Wn.message("error","Could not connect wallet",{detail:n instanceof Error?n.message:String(n),id:"wallet-connect"})}else window.open(e.installUrl,"_blank")}(e,t),"data-test":cp(e.title),children:[(0,M.jsx)(vp,{src:e.logo.src,alt:e.logo.alt}),(0,M.jsx)("div",{children:e.title}),(0,M.jsx)("div",{className:"ms-auto",children:e.installed?(0,M.jsxs)("label",{children:["Use ",(0,M.jsx)(p.X6T,{className:"ms-2"})]}):(0,M.jsxs)("label",{children:["Install ",(0,M.jsx)(p.WCW,{className:"ms-2"})]})})]}),fp=(0,l.Ay)(pr.A)`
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
`,gp=(0,l.Ay)(pr.A.Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border-bottom: 0;

  .modal-title {
    margin-bottom: 0;
  }
`,xp=(0,l.Ay)(p.V2x)`
  cursor: pointer;
  flex-shrink: 0;
  margin-left: auto;
`,vp=l.Ay.img`
  width: ${e=>e.size?`${e.size}px`:"50px"};
  height: ${e=>e.size?`${e.size}px`:"50px"};
  margin-right: 15px;
`,bp=l.Ay.div`
  display: flex;
  align-items: center;
  padding-block: 1rem;
  padding-inline: 5%;
  cursor: pointer;
  color: ${e=>e.theme.colors.primary} !important;

  &:hover {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
`,yp=l.Ay.div`
  display: flex;
  align-items: center;
  padding-block: 1rem;
  padding-inline: 2rem;
  cursor: pointer;
  color: ${e=>e.theme.colors.primary} !important;

  &:hover {
    background-color: ${e=>e.theme.colors.lightGrey};
  }
`,wp=l.Ay.div`
  color: ${e=>e.theme.colors.secondary};
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,jp=()=>{const e=function(){const{account:e,level:t,member:n,error:a,loading:i,bids:r,info:s}=la(),l=e.activeAccount?.address,{search:c}=(0,o.zy)(),{state:d}=Te(),u=sa(),{votingPeriod:h,claimPeriod:p}=ra(),m=void 0!==u&&null!==u&&h>0&&p>0,f=m&&ia(h,p,u),g={level:t,connected:Boolean(l),ready:!i&&!a&&d===$e.ready,canSign:Boolean(e.txCreator)&&!e.isSignerLoading,isClaimPeriod:"true"===new URLSearchParams(c).get("claim")||m&&!f,isVotingPeriod:f,hasDepositBid:Boolean(r.data?.some(e=>He(e.who,l)&&"Deposit"===e.kind.type)),hasDefender:Boolean(s.data?.defender)};return{activeAccount:e.activeAccount,level:t,loading:i,error:a,member:n,actionState:g}}(),t=`${e.activeAccount?.address??"disconnected"}:${e.level}`;return(0,M.jsx)(kp,{profile:e},t)},kp=({profile:e})=>{const{activeAccount:t,level:n,loading:i,error:o,member:r,actionState:s}=e,[l,u]=(0,a.useState)(n),[h,m]=(0,a.useState)(!1),[f,g]=(0,a.useState)(!1),[x,v]=(0,a.useState)(!1),{api:b}=Te(),y=de(()=>b&&t?Ye(b,t.address):void 0,[b,t?.address]),w=Mn(l)-1,j="defender"===l?"cyborg":An[w-1],k=t&&!o?n:void 0,A=e=>(0,M.jsxs)(Fp,{type:"button",$selected:l===e,"aria-pressed":l===e,"aria-current":k===e?"step":void 0,onClick:()=>u(e),children:[(0,M.jsx)(ga,{level:e,current:k===e,thumbnail:!0}),(0,M.jsx)("span",{className:"small",children:"defender"===e?"Side path":`Step ${Mn(e)}`}),(0,M.jsx)("strong",{children:Cn[e].name}),k===e&&(0,M.jsx)("span",{className:"small",children:"You are here"})]});return(0,M.jsxs)(Ap,{as:"main",children:[(0,M.jsx)(Mp,{children:"Profile"}),!t&&(0,M.jsx)(c.A,{variant:"secondary",children:"Connect a wallet to see your status and available actions. You can explore every stage below."}),o&&(0,M.jsxs)(c.A,{variant:"danger",children:["Unable to load your Society status: ",o.message,". Actions are disabled until the connection recovers."]}),i&&!o?(0,M.jsx)(Rt,{}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(Sp,{children:[(0,M.jsxs)(Cp,{children:[(0,M.jsx)(ap,{level:l,current:k===l}),(0,M.jsx)(Aa,{to:"/explore/poi/gallery",className:"btn btn-outline-light w-100 mt-3",children:"View Gallery"})]}),(0,M.jsxs)(Pp,{children:[(0,M.jsxs)("dl",{children:[(0,M.jsx)("dt",{children:"Identity"}),(0,M.jsxs)("dd",{className:"identity",children:[t?(0,M.jsx)(Wa,{accountId:t.address}):"No wallet connected",t&&(0,M.jsx)(he.A,{bg:"cyborg"===n?"primary":"secondary",text:"cyborg"===n?"light":"dark",children:Cn[n].name}),r&&(0,M.jsxs)(he.A,{bg:"danger",children:["Strikes: ",r.strikes]})]}),(0,M.jsx)("dt",{children:"Index"}),(0,M.jsxs)("dd",{className:"d-flex align-items-center gap-3 flex-wrap",children:[(0,M.jsx)("span",{children:t?y.isLoading?"Loading\u2026":y.error?"Unavailable":y.data??"Not set":"\u2014"}),t&&(0,M.jsx)(d.A,{size:"sm",variant:"outline-light",onClick:()=>{b&&Ge(b),g(!0)},children:"Set Index"})]}),(0,M.jsx)("dt",{children:"Address"}),(0,M.jsx)("dd",{children:t?(0,M.jsxs)($p,{children:[(0,M.jsx)(St,{value:t.address,size:32,theme:"polkadot"}),(0,M.jsx)("span",{children:t.address}),(0,M.jsx)(d.A,{size:"sm",variant:"outline-secondary","aria-label":x?"Address copied":"Copy address",onClick:()=>{(async()=>{if(t)try{await navigator.clipboard.writeText(t.address),v(!0)}catch{Wn.message("error","Could not copy the address",{detail:"Select and copy it below.",id:"copy-profile-address"})}})()},children:x?(0,M.jsx)(p.CMH,{}):(0,M.jsx)(p.paH,{})})]}):"\u2014"})]}),(0,M.jsx)(rp,{level:l,state:s,onConnect:()=>m(!0)})]})]}),(0,M.jsxs)(zp,{"aria-labelledby":"journey-title",children:[(0,M.jsxs)("div",{className:"d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4",children:[(0,M.jsx)("h2",{id:"journey-title",className:"h4 mb-0",children:"Your Journey"}),t&&l!==n&&(0,M.jsx)(d.A,{variant:"outline-secondary",size:"sm",onClick:()=>u(n),children:"Back to my level"})]}),(0,M.jsx)(Ip,{"aria-label":"Journey levels",children:An.map(e=>(0,M.jsxs)("li",{children:[A(e),"cyborg"===e&&(0,M.jsx)(Np,{children:A("defender")})]},e))}),(0,M.jsxs)("div",{className:"d-flex justify-content-between gap-3 mt-3",children:[(0,M.jsx)(d.A,{variant:"outline-light",disabled:0===w,onClick:()=>u(j),children:"Previous level"}),(0,M.jsx)(d.A,{variant:"outline-light",disabled:w===An.length-1,onClick:()=>u(An[w+1]),children:"Next level"})]})]})]}),(0,M.jsx)(pp,{show:h,setShow:m}),f&&(0,M.jsx)(uh,{show:f,onHide:()=>{g(!1),y.refetch()},onIndexChange:y.refetch})]})},Ap=l.Ay.main`
  width: 100%;
  max-width: 1248px;
  margin-inline: auto;
  padding: 40px 24px 64px;
  @media (max-width: 575px) { padding: 24px 16px 40px; }
`,Mp=l.Ay.h1`
  text-transform: uppercase;
  font-size: 40px;
  border-bottom: 2px solid ${e=>e.theme.colors.lightGrey};
  padding-bottom: 16px;
  margin-bottom: 40px;
`,Sp=l.Ay.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px;
  @media (max-width: 767px) { grid-template-columns: 1fr; gap: 24px; }
`,Cp=l.Ay.div`
  min-width: 0;
  @media (max-width: 767px) { width: min(100%, 320px); margin-inline: auto; }
`,Pp=l.Ay.div`
  min-width: 0;
  dt { font-weight: 400; color: ${e=>e.theme.colors.grey}; margin-bottom: 4px; }
  dd { margin-bottom: 24px; }
  .identity { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 24px; }
  .identity > div { min-width: 0; overflow-wrap: anywhere; }
  .identity .badge { font-size: 12px; }
`,$p=l.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  > span { overflow-wrap: anywhere; min-width: 0; }
  > :first-child, > button { flex-shrink: 0; }
`,zp=l.Ay.section`
  margin-top: 48px;
`,Ip=l.Ay.ol`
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
`,Fp=l.Ay.button`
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
`,Np=l.Ay.div`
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
  ${Fp} {
    --thumbnail: 42px;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    padding: 8px;
    column-gap: 8px;
  }
  @media (max-width: 767px) {
    margin-top: 10px;
    ${Fp} { justify-content: flex-start; }
  }
`,Tp=n.p+"static/media/discord-logo.023684f9.svg",Lp=n.p+"static/media/element-logo.9a5a405c.svg",Dp=n.p+"static/media/twitter-logo.7a9247c3.svg",_p=()=>(0,M.jsxs)("div",{className:"me-1",children:[(0,M.jsx)(ua,{href:"https://kusa.ma/discord",children:(0,M.jsx)("img",{src:Tp,alt:"Discord Logo"})}),"\xa0",(0,M.jsx)(ua,{href:"https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io",children:(0,M.jsx)("img",{src:Lp,alt:"Element Logo"})}),"\xa0",(0,M.jsx)(ua,{href:"https://twitter.com/kusamanetwork",children:(0,M.jsx)("img",{src:Dp,alt:"Twitter Logo",style:{color:"red"}})})]}),Ep=n.p+"static/media/map-icon.95057c80.svg",Rp=()=>{const{level:e,account:t,loading:n,error:a}=la();return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Hp,{children:(0,M.jsx)(Ft.A,{children:(0,M.jsx)(Nt.A,{children:n?(0,M.jsx)(Rt,{}):(0,M.jsx)(ap,{level:e,current:Boolean(t.activeAccount&&!a)})})})}),(0,M.jsxs)(Bp,{children:[(0,M.jsx)(Ft.A,{className:"mb-5",children:(0,M.jsx)(Nt.A,{children:(0,M.jsx)(he.A,{pill:!0,children:"WALLET CONNECTED"})})}),(0,M.jsx)(Ft.A,{className:"mb-5",children:(0,M.jsx)(Nt.A,{children:(0,M.jsx)("h1",{children:"Welcome, Human."})})}),(0,M.jsxs)(Ft.A,{children:[(0,M.jsxs)(Nt.A,{children:[(0,M.jsx)("h4",{children:"JOIN THE LOUNGE"}),(0,M.jsx)("p",{children:"Meet other Cyborgs."})]}),(0,M.jsxs)(Nt.A,{children:[(0,M.jsx)("h4",{children:"CHECK THE GAME GUIDE"}),(0,M.jsx)("p",{children:"Learn how to become a Cyborg."})]})]}),(0,M.jsxs)(Ft.A,{className:"mb-5",children:[(0,M.jsx)(Nt.A,{children:(0,M.jsx)(_p,{})}),(0,M.jsx)(Nt.A,{children:(0,M.jsxs)(Aa,{to:"/guide",className:"btn btn-outline-secondary",role:"button",children:["Cyborg Guide \xa0\xa0",(0,M.jsx)("span",{className:"btn-label",children:(0,M.jsx)("img",{src:Ep,alt:"Map Icon"})})]})})]}),(0,M.jsx)(Ft.A,{children:(0,M.jsx)(Nt.A,{children:(0,M.jsx)(Aa,{to:"/journey",className:"btn btn-primary",role:"button",children:"Begin Journey"})})})]})]})},Bp=(0,l.Ay)(h.A)`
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
`,Hp=(0,l.Ay)(h.A)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  .col { min-width: 0; }
`,Wp=()=>{const[e,t]=(0,a.useState)("");return(0,a.useEffect)(()=>{let e=!1;return fetch("/wiki/Cyborg-Guide.md").then(e=>e.text()).then(n=>{e||t(n)}).catch(t=>{e||console.error("Error fetching wiki content:",t)}),()=>{e=!0}},[]),(0,M.jsx)(qp,{children:(0,M.jsxs)(Op,{children:[(0,M.jsx)(Vp,{children:(0,M.jsx)("h1",{children:"Wiki"})}),(0,M.jsx)(Gp,{src:Bu,alt:"","aria-hidden":"true"}),(0,M.jsx)(Up,{children:(0,M.jsx)(Cr,{markdownText:e})})]})})},qp=l.Ay.main`
  min-height: calc(100vh - 64px);
  overflow-x: clip;
  background: #212529;

  @media (max-width: 991.98px) {
    min-height: calc(100vh - 56px);
  }
`,Op=l.Ay.div`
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
`,Vp=l.Ay.header`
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
`,Gp=l.Ay.img`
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
`,Up=l.Ay.article`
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
`;var Yp=n(8347);const Kp=({activeAccount:e})=>{const{level:t,isLevelLoading:n}=Xn(),{state:a}=Te(),i=a!==$e.ready||n;return(0,M.jsxs)("div",{className:"d-flex align-items-center",role:"button",children:[(0,M.jsx)("div",{className:"align-top d-inline-block me-2",children:(0,M.jsx)(St,{value:e.address,size:26,theme:"polkadot"})}),(0,M.jsxs)("label",{style:{fontSize:"10px",cursor:"pointer",lineHeight:"15px"},children:[(0,M.jsx)(Qp,{className:"text-start",children:Ha(e.name||"",20)}),(0,M.jsx)(Zp,{"data-test":"account-balance",children:i?(0,M.jsx)(u.A,{animation:"border",variant:"primary",size:"sm",style:{width:12,height:12,borderWidth:2}}):(0,M.jsx)("label",{"data-test":"account-level",children:t.toUpperCase()})})]}),(0,M.jsx)(p.Vr3,{className:"ms-2"})]})},Xp=()=>{const{activeAccount:e,isSignerLoading:t}=Xn();return!e||t?(0,M.jsx)(u.A,{animation:"border",variant:"primary"}):(0,M.jsx)(Kp,{activeAccount:e})},Zp=l.Ay.div`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  label {
    color: ${e=>e.theme.colors.white};
    font-weight: 600;
    cursor: pointer;
  }
`,Qp=l.Ay.div`
  color: ${e=>e.theme.colors.white};
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.5px;
`,Jp="connection",em=e=>{try{return e?new URL(e).host:"the provider"}catch{return"the provider"}};const tm={};new Set;const nm=()=>tm;var am=n(398);const im=(0,l.I4)(am.A.Menu)`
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
`,om={connecting:"#ffc107",ready:"#28a745",offline:"#dc3545"},rm={connecting:"Connecting\u2026",ready:"Kusama",offline:"Offline \xb7 retrying"},sm={connecting:"Connecting",ready:"Connected",offline:"Not responding. Pick another provider below."},lm=je.filter(e=>!e.dev),cm=je.filter(e=>e.dev),dm=({items:e,active:t})=>{const[n,i]=(0,a.useState)(""),o=new URL(window.location.href);return e.map(({name:e,url:a})=>a===t?(0,M.jsxs)(am.A.ItemText,{"aria-current":"true",children:[(0,M.jsx)(p.cxC,{size:14}),e]},a):(o.searchParams.set("rpc",a),(0,M.jsxs)(am.A.Item,{href:o.toString(),onMouseEnter:()=>i(a),onMouseLeave:()=>i(""),children:[n===a?(0,M.jsx)(p.cxC,{size:14}):(0,M.jsx)(p.Qp1,{size:14}),e]},a)))},um=({view:e})=>{const t=je.find(({url:t})=>t===e.provider)?.name??e.provider??"\u2014";return(0,M.jsxs)(am.A,{align:"end",children:[(0,M.jsxs)(hm,{variant:"link",$phase:e.phase,"data-test":"network-menu","aria-label":`Network: ${rm[e.phase]}. Change RPC provider`,children:[(0,M.jsx)("i",{className:"dot","aria-hidden":"true"}),(0,M.jsx)("span",{className:"label",children:rm[e.phase]})]}),(0,M.jsxs)(pm,{children:[(0,M.jsx)(am.A.Header,{children:"Kusama Asset Hub"}),(0,M.jsxs)(mm,{"data-test":"network-status",children:[(0,M.jsx)("dt",{children:"Status"}),(0,M.jsx)("dd",{style:{color:"ready"===e.phase?void 0:om[e.phase]},children:sm[e.phase]}),(0,M.jsx)("dt",{children:"Provider"}),(0,M.jsx)("dd",{children:t}),e.block&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:"Finalized block"}),(0,M.jsxs)("dd",{children:["#",e.block.toLocaleString("en-US")]})]})]}),(0,M.jsx)(am.A.Divider,{}),(0,M.jsx)(am.A.Header,{children:"RPC providers"}),(0,M.jsx)(dm,{items:lm,active:e.provider}),cm.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(am.A.Divider,{}),(0,M.jsx)(dm,{items:cm,active:e.provider})]})]})]})},hm=(0,l.Ay)(am.A.Toggle)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid ${({$phase:e})=>"ready"===e?"#495057":om[e]};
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
    border-color: ${({$phase:e})=>"ready"===e?"#adb5bd":om[e]} !important;
    background: #2f343a !important;
    color: #fff !important;
    box-shadow: none !important;
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({$phase:e})=>om[e]};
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
`,pm=(0,l.Ay)(im)`
  min-width: 260px;

  .dropdown-header {
    color: #adb5bd;
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`,mm=l.Ay.dl`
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
`,fm={pending:"#E6007A",success:"#28a745",error:"#dc3545",unknown:"#ffc107",info:"#adb5bd"},gm=({status:e})=>{const t=fm[e];if("pending"===e)return(0,M.jsx)(u.A,{size:"sm",animation:"border",style:{color:t,width:16,height:16}});const n="success"===e?p.CMH:"error"===e?p.bT0:"unknown"===e?p.qQC:p.sv1;return(0,M.jsx)(n,{"aria-hidden":"true",style:{color:t}})},xm=["signing","submitted","inBlock","finalized"],vm=[{key:"signing",label:"Sign"},{key:"submitted",label:"In block"},{key:"inBlock",label:"Finalized"}],bm=({entry:e})=>{if("tx"!==e.kind||!e.stage)return null;const t=xm.indexOf(e.stage);return(0,M.jsxs)(ym,{"aria-hidden":"true",children:[(0,M.jsx)("div",{className:"bars",children:vm.map(({key:n},a)=>{const i=a<t||"finalized"===e.stage,o=a===t&&"pending"===e.status,r=a===t&&"error"===e.status?fm.error:i?fm.success:o?fm.pending:"#555";return(0,M.jsx)("i",{style:{background:r}},n)})}),(0,M.jsx)("div",{className:"labels",children:vm.map(({key:e,label:t})=>(0,M.jsx)("span",{children:t},e))})]})},ym=l.Ay.div`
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
`,wm=l.Ay.a`
  color: ${({theme:e})=>e.colors.secondary};
  font-size: 0.78rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`,jm=l.Ay.button`
  color: #fff;
  background: transparent;
  border: 1px solid #6c757d;
  border-radius: 6px;
  padding: 2px 10px;
  font-size: 0.78rem;

  &:hover {
    border-color: #fff;
  }
`,km=we[1],Am="#ffc107",Mm=e=>{const t=Math.max(0,Math.round((Date.now()-e)/1e3));return t<10?"now":t<60?`${t}s`:t<3600?`${Math.round(t/60)}m`:t<86400?`${Math.round(t/3600)}h`:`${Math.round(t/86400)}d`},Sm=({task:e,busy:t,onAction:n})=>{const a="claim"===e.phase;return(0,M.jsxs)(Nm,{"data-test":"index-card",children:[(0,M.jsx)("div",{className:"pin",children:"Action needed"}),(0,M.jsx)("div",{className:"title",children:a?"Claim your account index":`Freeze index ${e.index??""}`}),(0,M.jsx)("div",{className:"detail",children:a?"Step 1 of 2. An index is a short, human-friendly alias for your account.":"Step 2 of 2. Freeze it so the index stays yours permanently."}),(0,M.jsxs)("div",{className:"steps","aria-hidden":"true",children:[(0,M.jsx)("i",{style:{background:Am}}),(0,M.jsx)("i",{style:{background:a?"#555":Am}})]}),(0,M.jsx)(jm,{type:"button",onClick:n,disabled:t,className:"mt-2",children:t?"Waiting for transaction\u2026":a?"Choose an index":"Freeze index"})]})},Cm=({entry:e})=>{const[t,n]=(0,a.useState)(!1),i=Boolean(e.technical||e.txHash||e.retryable),o="connection"===e.kind&&"error"===e.status?(e=>{const t=new URL(window.location.href);return t.searchParams.set("rpc",e),t.toString()})(km.url):void 0,r=[e.technical,e.txHash&&`tx ${e.txHash}`,e.block&&`block #${e.block}`].filter(Boolean).join("\n");return(0,M.jsxs)(Lm,{$open:t,"data-test":"tx"===e.kind?dp(e):`notice-${e.status}`,children:[(0,M.jsxs)("button",{type:"button",className:"head",onClick:()=>i&&n(!t),"aria-expanded":i?t:void 0,children:[(0,M.jsx)("span",{className:"icon",children:(0,M.jsx)(gm,{status:e.status})}),(0,M.jsxs)("span",{className:"main",children:[(0,M.jsx)("span",{className:"title","data-test":"tx-message",children:e.title}),e.detail&&(0,M.jsx)("span",{className:"detail",children:e.detail}),"pending"===e.status&&(0,M.jsx)(bm,{entry:e})]}),(0,M.jsx)("span",{className:"time",children:Mm(e.updatedAt)})]}),(t||o||e.retryable&&"error"===e.status)&&(0,M.jsxs)("div",{className:"more",children:[t&&r&&(0,M.jsx)("pre",{children:r}),(0,M.jsxs)("div",{className:"actions",children:[e.retryable&&(0,M.jsx)(jm,{type:"button",onClick:()=>Wn.retry(e.id),children:"Retry"}),o&&(0,M.jsxs)(wm,{href:o,children:["Switch provider (",km.name,")"]}),e.txHash&&(0,M.jsxs)(wm,{href:(s=e.txHash,`https://assethub-kusama.subscan.io/extrinsic/${s}`),target:"_blank",rel:"noreferrer",children:["Subscan ",(0,M.jsx)(p.hUl,{size:10})]}),t&&(0,M.jsx)(wm,{as:"button",type:"button",className:"plain",onClick:()=>navigator.clipboard?.writeText([e.title,e.detail,r].filter(Boolean).join("\n")),children:"Copy details"})]})]})]});var s},Pm=({label:e,entries:t})=>t.length>0?(0,M.jsxs)("section",{children:[(0,M.jsx)(Tm,{children:e}),t.map(e=>(0,M.jsx)(Cm,{entry:e},e.id))]}):null,$m=({indexTask:e,indexBusy:t=!1,onIndexAction:n})=>{const{entries:i,pulse:o}=(0,a.useSyncExternalStore)(qn,On),[r,s]=(0,a.useState)(!1),[l,c]=(0,a.useState)(!1),[d,u]=(0,a.useState)(!1),h=(0,a.useRef)(null),m=(0,a.useRef)(o),f=i.filter(e=>"pending"===e.status),g=i.some(e=>"connection"===e.kind&&("pending"===e.status||"error"===e.status)),x=i.filter(e=>!e.seen&&("error"===e.status||"unknown"===e.status)),v=Boolean(e&&"done"!==e.phase),b=i.reduce((e,t)=>!e||t.updatedAt>e.updatedAt?t:e,void 0),y="error"===b?.status||"unknown"===b?.status;(0,a.useEffect)(()=>{o!==m.current&&(m.current=o,s(!0),c(!0))},[o]),(0,a.useEffect)(()=>{if(!r||!l||d||g||f.length>0||x.length>0)return;const e=setTimeout(()=>s(!1),6e3);return()=>clearTimeout(e)},[r,l,d,g,f.length,x.length,b?.updatedAt]),(0,a.useEffect)(()=>{if(!r)return;const e=e=>{g||h.current?.contains(e.target)||s(!1)},t=e=>"Escape"===e.key&&s(!1);return document.addEventListener("pointerdown",e),document.addEventListener("keydown",t),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",t)}},[r,g]);const w=["Notifications",f.length&&`${f.length} in progress`,x.length&&`${x.length} need attention`,v&&"account index not finished"].filter(Boolean).join(", ");return(0,M.jsxs)(zm,{ref:h,children:[(0,M.jsx)("span",{className:"visually-hidden",role:"status",children:y||!b?"":`${b.title}. ${b.detail??""}`}),(0,M.jsx)("span",{className:"visually-hidden",role:"alert",children:y&&b?`${b.title}. ${b.detail??""}`:""}),(0,M.jsxs)(Im,{type:"button",onClick:()=>{c(!1),s(!r),r||Wn.markAllSeen()},"aria-label":w,"aria-expanded":r,"aria-controls":"notification-panel",$index:v,"data-test":"notification-bell",children:[(0,M.jsx)(p.jNV,{"aria-hidden":"true"}),f.length>0&&(0,M.jsx)("i",{className:"ring"}),x.length>0?(0,M.jsx)("b",{className:"count",children:x.length}):v&&(0,M.jsx)("b",{className:"count index",children:"!"})]}),r&&(0,M.jsxs)(Fm,{id:"notification-panel",role:"region","aria-label":"Notifications",onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),onPointerDown:Wn.markAllSeen,"data-test":"notification-panel",children:[(0,M.jsxs)("header",{children:[(0,M.jsx)("strong",{children:"Notifications"}),i.some(e=>"pending"!==e.status)&&(0,M.jsx)(wm,{as:"button",type:"button",className:"plain",onClick:Wn.clearCompleted,children:"Clear completed"})]}),(0,M.jsxs)("div",{className:"scroll",children:[e&&"done"!==e.phase&&(0,M.jsx)(Sm,{task:e,busy:t,onAction:()=>n?.()}),(0,M.jsx)(Pm,{label:"In progress",entries:f}),(0,M.jsx)(Pm,{label:"Recent",entries:i.filter(e=>"pending"!==e.status)}),0===i.length&&!v&&(0,M.jsx)("p",{className:"empty",children:"Nothing yet. Transactions and network events show up here."})]})]})]})},zm=l.Ay.div`
  position: relative;
`,Im=l.Ay.button`
  position: relative;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid ${({$index:e})=>e?Am:"#495057"};
  background: transparent;
  color: ${({$index:e})=>e?Am:"#fff"};

  .ring {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid transparent;
    border-top-color: ${fm.pending};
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
    background: ${fm.error};
    color: #fff;
    font-size: 0.65rem;
    display: grid;
    place-items: center;
  }

  .count.index {
    background: ${Am};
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
`,Fm=l.Ay.div`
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
`,Nm=l.Ay.div`
  margin: 12px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${Am};
  background: rgba(255, 193, 7, 0.08);

  .pin {
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${Am};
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
`,Tm=l.Ay.div`
  padding: 10px 16px 4px;
  font-size: 0.68rem;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #adb5bd;
`,Lm=l.Ay.div`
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
`;function Dm(){const{api:e}=Te(),{activeAccount:t}=Xn(),n=t?.address,i=de(()=>e&&n?Ue(e):void 0,[e,n]),{refetch:o}=i;return(0,a.useEffect)(()=>{return e=o,Ve.add(e),()=>Ve.delete(e);var e},[o]),(0,a.useMemo)(()=>{if(n&&i.data){for(const[e,t]of i.data)if(He(t.owner,n))return{phase:t.frozen?"done":"freeze",index:qe(e)};return{phase:"claim"}}},[n,i.data])}const _m=()=>{const e=Te(),t=nm().connection??{phase:(n=e).state===$e.ready?"ready":n.state===$e.error||n.state===$e.disconnected?"offline":"connecting",provider:n.activeProviderEndpoint};var n;return function(e){const t=(0,a.useRef)("first"),{phase:n,provider:i}=e;(0,a.useEffect)(()=>{if("ready"===n){const e="retrying"===t.current;return t.current="ready",void(e&&Wn.upsert(Jp,{kind:"connection",status:"success",title:"Back online",detail:`Connected to ${em(i)}.`}))}if("connecting"===n){if("first"===t.current)return;return t.current="retrying",void Wn.upsert(Jp,{kind:"connection",status:"pending",title:"Reconnecting\u2026",detail:em(i)})}if("offline"===n){const e=()=>{t.current="retrying",Wn.upsert(Jp,{kind:"connection",status:"error",title:"Can't reach Kusama",detail:`${em(i)} is not responding. Retrying automatically.`})};if("ready"===t.current||"retrying"===t.current)return void e();t.current="failed";const n=setTimeout(e,8e3);return()=>clearTimeout(n)}},[n,i])}(t),(0,M.jsx)(um,{view:t})},Em=({onIndexAction:e})=>{const t=Dm(),n=nm();return(0,M.jsx)($m,{indexTask:void 0===n.indexTask?t:n.indexTask??void 0,indexBusy:n.indexBusy,onIndexAction:n.onIndexAction??e})},Rm=n.p+"static/media/kappa-sigma-mu-logo-trimmed.fd89bfac.svg",Bm=[{label:"Home",to:"/",testId:"nav-link-home"},{label:"Explore",to:"/explore",testId:"nav-link-explore"},{label:"Profile",to:"/profile",testId:"nav-link-journey"},{label:"Wiki",to:"/wiki",testId:"nav-link-wiki"},{label:"Ink Chain",to:"/blockchain",testId:"nav-link-blockchain"},{label:"Gilberto Gil Partnership",to:"/gilbertogil",testId:"nav-link-gilberto-gil"}],Hm=({showAccount:e=!1,showBrandIcon:t=!1,showNavLinks:n=!1,showSocialIcons:i=!1})=>{const[o,r]=(0,a.useState)(!1),[s,l]=(0,a.useState)(!1),[c,u]=(0,a.useState)(!1),h=(0,a.useRef)(!1),{activeAccount:m,setActiveAccount:f}=Xn();(0,a.useEffect)(()=>{const e=window.matchMedia("(min-width: 992px)"),t=e=>{e.matches&&r(!1)};return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]);const g=()=>r(!1),x=()=>{o?(h.current=!0,g()):u(!0)};return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Om,{children:(0,M.jsxs)(Vm,{children:[(0,M.jsxs)(Gm,{children:[t&&(0,M.jsx)(Wm,{}),n&&(0,M.jsx)(Km,{"aria-label":"Primary navigation",children:Bm.map(e=>(0,M.jsx)(Xm,{to:e.to,"data-test":e.testId,onClick:e=>e.currentTarget.blur(),children:e.label},e.to))}),(0,M.jsx)(Zm,{children:i&&(0,M.jsx)(_p,{})})]}),(0,M.jsxs)(Qm,{children:[t&&(0,M.jsx)(Wm,{}),(0,M.jsx)(ef,{type:"button",onClick:()=>r(!0),"aria-label":"Open navigation menu","aria-expanded":o,"aria-controls":"mobile-navigation","data-test":"mobile-menu-open",children:(0,M.jsx)(p.OXb,{})})]}),(0,M.jsx)(_m,{}),e&&(0,M.jsx)(qm,{onClick:x}),(0,M.jsx)(Em,{onIndexAction:()=>{r(!1),l(!0)}})]})}),(0,M.jsxs)(tf,{id:"mobile-navigation",show:o,onHide:g,onExited:()=>{h.current&&(h.current=!1,u(!0))},placement:"start","aria-label":"Mobile navigation","data-test":"mobile-menu",children:[(0,M.jsxs)(nf,{children:[t&&(0,M.jsx)(Wm,{onClick:g}),(0,M.jsx)(af,{type:"button",onClick:g,"aria-label":"Close navigation menu",children:(0,M.jsx)(p.V2x,{})})]}),n&&(0,M.jsx)(of,{"aria-label":"Primary navigation",children:Bm.map(e=>(0,M.jsx)(rf,{to:e.to,"data-test":e.testId,onClick:g,children:e.label},e.to))}),e&&(0,M.jsx)(sf,{children:(0,M.jsx)(d.A,{variant:m?"outline-primary":"primary",onClick:m?()=>{f(void 0),g()}:x,children:m?"Log out":"Connect Wallet"})})]}),c&&(0,M.jsx)(pp,{show:c,setShow:u}),s&&(0,M.jsx)(uh,{show:s,onHide:()=>l(!1)})]})},Wm=({onClick:e})=>(0,M.jsx)(Um,{as:Aa,to:"/",onClick:e,"aria-label":"Kappa Sigma Mu home",allowActiveClick:!0,children:(0,M.jsx)(Ym,{src:Rm,alt:"Kappa Sigma Mu"})}),qm=({onClick:e})=>{const{activeAccount:t}=Xn();return(0,M.jsx)(Jm,{children:(0,M.jsx)(d.A,{className:t?"p-0 px-2":void 0,variant:t?"outline-primary":"primary",onClick:e,style:{minHeight:"38px"},"data-test":t?"connected-account":"connect-wallet-button",children:t?(0,M.jsx)(Xp,{}):"Connect Wallet"})})},Om=(0,l.Ay)(Yp.A)`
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
`,Vm=l.Ay.div`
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
`,Gm=l.Ay.div`
  display: flex;
  min-width: 0;
  flex: 1;
  min-height: 64px;
  align-items: stretch;

  @media (max-width: 991.98px) {
    display: none;
  }
`,Um=(0,l.Ay)(Yp.A.Brand)`
  display: flex;
  width: 76px;
  margin: 0 12px 0 0;
  padding: 0;
  align-items: center;
  justify-content: center;
`,Ym=l.Ay.img`
  width: 76px;
  height: 60px;
  object-fit: contain;
  transition: filter 160ms ease;

  ${Um}:hover &,
  ${Um}:focus-visible & {
    filter: drop-shadow(0 0 7px rgba(255, 255, 255, 0.72));
  }
`,Km=l.Ay.nav`
  display: flex;
  min-width: 0;
  align-items: stretch;
`,Xm=(0,l.Ay)(Aa)`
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
`,Zm=l.Ay.div`
  display: flex;
  min-width: 0;
  margin-left: auto;
  gap: 10px;
  align-items: center;
`,Qm=l.Ay.div`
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

  ${Um} {
    width: 64px;
    margin-right: 0;
  }

  ${Ym} {
    width: 64px;
    height: 50px;
  }
`,Jm=l.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
`,ef=l.Ay.button`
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
`,tf=(0,l.Ay)(Bt.A)`
  --bs-offcanvas-width: min(375px, 100vw);
  height: 100dvh;
  overflow-y: auto;
  background: #22272b;
  box-shadow: 8px 0 24px rgba(0, 0, 0, 0.35);

  > * {
    flex-shrink: 0;
  }
`,nf=l.Ay.div`
  display: flex;
  min-height: 56px;
  padding: 0 16px;
  align-items: center;
  justify-content: space-between;

  ${Um} {
    width: 64px;
    margin: 0;
  }

  ${Ym} {
    width: 64px;
    height: 50px;
  }
`,af=(0,l.Ay)(ef)`
  font-size: 20px;
`,of=l.Ay.nav`
  display: flex;
  flex-direction: column;
`,rf=(0,l.Ay)(Aa)`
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
`,sf=l.Ay.div`
  margin-top: auto;
  padding: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  .btn {
    width: 100%;
    min-height: 44px;
  }
`,lf=l.DU`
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
`,cf={darkBg:"#212529",lightBg:"#ffffff",colors:{primary:"#E6007A",success:"#28a745",danger:"#dc3545",secondary:"#01FFFF",white:"#FFFFFF",black:"#212529",grey:"#ced4da",lightGrey:"#6c757d",darkGrey:"#343A40"}},df=()=>{const e=(0,o.zy)(),t="/"===e.pathname||""===e.pathname||"/blockchain"===e.pathname;return(0,M.jsxs)(M.Fragment,{children:[t&&(0,M.jsx)(uf,{}),(0,M.jsx)(Hm,{showAccount:!0,showNavLinks:!0,showBrandIcon:!0}),(0,M.jsx)(r.sv,{})]})},uf=l.DU`
  body {
    overflow: hidden;
  }
`,hf=()=>(0,M.jsx)(s.Kd,{children:(0,M.jsx)(r.BV,{children:(0,M.jsxs)(r.qh,{element:(0,M.jsx)(df,{}),children:[(0,M.jsx)(r.qh,{path:"/",element:(0,M.jsx)(sh,{})}),(0,M.jsx)(r.qh,{path:"/gilbertogil",element:(0,M.jsx)(Od,{})}),(0,M.jsx)(r.qh,{path:"/blockchain",element:(0,M.jsx)(Yt,{})}),(0,M.jsx)(r.qh,{path:"/welcome",element:(0,M.jsx)(Rp,{})}),(0,M.jsx)(r.qh,{path:"/journey",element:(0,M.jsx)(Kd,{})}),(0,M.jsx)(r.qh,{path:"/profile",element:(0,M.jsx)(jp,{})}),(0,M.jsx)(r.qh,{path:"/account",element:(0,M.jsx)(Kd,{})}),(0,M.jsx)(r.qh,{path:"/explore/*",element:(0,M.jsx)(Dr,{})}),(0,M.jsx)(r.qh,{path:"/guide",element:(0,M.jsx)(Ca,{})}),(0,M.jsx)(r.qh,{path:"/futurivel",element:(0,M.jsx)(Kr,{})}),(0,M.jsx)(r.qh,{path:"/wiki",element:(0,M.jsx)(Wp,{})}),null,(0,M.jsx)(r.qh,{path:"*",element:(0,M.jsx)(M.Fragment,{children:"NOT FOUND"})})]})})}),pf=()=>(0,M.jsx)(Fe,{chain:"assetHub",children:(0,M.jsx)(Fe,{chain:"people",children:(0,M.jsx)(dt,{children:(0,M.jsxs)(Kn,{children:[(0,M.jsx)(lf,{}),(0,M.jsxs)(l.NP,{theme:cf,children:[(0,M.jsx)(lf,{}),(0,M.jsx)(a.Suspense,{fallback:(0,M.jsx)("p",{children:"ERROR/LOADING..."}),children:(0,M.jsx)(hf,{})})]})]})})})}),mf=document.getElementById("root");(0,i.createRoot)(mf).render((0,M.jsx)(a.StrictMode,{children:(0,M.jsx)(pf,{})}))},7790(){}},e=>{e.O(0,[96],()=>e(6451));e.O()}]);
//# sourceMappingURL=main.4bf02d21.js.map