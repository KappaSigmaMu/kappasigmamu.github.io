(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))r(h);new MutationObserver(h=>{for(const x of h)if(x.type==="childList")for(const O of x.addedNodes)O.tagName==="LINK"&&O.rel==="modulepreload"&&r(O)}).observe(document,{childList:!0,subtree:!0});function d(h){const x={};return h.integrity&&(x.integrity=h.integrity),h.referrerPolicy&&(x.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?x.credentials="include":h.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function r(h){if(h.ep)return;h.ep=!0;const x=d(h);fetch(h.href,x)}})();function Jy(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Os={exports:{}},Bi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G0;function ky(){if(G0)return Bi;G0=1;var n=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function d(r,h,x){var O=null;if(x!==void 0&&(O=""+x),h.key!==void 0&&(O=""+h.key),"key"in h){x={};for(var _ in h)_!=="key"&&(x[_]=h[_])}else x=h;return h=x.ref,{$$typeof:n,type:r,key:O,ref:h!==void 0?h:null,props:x}}return Bi.Fragment=s,Bi.jsx=d,Bi.jsxs=d,Bi}var q0;function Fy(){return q0||(q0=1,Os.exports=ky()),Os.exports}var o=Fy(),_s={exports:{}},Yi={},Ns={exports:{}},Ms={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L0;function Wy(){return L0||(L0=1,(function(n){function s(D,Y){var K=D.length;D.push(Y);t:for(;0<K;){var gt=K-1>>>1,pt=D[gt];if(0<h(pt,Y))D[gt]=Y,D[K]=pt,K=gt;else break t}}function d(D){return D.length===0?null:D[0]}function r(D){if(D.length===0)return null;var Y=D[0],K=D.pop();if(K!==Y){D[0]=K;t:for(var gt=0,pt=D.length,Gt=pt>>>1;gt<Gt;){var kt=2*(gt+1)-1,at=D[kt],g=kt+1,M=D[g];if(0>h(at,K))g<pt&&0>h(M,at)?(D[gt]=M,D[g]=K,gt=g):(D[gt]=at,D[kt]=K,gt=kt);else if(g<pt&&0>h(M,K))D[gt]=M,D[g]=K,gt=g;else break t}}return Y}function h(D,Y){var K=D.sortIndex-Y.sortIndex;return K!==0?K:D.id-Y.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var x=performance;n.unstable_now=function(){return x.now()}}else{var O=Date,_=O.now();n.unstable_now=function(){return O.now()-_}}var z=[],U=[],N=1,j=null,R=3,I=!1,J=!1,lt=!1,F=!1,ot=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,rt=typeof setImmediate<"u"?setImmediate:null;function ct(D){for(var Y=d(U);Y!==null;){if(Y.callback===null)r(U);else if(Y.startTime<=D)r(U),Y.sortIndex=Y.expirationTime,s(z,Y);else break;Y=d(U)}}function mt(D){if(lt=!1,ct(D),!J)if(d(z)!==null)J=!0,st||(st=!0,wt());else{var Y=d(U);Y!==null&&Nt(mt,Y.startTime-D)}}var st=!1,H=-1,L=5,et=-1;function xt(){return F?!0:!(n.unstable_now()-et<L)}function _t(){if(F=!1,st){var D=n.unstable_now();et=D;var Y=!0;try{t:{J=!1,lt&&(lt=!1,q(H),H=-1),I=!0;var K=R;try{e:{for(ct(D),j=d(z);j!==null&&!(j.expirationTime>D&&xt());){var gt=j.callback;if(typeof gt=="function"){j.callback=null,R=j.priorityLevel;var pt=gt(j.expirationTime<=D);if(D=n.unstable_now(),typeof pt=="function"){j.callback=pt,ct(D),Y=!0;break e}j===d(z)&&r(z),ct(D)}else r(z);j=d(z)}if(j!==null)Y=!0;else{var Gt=d(U);Gt!==null&&Nt(mt,Gt.startTime-D),Y=!1}}break t}finally{j=null,R=K,I=!1}Y=void 0}}finally{Y?wt():st=!1}}}var wt;if(typeof rt=="function")wt=function(){rt(_t)};else if(typeof MessageChannel<"u"){var Tt=new MessageChannel,Vt=Tt.port2;Tt.port1.onmessage=_t,wt=function(){Vt.postMessage(null)}}else wt=function(){ot(_t,0)};function Nt(D,Y){H=ot(function(){D(n.unstable_now())},Y)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(D){D.callback=null},n.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<D?Math.floor(1e3/D):5},n.unstable_getCurrentPriorityLevel=function(){return R},n.unstable_next=function(D){switch(R){case 1:case 2:case 3:var Y=3;break;default:Y=R}var K=R;R=Y;try{return D()}finally{R=K}},n.unstable_requestPaint=function(){F=!0},n.unstable_runWithPriority=function(D,Y){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var K=R;R=D;try{return Y()}finally{R=K}},n.unstable_scheduleCallback=function(D,Y,K){var gt=n.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?gt+K:gt):K=gt,D){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=K+pt,D={id:N++,callback:Y,priorityLevel:D,startTime:K,expirationTime:pt,sortIndex:-1},K>gt?(D.sortIndex=K,s(U,D),d(z)===null&&D===d(U)&&(lt?(q(H),H=-1):lt=!0,Nt(mt,K-gt))):(D.sortIndex=pt,s(z,D),J||I||(J=!0,st||(st=!0,wt()))),D},n.unstable_shouldYield=xt,n.unstable_wrapCallback=function(D){var Y=R;return function(){var K=R;R=Y;try{return D.apply(this,arguments)}finally{R=K}}}})(Ms)),Ms}var X0;function Iy(){return X0||(X0=1,Ns.exports=Wy()),Ns.exports}var Cs={exports:{}},tt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V0;function Py(){if(V0)return tt;V0=1;var n=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),x=Symbol.for("react.consumer"),O=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),U=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),R=Symbol.for("react.view_transition"),I=Symbol.iterator;function J(g){return g===null||typeof g!="object"?null:(g=I&&g[I]||g["@@iterator"],typeof g=="function"?g:null)}var lt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},F=Object.assign,ot={};function q(g,M,V){this.props=g,this.context=M,this.refs=ot,this.updater=V||lt}q.prototype.isReactComponent={},q.prototype.setState=function(g,M){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,M,"setState")},q.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function rt(){}rt.prototype=q.prototype;function ct(g,M,V){this.props=g,this.context=M,this.refs=ot,this.updater=V||lt}var mt=ct.prototype=new rt;mt.constructor=ct,F(mt,q.prototype),mt.isPureReactComponent=!0;var st=Array.isArray;function H(){}var L={H:null,A:null,T:null,S:null},et=Object.prototype.hasOwnProperty;function xt(g,M,V){var B=V.ref;return{$$typeof:n,type:g,key:M,ref:B!==void 0?B:null,props:V}}function _t(g,M){return xt(g.type,M,g.props)}function wt(g){return typeof g=="object"&&g!==null&&g.$$typeof===n}function Tt(g){var M={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(V){return M[V]})}var Vt=/\/+/g;function Nt(g,M){return typeof g=="object"&&g!==null&&g.key!=null?Tt(""+g.key):M.toString(36)}function D(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(H,H):(g.status="pending",g.then(function(M){g.status==="pending"&&(g.status="fulfilled",g.value=M)},function(M){g.status==="pending"&&(g.status="rejected",g.reason=M)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function Y(g,M,V,B,k){var ht=typeof g;(ht==="undefined"||ht==="boolean")&&(g=null);var nt=!1;if(g===null)nt=!0;else switch(ht){case"bigint":case"string":case"number":nt=!0;break;case"object":switch(g.$$typeof){case n:case s:nt=!0;break;case N:return nt=g._init,Y(nt(g._payload),M,V,B,k)}}if(nt)return k=k(g),nt=B===""?"."+Nt(g,0):B,st(k)?(V="",nt!=null&&(V=nt.replace(Vt,"$&/")+"/"),Y(k,M,V,"",function(ya){return ya})):k!=null&&(wt(k)&&(k=_t(k,V+(k.key==null||g&&g.key===k.key?"":(""+k.key).replace(Vt,"$&/")+"/")+nt)),M.push(k)),1;nt=0;var Q=B===""?".":B+":";if(st(g))for(var P=0;P<g.length;P++)B=g[P],ht=Q+Nt(B,P),nt+=Y(B,M,V,ht,k);else if(P=J(g),typeof P=="function")for(g=P.call(g),P=0;!(B=g.next()).done;)B=B.value,ht=Q+Nt(B,P++),nt+=Y(B,M,V,ht,k);else if(ht==="object"){if(typeof g.then=="function")return Y(D(g),M,V,B,k);throw M=String(g),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.")}return nt}function K(g,M,V){if(g==null)return g;var B=[],k=0;return Y(g,B,"","",function(ht){return M.call(V,ht,k++)}),B}function gt(g){if(g._status===-1){var M=g._result,V=M();V.then(function(B){(g._status===0||g._status===-1)&&(g._status=1,g._result=B,V.status===void 0&&(V.status="fulfilled",V.value=B))},function(B){(g._status===0||g._status===-1)&&(g._status=2,g._result=B,V.status===void 0&&(V.status="rejected",V.reason=B))}),g._status===-1&&(g._status=0,g._result=V)}if(g._status===1)return g._result.default;throw g._result}var pt=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var M=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(M))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function Gt(g){var M=L.T,V={};V.types=M!==null?M.types:null,L.T=V;try{var B=g(),k=L.S;k!==null&&k(V,B),typeof B=="object"&&B!==null&&typeof B.then=="function"&&B.then(H,pt)}catch(ht){pt(ht)}finally{M!==null&&V.types!==null&&(M.types=V.types),L.T=M}}function kt(g){var M=L.T;if(M!==null){var V=M.types;V===null?M.types=[g]:V.indexOf(g)===-1&&V.push(g)}else Gt(kt.bind(null,g))}var at={map:K,forEach:function(g,M,V){K(g,function(){M.apply(this,arguments)},V)},count:function(g){var M=0;return K(g,function(){M++}),M},toArray:function(g){return K(g,function(M){return M})||[]},only:function(g){if(!wt(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return tt.Activity=j,tt.Children=at,tt.Component=q,tt.Fragment=d,tt.Profiler=h,tt.PureComponent=ct,tt.StrictMode=r,tt.Suspense=z,tt.ViewTransition=R,tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,tt.__COMPILER_RUNTIME={__proto__:null,c:function(g){return L.H.useMemoCache(g)}},tt.addTransitionType=kt,tt.cache=function(g){return function(){return g.apply(null,arguments)}},tt.cacheSignal=function(){return null},tt.cloneElement=function(g,M,V){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var B=F({},g.props),k=g.key;if(M!=null)for(ht in M.key!==void 0&&(k=""+M.key),M)!et.call(M,ht)||ht==="key"||ht==="__self"||ht==="__source"||ht==="ref"&&M.ref===void 0||(B[ht]=M[ht]);var ht=arguments.length-2;if(ht===1)B.children=V;else if(1<ht){for(var nt=Array(ht),Q=0;Q<ht;Q++)nt[Q]=arguments[Q+2];B.children=nt}return xt(g.type,k,B)},tt.createContext=function(g){return g={$$typeof:O,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:x,_context:g},g},tt.createElement=function(g,M,V){var B,k={},ht=null;if(M!=null)for(B in M.key!==void 0&&(ht=""+M.key),M)et.call(M,B)&&B!=="key"&&B!=="__self"&&B!=="__source"&&(k[B]=M[B]);var nt=arguments.length-2;if(nt===1)k.children=V;else if(1<nt){for(var Q=Array(nt),P=0;P<nt;P++)Q[P]=arguments[P+2];k.children=Q}if(g&&g.defaultProps)for(B in nt=g.defaultProps,nt)k[B]===void 0&&(k[B]=nt[B]);return xt(g,ht,k)},tt.createRef=function(){return{current:null}},tt.forwardRef=function(g){return{$$typeof:_,render:g}},tt.isValidElement=wt,tt.lazy=function(g){return{$$typeof:N,_payload:{_status:-1,_result:g},_init:gt}},tt.memo=function(g,M){return{$$typeof:U,type:g,compare:M===void 0?null:M}},tt.startTransition=Gt,tt.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},tt.use=function(g){return L.H.use(g)},tt.useActionState=function(g,M,V){return L.H.useActionState(g,M,V)},tt.useCallback=function(g,M){return L.H.useCallback(g,M)},tt.useContext=function(g){return L.H.useContext(g)},tt.useDebugValue=function(){},tt.useDeferredValue=function(g,M){return L.H.useDeferredValue(g,M)},tt.useEffect=function(g,M){return L.H.useEffect(g,M)},tt.useEffectEvent=function(g){return L.H.useEffectEvent(g)},tt.useId=function(){return L.H.useId()},tt.useImperativeHandle=function(g,M,V){return L.H.useImperativeHandle(g,M,V)},tt.useInsertionEffect=function(g,M){return L.H.useInsertionEffect(g,M)},tt.useLayoutEffect=function(g,M){return L.H.useLayoutEffect(g,M)},tt.useMemo=function(g,M){return L.H.useMemo(g,M)},tt.useOptimistic=function(g,M){return L.H.useOptimistic(g,M)},tt.useReducer=function(g,M,V){return L.H.useReducer(g,M,V)},tt.useRef=function(g){return L.H.useRef(g)},tt.useState=function(g){return L.H.useState(g)},tt.useSyncExternalStore=function(g,M,V){return L.H.useSyncExternalStore(g,M,V)},tt.useTransition=function(){return L.H.useTransition()},tt.version="19.3.1",tt}var Q0;function ef(){return Q0||(Q0=1,Cs.exports=Py()),Cs.exports}var Ds={exports:{}},he={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z0;function tv(){if(Z0)return he;Z0=1;var n=ef();function s(N){var j="https://react.dev/errors/"+N;if(1<arguments.length){j+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)j+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+N+"; visit "+j+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var r={d:{f:d,r:function(){throw Error(s(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},h=Symbol.for("react.portal"),x=Symbol.for("react.recoverable"),O=Symbol.for("react.optimistic_key");function _(N,j,R){var I=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:I==null?null:I===O?O:""+I,children:N,containerInfo:j,implementation:R}}var z=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function U(N,j){if(N==="font")return"";if(typeof j=="string")return j==="use-credentials"?j:""}return he.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,he.browser=function(N){return{$$typeof:x,_reason:N}},he.createPortal=function(N,j){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!j||j.nodeType!==1&&j.nodeType!==9&&j.nodeType!==11)throw Error(s(299));return _(N,j,null,R)},he.flushSync=function(N){var j=z.T,R=r.p;try{if(z.T=null,r.p=2,N)return N()}finally{z.T=j,r.p=R,r.d.f()}},he.preconnect=function(N,j){typeof N=="string"&&(j?(j=j.crossOrigin,j=typeof j=="string"?j==="use-credentials"?j:"":void 0):j=null,r.d.C(N,j))},he.prefetchDNS=function(N){typeof N=="string"&&r.d.D(N)},he.preinit=function(N,j){if(typeof N=="string"&&j&&typeof j.as=="string"){var R=j.as,I=U(R,j.crossOrigin),J=typeof j.integrity=="string"?j.integrity:void 0,lt=typeof j.fetchPriority=="string"?j.fetchPriority:void 0;R==="style"?r.d.S(N,typeof j.precedence=="string"?j.precedence:void 0,{crossOrigin:I,integrity:J,fetchPriority:lt}):R==="script"&&r.d.X(N,{crossOrigin:I,integrity:J,fetchPriority:lt,nonce:typeof j.nonce=="string"?j.nonce:void 0})}},he.preinitModule=function(N,j){if(typeof N=="string")if(typeof j=="object"&&j!==null){if(j.as==null||j.as==="script"){var R=U(j.as,j.crossOrigin);r.d.M(N,{crossOrigin:R,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0})}}else j==null&&r.d.M(N)},he.preload=function(N,j){if(typeof N=="string"&&typeof j=="object"&&j!==null&&typeof j.as=="string"){var R=j.as,I=U(R,j.crossOrigin);r.d.L(N,R,{crossOrigin:I,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,type:typeof j.type=="string"?j.type:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0,referrerPolicy:typeof j.referrerPolicy=="string"?j.referrerPolicy:void 0,imageSrcSet:typeof j.imageSrcSet=="string"?j.imageSrcSet:void 0,imageSizes:typeof j.imageSizes=="string"?j.imageSizes:void 0,media:typeof j.media=="string"?j.media:void 0})}},he.preloadModule=function(N,j){if(typeof N=="string")if(j){var R=U(j.as,j.crossOrigin);r.d.m(N,{as:typeof j.as=="string"&&j.as!=="script"?j.as:void 0,crossOrigin:R,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0})}else r.d.m(N)},he.requestFormReset=function(N){r.d.r(N)},he.unstable_batchedUpdates=function(N,j){return N(j)},he.useFormState=function(N,j,R){return z.H.useFormState(N,j,R)},he.useFormStatus=function(){return z.H.useHostTransitionStatus()},he.version="19.3.1",he}var K0;function ev(){if(K0)return Ds.exports;K0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(s){console.error(s)}}return n(),Ds.exports=tv(),Ds.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J0;function av(){if(J0)return Yi;J0=1;var n=Iy(),s=ef(),d=ev();function r(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function x(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function O(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function z(t){if(x(t)!==t)throw Error(r(188))}function U(t){var e=t.alternate;if(!e){if(e=x(t),e===null)throw Error(r(188));return e!==t?null:t}for(var a=t,l=e;;){var i=a.return;if(i===null)break;var u=i.alternate;if(u===null){if(l=i.return,l!==null){a=l;continue}break}if(i.child===u.child){for(u=i.child;u;){if(u===a)return z(i),t;if(u===l)return z(i),e;u=u.sibling}throw Error(r(188))}if(a.return!==l.return)a=i,l=u;else{for(var c=!1,f=i.child;f;){if(f===a){c=!0,a=i,l=u;break}if(f===l){c=!0,l=i,a=u;break}f=f.sibling}if(!c){for(f=u.child;f;){if(f===a){c=!0,a=u,l=i;break}if(f===l){c=!0,l=u,a=i;break}f=f.sibling}if(!c)throw Error(r(189))}}if(a.alternate!==l)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:e}function N(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=N(t),e!==null)return e;t=t.sibling}return null}function j(t,e,a,l,i,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,l,i,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&j(t.child,e,a,l,i,u))return!0;t=t.sibling}return!1}function R(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function I(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function J(t){var e=[null,null],a=R(t);return a===null||lt(e,t,a.child,{foundSelf:!1}),e}function lt(t,e,a,l){for(;a!==null;){if(a===e)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&lt(t,e,a.child,l))return!0;a=a.sibling}return!1}function F(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var ot=null,q=null;function rt(t,e,a){return t===a?!0:t===e?(ot=t,!0):!1}function ct(t,e,a){return t===a?(q=t,!1):t===e?(q!==null&&(ot=t),!0):!1}function mt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function st(t,e,a){for(var l=0,i=t;i;i=a(i))l++;i=0;for(var u=e;u;u=a(u))i++;for(;0<l-i;)t=a(t),l--;for(;0<i-l;)e=a(e),i--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var H=Object.assign,L=Symbol.for("react.element"),et=Symbol.for("react.transitional.element"),xt=Symbol.for("react.portal"),_t=Symbol.for("react.fragment"),wt=Symbol.for("react.strict_mode"),Tt=Symbol.for("react.profiler"),Vt=Symbol.for("react.consumer"),Nt=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),at=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),M=Symbol.for("react.recoverable"),V=Symbol.iterator;function B(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var k=Symbol.for("react.client.reference");function ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===k?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case _t:return"Fragment";case Tt:return"Profiler";case wt:return"StrictMode";case Y:return"Suspense";case K:return"SuspenseList";case Gt:return"Activity";case g:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case xt:return"Portal";case Nt:return t.displayName||"Context";case Vt:return(t._context.displayName||"Context")+".Consumer";case D:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return e=t.displayName||null,e!==null?e:ht(t.type)||"Memo";case pt:e=t._payload,t=t._init;try{return ht(t(e))}catch{}}return null}var nt=Array.isArray,Q=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ya={pending:!1,data:null,method:null,action:null},Zc=[],Xl=-1;function aa(t){return{current:t}}function ce(t){0>Xl||(t.current=Zc[Xl],Zc[Xl]=null,Xl--)}function Ht(t,e){Xl++,Zc[Xl]=t.current,t.current=e}var la=aa(null),Vn=aa(null),Ua=aa(null),Pi=aa(null);function tu(t,e){switch(Ht(Ua,e),Ht(Vn,t),Ht(la,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?kh(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=kh(e),t=Fh(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ce(la),Ht(la,t)}function Vl(){ce(la),ce(Vn),ce(Ua)}function Kc(t){var e=t.memoizedState;e!==null&&(Cn._currentValue=e.memoizedState,Ht(Pi,t)),e=la.current;var a=Fh(e,t.type);e!==a&&(Ht(Vn,t),Ht(la,a))}function eu(t){Vn.current===t&&(ce(la),ce(Vn)),Pi.current===t&&(ce(Pi),Cn._currentValue=ya)}var Jc,pf;function $a(t){if(Jc===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Jc=e&&e[1]||"",pf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jc+t+pf}var kc=!1;function Fc(t,e){if(!t||kc)return"";kc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch($){var y=$}Reflect.construct(t,[],A)}else{try{A.call()}catch($){y=$}A=!1;try{var T=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),A=!0,new t}finally{A&&(T!==void 0?Object.defineProperty(t.prototype,"props",T):delete t.prototype.props)}}}else{try{throw Error()}catch($){y=$}(A=t())&&typeof A.catch=="function"&&A.catch(function(){})}}catch($){if($&&y&&typeof $.stack=="string")return[$.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),c=u[0],f=u[1];if(c&&f){var m=c.split(`
`),b=f.split(`
`);for(i=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;i<b.length&&!b[i].includes("DetermineComponentFrameRoot");)i++;if(l===m.length||i===b.length)for(l=m.length-1,i=b.length-1;1<=l&&0<=i&&m[l]!==b[i];)i--;for(;1<=l&&0<=i;l--,i--)if(m[l]!==b[i]){if(l!==1||i!==1)do if(l--,i--,0>i||m[l]!==b[i]){var E=`
`+m[l].replace(" at new "," at ");return t.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",t.displayName)),E}while(1<=l&&0<=i);break}}}finally{kc=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?$a(a):""}function Ig(t,e){switch(t.tag){case 26:case 27:case 5:return $a(t.type);case 16:return $a("Lazy");case 13:return t.child!==e&&e!==null?$a("Suspense Fallback"):$a("Suspense");case 19:return $a("SuspenseList");case 0:case 15:return Fc(t.type,!1);case 11:return Fc(t.type.render,!1);case 1:return Fc(t.type,!0);case 31:return $a("Activity");case 30:return $a("ViewTransition");default:return""}}function yf(t){try{var e="",a=null;do e+=Ig(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Wc=Object.prototype.hasOwnProperty,Ic=n.unstable_scheduleCallback,Pc=n.unstable_cancelCallback,Pg=n.unstable_shouldYield,t1=n.unstable_requestPaint,Ae=n.unstable_now,e1=n.unstable_getCurrentPriorityLevel,vf=n.unstable_ImmediatePriority,bf=n.unstable_UserBlockingPriority,au=n.unstable_NormalPriority,a1=n.unstable_LowPriority,jf=n.unstable_IdlePriority,l1=n.log,n1=n.unstable_setDisableYieldValue,Qn=null,Oe=null;function Ha(t){if(typeof l1=="function"&&n1(t),Oe&&typeof Oe.setStrictMode=="function")try{Oe.setStrictMode(Qn,t)}catch{}}var _e=Math.clz32?Math.clz32:c1,i1=Math.log,u1=Math.LN2;function c1(t){return t>>>=0,t===0?32:31-(i1(t)/u1|0)|0}var lu=256,nu=262144,iu=4194304;function pl(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function uu(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var i=0,u=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var f=l&134217727;return f!==0?(l=f&~u,l!==0?i=pl(l):(c&=f,c!==0?i=pl(c):a||(a=f&~t,a!==0&&(i=pl(a))))):(f=l&~u,f!==0?i=pl(f):c!==0?i=pl(c):a||(a=l&~t,a!==0&&(i=pl(a)))),i===0?0:e!==0&&e!==i&&(e&u)===0&&(u=i&-i,a=e&-e,u>=a||u===32&&(a&4194048)!==0)?e:i}function Zn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function xf(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-_e(a),i=1<<l;e|=t[l],a&=~i}return e}function o1(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sf(){var t=iu;return iu<<=1,(iu&62914560)===0&&(iu=4194304),t}function to(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Kn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function r1(t,e,a,l,i,u){var c=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var f=t.entanglements,m=t.expirationTimes,b=t.hiddenUpdates;for(a=c&~a;0<a;){var E=31-_e(a),A=1<<E;f[E]=0,m[E]=-1;var y=b[E];if(y!==null)for(b[E]=null,E=0;E<y.length;E++){var T=y[E];T!==null&&(T.lane&=-536870913)}a&=~A}l!==0&&Tf(t,l,0),u!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=u&~(c&~e))}function Tf(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-_e(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function Ef(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-_e(a),i=1<<l;i&e|t[l]&e&&(t[l]|=e),a&=~i}}function zf(t,e){var a=e&-e;return a=(a&42)!==0?1:eo(a),(a&(t.suspendedLanes|e))!==0?0:a}function eo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ao(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function wf(){var t=P.p;return t!==0?t:(t=window.event,t===void 0?32:D0(t.type))}function Af(t,e){var a=P.p;try{return P.p=t,e()}finally{P.p=a}}var va=Math.random().toString(36).slice(2),oe="__reactFiber$"+va,je="__reactProps$"+va,Ql="__reactContainer$"+va,Of="__reactEvents$"+va,s1="__reactListeners$"+va,f1="__reactHandles$"+va,_f="__reactResources$"+va,Jn="__reactMarker$"+va,cu="__reactLoad$"+va;function ou(t){delete t[oe],delete t[je],delete t[s1],delete t[f1]}function yl(t){var e;if(e=t[oe])return e;for(var a=t.parentNode;a;){if(e=a[Ql]||a[oe]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=m0(t);t!==null;){if(a=t[oe])return a;t=m0(t)}return e}t=a,a=t.parentNode}return null}function Zl(t){if(t=t[oe]||t[Ql]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function kn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(r(33))}function Kl(t){var e=t[_f];return e||(e=t[_f]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(t){t[Jn]=!0}function Nf(t){t[cu]=void 0}var Mf=new Set,Cf={};function vl(t,e){Jl(t,e),Jl(t+"Capture",e)}function Jl(t,e){for(Cf[t]=e,t=0;t<e.length;t++)Mf.add(e[t])}var d1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Df={},Rf={};function m1(t){return Wc.call(Rf,t)?!0:Wc.call(Df,t)?!1:d1.test(t)?Rf[t]=!0:(Df[t]=!0,!1)}var zt=!1;function Uf(){var t=zt;return zt=!1,t}function ru(t,e,a){if(m1(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function su(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ba(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,l)}}function Ne(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $f(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function h1(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var i=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(c){a=""+c,u.call(this,c)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(c){a=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function lo(t){if(!t._valueTracker){var e=$f(t)?"checked":"value";t._valueTracker=h1(t,e,""+t[e])}}function Hf(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=$f(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}var g1=/[\n"\\]/g;function Be(t){return t.replace(g1,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function no(t,e,a,l,i,u,c,f){t.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.type=c:t.removeAttribute("type"),e!=null?c==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ne(e)):t.value!==""+Ne(e)&&(t.value=""+Ne(e)):c!=="submit"&&c!=="reset"||t.removeAttribute("value"),e!=null?c==="number"&&t.value==e?io(t,Ne(t.value)):io(t,Ne(e)):a!=null?io(t,Ne(a)):l!=null&&t.removeAttribute("value"),i==null&&u!=null&&(t.defaultChecked=!!u),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?t.name=""+Ne(f):t.removeAttribute("name")}function Bf(t,e,a,l,i,u,c,f){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){lo(t);return}a=a!=null?""+Ne(a):"",e=e!=null?""+Ne(e):a,f||e===t.value||(t.value=e),t.defaultValue=e}l=l??i,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=f?t.checked:!!l,t.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.name=c),lo(t)}function io(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function kl(t,e,a,l){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Ne(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,l&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Yf(t,e,a){if(e!=null&&(e=""+Ne(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ne(a):""}function Gf(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(r(92));if(nt(l)){if(1<l.length)throw Error(r(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=Ne(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),lo(t)}function Fl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var p1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qf(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||p1.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Lf(t,e,a){if(e!=null&&typeof e!="object")throw Error(r(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",zt=!0);for(var i in e)l=e[i],e.hasOwnProperty(i)&&a[i]!==l&&(qf(t,i,l),zt=!0)}else for(var u in e)e.hasOwnProperty(u)&&qf(t,u,e[u])}function uo(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var y1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),v1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fu(t){return v1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function na(){}var co=null;function oo(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Wl=null,Il=null;function Xf(t){var e=Zl(t);if(e&&(t=e.stateNode)){var a=t[je]||null;t:switch(t=e.stateNode,e.type){case"input":if(no(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Be(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var i=l[je]||null;if(!i)throw Error(r(90));no(l,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&Hf(l)}break t;case"textarea":Yf(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&kl(t,!!a.multiple,e,!1)}}}var ro=!1;function Vf(t,e,a){if(ro)return t(e,a);ro=!0;try{var l=t(e);return l}finally{if(ro=!1,(Wl!==null||Il!==null)&&(fc(),Wl&&(e=Wl,t=Il,Il=Wl=null,Xf(e),t)))for(e=0;e<t.length;e++)Xf(t[e])}}function Fn(t,e){var a=t.stateNode;if(a===null)return null;var l=a[je]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,e,typeof a));return a}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),so=!1;if(ja)try{var Wn={};Object.defineProperty(Wn,"passive",{get:function(){so=!0}}),window.addEventListener("test",Wn,Wn),window.removeEventListener("test",Wn,Wn)}catch{so=!1}var Ba=null,fo=null,du=null;function Qf(){if(du)return du;var t,e=fo,a=e.length,l,i="value"in Ba?Ba.value:Ba.textContent,u=i.length;for(t=0;t<a&&e[t]===i[t];t++);var c=a-t;for(l=1;l<=c&&e[a-l]===i[u-l];l++);return du=i.slice(t,1<l?1-l:void 0)}function mu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function hu(){return!0}function Zf(){return!1}function pe(t){function e(a,l,i,u,c){this._reactName=a,this._targetInst=i,this.type=l,this.nativeEvent=u,this.target=c,this.currentTarget=null;for(var f in t)t.hasOwnProperty(f)&&(a=t[f],this[f]=a?a(u):u[f]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?hu:Zf,this.isPropagationStopped=Zf,this}return H(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=hu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=hu)},persist:function(){},isPersistent:hu}),e}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gu=pe(Ya),In=H({},Ya,{view:0,detail:0}),b1=pe(In),mo,ho,Pn,pu=H({},In,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:po,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pn&&(Pn&&t.type==="mousemove"?(mo=t.screenX-Pn.screenX,ho=t.screenY-Pn.screenY):ho=mo=0,Pn=t),mo)},movementY:function(t){return"movementY"in t?t.movementY:ho}}),Kf=pe(pu),j1=H({},pu,{dataTransfer:0}),x1=pe(j1),S1=H({},In,{relatedTarget:0}),go=pe(S1),T1=H({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),E1=pe(T1),z1=H({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),w1=pe(z1),A1=H({},Ya,{data:0}),Jf=pe(A1),O1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},N1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function M1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=N1[t])?!!e[t]:!1}function po(){return M1}var C1=H({},In,{key:function(t){if(t.key){var e=O1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=mu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:po,charCode:function(t){return t.type==="keypress"?mu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?mu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),D1=pe(C1),R1=H({},pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kf=pe(R1),U1=H({},Ya,{submitter:0}),$1=pe(U1),H1=H({},In,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:po}),B1=pe(H1),Y1=H({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),G1=pe(Y1),q1=H({},pu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),L1=pe(q1),X1=H({},Ya,{newState:0,oldState:0,source:0}),V1=pe(X1),Q1=[9,13,27,32],yo=ja&&"CompositionEvent"in window,ti=null;ja&&"documentMode"in document&&(ti=document.documentMode);var Z1=ja&&"TextEvent"in window&&!ti,Ff=ja&&(!yo||ti&&8<ti&&11>=ti),Wf=" ",If=!1;function Pf(t,e){switch(t){case"keyup":return Q1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function td(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Pl=!1;function K1(t,e){switch(t){case"compositionend":return td(e);case"keypress":return e.which!==32?null:(If=!0,Wf);case"textInput":return t=e.data,t===Wf&&If?null:t;default:return null}}function J1(t,e){if(Pl)return t==="compositionend"||!yo&&Pf(t,e)?(t=Qf(),du=fo=Ba=null,Pl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ff&&e.locale!=="ko"?null:e.data;default:return null}}var k1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ed(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!k1[t.type]:e==="textarea"}function ad(t,e,a,l){Wl?Il?Il.push(l):Il=[l]:Wl=l,e=yc(e,"onChange"),0<e.length&&(a=new gu("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var ei=null,ai=null;function F1(t){Xh(t,0)}function yu(t){var e=kn(t);if(Hf(e))return t}function ld(t,e){if(t==="change")return e}var nd=!1;if(ja){var vo;if(ja){var bo="oninput"in document;if(!bo){var id=document.createElement("div");id.setAttribute("oninput","return;"),bo=typeof id.oninput=="function"}vo=bo}else vo=!1;nd=vo&&(!document.documentMode||9<document.documentMode)}function ud(){ei&&(ei.detachEvent("onpropertychange",cd),ai=ei=null)}function cd(t){if(t.propertyName==="value"&&yu(ai)){var e=[];ad(e,ai,t,oo(t)),Vf(F1,e)}}function W1(t,e,a){t==="focusin"?(ud(),ei=e,ai=a,ei.attachEvent("onpropertychange",cd)):t==="focusout"&&ud()}function I1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return yu(ai)}function P1(t,e){if(t==="click")return yu(e)}function tp(t,e){if(t==="input"||t==="change")return yu(e)}function ep(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Me=typeof Object.is=="function"?Object.is:ep;function li(t,e){if(Me(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var i=a[l];if(!Wc.call(e,i)||!Me(t[i],e[i]))return!1}return!0}function jo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function od(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rd(t,e){var a=od(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=od(a)}}function sd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?sd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function fd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=jo(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=jo(t.document)}return e}function xo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var ap=ja&&"documentMode"in document&&11>=document.documentMode,tn=null,So=null,ni=null,To=!1;function dd(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;To||tn==null||tn!==jo(l)||(l=tn,"selectionStart"in l&&xo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ni&&li(ni,l)||(ni=l,l=yc(So,"onSelect"),0<l.length&&(e=new gu("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=tn)))}function bl(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var en={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionrun:bl("Transition","TransitionRun"),transitionstart:bl("Transition","TransitionStart"),transitioncancel:bl("Transition","TransitionCancel"),transitionend:bl("Transition","TransitionEnd")},Eo={},md={};ja&&(md=document.createElement("div").style,"AnimationEvent"in window||(delete en.animationend.animation,delete en.animationiteration.animation,delete en.animationstart.animation),"TransitionEvent"in window||delete en.transitionend.transition);function jl(t){if(Eo[t])return Eo[t];if(!en[t])return t;var e=en[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in md)return Eo[t]=e[a];return t}var hd=jl("animationend"),gd=jl("animationiteration"),pd=jl("animationstart"),lp=jl("transitionrun"),np=jl("transitionstart"),ip=jl("transitioncancel"),yd=jl("transitionend"),vd=new Map,zo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zo.push("scrollEnd");function Je(t,e){vd.set(t,e),vl(e,[t])}var up=0;function xa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ie.identifierPrefix;var a=up++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function bd(t){if(t==null||typeof t=="string")return t;var e=null,a=Sn;if(a!==null)for(var l=0;l<a.length;l++){var i=t[a[l]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Sa(t,e){return t=bd(t),e=bd(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var vu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ye=[],an=0,wo=0;function bu(){for(var t=an,e=wo=an=0;e<t;){var a=Ye[e];Ye[e++]=null;var l=Ye[e];Ye[e++]=null;var i=Ye[e];Ye[e++]=null;var u=Ye[e];if(Ye[e++]=null,l!==null&&i!==null){var c=l.pending;c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i}u!==0&&jd(a,i,u)}}function ju(t,e,a,l){Ye[an++]=t,Ye[an++]=e,Ye[an++]=a,Ye[an++]=l,wo|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Ao(t,e,a,l){return ju(t,e,a,l),xu(t)}function xl(t,e){return ju(t,null,null,e),xu(t)}function jd(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var i=!1,u=t.return;u!==null;)u.childLanes|=a,l=u.alternate,l!==null&&(l.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(i=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,i&&e!==null&&(i=31-_e(a),t=u.hiddenUpdates,l=t[i],l===null?t[i]=[e]:l.push(e),e.lane=a|536870912),u):null}function xu(t){if(50<wi)throw wi=0,sc=null,Error(r(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ln={};function cp(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(t,e,a,l){return new cp(t,e,a,l)}function Oo(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ta(t,e){var a=t.alternate;return a===null?(a=xe(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function xd(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Su(t,e,a,l,i,u){var c=0;if(l=t,typeof l=="function")Oo(l)&&(c=1);else if(typeof l=="string")c=Uy(t,a,la.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Gt:return t=xe(31,a,e,i),t.elementType=Gt,t.lanes=u,t;case _t:return Sl(a.children,i,u,e);case wt:c=8,i|=24;break;case Tt:return t=xe(12,a,e,i|2),t.elementType=Tt,t.lanes=u,t;case Y:return t=xe(13,a,e,i),t.elementType=Y,t.lanes=u,t;case K:return t=xe(19,a,e,i),t.elementType=K,t.lanes=u,t;case kt:case g:return t=i|32,t=xe(30,a,e,t),t.elementType=g,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Nt:c=10;break t;case Vt:c=9;break t;case D:c=11;break t;case gt:c=14;break t;case pt:c=16,l=null;break t}c=29,a=Error(r(130,t===null?"null":typeof t,"")),l=null}return e=xe(c,a,e,i),e.elementType=t,e.type=l,e.lanes=u,e}function Sl(t,e,a,l){return t=xe(7,t,l,e),t.lanes=a,t}function _o(t,e,a){return t=xe(6,t,null,e),t.lanes=a,t}function Sd(t){var e=xe(18,null,null,0);return e.stateNode=t,e}function No(t,e,a){return e=xe(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Td=new WeakMap;function Ge(t,e){if(typeof t=="object"&&t!==null){var a=Td.get(t);return a!==void 0?a:(e={value:t,source:e,stack:yf(e)},Td.set(t,e),e)}return{value:t,source:e,stack:yf(e)}}var nn=[],un=0,Tu=null,ii=0,qe=[],Le=0,Ga=null,ia=1,ua="";function Ea(t,e){nn[un++]=ii,nn[un++]=Tu,Tu=t,ii=e}function Ed(t,e,a){qe[Le++]=ia,qe[Le++]=ua,qe[Le++]=Ga,Ga=t;var l=ia;t=ua;var i=32-_e(l)-1;l&=~(1<<i),a+=1;var u=32-_e(e)+i;if(30<u){var c=i-i%5;u=(l&(1<<c)-1).toString(32),l>>=c,i-=c,ia=1<<32-_e(e)+i|a<<i|l,ua=u+t}else ia=1<<u|a<<i|l,ua=t}function Eu(t){t.return!==null&&(Ea(t,1),Ed(t,1,0))}function Mo(t){for(;t===Tu;)Tu=nn[--un],nn[un]=null,ii=nn[--un],nn[un]=null;for(;t===Ga;)Ga=qe[--Le],qe[Le]=null,ua=qe[--Le],qe[Le]=null,ia=qe[--Le],qe[Le]=null}function zd(t,e){qe[Le++]=ia,qe[Le++]=ua,qe[Le++]=Ga,ia=e.id,ua=e.overflow,Ga=t}var ne=null,Bt=null,dt=!1,qa=null,Xe=!1,Co=Error(r(519));function La(t){var e=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ui(Ge(e,t)),Co}function wd(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[oe]=t,e[je]=l,a){case"dialog":vt("cancel",e),vt("close",e);break;case"iframe":case"object":case"embed":vt("load",e);break;case"video":case"audio":for(a=0;a<Oi.length;a++)vt(Oi[a],e);break;case"source":vt("error",e);break;case"img":case"image":case"link":vt("error",e),vt("load",e);break;case"details":vt("toggle",e);break;case"input":vt("invalid",e),Bf(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":vt("invalid",e);break;case"textarea":vt("invalid",e),Gf(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||Kh(e.textContent,a)?(l.popover!=null&&(vt("beforetoggle",e),vt("toggle",e)),l.onScroll!=null&&vt("scroll",e),l.onScrollEnd!=null&&vt("scrollend",e),l.onClick!=null&&(e.onclick=na),e=!0):e=!1,e||La(t,!0)}function zu(t){for(ne=t.return;ne;)switch(ne.tag){case 5:case 31:case 13:Xe=!1;return;case 27:case 3:Xe=!0;return;default:ne=ne.return}}function cn(t){if(t!==ne)return!1;if(!dt)return zu(t),dt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||os(t.type,t.memoizedProps)),a=!a),a&&Bt&&La(t),zu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Bt=d0(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Bt=d0(t)}else e===27?(e=Bt,nl(t.type)?(t=ys,ys=null,Bt=t):Bt=e):Bt=ne?Qe(t.stateNode.nextSibling):null;return!0}function Tl(){Bt=ne=null,dt=!1}function Do(){var t=qa;return t!==null&&(Ee===null?Ee=t:Ee.push.apply(Ee,t),qa=null),t}function ui(t){qa===null?qa=[t]:qa.push(t)}var Ro=aa(null),El=null,za=null;function Xa(t,e,a){Ht(Ro,e._currentValue),e._currentValue=a}function wa(t){t._currentValue=Ro.current,ce(Ro)}function wu(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Uo(t,e,a,l){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var u=i.dependencies;if(u!==null){var c=i.child;u=u.firstContext;t:for(;u!==null;){var f=u;u=i;for(var m=0;m<e.length;m++)if(f.context===e[m]){u.lanes|=a,f=u.alternate,f!==null&&(f.lanes|=a),wu(u.return,a,t),l||(c=null);break t}u=f.next}}else if(i.tag===18){if(c=i.return,c===null)throw Error(r(341));c.lanes|=a,u=c.alternate,u!==null&&(u.lanes|=a),wu(c,a,t),c=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),wu(i.return,a,t),c=i.child,c=c!==null?c.sibling:null):c=i.child;if(c!==null)c.return=i;else for(c=i;c!==null;){if(c===t){c=null;break}if(i=c.sibling,i!==null){i.return=c.return,c=i;break}c=c.return}i=c}}function zl(t,e,a,l){t=null;for(var i=e,u=!1;i!==null;){if(!u){if((i.flags&524288)!==0)u=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var c=i.alternate;if(c===null)throw Error(r(387));if(c=c.memoizedProps,c!==null){var f=i.type;Me(i.pendingProps.value,c.value)||(t!==null?t.push(f):t=[f])}}else if(i===Pi.current){if(c=i.alternate,c===null)throw Error(r(387));c.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Cn):t=[Cn])}i=i.return}return t!==null&&Uo(e,t,a,l),e.flags|=262144,t!==null}function Au(t){for(t=t.firstContext;t!==null;){if(!Me(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function wl(t){El=t,za=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function re(t){return Ad(El,t)}function Ou(t,e){return El===null&&wl(t),Ad(t,e)}function Ad(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},za===null){if(t===null)throw Error(r(308));za=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else za=za.next=e;return a}var op=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},rp=n.unstable_scheduleCallback,sp=n.unstable_NormalPriority,Ft={$$typeof:Nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $o(){return{controller:new op,data:new Map,refCount:0}}function ci(t){t.refCount--,t.refCount===0&&rp(sp,function(){t.controller.abort()})}function Od(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];a.indexOf(l)===-1&&a.push(l)}}}var oi=null;function fp(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var ri=null,Ho=0,Al=0,on=null;function dp(t,e){if(ri===null){var a=ri=[];Ho=0,Al=Pr(),on={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Ho++,e.then(_d,_d),e}function _d(){if(--Ho===0&&(oi=null,ri!==null)){on!==null&&(on.status="fulfilled");var t=ri;ri=null,Al=0,on=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function mp(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(l.status="rejected",l.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),l}var Nd=Q.S;Q.S=function(t,e){if(Sh=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&dp(t,e),oi!==null)for(var a=wn;a!==null;)Od(a,oi),a=a.next;if(a=t.types,a!==null){for(var l=wn;l!==null;)Od(l,a),l=l.next;if(Al!==0){l=oi,l===null&&(l=oi=[]);for(var i=0;i<a.length;i++){var u=a[i];l.indexOf(u)===-1&&l.push(u)}}}Nd!==null&&Nd(t,e)};var Ol=aa(null);function Bo(){var t=Ol.current;return t!==null?t:$t.pooledCache}function _u(t,e){e===null?Ht(Ol,Ol.current):Ht(Ol,e.pool)}function Md(){var t=Bo();return t===null?null:{parent:Ft._currentValue,pool:t}}var rn=Error(r(460)),Yo=Error(r(474)),Nu=Error(r(542)),Mu={then:function(){}};function Cd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Dd(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(na,na),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ud(t),t===void 0&&!("reason"in e)?Error(r(600)):t;default:if(typeof e.status=="string")e.then(na,na);else{if(t=$t,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=l}},function(l){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ud(t),t}throw Nl=e,rn}}function _l(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Nl=a,rn):a}}var Nl=null;function Rd(){if(Nl===null)throw Error(r(459));var t=Nl;return Nl=null,t}function Ud(t){if(t===rn||t===Nu)throw Error(r(483))}var sn=null,si=0;function Cu(t){var e=si;return si+=1,sn===null&&(sn=[]),Dd(sn,t,e)}function Va(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Du(t,e){throw e.$$typeof===L?Error(r(525)):(t=Object.prototype.toString.call(e),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function $d(t){function e(v,p){if(t){var S=v.deletions;S===null?(v.deletions=[p],v.flags|=16):S.push(p)}}function a(v,p){if(!t)return null;for(;p!==null;)e(v,p),p=p.sibling;return null}function l(v){for(var p=new Map;v!==null;)v.key===null?p.set(v.index,v):p.set(v.key,v),v=v.sibling;return p}function i(v,p){return v=Ta(v,p),v.index=0,v.sibling=null,v}function u(v,p,S){return v.index=S,t?(S=v.alternate,S!==null?(S=S.index,S<p?(v.flags|=2,p):S):(v.flags|=134217730,p)):(v.flags|=1048576,p)}function c(v){return t&&v.alternate===null&&(v.flags|=134217730),v}function f(v,p,S,w){return p===null||p.tag!==6?(p=_o(S,v.mode,w),p.return=v,p):(p=i(p,S),p.return=v,p)}function m(v,p,S,w){var G=S.type;return G===_t?(v=E(v,p,S.props.children,w,S.key),Va(v,S),v):p!==null&&(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===pt&&_l(G)===p.type)?(p=i(p,S.props),Va(p,S),p.return=v,p):(p=Su(S.type,S.key,S.props,null,v.mode,w),Va(p,S),p.return=v,p)}function b(v,p,S,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=No(S,v.mode,w),p.return=v,p):(p=i(p,S.children||[]),p.return=v,p)}function E(v,p,S,w,G){return p===null||p.tag!==7?(p=Sl(S,v.mode,w,G),p.return=v,p):(p=i(p,S),p.return=v,p)}function A(v,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=_o(""+p,v.mode,S),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case et:return S=Su(p.type,p.key,p.props,null,v.mode,S),Va(S,p),S.return=v,S;case xt:return p=No(p,v.mode,S),p.return=v,p;case pt:return p=_l(p),A(v,p,S)}if(nt(p)||B(p))return p=Sl(p,v.mode,S,null),p.return=v,p;if(typeof p.then=="function")return A(v,Cu(p),S);if(p.$$typeof===Nt)return A(v,Ou(v,p),S);Du(v,p)}return null}function y(v,p,S,w){var G=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return G!==null?null:f(v,p,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case et:return S.key===G?m(v,p,S,w):null;case xt:return S.key===G?b(v,p,S,w):null;case pt:return S=_l(S),y(v,p,S,w)}if(nt(S)||B(S))return G!==null?null:E(v,p,S,w,null);if(typeof S.then=="function")return y(v,p,Cu(S),w);if(S.$$typeof===Nt)return y(v,p,Ou(v,S),w);Du(v,S)}return null}function T(v,p,S,w,G){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return v=v.get(S)||null,f(p,v,""+w,G);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case et:return v=v.get(w.key===null?S:w.key)||null,m(p,v,w,G);case xt:return v=v.get(w.key===null?S:w.key)||null,b(p,v,w,G);case pt:return w=_l(w),T(v,p,S,w,G)}if(nt(w)||B(w))return v=v.get(S)||null,E(p,v,w,G,null);if(typeof w.then=="function")return T(v,p,S,Cu(w),G);if(w.$$typeof===Nt)return T(v,p,S,Ou(p,w),G);Du(p,w)}return null}function $(v,p,S,w){for(var G=null,jt=null,Z=p,W=p=0,Pt=null;Z!==null&&W<S.length;W++){Z.index>W?(Pt=Z,Z=null):Pt=Z.sibling;var Et=y(v,Z,S[W],w);if(Et===null){Z===null&&(Z=Pt);break}t&&Z&&Et.alternate===null&&e(v,Z),p=u(Et,p,W),jt===null?G=Et:jt.sibling=Et,jt=Et,Z=Pt}if(W===S.length)return a(v,Z),dt&&Ea(v,W),G;if(Z===null){for(;W<S.length;W++)Z=A(v,S[W],w),Z!==null&&(p=u(Z,p,W),jt===null?G=Z:jt.sibling=Z,jt=Z);return dt&&Ea(v,W),G}for(Z=l(Z);W<S.length;W++)Pt=T(Z,v,W,S[W],w),Pt!==null&&(t&&(Et=Pt.alternate,Et!==null&&Z.delete(Et.key===null?W:Et.key)),p=u(Pt,p,W),jt===null?G=Pt:jt.sibling=Pt,jt=Pt);return t&&Z.forEach(function(rl){return e(v,rl)}),dt&&Ea(v,W),G}function X(v,p,S,w){if(S==null)throw Error(r(151));for(var G=null,jt=null,Z=p,W=p=0,Pt=null,Et=S.next();Z!==null&&!Et.done;W++,Et=S.next()){Z.index>W?(Pt=Z,Z=null):Pt=Z.sibling;var rl=y(v,Z,Et.value,w);if(rl===null){Z===null&&(Z=Pt);break}t&&Z&&rl.alternate===null&&e(v,Z),p=u(rl,p,W),jt===null?G=rl:jt.sibling=rl,jt=rl,Z=Pt}if(Et.done)return a(v,Z),dt&&Ea(v,W),G;if(Z===null){for(;!Et.done;W++,Et=S.next())Et=A(v,Et.value,w),Et!==null&&(p=u(Et,p,W),jt===null?G=Et:jt.sibling=Et,jt=Et);return dt&&Ea(v,W),G}for(Z=l(Z);!Et.done;W++,Et=S.next())Et=T(Z,v,W,Et.value,w),Et!==null&&(t&&(Pt=Et.alternate,Pt!==null&&Z.delete(Pt.key===null?W:Pt.key)),p=u(Et,p,W),jt===null?G=Et:jt.sibling=Et,jt=Et);return t&&Z.forEach(function(Ky){return e(v,Ky)}),dt&&Ea(v,W),G}function ut(v,p,S,w){if(typeof S=="object"&&S!==null&&S.type===_t&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case et:t:{for(var G=S.key;p!==null;){if(p.key===G){if(G=S.type,G===_t){if(p.tag===7){a(v,p.sibling),w=i(p,S.props.children),Va(w,S),w.return=v,v=w;break t}}else if(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===pt&&_l(G)===p.type){a(v,p.sibling),w=i(p,S.props),Va(w,S),w.return=v,v=w;break t}a(v,p);break}else e(v,p);p=p.sibling}S.type===_t?(w=Sl(S.props.children,v.mode,w,S.key),Va(w,S),w.return=v,v=w):(w=Su(S.type,S.key,S.props,null,v.mode,w),Va(w,S),w.return=v,v=w)}return c(v);case xt:t:{for(G=S.key;p!==null;){if(p.key===G)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){a(v,p.sibling),w=i(p,S.children||[]),w.return=v,v=w;break t}else{a(v,p);break}else e(v,p);p=p.sibling}w=No(S,v.mode,w),w.return=v,v=w}return c(v);case pt:return S=_l(S),ut(v,p,S,w)}if(nt(S))return $(v,p,S,w);if(B(S)){if(G=B(S),typeof G!="function")throw Error(r(150));return S=G.call(S),X(v,p,S,w)}if(typeof S.then=="function")return ut(v,p,Cu(S),w);if(S.$$typeof===Nt)return ut(v,p,Ou(v,S),w);Du(v,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(a(v,p.sibling),w=i(p,S),w.return=v,v=w):(a(v,p),w=_o(S,v.mode,w),w.return=v,v=w),c(v)):a(v,p)}return function(v,p,S,w){try{si=0;var G=ut(v,p,S,w);return sn=null,G}catch(Z){if(Z===rn||Z===Nu)throw Z;var jt=xe(29,Z,null,v.mode);return jt.lanes=w,jt.return=v,jt}finally{}}}var Ml=$d(!0),Hd=$d(!1),Qa=!1;function Go(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qo(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(At&2)!==0){var i=l.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),l.pending=e,e=xu(t),jd(t,null,a),e}return ju(t,l,e,a),xu(t)}function fi(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Ef(t,a)}}function Lo(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var i=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var c={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?i=u=c:u=u.next=c,a=a.next}while(a!==null);u===null?i=u=e:u=u.next=e}else i=u=e;a={baseState:l.baseState,firstBaseUpdate:i,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Xo=!1;function di(){if(Xo){var t=on;if(t!==null)throw t}}function mi(t,e,a,l){Xo=!1;var i=t.updateQueue;Qa=!1;var u=i.firstBaseUpdate,c=i.lastBaseUpdate,f=i.shared.pending;if(f!==null){i.shared.pending=null;var m=f,b=m.next;m.next=null,c===null?u=b:c.next=b,c=m;var E=t.alternate;E!==null&&(E=E.updateQueue,f=E.lastBaseUpdate,f!==c&&(f===null?E.firstBaseUpdate=b:f.next=b,E.lastBaseUpdate=m))}if(u!==null){var A=i.baseState;c=0,E=b=m=null,f=u;do{var y=f.lane&-536870913,T=y!==f.lane;if(T?(bt&y)===y:(l&y)===y){y!==0&&y===Al&&(Xo=!0),E!==null&&(E=E.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});t:{var $=t,X=f;y=e;var ut=a;switch(X.tag){case 1:if($=X.payload,typeof $=="function"){A=$.call(ut,A,y);break t}A=$;break t;case 3:$.flags=$.flags&-65537|128;case 0:if($=X.payload,y=typeof $=="function"?$.call(ut,A,y):$,y==null)break t;A=H({},A,y);break t;case 2:Qa=!0}}y=f.callback,y!==null&&(t.flags|=64,T&&(t.flags|=8192),T=i.callbacks,T===null?i.callbacks=[y]:T.push(y))}else T={lane:y,tag:f.tag,payload:f.payload,callback:f.callback,next:null},E===null?(b=E=T,m=A):E=E.next=T,c|=y;if(f=f.next,f===null){if(f=i.shared.pending,f===null)break;T=f,f=T.next,T.next=null,i.lastBaseUpdate=T,i.shared.pending=null}}while(!0);E===null&&(m=A),i.baseState=m,i.firstBaseUpdate=b,i.lastBaseUpdate=E,u===null&&(i.shared.lanes=0),tl|=c,t.lanes=c,t.memoizedState=A}}function Bd(t,e){if(typeof t!="function")throw Error(r(191,t));t.call(e)}function Yd(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Bd(a[t],e)}var Ja=aa(null),Ru=aa(0);function Gd(t,e){t=Ma,Ht(Ru,t),Ht(Ja,e),Ma=t|e.baseLanes}function Vo(){Ht(Ru,Ma),Ht(Ja,Ja.current)}function Qo(){Ma=Ru.current,ce(Ja),ce(Ru)}var se=aa(null),ge=null;function ka(t){var e=t.alternate;Ht(fe,fe.current&1),Ht(se,t),ge===null&&(e===null||Ja.current!==null||e.memoizedState!==null)&&(ge=t)}function Zo(t){Ht(fe,fe.current),Ht(se,t),ge===null&&(ge=t)}function qd(t){t.tag===22?(Ht(fe,fe.current),Ht(se,t),ge===null&&(ge=t)):Fa()}function Fa(){Ht(fe,fe.current),Ht(se,se.current)}function Ce(t){ce(se),ge===t&&(ge=null),ce(fe)}var fe=aa(0);function hi(t,e){Ht(se,se.current),Ht(fe,e)}function Ko(t){ce(fe),ce(se),ge===t&&(ge=null)}function Uu(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gs(a)||ps(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Aa=0,it=null,Ut=null,Wt=null,$u=!1,fn=!1,Cl=!1,Hu=0,gi=0,dn=null,hp=0;function Zt(){throw Error(r(321))}function Jo(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Me(t[a],e[a]))return!1;return!0}function ko(t,e,a,l,i,u){return Aa=u,it=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Q.H=t===null||t.memoizedState===null?Em:zm,Cl=!1,u=a(l,i),Cl=!1,fn&&(u=Xd(e,a,l,i)),Ld(t),u}function Ld(t){Q.H=Vu;var e=Ut!==null&&Ut.next!==null;if(Aa=0,Wt=Ut=it=null,$u=!1,gi=0,dn=null,e)throw Error(r(300));t===null||It||(t=t.dependencies,t!==null&&Au(t)&&(It=!0))}function Xd(t,e,a,l){it=t;var i=0;do{if(fn&&(dn=null),gi=0,fn=!1,25<=i)throw Error(r(301));if(i+=1,Wt=Ut=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Q.H=Sp,u=e(a,l)}while(fn);return u}function gp(){var t=Q.H,e=t.useState()[0];return e=typeof e.then=="function"?pi(e):e,t=t.useState()[0],(Ut!==null?Ut.memoizedState:null)!==t&&(it.flags|=1024),e}function Fo(){var t=Hu!==0;return Hu=0,t}function Wo(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Io(t){if($u){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}$u=!1}Aa=0,Wt=Ut=it=null,fn=!1,gi=Hu=0,dn=null}function ye(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?it.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function Jt(){if(Ut===null){var t=it.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=Wt===null?it.memoizedState:Wt.next;if(e!==null)Wt=e,Ut=t;else{if(t===null)throw it.alternate===null?Error(r(467)):Error(r(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Wt===null?it.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function Bu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pi(t){var e=gi;return gi+=1,dn===null&&(dn=[]),t=Dd(dn,t,e),e=it,(Wt===null?e.memoizedState:Wt.next)===null&&(e=e.alternate,Q.H=e===null||e.memoizedState===null?Em:zm),t}function Yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pi(t);if(t.$$typeof===M)return;if(t.$$typeof===Nt)return re(t)}throw Error(r(438,String(t)))}function Po(t){var e=null,a=it.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=it.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Bu(),it.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=at;return e.index++,a}function Oa(t,e){return typeof e=="function"?e(t):e}function Gu(t){var e=Jt();return tr(e,Ut,t)}function tr(t,e,a){var l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=a;var i=t.baseQueue,u=l.pending;if(u!==null){if(i!==null){var c=i.next;i.next=u.next,u.next=c}e.baseQueue=i=u,l.pending=null}if(u=t.baseState,i===null)t.memoizedState=u;else{e=i.next;var f=c=null,m=null,b=e,E=!1;do{var A=b.lane&-536870913;if(A!==b.lane?(bt&A)===A:(Aa&A)===A){var y=b.revertLane;if(y===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),A===Al&&(E=!0);else if((Aa&y)===y){b=b.next,y===Al&&(E=!0);continue}else A={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},m===null?(f=m=A,c=u):m=m.next=A,it.lanes|=y,tl|=y;A=b.action,Cl&&a(u,A),u=b.hasEagerState?b.eagerState:a(u,A)}else y={lane:A,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},m===null?(f=m=y,c=u):m=m.next=y,it.lanes|=A,tl|=A;b=b.next}while(b!==null&&b!==e);if(m===null?c=u:m.next=f,!Me(u,t.memoizedState)&&(It=!0,E&&(a=on,a!==null)))throw a;t.memoizedState=u,t.baseState=c,t.baseQueue=m,l.lastRenderedState=u}return i===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function er(t){var e=Jt(),a=e.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var l=a.dispatch,i=a.pending,u=e.memoizedState;if(i!==null){a.pending=null;var c=i=i.next;do u=t(u,c.action),c=c.next;while(c!==i);Me(u,e.memoizedState)||(It=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),a.lastRenderedState=u}return[u,l]}function Vd(t,e,a){var l=it,i=Jt(),u=dt;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=e();var c=!Me((Ut||i).memoizedState,a);if(c&&(i.memoizedState=a,It=!0),i=i.queue,nr(Kd.bind(null,l,i,t),[t]),t=i.getSnapshot!==e||c||Wt!==null&&(Wt.memoizedState.tag&1)!==0,mn(t?9:8,{destroy:void 0},Zd.bind(null,l,i,a,e),null),t){if(l.flags|=2048,$t===null)throw Error(r(349));u||(Aa&127)!==0||Qd(l,e,a)}return a}function Qd(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=it.updateQueue,e===null?(e=Bu(),it.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Zd(t,e,a,l){e.value=a,e.getSnapshot=l,Jd(e)&&kd(t)}function Kd(t,e,a){return a(function(){Jd(e)&&kd(t)})}function Jd(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Me(t,a)}catch{return!0}}function kd(t){var e=xl(t,2);e!==null&&ze(e,t,2)}function ar(t){var e=ye();if(typeof t=="function"){var a=t;if(t=a(),Cl){Ha(!0);try{a()}finally{Ha(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:t},e}function Fd(t,e,a,l){return t.baseState=a,tr(t,Ut,typeof l=="function"?l:Oa)}function pp(t,e,a,l,i){if(Xu(t))throw Error(r(485));if(t=e.action,t!==null){var u={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){u.listeners.push(c)}};Q.T!==null?a(!0):u.isTransition=!1,l(u),a=e.pending,a===null?(u.next=e.pending=u,Wd(e,u)):(u.next=a.next,e.pending=a.next=u)}}function Wd(t,e){var a=e.action,l=e.payload,i=t.state;if(e.isTransition){var u=Q.T,c={};c.types=u!==null?u.types:null,Q.T=c;try{var f=a(i,l),m=Q.S;m!==null&&m(c,f),Id(t,e,f)}catch(b){lr(t,e,b)}finally{u!==null&&c.types!==null&&(u.types=c.types),Q.T=u}}else try{u=a(i,l),Id(t,e,u)}catch(b){lr(t,e,b)}}function Id(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Pd(t,e,l)},function(l){return lr(t,e,l)}):Pd(t,e,a)}function Pd(t,e,a){e.status="fulfilled",e.value=a,tm(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Wd(t,a)))}function lr(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,tm(e),e=e.next;while(e!==l)}t.action=null}function tm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function em(t,e){return e}function am(t,e){if(dt){var a=$t.formState;if(a!==null){t:{var l=it;if(dt){if(Bt){e:{for(var i=Bt,u=Xe;i.nodeType!==8;){if(!u){i=null;break e}if(i=Qe(i.nextSibling),i===null){i=null;break e}}u=i.data,i=u==="F!"||u==="F"?i:null}if(i){Bt=Qe(i.nextSibling),l=i.data==="F!";break t}}La(l)}l=!1}l&&(e=a[0])}}return a=ye(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:em,lastRenderedState:e},a.queue=l,a=xm.bind(null,it,l),l.dispatch=a,l=ar(!1),u=rr.bind(null,it,!1,l.queue),l=ye(),i={state:e,dispatch:null,action:t,pending:null},l.queue=i,a=pp.bind(null,it,i,u,a),i.dispatch=a,l.memoizedState=t,[e,a,!1]}function lm(t){var e=Jt();return nm(e,Ut,t)}function nm(t,e,a){if(e=tr(t,e,em)[0],t=Gu(Oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=pi(e)}catch(c){throw c===rn?Nu:c}else l=e;e=Jt();var i=e.queue,u=i.dispatch;return a!==e.memoizedState&&(it.flags|=2048,mn(9,{destroy:void 0},yp.bind(null,i,a),null)),[l,u,t]}function yp(t,e){t.action=e}function im(t){var e=Jt(),a=Ut;if(a!==null)return nm(e,a,t);Jt(),e=e.memoizedState,a=Jt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function mn(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=it.updateQueue,e===null&&(e=Bu(),it.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function um(){return Jt().memoizedState}function qu(t,e,a,l){var i=ye();it.flags|=t,i.memoizedState=mn(1|e,{destroy:void 0},a,l===void 0?null:l)}function Lu(t,e,a,l){var i=Jt();l=l===void 0?null:l;var u=i.memoizedState.inst;Ut!==null&&l!==null&&Jo(l,Ut.memoizedState.deps)?i.memoizedState=mn(e,u,a,l):(it.flags|=t,i.memoizedState=mn(1|e,u,a,l))}function cm(t,e){qu(8390656,8,t,e)}function nr(t,e){Lu(2048,8,t,e)}function vp(t){it.flags|=4;var e=it.updateQueue;if(e===null)e=Bu(),it.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function om(t){var e=Jt().memoizedState;return vp({ref:e,nextImpl:t}),function(){if((At&2)!==0)throw Error(r(440));return e.impl.apply(void 0,arguments)}}function rm(t,e){return Lu(4,2,t,e)}function sm(t,e){return Lu(4,4,t,e)}function fm(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function dm(t,e,a){a=a!=null?a.concat([t]):null,Lu(4,4,fm.bind(null,e,t),a)}function ir(){}function mm(t,e){var a=Jt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&Jo(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function hm(t,e){var a=Jt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&Jo(e,l[1]))return l[0];if(l=t(),Cl){Ha(!0);try{t()}finally{Ha(!1)}}return a.memoizedState=[l,e],l}function ur(t,e,a){return a===void 0||(Aa&1073741824)!==0&&(bt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Eh(),it.lanes|=t,tl|=t,a)}function gm(t,e,a,l){return Me(a,e)?a:Ja.current!==null?(t=ur(t,a,l),Me(t,e)||(It=!0),t):(Aa&106)===0||(Aa&1073741824)!==0&&(bt&261930)===0?(It=!0,t.memoizedState=a):(t=Eh(),it.lanes|=t,tl|=t,e)}function pm(t,e,a,l,i){var u=P.p;P.p=u!==0&&8>u?u:8;var c=Q.T,f={};f.types=c!==null?c.types:null,Q.T=f,rr(t,!1,e,a);try{var m=i(),b=Q.S;if(b!==null&&b(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var E=mp(m,l);yi(t,e,E,$e(t))}else yi(t,e,l,$e(t))}catch(A){yi(t,e,{then:function(){},status:"rejected",reason:A},$e())}finally{P.p=u,c!==null&&f.types!==null&&(c.types=f.types),Q.T=c}}function bp(){}function cr(t,e,a,l){if(t.tag!==5)throw Error(r(476));var i=ym(t).queue;pm(t,i,e,ya,a===null?bp:function(){return vm(t),a(l)})}function ym(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:ya},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function vm(t){var e=ym(t);e.next===null&&(e=t.alternate.memoizedState),yi(t,e.next.queue,{},$e())}function or(){return re(Cn)}function bm(){return Jt().memoizedState}function jm(){return Jt().memoizedState}function jp(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=$e();t=Za(a);var l=Ka(e,t,a);l!==null&&(ze(l,e,a),fi(l,e,a)),e={cache:$o()},t.payload=e;return}e=e.return}}function xp(t,e,a){var l=$e();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Xu(t)?Sm(e,a):(a=Ao(t,e,a,l),a!==null&&(ze(a,t,l),Tm(a,e,l)))}function xm(t,e,a){var l=$e();yi(t,e,a,l)}function yi(t,e,a,l){var i={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Xu(t))Sm(e,i);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var c=e.lastRenderedState,f=u(c,a);if(i.hasEagerState=!0,i.eagerState=f,Me(f,c))return ju(t,e,i,0),$t===null&&bu(),!1}catch{}finally{}if(a=Ao(t,e,i,l),a!==null)return ze(a,t,l),Tm(a,e,l),!0}return!1}function rr(t,e,a,l){if(l={lane:2,revertLane:Pr(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Xu(t)){if(e)throw Error(r(479))}else e=Ao(t,a,l,2),e!==null&&ze(e,t,2)}function Xu(t){var e=t.alternate;return t===it||e!==null&&e===it}function Sm(t,e){fn=$u=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Tm(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Ef(t,a)}}var Vu={readContext:re,use:Yu,useCallback:Zt,useContext:Zt,useEffect:Zt,useImperativeHandle:Zt,useLayoutEffect:Zt,useInsertionEffect:Zt,useMemo:Zt,useReducer:Zt,useRef:Zt,useState:Zt,useDebugValue:Zt,useDeferredValue:Zt,useTransition:Zt,useSyncExternalStore:Zt,useId:Zt,useHostTransitionStatus:Zt,useFormState:Zt,useActionState:Zt,useOptimistic:Zt,useMemoCache:Zt,useCacheRefresh:Zt,useEffectEvent:Zt},Em={readContext:re,use:Yu,useCallback:function(t,e){return ye().memoizedState=[t,e===void 0?null:e],t},useContext:re,useEffect:cm,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,qu(4194308,4,fm.bind(null,e,t),a)},useLayoutEffect:function(t,e){return qu(4194308,4,t,e)},useInsertionEffect:function(t,e){qu(4,2,t,e)},useMemo:function(t,e){var a=ye();e=e===void 0?null:e;var l=t();if(Cl){Ha(!0);try{t()}finally{Ha(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=ye();if(a!==void 0){var i=a(e);if(Cl){Ha(!0);try{a(e)}finally{Ha(!1)}}}else i=e;return l.memoizedState=l.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=xp.bind(null,it,t),[l.memoizedState,t]},useRef:function(t){var e=ye();return t={current:t},e.memoizedState=t},useState:function(t){t=ar(t);var e=t.queue,a=xm.bind(null,it,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:ir,useDeferredValue:function(t,e){var a=ye();return ur(a,t,e)},useTransition:function(){var t=ar(!1);return t=pm.bind(null,it,t.queue,!0,!1),ye().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=it,i=ye();if(dt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=e(),$t===null)throw Error(r(349));(bt&127)!==0||Qd(l,e,a)}i.memoizedState=a;var u={value:a,getSnapshot:e};return i.queue=u,cm(Kd.bind(null,l,u,t),[t]),l.flags|=2048,mn(9,{destroy:void 0},Zd.bind(null,l,u,a,e),null),a},useId:function(){var t=ye(),e=$t.identifierPrefix;if(dt){var a=ua,l=ia;a=(l&~(1<<32-_e(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Hu++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=hp++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:or,useFormState:am,useActionState:am,useOptimistic:function(t){var e=ye();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=rr.bind(null,it,!0,a),a.dispatch=e,[t,e]},useMemoCache:Po,useCacheRefresh:function(){return ye().memoizedState=jp.bind(null,it)},useEffectEvent:function(t){var e=ye(),a={impl:t};return e.memoizedState=a,function(){if((At&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},zm={readContext:re,use:Yu,useCallback:mm,useContext:re,useEffect:nr,useImperativeHandle:dm,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:hm,useReducer:Gu,useRef:um,useState:function(){return Gu(Oa)},useDebugValue:ir,useDeferredValue:function(t,e){var a=Jt();return gm(a,Ut.memoizedState,t,e)},useTransition:function(){var t=Gu(Oa)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:pi(t),e]},useSyncExternalStore:Vd,useId:bm,useHostTransitionStatus:or,useFormState:lm,useActionState:lm,useOptimistic:function(t,e){var a=Jt();return Fd(a,Ut,t,e)},useMemoCache:Po,useCacheRefresh:jm,useEffectEvent:om},Sp={readContext:re,use:Yu,useCallback:mm,useContext:re,useEffect:nr,useImperativeHandle:dm,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:hm,useReducer:er,useRef:um,useState:function(){return er(Oa)},useDebugValue:ir,useDeferredValue:function(t,e){var a=Jt();return Ut===null?ur(a,t,e):gm(a,Ut.memoizedState,t,e)},useTransition:function(){var t=er(Oa)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:pi(t),e]},useSyncExternalStore:Vd,useId:bm,useHostTransitionStatus:or,useFormState:im,useActionState:im,useOptimistic:function(t,e){var a=Jt();return Ut!==null?Fd(a,Ut,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Po,useCacheRefresh:jm,useEffectEvent:om};function sr(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:H({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var fr={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=$e(),i=Za(l);i.payload=e,a!=null&&(i.callback=a),e=Ka(t,i,l),e!==null&&(ze(e,t,l),fi(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=$e(),i=Za(l);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Ka(t,i,l),e!==null&&(ze(e,t,l),fi(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=$e(),l=Za(a);l.tag=2,e!=null&&(l.callback=e),e=Ka(t,l,a),e!==null&&(ze(e,t,a),fi(e,t,a))}};function wm(t,e,a,l,i,u,c){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,c):e.prototype&&e.prototype.isPureReactComponent?!li(a,l)||!li(i,u):!0}function Am(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&fr.enqueueReplaceState(e,e.state,null)}function Dl(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=H({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function Om(t){vu(t)}function _m(t){console.error(t)}function Nm(t){vu(t)}function Qu(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Mm(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function dr(t,e,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Qu(t,e)},a}function Cm(t){return t=Za(t),t.tag=3,t}function Dm(t,e,a,l){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var u=l.value;t.payload=function(){return i(u)},t.callback=function(){Mm(e,a,l)}}var c=a.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){Mm(e,a,l),typeof i!="function"&&(el===null?el=new Set([this]):el.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function Tp(t,e,a,l,i){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&zl(e,a,i,!0),a=se.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ge===null?dc():a.alternate===null&&Kt===0&&(Kt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,l===Mu?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),Fr(t,l,i)),!1;case 22:return a.flags|=65536,l===Mu?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),Fr(t,l,i)),!1}throw Error(r(435,a.tag))}return Fr(t,l,i),dc(),!1}if(dt)return e=se.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,l!==Co&&(t=Error(r(422),{cause:l}),ui(Ge(t,a)))):(l!==Co&&(e=Error(r(423),{cause:l}),ui(Ge(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,l=Ge(l,a),i=dr(t.stateNode,l,i),Lo(t,i),Kt!==4&&(Kt=2)),!1;var u=Error(r(520),{cause:l});if(u=Ge(u,a),zi===null?zi=[u]:zi.push(u),Kt!==4&&(Kt=2),e===null)return!0;l=Ge(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=dr(a.stateNode,l,t),Lo(a,t),!1;case 1:if(e=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(el===null||!el.has(u))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Cm(i),Dm(i,t,a,l),Lo(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mr=Error(r(461)),It=!1;function ee(t,e,a,l){e.child=t===null?Hd(e,null,a,l):Ml(e,t.child,a,l)}function Rm(t,e,a,l,i){a=a.render;var u=e.ref;if("ref"in l){var c={};for(var f in l)f!=="ref"&&(c[f]=l[f])}else c=l;return wl(e),l=ko(t,e,a,c,u,i),f=Fo(),t!==null&&!It?(Wo(t,e,i),_a(t,e,i)):(dt&&f&&Eu(e),e.flags|=1,ee(t,e,l,i),e.child)}function Um(t,e,a,l,i){if(t===null){var u=a.type;return typeof u=="function"&&!Oo(u)&&u.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=u,$m(t,e,u,l,i)):(t=Su(a.type,null,l,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!xr(t,i)){var c=u.memoizedProps;if(a=a.compare,a=a!==null?a:li,a(c,l)&&t.ref===e.ref)return _a(t,e,i)}return e.flags|=1,t=Ta(u,l),t.ref=e.ref,t.return=e,e.child=t}function $m(t,e,a,l,i){if(t!==null){var u=t.memoizedProps;if(li(u,l)&&t.ref===e.ref)if(It=!1,e.pendingProps=l=u,xr(t,i))(t.flags&131072)!==0&&(It=!0);else return e.lanes=t.lanes,_a(t,e,i)}return hr(t,e,a,l,i)}function Hm(t,e,a,l){var i=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(l=e.child=t.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;l=i&~u}else l=0,e.child=null;return Bm(t,e,u,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&_u(e,u!==null?u.cachePool:null),u!==null?Gd(e,u):Vo(),qd(e);else return l=e.lanes=536870912,Bm(t,e,u!==null?u.baseLanes|a:a,a,l)}else u!==null?(_u(e,u.cachePool),Gd(e,u),Fa(),e.memoizedState=null):(t!==null&&_u(e,null),Vo(),Fa());return ee(t,e,i,a),e.child}function vi(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Bm(t,e,a,l,i){var u=Bo();return u=u===null?null:{parent:Ft._currentValue,pool:u},e.memoizedState={baseLanes:a,cachePool:u},t!==null&&_u(e,null),Vo(),qd(e),t!==null&&zl(t,e,l,!0),e.childLanes=i,null}function Zu(t,e){return e=Ku({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ym(t,e,a){return Ml(e,t.child,null,a),t=Zu(e,e.pendingProps),t.flags|=2,Ce(e),e.memoizedState=null,t}function Ep(t,e,a){var l=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(dt){if(l.mode==="hidden")return t=Zu(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},vi(null,t);if(Zo(e),(t=Bt)?(t=f0(t,Xe),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ia,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=Sd(t),a.return=e,e.child=a,ne=e,Bt=null)):t=null,t===null)throw La(e);return e.lanes=536870912,null}return Zu(e,l)}var u=t.memoizedState;if(u!==null){var c=u.dehydrated;if(Zo(e),i)if(e.flags&256)e.flags&=-257,e=Ym(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(r(558));else if(It||zl(t,e,a,!1),i=(a&t.childLanes)!==0,It||i){if(Ja.current===null){if(l=$t,l!==null&&(c=zf(l,a),c!==0&&c!==u.retryLane))throw u.retryLane=c,xl(t,c),ze(l,t,c),mr;dc()}e=Ym(t,e,a)}else t=u.treeContext,Bt=Qe(c.nextSibling),ne=e,dt=!0,qa=null,Xe=!1,t!==null&&zd(e,t),e=Zu(e,l),e.flags|=134221824;return e}return t=Ta(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hn(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function hr(t,e,a,l,i){return wl(e),a=ko(t,e,a,l,void 0,i),l=Fo(),t!==null&&!It?(Wo(t,e,i),_a(t,e,i)):(dt&&l&&Eu(e),e.flags|=1,ee(t,e,a,i),e.child)}function Gm(t,e,a,l,i,u){return wl(e),e.updateQueue=null,a=Xd(e,l,a,i),Ld(t),l=Fo(),t!==null&&!It?(Wo(t,e,u),_a(t,e,u)):(dt&&l&&Eu(e),e.flags|=1,ee(t,e,a,u),e.child)}function qm(t,e,a,l,i){if(wl(e),e.stateNode===null){var u=ln,c=a.contextType;typeof c=="object"&&c!==null&&(u=re(c)),u=new a(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=fr,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},Go(e),c=a.contextType,u.context=typeof c=="object"&&c!==null?re(c):ln,u.state=e.memoizedState,c=a.getDerivedStateFromProps,typeof c=="function"&&(sr(e,a,c,l),u.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(c=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),c!==u.state&&fr.enqueueReplaceState(u,u.state,null),mi(e,l,u,i),di(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var f=e.memoizedProps,m=Dl(a,f);u.props=m;var b=u.context,E=a.contextType;c=ln,typeof E=="object"&&E!==null&&(c=re(E));var A=a.getDerivedStateFromProps;E=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function",f=e.pendingProps!==f,E||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f||b!==c)&&Am(e,u,l,c),Qa=!1;var y=e.memoizedState;u.state=y,mi(e,l,u,i),di(),b=e.memoizedState,f||y!==b||Qa?(typeof A=="function"&&(sr(e,a,A,l),b=e.memoizedState),(m=Qa||wm(e,a,m,l,y,b,c))?(E||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=b),u.props=l,u.state=b,u.context=c,l=m):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,qo(t,e),c=e.memoizedProps,E=Dl(a,c),u.props=E,A=e.pendingProps,y=u.context,b=a.contextType,m=ln,typeof b=="object"&&b!==null&&(m=re(b)),f=a.getDerivedStateFromProps,(b=typeof f=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c!==A||y!==m)&&Am(e,u,l,m),Qa=!1,y=e.memoizedState,u.state=y,mi(e,l,u,i),di();var T=e.memoizedState;c!==A||y!==T||Qa||t!==null&&t.dependencies!==null&&Au(t.dependencies)?(typeof f=="function"&&(sr(e,a,f,l),T=e.memoizedState),(E=Qa||wm(e,a,E,l,y,T,m)||t!==null&&t.dependencies!==null&&Au(t.dependencies))?(b||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,T,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,T,m)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=T),u.props=l,u.state=T,u.context=m,l=E):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,hn(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=Ml(e,t.child,null,i),e.child=Ml(e,null,a,i)):ee(t,e,a,i),e.memoizedState=u.state,t=e.child):t=_a(t,e,i),t}function Lm(t,e,a,l){return Tl(),e.flags|=256,ee(t,e,a,l),e.child}var gr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pr(t){return{baseLanes:t,cachePool:Md()}}function yr(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Ue),t}function Xm(t,e,a){var l=e.pendingProps,i=!1,u=(e.flags&128)!==0,c;if((c=u)||(c=t!==null&&t.memoizedState===null?!1:(fe.current&2)!==0),c&&(i=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(dt){if(i?ka(e):Fa(),(t=Bt)?(t=f0(t,Xe),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ia,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=Sd(t),a.return=e,e.child=a,ne=e,Bt=null)):t=null,t===null)throw La(e);return ps(t)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,i?(Fa(),i=e.mode,u=Ku({mode:"hidden",children:u},i),l=Sl(l,i,a,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=pr(a),l.childLanes=yr(t,c,a),e.memoizedState=gr,vi(null,l)):(ka(e),vr(e,u))}var f=t.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return zp(t,e,u,c,l,m,f,a)}return i?(Fa(),i=l.fallback,u=e.mode,f=t.child,m=f.sibling,l=Ta(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,m!==null?i=Ta(m,i):(i=Sl(i,u,a,null),i.flags|=2),i.return=e,l.return=e,l.sibling=i,e.child=l,vi(null,l),l=e.child,i=t.child.memoizedState,i===null?i=pr(a):(u=i.cachePool,u!==null?(f=Ft._currentValue,u=u.parent!==f?{parent:f,pool:f}:u):u=Md(),i={baseLanes:i.baseLanes|a,cachePool:u}),l.memoizedState=i,l.childLanes=yr(t,c,a),e.memoizedState=gr,vi(t.child,l)):(ka(e),a=t.child,t=a.sibling,a=Ta(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=a,e.memoizedState=null,a)}function vr(t,e){return e=Ku({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ku(t,e){return t=xe(22,t,null,e),t.lanes=0,t}function Ju(t,e,a){return Ml(e,t.child,null,a),t=vr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function zp(t,e,a,l,i,u,c,f){if(a)return e.flags&256?(ka(e),e.flags&=-257,Ju(t,e,f)):e.memoizedState!==null?(Fa(),e.child=t.child,e.flags|=128,null):(Fa(),u=i.fallback,c=e.mode,i=Ku({mode:"visible",children:i.children},c),u=Sl(u,c,f,null),u.flags|=2,i.return=e,u.return=e,i.sibling=u,e.child=i,Ml(e,t.child,null,f),i=e.child,i.memoizedState=pr(f),i.childLanes=yr(t,l,f),e.memoizedState=gr,vi(null,i));if(ka(e),ps(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(i=Error(r(419)),i.stack="",i.digest=l,ui({value:i,source:null,stack:null})),Ju(t,e,f)}if(It||zl(t,e,f,!1),l=(f&t.childLanes)!==0,It||l){if(Ja.current!==null)return Ju(t,e,f);if(l=$t,l!==null&&(i=zf(l,f),i!==0&&i!==c.retryLane))throw c.retryLane=i,xl(t,i),ze(l,t,i),mr;return gs(u)||dc(),Ju(t,e,f)}return gs(u)?(e.flags|=192,e.child=t.child,null):(t=c.treeContext,Bt=Qe(u.nextSibling),ne=e,dt=!0,qa=null,Xe=!1,t!==null&&zd(e,t),e=vr(e,i.children),e.flags|=134221824,e)}function Vm(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),wu(t.return,e,a)}function Qm(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Uu(a)===null&&(e=t),t=t.sibling}return e}function ku(t,e,a,l,i,u){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:i,treeForkCount:u}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=a,c.tailMode=i,c.treeForkCount=u)}function br(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function jr(t,e,a){var l=e.pendingProps,i=l.revealOrder,u=l.tail;l=l.children;var c=fe.current;if(e.flags&128)return hi(e,c),null;var f=(c&2)!==0;if(f?(c=c&1|2,e.flags|=128):c&=1,hi(e,c),i==="backwards"&&t!==null?(br(t),ee(t,e,l,a),br(t)):ee(t,e,l,a),l=dt?ii:0,!f&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vm(t,a,e);else if(t.tag===19)Vm(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=Qm(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,br(e)),ku(e,!0,i,null,u,l);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Uu(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}ku(e,!0,a,null,u,l);break;case"together":ku(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:a=Qm(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),ku(e,!1,i,a,u,l)}return e.child}function Zm(t,e,a){var l=e.pendingProps;return Xa(e,e.type,l.value),ee(t,e,l.children,a),e.child}function _a(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),tl|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(zl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(r(153));if(e.child!==null){for(t=e.child,a=Ta(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ta(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function xr(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Au(t)))}function wp(t,e,a){switch(e.tag){case 3:tu(e,e.stateNode.containerInfo),Xa(e,Ft,t.memoizedState.cache),Tl();break;case 27:case 5:Kc(e);break;case 4:tu(e,e.stateNode.containerInfo);break;case 10:Xa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Zo(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return ka(e),e.flags|=128,null;l=zl(t,e,a,!1);var i=e.child.childLanes;return l||(a&i)!==0?Xm(t,e,a):(ka(e),t=_a(t,e,a),t!==null?t.sibling:null)}ka(e);break;case 19:if(e.flags&128)return jr(t,e,a);if(i=(t.flags&128)!==0,l=(a&e.childLanes)!==0,l||(zl(t,e,a,!1),l=(a&e.childLanes)!==0),i){if(l)return jr(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),hi(e,fe.current),l)break;return null;case 22:return e.lanes=0,Hm(t,e,a,e.pendingProps);case 24:Xa(e,Ft,t.memoizedState.cache)}return _a(t,e,a)}function Km(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)It=!0;else{if(!xr(t,a)&&(e.flags&128)===0)return It=!1,wp(t,e,a);It=(t.flags&131072)!==0}else It=!1,dt&&(e.flags&1048576)!==0&&Ed(e,ii,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=_l(e.elementType),e.type=t,typeof t=="function")Oo(t)?(l=Dl(t,l),e.tag=1,e=qm(null,e,t,l,a)):(e.tag=0,e=hr(null,e,t,l,a));else{if(t!=null){var i=t.$$typeof;if(i===D){e.tag=11,e=Rm(null,e,t,l,a);break t}else if(i===gt){e.tag=14,e=Um(null,e,t,l,a);break t}else if(i===Nt){e.tag=10,e.type=t,e=Zm(null,e,a);break t}}throw e=ht(t)||t,Error(r(306,e,""))}}return e;case 0:return hr(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,i=Dl(l,e.pendingProps),qm(t,e,l,i,a);case 3:t:{if(tu(e,e.stateNode.containerInfo),t===null)throw Error(r(387));l=e.pendingProps;var u=e.memoizedState;i=u.element,qo(t,e),mi(e,l,null,a);var c=e.memoizedState;if(l=c.cache,Xa(e,Ft,l),l!==u.cache&&Uo(e,[Ft],a,!0),di(),l=c.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Lm(t,e,l,a);break t}else if(l!==i){i=Ge(Error(r(424)),e),ui(i),e=Lm(t,e,l,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Bt=Qe(t.firstChild),ne=e,dt=!0,qa=null,Xe=!0,a=Hd(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Tl(),l===i){e=_a(t,e,a);break t}ee(t,e,l,a)}e=e.child}return e;case 26:return hn(t,e),t===null?(a=v0(e.type,null,e.pendingProps,null))?e.memoizedState=a:dt||(e.stateNode=Wh(e.type,e.pendingProps,Ua.current,e)):e.memoizedState=v0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Kc(e),t===null&&dt&&(l=e.stateNode=h0(e.type,e.pendingProps,Ua.current),ne=e,Xe=!0,i=Bt,nl(e.type)?(ys=i,Bt=Qe(l.firstChild)):Bt=i),ee(t,e,e.pendingProps.children,a),hn(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&dt&&((i=l=Bt)&&(l=jy(l,e.type,e.pendingProps,Xe),l!==null?(e.stateNode=l,ne=e,Bt=Qe(l.firstChild),Xe=!1,i=!0):i=!1),i||La(e)),Kc(e),i=e.type,u=e.pendingProps,c=t!==null?t.memoizedProps:null,l=u.children,os(i,u)?l=null:c!==null&&os(i,c)&&(e.flags|=32),e.memoizedState!==null&&(i=ko(t,e,gp,null,null,a),Cn._currentValue=i),hn(t,e),ee(t,e,l,a),e.child;case 6:return t===null&&dt&&((t=a=Bt)&&(a=xy(a,e.pendingProps,Xe),a!==null?(e.stateNode=a,ne=e,Bt=null,t=!0):t=!1),t||La(e)),null;case 13:return Xm(t,e,a);case 4:return tu(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Ml(e,null,l,a):ee(t,e,l,a),e.child;case 11:return Rm(t,e,e.type,e.pendingProps,a);case 7:return l=e.pendingProps,hn(t,e),ee(t,e,l,a),e.child;case 8:return ee(t,e,e.pendingProps.children,a),e.child;case 12:return ee(t,e,e.pendingProps.children,a),e.child;case 10:return Zm(t,e,a);case 9:return i=e.type._context,l=e.pendingProps.children,wl(e),i=re(i),l=l(i),e.flags|=1,ee(t,e,l,a),e.child;case 14:return Um(t,e,e.type,e.pendingProps,a);case 15:return $m(t,e,e.type,e.pendingProps,a);case 19:return jr(t,e,a);case 31:return Ep(t,e,a);case 22:return Hm(t,e,a,e.pendingProps);case 24:return wl(e),l=re(Ft),t===null?(i=Bo(),i===null&&(i=$t,u=$o(),i.pooledCache=u,u.refCount++,u!==null&&(i.pooledCacheLanes|=a),i=u),e.memoizedState={parent:l,cache:i},Go(e),Xa(e,Ft,i)):((t.lanes&a)!==0&&(qo(t,e),mi(e,null,null,a),di()),i=t.memoizedState,u=e.memoizedState,i.parent!==l?(i={parent:l,cache:l},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Xa(e,Ft,l)):(l=u.cache,Xa(e,Ft,l),l!==i.cache&&Uo(e,[Ft],a,!0))),ee(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:dt&&Eu(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:hn(t,e),ee(t,e,l.children,a),e.child;case 29:throw e.pendingProps}throw Error(r(156,e.tag))}function Na(t){t.flags|=4}function Sr(t,e,a,l,i){var u;if((u=(t.mode&32)!==0)&&(u=a===null?S0(e,l):S0(e,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(Oh())t.flags|=8192;else throw Nl=Mu,Yo}else t.flags&=-16777217}function Jm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!T0(e))if(Oh())t.flags|=8192;else throw Nl=Mu,Yo}function Fu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Sf():536870912,t.lanes|=e,bn|=e)}function bi(t,e){if(!dt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Yt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,l|=i.subtreeFlags&1206910976,l|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,l|=i.subtreeFlags,l|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function Ap(t,e,a){var l=e.pendingProps;switch(Mo(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yt(e),null;case 1:return Yt(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),wa(Ft),Vl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(cn(e)?Na(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Do())),Yt(e),null;case 26:var i=e.type,u=e.memoizedState;return t===null?(Na(e),u!==null?(Yt(e),Jm(e,u)):(Yt(e),Sr(e,i,null,l,a))):u?u!==t.memoizedState?(Na(e),Yt(e),Jm(e,u)):(Yt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Na(e),Yt(e),Sr(e,i,t,l,a)),null;case 27:if(eu(e),a=Ua.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return Yt(e),e.subtreeFlags&=-33554433,null}t=la.current,cn(e)?wd(e):(t=h0(i,l,a),e.stateNode=t,Na(e))}return Yt(e),e.subtreeFlags&=-33554433,null;case 5:if(eu(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return Yt(e),e.subtreeFlags&=-33554433,null}if(u=la.current,cn(e))wd(e);else{var c=Ni(Ua.current);switch(u){case 1:u=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:u=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":u=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":u=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":u=c.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?c.createElement(i,{is:l.is}):c.createElement(i)}}u[oe]=e,u[je]=l;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)u.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=u;t:switch(me(u,i,l),i){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Na(e)}}return Yt(e),e.subtreeFlags&=-33554433,Sr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(r(166));if(t=Ua.current,cn(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,i=ne,i!==null)switch(i.tag){case 27:case 5:l=i.memoizedProps}t[oe]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Kh(t.nodeValue,a)),t||La(e,!0)}else t=Ni(t).createTextNode(l),t[oe]=e,e.stateNode=t}return Yt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=cn(e),a!==null){if(t===null){if(!l)throw Error(r(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[oe]=e}else Tl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Yt(e),t=!1}else a=Do(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ce(e),e):(Ce(e),null);if((e.flags&128)!==0)throw Error(r(558))}return Yt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=cn(e),l!==null&&l.dehydrated!==null){if(t===null){if(!i)throw Error(r(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));i[oe]=e}else Tl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Yt(e),i=!1}else i=Do(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Ce(e),e):(Ce(e),null)}return Ce(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,i=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(i=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==i&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Fu(e,e.updateQueue),Yt(e),null);case 4:return Vl(),t===null&&ls(e.stateNode.containerInfo),e.flags|=67108864,Yt(e),null;case 10:return wa(e.type),Yt(e),null;case 19:if(Ko(e),l=e.memoizedState,l===null)return Yt(e),null;if(i=(e.flags&128)!==0,u=l.rendering,u===null)if(i)bi(l,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Uu(t),u!==null){for(e.flags|=128,bi(l,!1),t=u.updateQueue,e.updateQueue=t,Fu(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)xd(a,t),a=a.sibling;return hi(e,fe.current&1|2),dt&&Ea(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Ae()>oc&&(e.flags|=128,i=!0,bi(l,!1),e.lanes=4194304)}else{if(!i)if(t=Uu(u),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Fu(e,t),bi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!dt)return Yt(e),null}else 2*Ae()-l.renderingStartTime>oc&&a!==536870912&&(e.flags|=128,i=!0,bi(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){t=l.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Ae(),t.sibling=null,u=fe.current,u=i?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||dt?hi(e,u):(a=u,Ht(se,e),Ht(fe,a),ge===null&&(ge=e)),dt&&Ea(e,l.treeForkCount),t}return Yt(e),null;case 22:case 23:return Ce(e),Qo(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(Yt(e),e.subtreeFlags&6&&(e.flags|=8192)):Yt(e),a=e.updateQueue,a!==null&&Fu(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&ce(Ol),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),wa(Ft),Yt(e),null;case 25:return null;case 30:return e.flags|=33554432,Yt(e),null}throw Error(r(156,e.tag))}function Op(t,e){switch(Mo(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return wa(Ft),Vl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return eu(e),null;case 31:if(e.memoizedState!==null){if(Ce(e),e.alternate===null)throw Error(r(340));Tl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ce(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(r(340));Tl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ko(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Vl(),null;case 10:return wa(e.type),null;case 22:case 23:return Ce(e),Qo(),t!==null&&ce(Ol),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return wa(Ft),null;case 25:return null;default:return null}}function km(t,e){switch(Mo(e),e.tag){case 3:wa(Ft),Vl();break;case 26:case 27:case 5:eu(e);break;case 4:Vl();break;case 31:e.memoizedState!==null&&Ce(e);break;case 13:Ce(e);break;case 19:Ko(e);break;case 10:wa(e.type);break;case 22:case 23:Ce(e),Qo(),t!==null&&ce(Ol);break;case 24:wa(Ft)}}function ji(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){l=void 0;var u=a.create,c=a.inst;l=u(),c.destroy=l}a=a.next}while(a!==i)}}catch(f){Dt(e,e.return,f)}}function Wa(t,e,a){try{var l=e.updateQueue,i=l!==null?l.lastEffect:null;if(i!==null){var u=i.next;l=u;do{if((l.tag&t)===t){var c=l.inst,f=c.destroy;if(f!==void 0){c.destroy=void 0,i=e;var m=a,b=f;try{b()}catch(E){Dt(i,m,E)}}}l=l.next}while(l!==u)}}catch(E){Dt(e,e.return,E)}}function Fm(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Yd(e,a)}catch(l){Dt(t,t.return,l)}}}function Wm(t,e,a){a.props=Dl(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){Dt(t,e,l)}}function ca(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var i=t.stateNode,u=xa(t.memoizedProps,i);(i.ref===null||i.ref.name!==u)&&(i.ref=n0(u)),l=i.ref;break;case 7:if(t.stateNode===null){var c=new He(t);j(t.child,!1,vy,c,void 0,void 0),t.stateNode=c}l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(f){Dt(t,e,f)}}function de(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(i){Dt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Dt(t,e,i)}else a.current=null}function Wu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)s0(t.stateNode,e[a])}function Im(t){for(var e=t.return;e!==null&&(Er(e)&&s0(t.stateNode,e.stateNode),!Tr(e));)e=e.return}function xi(t){for(var e=t.return;e!==null&&(Er(e)&&by(t.stateNode,e.stateNode),!Tr(e));)e=e.return}function Tr(t){return t.tag===5||t.tag===3||t.tag===27}function Er(t){return t&&t.tag===7&&t.stateNode!==null}function zr(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(i){Dt(t,t.return,i)}}function wr(t,e,a){try{var l=t.stateNode;ty(l,t.type,a,e),l[je]=e}catch(i){Dt(t,t.return,i)}}function Pm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&nl(t.type)||t.tag===4}function Ar(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Pm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&nl(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Or(t,e,a,l){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=na)),Wu(t,l),zt=!0;else if(i!==4&&(i===27&&(Wu(t,l),l=null,nl(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Or(t,e,a,l),t=t.sibling;t!==null;)Or(t,e,a,l),t=t.sibling}function Iu(t,e,a,l){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),Wu(t,l),zt=!0;else if(i!==4&&(i===27&&(Wu(t,l),l=null,nl(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Iu(t,e,a,l),t=t.sibling;t!==null;)Iu(t,e,a,l),t=t.sibling}function th(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);me(e,l,a),e[oe]=t,e[je]=a}catch(u){Dt(t,t.return,u)}}var Pu=!1,De=null;function eh(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Pu=!0)}var oa=null;function ah(){var t=oa;return oa=null,t}var Se=0;function gn(t,e,a,l,i){return Se=0,lh(t.child,e,a,l,i)}function lh(t,e,a,l,i){for(var u=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(l!==null){var f=fs(c);l.push(f),f.view&&(u=!0)}else u||fs(c).view&&(u=!0);Pu=!0,a0(c,Se===0?e:e+"_"+Se,a),Se++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||lh(t.child,e,a,l,i)&&(u=!0));t=t.sibling}return u}function ra(t,e){for(;t!==null;)t.tag===5?l0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ra(t.child,e)),t=t.sibling}function tc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(tc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(r(544));var a=e.name;e=Sa(e.default,e.share),e!=="none"&&(gn(t,a,e,null,!1)||ra(t.child,!1))}t=t.sibling}}function _r(t,e){if(t.tag===30){var a=t.stateNode,l=t.memoizedProps,i=xa(l,a),u=Sa(l.default,a.paired?l.share:l.enter);u!=="none"?gn(t,i,u,null,!1)?(tc(t),a.paired||e||Tn(t,l.onEnter)):ra(t.child,!1):tc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_r(t,e),t=t.sibling;else tc(t)}function Nr(t){if(De!==null&&De.size!==0){var e=De;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var i=e.get(l);if(i!==void 0){var u=Sa(a.default,a.share);if(u!=="none"&&(gn(t,l,u,null,!1)?(u=t.stateNode,i.paired=u,u.paired=i,Tn(t,a.onShare)):ra(t.child,!1)),e.delete(l),e.size===0)break}}}Nr(t)}t=t.sibling}}}function Mr(t){if(t.tag===30){var e=t.memoizedProps,a=xa(e,t.stateNode),l=De!==null?De.get(a):void 0,i=Sa(e.default,l!==void 0?e.share:e.exit);i!=="none"&&(gn(t,a,i,null,!1)?l!==void 0?(i=t.stateNode,l.paired=i,i.paired=l,De.delete(a),Tn(t,e.onShare)):Tn(t,e.onExit):ra(t.child,!1)),De!==null&&Nr(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mr(t),t=t.sibling;else De!==null&&Nr(t)}function nh(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=xa(e,t.stateNode);e=Sa(e.default,e.update),t.flags&=-5,e!=="none"&&gn(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&nh(t);t=t.sibling}}function Cr(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ra(t.child,!1))}Cr(t)}t=t.sibling}}function ec(t){if(t.tag===30)t.stateNode.paired=null,ra(t.child,!1),Cr(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ec(t),t=t.sibling;else Cr(t)}function ih(t){for(t=t.child;t!==null;)t.tag===30?ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&ih(t),t=t.sibling}function Dr(t,e,a,l,i,u,c){for(var f=!1;e!==null;){if(e.tag===5){var m=e.stateNode;if(u!==null&&Se<u.length){var b=u[Se],E=fs(m);(b.view||E.view)&&(f=!0);var A;if(A=(t.flags&4)===0)if(E.clip)A=!0;else{A=b.rect;var y=E.rect;A=A.y!==y.y||A.x!==y.x||A.height!==y.height||A.width!==y.width}A&&(t.flags|=4),E.abs?E=!b.abs:(b=b.rect,E=E.rect,E=b.height!==E.height||b.width!==E.width),E&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&a0(m,Se===0?a:a+"_"+Se,i),f&&(t.flags&4)!==0||(oa===null&&(oa=[]),oa.push(m,Se===0?l:l+"_"+Se,e.memoizedProps)),Se++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c?t.flags|=e.flags&32:Dr(t,e.child,a,l,i,u,c)&&(f=!0));e=e.sibling}return f}function uh(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,l=t.stateNode,i=xa(a,l),u=Sa(a.default,a.update),c;c=t.memoizedState,t.memoizedState=null,l=t;var f=t.child;Se=0,i=Dr(l,f,i,i,u,c,!1),(t.flags&4)!==0&&i&&Tn(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&uh(t);t=t.sibling}}var ie=!1,Mt=!1,sa=!1,Rr=!1,ch=typeof WeakSet=="function"?WeakSet:Set,ue=null,fa=!1,Si=!1,ac=!1,Ur=!1;function _p(t,e,a){if(t=t.containerInfo,us=Dn,t=fd(t),xo(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var i=l.getSelection&&l.getSelection();if(i&&i.rangeCount!==0){l=i.anchorNode;var u=i.anchorOffset,c=i.focusNode;i=i.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break t}var f=0,m=-1,b=-1,E=0,A=0,y=t,T=null;e:for(;;){for(var $;y!==l||u!==0&&y.nodeType!==3||(m=f+u),y!==c||i!==0&&y.nodeType!==3||(b=f+i),y.nodeType===3&&(f+=y.nodeValue.length),($=y.firstChild)!==null;)T=y,y=$;for(;;){if(y===t)break e;if(T===l&&++E===u&&(m=f),T===c&&++A===i&&(b=f),($=y.nextSibling)!==null)break;y=T,T=y.parentNode}y=$}l=m===-1||b===-1?null:{start:m,end:b}}else l=null}l=l||{start:0,end:0}}else l=null;for(cs={focusedElem:t,selectionRange:l},Dn=!1,a=(a&335544064)===a,ue=e,e=a?9270:1024;ue!==null;){if(t=ue,a&&(l=t.deletions,l!==null))for(u=0;u<l.length;u++)a&&Mr(l[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&eh(t),lc(a);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&Mr(l),lc(a);continue}else if(l!==null&&l.memoizedState!==null){a&&eh(t),lc(a);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,ue=l):(a&&nh(t),lc(a))}}De=null}function lc(t){for(;ue!==null;){var e=ue,a=t,l=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&l!==null){a=void 0,i=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var c=Dl(e.type,i);a=u.getSnapshotBeforeUpdate(c,l),u.__reactInternalSnapshotBeforeUpdate=a}catch(f){Dt(e,e.return,f)}}break;case 3:if((i&1024)!==0){if(l=e.stateNode.containerInfo,a=l.nodeType,a===9)hs(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":hs(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=xa(l.memoizedProps,l.stateNode),i=e.memoizedProps,i=Sa(i.default,i.update),i!=="none"&&gn(l,a,i,l.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(r(163))}if(l=e.sibling,l!==null){l.return=e.return,ue=l;break}ue=e.return}}function oh(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:da(t,a),l&4&&ji(5,a);break;case 1:if(da(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(c){Dt(a,a.return,c)}else{var i=Dl(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){Dt(a,a.return,c)}}l&64&&Fm(a),l&512&&ca(a,a.return);break;case 3:if(da(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Yd(t,e)}catch(c){Dt(a,a.return,c)}}break;case 27:e===null&&l&4&&th(a);case 26:case 5:da(t,a),e===null&&l&4&&zr(a),l&512&&ca(a,a.return);break;case 12:da(t,a);break;case 31:da(t,a),l&4&&dh(t,a);break;case 13:da(t,a),l&4&&mh(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=qp.bind(null,a),Sy(t,a))));break;case 22:if(l=a.memoizedState!==null||ie,!l){var u=e!==null&&e.memoizedState!==null||Mt;e=ie,i=Mt,ie=l,(Mt=u)&&!i?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),We(t,a,l)):da(t,a),ie=e,Mt=i}break;case 30:da(t,a),l&512&&ca(a,a.return);break;case 7:l&512&&ca(a,a.return);default:da(t,a)}}function $r(t,e){for(t=t.child;t!==null;)rh(t,e),t=t.sibling}function rh(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var i=t.stateNode,u=t.memoizedProps.style,c=u!=null&&u.hasOwnProperty("display")?u.display:null;i.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(m){Dt(t,t.return,m)}Hr(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,zt=!0}catch(m){Dt(t,t.return,m)}break;case 18:try{var f=t.stateNode;e?e0(f,!0):e0(t.stateNode,!1)}catch(m){Dt(t,t.return,m)}break;case 22:case 23:t.memoizedState===null&&$r(t,e);break;default:$r(t,e)}}function Hr(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,l=e;switch(a.tag){case 4:rh(a,l);break t;case 22:a.memoizedState===null&&Hr(a,l);break t;default:Hr(a,l)}}t=t.sibling}}function sh(t){var e=t.alternate;e!==null&&(t.alternate=null,sh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ou(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Lt=null,Te=!1;function ke(t,e,a){for(a=a.child;a!==null;)fh(t,e,a),a=a.sibling}function fh(t,e,a){if(Oe&&typeof Oe.onCommitFiberUnmount=="function")try{Oe.onCommitFiberUnmount(Qn,a)}catch{}switch(a.tag){case 26:Mt||de(a,e),ke(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Mt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Mt||de(a,e),xi(a);var l=Lt,i=Te;nl(a.type)&&(Lt=a.stateNode,Te=!1),ke(t,e,a),g0(a.stateNode,a.type,a.memoizedProps),Lt=l,Te=i;break;case 5:Mt||de(a,e),xi(a);case 6:if(a.tag===6&&xi(a),l=Lt,i=Te,Lt=null,ke(t,e,a),Lt=l,Te=i,Lt!==null)if(Te)try{(Lt.nodeType===9?Lt.body:Lt.nodeName==="HTML"?Lt.ownerDocument.body:Lt).removeChild(a.stateNode),zt=!0}catch(u){Dt(a,e,u)}else try{Lt.removeChild(a.stateNode),zt=!0}catch(u){Dt(a,e,u)}break;case 18:Lt!==null&&(Te?(t=Lt,t0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Rn(t)):t0(Lt,a.stateNode));break;case 4:l=Lt,i=Te,Lt=a.stateNode.containerInfo,Te=!0,ke(t,e,a),Lt=l,Te=i;break;case 0:case 11:case 14:case 15:Wa(2,a,e),Mt||Wa(4,a,e),ke(t,e,a);break;case 1:Mt||(de(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Wm(a,e,l)),ke(t,e,a);break;case 21:ke(t,e,a);break;case 22:Mt=(l=Mt)||a.memoizedState!==null,ke(t,e,a),Mt=l;break;case 30:de(a,e),ke(t,e,a);break;case 7:Mt||de(a,e),ke(t,e,a);break;default:ke(t,e,a)}}function dh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Rn(t)}catch(a){Dt(e,e.return,a)}}}function mh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Rn(t)}catch(a){Dt(e,e.return,a)}}function Np(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new ch),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new ch),e;default:throw Error(r(435,t.tag))}}function nc(t,e){var a=Np(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var i=Lp.bind(null,t,l);l.then(i,i)}})}function ve(t,e,a){var l=e.deletions;if(l!==null)for(var i=0;i<l.length;i++){var u=l[i],c=t,f=e,m=f;t:for(;m!==null;){switch(m.tag){case 27:if(nl(m.type)){Lt=m.stateNode,Te=!1;break t}break;case 5:Lt=m.stateNode,Te=!1;break t;case 3:case 4:Lt=m.stateNode.containerInfo,Te=!0;break t}m=m.return}if(Lt===null)throw Error(r(160));fh(c,f,u),Lt=null,Te=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)hh(e,t,a),e=e.sibling}var Fe=null;function hh(t,e,a){var l=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var c=l[u];c.ref.impl=c.nextImpl}ve(e,t,a),be(t),i&4&&(Wa(3,t,t.return),ji(3,t),Wa(5,t,t.return));break;case 1:ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),i&64&&ie&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(u=Fe,ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),i&4)if(i=l!==null?l.memoizedState:null,a=t.memoizedState,l===null)if(a===null)if(t.stateNode===null)if(ie)t.stateNode=Wh(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,i=u.ownerDocument||u;e:switch(e){case"title":l=i.getElementsByTagName("title")[0],(!l||l[Jn]||l[oe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(e),i.head.insertBefore(l,i.querySelector("head > title"))),me(l,e,a),l[oe]=t,le(l),e=l;break t;case"link":if(u=x0("link","href",i).get(e+(a.href||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}l=i.createElement(e),me(l,e,a),i.head.appendChild(l);break;case"meta":if(u=x0("meta","content",i).get(e+(a.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}l=i.createElement(e),me(l,e,a),i.head.appendChild(l);break;default:throw Error(r(468,e))}l[oe]=t,le(l),e=l}t.stateNode=e}else ie||xs(u,t.type,t.stateNode);else t.stateNode=j0(u,a,t.memoizedProps);else i!==a?(i===null?(e=l.stateNode,e===null||Mt||e.parentNode.removeChild(e)):i.count--,a===null?ie||xs(u,t.type,t.stateNode):j0(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&wr(t,t.memoizedProps,l.memoizedProps);break;case 27:ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),l!==null&&i&4&&wr(t,t.memoizedProps,l.memoizedProps);break;case 5:if(u=sa,sa=!1,ve(e,t,a),sa=u,be(t),i&512&&(Mt||l===null||de(l,l.return)),t.flags&32){e=t.stateNode;try{Fl(e,""),zt=!0}catch(E){Dt(t,t.return,E)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,wr(t,e,l!==null?l.memoizedProps:e)),i&1024&&(Rr=!0);break;case 6:if(ve(e,t,a),be(t),i&4){if(t.stateNode===null)throw Error(r(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,zt=!0}catch(E){Dt(t,t.return,E)}}break;case 3:if(zt=!1,bc=null,u=Fe,Fe=Mi(e.containerInfo),ve(e,t,a),Fe=u,be(t),i&4&&l!==null&&l.memoizedState.isDehydrated)try{Rn(e.containerInfo)}catch(E){Dt(t,t.return,E)}Rr&&(Rr=!1,gh(t)),zt=!1;break;case 4:i=sa,sa=ie,l=Uf(),u=Fe,Fe=Mi(t.stateNode.containerInfo),ve(e,t,a),be(t),Fe=u,zt&&Si&&(ac=!0),zt=l,sa=i;break;case 12:ve(e,t,a),be(t);break;case 31:ve(e,t,a),be(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,nc(t,e)));break;case 13:ve(e,t,a),be(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(cc=Ae()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,nc(t,e)));break;case 22:u=t.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var f=ie,m=Mt,b=sa;ie=f||u,sa=b||u,Mt=m||c,ve(e,t,a),Mt=m,sa=b,ie=f,be(t),i&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||c||ie||Mt||(e=c||Mt,a=ie,l=Mt,ie=u||ie,Mt=e,Ia(t,2),ie=a,Mt=l),!u&&sa||$r(t,u)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,nc(t,a))));break;case 19:ve(e,t,a),be(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,nc(t,e)));break;case 30:i&512&&(Mt||l===null||de(l,l.return)),i=Uf(),u=Si,c=(a&335544064)===a,f=t.memoizedProps,Si=c&&Sa(f.default,f.update)!=="none",ve(e,t,a),be(t),c&&l!==null&&zt&&(t.flags|=4),Si=u,zt=i;break;case 21:break;case 7:i&512&&(Mt||l===null||de(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:ve(e,t,a),be(t)}}function be(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(Pm(l)){a=l;break}l=l.return}l=null;for(var i=t.return;i!==null;){if(Er(i)){var u=i.stateNode;l===null?l=[u]:l.push(u)}if(Tr(i))break;i=i.return}var c=l;if(a==null)throw Error(r(160));switch(a.tag){case 27:var f=a.stateNode,m=Ar(t);Iu(t,m,f,c);break;case 5:var b=a.stateNode;a.flags&32&&(Fl(b,""),a.flags&=-33);var E=Ar(t);Iu(t,E,b,c);break;case 3:case 4:var A=a.stateNode.containerInfo,y=Ar(t);Or(t,y,A,c);break;default:throw Error(r(161))}}catch(T){Dt(t,t.return,T)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gh(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;gh(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Dn=!0,e.reset(),Dn=!1),t=t.sibling}}function pn(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)ph(e,t),e=e.sibling;else uh(e)}function ph(t,e){var a=t.alternate;if(a===null)_r(t,!1);else switch(t.tag){case 3:if(Ur=fa=!1,ah(),pn(e,t),!fa&&!ac){if(t=oa,t!==null)for(var l=0;l<t.length;l+=3){a=t[l];var i=t[l+1];l0(a,t[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ur=!0}oa=null;break;case 5:pn(e,t);break;case 4:l=fa,fa=!1,pn(e,t),fa&&(ac=!0),fa=l;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_r(t,!1):pn(e,t));break;case 30:l=fa,i=ah(),fa=!1,pn(e,t),fa&&(t.flags|=4);var u=t.memoizedProps,c=t.stateNode;e=xa(u,c),c=xa(a.memoizedProps,c);var f=Sa(u.default,u.update);f==="none"?e=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Se=0,e=Dr(t,a,e,c,f,u,!0),Se!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Tn(t,t.memoizedProps.onUpdate),oa=i):i!==null&&(i.push.apply(i,oa),oa=i),fa=(t.flags&32)!==0?!0:l;break;default:pn(e,t)}}function da(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)oh(t,e.alternate,e),e=e.sibling}function Ia(t,e){for(t=t.child;t!==null;){var a=t,l=e;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ia(a,l);break;case 1:de(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&Wm(a,a.return,i),Ia(a,l);break;case 27:(l&2)!==0&&g0(a.stateNode,a.type,a.memoizedProps);case 5:de(a,a.return),a.tag!==5&&a.tag!==27||xi(a),Ia(a,l);break;case 6:xi(a);break;case 26:de(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Mt||i.parentNode.removeChild(i),Ia(a,l);break;case 22:a.memoizedState===null&&Ia(a,l);break;case 30:de(a,a.return),Ia(a,l);break;case 7:de(a,a.return);default:Ia(a,l)}t=t.sibling}}function We(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var l=e.alternate,i=t,u=e,c=u.flags,f=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:We(i,u,a),ji(4,u);break;case 1:if(We(i,u,a),l=u,i=l.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(E){Dt(l,l.return,E)}if(l=u,i=l.updateQueue,i!==null){var m=l.stateNode;try{var b=i.shared.hiddenCallbacks;if(b!==null)for(i.shared.hiddenCallbacks=null,i=0;i<b.length;i++)Bd(b[i],m)}catch(E){Dt(l,l.return,E)}}f&&c&64&&Fm(u),ca(u,u.return);break;case 27:(a&2)!==0&&th(u);case 5:u.tag!==5&&u.tag!==27||Im(u),We(i,u,a),f&&l===null&&c&4&&zr(u),ca(u,u.return);break;case 6:Im(u);break;case 26:m=u.stateNode,u.memoizedState!==null||m===null||ie||xs(Mi(m.ownerDocument),u.type,m),We(i,u,a),f&&l===null&&c&4&&zr(u),ca(u,u.return);break;case 12:We(i,u,a);break;case 31:We(i,u,a),f&&c&4&&dh(i,u);break;case 13:We(i,u,a),f&&c&4&&mh(i,u);break;case 22:u.memoizedState===null&&We(i,u,a),ca(u,u.return);break;case 30:We(i,u,a),ca(u,u.return);break;case 7:ca(u,u.return);default:We(i,u,a)}e=e.sibling}}function Br(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ci(a))}function Yr(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ci(t))}function Ve(t,e,a,l){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)yh(t,e,a,l),e=e.sibling;else i&&ih(e)}function yh(t,e,a,l){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ec(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:Ve(t,e,a,l),u&2048&&ji(9,e);break;case 1:Ve(t,e,a,l);break;case 3:Ve(t,e,a,l),i&&Ur&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&ci(u)));break;case 12:if(u&2048){Ve(t,e,a,l),u=e.stateNode;try{var c=e.memoizedProps,f=c.id,m=c.onPostCommit;typeof m=="function"&&m(f,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(b){Dt(e,e.return,b)}}else Ve(t,e,a,l);break;case 31:Ve(t,e,a,l);break;case 13:Ve(t,e,a,l);break;case 23:break;case 22:c=e.stateNode,f=e.alternate,e.memoizedState!==null?(i&&f!==null&&f.memoizedState===null&&ec(f),c._visibility&2?Ve(t,e,a,l):Ti(t,e)):(i&&f!==null&&f.memoizedState!==null&&ec(e),c._visibility&2?Ve(t,e,a,l):(c._visibility|=2,yn(t,e,a,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&Br(f,e);break;case 24:Ve(t,e,a,l),u&2048&&Yr(e.alternate,e);break;case 30:i&&(u=e.alternate,u!==null&&(ra(u.child,!0),ra(e.child,!0))),Ve(t,e,a,l);break;default:Ve(t,e,a,l)}}function yn(t,e,a,l,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,c=e,f=a,m=l,b=c.flags;switch(c.tag){case 0:case 11:case 15:yn(u,c,f,m,i),ji(8,c);break;case 23:break;case 22:var E=c.stateNode;c.memoizedState!==null?E._visibility&2?yn(u,c,f,m,i):Ti(u,c):(E._visibility|=2,yn(u,c,f,m,i)),i&&b&2048&&Br(c.alternate,c);break;case 24:yn(u,c,f,m,i),i&&b&2048&&Yr(c.alternate,c);break;default:yn(u,c,f,m,i)}e=e.sibling}}function Ti(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,i=l.flags;switch(l.tag){case 22:Ti(a,l),i&2048&&Br(l.alternate,l);break;case 24:Ti(a,l),i&2048&&Yr(l.alternate,l);break;default:Ti(a,l)}e=e.sibling}}var Rl=8192;function Ul(t,e,a){if(t.subtreeFlags&Rl)for(t=t.child;t!==null;)vh(t,e,a),t=t.sibling}function vh(t,e,a){switch(t.tag){case 26:Ul(t,e,a),t.flags&Rl&&(t.memoizedState!==null?$y(a,Fe,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&z0(a,t)));break;case 5:Ul(t,e,a),t.flags&Rl&&(t=t.stateNode,(e&335544128)===e&&z0(a,t));break;case 3:case 4:var l=Fe;Fe=Mi(t.stateNode.containerInfo),Ul(t,e,a),Fe=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Rl,Rl=16777216,Ul(t,e,a),Rl=l):Ul(t,e,a));break;case 30:if((t.flags&Rl)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var i=t.stateNode;i.paired=null,De===null&&(De=new Map),De.set(l,i)}Ul(t,e,a);break;default:Ul(t,e,a)}}function bh(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ei(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ue=l,xh(l,t)}bh(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jh(t),t=t.sibling}function jh(t){switch(t.tag){case 0:case 11:case 15:Ei(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Ei(t);break;case 12:Ei(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ic(t)):Ei(t);break;default:Ei(t)}}function ic(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ue=l,xh(l,t)}bh(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Wa(8,e,e.return),ic(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,ic(e));break;default:ic(e)}t=t.sibling}}function xh(t,e){for(;ue!==null;){var a=ue;switch(a.tag){case 0:case 11:case 15:Wa(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ci(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ue=l;else t:for(a=t;ue!==null;){l=ue;var i=l.sibling,u=l.return;if(sh(l),l===a){ue=null;break t}if(i!==null){i.return=u,ue=i;break t}ue=u}}}var Mp={getCacheForType:function(t){var e=re(Ft),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return re(Ft).controller.signal}},Cp=typeof WeakMap=="function"?WeakMap:Map,At=0,$t=null,yt=null,bt=0,Ct=0,Re=null,Pa=!1,vn=!1,Gr=!1,Ma=0,Kt=0,tl=0,$l=0,uc=0,Ue=0,bn=0,zi=null,Ee=null,qr=!1,cc=0,Sh=0,oc=1/0,rc=null,el=null,Qt=0,Ie=null,Hl=null,ma=0,Lr=0,Xr=null,Th=null,jn=null,xn=null,Sn=null,wi=0,sc=null;function $e(){return(At&2)!==0&&bt!==0?bt&-bt:Q.T!==null?Pr():wf()}function Eh(){if(Ue===0)if((bt&536870912)===0||dt){var t=nu;nu<<=1,(nu&3932160)===0&&(nu=262144),Ue=t}else Ue=536870912;return t=se.current,t!==null&&(t.flags|=32),Ue}function Tn(t,e){if(e!=null){var a=t.stateNode,l=a.ref;l===null&&(l=a.ref=n0(xa(t.memoizedProps,a))),xn===null&&(xn=[]),xn.push(e.bind(null,l))}}function ze(t,e,a){(t===$t&&(Ct===2||Ct===9)||t.cancelPendingCommit!==null)&&(En(t,0),al(t,bt,Ue,!1)),Kn(t,a),((At&2)===0||t!==$t)&&(t===$t&&((At&2)===0&&($l|=a),Kt===4&&al(t,bt,Ue,!1)),ha(t))}function zh(t,e,a){if((At&6)!==0)throw Error(r(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Zn(t,e),i=l?Up(t,e):Qr(t,e,!0),u=l;do{if(i===0){vn&&!l&&al(t,e,0,!1);break}else{if(a=t.current.alternate,u&&!Dp(a)){i=Qr(t,e,!1),u=!1;continue}if(i===2){if(u=e,t.errorRecoveryDisabledLanes&u)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var f=t;i=zi;var m=f.current.memoizedState.isDehydrated;if(m&&(En(f,c).flags|=256),c=Qr(f,c,!1),c!==2&&c!==6){if(Gr&&!m){f.errorRecoveryDisabledLanes|=u,$l|=u,i=4;break t}u=Ee,Ee=i,u!==null&&(Ee===null?Ee=u:Ee.push.apply(Ee,u))}i=c}if(u=!1,i!==2)continue}}if(i===1){En(t,0),al(t,e,0,!0);break}t:{switch(l=t,u=i,u){case 0:case 1:throw Error(r(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:al(l,e,Ue,!Pa);break t;case 2:Ee=null;break;case 3:case 5:break;default:throw Error(r(329))}if((e&62914560)===e&&(i=cc+300-Ae(),10<i)){if(al(l,e,Ue,!Pa),uu(l,0,!0)!==0)break t;ma=e,l.timeoutHandle=ss(wh.bind(null,l,a,Ee,rc,qr,e,Ue,$l,bn,Pa,u,"Throttled",-0,0),i);break t}wh(l,a,Ee,rc,qr,e,Ue,$l,bn,Pa,u,null,-0,0)}}break}while(!0);ha(t)}function wh(t,e,a,l,i,u,c,f,m,b,E,A,y,T){t.timeoutHandle=-1;var $=e.subtreeFlags,X=(u&335544064)===u;if(A=null,(X||$&8192||($&16785408)===16785408)&&(A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:na},De=null,vh(e,u,A),X&&($=A,X=t.containerInfo,X=(X.nodeType===9?X:X.ownerDocument).__reactViewTransition,X!=null&&($.count++,$.waitingForViewTransition=!0,$=Ri.bind($),X.finished.then($,$))),$=(u&62914560)===u?cc-Ae():(u&4194048)===u?Sh-Ae():0,$=Hy(A,$),$!==null)){ma=u,t.cancelPendingCommit=$(Rh.bind(null,t,e,u,a,l,i,c,f,m,b,E,A,null,y,T)),al(t,u,c,!b);return}Rh(t,e,u,a,l,i,c,f,m,b,E,A)}function Dp(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var i=a[l],u=i.getSnapshot;i=i.value;try{if(!Me(u(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function al(t,e,a,l){e=xf(t,e),e&=~uc,e&=~$l,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var i=e;0<i;){var u=31-_e(i),c=1<<u;l[u]=-1,i&=~c}a!==0&&Tf(t,a,e)}function fc(){return(At&6)===0?(Ai(0),!1):!0}function Vr(){if(yt!==null){if(Ct===0)var t=yt.return;else t=yt,za=El=null,Io(t),sn=null,si=0,t=yt;for(;t!==null;)km(t.alternate,t),t=t.return;yt=null}}function En(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ly(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ma=0,Vr(),$t=t,yt=a=Ta(t.current,null),bt=e,Ct=0,Re=null,Pa=!1,vn=Zn(t,e),Gr=!1,bn=Ue=uc=$l=tl=Kt=0,Ee=zi=null,qr=!1,Ma=xf(t,e),bu(),a}function Ah(t,e){it=null,Q.H=Vu,e===rn||e===Nu?(e=Rd(),Ct=3):e===Yo?(e=Rd(),Ct=4):Ct=e===mr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Re=e,yt===null&&(Kt=1,Qu(t,Ge(e,t.current)))}function Oh(){var t=se.current;return t===null?!0:(bt&4194048)===bt?ge===null:(bt&62914560)===bt||(bt&536870912)!==0?t===ge:!1}function _h(){var t=Q.H;return Q.H=Vu,t===null?Vu:t}function Nh(){var t=Q.A;return Q.A=Mp,t}function dc(){Kt=4,Pa||(bt&4194048)!==bt&&se.current!==null||(vn=!0),(tl&134217727)===0&&($l&134217727)===0||$t===null||al($t,bt,Ue,!1)}function Qr(t,e,a){var l=At;At|=2;var i=_h(),u=Nh();($t!==t||bt!==e)&&(rc=null,En(t,e)),e=!1;var c=Kt;t:do try{if(Ct!==0&&yt!==null){var f=yt,m=Re;switch(Ct){case 8:Vr(),c=6;break t;case 3:case 2:case 9:case 6:se.current===null&&(e=!0);var b=Ct;if(Ct=0,Re=null,zn(t,f,m,b),a&&vn){c=0;break t}break;default:b=Ct,Ct=0,Re=null,zn(t,f,m,b)}}Rp(),c=Kt;break}catch(E){Ah(t,E)}while(!0);return e&&t.shellSuspendCounter++,za=El=null,At=l,Q.H=i,Q.A=u,yt===null&&($t=null,bt=0,bu()),c}function Rp(){for(;yt!==null;)Mh(yt)}function Up(t,e){var a=At;At|=2;var l=_h(),i=Nh();$t!==t||bt!==e?(rc=null,oc=Ae()+500,En(t,e)):vn=Zn(t,e);t:do try{if(Ct!==0&&yt!==null){e=yt;var u=Re;e:switch(Ct){case 1:Ct=0,Re=null,zn(t,e,u,1);break;case 2:case 9:if(Cd(u)){Ct=0,Re=null,Ch(e);break}e=function(){Ct!==2&&Ct!==9||$t!==t||(Ct=7),ha(t)},u.then(e,e);break t;case 3:Ct=7;break t;case 4:Ct=5;break t;case 7:Cd(u)?(Ct=0,Re=null,Ch(e)):(Ct=0,Re=null,zn(t,e,u,7));break;case 5:var c=null;switch(yt.tag){case 26:c=yt.memoizedState;case 5:case 27:var f=yt;if(c?T0(c):f.stateNode.complete){Ct=0,Re=null;var m=f.sibling;if(m!==null)yt=m;else{var b=f.return;b!==null?(yt=b,mc(b)):yt=null}break e}}Ct=0,Re=null,zn(t,e,u,5);break;case 6:Ct=0,Re=null,zn(t,e,u,6);break;case 8:Vr(),Kt=6;break t;default:throw Error(r(462))}}$p();break}catch(E){Ah(t,E)}while(!0);return za=El=null,Q.H=l,Q.A=i,At=a,yt!==null?0:($t=null,bt=0,bu(),Kt)}function $p(){for(;yt!==null&&!Pg();)Mh(yt)}function Mh(t){var e=Km(t.alternate,t,Ma);t.memoizedProps=t.pendingProps,e===null?mc(t):yt=e}function Ch(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Gm(a,e,e.pendingProps,e.type,void 0,bt);break;case 11:e=Gm(a,e,e.pendingProps,e.type.render,e.ref,bt);break;case 5:Io(e);var l=e;l===ne&&(dt?(zu(l),l.tag===5&&l.stateNode!=null&&(Bt=l.stateNode)):(zu(l),dt=!0));default:km(a,e),e=yt=xd(e,Ma),e=Km(a,e,Ma)}t.memoizedProps=t.pendingProps,e===null?mc(t):yt=e}function zn(t,e,a,l){za=El=null,Io(e),sn=null,si=0;var i=e.return;try{if(Tp(t,i,e,a,bt)){Kt=1,Qu(t,Ge(a,t.current)),yt=null;return}}catch(u){if(i!==null)throw yt=i,u;Kt=1,Qu(t,Ge(a,t.current)),yt=null;return}e.flags&32768?(dt||l===1?t=!0:vn||(bt&536870912)!==0?t=!1:(Pa=t=!0,(l===2||l===9||l===3||l===6)&&(l=se.current,l!==null&&l.tag===13&&(l.flags|=16384))),Dh(e,t)):mc(e)}function mc(t){var e=t;do{if((e.flags&32768)!==0){Dh(e,Pa);return}t=e.return;var a=Ap(e.alternate,e,Ma);if(a!==null){yt=a;return}if(e=e.sibling,e!==null){yt=e;return}yt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Dh(t,e){do{var a=Op(t.alternate,t);if(a!==null){a.flags&=32767,yt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){yt=t;return}yt=t=a}while(t!==null);Kt=6,yt=null}function Rh(t,e,a,l,i,u,c,f,m,b,E,A){t.cancelPendingCommit=null;do hc();while(Qt!==0);if((At&6)!==0)throw Error(r(327));if(e!==null){if(e===t.current)throw Error(r(177));t===$t&&(yt=$t=null,bt=0),Hl=e,Ie=t,ma=a,Xr=i,Th=l,Hp(t,e,a,c,f,m,A)}}function Hp(t,e,a,l,i,u,c){var f=e.lanes|e.childLanes;if(Lr=f,f|=wo,r1(t,a,f,l,i,u),xn=null,(a&335544064)===a?(Sn=fp(t),l=10262):(Sn=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,Xp(au,function(){return kr(),null})):(t.callbackNode=null,t.callbackPriority=0),Pu=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null,i=P.p,P.p=2,u=At,At|=4;try{_p(t,e,a)}finally{At=u,P.p=i,Q.T=l}}Qt=1,Pu?jn=ry(c,t.containerInfo,Sn,Zr,Kr,Yp,Jr,kr,Bp):(Zr(),Kr(),Jr())}function Bp(t){if(Qt!==0){var e=Ie.onRecoverableError;e(t,{componentStack:null})}}function Yp(){Qt===3&&(Qt=0,ph(Hl,Ie),Qt=4)}function Zr(){if(Qt===1){Qt=0;var t=Ie,e=Hl,a=ma,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null;var i=P.p;P.p=2;var u=At;At|=4;try{Si=ac=!1,hh(e,t,a),a=cs;var c=fd(t.containerInfo),f=a.focusedElem,m=a.selectionRange;if(c!==f&&f&&f.ownerDocument&&sd(f.ownerDocument.documentElement,f)){if(m!==null&&xo(f)){var b=m.start,E=m.end;if(E===void 0&&(E=b),"selectionStart"in f)f.selectionStart=b,f.selectionEnd=Math.min(E,f.value.length);else{var A=f.ownerDocument||document,y=A&&A.defaultView||window;if(y.getSelection){var T=y.getSelection(),$=f.textContent.length,X=Math.min(m.start,$),ut=m.end===void 0?X:Math.min(m.end,$);!T.extend&&X>ut&&(c=ut,ut=X,X=c);var v=rd(f,X),p=rd(f,ut);if(v&&p&&(T.rangeCount!==1||T.anchorNode!==v.node||T.anchorOffset!==v.offset||T.focusNode!==p.node||T.focusOffset!==p.offset)){var S=A.createRange();S.setStart(v.node,v.offset),T.removeAllRanges(),X>ut?(T.addRange(S),T.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),T.addRange(S))}}}}for(A=[],T=f;T=T.parentNode;)T.nodeType===1&&A.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<A.length;f++){var w=A[f];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}Dn=!!us,cs=us=null}finally{At=u,P.p=i,Q.T=l}}t.current=e,Qt=2}}function Kr(){if(Qt===2){Qt=0;var t=Ie,e=Hl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var l=P.p;P.p=2;var i=At;At|=4;try{oh(t,e.alternate,e)}finally{At=i,P.p=l,Q.T=a}}Qt=3}}function Jr(){if(Qt===4||Qt===3){Qt=0;var t=jn;jn=null,t1();var e=Ie,a=Hl,l=ma,i=Th,u=(l&335544064)===l?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?Qt=5:(Qt=0,Hl=Ie=null,Uh(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(el=null),ao(l),a=a.stateNode,Oe&&typeof Oe.onCommitFiberRoot=="function")try{Oe.onCommitFiberRoot(Qn,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Q.T,u=P.p,P.p=2,Q.T=null;try{for(var c=e.onRecoverableError,f=0;f<i.length;f++){var m=i[f];c(m.value,{componentStack:m.stack})}}finally{Q.T=a,P.p=u}}if(i=xn,c=Sn,Sn=null,i!==null&&(xn=null,c===null&&(c=[]),t!==null))for(m=0;m<i.length;m++)a=(0,i[m])(c),a!==void 0&&t.finished.finally(a);(ma&3)!==0&&hc(),ha(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===sc?wi++:(wi=0,sc=e):(wi=0,sc=null),Ai(0)}}function Uh(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ci(e)))}function hc(){return jn!==null&&(jn.skipTransition(),jn=null),Zr(),Kr(),Jr(),kr()}function kr(){if(Qt!==5)return!1;var t=Ie,e=Lr;Lr=0;var a=ao(ma),l=Q.T,i=P.p;try{P.p=32>a?32:a,Q.T=null,a=Xr,Xr=null;var u=Ie,c=ma;if(Qt=0,Hl=Ie=null,ma=0,(At&6)!==0)throw Error(r(331));var f=At;if(At|=4,jh(u.current),yh(u,u.current,c,a),At=f,Ai(0,!1),Oe&&typeof Oe.onPostCommitFiberRoot=="function")try{Oe.onPostCommitFiberRoot(Qn,u)}catch{}return!0}finally{P.p=i,Q.T=l,Uh(t,e)}}function $h(t,e,a){e=Ge(a,e),e=dr(t.stateNode,e,2),t=Ka(t,e,2),t!==null&&(Kn(t,2),ha(t))}function Dt(t,e,a){if(t.tag===3)$h(t,t,a);else for(;e!==null;){if(e.tag===3){$h(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(el===null||!el.has(l))){t=Ge(a,t),a=Cm(2),l=Ka(e,a,2),l!==null&&(Dm(a,l,e,t),Kn(l,2),ha(l));break}}e=e.return}}function Fr(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Cp;var i=new Set;l.set(e,i)}else i=l.get(e),i===void 0&&(i=new Set,l.set(e,i));i.has(a)||(Gr=!0,i.add(a),t=Gp.bind(null,t,e,a),e.then(t,t))}function Gp(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,$t===t&&(bt&a)===a&&((Kt===4||Kt===3&&(bt&62914560)===bt&&300>Ae()-cc)&&(At&2)===0?En(t,0):uc|=a,bn===bt&&(bn=0)),ha(t)}function Hh(t,e){e===0&&(e=Sf()),t=xl(t,e),t!==null&&(Kn(t,e),ha(t))}function qp(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Hh(t,a)}function Lp(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(e),Hh(t,a)}function Xp(t,e){return Ic(t,e)}var wn=null,An=null,Wr=!1,gc=!1,Ir=!1,ll=0;function ha(t){t!==An&&t.next===null&&(An===null?wn=An=t:An=An.next=t),gc=!0,Wr||(Wr=!0,Qp())}function Ai(t,e){if(!Ir&&gc){Ir=!0;do for(var a=!1,l=wn;l!==null;){if(t!==0){var i=l.pendingLanes;if(i===0)var u=0;else{var c=l.suspendedLanes,f=l.pingedLanes;u=(1<<31-_e(42|t)+1)-1,u&=i&~(c&~f),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,qh(l,u))}else u=bt,u=uu(l,l===$t?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Zn(l,u)||(a=!0,qh(l,u));l=l.next}while(a);Ir=!1}}function Vp(){Bh()}function Bh(){gc=Wr=!1;var t=0;ll!==0&&ay()&&(t=ll);for(var e=Ae(),a=null,l=wn;l!==null;){var i=l.next,u=Yh(l,e);u===0?(l.next=null,a===null?wn=i:a.next=i,i===null&&(An=a)):(a=l,(t!==0||(u&3)!==0)&&(gc=!0)),l=i}Qt!==0&&Qt!==5||Ai(t),ll!==0&&(ll=0)}function Yh(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,i=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var c=31-_e(u),f=1<<c,m=i[c];m===-1?((f&a)===0||(f&l)!==0)&&(i[c]=o1(f,e)):m<=e&&(t.expiredLanes|=f),u&=~f}if(e=$t,a=bt,a=uu(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(Ct===2||Ct===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Pc(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Zn(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&Pc(l),ao(a)){case 2:case 8:a=bf;break;case 32:a=au;break;case 268435456:a=jf;break;default:a=au}return l=Gh.bind(null,t),a=Ic(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&Pc(l),t.callbackPriority=2,t.callbackNode=null,2}function Gh(t,e){if(Qt!==0&&Qt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(hc()&&t.callbackNode!==a)return null;var l=bt;return l=uu(t,t===$t?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(zh(t,l,e),Yh(t,Ae()),t.callbackNode!=null&&t.callbackNode===a?Gh.bind(null,t):null)}function qh(t,e){if(hc())return null;zh(t,e,!0)}function Qp(){ny(function(){(At&6)!==0?Ic(vf,Vp):Bh()})}function Pr(){if(ll===0){var t=Al;t===0&&(t=lu,lu<<=1,(lu&261888)===0&&(lu=256)),ll=t}return ll}function Lh(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:fu(t)}function Zp(t,e,a,l,i){if(e==="submit"&&a&&a.stateNode===i){var u=Lh((i[je]||null).action),c=l.submitter;c&&(e=(e=c[je]||null)?Lh(e.formAction):c.getAttribute("formAction"),e!==null&&(u=e,c=null));var f=new gu("action","action",null,l,i);t.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ll!==0){var m=new FormData(i,c);cr(a,{pending:!0,data:m,method:i.method,action:u},null,m)}}else typeof u=="function"&&(f.preventDefault(),m=new FormData(i,c),cr(a,{pending:!0,data:m,method:i.method,action:u},u,m))},currentTarget:i}]})}}for(var ts=0;ts<zo.length;ts++){var es=zo[ts],Kp=es.toLowerCase(),Jp=es[0].toUpperCase()+es.slice(1);Je(Kp,"on"+Jp)}Je(hd,"onAnimationEnd"),Je(gd,"onAnimationIteration"),Je(pd,"onAnimationStart"),Je("dblclick","onDoubleClick"),Je("focusin","onFocus"),Je("focusout","onBlur"),Je(lp,"onTransitionRun"),Je(np,"onTransitionStart"),Je(ip,"onTransitionCancel"),Je(yd,"onTransitionEnd"),Jl("onMouseEnter",["mouseout","mouseover"]),Jl("onMouseLeave",["mouseout","mouseover"]),Jl("onPointerEnter",["pointerout","pointerover"]),Jl("onPointerLeave",["pointerout","pointerover"]),vl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vl("onBeforeInput",["compositionend","keypress","textInput","paste"]),vl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oi));function Xh(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],i=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var c=l.length-1;0<=c;c--){var f=l[c],m=f.instance,b=f.currentTarget;if(f=f.listener,m!==u&&i.isPropagationStopped())break t;u=f,i.currentTarget=b;try{u(i)}catch(E){vu(E)}i.currentTarget=null,u=m}else for(c=0;c<l.length;c++){if(f=l[c],m=f.instance,b=f.currentTarget,f=f.listener,m!==u&&i.isPropagationStopped())break t;u=f,i.currentTarget=b;try{u(i)}catch(E){vu(E)}i.currentTarget=null,u=m}}}}function vt(t,e){var a=e[Of];a===void 0&&(a=e[Of]=new Set);var l=t+"__bubble";a.has(l)||(Vh(e,t,2,!1),a.add(l))}function as(t,e,a){var l=0;e&&(l|=4),Vh(a,t,l,e)}var pc="_reactListening"+Math.random().toString(36).slice(2);function ls(t){if(!t[pc]){t[pc]=!0,Mf.forEach(function(a){a!=="selectionchange"&&(kp.has(a)||as(a,!1,t),as(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[pc]||(e[pc]=!0,as("selectionchange",!1,e))}}function Vh(t,e,a,l){switch(D0(e)){case 2:var i=qy;break;case 8:i=Ly;break;default:i=Ts}a=i.bind(null,e,a,t),i=void 0,!so||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),l?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function ns(t,e,a,l,i){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var f=l.stateNode.containerInfo;if(f===i)break;if(c===4)for(c=l.return;c!==null;){var m=c.tag;if((m===3||m===4)&&c.stateNode.containerInfo===i)return;c=c.return}for(;f!==null;){if(c=yl(f),c===null)return;if(m=c.tag,m===5||m===6||m===26||m===27){l=u=c;continue t}f=f.parentNode}}l=l.return}Vf(function(){var b=u,E=oo(a),A=[];t:{var y=vd.get(t);if(y!==void 0){var T=gu,$=t;switch(t){case"keypress":if(mu(a)===0)break t;case"keydown":case"keyup":T=D1;break;case"focusin":$="focus",T=go;break;case"focusout":$="blur",T=go;break;case"beforeblur":case"afterblur":T=go;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Kf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=x1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=B1;break;case hd:case gd:case pd:T=E1;break;case yd:T=G1;break;case"scroll":case"scrollend":T=b1;break;case"wheel":T=L1;break;case"copy":case"cut":case"paste":T=w1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=kf;break;case"submit":T=$1;break;case"toggle":case"beforetoggle":T=V1}var X=(e&4)!==0,ut=!X&&(t==="scroll"||t==="scrollend"),v=X?y!==null?y+"Capture":null:y;X=[];for(var p=b,S;p!==null;){var w=p;if(S=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||S===null||v===null||(w=Fn(p,v),w!=null&&X.push(_i(p,w,S))),ut)break;p=p.return}0<X.length&&(y=new T(y,$,null,a,E),A.push({event:y,listeners:X}))}}if((e&7)===0){t:{if(T=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",T&&a!==co&&($=a.relatedTarget||a.fromElement)&&(yl($)||$[Ql]))break t;(y||T)&&($=E.window===E?E:(T=E.ownerDocument)?T.defaultView||T.parentWindow:window,y?(T=a.relatedTarget||a.toElement,y=b,T=T?yl(T):null,T!==null&&(ut=x(T),X=T.tag,T!==ut||X!==5&&X!==27&&X!==6)&&(T=null)):(y=null,T=b),y!==T&&(X=Kf,w="onMouseLeave",v="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(X=kf,w="onPointerLeave",v="onPointerEnter",p="pointer"),ut=y==null?$:kn(y),S=T==null?$:kn(T),$=new X(w,p+"leave",y,a,E),$.target=ut,$.relatedTarget=S,w=null,yl(E)===b&&(X=new X(v,p+"enter",T,a,E),X.target=S,X.relatedTarget=ut,w=X),ut=w,X=y&&T?st(y,T,Fp):null,y!==null&&Qh(A,$,y,X,!1),T!==null&&ut!==null&&Qh(A,ut,T,X,!0)))}t:{if(y=b?kn(b):window,T=y.nodeName&&y.nodeName.toLowerCase(),T==="select"||T==="input"&&y.type==="file")var G=ld;else if(ed(y))if(nd)G=tp;else{G=I1;var jt=W1}else T=y.nodeName,!T||T.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?b&&uo(b.elementType)&&(G=ld):G=P1;if(G&&(G=G(t,b))){ad(A,G,a,E);break t}jt&&jt(t,y,b)}switch(jt=b?kn(b):window,t){case"focusin":(ed(jt)||jt.contentEditable==="true")&&(tn=jt,So=b,ni=null);break;case"focusout":ni=So=tn=null;break;case"mousedown":To=!0;break;case"contextmenu":case"mouseup":case"dragend":To=!1,dd(A,a,E);break;case"selectionchange":if(ap)break;case"keydown":case"keyup":dd(A,a,E)}var Z;if(yo)t:{switch(t){case"compositionstart":var W="onCompositionStart";break t;case"compositionend":W="onCompositionEnd";break t;case"compositionupdate":W="onCompositionUpdate";break t}W=void 0}else Pl?Pf(t,a)&&(W="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(W="onCompositionStart");W&&(Ff&&a.locale!=="ko"&&(Pl||W!=="onCompositionStart"?W==="onCompositionEnd"&&Pl&&(Z=Qf()):(Ba=E,fo="value"in Ba?Ba.value:Ba.textContent,Pl=!0)),jt=yc(b,W),0<jt.length&&(W=new Jf(W,t,null,a,E),A.push({event:W,listeners:jt}),Z?W.data=Z:(Z=td(a),Z!==null&&(W.data=Z)))),(Z=Z1?K1(t,a):J1(t,a))&&(W=yc(b,"onBeforeInput"),0<W.length&&(jt=new Jf("onBeforeInput","beforeinput",null,a,E),A.push({event:jt,listeners:W}),jt.data=Z)),Zp(A,t,b,a,E)}Xh(A,e)})}function _i(t,e,a){return{instance:t,listener:e,currentTarget:a}}function yc(t,e){for(var a=e+"Capture",l=[];t!==null;){var i=t,u=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||u===null||(i=Fn(t,a),i!=null&&l.unshift(_i(t,i,u)),i=Fn(t,e),i!=null&&l.push(_i(t,i,u))),t.tag===3)return l;t=t.return}return[]}function Fp(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Qh(t,e,a,l,i){for(var u=e._reactName,c=[];a!==null&&a!==l;){var f=a,m=f.alternate,b=f.stateNode;if(f=f.tag,m!==null&&m===l)break;f!==5&&f!==26&&f!==27||b===null||(m=b,i?(b=Fn(a,u),b!=null&&c.unshift(_i(a,b,m))):i||(b=Fn(a,u),b!=null&&c.push(_i(a,b,m)))),a=a.return}c.length!==0&&t.push({event:e,listeners:c})}var Wp=/\r\n?/g,Ip=/\u0000|\uFFFD/g;function Zh(t){return(typeof t=="string"?t:""+t).replace(Wp,`
`).replace(Ip,"")}function Kh(t,e){return e=Zh(e),Zh(t)===e}function Rt(t,e,a,l,i,u){switch(a){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||Fl(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&Fl(t,""+l);else return;break;case"className":su(t,"class",l);break;case"tabIndex":su(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":su(t,a,l);break;case"style":Lf(t,l,u);return;case"data":if(e!=="object"){su(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=fu(l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(e!=="input"&&Rt(t,e,"name",i.name,i,null),Rt(t,e,"formEncType",i.formEncType,i,null),Rt(t,e,"formMethod",i.formMethod,i,null),Rt(t,e,"formTarget",i.formTarget,i,null)):(Rt(t,e,"encType",i.encType,i,null),Rt(t,e,"method",i.method,i,null),Rt(t,e,"target",i.target,i,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=fu(l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=na);return;case"onScroll":l!=null&&vt("scroll",t);return;case"onScrollEnd":l!=null&&vt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(i.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=fu(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":vt("beforetoggle",t),vt("toggle",t),ru(t,"popover",l);break;case"xlinkActuate":ba(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ba(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ba(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ba(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ba(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ba(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ba(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ba(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ba(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ru(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=y1.get(a)||a,ru(t,a,l);else return}zt=!0}function is(t,e,a,l,i,u){switch(a){case"style":Lf(t,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(i.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof l=="string")Fl(t,l);else if(typeof l=="number"||typeof l=="bigint")Fl(t,""+l);else return;break;case"onScroll":l!=null&&vt("scroll",t);return;case"onScrollEnd":l!=null&&vt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=na);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Cf.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),u=a.slice(2,i?a.length-7:void 0),e=t[je]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(u,e,i),typeof l=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,l,i);break t}zt=!0,a in t?t[a]=l:l===!0?t.setAttribute(a,""):ru(t,a,l)}return}zt=!0}function me(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":vt("error",t),vt("load",t);var l=!1,i=!1,u;for(u in a)if(a.hasOwnProperty(u)){var c=a[u];if(c!=null)switch(u){case"src":l=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:Rt(t,e,u,c,a,null)}}i&&Rt(t,e,"srcSet",a.srcSet,a,null),l&&Rt(t,e,"src",a.src,a,null);return;case"input":vt("invalid",t);var f=u=c=i=null,m=null,b=null;for(l in a)if(a.hasOwnProperty(l)){var E=a[l];if(E!=null)switch(l){case"name":i=E;break;case"type":c=E;break;case"checked":m=E;break;case"defaultChecked":b=E;break;case"value":u=E;break;case"defaultValue":f=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(137,e));break;default:Rt(t,e,l,E,a,null)}}Bf(t,u,f,m,b,c,i,!1);return;case"select":vt("invalid",t),l=c=u=null;for(i in a)if(a.hasOwnProperty(i)&&(f=a[i],f!=null))switch(i){case"value":u=f;break;case"defaultValue":c=f;break;case"multiple":l=f;default:Rt(t,e,i,f,a,null)}e=u,a=c,t.multiple=!!l,e!=null?kl(t,!!l,e,!1):a!=null&&kl(t,!!l,a,!0);return;case"textarea":vt("invalid",t),u=i=l=null;for(c in a)if(a.hasOwnProperty(c)&&(f=a[c],f!=null))switch(c){case"value":l=f;break;case"defaultValue":i=f;break;case"children":u=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(r(91));break;default:Rt(t,e,c,f,a,null)}Gf(t,l,i,u);return;case"option":for(m in a)if(a.hasOwnProperty(m)&&(l=a[m],l!=null))switch(m){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Rt(t,e,m,l,a,null)}return;case"dialog":vt("beforetoggle",t),vt("toggle",t),vt("cancel",t),vt("close",t);break;case"iframe":case"object":vt("load",t);break;case"video":case"audio":for(l=0;l<Oi.length;l++)vt(Oi[l],t);break;case"image":vt("error",t),vt("load",t);break;case"details":vt("toggle",t);break;case"embed":case"source":case"link":vt("error",t),vt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in a)if(a.hasOwnProperty(b)&&(l=a[b],l!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:Rt(t,e,b,l,a,null)}return;default:if(uo(e)){for(E in a)a.hasOwnProperty(E)&&(l=a[E],l!==void 0&&is(t,e,E,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&Rt(t,e,f,l,a,null))}var Pp={};function ty(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,u=null,c=null,f=null,m=null,b=null,E=null;for(T in a){var A=a[T];if(a.hasOwnProperty(T)&&A!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":m=A;default:l.hasOwnProperty(T)||Rt(t,e,T,null,l,A)}}for(var y in l){var T=l[y];if(A=a[y],l.hasOwnProperty(y)&&(T!=null||A!=null))switch(y){case"type":T!==A&&(zt=!0),u=T;break;case"name":T!==A&&(zt=!0),i=T;break;case"checked":T!==A&&(zt=!0),b=T;break;case"defaultChecked":T!==A&&(zt=!0),E=T;break;case"value":T!==A&&(zt=!0),c=T;break;case"defaultValue":T!==A&&(zt=!0),f=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(137,e));break;default:T!==A&&Rt(t,e,y,T,l,A)}}no(t,c,f,m,b,E,u,i);return;case"select":T=c=f=y=null;for(u in a)if(m=a[u],a.hasOwnProperty(u)&&m!=null)switch(u){case"value":break;case"multiple":T=m;default:l.hasOwnProperty(u)||Rt(t,e,u,null,l,m)}for(i in l)if(u=l[i],m=a[i],l.hasOwnProperty(i)&&(u!=null||m!=null))switch(i){case"value":u!==m&&(zt=!0),y=u;break;case"defaultValue":u!==m&&(zt=!0),f=u;break;case"multiple":u!==m&&(zt=!0),c=u;default:u!==m&&Rt(t,e,i,u,l,m)}e=f,a=c,l=T,y!=null?kl(t,!!a,y,!1):!!l!=!!a&&(e!=null?kl(t,!!a,e,!0):kl(t,!!a,a?[]:"",!1));return;case"textarea":T=y=null;for(f in a)if(i=a[f],a.hasOwnProperty(f)&&i!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Rt(t,e,f,null,l,i)}for(c in l)if(i=l[c],u=a[c],l.hasOwnProperty(c)&&(i!=null||u!=null))switch(c){case"value":i!==u&&(zt=!0),y=i;break;case"defaultValue":i!==u&&(zt=!0),T=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(r(91));break;default:i!==u&&Rt(t,e,c,i,l,u)}Yf(t,y,T);return;case"option":for(var $ in a)if(y=a[$],a.hasOwnProperty($)&&y!=null&&!l.hasOwnProperty($))switch($){case"selected":t.selected=!1;break;default:Rt(t,e,$,null,l,y)}for(m in l)if(y=l[m],T=a[m],l.hasOwnProperty(m)&&y!==T&&(y!=null||T!=null))switch(m){case"selected":y!==T&&(zt=!0),t.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:Rt(t,e,m,y,l,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var X in a)y=a[X],a.hasOwnProperty(X)&&y!=null&&!l.hasOwnProperty(X)&&Rt(t,e,X,null,l,y);for(b in l)if(y=l[b],T=a[b],l.hasOwnProperty(b)&&y!==T&&(y!=null||T!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(r(137,e));break;default:Rt(t,e,b,y,l,T)}return;default:if(uo(e)){for(var ut in a)y=a[ut],a.hasOwnProperty(ut)&&y!==void 0&&!l.hasOwnProperty(ut)&&is(t,e,ut,void 0,l,y);for(E in l)y=l[E],T=a[E],!l.hasOwnProperty(E)||y===T||y===void 0&&T===void 0||is(t,e,E,y,l,T);return}}for(var v in a)y=a[v],a.hasOwnProperty(v)&&y!=null&&!l.hasOwnProperty(v)&&Rt(t,e,v,null,l,y);for(A in l)y=l[A],T=a[A],!l.hasOwnProperty(A)||y===T||y==null&&T==null||Rt(t,e,A,y,l,T)}function Jh(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ey(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var i=a[l],u=i.transferSize,c=i.initiatorType,f=i.duration;if(u&&f&&Jh(c)){for(c=0,f=i.responseEnd,l+=1;l<a.length;l++){var m=a[l],b=m.startTime;if(b>f)break;var E=m.transferSize,A=m.initiatorType;E&&Jh(A)&&(m=m.responseEnd,c+=E*(m<f?1:(f-b)/(m-b)))}if(--l,e+=8*(u+c)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var us=null,cs=null;function Ni(t){return t.nodeType===9?t:t.ownerDocument}function kh(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fh(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Wh(t,e,a,l){return a=Ni(a).createElement(t),a[oe]=l,a[je]=e,me(a,t,e),le(a),a}function os(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var rs=null;function ay(){var t=window.event;return t&&t.type==="popstate"?t===rs?!1:(rs=t,!0):(rs=null,!1)}var ss=typeof setTimeout=="function"?setTimeout:void 0,ly=typeof clearTimeout=="function"?clearTimeout:void 0,Ih=typeof Promise=="function"?Promise:void 0,Ph=typeof requestAnimationFrame=="function"?requestAnimationFrame:ss,ny=typeof queueMicrotask=="function"?queueMicrotask:typeof Ih<"u"?function(t){return Ih.resolve(null).then(t).catch(iy)}:ss;function iy(t){setTimeout(function(){throw t})}function nl(t){return t==="head"}function t0(t,e){var a=e,l=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(i),Rn(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")vs(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,vs(a);for(var u=a.firstChild;u;){var c=u.nextSibling,f=u.nodeName;u[Jn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=c}}else a==="body"&&vs(t.ownerDocument.body);a=i}while(a);Rn(e)}function e0(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function a0(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var i=l=0;i<e.length;i++){var u=e[i];0<u.width&&0<u.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function l0(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function uy(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function fs(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return uy(e,a,t)}function cy(t){return t.documentElement.clientHeight}function oy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ry(t,e,a,l,i,u,c,f,m){var b=e.nodeType===9?e:e.ownerDocument;try{var E=b.startViewTransition({update:function(){var y=b.defaultView,T=y.navigation&&y.navigation.transition,$=b.fonts.status;l();var X=[];if($==="loaded"&&(cy(b),b.fonts.status==="loading"&&X.push(b.fonts.ready)),$=X.length,t!==null)for(var ut=t.suspenseyImages,v=0,p=0;p<ut.length;p++){var S=ut[p];if(!S.complete){var w=S.getBoundingClientRect();if(0<w.bottom&&0<w.right&&w.top<y.innerHeight&&w.left<y.innerWidth){if(v+=E0(S),v>jc){X.length=$;break}S=new Promise(oy.bind(S)),X.push(S)}}}if(0<X.length)return y=Promise.race([Promise.all(X),new Promise(function(G){return setTimeout(G,500)})]).then(i,i),(T?Promise.allSettled([T.finished,y]):y).then(u,u);if(i(),T)return T.finished.then(u,u);u()},types:a});b.__reactViewTransition=E;var A=[];return E.ready.then(function(){for(var y=b.documentElement.getAnimations({subtree:!0}),T=0;T<y.length;T++){var $=y[T],X=$.effect,ut=X.pseudoElement;if(ut!=null&&ut.startsWith("::view-transition")){A.push($),$=X.getKeyframes();for(var v=ut=void 0,p=!0,S=0;S<$.length;S++){var w=$[S],G=w.width;if(ut===void 0)ut=G;else if(ut!==G){p=!1;break}if(G=w.height,v===void 0)v=G;else if(v!==G){p=!1;break}delete w.width,delete w.height,w.transform==="none"&&delete w.transform}p&&ut!==void 0&&v!==void 0&&(X.setKeyframes($),p=getComputedStyle(X.target,X.pseudoElement),p.width!==ut||p.height!==v)&&(p=$[0],p.width=ut,p.height=v,p=$[$.length-1],p.width=ut,p.height=v,X.setKeyframes($))}}c()},function(y){b.__reactViewTransition===E&&(b.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&m(y)}finally{l(),i(),c()}}),E.finished.finally(function(){for(var y=0;y<A.length;y++)A[y].cancel();b.__reactViewTransition===E&&(b.__reactViewTransition=null),f()}),E}catch{return l(),i(),c(),null}}function Bl(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Bl.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:H({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Bl.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),l=[],i=0;i<a.length;i++){var u=a[i].effect;u!==null&&u.target===t&&u.pseudoElement===e&&l.push(a[i])}return l},Bl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function n0(t){return{name:t,group:new Bl("group",t),imagePair:new Bl("image-pair",t),old:new Bl("old",t),new:new Bl("new",t)}}function He(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}He.prototype.addEventListener=function(t,e,a){var l=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(u0(u,t,e,a)===-1){var c=this,f=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(m){c.removeEventListener(t,e,a),typeof e=="function"?e.call(this,m):e.handleEvent(m)}),l!==null&&(i=c.removeEventListener.bind(c,t,e,a),l.addEventListener("abort",i,{once:!0}),i=l.removeEventListener.bind(l,"abort",i)),l=On(a),u.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:f,cleanup:i}),j(this._fragmentFiber.child,!1,sy,t,f,l)}this._eventListeners=u}};function sy(t,e,a,l){return F(t).addEventListener(e,a,l),!1}He.prototype.removeEventListener=function(t,e,a){var l=this._eventListeners;if(l!==null&&(e=u0(l,t,e,a),e!==-1)){var i=l[e];a=i.attachedListener;var u=i.cleanup;i=On(i.optionsOrUseCapture),j(this._fragmentFiber.child,!1,fy,t,a,i),l.splice(e,1),u!==null&&u()}};function fy(t,e,a,l){return F(t).removeEventListener(e,a,l),!1}function On(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function i0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function u0(t,e,a,l){if(t.length===0)return-1;l=i0(l);for(var i=0;i<t.length;i++){var u=t[i];if(u.type===e&&u.listener===a&&i0(u.optionsOrUseCapture)===l)return i}return-1}He.prototype.dispatchEvent=function(t){var e=R(this._fragmentFiber);if(e===null)return!0;e=F(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var u=a[i];l.addEventListener(u.type,u.attachedListener,On(u.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),a)for(i=0;i<a.length;i++)u=a[i],l.removeEventListener(u.type,u.attachedListener,On(u.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)},He.prototype.focus=function(t){j(this._fragmentFiber.child,!0,c0,t,void 0,void 0)};function c0(t,e){return t.tag===6?!1:(t=F(t),Ty(t,e))}He.prototype.focusLast=function(t){var e=[];j(this._fragmentFiber.child,!0,ds,e,void 0,void 0);for(var a=e.length-1;0<=a&&!c0(e[a],t);a--);};function ds(t,e){return e.push(t),!1}He.prototype.blur=function(){var t=R(this._fragmentFiber);t!==null&&(t=F(t),t=Ni(t).activeElement,t!==null&&j(this._fragmentFiber.child,!1,dy,t,void 0,void 0))};function dy(t,e){return t.tag===6?!1:(t=F(t),t===e||t.contains(e)?(e.blur(),!0):!1)}He.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),j(this._fragmentFiber.child,!1,my,t,void 0,void 0)};function my(t,e){return t.tag===6||(t=F(t),e.observe(t)),!1}He.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),j(this._fragmentFiber.child,!1,hy,t,void 0,void 0);for(var a=e=0;a<Pe.length;a++){var l=Pe[a];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):Pe[e++]=l}Pe.length=e}};function hy(t,e){return t.tag===6||(t=F(t),e.unobserve(t)),!1}var Pe=[],ms=!1;function gy(t,e,a){Pe.push({fragmentInstance:t,observer:e,instance:a}),ms||(ms=!0,Ey(function(){ms=!1;var l=Pe;Pe=[];for(var i=0;i<l.length;i++){var u=l[i];u.observer.unobserve(u.instance)}}))}He.prototype.getClientRects=function(){var t=[];return j(this._fragmentFiber.child,!1,py,t,void 0,void 0),t};function py(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=F(t),e.push.apply(e,t.getClientRects());return!1}He.prototype.getRootNode=function(t){var e=R(this._fragmentFiber);return e===null?this:F(e).getRootNode(t)},He.prototype.compareDocumentPosition=function(t){var e=R(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];j(this._fragmentFiber.child,!1,ds,a,void 0,void 0);var l=F(e);if(a.length===0){if(a=l,I(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=l=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=J(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=F(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=F(a[0]),i=F(a[a.length-1]);var u=I(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=e.compareDocumentPosition(t),f=i.compareDocumentPosition(t),m=c&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&u&&c&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||u&&i===t||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!u&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yy(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yy(t,e,a,l,i){var u=yl(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=i.ownerDocument,i===u||i===u.documentElement||i===u.body;t:{for(u=e,e=R(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===a)&&(e=st(a,u,mt),e===null?e=!1:(j(e,!0,rt,u,a),u=ot,ot=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=st(l,u,mt),e===null?e=!1:(j(e,!0,ct,u,l),u=ot,q=ot=null,e=u!==null)),e):!1}function o0(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}He.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var e=[];j(this._fragmentFiber.child,!1,ds,e,void 0,void 0);var a=t!==!1;if(e.length===0){var l=J(this._fragmentFiber);if(l=a?l[1]||l[0]||R(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=F(l),o0(t,a);return}if(l=F(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=a?e.length-1:0;l!==(a?-1:e.length);){var i=e[l];i.tag===6?(i=F(i),o0(i,a)):F(i).scrollIntoView(t),l+=a?-1:1}};function vy(t,e){return t=F(t),r0(t,e),!1}function r0(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function s0(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l];t.addEventListener(i.type,i.attachedListener,On(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){for(var c=0,f=0;f<Pe.length;f++){var m=Pe[f];(m.fragmentInstance!==e||m.observer!==u||m.instance!==t)&&(Pe[c++]=m)}Pe.length=c,u.observe(t)}),r0(t,e))}function by(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l];t.removeEventListener(i.type,i.attachedListener,On(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?gy(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function hs(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":hs(a),ou(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function jy(t,e,a,l){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Jn])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Qe(t.nextSibling),t===null)break}return null}function xy(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Qe(t.nextSibling),t===null))return null;return t}function f0(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Qe(t.nextSibling),t===null))return null;return t}function gs(t){return t.data==="$?"||t.data==="$~"}function ps(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Sy(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Qe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ys=null;function d0(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Qe(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function m0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Ty(t,e){function a(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return l}function Ey(t){Ph(function(){Ph(function(e){return t(e)})})}function h0(t,e,a){switch(e=Ni(a),t){case"html":if(t=e.documentElement,!t)throw Error(r(452));return t;case"head":if(t=e.head,!t)throw Error(r(453));return t;case"body":if(t=e.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function g0(t,e,a){for(var l in a){var i=a[l];a.hasOwnProperty(l)&&i!=null&&Rt(t,e,l,null,Pp,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===na&&(t.onclick=null),ou(t)}function vs(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ou(t)}var Ze=new Map,p0=new Set;function Mi(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ca=P.d;P.d={f:zy,r:wy,D:Ay,C:Oy,L:_y,m:Ny,X:Cy,S:My,M:Dy};function zy(){var t=Ca.f(),e=fc();return t||e}function wy(t){var e=Zl(t);e!==null&&e.tag===5&&e.type==="form"?vm(e):Ca.r(t)}var _n=typeof document>"u"?null:document;function y0(t,e,a){var l=_n;if(l&&typeof e=="string"&&e){var i=Be(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),p0.has(i)||(p0.add(i),t={rel:t,crossOrigin:a,href:e},l.querySelector(i)===null&&(e=l.createElement("link"),me(e,"link",t),le(e),l.head.appendChild(e)))}}function Ay(t){Ca.D(t),y0("dns-prefetch",t,null)}function Oy(t,e){Ca.C(t,e),y0("preconnect",t,e)}function _y(t,e,a){Ca.L(t,e,a);var l=_n;if(l&&t&&e){var i='link[rel="preload"][as="'+Be(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Be(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Be(a.imageSizes)+'"]')):i+='[href="'+Be(t)+'"]';var u=i;switch(e){case"style":u=Nn(t);break;case"script":u=Mn(t)}if(!(Ze.has(u)||(t=H({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Ze.set(u,t),l.querySelector(i)!==null||e==="style"&&l.querySelector(Ci(u))||e==="script"&&l.querySelector(Di(u))))){var c=l.createElement("link");me(c,"link",t),e==="style"&&(c[cu]=!0,c.onload=c.onerror=function(){Nf(c)}),le(c),l.head.appendChild(c)}}}function Ny(t,e){Ca.m(t,e);var a=_n;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Be(l)+'"][href="'+Be(t)+'"]',u=i;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Mn(t)}if(!Ze.has(u)&&(t=H({rel:"modulepreload",href:t},e),Ze.set(u,t),a.querySelector(i)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Di(u)))return}l=a.createElement("link"),me(l,"link",t),le(l),a.head.appendChild(l)}}}function My(t,e,a){Ca.S(t,e,a);var l=_n;if(l&&t){var i=Kl(l).hoistableStyles,u=Nn(t);e=e||"default";var c=i.get(u);if(!c){var f={loading:0,preload:null};if(c=l.querySelector(Ci(u)))f.loading=5;else{t=H({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Ze.get(u))&&bs(t,a);var m=c=l.createElement("link");le(m),me(m,"link",t),m._p=new Promise(function(b,E){m.onload=b,m.onerror=E}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,vc(c,e,l)}c={type:"stylesheet",instance:c,count:1,state:f},i.set(u,c)}}}function Cy(t,e){Ca.X(t,e);var a=_n;if(a&&t){var l=Kl(a).hoistableScripts,i=Mn(t),u=l.get(i);u||(u=a.querySelector(Di(i)),u||(t=H({src:t,async:!0},e),(e=Ze.get(i))&&js(t,e),u=a.createElement("script"),le(u),me(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(i,u))}}function Dy(t,e){Ca.M(t,e);var a=_n;if(a&&t){var l=Kl(a).hoistableScripts,i=Mn(t),u=l.get(i);u||(u=a.querySelector(Di(i)),u||(t=H({src:t,async:!0,type:"module"},e),(e=Ze.get(i))&&js(t,e),u=a.createElement("script"),le(u),me(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(i,u))}}function v0(t,e,a,l){var i=(i=Ua.current)?Mi(i):null;if(!i)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Nn(a.href),e=Kl(i).hoistableStyles,l=e.get(a),l||(l={type:"style",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Nn(a.href);var u=Kl(i).hoistableStyles,c=u.get(t);if(c||(i=i.ownerDocument||i,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,c),(u=i.querySelector(Ci(t)))?u._p||(c.instance=u,c.state.loading=5):(u=Ze.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ze.set(t,u)),Ry(i,t,u,c.state))),e&&l===null)throw Error(r(528,""));return c}if(e&&l!==null)throw Error(r(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Mn(a),e=Kl(i).hoistableScripts,l=e.get(a),l||(l={type:"script",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Nn(t){return'href="'+Be(t)+'"'}function Ci(t){return'link[rel="stylesheet"]['+t+"]"}function b0(t){return H({},t,{"data-precedence":t.precedence,precedence:null})}function Ry(t,e,a,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[cu]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[cu]=!0,e.onload=e.onerror=Nf.bind(null,e),me(e,"link",a),le(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function Mn(t){return'[src="'+Be(t)+'"]'}function Di(t){return"script[async]"+t}function j0(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Be(a.href)+'"]');if(l)return e.instance=l,le(l),l;var i=H({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),le(l),me(l,"style",i),vc(l,a.precedence,t),e.instance=l;case"stylesheet":i=Nn(a.href);var u=t.querySelector(Ci(i));if(u)return e.state.loading|=4,e.instance=u,le(u),u;l=b0(a),(i=Ze.get(i))&&bs(l,i),u=(t.ownerDocument||t).createElement("link"),le(u);var c=u;return c._p=new Promise(function(f,m){c.onload=f,c.onerror=m}),me(u,"link",l),e.state.loading|=4,vc(u,a.precedence,t),e.instance=u;case"script":return u=Mn(a.src),(i=t.querySelector(Di(u)))?(e.instance=i,le(i),i):(l=a,(i=Ze.get(u))&&(l=H({},a),js(l,i)),t=t.ownerDocument||t,i=t.createElement("script"),le(i),me(i,"link",l),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(r(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,vc(l,a.precedence,t));return e.instance}function vc(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=l.length?l[l.length-1]:null,u=i,c=0;c<l.length;c++){var f=l[c];if(f.dataset.precedence===e)u=f;else if(u!==i)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function bs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function js(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var bc=null;function x0(t,e,a){if(bc===null){var l=new Map,i=bc=new Map;i.set(a,l)}else i=bc,l=i.get(a),l||(l=new Map,i.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var u=a[i];if(!(u[Jn]||u[oe]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var c=u.getAttribute(e)||"";c=t+c;var f=l.get(c);f?f.push(u):l.set(c,[u])}}return l}function xs(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Uy(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function S0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function T0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function E0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function z0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=E0(e),t.suspenseyImages.push(e)),t=By.bind(t),e.decode().then(t,t))}function $y(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Nn(l.href),u=e.querySelector(Ci(i));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ri.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=u,le(u);return}u=e.ownerDocument||e,l=b0(l),(i=Ze.get(i))&&bs(l,i),u=u.createElement("link"),le(u);var c=u;c._p=new Promise(function(f,m){c.onload=f,c.onerror=m}),me(u,"link",l),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Ri.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var jc=0;function Hy(t,e){return t.stylesheets&&t.count===0&&Sc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&Sc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&jc===0&&(jc=62500*ey());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Sc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>jc?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(i)}}:null}function w0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Sc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Ri(){this.count--,w0(this)}function By(){this.imgCount--,w0(this)}var xc=null;function Sc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,xc=new Map,e.forEach(Yy,t),xc=null,Ri.call(t))}function Yy(t,e){if(!(e.state.loading&4)){var a=xc.get(t);if(a)var l=a.get(null);else{a=new Map,xc.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<i.length;u++){var c=i[u];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(a.set(c.dataset.precedence,c),l=c)}l&&a.set(null,l)}i=e.instance,c=i.getAttribute("data-precedence"),u=a.get(c)||l,u===l&&a.set(null,i),a.set(c,i),this.count++,l=Ri.bind(this),i.addEventListener("load",l),i.addEventListener("error",l),u?u.parentNode.insertBefore(i,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Cn={$$typeof:Nt,Provider:null,Consumer:null,_currentValue:ya,_currentValue2:ya,_threadCount:0};function Gy(t,e,a,l,i,u,c,f,m){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=to(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=to(0),this.hiddenUpdates=to(null),this.identifierPrefix=l,this.onUncaughtError=i,this.onCaughtError=u,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function A0(t,e,a,l,i,u,c,f,m,b,E,A){return t=new Gy(t,e,a,c,m,b,E,A,f),e=1,u===!0&&(e|=24),u=xe(3,null,null,e),t.current=u,u.stateNode=t,e=$o(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:a,cache:e},Go(u),t}function O0(t){return t?(t=ln,t):ln}function _0(t,e,a,l,i,u){i=O0(i),l.context===null?l.context=i:l.pendingContext=i,l=Za(e),l.payload={element:a},u=u===void 0?null:u,u!==null&&(l.callback=u),a=Ka(t,l,e),a!==null&&(ze(a,t,e),fi(a,t,e))}function N0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Ss(t,e){N0(t,e),(t=t.alternate)&&N0(t,e)}function M0(t){if(t.tag===13||t.tag===31){var e=xl(t,67108864);e!==null&&ze(e,t,67108864),Ss(t,67108864)}}function C0(t){if(t.tag===13||t.tag===31){var e=$e();e=eo(e);var a=xl(t,e);a!==null&&ze(a,t,e),Ss(t,e)}}var Dn=!0;function qy(t,e,a,l){var i=Q.T;Q.T=null;var u=P.p;try{P.p=2,Ts(t,e,a,l)}finally{P.p=u,Q.T=i}}function Ly(t,e,a,l){var i=Q.T;Q.T=null;var u=P.p;try{P.p=8,Ts(t,e,a,l)}finally{P.p=u,Q.T=i}}function Ts(t,e,a,l){if(Dn){var i=Es(l);if(i===null)ns(t,e,l,Tc,a),R0(t,l);else if(Vy(i,t,e,a,l))l.stopPropagation();else if(R0(t,l),e&4&&-1<Xy.indexOf(t)){for(;i!==null;){var u=Zl(i);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var c=pl(u.pendingLanes);if(c!==0){var f=u;for(f.pendingLanes|=2,f.entangledLanes|=2;c;){var m=1<<31-_e(c);f.entanglements[1]|=m,c&=~m}ha(u),(At&6)===0&&(oc=Ae()+500,Ai(0))}}break;case 31:case 13:f=xl(u,2),f!==null&&ze(f,u,2),fc(),Ss(u,2)}if(u=Es(l),u===null&&ns(t,e,l,Tc,a),u===i)break;i=u}i!==null&&l.stopPropagation()}else ns(t,e,l,null,a)}}function Es(t){return t=oo(t),zs(t)}var Tc=null;function zs(t){if(Tc=null,t=yl(t),t!==null){var e=x(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=O(e),t!==null)return t;t=null}else if(a===31){if(t=_(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Tc=t,null}function D0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(e1()){case vf:return 2;case bf:return 8;case au:case a1:return 32;case jf:return 268435456;default:return 32}default:return 32}}var ws=!1,il=null,ul=null,cl=null,Ui=new Map,$i=new Map,ol=[],Xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R0(t,e){switch(t){case"focusin":case"focusout":il=null;break;case"dragenter":case"dragleave":ul=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":Ui.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$i.delete(e.pointerId)}}function Hi(t,e,a,l,i,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:u,targetContainers:[i]},e!==null&&(e=Zl(e),e!==null&&M0(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function Vy(t,e,a,l,i){switch(e){case"focusin":return il=Hi(il,t,e,a,l,i),!0;case"dragenter":return ul=Hi(ul,t,e,a,l,i),!0;case"mouseover":return cl=Hi(cl,t,e,a,l,i),!0;case"pointerover":var u=i.pointerId;return Ui.set(u,Hi(Ui.get(u)||null,t,e,a,l,i)),!0;case"gotpointercapture":return u=i.pointerId,$i.set(u,Hi($i.get(u)||null,t,e,a,l,i)),!0}return!1}function U0(t){var e=yl(t.target);if(e!==null){var a=x(e);if(a!==null){if(e=a.tag,e===13){if(e=O(a),e!==null){t.blockedOn=e,Af(t.priority,function(){C0(a)});return}}else if(e===31){if(e=_(a),e!==null){t.blockedOn=e,Af(t.priority,function(){C0(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ec(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Es(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);co=l,a.target.dispatchEvent(l),co=null}else return e=Zl(a),e!==null&&M0(e),t.blockedOn=a,!1;e.shift()}return!0}function $0(t,e,a){Ec(t)&&a.delete(e)}function Qy(){ws=!1,il!==null&&Ec(il)&&(il=null),ul!==null&&Ec(ul)&&(ul=null),cl!==null&&Ec(cl)&&(cl=null),Ui.forEach($0),$i.forEach($0)}function zc(t,e){t.blockedOn===e&&(t.blockedOn=null,ws||(ws=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,Qy)))}var wc=null;function H0(t){wc!==t&&(wc=t,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){wc===t&&(wc=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],i=t[e+2];if(typeof l!="function"){if(zs(l||a)===null)continue;break}var u=Zl(a);u!==null&&(t.splice(e,3),e-=3,cr(u,{pending:!0,data:i,method:a.method,action:l},l,i))}}))}function Rn(t){function e(m){return zc(m,t)}il!==null&&zc(il,t),ul!==null&&zc(ul,t),cl!==null&&zc(cl,t),Ui.forEach(e),$i.forEach(e);for(var a=0;a<ol.length;a++){var l=ol[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ol.length&&(a=ol[0],a.blockedOn===null);)U0(a),a.blockedOn===null&&ol.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var i=a[l],u=a[l+1],c=i[je]||null;if(typeof u=="function")c||H0(a);else if(c){var f=null;if(u&&u.hasAttribute("formAction")){if(i=u,c=u[je]||null)f=c.formAction;else if(zs(i)!==null)continue}else f=c.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),H0(a)}}}function B0(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(c){return i=c})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function As(t){this._internalRoot=t}Ac.prototype.render=As.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(r(409));var a=e.current,l=$e();_0(a,l,t,e,null,null)},Ac.prototype.unmount=As.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;_0(t.current,2,null,t,null,null),fc(),e[Ql]=null}};function Ac(t){this._internalRoot=t}Ac.prototype.unstable_scheduleHydration=function(t){if(t){var e=wf();t={blockedOn:null,target:t,priority:e};for(var a=0;a<ol.length&&e!==0&&e<ol[a].priority;a++);ol.splice(a,0,t),a===0&&U0(t)}};var Y0=s.version;if(Y0!=="19.3.1")throw Error(r(527,Y0,"19.3.1"));P.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=U(e),t=t!==null?N(t):null,t=t===null?null:t.stateNode,t};var Zy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Oc.isDisabled&&Oc.supportsFiber)try{Qn=Oc.inject(Zy),Oe=Oc}catch{}}return Yi.createRoot=function(t,e){if(!h(t))throw Error(r(299));var a=!1,l="",i=Om,u=_m,c=Nm;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=A0(t,1,!1,null,null,a,l,null,i,u,c,B0),t[Ql]=e.current,ls(t),new As(e)},Yi.hydrateRoot=function(t,e,a){if(!h(t))throw Error(r(299));var l=!1,i="",u=Om,c=_m,f=Nm,m=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(c=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(m=a.formState)),e=A0(t,1,!0,e,a??null,l,i,m,u,c,f,B0),e.context=O0(null),a=e.current,l=$e(),l=eo(l),i=Za(l),i.callback=null,Ka(a,i,l),a=l,e.current.lanes=a,Kn(e,a),ha(e),t[Ql]=e.current,ls(t),new Ac(e)},Yi.version="19.3.1",Yi}var k0;function lv(){if(k0)return _s.exports;k0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(s){console.error(s)}}return n(),_s.exports=av(),_s.exports}var nv=lv(),St=ef();const we=Jy(St);var qt="-ms-",Zi="-moz-",Ot="-webkit-",xg="comm",qc="rule",af="decl",iv="@import",uv="@namespace",Sg="@keyframes",cv="@layer",Tg=Math.abs,lf=String.fromCharCode,Zs=Object.assign;function ov(n,s){return ae(n,0)^45?(((s<<2^ae(n,0))<<2^ae(n,1))<<2^ae(n,2))<<2^ae(n,3):0}function Eg(n){return n.trim()}function Da(n,s){return(n=s.exec(n))?n[0]:n}function ft(n,s,d){return n.replace(s,d)}function _c(n,s,d){return n.indexOf(s,d)}function ae(n,s){return n.charCodeAt(s)|0}function ql(n,s,d){return n.slice(s,d)}function ta(n){return n.length}function zg(n){return n.length}function Xi(n,s){return s.push(n),n}function rv(n,s){return n.map(s).join("")}function F0(n,s){return n.filter(function(d){return!Da(d,s)})}var Lc=1,Hn=1,wg=0,Ke=0,te=0,qn="";function Xc(n,s,d,r,h,x,O,_){return{value:n,root:s,parent:d,type:r,props:h,children:x,line:Lc,column:Hn,length:O,return:"",siblings:_}}function fl(n,s){return Zs(Xc("",null,null,"",null,null,0,n.siblings),n,{length:-n.length},s)}function Un(n){for(;n.root;)n=fl(n.root,{children:[n]});Xi(n,n.siblings)}function sv(){return te}function fv(){return te=Ke>0?ae(qn,--Ke):0,Hn--,te===10&&(Hn=1,Lc--),te}function ea(){return te=Ke<wg?ae(qn,Ke++):0,Hn++,te===10&&(Hn=1,Lc++),te}function ml(){return ae(qn,Ke)}function Nc(){return Ke}function Vc(n,s){return ql(qn,n,s)}function Ji(n){switch(n){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function dv(n){return Lc=Hn=1,wg=ta(qn=n),Ke=0,[]}function mv(n){return qn="",n}function Rs(n){return Eg(Vc(Ke-1,Ks(n===91?n+2:n===40?n+1:n)))}function hv(n){for(;(te=ml())&&te<33;)ea();return Ji(n)>2||Ji(te)>3?"":" "}function gv(n,s){for(;--s&&ea()&&!(te<48||te>102||te>57&&te<65||te>70&&te<97););return Vc(n,Nc()+(s<6&&ml()==32&&ea()==32))}function Ks(n){for(;ea();)switch(te){case n:return Ke;case 34:case 39:n!==34&&n!==39&&Ks(te);break;case 40:n===41&&Ks(n);break;case 92:ea();break}return Ke}function pv(n,s){for(;ea()&&n+te!==57;)if(n+te===84&&ml()===47)break;return"/*"+Vc(s,Ke-1)+"*"+lf(n===47?n:ea())}function yv(n){for(;!Ji(ml());)ea();return Vc(n,Ke)}function vv(n){return mv(Mc("",null,null,null,[""],n=dv(n),0,[0],n))}function Mc(n,s,d,r,h,x,O,_,z){for(var U=0,N=0,j=O,R=0,I=0,J=0,lt=1,F=1,ot=1,q=0,rt="",ct=h,mt=x,st=r,H=rt;F;)switch(J=q,q=ea()){case 40:if(J!=108&&ae(H,j-1)==58){_c(H+=ft(Rs(q),"&","&\f"),"&\f",Tg(U?_[U-1]:0))!=-1&&(ot=-1);break}case 34:case 39:case 91:H+=Rs(q);break;case 9:case 10:case 13:case 32:H+=hv(J);break;case 92:H+=gv(Nc()-1,7);continue;case 47:switch(ml()){case 42:case 47:Xi(bv(pv(ea(),Nc()),s,d,z),z),(Ji(J||1)==5||Ji(ml()||1)==5)&&ta(H)&&ql(H,-1,void 0)!==" "&&(H+=" ");break;default:H+="/"}break;case 123*lt:_[U++]=ta(H)*ot;case 125*lt:case 59:case 0:switch(q){case 0:case 125:F=0;case 59+N:ot==-1&&(H=ft(H,/\f/g,"")),I>0&&(ta(H)-j||lt===0&&J===47)&&Xi(I>32?I0(H+";",r,d,j-1,z):I0(ft(H," ","")+";",r,d,j-2,z),z);break;case 59:H+=";";default:if(Xi(st=W0(H,s,d,U,N,h,_,rt,ct=[],mt=[],j,x),x),q===123)if(N===0)Mc(H,s,st,st,ct,x,j,_,mt);else{switch(R){case 99:if(ae(H,3)===110)break;case 108:if(ae(H,2)===97)break;default:N=0;case 100:case 109:case 115:}N?Mc(n,st,st,r&&Xi(W0(n,st,st,0,0,h,_,rt,h,ct=[],j,mt),mt),h,mt,j,_,r?ct:mt):Mc(H,st,st,st,[""],mt,0,_,mt)}}U=N=I=0,lt=ot=1,rt=H="",j=O;break;case 58:j=1+ta(H),I=J;default:if(lt<1){if(q==123)--lt;else if(q==125&&lt++==0&&fv()==125)continue}switch(H+=lf(q),q*lt){case 38:ot=N>0?1:(H+="\f",-1);break;case 44:_[U++]=(ta(H)-1)*ot,ot=1;break;case 64:ml()===45&&(H+=Rs(ea())),R=ml(),N=j=ta(rt=H+=yv(Nc())),q++;break;case 45:J===45&&ta(H)==2&&(lt=0)}}return x}function W0(n,s,d,r,h,x,O,_,z,U,N,j){for(var R=h-1,I=h===0?x:[""],J=zg(I),lt=0,F=0,ot=0;lt<r;++lt)for(var q=0,rt=ql(n,R+1,R=Tg(F=O[lt])),ct=n;q<J;++q)(ct=Eg(F>0?I[q]+" "+rt:ft(rt,/&\f/g,I[q])))&&(z[ot++]=ct);return Xc(n,s,d,h===0?qc:_,z,U,N,j)}function bv(n,s,d,r){return Xc(n,s,d,xg,lf(sv()),ql(n,2,-2),0,r)}function I0(n,s,d,r,h){return Xc(n,s,d,af,ql(n,0,r),ql(n,r+1,-1),r,h)}function Ag(n,s,d){switch(ov(n,s)){case 5103:return Ot+"print-"+n+n;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ot+n+n;case 4855:return Ot+n.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+n;case 4789:return Zi+n+n;case 5349:case 4246:case 4810:case 6968:case 2756:return Ot+n+Zi+n+qt+n+n;case 5936:switch(ae(n,s+11)){case 114:return Ot+n+qt+ft(n,/[svh]\w+-[tblr]{2}/,"tb")+n;case 108:return Ot+n+qt+ft(n,/[svh]\w+-[tblr]{2}/,"tb-rl")+n;case 45:return Ot+n+qt+ft(n,/[svh]\w+-[tblr]{2}/,"lr")+n}case 6828:case 4268:case 2903:return Ot+n+qt+n+n;case 6165:return Ot+n+qt+"flex-"+n+n;case 5187:return Ot+n+ft(n,/(\w+).+(:[^]+)/,Ot+"box-$1$2"+qt+"flex-$1$2")+n;case 5443:return Ot+n+qt+"flex-item-"+ft(n,/flex-|-self/g,"")+(Da(n,/flex-|baseline/)?"":qt+"grid-row-"+ft(n,/flex-|-self/g,""))+n;case 4675:return Ot+n+qt+"flex-line-pack"+ft(n,/align-content|flex-|-self/g,"")+n;case 5548:return Ot+n+qt+ft(n,"shrink","negative")+n;case 5292:return Ot+n+qt+ft(n,"basis","preferred-size")+n;case 6060:return Ot+"box-"+ft(n,"-grow","")+Ot+n+qt+ft(n,"grow","positive")+n;case 4554:return Ot+ft(n,/([^-])(transform)/g,"$1"+Ot+"$2")+n;case 6187:return ft(ft(ft(n,/(zoom-|grab)/,Ot+"$1"),/(image-set)/,Ot+"$1"),n,"")+n;case 5495:case 3959:return ft(n,/(image-set\([^]*)/,Ot+"$1$`$1");case 4968:return ft(ft(n,/(.+:)(flex-)?(.*)/,Ot+"box-pack:$3"+qt+"flex-pack:$3"),/space-between/,"justify")+Ot+n+n;case 4200:if(!Da(n,/flex-|baseline/))return qt+"grid-column-align"+ql(n,s)+n;break;case 2592:case 3360:return qt+ft(n,"template-","")+n;case 4384:case 3616:return d&&d.some(function(r,h){return s=h,Da(r.props,/grid-\w+-end/)})?~_c(n+(d=d[s].value),"span",0)?n:qt+ft(n,"-start","")+n+qt+"grid-row-span:"+(~_c(d,"span",0)?Da(d,/\d+/):+Da(d,/\d+/)-+Da(n,/\d+/))+";":qt+ft(n,"-start","")+n;case 4896:case 4128:return d&&d.some(function(r){return Da(r.props,/grid-\w+-start/)})?n:qt+ft(ft(n,"-end","-span"),"span ","")+n;case 4095:case 3583:case 4068:case 2532:return ft(n,/(.+)-inline(.+)/,Ot+"$1$2")+n;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ta(n)-1-s>6)switch(ae(n,s+1)){case 109:if(ae(n,s+4)!==45)break;case 102:return ft(n,/(.+:)(.+)-([^]+)/,"$1"+Ot+"$2-$3$1"+Zi+(ae(n,s+3)==108?"$3":"$2-$3"))+n;case 115:return~_c(n,"stretch",0)?Ag(ft(n,"stretch","fill-available"),s,d)+n:n}break;case 5152:case 5920:return ft(n,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,h,x,O,_,z,U){return qt+h+":"+x+U+(O?qt+h+"-span:"+(_?z:+z-+x)+U:"")+n});case 4949:if(ae(n,s+6)===121)return ft(n,":",":"+Ot)+n;break;case 6444:switch(ae(n,ae(n,14)===45?18:11)){case 120:return ft(n,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ot+(ae(n,14)===45?"inline-":"")+"box$3$1"+Ot+"$2$3$1"+qt+"$2box$3")+n;case 100:return ft(n,":",":"+qt)+n}break;case 5719:case 2647:case 2135:case 3927:case 2391:return ft(n,"scroll-","scroll-snap-")+n}return n}function Uc(n,s){for(var d="",r=0;r<n.length;r++)d+=s(n[r],r,n,s)||"";return d}function jv(n,s,d,r){switch(n.type){case cv:if(n.children.length)break;case iv:case uv:case af:return n.return=n.return||n.value;case xg:return"";case Sg:return n.return=n.value+"{"+Uc(n.children,r)+"}";case qc:if(!ta(n.value=n.props.join(",")))return""}return ta(d=Uc(n.children,r))?n.return=n.value+"{"+d+"}":""}function xv(n){var s=zg(n);return function(d,r,h,x){for(var O="",_=0;_<s;_++)O+=n[_](d,r,h,x)||"";return O}}function Sv(n){return function(s){s.root||(s=s.return)&&n(s)}}function Tv(n,s,d,r){if(n.length>-1&&!n.return)switch(n.type){case af:n.return=Ag(n.value,n.length,d);return;case Sg:return Uc([fl(n,{value:ft(n.value,"@","@"+Ot)})],r);case qc:if(n.length)return rv(d=n.props,function(h){switch(Da(h,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Un(fl(n,{props:[ft(h,/:(read-\w+)/,":"+Zi+"$1")]})),Un(fl(n,{props:[h]})),Zs(n,{props:F0(d,r)});break;case"::placeholder":Un(fl(n,{props:[ft(h,/:(plac\w+)/,":"+Ot+"input-$1")]})),Un(fl(n,{props:[ft(h,/:(plac\w+)/,":"+Zi+"$1")]})),Un(fl(n,{props:[ft(h,/:(plac\w+)/,qt+"input-$1")]})),Un(fl(n,{props:[h]})),Zs(n,{props:F0(d,r)});break}return""})}}var $n={};function Ra(n,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${n} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Us,$s;const Bn=typeof process<"u"&&$n!==void 0&&($n.REACT_APP_SC_ATTR||$n.SC_ATTR)||"data-styled",Og="active",_g="data-styled-version",Qc="6.7.0",nf=`/*!sc*/
`,Ki=typeof window<"u"&&typeof document<"u";if(!we.createContext)throw Ra(19);function P0(n){if(typeof process<"u"&&$n!==void 0){const s=$n[n];if(s!==void 0&&s!=="")return s!=="false"}}const Ev=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:($s=(Us=P0("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Us!==void 0?Us:P0("SC_DISABLE_SPEEDY"))!==null&&$s!==void 0?$s:typeof process<"u"&&$n!==void 0&&!1),Ng="sc-keyframes-",zv={};let Cc=new Map,$c=new Map,Dc=1;const Vi=n=>{if(Cc.has(n))return Cc.get(n);for(;$c.has(Dc);)Dc++;const s=Dc++;return Cc.set(n,s),$c.set(s,n),s},wv=n=>$c.get(n),Av=(n,s)=>{Dc=s+1,Cc.set(n,s),$c.set(s,n)},uf=Object.freeze([]),Yn=Object.freeze({});function Mg(n,s,d=Yn){return n.theme!==d.theme&&n.theme||s||d.theme}const Ov=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,_v=/(^-|-$)/g;function Cg(n){return n.replace(Ov,"-").replace(_v,"")}const Nv=/(a)(d)/gi,tg=n=>String.fromCharCode(n+(n>25?39:97));function cf(n){let s,d="";for(s=Math.abs(n);s>52;s=s/52|0)d=tg(s%52)+d;return(tg(s%52)+d).replace(Nv,"$1-$2")}const Js=5381,Gl=(n,s)=>{let d=s.length;for(;d;)n=33*n^s.charCodeAt(--d);return n},Dg=n=>Gl(Js,n);function of(n){return cf(Dg(n)>>>0)}function Mv(n){return n.displayName||n.name||"Component"}function ks(n){return typeof n=="string"&&!0}function Cv(n){return ks(n)?`styled.${n}`:`Styled(${Mv(n)})`}const Rg=Symbol.for("react.memo"),Dv=Symbol.for("react.forward_ref"),Rv={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Uv={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Ug={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},$v={[Dv]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Rg]:Ug};function eg(n){return("type"in(s=n)&&s.type.$$typeof)===Rg?Ug:"$$typeof"in n?$v[n.$$typeof]:Rv;var s}const Hv=Object.defineProperty,Bv=Object.getOwnPropertyNames,Yv=Object.getOwnPropertySymbols,Gv=Object.getOwnPropertyDescriptor,qv=Object.getPrototypeOf,Lv=Object.prototype;function $g(n,s,d){if(typeof s!="string"){const r=qv(s);r&&r!==Lv&&$g(n,r,d);const h=Bv(s).concat(Yv(s)),x=eg(n),O=eg(s);for(let _=0;_<h.length;++_){const z=h[_];if(!(z in Uv||d&&d[z]||O&&z in O||x&&z in x)){const U=Gv(s,z);try{Hv(n,z,U)}catch{}}}}return n}function Ln(n){return typeof n=="function"}const Xv=Symbol.for("react.forward_ref");function Vv(n){return n!=null&&(typeof n=="object"||typeof n=="function")&&n.$$typeof===Xv&&(Fs(n)||n.styledComponentId===!0)}function Fs(n){const s=n.styledComponentId;return typeof s=="string"&&s.length>0}function Qi(n,s){return n&&s?n+" "+s:n||s||""}function Hc(n,s){return n.join("")}function ki(n){return n!==null&&typeof n=="object"&&n.constructor.name===Object.name&&!("props"in n&&n.$$typeof)}function Ws(n,s,d=!1){if(!d&&!ki(n)&&!Array.isArray(n))return s;if(Array.isArray(s))for(let r=0;r<s.length;r++)n[r]=Ws(n[r],s[r]);else if(ki(s))for(const r in s)n[r]=Ws(n[r],s[r]);return n}function rf(n,s){Object.defineProperty(n,"toString",{value:s})}const Qv=class{constructor(n){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=n,this._cGroup=0,this._cIndex=0}indexOfGroup(n){if(n===this._cGroup)return this._cIndex;let s=this._cIndex;if(n>this._cGroup)for(let d=this._cGroup;d<n;d++)s+=this.groupSizes[d];else for(let d=this._cGroup-1;d>=n;d--)s-=this.groupSizes[d];return this._cGroup=n,this._cIndex=s,s}insertRules(n,s){if(n>=this.groupSizes.length){const h=this.groupSizes,x=h.length;let O=x;for(;n>=O;)if(O<<=1,O<0)throw Ra(16,`${n}`);this.groupSizes=new Uint32Array(O),this.groupSizes.set(h),this.length=O;for(let _=x;_<O;_++)this.groupSizes[_]=0}let d=this.indexOfGroup(n+1),r=0;for(let h=0,x=s.length;h<x;h++)this.tag.insertRule(d,s[h])&&(this.groupSizes[n]++,d++,r++);r>0&&this._cGroup>n&&(this._cIndex+=r)}clearGroup(n){if(n<this.length){const s=this.groupSizes[n],d=this.indexOfGroup(n),r=d+s;this.groupSizes[n]=0;for(let h=d;h<r;h++)this.tag.deleteRule(d);s>0&&this._cGroup>n&&(this._cIndex-=s)}}getGroup(n){let s="";if(n>=this.length||this.groupSizes[n]===0)return s;const d=this.groupSizes[n],r=this.indexOfGroup(n),h=r+d;for(let x=r;x<h;x++)s+=this.tag.getRule(x)+nf;return s}},Zv=`style[${Bn}][${_g}="${Qc}"]`,Kv=new RegExp(`^${Bn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),ag=n=>typeof ShadowRoot<"u"&&n instanceof ShadowRoot||"host"in n&&n.nodeType===11,Is=n=>{if(!n)return document;if(ag(n))return n;if("getRootNode"in n){const s=n.getRootNode();if(ag(s))return s}return document},Jv=(n,s,d)=>{const r=d.split(",");let h;for(let x=0,O=r.length;x<O;x++)(h=r[x])&&n.registerName(s,h)},kv=(n,s)=>{var d;const r=((d=s.textContent)!==null&&d!==void 0?d:"").split(nf),h=[];for(let x=0,O=r.length;x<O;x++){const _=r[x].trim();if(!_)continue;const z=_.match(Kv);if(z){const U=0|parseInt(z[1],10),N=z[2];U!==0&&(Av(N,U),Jv(n,N,z[3]),n.getTag().insertRules(U,h)),h.length=0}else h.push(_)}},Hs=n=>{const d=Is(n.options.target).querySelectorAll(Zv);for(let r=0,h=d.length;r<h;r++){const x=d[r];x&&x.getAttribute(Bn)!==Og&&(kv(n,x),x.parentNode&&x.parentNode.removeChild(x))}};let Gi=!1;function Fv(){if(Gi!==!1)return Gi;if(typeof document<"u"){const n=document.head.querySelector('meta[property="csp-nonce"]');if(n)return Gi=n.nonce||n.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Gi=s.getAttribute("content")||void 0}return Gi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Hg=(n,s)=>{if(typeof document>"u")throw Ra(20);const d=document.head,r=n||d,h=document.createElement("style"),x=(z=>{const U=Array.from(z.querySelectorAll(`style[${Bn}]`));return U[U.length-1]})(r),O=x!==void 0?x.nextSibling:null;h.setAttribute(Bn,Og),h.setAttribute(_g,Qc);const _=s||Fv();return _&&h.setAttribute("nonce",_),r.insertBefore(h,O),h},Wv=class{constructor(n,s){this.element=Hg(n,s),this.element.appendChild(document.createTextNode("")),this.sheet=(d=>{var r;if(d.sheet)return d.sheet;const h=(r=d.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let x=0,O=h.length;x<O;x++){const _=h[x];if(_.ownerNode===d)return _}throw Ra(17)})(this.element),this.length=0}insertRule(n,s){try{return this.sheet.insertRule(s,n),this.length++,!0}catch{return!1}}deleteRule(n){this.sheet.deleteRule(n),this.length--}getRule(n){const s=this.sheet.cssRules[n];return s&&s.cssText?s.cssText:""}},Iv=class{constructor(n,s){this.element=Hg(n,s),this.nodes=this.element.childNodes,this.length=0}insertRule(n,s){if(n<=this.length&&n>=0){const d=document.createTextNode(s);return this.element.insertBefore(d,this.nodes[n]||null),this.length++,!0}return!1}deleteRule(n){this.element.removeChild(this.nodes[n]),this.length--}getRule(n){return n<this.length?this.nodes[n].textContent:""}};let lg=Ki;const Pv={isServer:!Ki,useCSSOMInjection:!Ev};class Wi{static registerId(s){return Vi(s)}constructor(s=Yn,d={},r){this.options=Object.assign(Object.assign({},Pv),s),this.gs=d,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!s.isServer,!this.server&&Ki&&lg&&(lg=!1,Hs(this)),rf(this,()=>(h=>{const x=h.getTag(),{length:O}=x;let _="";for(let z=0;z<O;z++){const U=wv(z);if(U===void 0)continue;const N=h.names.get(U);if(N===void 0||!N.size)continue;const j=x.getGroup(z);if(j.length===0)continue;const R=Bn+".g"+z+'[id="'+U+'"]';let I="";for(const J of N)J.length>0&&(I+=J+",");_+=j+R+'{content:"'+I+'"}'+nf}return _})(this))}rehydrate(){!this.server&&Ki&&Hs(this)}reconstructWithOptions(s,d=!0){const r=new Wi(Object.assign(Object.assign({},this.options),s),this.gs,d&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ki&&s.target!==this.options.target&&Is(this.options.target)!==Is(s.target)&&Hs(r),r}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:d,target:r,nonce:h})=>d?new Wv(r,h):new Iv(r,h))(this.options),new Qv(s)));var s}hasNameForId(s,d){var r,h;return(h=(r=this.names.get(s))===null||r===void 0?void 0:r.has(d))!==null&&h!==void 0&&h}registerName(s,d){Vi(s),s.startsWith(Ng)&&this.keyframeIds.add(s);const r=this.names.get(s);r?r.add(d):this.names.set(s,new Set([d]))}insertRules(s,d,r){this.registerName(s,d),this.getTag().insertRules(Vi(s),r)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Vi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Bg=new WeakSet,t2=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function e2(n,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||t2.has(n)||n.startsWith("--")?String(s).trim():s+"px"}const Yl=47;function ng(n){if(n.charCodeAt(0)===45&&n.charCodeAt(1)===45)return n;let s="";for(let d=0;d<n.length;d++){const r=n.charCodeAt(d);s+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):n[d]}return s.startsWith("ms-")?"-"+s:s}const Yg=Symbol.for("sc-keyframes");function a2(n){return typeof n=="object"&&n!==null&&Yg in n}function Gg(n){return Ln(n)&&!(n.prototype&&n.prototype.isReactComponent)}const qg=n=>n==null||n===!1||n==="",l2=Symbol.for("react.client.reference");function ig(n){return n.$$typeof===l2}function Lg(n,s){for(const d in n){const r=n[d];n.hasOwnProperty(d)&&!qg(r)&&(Array.isArray(r)&&Bg.has(r)||Ln(r)?s.push(ng(d)+":",r,";"):ki(r)?(s.push(d+" {"),Lg(r,s),s.push("}")):s.push(ng(d)+": "+e2(d,r)+";"))}}function hl(n,s,d,r,h=[]){if(qg(n))return h;if(typeof n=="string")return h.push(n),h;if(typeof n=="function"){if(ig(n))return h;if(Fs(n))return h.push(`.${n.styledComponentId}`),h;if(Gg(n)&&s){const x=n(s);return hl(x,s,d,r,h)}return h.push(n),h}if(Array.isArray(n)){for(let x=0;x<n.length;x++)hl(n[x],s,d,r,h);return h}if(typeof n=="object"){if(ig(n))return h;if(Fs(n))return h.push(`.${n.styledComponentId}`),h;if(a2(n))return d?(n.inject(d,r),h.push(n.getName(r))):h.push(n),h;if(ki(n))return n.toString!==Object.prototype.toString?(h.push(n.toString()),h):(Lg(n,h),h)}return h.push(n.toString()),h}const n2=Dg(Qc);class i2{constructor(s,d,r){this.rules=s,this.componentId=d,this.baseHash=Gl(n2,d),this.baseStyle=r,Wi.registerId(d)}generateAndInjectStyles(s,d,r){let h=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,d,r):"";{let x="";for(let O=0;O<this.rules.length;O++){const _=this.rules[O];if(typeof _=="string")x+=_;else if(_)if(Gg(_)){const z=_(s);typeof z=="string"?x+=z:z!=null&&z!==!1&&(x+=Hc(hl(z,s,d,r)))}else x+=Hc(hl(_,s,d,r))}if(x){this.dynamicNameCache||(this.dynamicNameCache=new Map);const O=r.hash?r.hash+x:x;let _=this.dynamicNameCache.get(O);if(!_){if(_=cf(Gl(Gl(this.baseHash,r.hash),x)>>>0),this.dynamicNameCache.size>=200){const z=this.dynamicNameCache.keys().next().value;z!==void 0&&this.dynamicNameCache.delete(z)}this.dynamicNameCache.set(O,_)}if(!d.hasNameForId(this.componentId,_)){const z=r(x,"."+_,void 0,this.componentId);d.insertRules(this.componentId,_,z)}h=Qi(h,_)}}return h}}const u2=/&/g;function Xg(n,s){let d=0;for(;--s>=0&&n.charCodeAt(s)===92;)d++;return!(1&~d)}function Bs(n){const s=n.length;let d="",r=0,h=0,x=0,O=!1,_=!1;for(let z=0;z<s;z++){const U=n.charCodeAt(z);if(x!==0||O||U!==Yl||n.charCodeAt(z+1)!==42)if(O)U===42&&n.charCodeAt(z+1)===Yl&&(O=!1,z++);else if(U!==34&&U!==39||Xg(n,z)){if(x===0)if(U===123)h++;else if(U===125){if(h--,h<0){_=!0;let N=z+1;for(;N<s;){const j=n.charCodeAt(N);if(j===59||j===10)break;N++}N<s&&n.charCodeAt(N)===59&&N++,h=0,z=N-1,r=N;continue}h===0&&(d+=n.substring(r,z+1),r=z+1)}else U===59&&h===0&&(d+=n.substring(r,z+1),r=z+1)}else x===0?x=U:x===U&&(x=0);else O=!0,z++}return _||h!==0||x!==0?(r<s&&h===0&&x===0&&(d+=n.substring(r)),d):n}function Vg(n,s){const d=s+" ",r=","+d;for(let h=0;h<n.length;h++){const x=n[h];if(x.type==="rule"){x.value=(d+x.value).replaceAll(",",r);const O=x.props,_=[];for(let z=0;z<O.length;z++)_[z]=d+O[z];x.props=_}Array.isArray(x.children)&&x.type!=="@keyframes"&&Vg(x.children,s)}return n}function c2({options:n=Yn,plugins:s=uf}=Yn){let d,r,h;const x=(R,I,J)=>J.startsWith(r)&&J.endsWith(r)&&J.replaceAll(r,"").length>0?`.${d}`:R,O=s.slice();O.push(R=>{R.type===qc&&R.value.includes("&")&&(h||(h=new RegExp(`\\${r}\\b`,"g")),R.props[0]=R.props[0].replace(u2,r).replace(h,x))}),n.prefix&&O.push(Tv),O.push(jv);let _=[];const z=xv(O.concat(Sv(R=>_.push(R)))),U=(R,I="",J="",lt="&")=>{d=lt,r=I,h=void 0;const F=(function(q){const rt=q.indexOf("//")!==-1,ct=q.indexOf("}")!==-1;if(!rt&&!ct)return q;if(!rt)return Bs(q);const mt=q.length;let st="",H=0,L=0,et=0,xt=0,_t=0,wt=!1;for(;L<mt;){const Tt=q.charCodeAt(L);if(Tt!==34&&Tt!==39||Xg(q,L))if(et===0)if(Tt===Yl&&L+1<mt&&q.charCodeAt(L+1)===42){for(L+=2;L+1<mt&&(q.charCodeAt(L)!==42||q.charCodeAt(L+1)!==Yl);)L++;L+=2}else if(Tt!==40)if(Tt!==41)if(xt>0)L++;else if(Tt===42&&L+1<mt&&q.charCodeAt(L+1)===Yl)st+=q.substring(H,L),L+=2,H=L,wt=!0;else if(Tt===Yl&&L+1<mt&&q.charCodeAt(L+1)===Yl){for(st+=q.substring(H,L);L<mt&&q.charCodeAt(L)!==10;)L++;H=L,wt=!0}else Tt===123?_t++:Tt===125&&_t--,L++;else xt>0&&xt--,L++;else xt++,L++;else L++;else et===0?et=Tt:et===Tt&&(et=0),L++}return wt?(H<mt&&(st+=q.substring(H)),_t===0?st:Bs(st)):_t===0?q:Bs(q)})(R);let ot=vv(J||I?J+" "+I+" { "+F+" }":F);return n.namespace&&(ot=Vg(ot,n.namespace)),_=[],Uc(ot,z),_},N=n;let j=Js;for(let R=0;R<s.length;R++){if(!s[R].name)throw Ra(15);j=Gl(j,s[R].name)}return N!=null&&N.namespace&&(j=Gl(j,N.namespace)),N!=null&&N.prefix&&(j=Gl(j,"p")),U.hash=j!==Js?j.toString():"",U}const o2=new Wi,Ps=c2(),Qg=we.createContext({shouldForwardProp:void 0,styleSheet:o2,stylis:Ps,stylisPlugins:void 0});Qg.Consumer;function Zg(){return we.useContext(Qg)}const Fi=we.createContext(void 0);Fi.Consumer;function r2(n){const s=we.useContext(Fi),d=we.useMemo(()=>(function(r,h){if(!r)throw Ra(14);if(Ln(r))return r(h);if(Array.isArray(r)||typeof r!="object")throw Ra(8);return h?Object.assign(Object.assign({},h),r):r})(n.theme,s),[n.theme,s]);return n.children?we.createElement(Fi.Provider,{value:d},n.children):null}const Ys={};function s2(n,s){const d=typeof n!="string"?"sc":Cg(n);Ys[d]=(Ys[d]||0)+1;const r=d+"-"+of(Qc+d+Ys[d]);return s?s+"-"+r:r}function f2(n,s,d){const r=Vv(n),h=n,x=!ks(n),{attrs:O=uf,componentId:_=s2(s.displayName,s.parentComponentId),displayName:z=Cv(n)}=s,U=s.displayName&&s.componentId?Cg(s.displayName)+"-"+s.componentId:s.componentId||_,N=r&&h.attrs?h.attrs.concat(O).filter(Boolean):O;let{shouldForwardProp:j}=s;if(r&&h.shouldForwardProp){const lt=h.shouldForwardProp;if(s.shouldForwardProp){const F=s.shouldForwardProp;j=(ot,q)=>lt(ot,q)&&F(ot,q)}else j=lt}const R=new i2(d,U,r?h.componentStyle:void 0);function I(lt,F){return(function(ot,q,rt){const{attrs:ct,componentStyle:mt,defaultProps:st,foldedComponentIds:H,styledComponentId:L,target:et}=ot,xt=we.useContext(Fi),_t=Zg(),wt=ot.shouldForwardProp||_t.shouldForwardProp,Tt=Mg(q,xt,st)||Yn,[Vt,Nt]=(function(Gt,kt,at){const g=Object.assign(Object.assign({},kt),{className:void 0,theme:at});let M=null;const V=Gt.length>1;for(let B=0;B<Gt.length;B++){const k=Gt[B],ht=Ln(k)?k(V?Object.assign({},g):g):k;for(const nt in ht)nt==="className"?g.className=Qi(g.className,ht[nt]):nt==="style"?g.style=Object.assign(Object.assign({},g.style),ht[nt]):ht[nt]===void 0?nt in g&&(g[nt]!==void 0&&(M||(M=[])).push(nt),g[nt]=void 0):g[nt]=ht[nt]}return"className"in kt&&typeof kt.className=="string"&&(g.className=Qi(g.className,kt.className)),[g,M]})(ct,q,Tt),D=mt.generateAndInjectStyles(Vt,_t.styleSheet,_t.stylis),Y=Vt.as||et,K=ks(Y),gt=(function(Gt,kt,at,g,M,V){const B={};for(const k in Gt)k[0]==="$"||k==="as"||k==="theme"&&Gt.theme===at||(k==="forwardedAs"?Gt.forwardedAs!==void 0&&(B.as=Gt.forwardedAs):Gt[k]===void 0?k==="className"||M||V!==null&&V.indexOf(k)!==-1||g&&!g(k,kt)||(B[k]=void 0):g&&!g(k,kt)||(B[k]=Gt[k]));return B})(Vt,Y,Tt,wt,K,Nt);let pt=Qi(H,L);return D&&(pt+=" "+D),Vt.className&&(pt+=" "+Vt.className),gt[K&&Y.includes("-")?"class":"className"]=pt,rt&&(gt.ref=rt),St.createElement(Y,gt)})(J,lt,F)}I.displayName=z;let J=we.forwardRef(I);return J.attrs=N,J.componentStyle=R,J.displayName=z,J.shouldForwardProp=j,J.foldedComponentIds=r?Qi(h.foldedComponentIds,h.styledComponentId):"",J.styledComponentId=U,J.target=r?h.target:n,Object.defineProperty(J,"defaultProps",{get(){return this._foldedDefaultProps},set(lt){this._foldedDefaultProps=r?(function(F,...ot){for(const q of ot)Ws(F,q,!0);return F})({},h.defaultProps,lt):lt}}),rf(J,()=>`.${J.styledComponentId}`),x&&$g(J,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),J}var d2=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ug(n,s){const d=[n[0]];for(let r=0,h=s.length;r<h;r+=1)d.push(s[r],n[r+1]);return d}const cg=n=>(Bg.add(n),n);function sf(n,...s){if(Ln(n)||ki(n))return cg(hl(ug(uf,[n,...s])));const d=n;return s.length===0&&d.length===1&&typeof d[0]=="string"?hl(d):cg(hl(ug(d,s)))}function tf(n,s,d=Yn){if(!s)throw Ra(1,s);const r=(h,...x)=>n(s,d,sf(h,...x));return r.attrs=h=>tf(n,s,Object.assign(Object.assign({},d),{attrs:Array.prototype.concat(d.attrs,h).filter(Boolean)})),r.withConfig=h=>tf(n,s,Object.assign(Object.assign({},d),h)),r}const Kg=n=>tf(f2,n),C=Kg;d2.forEach(n=>{C[n]=Kg(n)});const qi=new WeakMap;class m2{constructor(s,d){this.rules=s,this.componentId=d,this.isStatic=(function(r){for(let h=0;h<r.length;h+=1)if(Ln(r[h]))return!1;return!0})(s),Wi.registerId(this.componentId)}removeStyles(s,d){var r;(function(h,x,O){const _=qi.get(h),z=_==null?void 0:_.get(x);_!==void 0&&z!==void 0&&(z.delete(O),z.size===0&&_.delete(x))})(d,this.componentId,s),this.rebuildGroup(d,(r=qi.get(d))===null||r===void 0?void 0:r.get(this.componentId))}renderStyles(s,d,r,h){const x=this.componentId;if(this.isStatic){if(r.hasNameForId(x,x+s))(function(U,N,j){var R,I;return(I=(R=qi.get(U))===null||R===void 0?void 0:R.get(N))===null||I===void 0?void 0:I.get(j)})(r,x,s)===void 0&&this.computeRules(s,d,r,h);else{const U=this.computeRules(s,d,r,h);r.insertRules(x,U.name,U.rules)}return}const O=this.buildEntry(s,d,r,h),_=this.entriesFor(r),z=_.get(s);if(_.set(s,O),r.server&&!z)r.insertRules(x,O.name,O.rules);else{if(!r.server&&z){const U=z.rules,N=O.rules;if(U.length===N.length){let j=!0;for(let R=0;R<U.length;R++)if(U[R]!==N[R]){j=!1;break}if(j)return}}this.rebuildGroup(r,_)}}buildEntry(s,d,r,h){const x=Hc(hl(this.rules,d,r,h));return{name:this.componentId+s,rules:h(x,"")}}computeRules(s,d,r,h){const x=this.buildEntry(s,d,r,h);return this.entriesFor(r).set(s,x),x}entriesFor(s){let d=qi.get(s);d===void 0&&(d=new Map,qi.set(s,d));let r=d.get(this.componentId);return r===void 0&&(r=new Map,d.set(this.componentId,r)),r}rebuildGroup(s,d){if(s.clearRules(this.componentId),d!==void 0)for(const r of d.values())s.insertRules(this.componentId,r.name,r.rules)}}function ff(n,...s){const d=sf(n,...s),r=`sc-global-${of(JSON.stringify(d))}`,h=new m2(d,r),x=_=>{const z=Zg(),U=we.useContext(Fi);let N;{const j=we.useRef(null);j.current!==null&&j.current.sheet===z.styleSheet||(j.current={instance:z.styleSheet.allocateGSInstance(r),sheet:z.styleSheet}),N=j.current.instance}return z.styleSheet.server&&O(N,_,z.styleSheet,U,z.stylis),we.useLayoutEffect(()=>{z.styleSheet.server||O(N,_,z.styleSheet,U,z.stylis)},h.isStatic?[N,z.styleSheet,h]:[N,_,z.styleSheet,U,z.stylis,h]),we.useLayoutEffect(()=>()=>{z.styleSheet.server||h.removeStyles(N,z.styleSheet)},[N,z.styleSheet,h]),null};function O(_,z,U,N,j){if(h.isStatic)h.renderStyles(_,zv,U,j);else{const R=Object.assign(Object.assign({},z),{theme:Mg(z,N,x.defaultProps)});h.renderStyles(_,R,U,j)}}return we.memo(x)}var Jg;class h2{constructor(s,d){this[Jg]=!0,this.inject=(r,h=Ps)=>{const x=this.getName(h);if(!r.hasNameForId(this.id,x)){const O=h(this.rules,x,"@keyframes");r.insertRules(this.id,x,O)}},this.name=s,this.id=Ng+s,this.rules=d,Vi(this.id),rf(this,()=>{throw Ra(12,String(this.name))})}getName(s=Ps){return s.hash?this.name+cf(+s.hash>>>0):this.name}}function Ii(n,...s){const d=Hc(sf(n,...s)),r=of(d);return new h2(r,d)}Jg=Yg;const g2={darkBg:"#050505",lightBg:"#FFFFFF",colors:{primary:"#E6007A",secondary:"#01FFFF",success:"#28A745",danger:"#DC3545",white:"#FFFFFF",black:"#050505",grey:"#CED4DA",lightGrey:"#6C757D",darkGrey:"#12161E"},jam:{color:{background:"#050505",surface:"#0B0E14",panel:"#12161F",raised:"#181E2A",media:"#090C14",ink:"#000000",text:"#E6EAF4",heading:"#FFFFFF",muted:"#9099A8",line:"rgb(255 255 255 / .12)",brandGray:"#384354",magenta:"#E6007A",magentaHover:"#FF1491",magentaDM:"#F42593",cyan:"#01FFFF"},font:{display:"'Unbounded', sans-serif",body:"'Roboto', system-ui, sans-serif"},type:{hero:"clamp(2.4rem, 5.5vw, 4.75rem)",section:"clamp(1.85rem, 3.4vw, 3rem)",card:"clamp(1.2rem, 1.6vw, 1.45rem)",lead:"clamp(1.0625rem, 1.45vw, 1.3rem)",body:"1rem",small:"0.875rem"},space:{1:"4px",2:"8px",3:"12px",4:"16px",6:"24px",8:"32px",12:"48px",16:"64px",24:"96px"},layout:{max:"1280px",gutter:"clamp(20px, 5.56vw, 80px)",gap:"clamp(20px, 2.23vw, 32px)",section:"clamp(64px, 8vw, 116px)",reading:"60ch"},breakpoint:{compact:"480px",small:"768px",hero:"1024px"},radius:{none:"0",control:"4px",panel:"6px"},border:{hairline:"1px solid rgb(255 255 255 / .12)",active:"3px solid #E6007A"},shadow:{raised:"0 8px 24px rgb(0 0 0 / .4)",overlay:"0 24px 48px rgb(0 0 0 / .55)",sunken:"inset 0 1px 4px rgb(0 0 0 / .35)",mediaGlow:"0 0 36px rgb(1 255 255 / .14)",magentaGlow:"0 0 36px rgb(230 0 122 / .24)"},motion:{fast:"160ms",panel:"280ms",ease:"cubic-bezier(.16, 1, .3, 1)"},gradient:{media:"radial-gradient(ellipse at 70% 20%, rgb(230 0 122 / .14), transparent 58%), radial-gradient(ellipse at 15% 80%, rgb(1 255 255 / .09), transparent 55%), #090C14"}}},p2=ff`
  *, *::before, *::after { box-sizing: border-box; }

  html {
    color-scheme: dark;
    background: ${({theme:n})=>n.jam.color.background};
    scroll-behavior: smooth;
    scroll-padding-top: ${({theme:n})=>n.jam.space[6]};
  }

  body {
    margin: 0;
    background: ${({theme:n})=>n.jam.color.background};
    color: ${({theme:n})=>n.jam.color.text};
    font-family: ${({theme:n})=>n.jam.font.body};
    font-size: ${({theme:n})=>n.jam.type.body};
    font-weight: 400;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  button, input, select, textarea { font: inherit; }
  button, summary { -webkit-tap-highlight-color: transparent; }
  button { color: inherit; }
  img, svg, video { max-width: 100%; }
  iframe { border: 0; }

  h1, h2, h3, h4, p { margin-top: 0; }
  h1, h2, h3, h4 { color: ${({theme:n})=>n.jam.color.heading}; }
  h1, h2 { font-family: ${({theme:n})=>n.jam.font.display}; }
  h1 {
    font-size: ${({theme:n})=>n.jam.type.hero};
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -.03em;
  }
  h2 {
    font-size: ${({theme:n})=>n.jam.type.section};
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -.03em;
    margin-bottom: ${({theme:n})=>n.jam.space[6]};
  }
  h3 {
    font-size: ${({theme:n})=>n.jam.type.card};
    font-weight: 600;
    line-height: 1.3;
  }
  p { margin-bottom: ${({theme:n})=>n.jam.space[4]}; }

  a {
    color: ${({theme:n})=>n.jam.color.cyan};
    text-underline-offset: .24em;
  }
  a:hover { color: ${({theme:n})=>n.jam.color.heading}; }
  a, button, summary {
    transition:
      color ${({theme:n})=>n.jam.motion.fast} ease,
      background-color ${({theme:n})=>n.jam.motion.fast} ease,
      border-color ${({theme:n})=>n.jam.motion.fast} ease,
      box-shadow ${({theme:n})=>n.jam.motion.fast} ease,
      transform ${({theme:n})=>n.jam.motion.fast} ${({theme:n})=>n.jam.motion.ease};
  }
  :where(a, button, summary, input, select, textarea):focus-visible {
    outline: 2px solid ${({theme:n})=>n.jam.color.cyan};
    outline-offset: ${({theme:n})=>n.jam.space[1]};
  }
  ::selection {
    color: ${({theme:n})=>n.jam.color.background};
    background: ${({theme:n})=>n.jam.color.cyan};
  }

  .jam-container {
    width: calc(100% - 2 * ${({theme:n})=>n.jam.layout.gutter});
    max-width: ${({theme:n})=>n.jam.layout.max};
    margin-inline: auto;
  }
  .jam-copy { max-width: ${({theme:n})=>n.jam.layout.reading}; }
  .jam-label {
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 0.72rem;
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  .jam-muted { color: ${({theme:n})=>n.jam.color.muted}; }
  .jam-action {
    display: inline-flex;
    min-height: 50px;
    padding: 13px 24px;
    align-items: center;
    justify-content: center;
    gap: ${({theme:n})=>n.jam.space[2]};
    border: 1px solid transparent;
    border-radius: ${({theme:n})=>n.jam.radius.control};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    line-height: 1.4;
    text-decoration: none;
    cursor: pointer;
  }
  .jam-action-primary {
    color: ${({theme:n})=>n.jam.color.heading};
    background: ${({theme:n})=>n.jam.color.magenta};
  }
  .jam-action-primary:hover {
    color: ${({theme:n})=>n.jam.color.heading};
    background: ${({theme:n})=>n.jam.color.magentaHover};
    box-shadow: ${({theme:n})=>n.jam.shadow.magentaGlow};
    transform: translateY(-1px);
    text-decoration: none;
  }
  .jam-action-secondary {
    color: ${({theme:n})=>n.jam.color.heading};
    background: rgb(255 255 255 / .03);
    border-color: rgb(255 255 255 / .22);
  }
  .jam-action-secondary:hover {
    color: ${({theme:n})=>n.jam.color.cyan};
    background: rgb(1 255 255 / .06);
    border-color: ${({theme:n})=>n.jam.color.cyan};
    transform: translateY(-1px);
    text-decoration: none;
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    h1 { line-height: 1.08; }
    .jam-label { font-size: .6875rem; letter-spacing: 0.14em; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .jam-page *, .jam-page *::before, .jam-page *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`,y2=C.div.attrs({className:"jam-page"})`
  min-height: 100vh;
  background: ${({theme:n})=>n.jam.color.background};
  color: ${({theme:n})=>n.jam.color.text};
  overflow-x: clip;

  p { max-width: ${({theme:n})=>n.jam.layout.reading}; }
  .muted {
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: ${({theme:n})=>n.jam.type.small};
  }
`,pa=C.div.attrs({className:"jam-container"})``,Xn=C.section`
  position: relative;
  padding-block: ${({theme:n})=>n.jam.layout.section};
  scroll-margin-top: ${({theme:n})=>n.jam.space[6]};

  details {
    margin-top: ${({theme:n})=>n.jam.space[8]};
    border-top: ${({theme:n})=>n.jam.border.hairline};
    padding-top: ${({theme:n})=>n.jam.space[4]};
  }
  summary {
    min-height: 44px;
    cursor: pointer;
    color: ${({theme:n})=>n.jam.color.cyan};
  }
  details p { margin-top: ${({theme:n})=>n.jam.space[4]}; }
`,df=C(Xn)`
  background: ${({theme:n})=>n.jam.color.surface};
  border-block: ${({theme:n})=>n.jam.border.hairline};
`,v2=C.p.attrs({className:"jam-label"})`
  color: ${({theme:n})=>n.jam.color.muted};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,Ll=C(v2)`
  display: inline-flex;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  color: ${({theme:n})=>n.jam.color.cyan};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,gl=C.p`
  max-width: 54ch;
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.lead};
  line-height: 1.55;
`,Bc=C.span.withConfig({shouldForwardProp:n=>n!=="tone"}).attrs({"aria-hidden":!0})`
  display: inline-block;
  flex: 0 0 22px;
  width: 22px;
  height: 8px;
  background: ${({theme:n,tone:s})=>n.jam.color[s]};
  transform: skewX(32deg);
`,Gn=C.a.attrs(({$variant:n="primary"})=>({className:`jam-action jam-action-${n}`}))``,ga=C.a`
  font-size: ${({theme:n})=>n.jam.type.small};
  line-height: 1.43;
`,b2=C.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.layout.gap};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;C.ul`
  list-style: none;
  padding: 0;
  margin: ${({theme:n})=>n.jam.space[6]} 0;

  li {
    margin-bottom: ${({theme:n})=>n.jam.space[3]};
    font-size: ${({theme:n})=>n.jam.type.body};
    line-height: 1.6;
  }
  span { color: ${({theme:n})=>n.jam.color.muted}; }
`;function Xt({children:n,delay:s=0}){const d=St.useRef(null),[r,h]=St.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return St.useEffect(()=>{if(r||!d.current||typeof IntersectionObserver>"u"){h(!0);return}const x=new IntersectionObserver(O=>{O.some(_=>_.isIntersecting)&&(h(!0),x.disconnect())},{rootMargin:"0px 0px -8% 0px",threshold:.05});return x.observe(d.current),()=>x.disconnect()},[r]),o.jsx(j2,{ref:d,$shown:r,$delay:s,children:n})}const j2=C.div`
  opacity: ${({$shown:n})=>n?1:0};
  transform: ${({$shown:n})=>n?"none":"translateY(22px)"};
  transition:
    opacity 620ms ${({theme:n})=>n.jam.motion.ease} ${({$delay:n})=>n}ms,
    transform 680ms ${({theme:n})=>n.jam.motion.ease} ${({$delay:n})=>n}ms;
`,x2=Ii`
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
`;function S2({items:n}){const s=[...n,...n];return o.jsx(T2,{"aria-hidden":"true",children:o.jsx(E2,{children:s.map((d,r)=>o.jsxs("span",{children:[d,o.jsx("i",{"aria-hidden":"true",children:"⟶"})]},`${d}-${r}`))})})}const T2=C.div`
  overflow: hidden;
  border-block: ${({theme:n})=>n.jam.border.hairline};
  background: ${({theme:n})=>n.jam.color.ink};
  padding-block: 18px;
  user-select: none;
`,E2=C.div`
  display: flex;
  width: max-content;
  animation: ${x2} 34s linear infinite;

  span {
    display: inline-flex;
    align-items: center;
    gap: 24px;
    padding-right: 24px;
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(0.8rem, 1.25vw, 1.05rem);
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({theme:n})=>n.jam.color.heading};
    white-space: nowrap;
  }

  span:nth-child(even) {
    font-weight: 700;
    color: ${({theme:n})=>n.jam.color.cyan};
  }

  i {
    font-style: normal;
    color: ${({theme:n})=>n.jam.color.magenta};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,z2=Ii`
  from { transform: translate3d(0, 0, 0) rotate(-18deg); }
  to { transform: translate3d(8px, -18px, 0) rotate(-6deg); }
`,w2=C.div.attrs({"aria-hidden":!0,children:o.jsxs(o.Fragment,{children:[o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{})]})})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, transparent, ${({theme:n})=>n.jam.color.ink} 15%, ${({theme:n})=>n.jam.color.ink} 75%, transparent);

  &::before {
    content: '';
    position: absolute;
    width: 180%;
    height: 70%;
    left: -40%;
    top: 48%;
    transform: perspective(440px) rotateX(64deg);
    transform-origin: center top;
    background-image:
      linear-gradient(color-mix(in srgb, ${({theme:n})=>n.jam.color.cyan} 26%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 40%, transparent) 1px, transparent 1px);
    background-size: 64px 48px;
    mask-image: radial-gradient(ellipse at 72% 25%, ${({theme:n})=>n.jam.color.ink}, transparent 66%);
  }

  span {
    position: absolute;
    width: ${({theme:n})=>n.jam.space[4]};
    height: ${({theme:n})=>n.jam.space[4]};
    border: 1px solid ${({theme:n})=>n.jam.color.magenta};
    background: color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 24%, transparent);
    opacity: 0.45;
    animation: ${z2} 12s ease-in-out infinite alternate;
  }

  span::after {
    content: '';
    position: absolute;
    inset: -1px;
    border: inherit;
    transform: translate(5px, -5px);
    opacity: 0.6;
  }

  span:nth-child(1) { left: 78%; top: 18%; }
  span:nth-child(2) { right: 3%; top: 42%; animation-delay: -4s; }
  span:nth-child(3) { right: 22%; top: 7%; animation-delay: -8s; }
  span:nth-child(4) { left: 70%; top: 52%; width: 8px; height: 8px; animation-delay: -2s; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    &::before {
      top: 58%;
      mask-image: radial-gradient(ellipse at 50% 30%, ${({theme:n})=>n.jam.color.ink}, transparent 68%);
    }
    span:nth-child(1) { left: 82%; top: 14%; }
    span:nth-child(3) { right: 8%; top: 18%; }
    span:nth-child(4) { left: 84%; top: 74%; }
  }

  @media (prefers-reduced-motion: reduce) {
    span { animation: none; }
  }
`;C.div.attrs({"aria-hidden":!0})`
  position: relative;
  height: ${({theme:n})=>n.jam.space[4]};
  margin-bottom: ${({theme:n})=>n.jam.space[8]};
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 50% 0 auto ${({theme:n})=>n.jam.space[8]};
    height: 1px;
    background: linear-gradient(90deg, ${({theme:n})=>n.jam.color.line}, transparent 80%);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 2px auto auto 3px;
    width: 12px;
    height: 12px;
    border: 1px solid ${({theme:n})=>n.jam.color.magenta};
    box-shadow: 4px -4px 0 -1px ${({theme:n})=>n.jam.color.background}, 4px -4px 0 0 color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 50%, transparent);
    transform: rotate(-18deg);
  }
`;const A2=C.div`
  border: ${({theme:n})=>n.jam.border.hairline};
  border-color: color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 22%, rgb(255 255 255 / .14));
  border-radius: ${({theme:n})=>n.jam.radius.panel};
  background: ${({theme:n})=>n.jam.gradient.media};
  box-shadow: inset 0 0 36px color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 14%, transparent), ${({theme:n})=>n.jam.shadow.sunken};
`,sl={K:"M293.500 292.663h34.283v78.360l61.343-78.360h36.440l-42.417 52.378 44.077 72.135h-39.097l-26.729-45.323-36.772 45.323H293.500Z",A:"M579.954 380.011h-10.522l-39.714-87.348h-45.273l-39.772 87.348h10.522l-16.964 37.258h36.799l10.384-24.007h64.379l10.384 24.007h36.717Z M507.040 318.914l20.269 46.685h-40.456Z",S:"M337.993 542.733c5.533 3.017 12.837 4.524 21.914 4.524 8.522 0 15.177-1.107 19.964-3.321 4.786-2.213 7.180-5.367 7.180-9.463 0-2.212-.609-4.053-1.826-5.519-1.219-1.466-3.279-2.669-6.184-3.612-2.906-.940-6.931-1.659-12.078-2.158l-23.076-2.159c-16.989-1.548-29.399-5.381-37.229-11.496-7.832-6.114-11.746-14.623-11.746-25.526 0-8.466 2.491-15.700 7.471-21.706 4.981-6.003 12.022-10.570 21.126-13.696 9.102-3.125 19.797-4.691 32.083-4.691 11.841 0 22.440 1.716 31.792 5.147 9.352 3.432 16.754 8.247 22.205 14.444 5.451 6.198 8.453 13.364 9.007 21.499h-35.030c-.609-4.483-3.417-8.010-8.425-10.584-5.009-2.573-11.746-3.859-20.212-3.859-7.859 0-14.016 1.051-18.470 3.154-4.455 2.103-6.681 5.091-6.681 8.965 0 3.043 1.382 5.410 4.150 7.097 2.767 1.690 7.608 2.893 14.526 3.612l24.820 2.407c11.787 1.107 21.222 3.017 28.306 5.727 7.083 2.711 12.230 6.420 15.440 11.123 3.209 4.704 4.815 10.653 4.815 17.846 0 8.633-2.602 16.229-7.803 22.786-5.203 6.557-12.535 11.635-21.998 15.232-9.463 3.596-20.392 5.395-32.787 5.395-12.784 0-24.102-1.814-33.951-5.437-9.850-3.624-17.543-8.728-23.076-15.314-5.535-6.585-8.440-14.195-8.716-22.827h35.030c.773 5.258 3.928 9.394 9.463 12.410Z",G:"M561.959 506.625h65.991v67.477h-26.012l.031-19.660c-5.367 6.100-12.106 10.867-20.212 14.304-8.108 3.437-17.502 5.156-28.181 5.156-13.114 0-25.014-2.565-35.693-7.692-10.681-5.127-19.120-12.598-25.318-22.413-6.198-9.813-9.296-21.483-9.296-35.011 0-13.582 3.125-25.267 9.380-35.052 6.253-9.785 14.845-17.242 25.774-22.371 10.929-5.127 23.283-7.692 37.063-7.692 13.337 0 25.055 2.079 35.155 6.238 10.098 4.157 18.206 9.924 24.321 17.297 6.114 7.373 10.086 15.883 11.911 25.530h-34.698c-1.108-4.159-3.334-7.761-6.681-10.812-3.349-3.048-7.583-5.391-12.701-7.026-5.119-1.636-10.862-2.454-17.225-2.454-7.803 0-14.526 1.372-20.171 4.116-5.644 2.744-9.989 6.834-13.031 12.267-3.045 5.434-4.566 12.087-4.566 19.958 0 7.984 1.646 14.748 4.939 20.292 3.292 5.544 7.997 9.729 14.111 12.557 6.114 2.828 13.378 4.241 21.790 4.241 8.522 0 16.007-1.289 22.454-3.867 6.446-2.577 11.413-6.278 14.900-11.102h-34.034Z",M:"M442.659 693.401l.206-61.858-40.923 100.020h-34.780l-40.841-98.368v98.368h-32.787V601.332h53.207l37.935 95.243 37.770-95.243h53.125v92.069Z",U:"M580.311 601.508v70.319c0 8.869-2.435 15.774-7.304 20.715-4.870 4.944-11.926 7.413-21.167 7.413-9.187 0-16.242-2.484-21.166-7.455-4.928-4.970-7.389-11.862-7.389-20.673v-31.662h9.418v-38.657h-34.448v38.657h-9.418v33.357c0 11.466 2.628 21.577 7.886 30.331 5.256 8.754 12.644 15.533 22.164 20.333 9.517 4.799 20.502 7.201 32.953 7.201 12.451 0 23.436-2.402 32.955-7.201 9.517-4.800 16.893-11.578 22.121-20.333 5.230-8.754 7.844-18.865 7.844-30.331v-72.014Z",2:"M689.622 610.128c2.165-2.700 5.062-4.770 8.691-6.211 3.629-1.440 7.708-2.160 12.237-2.160 4.231 0 7.969.655 11.213 1.964 3.243 1.309 5.754 3.134 7.535 5.470 1.779 2.337 2.669 5.016 2.669 8.038 0 2.377-.668 4.594-2.002 6.648-1.335 2.056-3.386 4.025-6.156 5.908-2.768 1.884-6.338 3.762-10.708 5.636l-1.572.665h21.566v12.088h-45.801v-10.638l19.222-10.456c2.867-1.551 5.013-2.801 6.437-3.748 1.424-.946 2.417-1.802 2.981-2.568.563-.766.845-1.622.845-2.569 0-1.470-.604-2.624-1.810-3.460-1.206-.835-2.877-1.254-5.013-1.254-2.789 0-4.900.575-6.333 1.723-1.434 1.148-2.250 2.628-2.447 4.442h-15.188c.257-3.646 1.469-6.819 3.634-9.519Z",0:"M768.528 645.268c-3.926-1.937-6.967-4.667-9.122-8.187-2.156-3.520-3.234-7.594-3.234-12.222 0-4.627 1.078-8.701 3.234-12.221 2.155-3.520 5.195-6.249 9.122-8.188 3.925-1.937 8.448-2.907 13.570-2.907s9.645.970 13.571 2.907c3.925 1.938 6.965 4.668 9.122 8.188 2.155 3.520 3.234 7.594 3.234 12.221 0 4.628-1.079 8.702-3.234 12.222-2.156 3.520-5.196 6.249-9.122 8.187-3.926 1.938-8.449 2.908-13.571 2.908s-9.645-.970-13.570-2.908Z M774.179 632.957c1.878 1.919 4.518 2.877 7.920 2.877s6.042-.958 7.921-2.877c1.878-1.918 2.818-4.617 2.818-8.098 0-3.480-.940-6.179-2.818-8.098-1.879-1.918-4.519-2.877-7.921-2.877s-6.042.959-7.920 2.877c-1.879 1.919-2.818 4.618-2.818 8.098 0 3.481.939 6.180 2.818 8.098Z"};function mf({compact:n=!1}){const s=St.useId(),d=h=>`${s}-${h}`,r=h=>`#${d(h)}`;return o.jsxs("svg",{viewBox:n?"0 0 1200 250":"0 0 1200 256",role:"img","aria-labelledby":s,xmlns:"http://www.w3.org/2000/svg",children:[o.jsx("title",{id:s,children:"Kusama Game Jam 2027"}),o.jsxs("defs",{children:[o.jsx("path",{id:d("K"),d:sl.K,transform:"translate(-293.5 -292.663)"}),o.jsx("path",{id:d("A-cut"),d:sl.A,transform:"translate(-438.231 -292.663)"}),o.jsx("path",{id:d("A"),fillRule:"evenodd",d:"M56.737 0H102.010L158.663 124.513H121.945L111.561 100.506H47.182L36.799 124.513H0Z M79.331 26.251 99.600 72.936H59.144Z"}),o.jsx("path",{id:d("S"),d:sl.S,transform:"translate(-293.5 -443.784)"}),o.jsx("path",{id:d("G"),d:sl.G,transform:"translate(-483.268 -443.671)"}),o.jsxs("g",{id:d("M"),children:[o.jsx("path",{d:sl.M,transform:"translate(-293.534 -601.332)"}),o.jsx("path",{fill:"currentColor",d:"M156.461 92.069 182.036 130.231H149.331L124.039 92.491 124.214 92.069Z"})]}),o.jsx("path",{id:d("U"),d:sl.U,transform:"translate(-488.837 -601.508)"}),o.jsx("path",{id:d("E"),d:"M0 0H116V28H34V50H106V77H34V102H116V130H0Z"}),o.jsx("path",{id:d("J"),d:"M0 0H124V90L116 112 94 130H32L10 116 0 94V76H34V89L43 102H81L90 89V28H0Z"}),o.jsx("path",{id:d("2"),d:sl[2],transform:"translate(-685.988 -601.757)"}),o.jsx("path",{id:d("0"),d:sl[0],transform:"translate(-756.172 -601.543)"}),o.jsx("path",{id:d("7"),d:"M0 0H46V11L24 46.776H7L29 12H0Z"}),o.jsxs("g",{id:d("kusama"),children:[o.jsx("use",{href:r("K")}),o.jsx("use",{href:r("U"),x:"150"}),o.jsx("use",{href:r("S"),x:"292"}),o.jsx("use",{href:r("A"),x:"436",y:"3"}),o.jsx("use",{href:r("M"),x:"611"}),o.jsx("use",{href:r("A-cut"),x:"809",y:"3"})]}),o.jsxs("g",{id:d("game"),children:[o.jsx("use",{href:r("G")}),o.jsx("use",{href:r("A"),x:"160",y:"3"}),o.jsx("use",{href:r("M"),x:"335",color:"#01ffff"}),o.jsx("use",{href:r("E"),x:"533"})]}),o.jsxs("g",{id:d("jam"),children:[o.jsx("use",{href:r("J")}),o.jsx("use",{href:r("A"),x:"140",y:"3"}),o.jsx("use",{href:r("M"),x:"315",color:"#e6007a"})]}),o.jsxs("g",{id:d("year"),fill:"#e6007a",children:[o.jsx("use",{href:r("2")}),o.jsx("use",{href:r("0"),x:"53"}),o.jsx("use",{href:r("2"),x:"112"}),o.jsx("use",{href:r("7"),x:"166"})]})]}),o.jsxs("g",{fill:"#fff",color:"#fff",children:[o.jsx("g",{"data-logo-row":"kusama",children:o.jsx("use",{href:r("kusama"),transform:"scale(.75)"})}),o.jsx("g",{"data-logo-row":"year",children:o.jsx("use",{href:r("year"),transform:"translate(756 0) scale(2.088106508)"})}),o.jsxs("g",{transform:`translate(0 ${n?120:125}) scale(.99)`,children:[o.jsx("use",{href:r("game")}),o.jsx("use",{href:r("jam"),x:"713"})]})]})]})}function O2({heroDocked:n}){const[s,d]=St.useState(!1),r=s||n;return St.useEffect(()=>{const h=()=>{const x=document.getElementById("top");d(!!x&&x.getBoundingClientRect().bottom<=0)};return h(),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",h),()=>{window.removeEventListener("scroll",h),window.removeEventListener("resize",h)}},[]),o.jsxs(o.Fragment,{children:[o.jsx(_2,{}),o.jsx(R2,{href:"#main-content",children:"Skip to content"}),o.jsx(N2,{"data-visible":r,"data-docked":n,"aria-hidden":!r,children:o.jsxs(M2,{children:[o.jsx(C2,{href:"#top","aria-label":"Kusama Game Jam 2027 home",tabIndex:r&&!n?void 0:-1,children:o.jsx(mf,{compact:!0})}),o.jsxs(D2,{"aria-label":"Main navigation",children:[o.jsx("a",{href:"#vision",tabIndex:r?void 0:-1,children:"Proposal"}),o.jsx("a",{href:"#rules",tabIndex:r?void 0:-1,children:"Rules"}),o.jsx("a",{href:"#categories",tabIndex:r?void 0:-1,children:"Categories"}),o.jsx("a",{href:"#playground",tabIndex:r?void 0:-1,children:"Playground"})]})]})})]})}const _2=ff`
  .jam-page section[id] { scroll-margin-top: 104px; }
  .jam-page #top { scroll-margin-top: 0; }
`,N2=C.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 5;
  background: rgb(5 5 5 / .94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgb(255 255 255 / .12);
  transform: translateY(-100%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: transform .25s ease, opacity .25s ease, visibility .25s;

  &[data-visible='true'] {
    transform: none;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }
  &[data-docked='true'] {
    background: transparent;
    backdrop-filter: none;
    border-bottom-color: transparent;
  }
  &[data-docked='true'] a[href='#top'] { visibility: hidden; }
  /* Over the docked bar, the navigation centres on the docked logo instead of the header row. */
  &[data-docked='true'] > div { align-items: flex-start; }
  &[data-docked='true'] nav { margin-top: calc(var(--jam-dock-logo-center) - 24px); }

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,M2=C(pa)`
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[6]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    min-height: 80px;
  }
`,C2=C.a`
  display: inline-flex;
  flex-shrink: 0;
  width: 168px;
  padding-block: 12px;

  svg { display: block; width: 100%; height: auto; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    width: 144px;
  }
`,D2=C.nav`
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.2vw, 32px);
  font-size: ${({theme:n})=>n.jam.type.small};
  font-weight: 500;

  a {
    display: inline-flex;
    align-items: center;
    gap: ${({theme:n})=>n.jam.space[2]};
    min-height: 48px;
    color: ${({theme:n})=>n.jam.color.text};
    text-decoration: none;
    text-shadow: 0 1px 8px rgb(0 0 0 / .7);
  }
  a:hover {
    color: ${({theme:n})=>n.jam.color.cyan};
    text-decoration: underline;
  }
  a[href="#playground"] { color: ${({theme:n})=>n.jam.color.cyan}; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    gap: 14px;
    font-size: .75rem;
    a:not([href="#playground"]) { display: none; }
  }
`,R2=C.a`
  position: fixed;
  top: ${({theme:n})=>n.jam.space[4]};
  left: ${({theme:n})=>n.jam.layout.gutter};
  z-index: 10;
  padding: ${({theme:n})=>n.jam.space[3]} ${({theme:n})=>n.jam.space[4]};
  background: ${({theme:n})=>n.jam.color.ink};
  transform: translateY(-200%);

  &:focus { transform: none; }
`;function kg(n){const s=new URL(n);return s.searchParams.set("embedded","1"),s.href}const og=kg("https://ksmsociety.io/gamejam/canary/");kg("https://ksmsociety.io/gamejam/afterimage/");const Fg="https://ksmsociety.io/gamejam/afterimage/?hero",hf="https://ksmsociety.io/gamejam/canary/static/canary-rigged.glb",Yc=n=>`/gamejam/static/${n}`,Li=new URL(Fg).origin,rg=45e3,sg=2,U2="clamp(110px, 20vh, 200px)",dl=24,Gc=600,Wg="cubic-bezier(.65, 0, .35, 1)",$2=new Set([" ","PageUp","PageDown","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"]);async function H2(n){const s=n.querySelector("svg");if(!s)return null;const d=s.viewBox.baseVal,r=parseFloat(getComputedStyle(n).width),h=r/d.width;let x=1/0,O=-1/0;for(const rt of s.querySelectorAll("[data-logo-row]")){const ct=rt.getBBox();x=Math.min(x,ct.y),O=Math.max(O,ct.y+ct.height)}if(!(O>x)||!(r>0))return null;const _=s.cloneNode(!0);_.setAttribute("width",String(d.width)),_.setAttribute("height",String(d.height));const z=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(_)],{type:"image/svg+xml"})),U=new Image;U.src=z;try{await U.decode()}finally{URL.revokeObjectURL(z)}const N=h*sg,j=document.createElement("canvas");j.width=Math.ceil(d.width*N),j.height=Math.ceil(O*N);const R=j.getContext("2d",{willReadFrequently:!0});if(!R)return null;R.drawImage(U,0,0,d.width*N,d.height*N);const{data:I,width:J,height:lt}=R.getImageData(0,0,j.width,j.height),F=1/(r*sg),ot=[];let q=null;for(let rt=0;rt<J;rt+=1){let ct=Math.floor(x*N);for(;ct<lt&&I[(ct*J+rt)*4+3]<128;)ct+=1;if(ct===lt){q=null;continue}q||(q={left:rt*F,step:F,top:[]},ot.push(q)),q.top.push(ct*F)}return{letters:ot.filter(({top:rt})=>rt.length>1),height:(O-x)/d.width}}function B2(n,s,d){const r=s.getBoundingClientRect(),h=d.getBoundingClientRect(),x=r.left-h.left,O=r.top-h.top;return{letters:n.letters.map(_=>({left:x+_.left*r.width,step:_.step*r.width,top:_.top.map(z=>O+z*r.width)})),height:n.height*r.width}}function Y2({onDockChange:n}){const s=St.useRef(null),d=St.useRef(null),r=St.useRef(null),h=St.useRef(null),x=St.useRef(null),[O,_]=St.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[z,U]=St.useState(!1),[N,j]=St.useState(!1),[R,I]=St.useState(!1),[J,lt]=St.useState(0),[F,ot]=St.useState(!1),[q,rt]=St.useState(()=>window.scrollY>dl/2||!!(window.location.hash&&window.location.hash!=="#top")),[ct,mt]=St.useState(!1),st=q&&!O;St.useEffect(()=>{const et=window.matchMedia("(prefers-reduced-motion: reduce)"),xt=()=>_(et.matches);return et.addEventListener("change",xt),()=>et.removeEventListener("change",xt)},[]),St.useEffect(()=>{var kt;if(U(!1),I(!1),mt(!1),O)return;const et=window.location.hash;!!(et&&et!=="#top")?(rt(!0),requestAnimationFrame(()=>{const at=document.getElementById(et.slice(1));at&&at.scrollIntoView({behavior:"instant",block:"start"})})):window.scrollY>dl/2&&rt(!0);let _t=0,wt=null,Tt=0;const Vt=()=>{var g;if(!wt||!r.current||!s.current)return;const at=B2(wt,r.current,s.current);(g=s.current.contentWindow)==null||g.postMessage({source:"kusama-hero",command:"logo",logo:at},Li)},Nt=()=>{const at=++_t;r.current&&H2(r.current).then(g=>{at===_t&&(wt=g,Vt())})},D=()=>{cancelAnimationFrame(Tt);const at=performance.now()+Gc,g=()=>{Vt(),performance.now()<at&&(Tt=requestAnimationFrame(g))};Tt=requestAnimationFrame(g)};x.current=D;const Y=at=>{at.target===r.current&&at.propertyName==="transform"&&Vt()};(kt=r.current)==null||kt.addEventListener("transitionend",Y);const K=()=>{const at=r.current,g=h.current;!at||!g||(at.style.setProperty("--dock-x",`${g.offsetLeft-at.offsetLeft}px`),at.style.setProperty("--dock-y",`${g.offsetTop-at.offsetTop}px`),at.style.setProperty("--dock-scale",String(g.getBoundingClientRect().width/parseFloat(getComputedStyle(at).width))),D())};K();const gt=new ResizeObserver(()=>{K(),Nt()});d.current&&gt.observe(d.current);const pt=window.setTimeout(()=>{U(!0),ot(!0),mt(!1)},rg),Gt=at=>{var g,M,V;if(!(at.source!==((g=s.current)==null?void 0:g.contentWindow)||at.origin!==Li)&&!(!at.data||at.data.source!=="kusama-cinematic"))if(at.data.cue==="progress"){const B=at.data.progress;typeof B=="number"&&Number.isFinite(B)&&B>=0&&B<=1&&lt(k=>Math.max(k,B))}else at.data.cue==="start"?(window.clearTimeout(pt),lt(1),ot(!0),I(!0),U(!1),j(!1),window.scrollY<=dl/2?(window.scrollTo({top:0,behavior:"instant"}),rt(!1),mt(!0),Nt()):(rt(!0),mt(!1),K(),Nt(),(V=(M=s.current)==null?void 0:M.contentWindow)==null||V.postMessage({source:"kusama-hero",command:"skip"},Li))):at.data.cue==="title"?U(!0):at.data.cue==="flat"?j(!0):at.data.cue==="perched"&&mt(!1)};return window.addEventListener("message",Gt),()=>{var at;_t+=1,cancelAnimationFrame(Tt),x.current=null,gt.disconnect(),(at=r.current)==null||at.removeEventListener("transitionend",Y),window.clearTimeout(pt),window.removeEventListener("message",Gt)}},[O]),St.useEffect(()=>{if(!ct)return;const et=document.documentElement,{overflow:xt,scrollbarGutter:_t}=et.style;et.style.overflow="hidden",et.style.scrollbarGutter="stable";const wt=D=>D.preventDefault(),Tt=D=>{if(!$2.has(D.key))return;const Y=D.target instanceof Element?D.target:null;Y!=null&&Y.closest("input, textarea, select, [contenteditable]")||D.key===" "&&(Y!=null&&Y.closest("button"))||D.preventDefault()},Vt=()=>window.scrollTo({top:0,behavior:"instant"}),Nt=window.setTimeout(()=>mt(!1),rg);return window.addEventListener("wheel",wt,{passive:!1}),window.addEventListener("touchmove",wt,{passive:!1}),window.addEventListener("keydown",Tt),window.addEventListener("scroll",Vt),()=>{et.style.overflow=xt,et.style.scrollbarGutter=_t,window.clearTimeout(Nt),window.removeEventListener("wheel",wt),window.removeEventListener("touchmove",wt),window.removeEventListener("keydown",Tt),window.removeEventListener("scroll",Vt)}},[ct]),St.useEffect(()=>{if(O||ct)return;let et=0,xt=0;const _t=()=>{et=performance.now()+400,rt(!0),window.scrollTo({top:dl,behavior:"instant"})},wt=D=>{if(performance.now()<et){D.preventDefault();return}window.scrollY<=dl/2&&D.deltaY>0&&(D.preventDefault(),_t())},Tt=D=>{var Y;xt=((Y=D.touches[0])==null?void 0:Y.clientY)??0},Vt=D=>{var gt;if(performance.now()<et){D.preventDefault();return}const K=((gt=D.touches[0])==null?void 0:gt.clientY)??xt;window.scrollY<=dl/2&&xt-K>8&&(D.preventDefault(),_t())},Nt=()=>{window.scrollY>dl/2?rt(!0):window.scrollY<=0&&rt(!1)};return Nt(),window.addEventListener("wheel",wt,{passive:!1}),window.addEventListener("touchstart",Tt,{passive:!0}),window.addEventListener("touchmove",Vt,{passive:!1}),window.addEventListener("scroll",Nt,{passive:!0}),()=>{window.removeEventListener("wheel",wt),window.removeEventListener("touchstart",Tt),window.removeEventListener("touchmove",Vt),window.removeEventListener("scroll",Nt)}},[O,ct]),St.useEffect(()=>{var et;n(st),(et=x.current)==null||et.call(x)},[st,n]);const H=()=>{var et,xt;U(!1),mt(!1),window.scrollTo({top:0,behavior:"instant"}),rt(!1),(xt=(et=s.current)==null?void 0:et.contentWindow)==null||xt.postMessage({source:"kusama-hero",command:"restart"},Li)},L=()=>{var et,xt;mt(!1),(xt=(et=s.current)==null?void 0:et.contentWindow)==null||xt.postMessage({source:"kusama-hero",command:"skip"},Li)};return o.jsxs(L2,{id:"top","aria-labelledby":"jam-title","data-motion":!O,children:[!O&&o.jsx(q2,{}),o.jsx(X2,{"data-motion":!O,"data-docked":st,children:o.jsxs(V2,{"data-title":(z&&!N||O)&&!st,children:[o.jsx(Q2,{"aria-hidden":"true","data-ready":R&&!O,children:!O&&o.jsx("iframe",{ref:s,src:Fg,title:"Kusama canary cinematic",tabIndex:-1,allow:"autoplay"})}),!O&&o.jsxs(K2,{role:"progressbar","aria-label":"Loading cinematic","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(J*100),"aria-hidden":F,"data-complete":F,"data-pending":J===0&&!F,children:[o.jsxs("div",{className:"loading-label","aria-hidden":"true",children:[o.jsx("span",{children:"Loading"}),o.jsxs("span",{className:"loading-percentage",children:[Math.round(J*100),"%"]})]}),o.jsx("div",{className:"loading-track",children:o.jsx("div",{className:"loading-fill",style:{transform:`scaleX(${J})`}})})]}),O&&o.jsx(J2,{viewBox:"617 18 88 54","aria-hidden":"true",children:o.jsx("path",{d:"M623.6,67.12V68S655.75,55.3,662,58.58l-3.77,1.11c.33,0,6.44.4,6.44.4a8.58,8.58,0,0,0,3.87,6.24c3.68,2.43,3.75,3.75,3.75,3.75s-1.91.78-1.91,1.77a20.48,20.48,0,0,1,5.46-.79,20.22,20.22,0,0,1,4.92.79s-.19-1-2.76-1.77-5.05-3.49-6.3-5a7.06,7.06,0,0,1-1-6.9c.89-2.28,4-3.55,10.31-6.83,7.49-3.87,9.2-6.77,10.25-9s2.63-6.7,3.5-8.8a11.51,11.51,0,0,1,3.6-5c1.11-.85,6.17-2.76,6.17-2.76s-3.86-3.29-5.12-4.28a10.68,10.68,0,0,0-5.71-2.8c-2.68-.35-5.4,1.43-7.24,2.62S681.06,26,679.62,27s-5.13,2-11,5.59-29.17,18.46-29.17,18.46l6,.06L618.52,65.08h2.69l-3.88,3A8.69,8.69,0,0,0,623.64,67.12Z"})}),o.jsxs(k2,{ref:d,"data-visible":z||O||st,"data-static":O,"data-docked":st,children:[o.jsx("h1",{id:"jam-title",children:"Kusama Game Jam 2027"}),o.jsxs("div",{className:"title-lockup",ref:r,children:[o.jsx(mf,{}),o.jsx("p",{className:"subtitle",children:"LEARN TO FLY"})]}),o.jsxs("div",{className:"title-details",children:[o.jsx("p",{className:"dates",children:"March 2027"}),o.jsx("p",{className:"stay-tuned",children:"stay tuned"})]}),!O&&o.jsx("div",{className:"dock-slot",ref:h})]}),o.jsxs(F2,{"data-ready":R||z||O,"data-docked":st,children:[o.jsxs(I2,{href:"#overview","data-locked":ct,"aria-hidden":ct,tabIndex:ct?-1:void 0,children:[o.jsx("span",{children:"Explore the jam"}),o.jsx("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:o.jsx("path",{d:"M12 3v17m-7-7 7 7 7-7",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})})]}),!O&&o.jsxs(W2,{children:[ct&&o.jsxs(fg,{type:"button",onClick:L,children:[o.jsx("span",{"aria-hidden":"true",children:"»"}),"Skip"]}),o.jsxs(fg,{type:"button",onClick:H,children:[o.jsx("span",{"aria-hidden":"true",children:"↻"}),"Restart animation"]})]})]})]})})]})}const G2=Ii`
  from { opacity: 0; transform: translateY(10px) scale(.97); }
  to { opacity: 1; transform: none; }
`,Gs=Ii`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`,q2=ff`
  :root {
    --jam-dock-height: ${U2};
    --jam-dock-logo-bottom: calc(var(--jam-dock-height) * .86);
    --jam-dock-logo-height: calc(var(--jam-dock-height) * .5);
    --jam-dock-logo-center: calc(var(--jam-dock-logo-bottom) - var(--jam-dock-logo-height) / 2);
    scroll-padding-top: var(--jam-dock-height);
  }
  html .jam-page section[id] { scroll-margin-top: 16px; }
  html .jam-page #overview { scroll-margin-top: 0; }
`,L2=C.section`
  &[data-motion='true'] { height: calc(var(--jam-dock-height) + ${dl}px); }
`,X2=C.div`
  position: relative;
  height: 100vh;
  height: 100svh;
  height: 100dvh;
  overflow: hidden;
  background: ${({theme:n})=>n.jam.color.ink};

  &[data-motion='true'] {
    position: fixed;
    inset: 0 0 auto;
    z-index: 4;
    transition: height ${Gc}ms ${Wg}, box-shadow ${Gc}ms ease;
  }
  &[data-docked='true'] {
    height: var(--jam-dock-height);
    box-shadow: 0 1px 0 rgb(255 255 255 / .12);
  }
`,V2=C.div`
  position: absolute;
  inset: 0 0 auto;
  isolation: isolate;
  height: 100vh;
  height: 100svh;
  height: 100dvh;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(to bottom, transparent 38%, rgb(0 0 0 / .35) 46%, rgb(0 0 0 / .7) 74%, #050505);
    opacity: 0;
  }
  &[data-title='true']::after {
    opacity: 1;
    transition: opacity .35s ease;
  }
`,Q2=C.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;

  iframe {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    border: 0;
    pointer-events: none;
  }
  iframe {
    opacity: 0;
    transition: opacity .18s ease;
  }
  &[data-ready='true'] iframe { opacity: 1; }
`,Z2=Ii`
  from { opacity: .2; transform: scaleX(.65); }
  to { opacity: .8; transform: scaleX(1); }
`,K2=C.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(320px, 60vw);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: opacity .4s ease, visibility .4s;

  &[data-complete='true'] {
    opacity: 0;
    visibility: hidden;
  }
  .loading-label {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 16px;
    color: ${({theme:n})=>n.jam.color.muted};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: .5625rem;
    font-weight: 500;
    line-height: 1.5;
    letter-spacing: .22em;
    text-transform: uppercase;
  }
  .loading-percentage {
    font-variant-numeric: tabular-nums;
    letter-spacing: .08em;
  }
  .loading-track {
    position: relative;
    height: 2px;
    background: rgb(255 255 255 / .15);
  }
  .loading-fill {
    position: absolute;
    inset: 0;
    transform-origin: left;
    background: linear-gradient(90deg, ${({theme:n})=>n.jam.color.magenta}, ${({theme:n})=>n.jam.color.cyan});
    transition: transform .45s cubic-bezier(.2, .65, .3, 1);
  }
  .loading-fill::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 2px;
    height: 100%;
    background: ${({theme:n})=>n.jam.color.cyan};
    box-shadow: 0 0 8px 2px ${({theme:n})=>n.jam.color.cyan};
  }
  &[data-pending='true'] .loading-track::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, ${({theme:n})=>n.jam.color.magenta}, ${({theme:n})=>n.jam.color.cyan}, transparent);
    animation: ${Z2} 1.2s ease-in-out infinite alternate;
  }
  @media (prefers-reduced-motion: reduce) {
    &, .loading-fill { transition: none; }
    &[data-pending='true'] .loading-track::before { animation: none; }
  }
`,J2=C.svg`
  position: absolute;
  top: 33%;
  left: 50%;
  height: 15%;
  width: auto;
  max-width: 70%;
  transform: translate(-50%, -50%);
  fill: #fff;
  filter: drop-shadow(0 0 18px rgb(255 255 255 / .12));
  pointer-events: none;
`,k2=C.div`
  position: absolute;
  inset: 0;
  text-align: center;
  pointer-events: none;
  opacity: 0;

  &[data-visible='true'] {
    opacity: 1;
    transition: opacity .35s ease;
  }
  h1 {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .title-lockup {
    position: absolute;
    top: 46%;
    left: 0;
    right: 0;
    width: min(84vw, 92dvh, 1040px);
    margin-inline: auto;
    transform-origin: 0 0;
  }
  /* Where the logo sits in the docked bar (geometry in DockOffsets). */
  .dock-slot {
    position: absolute;
    left: ${({theme:n})=>n.jam.layout.gutter};
    bottom: calc(100% - var(--jam-dock-logo-bottom));
    width: min(calc(var(--jam-dock-logo-height) * 1200 / 256), calc(100% - 2 * ${({theme:n})=>n.jam.layout.gutter}));
    aspect-ratio: 1200 / 256;
    visibility: hidden;
  }
  .title-lockup > svg { display: block; width: 100%; height: auto; }
  .subtitle {
    margin: clamp(10px, 1.8dvh, 24px) -20% 0;
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(1rem, 2.7dvh, 2.25rem);
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: .16em;
    color: ${({theme:n})=>n.jam.color.heading};
    text-shadow: 0 2px 12px #000;
    transition: color .3s ease, text-shadow .3s ease;
  }
  .title-details {
    position: absolute;
    inset-inline: 16px;
    bottom: max(104px, 11.5dvh);
    transition: opacity .3s ease;
  }
  .dates {
    margin: 0 auto 10px;
    font-size: clamp(.875rem, 1.65dvh, 1.25rem);
    line-height: 1.5;
    color: ${({theme:n})=>n.jam.color.heading};
    text-shadow: 0 2px 12px #000;
  }
  .stay-tuned {
    margin: 0 auto;
    color: ${({theme:n})=>n.jam.color.cyan};
    font-size: clamp(.625rem, 1.2dvh, .875rem);
    font-weight: 600;
    letter-spacing: .35em;
    text-transform: uppercase;
    text-shadow: 0 2px 12px #000;
  }
  &[data-visible='true'][data-static='false'] {
    .title-lockup > svg { animation: ${G2} .65s cubic-bezier(.16, 1, .3, 1) both; }
    .subtitle { animation: ${Gs} .55s 1s both; }
    .dates { animation: ${Gs} .55s 2s both; }
    .stay-tuned { animation: ${Gs} .55s 3s both; }
  }
  &[data-static='true'] { transition: none; }
  &[data-static='false'] .title-lockup { transition: transform ${Gc}ms ${Wg}; }
  &[data-docked='true'] {
    .title-lockup { transform: translate(var(--dock-x), var(--dock-y)) scale(var(--dock-scale)); }
    /* The subtitle keeps its entrance animation's opacity, so it fades through its colour. */
    .subtitle { color: transparent; text-shadow: 0 2px 12px transparent; }
    .title-details { opacity: 0; }
  }

  @media (max-width: 600px) {
    .title-details { bottom: 126px; }
    .subtitle { font-size: clamp(1rem, 2.7dvh, 1.375rem); }
  }
  @media (max-width: 600px) and (max-height: 700px) {
    .title-lockup { width: min(84vw, 70dvh); }
  }
`,F2=C.div`
  position: absolute;
  inset-inline: ${({theme:n})=>n.jam.layout.gutter};
  bottom: max(24px, env(safe-area-inset-bottom));
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  transition: opacity .4s ease, visibility .4s;

  &[data-ready='false'], &[data-docked='true'] {
    opacity: 0;
    visibility: hidden;
  }

  @media (max-width: 600px) {
    bottom: max(16px, env(safe-area-inset-bottom));
    grid-template-columns: 1fr auto;
    gap: 10px 12px;
  }
`,W2=C.div`
  grid-column: 3;
  justify-self: end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;

  @media (max-width: 600px) { grid-column: 1 / -1; }
`,fg=C.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid rgb(255 255 255 / .3);
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: rgb(5 5 5 / .55);
  color: ${({theme:n})=>n.jam.color.text};
  font-size: .75rem;
  cursor: pointer;

  &:hover { border-color: ${({theme:n})=>n.jam.color.cyan}; }
`,I2=C.a`
  grid-column: 2;
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: ${({theme:n})=>n.jam.color.text};
  font-size: .7rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  white-space: nowrap;
  text-decoration: none;
  transition: opacity .3s ease, visibility .3s;

  &:hover { color: ${({theme:n})=>n.jam.color.cyan}; }
  &[data-locked='true'] {
    opacity: 0;
    visibility: hidden;
  }

  @media (max-width: 600px) {
    grid-column: 1 / -1;
    grid-row: 2;
  }
`;function P2(){return o.jsxs(tb,{"aria-label":"Event details",children:[o.jsxs("div",{children:[o.jsx("dt",{children:"Proposed window"}),o.jsx("dd",{className:"highlight",children:"March 2027"})]}),o.jsxs("div",{children:[o.jsx("dt",{children:"Prize pool"}),o.jsx("dd",{children:"To be decided"})]}),o.jsxs("div",{children:[o.jsx("dt",{children:"Judges"}),o.jsx("dd",{children:"To be decided"})]}),o.jsxs("div",{children:[o.jsx("dt",{children:"Track"}),o.jsx("dd",{children:"Art & Social"})]})]})}const tb=C.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
  padding-top: ${({theme:n})=>n.jam.space[6]};
  border-top: ${({theme:n})=>n.jam.border.hairline};

  > div {
    min-width: 0;
    padding-inline: ${({theme:n})=>n.jam.space[6]};
  }

  > div:first-child { padding-left: 0; }
  > div:last-child { padding-right: 0; }
  > div + div { border-left: ${({theme:n})=>n.jam.border.hairline}; }

  dt {
    margin-bottom: ${({theme:n})=>n.jam.space[2]};
    color: ${({theme:n})=>n.jam.color.muted};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    line-height: 1.4;
  }

  dd {
    margin: 0;
    color: ${({theme:n})=>n.jam.color.heading};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(0.95rem, 1.35vw, 1.2rem);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    line-height: 1.3;
  }

  dd.highlight {
    color: ${({theme:n})=>n.jam.color.cyan};
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${({theme:n})=>n.jam.space[6]};

    > div {
      padding-inline: 0;
      border-left: 0;
    }

    > div:nth-child(even) {
      padding-left: ${({theme:n})=>n.jam.space[6]};
      border-left: ${({theme:n})=>n.jam.border.hairline};
    }

    > div:nth-child(n + 3) {
      padding-top: ${({theme:n})=>n.jam.space[6]};
      border-top: ${({theme:n})=>n.jam.border.hairline};
    }
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;

    > div {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: ${({theme:n})=>n.jam.space[2]} ${({theme:n})=>n.jam.space[4]};
      padding: ${({theme:n})=>n.jam.space[4]} 0 !important;
      border-left: 0 !important;
    }

    > div + div {
      border-top: ${({theme:n})=>n.jam.border.hairline};
    }

    dt { margin-bottom: 0; }
    dd { font-size: 0.9375rem; }
  }
`,eb=["Build with AI","3D & 2D canary","Three.js","Playable social experiments","Kusama Vision","March 2027"];function ab(){return o.jsxs(o.Fragment,{children:[o.jsxs(lb,{id:"overview","aria-labelledby":"overview-title",children:[o.jsx(w2,{}),o.jsx(pa,{children:o.jsxs(Xt,{children:[o.jsxs(ub,{children:[o.jsxs(ob,{"aria-hidden":"true",children:[o.jsx(Bc,{tone:"magenta"}),o.jsx(Bc,{tone:"cyan"})]}),o.jsx(rb,{children:"Kusama Vision proposal"}),o.jsxs("span",{children:["Draft by Lauro Gripa (",o.jsx(cb,{href:"https://x.com/laurogripa",target:"_blank",rel:"noreferrer",children:"@laurogripa"}),")"]})]}),o.jsxs("h2",{id:"overview-title",children:["Build with AI.",o.jsx("br",{}),o.jsx(nb,{children:"Make Kusama playable."})]}),o.jsx(ib,{children:"A Three.js browser-game jam built around the Kusama canary. Turning AI-assisted game makers into Kusama builders."}),o.jsxs(sb,{"aria-label":"Explore the jam",children:[o.jsx(Gn,{href:"#playground",children:"Open the playground"}),o.jsx(Gn,{href:"#vision",$variant:"secondary",children:"Read the strategy ↓"})]}),o.jsx(P2,{})]})})]}),o.jsx(S2,{items:eb})]})}const lb=C(Xn)`
  isolation: isolate;
  overflow: hidden;
  padding-top: clamp(36px, 4.5vw, 64px);
  padding-bottom: clamp(56px, 6.5vw, 88px);

  h2 {
    max-width: 17ch;
    font-size: clamp(2.1rem, 4.9vw, 4.35rem);
    font-weight: 900;
    line-height: 1.03;
    letter-spacing: -.035em;
    margin-bottom: ${({theme:n})=>n.jam.space[6]};
  }
`,nb=C.span`
  color: ${({theme:n})=>n.jam.color.cyan};
`,ib=C(gl)`
  max-width: 50ch;
  margin-bottom: ${({theme:n})=>n.jam.space[8]};
`,ub=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[2]} ${({theme:n})=>n.jam.space[3]};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
  line-height: 1.4;
`,cb=C.a`
  color: ${({theme:n})=>n.jam.color.heading};
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgb(1 255 255 / .45);

  &:hover {
    color: ${({theme:n})=>n.jam.color.cyan};
  }
`,ob=C.span`
  display: inline-flex;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[2]};
  margin-right: ${({theme:n})=>n.jam.space[1]};
`,rb=C.span`
  padding: 4px 10px;
  border: 1px solid color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 65%, transparent);
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 16%, transparent);
  color: ${({theme:n})=>n.jam.color.heading};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`,sb=C.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};
`;function fb(){return o.jsx(df,{id:"vision","aria-labelledby":"vision-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"01 / The strategy"}),o.jsxs(db,{children:[o.jsxs("h2",{id:"vision-title",children:["Fund playable art.",o.jsx("br",{}),"Bring builders on-chain."]}),o.jsx(gl,{children:"Games are the easiest front door into a protocol. Give builders the assets, cut the friction with AI, and reward real depth."})]})]}),o.jsxs(mb,{role:"list",children:[o.jsx(Xt,{delay:60,children:o.jsxs(qs,{$accent:"cyan",children:[o.jsx(Ls,{children:"01 / The bait"}),o.jsx("h3",{children:"AI + Three.js"}),o.jsx("p",{children:"Meet AI-assisted browser-game makers with a low-friction entry: open the browser, animate the canary, ship a playable game."})]})}),o.jsx(Xt,{delay:140,children:o.jsxs(qs,{$accent:"magenta",children:[o.jsx(Ls,{children:"02 / The hook"}),o.jsx("h3",{children:"On-chain depth"}),o.jsx("p",{children:"Craft and Kusama ethos can win entry tracks. The biggest prizes go to games powered by Asset Hub, PolkaVM, PAPI and XCM."})]})}),o.jsx(Xt,{delay:220,children:o.jsxs(qs,{$accent:"cyan",children:[o.jsx(Ls,{children:"03 / The outcome"}),o.jsx("h3",{children:"Playable social experiments"}),o.jsxs("p",{children:["Turn trust, identity, shared ownership and collective rules into living worlds for"," ",o.jsx("a",{href:"https://kusama.network/vision",rel:"noreferrer",children:"Kusama Vision's Art & Social Experiments"}),"."]})]})})]})]})})}const db=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
    margin-bottom: ${({theme:n})=>n.jam.space[8]};
  }
`,mb=C.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[8]};
  list-style: none;
  padding: 0;
  margin: 0;

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[6]};
  }
`,qs=C.li`
  height: 100%;
  padding-top: ${({theme:n})=>n.jam.space[6]};
  border-top: 2px solid ${({theme:n,$accent:s})=>n.jam.color[s]};

  h3 {
    margin-bottom: ${({theme:n})=>n.jam.space[3]};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(1.15rem, 1.5vw, 1.4rem);
    font-weight: 700;
    line-height: 1.25;
  }

  p {
    margin: 0;
    color: ${({theme:n})=>n.jam.color.muted};
    line-height: 1.65;
  }
`,Ls=C.span`
  display: inline-block;
  margin-bottom: ${({theme:n})=>n.jam.space[4]};
  color: ${({theme:n})=>n.jam.color.cyan};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;function hb(){return o.jsx(Xn,{id:"why-now","aria-labelledby":"why-now-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"02 / Why now"}),o.jsxs(gb,{children:[o.jsx("h2",{id:"why-now-title",children:"The audience is already shipping."}),o.jsx(gl,{children:"Browser 3D games and agentic coding are colliding right now. Kusama only needs to invite this wave in."})]})]}),o.jsxs(pb,{children:[o.jsx(Xt,{delay:60,children:o.jsxs(Xs,{children:[o.jsx(Vs,{$tone:"cyan",children:"945"}),o.jsx("h3",{children:"Vibe Jam 2026 entries"}),o.jsx("p",{children:"Free browser games built in days, with Three.js as the recommended engine."}),o.jsxs(Qs,{children:[o.jsx(ga,{href:"https://colyseus.io/blog/vibe-jam-2026/",rel:"noreferrer",children:"Colyseus report"})," · ",o.jsx(ga,{href:"https://vibejam.com/2026",rel:"noreferrer",children:"Vibe Jam rules"})]})]})}),o.jsx(Xt,{delay:140,children:o.jsxs(Xs,{children:[o.jsx(Vs,{$tone:"magenta",children:"51%"}),o.jsx("h3",{children:"Daily AI coding adoption"}),o.jsx("p",{children:"Over half of professional developers use AI tools daily, and 84% use or plan to."}),o.jsx(Qs,{children:o.jsx(ga,{href:"https://survey.stackoverflow.co/2025/ai",rel:"noreferrer",children:"Stack Overflow 2025"})})]})}),o.jsx(Xt,{delay:220,children:o.jsxs(Xs,{children:[o.jsx(Vs,{$tone:"cyan",children:"0"}),o.jsx("h3",{children:"Installs to play"}),o.jsx("p",{children:"Three.js runs natively in the browser. One click from a feed straight into play."}),o.jsx(Qs,{children:o.jsx(yb,{children:"Instant browser reach"})})]})})]})]})})}const gb=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
    margin-bottom: ${({theme:n})=>n.jam.space[8]};
  }
`,pb=C.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[8]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[8]};
  }
`,Xs=C.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-top: ${({theme:n})=>n.jam.space[6]};
  border-top: ${({theme:n})=>n.jam.border.hairline};

  h3 {
    margin-bottom: ${({theme:n})=>n.jam.space[2]};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.35;
  }

  p {
    margin-bottom: ${({theme:n})=>n.jam.space[6]};
    color: ${({theme:n})=>n.jam.color.muted};
    line-height: 1.6;
  }
`,Vs=C.strong`
  display: block;
  color: ${({theme:n,$tone:s})=>n.jam.color[s]};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: clamp(3rem, 5.8vw, 5.25rem);
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  line-height: 0.96;
  letter-spacing: -0.04em;
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,Qs=C.div`
  margin-top: auto;
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
`,yb=C.span`
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
`;function vb(){return o.jsx(df,{id:"society","aria-labelledby":"society-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"03 / Precedent"}),o.jsxs(bb,{children:[o.jsx("h2",{id:"society-title",children:"Three.js in Kusama since 2021."}),o.jsx(gl,{children:"Kappa Sigma Mu has been experimenting with Three.js since 2021. With agentic coding putting Three.js in the spotlight, we can turn years of groundwork into open tools that let builders make games with far less friction."})]})]}),o.jsx(Xt,{delay:80,children:o.jsxs(jb,{children:[o.jsxs("figure",{children:[o.jsxs(dg,{as:"a",href:"https://ksmsociety.io/",rel:"noreferrer",children:[o.jsx(mg,{children:"2021 · 3D Canary"}),o.jsx("img",{src:Yc("society-canary.png"),alt:"The Society website’s wireframe 3D canary over a perspective grid, with cyan nodes and magenta fragments.",width:"800",height:"437",decoding:"async"})]}),o.jsxs("figcaption",{children:["Interactive 3D canary on"," ",o.jsx(ga,{href:"https://ksmsociety.io/",rel:"noreferrer",children:"ksmsociety.io"}),"."]})]}),o.jsxs("figure",{children:[o.jsxs(dg,{as:"a",href:"https://ksmsociety.io/gilbertogil",rel:"noreferrer",children:[o.jsx(mg,{children:"2022 · Gilberto Gil 3D"}),o.jsx("img",{src:Yc("society-gil.png"),alt:"Gilberto Gil’s 3D portrait on the Society website, rendered with a wireframe surface and cyan nodes.",width:"800",height:"437",decoding:"async"})]}),o.jsxs("figcaption",{children:["3D wireframe portrait on the"," ",o.jsx(ga,{href:"https://ksmsociety.io/gilbertogil",rel:"noreferrer",children:"Gilberto Gil page"}),"."]})]})]})}),o.jsx(Xt,{delay:140,children:o.jsxs(xb,{"aria-label":"Three.js milestone history",children:[o.jsxs("li",{children:[o.jsx("time",{dateTime:"2021-10-04",children:"2021"}),o.jsxs("div",{children:[o.jsx("strong",{children:"3D canary launches"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/43",rel:"noreferrer",children:"PR #43 ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2022-07-11",children:"2022"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Gilberto Gil 3D portrait"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/113",rel:"noreferrer",children:"PR #113 ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2024-01-07",children:"2024"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Animated 3D canary experiments"}),o.jsx(ga,{href:"https://x.com/laurogripa/status/1744060756071506394",target:"_blank",rel:"noreferrer",children:"Browser demo ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2025-02",children:"2025"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Kappa Sigma Mu V2.0 redesign"}),o.jsx(ga,{href:"https://ksmsociety.io/",rel:"noreferrer",children:"Live site ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2026-06-30",children:"2026"}),o.jsxs("div",{children:[o.jsx("strong",{children:"ThreeCanary rewritten"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/249",rel:"noreferrer",children:"PR #249 ↗"})]})]})]})})]})})}const bb=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
    margin-bottom: ${({theme:n})=>n.jam.space[8]};
  }
`,jb=C.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[6]};

  figure {
    margin: 0;
    min-width: 0;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 800 / 437;
    object-fit: cover;
    border-radius: ${({theme:n})=>n.jam.radius.control};
    transition: transform 360ms ${({theme:n})=>n.jam.motion.ease};
  }

  figcaption {
    margin-top: ${({theme:n})=>n.jam.space[3]};
    font-size: ${({theme:n})=>n.jam.type.small};
    color: ${({theme:n})=>n.jam.color.muted};
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[6]};
  }
`,dg=C(A2)`
  position: relative;
  display: block;
  padding: ${({theme:n})=>n.jam.space[2]};
  overflow: hidden;

  &:hover {
    border-color: color-mix(in srgb, ${({theme:n})=>n.jam.color.cyan} 60%, transparent);
    box-shadow: ${({theme:n})=>n.jam.shadow.mediaGlow};
    transform: translateY(-2px);
  }

  &:hover img {
    transform: scale(1.02);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:n})=>n.jam.color.cyan};
    outline-offset: 4px;
  }
`,mg=C.span`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
  padding: 5px 10px;
  border: 1px solid rgb(1 255 255 / .35);
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: rgb(0 0 0 / .82);
  backdrop-filter: blur(8px);
  color: ${({theme:n})=>n.jam.color.cyan};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`,xb=C.ol`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[6]};
  list-style: none;
  padding: ${({theme:n})=>n.jam.space[8]} 0 0;
  margin: ${({theme:n})=>n.jam.space[8]} 0 0;
  border-top: ${({theme:n})=>n.jam.border.hairline};

  li {
    display: flex;
    flex-direction: column;
    gap: ${({theme:n})=>n.jam.space[2]};
  }

  time {
    color: ${({theme:n})=>n.jam.color.cyan};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 0.75rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  strong {
    display: block;
    color: ${({theme:n})=>n.jam.color.heading};
    font-weight: 500;
    margin-bottom: ${({theme:n})=>n.jam.space[1]};
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
  }
`,Sb=[{name:"Asset Hub",role:"Assets & NFTs",href:"https://developers.polkadot.com/wiki/learn/how-to/what-is-asset-hub/"},{name:"PolkaVM / Revive",role:"Smart contracts",href:"https://forum.polkadot.network/t/revive-smart-contracts-status-update/16366"},{name:"polkadot-api (PAPI)",role:"Chain interactions",href:"https://developers.polkadot.com/chain-interactions/send-transactions/with-sdks/"},{name:"XCM",role:"Cross-chain play",href:"https://developers.polkadot.com/parachains/interoperability/get-started/"},{name:"People chain",role:"On-chain identity",href:"https://developers.polkadot.com/reference/polkadot-hub/people-and-identity/"},{name:"Society pallet",role:"Membership & rules",href:"https://github.com/polkadot-fellows/runtimes/pull/1356"}];function Tb(){return o.jsx(Xn,{id:"rules","aria-labelledby":"rules-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"04 / Rules & freedom"}),o.jsxs(Eb,{children:[o.jsxs("h2",{id:"rules-title",children:["Two rules.",o.jsx("br",{}),"Full creative freedom."]}),o.jsx(gl,{children:"We supply the tools, you choose the style. Use the canary in 3D or 2D, and no wallet is required just to enter."})]})]}),o.jsxs(zb,{role:"list",children:[o.jsx(Xt,{delay:60,children:o.jsxs(hg,{children:[o.jsxs(gg,{children:[o.jsx("span",{"aria-hidden":"true",children:"01"}),o.jsx("img",{src:Yc("gamejam-canary.png"),alt:"",width:"52",height:"52",loading:"lazy"})]}),o.jsx("h3",{children:"Animate the canary (3D or 2D)."}),o.jsx("p",{children:"Use the supplied 3D rig or a 2D animated version as a living part of the game, not a static sticker."})]})}),o.jsx(Xt,{delay:140,children:o.jsxs(hg,{children:[o.jsxs(gg,{children:[o.jsx("span",{"aria-hidden":"true",children:"02"}),o.jsxs("svg",{viewBox:"0 0 64 64",width:"52",height:"52",fill:"none","aria-hidden":"true",children:[o.jsx("path",{d:"M15 43 32 15 49 43H15Z",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("circle",{cx:"32",cy:"15",r:"4",fill:"currentColor"}),o.jsx("circle",{cx:"15",cy:"43",r:"4",fill:"currentColor"}),o.jsx("circle",{cx:"49",cy:"43",r:"4",fill:"currentColor"})]})]}),o.jsx("h3",{children:"Reference Kusama."}),o.jsx("p",{children:"Tie your game to Kusama through its story, mechanics, philosophy or live on-chain integration."})]})})]}),o.jsxs(Xt,{delay:180,children:[o.jsxs(wb,{children:[o.jsxs(Ab,{children:[o.jsx(Ob,{children:"Going for the bigger prizes?"}),o.jsx("p",{children:"Connect your gameplay to the Kusama / Polkadot stack. Name your network (mainnet, testnet or local) and show what runs on-chain."})]}),o.jsx(_b,{role:"list",children:Sb.map(n=>o.jsx("li",{children:o.jsxs(Nb,{href:n.href,target:"_blank",rel:"noreferrer",children:[o.jsxs("strong",{children:[n.name," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("span",{children:n.role})]})},n.name))})]}),o.jsxs(Mb,{children:[o.jsx(Gn,{href:hf,download:!0,children:"Download 3D canary (.glb)"}),o.jsx(Gn,{href:"#playground",$variant:"secondary",children:"Preview in playground ↓"})]})]})]})})}const Eb=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
    margin-bottom: ${({theme:n})=>n.jam.space[8]};
  }
`,zb=C.ol`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[8]};
  padding: 0;
  margin: 0 0 ${({theme:n})=>n.jam.space[12]};
  list-style: none;

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[6]};
  }
`,hg=C.li`
  height: 100%;
  padding-top: ${({theme:n})=>n.jam.space[6]};
  border-top: 2px solid ${({theme:n})=>n.jam.color.magenta};

  h3 {
    max-width: 26ch;
    margin-bottom: ${({theme:n})=>n.jam.space[3]};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(1.15rem, 1.6vw, 1.45rem);
    font-weight: 700;
  }

  p {
    margin: 0;
    color: ${({theme:n})=>n.jam.color.muted};
  }
`,gg=C.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
  color: ${({theme:n})=>n.jam.color.cyan};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  font-variant-numeric: tabular-nums;

  img { object-fit: contain; }
`,wb=C.div`
  padding-top: ${({theme:n})=>n.jam.space[8]};
  border-top: ${({theme:n})=>n.jam.border.hairline};
  margin-bottom: ${({theme:n})=>n.jam.space[8]};
`,Ab=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[3]} ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};

  p {
    margin: 0;
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: ${({theme:n})=>n.jam.type.small};
    max-width: 58ch;
  }
`,Ob=C.span`
  color: ${({theme:n})=>n.jam.color.heading};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 1rem;
  font-weight: 700;
`,_b=C.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[3]};
  list-style: none;
  padding: 0;
  margin: 0;

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    grid-template-columns: 1fr;
  }
`,Nb=C.a`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: ${({theme:n})=>n.jam.space[4]};
  border: ${({theme:n})=>n.jam.border.hairline};
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: rgb(255 255 255 / .02);
  text-decoration: none;

  strong {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: ${({theme:n})=>n.jam.color.heading};
    font-size: ${({theme:n})=>n.jam.type.small};
    font-weight: 600;
  }

  strong span {
    color: ${({theme:n})=>n.jam.color.cyan};
  }

  > span {
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: 0.8125rem;
  }

  &:hover {
    border-color: ${({theme:n})=>n.jam.color.cyan};
    background: rgb(1 255 255 / .05);
    transform: translateY(-2px);
  }
`,Mb=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    flex-direction: column;
    align-items: stretch;
  }
`;function Cb(n){const s=new URL(n);return s.searchParams.delete("embedded"),s.href}function Db({experience:n,children:s}){const[d,r]=St.useState(!1),h=St.useRef(null),x=St.useRef(!1),O=`${n.id}-stage`,_=n.controlsHint?`${n.id}-controls`:void 0;return St.useEffect(()=>{var z;!d&&x.current&&((z=h.current)==null||z.focus())},[d]),o.jsx(Ub,{id:O,role:"region","aria-label":n.title,children:d?o.jsx(Rb,{experience:n,onClose:()=>r(!1)}):o.jsxs($b,{children:[s,o.jsxs(Hb,{children:[o.jsx("h3",{children:n.title}),o.jsx("p",{children:n.tagline}),n.controlsHint&&o.jsx(Bb,{id:_,children:n.controlsHint}),o.jsxs(gf,{children:[o.jsxs(Rc,{ref:h,type:"button","aria-controls":O,"aria-describedby":_,onClick:()=>{x.current=!0,r(!0)},children:[n.action," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("a",{href:n.href,target:"_blank",rel:"noreferrer",children:"Open in new tab"})]})]})]})})}function Rb({experience:n,onClose:s}){const[d,r]=St.useState(!1),[h,x]=St.useState(""),O=St.useRef(null);async function _(){if(O.current)try{await O.current.requestFullscreen(),x("")}catch{x("Fullscreen is unavailable. Open in a new tab instead.")}}return o.jsxs(o.Fragment,{children:[o.jsxs(Yb,{children:[o.jsxs("div",{children:[o.jsx("strong",{children:n.title}),n.controlsHint&&o.jsx("span",{children:n.controlsHint})]}),o.jsxs(gf,{children:[o.jsxs(Rc,{as:"a",href:n.href,target:"_blank",rel:"noreferrer",children:["Open in new tab ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),document.fullscreenEnabled&&o.jsx(Rc,{type:"button",onClick:_,disabled:!d,children:"Fullscreen"}),o.jsx(Rc,{type:"button",onClick:s,autoFocus:!0,children:n.closeLabel})]})]}),h&&o.jsx(Gb,{role:"status",children:h}),o.jsxs(qb,{"aria-busy":!d,children:[!d&&o.jsxs(Lb,{role:"status",children:[o.jsxs("strong",{children:["Loading ",n.title,"…"]}),o.jsx("span",{children:"If it does not appear, use “Open in new tab”."})]}),o.jsx("iframe",{ref:O,src:n.src,title:`${n.title} interactive player`,allow:"fullscreen; gamepad",allowFullScreen:!0,onLoad:()=>r(!0),tabIndex:d?0:-1,style:{opacity:d?1:0}})]})]})}const Ub=C.div`
  overflow: hidden;
  background: ${({theme:n})=>n.jam.color.media};
  border: ${({theme:n})=>n.jam.border.hairline};
  border-radius: ${({theme:n})=>n.jam.radius.panel};
  box-shadow: ${({theme:n})=>n.jam.shadow.sunken};
`,$b=C.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
  }
`,Hb=C.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
  padding: ${({theme:n})=>n.jam.space[8]};
  h3 { margin-bottom: ${({theme:n})=>n.jam.space[4]}; }
  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    padding: ${({theme:n})=>n.jam.space[6]};
  }
`,Bb=C.p`
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
`,gf=C.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({theme:n})=>n.jam.space[3]};
  > a { display: inline-flex; align-items: center; min-height: 44px; }
`,Rc=C.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({theme:n})=>n.jam.space[2]};
  min-height: 44px;
  padding: ${({theme:n})=>n.jam.space[2]} ${({theme:n})=>n.jam.space[4]};
  border: ${({theme:n})=>n.jam.border.hairline};
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: transparent;
  color: ${({theme:n})=>n.jam.color.cyan};
  font-size: ${({theme:n})=>n.jam.type.body};
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  &:hover:not(:disabled) {
    background: ${({theme:n})=>n.jam.color.raised};
    color: ${({theme:n})=>n.jam.color.heading};
    border-color: ${({theme:n})=>n.jam.color.cyan};
    text-decoration: none;
  }
  &:focus-visible {
    outline: 2px solid ${({theme:n})=>n.jam.color.cyan};
    outline-offset: 4px;
  }
  &:disabled { color: ${({theme:n})=>n.jam.color.muted}; cursor: default; }
`,Yb=C.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({theme:n})=>n.jam.space[4]};
  padding: ${({theme:n})=>n.jam.space[4]};
  border-bottom: ${({theme:n})=>n.jam.border.hairline};
  font-size: ${({theme:n})=>n.jam.type.small};
  color: ${({theme:n})=>n.jam.color.muted};
  > div:first-child { display: grid; gap: ${({theme:n})=>n.jam.space[1]}; }
  strong { color: ${({theme:n})=>n.jam.color.heading}; }
  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    align-items: stretch;
    flex-direction: column;
    ${gf} { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    a { grid-column: 1 / -1; }
  }
`,Gb=C.p`
  padding: ${({theme:n})=>n.jam.space[4]};
  margin: 0;
  font-size: ${({theme:n})=>n.jam.type.small};
`,qb=C.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  iframe { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border: 0; }
  iframe:fullscreen { background: ${({theme:n})=>n.jam.color.media}; }
  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    aspect-ratio: auto;
    height: 520px;
  }
`,Lb=C.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  padding: ${({theme:n})=>n.jam.space[6]};
  text-align: center;
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
  strong { color: ${({theme:n})=>n.jam.color.heading}; font-size: ${({theme:n})=>n.jam.type.body}; }
  &::before { content: ''; width: 32px; border-top: 2px solid ${({theme:n})=>n.jam.color.cyan}; }
`,Xb={id:"canary-playground",title:"Asset playground",tagline:"Preview every animation clip, adjust playback speed and orbit the supplied 3D canary rig.",src:og,href:Cb(og),action:"Launch playground",closeLabel:"Close playground"},Vb=[{name:"Three.js manual",description:"Set up a browser scene.",href:"https://threejs.org/manual/#en/creating-a-scene"},{name:"Asset Hub docs",description:"Assets, NFTs and network capabilities.",href:"https://developers.polkadot.com/wiki/learn/how-to/what-is-asset-hub/"},{name:"Society pallet",description:"Membership, voting and incentives.",href:"https://paritytech.github.io/polkadot-sdk/master/pallet_society/index.html"},{name:"OpenGov",description:"Public governance and collective rules.",href:"https://developers.polkadot.com/reference/governance/"}];function Qb(){return o.jsx(Zb,{id:"playground","aria-labelledby":"playground-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"06 / Playground"}),o.jsxs(Kb,{children:[o.jsx("h2",{id:"playground-title",children:"Inspect the canary."}),o.jsx(gl,{children:"Test the rigged 3D model and its animations right in the browser, then drop the .glb into your scene. An optimized 2D canary kit is coming to the playground too."})]})]}),o.jsx(Xt,{delay:80,children:o.jsx(Jb,{children:o.jsx(Db,{experience:Xb,children:o.jsxs(kb,{"aria-hidden":"true",children:[o.jsx("span",{children:"Canary / Animation study"}),o.jsx("img",{src:Yc("gamejam-canary.png"),alt:"",width:"880",height:"880",loading:"lazy"}),o.jsxs("div",{children:[o.jsx("span",{children:"Model"}),o.jsx("span",{children:"Motion"}),o.jsx("span",{children:"Camera"})]})]})})})}),o.jsx(Xt,{delay:140,children:o.jsxs(Fb,{"aria-label":"Builder downloads and documentation",children:[o.jsxs(Pb,{children:[o.jsxs(Wb,{children:[o.jsx("h3",{children:"Start with the rig"}),o.jsx(Ib,{children:"2D kit coming soon"})]}),o.jsx("p",{children:"The supplied 3D canary model and full animation set in one .glb package."}),o.jsx(Gn,{href:hf,download:!0,children:"Download 3D canary (.glb)"})]}),o.jsx(t3,{role:"list",children:Vb.map(n=>o.jsx("li",{children:o.jsxs("a",{href:n.href,target:"_blank",rel:"noreferrer",children:[o.jsxs("strong",{children:[n.name," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("span",{children:n.description})]})},n.name))})]})})]})})}const Zb=C(Xn)`
  border-bottom: ${({theme:n})=>n.jam.border.hairline};
  background: ${({theme:n})=>n.jam.color.media};
`,Kb=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[8]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
  }
`,Jb=C.div`
  margin-top: ${({theme:n})=>n.jam.space[6]};
`,kb=C.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 330px;
  padding: ${({theme:n})=>n.jam.space[8]};
  overflow: hidden;
  isolation: isolate;
  background:
    linear-gradient(rgb(1 255 255 / .08) 1px, transparent 1px),
    linear-gradient(90deg, rgb(1 255 255 / .08) 1px, transparent 1px),
    radial-gradient(ellipse at center, #143942, #071018 72%);
  background-size: 32px 32px, 32px 32px, auto;
  > span, > div { position: relative; z-index: 1; }
  > span {
    color: ${({theme:n})=>n.jam.color.cyan};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 0.6875rem;
    letter-spacing: .14em;
    text-transform: uppercase;
  }
  img {
    position: absolute;
    width: 74%;
    height: 100%;
    top: -2%;
    left: 13%;
    object-fit: contain;
    filter: drop-shadow(0 0 22px rgb(1 255 255 / .22));
  }
  > div { display: flex; gap: ${({theme:n})=>n.jam.space[2]}; }
  > div span {
    padding: ${({theme:n})=>n.jam.space[1]} ${({theme:n})=>n.jam.space[2]};
    border: 1px solid rgb(1 255 255 / .3);
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: 0.75rem;
    background: rgb(7 16 24 / .82);
  }
  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    min-height: 220px;
    padding: ${({theme:n})=>n.jam.space[6]};
    > span { font-size: .65rem; }
  }
`,Fb=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  align-items: start;
  gap: ${({theme:n})=>n.jam.space[8]};
  padding-top: ${({theme:n})=>n.jam.space[8]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.hero}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[6]};
  }
`,Wb=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  margin-bottom: ${({theme:n})=>n.jam.space[2]};

  h3 {
    margin: 0;
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 1.05rem;
    font-weight: 700;
  }
`,Ib=C.span`
  padding: 3px 8px;
  border: 1px solid rgb(1 255 255 / .35);
  border-radius: ${({theme:n})=>n.jam.radius.control};
  background: rgb(1 255 255 / .07);
  color: ${({theme:n})=>n.jam.color.cyan};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`,Pb=C.div`
  p {
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: ${({theme:n})=>n.jam.type.small};
    margin-bottom: ${({theme:n})=>n.jam.space[6]};
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    ${Gn} { width: 100%; text-align: center; }
  }
`,t3=C.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[3]};
  list-style: none;
  padding: 0;
  margin: 0;

  a {
    display: flex;
    flex-direction: column;
    gap: 2px;
    height: 100%;
    padding: ${({theme:n})=>n.jam.space[4]};
    border: ${({theme:n})=>n.jam.border.hairline};
    border-radius: ${({theme:n})=>n.jam.radius.control};
    background: rgb(255 255 255 / .02);
    text-decoration: none;
  }

  a:hover {
    border-color: ${({theme:n})=>n.jam.color.cyan};
    background: rgb(1 255 255 / .05);
    transform: translateY(-2px);
  }

  strong {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: ${({theme:n})=>n.jam.color.heading};
    font-size: ${({theme:n})=>n.jam.type.small};
    font-weight: 600;
  }

  strong span { color: ${({theme:n})=>n.jam.color.cyan}; }

  a > span {
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: 0.8125rem;
    line-height: 1.45;
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.compact}) {
    grid-template-columns: 1fr;
  }
`;function e3(){return o.jsx(df,{id:"categories","aria-labelledby":"categories-title",children:o.jsxs(pa,{children:[o.jsxs(Xt,{children:[o.jsx(Ll,{children:"05 / Awards"}),o.jsxs(n3,{children:[o.jsx("h2",{id:"categories-title",children:"Four ways to win."}),o.jsx(gl,{children:"Clever games built around the canary and Kusama's philosophy can win open tracks without touching a wallet. The bigger prizes go to games where the stack drives play."})]})]}),o.jsx(Xt,{delay:60,children:o.jsxs(pg,{children:[o.jsxs(yg,{$tone:"cyan",children:[o.jsx(Bc,{tone:"cyan"}),o.jsx("span",{children:"Open entry · Canary + Kusama ethos"})]}),o.jsx(vg,{children:a3.map(n=>o.jsxs(bg,{$tone:"cyan",children:[o.jsxs(jg,{children:[o.jsx("span",{className:"num",children:n.number}),o.jsx("span",{className:"tag",children:n.tag})]}),o.jsx("h3",{children:n.name}),o.jsx("p",{className:"focus",children:n.focus}),o.jsx("p",{children:n.description})]},n.name))})]})}),o.jsx(Xt,{delay:140,children:o.jsxs(pg,{children:[o.jsxs(yg,{$tone:"magenta",children:[o.jsx(Bc,{tone:"magenta"}),o.jsx("span",{children:"Bigger prizes · Kusama / Polkadot stack"})]}),o.jsx(vg,{children:l3.map(n=>o.jsxs(bg,{$tone:"magenta",$featured:n.featured,children:[o.jsxs(jg,{children:[o.jsx("span",{className:"num",children:n.number}),o.jsx("span",{className:"tag",children:n.tag})]}),o.jsx("h3",{children:n.name}),o.jsx("p",{className:"focus",children:n.focus}),o.jsx("p",{children:n.description})]},n.name))})]})}),o.jsx(Xt,{delay:200,children:o.jsxs(i3,{"aria-label":"Example playable experiments",children:[o.jsxs(u3,{children:[o.jsx("h3",{children:"What could players build?"}),o.jsx("p",{children:"Use Three.js and any coding agents. We judge the game, not the prompt count."})]}),o.jsxs(c3,{role:"list",children:[o.jsx("li",{children:"A world whose rules change by vote."}),o.jsx("li",{children:"A level co-authored by many hands."}),o.jsx("li",{children:"A shared mission shaped by Society membership."})]})]})})]})})}const a3=[{number:"01",tag:"Open entry",name:"Creativity",focus:"Make something unexpected.",description:"Original art direction, inventive use of the 3D or 2D canary, or a sharp playable take on Kusama’s culture and philosophy."},{number:"02",tag:"Open entry",name:"Gameplay",focus:"Make it impossible to put down.",description:"Tight mechanics, strong game feel and genuine replayability, whether pure browser craft or chain-driven play."}],l3=[{number:"03",tag:"Bigger prize",name:"Technical expertise",focus:"Make the stack essential.",description:"Working integrations with PolkaVM / pallet-revive contracts, Asset Hub assets, PAPI, XCM or verifiable on-chain state.",featured:!1},{number:"04",tag:"Grand prize",name:"Overall / General",focus:"Creativity × on-chain depth.",description:"The top award: uniting standout gameplay, creative vision and deep Kusama/Polkadot integration. A wallet button alone is not enough.",featured:!0}],n3=C.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  align-items: end;
  gap: ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[12]};

  h2, p { margin-bottom: 0; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
    margin-bottom: ${({theme:n})=>n.jam.space[8]};
  }
`,pg=C.div`
  margin-bottom: ${({theme:n})=>n.jam.space[12]};
`,yg=C.div`
  display: flex;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  margin-bottom: ${({theme:n})=>n.jam.space[4]};
  color: ${({theme:n,$tone:s})=>s==="cyan"?n.jam.color.cyan:n.jam.color.magentaDM};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,vg=C.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[6]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
  }
`,bg=C.article`
  padding: ${({theme:n})=>n.jam.space[8]};
  border: ${({theme:n})=>n.jam.border.hairline};
  border-top: 2px solid ${({theme:n,$tone:s})=>n.jam.color[s]};
  border-radius: ${({theme:n})=>n.jam.radius.panel};
  background: ${({theme:n,$featured:s})=>s?`linear-gradient(155deg, color-mix(in srgb, ${n.jam.color.magenta} 16%, ${n.jam.color.panel}), ${n.jam.color.panel} 64%)`:"rgb(255 255 255 / .02)"};
  transition: transform ${({theme:n})=>n.jam.motion.fast} ${({theme:n})=>n.jam.motion.ease},
    border-color ${({theme:n})=>n.jam.motion.fast} ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({theme:n,$tone:s})=>`color-mix(in srgb, ${n.jam.color[s]} 55%, transparent)`};
  }

  h3 {
    margin: ${({theme:n})=>n.jam.space[4]} 0 ${({theme:n})=>n.jam.space[2]};
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: clamp(1.2rem, 1.6vw, 1.45rem);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .focus {
    margin-bottom: ${({theme:n})=>n.jam.space[4]};
    color: ${({theme:n,$tone:s})=>s==="cyan"?n.jam.color.cyan:n.jam.color.heading};
    font-weight: 600;
  }

  p:last-child {
    margin-bottom: 0;
    color: ${({theme:n})=>n.jam.color.muted};
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    padding: ${({theme:n})=>n.jam.space[6]};
  }
`,jg=C.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[4]};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  .num {
    color: ${({theme:n})=>n.jam.color.muted};
    font-variant-numeric: tabular-nums;
  }

  .tag {
    padding: 3px 8px;
    border: ${({theme:n})=>n.jam.border.hairline};
    border-radius: ${({theme:n})=>n.jam.radius.control};
    color: ${({theme:n})=>n.jam.color.text};
  }
`,i3=C.div`
  padding-top: ${({theme:n})=>n.jam.space[8]};
  border-top: ${({theme:n})=>n.jam.border.hairline};
`,u3=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[2]} ${({theme:n})=>n.jam.space[8]};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};

  h3 {
    margin: 0;
    font-family: ${({theme:n})=>n.jam.font.display};
    font-size: 1.05rem;
    font-weight: 700;
  }

  p {
    margin: 0;
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: ${({theme:n})=>n.jam.type.small};
  }
`,c3=C.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[6]};
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    padding: ${({theme:n})=>n.jam.space[3]} 0 ${({theme:n})=>n.jam.space[3]} ${({theme:n})=>n.jam.space[4]};
    border-left: 2px solid ${({theme:n})=>n.jam.color.magenta};
    color: ${({theme:n})=>n.jam.color.heading};
    font-weight: 500;
    line-height: 1.45;
  }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
  }
`;function o3(){return o.jsx(Xn,{id:"faq","aria-labelledby":"faq-title",children:o.jsx(pa,{children:o.jsxs(Xt,{children:[o.jsx(Ll,{children:"07 / FAQ"}),o.jsxs(b2,{children:[o.jsxs(r3,{children:[o.jsx("h2",{id:"faq-title",children:"Quick answers."}),o.jsx(gl,{children:"Key details about this Kusama Vision proposal, creative freedom and the stack."})]}),o.jsx(s3,{children:f3.map(n=>o.jsxs("details",{children:[o.jsx("summary",{children:n.title}),o.jsx("p",{children:n.answer})]},n.title))})]})]})})})}const r3=C.div`
  h2 { margin-bottom: ${({theme:n})=>n.jam.space[4]}; }
  p { margin-bottom: 0; }
`,s3=C.div`
  border-top: ${({theme:n})=>n.jam.border.hairline};

  && details {
    margin: 0;
    padding: 0;
    border-top: 0;
    border-bottom: ${({theme:n})=>n.jam.border.hairline};
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({theme:n})=>n.jam.space[4]};
    min-height: 56px;
    padding: ${({theme:n})=>n.jam.space[6]} ${({theme:n})=>n.jam.space[1]};
    color: ${({theme:n})=>n.jam.color.heading};
    font-weight: 600;
    cursor: pointer;
    list-style: none;
  }

  summary:hover {
    color: ${({theme:n})=>n.jam.color.cyan};
  }

  summary::-webkit-details-marker { display: none; }

  summary::after {
    content: '';
    flex: 0 0 8px;
    width: 8px;
    height: 8px;
    margin-right: ${({theme:n})=>n.jam.space[1]};
    border-right: 2px solid ${({theme:n})=>n.jam.color.cyan};
    border-bottom: 2px solid ${({theme:n})=>n.jam.color.cyan};
    transform: rotate(45deg);
    transition: transform ${({theme:n})=>n.jam.motion.fast} ${({theme:n})=>n.jam.motion.ease};
  }

  details[open] summary::after { transform: rotate(225deg); }

  summary:focus-visible {
    outline: 2px solid ${({theme:n})=>n.jam.color.cyan};
    outline-offset: 4px;
  }

  && details p {
    max-width: ${({theme:n})=>n.jam.layout.reading};
    margin: 0;
    padding: 0 ${({theme:n})=>n.jam.space[1]} ${({theme:n})=>n.jam.space[6]};
    color: ${({theme:n})=>n.jam.color.muted};
  }

  @media (prefers-reduced-motion: reduce) {
    summary::after { transition: none; }
  }
`,f3=[{title:"Can I enter now?",answer:"Not yet. This is a draft proposal for Kusama Vision targeting March 2027. Final dates, prize pool and submission guidelines will open once funded."},{title:"Can I make a 2D game instead of 3D?",answer:"Yes. You have full creative freedom to use the canary in 3D or 2D. The rigged 3D .glb is ready today, and an optimized 2D version will be added to the playground later."},{title:"Do I have to connect to a blockchain?",answer:"Not to enter. You only need the animated canary and a clear Kusama reference. Clever games built around Kusama’s canary assets and philosophy can win Creativity or Gameplay, while Technical expertise and the Grand prize require real Kusama/Polkadot stack integration."},{title:"Do I have to use a specific AI tool?",answer:"No. Use any coding agents you like, or build completely by hand. There is no minimum or maximum percentage of AI-written code. Only the finished game matters."},{title:"Which parts of the stack should I build with?",answer:"Kusama Asset Hub assets and NFTs, PolkaVM / pallet-revive smart contracts, polkadot-api (PAPI), XCM, People chain identity or the Society pallet. Show clearly what runs on-chain and check runtime support on your target network."},{title:"Game Jam meets JAM?",answer:"A good pun and a real research direction. JAM (Join-Accumulate Machine) is the proposed successor to the relay chain. Experimental JAM entries are welcome; just label them clearly and name the implementation you use."}];function d3(){return o.jsx(m3,{children:o.jsxs(h3,{children:[o.jsx(g3,{children:o.jsx(mf,{})}),o.jsxs(p3,{children:[o.jsxs("p",{children:["Draft proposal for Kusama Vision by Lauro Gripa (",o.jsx("a",{href:"https://x.com/laurogripa",target:"_blank",rel:"noreferrer",children:"@laurogripa"}),")"]}),o.jsxs(y3,{children:[o.jsx("a",{href:hf,rel:"noreferrer",children:"Download 3D canary (.glb)"}),o.jsx("a",{href:"https://kusama.network/vision",target:"_blank",rel:"noreferrer",children:"Kusama Vision ↗"}),o.jsx("a",{href:"#top",children:"Back to top ↑"})]})]})]})})}const m3=C.footer`
  border-top: ${({theme:n})=>n.jam.border.hairline};
  background: ${({theme:n})=>n.jam.color.ink};
`,h3=C(pa)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[8]};
  padding-block: ${({theme:n})=>n.jam.space[8]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({theme:n})=>n.jam.space[6]};
  }
`,g3=C.div`
  width: 240px;
  max-width: 100%;
  flex-shrink: 0;

  svg { display: block; width: 100%; height: auto; }
`,p3=C.div`
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};

  p {
    margin-bottom: ${({theme:n})=>n.jam.space[2]};
    color: ${({theme:n})=>n.jam.color.heading};
    font-weight: 500;
  }
`,y3=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[2]} ${({theme:n})=>n.jam.space[6]};

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
`,v3=()=>{const[n,s]=St.useState(!1);return St.useEffect(()=>{const d=document.title;return document.title="Kusama Game Jam 2027 · Proposal for Kusama Vision",()=>{document.title=d}},[]),o.jsxs(y2,{children:[o.jsx(O2,{heroDocked:n}),o.jsxs("main",{id:"main-content",tabIndex:-1,children:[o.jsx(Y2,{onDockChange:s}),o.jsx(ab,{}),o.jsx(fb,{}),o.jsx(hb,{}),o.jsx(vb,{}),o.jsx(Tb,{}),o.jsx(e3,{}),o.jsx(Qb,{}),o.jsx(o3,{})]}),o.jsx(d3,{})]})};nv.createRoot(document.getElementById("root")).render(o.jsxs(r2,{theme:g2,children:[o.jsx(p2,{}),o.jsx(v3,{})]}));
