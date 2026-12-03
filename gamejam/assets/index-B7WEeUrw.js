(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))r(g);new MutationObserver(g=>{for(const x of g)if(x.type==="childList")for(const O of x.addedNodes)O.tagName==="LINK"&&O.rel==="modulepreload"&&r(O)}).observe(document,{childList:!0,subtree:!0});function d(g){const x={};return g.integrity&&(x.integrity=g.integrity),g.referrerPolicy&&(x.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?x.credentials="include":g.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function r(g){if(g.ep)return;g.ep=!0;const x=d(g);fetch(g.href,x)}})();function Ky(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var As={exports:{}},Hi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y0;function Jy(){if(Y0)return Hi;Y0=1;var n=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function d(r,g,x){var O=null;if(x!==void 0&&(O=""+x),g.key!==void 0&&(O=""+g.key),"key"in g){x={};for(var N in g)N!=="key"&&(x[N]=g[N])}else x=g;return g=x.ref,{$$typeof:n,type:r,key:O,ref:g!==void 0?g:null,props:x}}return Hi.Fragment=s,Hi.jsx=d,Hi.jsxs=d,Hi}var G0;function ky(){return G0||(G0=1,As.exports=Jy()),As.exports}var o=ky(),Os={exports:{}},Bi={},_s={exports:{}},Ns={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q0;function Fy(){return q0||(q0=1,(function(n){function s(U,Y){var V=U.length;U.push(Y);t:for(;0<V;){var yt=V-1>>>1,ft=U[yt];if(0<g(ft,Y))U[yt]=Y,U[V]=ft,V=yt;else break t}}function d(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var Y=U[0],V=U.pop();if(V!==Y){U[0]=V;t:for(var yt=0,ft=U.length,Ct=ft>>>1;yt<Ct;){var lt=2*(yt+1)-1,Et=U[lt],m=lt+1,_=U[m];if(0>g(Et,V))m<ft&&0>g(_,Et)?(U[yt]=_,U[m]=V,yt=m):(U[yt]=Et,U[lt]=V,yt=lt);else if(m<ft&&0>g(_,V))U[yt]=_,U[m]=V,yt=m;else break t}}return Y}function g(U,Y){var V=U.sortIndex-Y.sortIndex;return V!==0?V:U.id-Y.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var x=performance;n.unstable_now=function(){return x.now()}}else{var O=Date,N=O.now();n.unstable_now=function(){return O.now()-N}}var z=[],$=[],M=1,j=null,D=3,P=!1,k=!1,at=!1,F=!1,st=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,it=typeof setImmediate<"u"?setImmediate:null;function ut(U){for(var Y=d($);Y!==null;){if(Y.callback===null)r($);else if(Y.startTime<=U)r($),Y.sortIndex=Y.expirationTime,s(z,Y);else break;Y=d($)}}function gt(U){if(at=!1,ut(U),!k)if(d(z)!==null)k=!0,ct||(ct=!0,At());else{var Y=d($);Y!==null&&Nt(gt,Y.startTime-U)}}var ct=!1,R=-1,L=5,kt=-1;function W(){return F?!0:!(n.unstable_now()-kt<L)}function vt(){if(F=!1,ct){var U=n.unstable_now();kt=U;var Y=!0;try{t:{k=!1,at&&(at=!1,q(R),R=-1),P=!0;var V=D;try{e:{for(ut(U),j=d(z);j!==null&&!(j.expirationTime>U&&W());){var yt=j.callback;if(typeof yt=="function"){j.callback=null,D=j.priorityLevel;var ft=yt(j.expirationTime<=U);if(U=n.unstable_now(),typeof ft=="function"){j.callback=ft,ut(U),Y=!0;break e}j===d(z)&&r(z),ut(U)}else r(z);j=d(z)}if(j!==null)Y=!0;else{var Ct=d($);Ct!==null&&Nt(gt,Ct.startTime-U),Y=!1}}break t}finally{j=null,D=V,P=!1}Y=void 0}}finally{Y?At():ct=!1}}}var At;if(typeof it=="function")At=function(){it(vt)};else if(typeof MessageChannel<"u"){var pt=new MessageChannel,Bt=pt.port2;pt.port1.onmessage=vt,At=function(){Bt.postMessage(null)}}else At=function(){st(vt,0)};function Nt(U,Y){R=st(function(){U(n.unstable_now())},Y)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(U){U.callback=null},n.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<U?Math.floor(1e3/U):5},n.unstable_getCurrentPriorityLevel=function(){return D},n.unstable_next=function(U){switch(D){case 1:case 2:case 3:var Y=3;break;default:Y=D}var V=D;D=Y;try{return U()}finally{D=V}},n.unstable_requestPaint=function(){F=!0},n.unstable_runWithPriority=function(U,Y){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var V=D;D=U;try{return Y()}finally{D=V}},n.unstable_scheduleCallback=function(U,Y,V){var yt=n.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?yt+V:yt):V=yt,U){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=V+ft,U={id:M++,callback:Y,priorityLevel:U,startTime:V,expirationTime:ft,sortIndex:-1},V>yt?(U.sortIndex=V,s($,U),d(z)===null&&U===d($)&&(at?(q(R),R=-1):at=!0,Nt(gt,V-yt))):(U.sortIndex=ft,s(z,U),k||P||(k=!0,ct||(ct=!0,At()))),U},n.unstable_shouldYield=W,n.unstable_wrapCallback=function(U){var Y=D;return function(){var V=D;D=Y;try{return U.apply(this,arguments)}finally{D=V}}}})(Ns)),Ns}var L0;function Wy(){return L0||(L0=1,_s.exports=Fy()),_s.exports}var Ms={exports:{}},et={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X0;function Iy(){if(X0)return et;X0=1;var n=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),x=Symbol.for("react.consumer"),O=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),D=Symbol.for("react.view_transition"),P=Symbol.iterator;function k(m){return m===null||typeof m!="object"?null:(m=P&&m[P]||m["@@iterator"],typeof m=="function"?m:null)}var at={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},F=Object.assign,st={};function q(m,_,Q){this.props=m,this.context=_,this.refs=st,this.updater=Q||at}q.prototype.isReactComponent={},q.prototype.setState=function(m,_){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,_,"setState")},q.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function it(){}it.prototype=q.prototype;function ut(m,_,Q){this.props=m,this.context=_,this.refs=st,this.updater=Q||at}var gt=ut.prototype=new it;gt.constructor=ut,F(gt,q.prototype),gt.isPureReactComponent=!0;var ct=Array.isArray;function R(){}var L={H:null,A:null,T:null,S:null},kt=Object.prototype.hasOwnProperty;function W(m,_,Q){var G=Q.ref;return{$$typeof:n,type:m,key:_,ref:G!==void 0?G:null,props:Q}}function vt(m,_){return W(m.type,_,m.props)}function At(m){return typeof m=="object"&&m!==null&&m.$$typeof===n}function pt(m){var _={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(Q){return _[Q]})}var Bt=/\/+/g;function Nt(m,_){return typeof m=="object"&&m!==null&&m.key!=null?pt(""+m.key):_.toString(36)}function U(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(R,R):(m.status="pending",m.then(function(_){m.status==="pending"&&(m.status="fulfilled",m.value=_)},function(_){m.status==="pending"&&(m.status="rejected",m.reason=_)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function Y(m,_,Q,G,J){var dt=typeof m;(dt==="undefined"||dt==="boolean")&&(m=null);var nt=!1;if(m===null)nt=!0;else switch(dt){case"bigint":case"string":case"number":nt=!0;break;case"object":switch(m.$$typeof){case n:case s:nt=!0;break;case M:return nt=m._init,Y(nt(m._payload),_,Q,G,J)}}if(nt)return J=J(m),nt=G===""?"."+Nt(m,0):G,ct(J)?(Q="",nt!=null&&(Q=nt.replace(Bt,"$&/")+"/"),Y(J,_,Q,"",function(ya){return ya})):J!=null&&(At(J)&&(J=vt(J,Q+(J.key==null||m&&m.key===J.key?"":(""+J.key).replace(Bt,"$&/")+"/")+nt)),_.push(J)),1;nt=0;var Z=G===""?".":G+":";if(ct(m))for(var tt=0;tt<m.length;tt++)G=m[tt],dt=Z+Nt(G,tt),nt+=Y(G,_,Q,dt,J);else if(tt=k(m),typeof tt=="function")for(m=tt.call(m),tt=0;!(G=m.next()).done;)G=G.value,dt=Z+Nt(G,tt++),nt+=Y(G,_,Q,dt,J);else if(dt==="object"){if(typeof m.then=="function")return Y(U(m),_,Q,G,J);throw _=String(m),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.")}return nt}function V(m,_,Q){if(m==null)return m;var G=[],J=0;return Y(m,G,"","",function(dt){return _.call(Q,dt,J++)}),G}function yt(m){if(m._status===-1){var _=m._result,Q=_();Q.then(function(G){(m._status===0||m._status===-1)&&(m._status=1,m._result=G,Q.status===void 0&&(Q.status="fulfilled",Q.value=G))},function(G){(m._status===0||m._status===-1)&&(m._status=2,m._result=G,Q.status===void 0&&(Q.status="rejected",Q.reason=G))}),m._status===-1&&(m._status=0,m._result=Q)}if(m._status===1)return m._result.default;throw m._result}var ft=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function Ct(m){var _=L.T,Q={};Q.types=_!==null?_.types:null,L.T=Q;try{var G=m(),J=L.S;J!==null&&J(Q,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(R,ft)}catch(dt){ft(dt)}finally{_!==null&&Q.types!==null&&(_.types=Q.types),L.T=_}}function lt(m){var _=L.T;if(_!==null){var Q=_.types;Q===null?_.types=[m]:Q.indexOf(m)===-1&&Q.push(m)}else Ct(lt.bind(null,m))}var Et={map:V,forEach:function(m,_,Q){V(m,function(){_.apply(this,arguments)},Q)},count:function(m){var _=0;return V(m,function(){_++}),_},toArray:function(m){return V(m,function(_){return _})||[]},only:function(m){if(!At(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return et.Activity=j,et.Children=Et,et.Component=q,et.Fragment=d,et.Profiler=g,et.PureComponent=ut,et.StrictMode=r,et.Suspense=z,et.ViewTransition=D,et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,et.__COMPILER_RUNTIME={__proto__:null,c:function(m){return L.H.useMemoCache(m)}},et.addTransitionType=lt,et.cache=function(m){return function(){return m.apply(null,arguments)}},et.cacheSignal=function(){return null},et.cloneElement=function(m,_,Q){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var G=F({},m.props),J=m.key;if(_!=null)for(dt in _.key!==void 0&&(J=""+_.key),_)!kt.call(_,dt)||dt==="key"||dt==="__self"||dt==="__source"||dt==="ref"&&_.ref===void 0||(G[dt]=_[dt]);var dt=arguments.length-2;if(dt===1)G.children=Q;else if(1<dt){for(var nt=Array(dt),Z=0;Z<dt;Z++)nt[Z]=arguments[Z+2];G.children=nt}return W(m.type,J,G)},et.createContext=function(m){return m={$$typeof:O,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:x,_context:m},m},et.createElement=function(m,_,Q){var G,J={},dt=null;if(_!=null)for(G in _.key!==void 0&&(dt=""+_.key),_)kt.call(_,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(J[G]=_[G]);var nt=arguments.length-2;if(nt===1)J.children=Q;else if(1<nt){for(var Z=Array(nt),tt=0;tt<nt;tt++)Z[tt]=arguments[tt+2];J.children=Z}if(m&&m.defaultProps)for(G in nt=m.defaultProps,nt)J[G]===void 0&&(J[G]=nt[G]);return W(m,dt,J)},et.createRef=function(){return{current:null}},et.forwardRef=function(m){return{$$typeof:N,render:m}},et.isValidElement=At,et.lazy=function(m){return{$$typeof:M,_payload:{_status:-1,_result:m},_init:yt}},et.memo=function(m,_){return{$$typeof:$,type:m,compare:_===void 0?null:_}},et.startTransition=Ct,et.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},et.use=function(m){return L.H.use(m)},et.useActionState=function(m,_,Q){return L.H.useActionState(m,_,Q)},et.useCallback=function(m,_){return L.H.useCallback(m,_)},et.useContext=function(m){return L.H.useContext(m)},et.useDebugValue=function(){},et.useDeferredValue=function(m,_){return L.H.useDeferredValue(m,_)},et.useEffect=function(m,_){return L.H.useEffect(m,_)},et.useEffectEvent=function(m){return L.H.useEffectEvent(m)},et.useId=function(){return L.H.useId()},et.useImperativeHandle=function(m,_,Q){return L.H.useImperativeHandle(m,_,Q)},et.useInsertionEffect=function(m,_){return L.H.useInsertionEffect(m,_)},et.useLayoutEffect=function(m,_){return L.H.useLayoutEffect(m,_)},et.useMemo=function(m,_){return L.H.useMemo(m,_)},et.useOptimistic=function(m,_){return L.H.useOptimistic(m,_)},et.useReducer=function(m,_,Q){return L.H.useReducer(m,_,Q)},et.useRef=function(m){return L.H.useRef(m)},et.useState=function(m){return L.H.useState(m)},et.useSyncExternalStore=function(m,_,Q){return L.H.useSyncExternalStore(m,_,Q)},et.useTransition=function(){return L.H.useTransition()},et.version="19.3.1",et}var V0;function tf(){return V0||(V0=1,Ms.exports=Iy()),Ms.exports}var Cs={exports:{}},he={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q0;function Py(){if(Q0)return he;Q0=1;var n=tf();function s(M){var j="https://react.dev/errors/"+M;if(1<arguments.length){j+="?args[]="+encodeURIComponent(arguments[1]);for(var D=2;D<arguments.length;D++)j+="&args[]="+encodeURIComponent(arguments[D])}return"Minified React error #"+M+"; visit "+j+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var r={d:{f:d,r:function(){throw Error(s(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},g=Symbol.for("react.portal"),x=Symbol.for("react.recoverable"),O=Symbol.for("react.optimistic_key");function N(M,j,D){var P=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:g,key:P==null?null:P===O?O:""+P,children:M,containerInfo:j,implementation:D}}var z=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $(M,j){if(M==="font")return"";if(typeof j=="string")return j==="use-credentials"?j:""}return he.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,he.browser=function(M){return{$$typeof:x,_reason:M}},he.createPortal=function(M,j){var D=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!j||j.nodeType!==1&&j.nodeType!==9&&j.nodeType!==11)throw Error(s(299));return N(M,j,null,D)},he.flushSync=function(M){var j=z.T,D=r.p;try{if(z.T=null,r.p=2,M)return M()}finally{z.T=j,r.p=D,r.d.f()}},he.preconnect=function(M,j){typeof M=="string"&&(j?(j=j.crossOrigin,j=typeof j=="string"?j==="use-credentials"?j:"":void 0):j=null,r.d.C(M,j))},he.prefetchDNS=function(M){typeof M=="string"&&r.d.D(M)},he.preinit=function(M,j){if(typeof M=="string"&&j&&typeof j.as=="string"){var D=j.as,P=$(D,j.crossOrigin),k=typeof j.integrity=="string"?j.integrity:void 0,at=typeof j.fetchPriority=="string"?j.fetchPriority:void 0;D==="style"?r.d.S(M,typeof j.precedence=="string"?j.precedence:void 0,{crossOrigin:P,integrity:k,fetchPriority:at}):D==="script"&&r.d.X(M,{crossOrigin:P,integrity:k,fetchPriority:at,nonce:typeof j.nonce=="string"?j.nonce:void 0})}},he.preinitModule=function(M,j){if(typeof M=="string")if(typeof j=="object"&&j!==null){if(j.as==null||j.as==="script"){var D=$(j.as,j.crossOrigin);r.d.M(M,{crossOrigin:D,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0})}}else j==null&&r.d.M(M)},he.preload=function(M,j){if(typeof M=="string"&&typeof j=="object"&&j!==null&&typeof j.as=="string"){var D=j.as,P=$(D,j.crossOrigin);r.d.L(M,D,{crossOrigin:P,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,type:typeof j.type=="string"?j.type:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0,referrerPolicy:typeof j.referrerPolicy=="string"?j.referrerPolicy:void 0,imageSrcSet:typeof j.imageSrcSet=="string"?j.imageSrcSet:void 0,imageSizes:typeof j.imageSizes=="string"?j.imageSizes:void 0,media:typeof j.media=="string"?j.media:void 0})}},he.preloadModule=function(M,j){if(typeof M=="string")if(j){var D=$(j.as,j.crossOrigin);r.d.m(M,{as:typeof j.as=="string"&&j.as!=="script"?j.as:void 0,crossOrigin:D,integrity:typeof j.integrity=="string"?j.integrity:void 0,nonce:typeof j.nonce=="string"?j.nonce:void 0,fetchPriority:typeof j.fetchPriority=="string"?j.fetchPriority:void 0})}else r.d.m(M)},he.requestFormReset=function(M){r.d.r(M)},he.unstable_batchedUpdates=function(M,j){return M(j)},he.useFormState=function(M,j,D){return z.H.useFormState(M,j,D)},he.useFormStatus=function(){return z.H.useHostTransitionStatus()},he.version="19.3.1",he}var Z0;function tv(){if(Z0)return Cs.exports;Z0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(s){console.error(s)}}return n(),Cs.exports=Py(),Cs.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K0;function ev(){if(K0)return Bi;K0=1;var n=Wy(),s=tf(),d=tv();function r(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function x(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function O(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function N(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function z(t){if(x(t)!==t)throw Error(r(188))}function $(t){var e=t.alternate;if(!e){if(e=x(t),e===null)throw Error(r(188));return e!==t?null:t}for(var a=t,l=e;;){var i=a.return;if(i===null)break;var u=i.alternate;if(u===null){if(l=i.return,l!==null){a=l;continue}break}if(i.child===u.child){for(u=i.child;u;){if(u===a)return z(i),t;if(u===l)return z(i),e;u=u.sibling}throw Error(r(188))}if(a.return!==l.return)a=i,l=u;else{for(var c=!1,f=i.child;f;){if(f===a){c=!0,a=i,l=u;break}if(f===l){c=!0,l=i,a=u;break}f=f.sibling}if(!c){for(f=u.child;f;){if(f===a){c=!0,a=u,l=i;break}if(f===l){c=!0,l=u,a=i;break}f=f.sibling}if(!c)throw Error(r(189))}}if(a.alternate!==l)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:e}function M(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=M(t),e!==null)return e;t=t.sibling}return null}function j(t,e,a,l,i,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,l,i,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&j(t.child,e,a,l,i,u))return!0;t=t.sibling}return!1}function D(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function P(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function k(t){var e=[null,null],a=D(t);return a===null||at(e,t,a.child,{foundSelf:!1}),e}function at(t,e,a,l){for(;a!==null;){if(a===e)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&at(t,e,a.child,l))return!0;a=a.sibling}return!1}function F(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var st=null,q=null;function it(t,e,a){return t===a?!0:t===e?(st=t,!0):!1}function ut(t,e,a){return t===a?(q=t,!1):t===e?(q!==null&&(st=t),!0):!1}function gt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function ct(t,e,a){for(var l=0,i=t;i;i=a(i))l++;i=0;for(var u=e;u;u=a(u))i++;for(;0<l-i;)t=a(t),l--;for(;0<i-l;)e=a(e),i--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var R=Object.assign,L=Symbol.for("react.element"),kt=Symbol.for("react.transitional.element"),W=Symbol.for("react.portal"),vt=Symbol.for("react.fragment"),At=Symbol.for("react.strict_mode"),pt=Symbol.for("react.profiler"),Bt=Symbol.for("react.consumer"),Nt=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),Ct=Symbol.for("react.activity"),lt=Symbol.for("react.legacy_hidden"),Et=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),_=Symbol.for("react.recoverable"),Q=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=Q&&t[Q]||t["@@iterator"],typeof t=="function"?t:null)}var J=Symbol.for("react.client.reference");function dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case vt:return"Fragment";case pt:return"Profiler";case At:return"StrictMode";case Y:return"Suspense";case V:return"SuspenseList";case Ct:return"Activity";case m:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case W:return"Portal";case Nt:return t.displayName||"Context";case Bt:return(t._context.displayName||"Context")+".Consumer";case U:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return e=t.displayName||null,e!==null?e:dt(t.type)||"Memo";case ft:e=t._payload,t=t._init;try{return dt(t(e))}catch{}}return null}var nt=Array.isArray,Z=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,tt=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ya={pending:!1,data:null,method:null,action:null},Qc=[],Ll=-1;function aa(t){return{current:t}}function ce(t){0>Ll||(t.current=Qc[Ll],Qc[Ll]=null,Ll--)}function Yt(t,e){Ll++,Qc[Ll]=t.current,t.current=e}var la=aa(null),Xn=aa(null),Ua=aa(null),Ii=aa(null);function Pi(t,e){switch(Yt(Ua,e),Yt(Xn,t),Yt(la,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Jh(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Jh(e),t=kh(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ce(la),Yt(la,t)}function Xl(){ce(la),ce(Xn),ce(Ua)}function Zc(t){var e=t.memoizedState;e!==null&&(Mn._currentValue=e.memoizedState,Yt(Ii,t)),e=la.current;var a=kh(e,t.type);e!==a&&(Yt(Xn,t),Yt(la,a))}function tu(t){Xn.current===t&&(ce(la),ce(Xn)),Ii.current===t&&(ce(Ii),Mn._currentValue=ya)}var Kc,gf;function $a(t){if(Kc===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Kc=e&&e[1]||"",gf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Kc+t+gf}var Jc=!1;function kc(t,e){if(!t||Jc)return"";Jc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch(H){var y=H}Reflect.construct(t,[],A)}else{try{A.call()}catch(H){y=H}A=!1;try{var T=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),A=!0,new t}finally{A&&(T!==void 0?Object.defineProperty(t.prototype,"props",T):delete t.prototype.props)}}}else{try{throw Error()}catch(H){y=H}(A=t())&&typeof A.catch=="function"&&A.catch(function(){})}}catch(H){if(H&&y&&typeof H.stack=="string")return[H.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),c=u[0],f=u[1];if(c&&f){var h=c.split(`
`),b=f.split(`
`);for(i=l=0;l<h.length&&!h[l].includes("DetermineComponentFrameRoot");)l++;for(;i<b.length&&!b[i].includes("DetermineComponentFrameRoot");)i++;if(l===h.length||i===b.length)for(l=h.length-1,i=b.length-1;1<=l&&0<=i&&h[l]!==b[i];)i--;for(;1<=l&&0<=i;l--,i--)if(h[l]!==b[i]){if(l!==1||i!==1)do if(l--,i--,0>i||h[l]!==b[i]){var E=`
`+h[l].replace(" at new "," at ");return t.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",t.displayName)),E}while(1<=l&&0<=i);break}}}finally{Jc=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?$a(a):""}function Wg(t,e){switch(t.tag){case 26:case 27:case 5:return $a(t.type);case 16:return $a("Lazy");case 13:return t.child!==e&&e!==null?$a("Suspense Fallback"):$a("Suspense");case 19:return $a("SuspenseList");case 0:case 15:return kc(t.type,!1);case 11:return kc(t.type.render,!1);case 1:return kc(t.type,!0);case 31:return $a("Activity");case 30:return $a("ViewTransition");default:return""}}function pf(t){try{var e="",a=null;do e+=Wg(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Fc=Object.prototype.hasOwnProperty,Wc=n.unstable_scheduleCallback,Ic=n.unstable_cancelCallback,Ig=n.unstable_shouldYield,Pg=n.unstable_requestPaint,Ae=n.unstable_now,t1=n.unstable_getCurrentPriorityLevel,yf=n.unstable_ImmediatePriority,vf=n.unstable_UserBlockingPriority,eu=n.unstable_NormalPriority,e1=n.unstable_LowPriority,bf=n.unstable_IdlePriority,a1=n.log,l1=n.unstable_setDisableYieldValue,Vn=null,Oe=null;function Ha(t){if(typeof a1=="function"&&l1(t),Oe&&typeof Oe.setStrictMode=="function")try{Oe.setStrictMode(Vn,t)}catch{}}var _e=Math.clz32?Math.clz32:u1,n1=Math.log,i1=Math.LN2;function u1(t){return t>>>=0,t===0?32:31-(n1(t)/i1|0)|0}var au=256,lu=262144,nu=4194304;function gl(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function iu(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var i=0,u=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var f=l&134217727;return f!==0?(l=f&~u,l!==0?i=gl(l):(c&=f,c!==0?i=gl(c):a||(a=f&~t,a!==0&&(i=gl(a))))):(f=l&~u,f!==0?i=gl(f):c!==0?i=gl(c):a||(a=l&~t,a!==0&&(i=gl(a)))),i===0?0:e!==0&&e!==i&&(e&u)===0&&(u=i&-i,a=e&-e,u>=a||u===32&&(a&4194048)!==0)?e:i}function Qn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function jf(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-_e(a),i=1<<l;e|=t[l],a&=~i}return e}function c1(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xf(){var t=nu;return nu<<=1,(nu&62914560)===0&&(nu=4194304),t}function Pc(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Zn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function o1(t,e,a,l,i,u){var c=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var f=t.entanglements,h=t.expirationTimes,b=t.hiddenUpdates;for(a=c&~a;0<a;){var E=31-_e(a),A=1<<E;f[E]=0,h[E]=-1;var y=b[E];if(y!==null)for(b[E]=null,E=0;E<y.length;E++){var T=y[E];T!==null&&(T.lane&=-536870913)}a&=~A}l!==0&&Sf(t,l,0),u!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=u&~(c&~e))}function Sf(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-_e(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function Tf(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-_e(a),i=1<<l;i&e|t[l]&e&&(t[l]|=e),a&=~i}}function Ef(t,e){var a=e&-e;return a=(a&42)!==0?1:to(a),(a&(t.suspendedLanes|e))!==0?0:a}function to(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function eo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function zf(){var t=tt.p;return t!==0?t:(t=window.event,t===void 0?32:C0(t.type))}function wf(t,e){var a=tt.p;try{return tt.p=t,e()}finally{tt.p=a}}var va=Math.random().toString(36).slice(2),oe="__reactFiber$"+va,je="__reactProps$"+va,Vl="__reactContainer$"+va,Af="__reactEvents$"+va,r1="__reactListeners$"+va,s1="__reactHandles$"+va,Of="__reactResources$"+va,Kn="__reactMarker$"+va,uu="__reactLoad$"+va;function cu(t){delete t[oe],delete t[je],delete t[r1],delete t[s1]}function pl(t){var e;if(e=t[oe])return e;for(var a=t.parentNode;a;){if(e=a[Vl]||a[oe]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=d0(t);t!==null;){if(a=t[oe])return a;t=d0(t)}return e}t=a,a=t.parentNode}return null}function Ql(t){if(t=t[oe]||t[Vl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Jn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(r(33))}function Zl(t){var e=t[Of];return e||(e=t[Of]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(t){t[Kn]=!0}function _f(t){t[uu]=void 0}var Nf=new Set,Mf={};function yl(t,e){Kl(t,e),Kl(t+"Capture",e)}function Kl(t,e){for(Mf[t]=e,t=0;t<e.length;t++)Nf.add(e[t])}var f1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cf={},Df={};function d1(t){return Fc.call(Df,t)?!0:Fc.call(Cf,t)?!1:f1.test(t)?Df[t]=!0:(Cf[t]=!0,!1)}var wt=!1;function Rf(){var t=wt;return wt=!1,t}function ou(t,e,a){if(d1(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function ru(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ba(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,l)}}function Ne(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Uf(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function m1(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var i=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(c){a=""+c,u.call(this,c)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(c){a=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ao(t){if(!t._valueTracker){var e=Uf(t)?"checked":"value";t._valueTracker=m1(t,e,""+t[e])}}function $f(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=Uf(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}var h1=/[\n"\\]/g;function Be(t){return t.replace(h1,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function lo(t,e,a,l,i,u,c,f){t.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.type=c:t.removeAttribute("type"),e!=null?c==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ne(e)):t.value!==""+Ne(e)&&(t.value=""+Ne(e)):c!=="submit"&&c!=="reset"||t.removeAttribute("value"),e!=null?c==="number"&&t.value==e?no(t,Ne(t.value)):no(t,Ne(e)):a!=null?no(t,Ne(a)):l!=null&&t.removeAttribute("value"),i==null&&u!=null&&(t.defaultChecked=!!u),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?t.name=""+Ne(f):t.removeAttribute("name")}function Hf(t,e,a,l,i,u,c,f){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){ao(t);return}a=a!=null?""+Ne(a):"",e=e!=null?""+Ne(e):a,f||e===t.value||(t.value=e),t.defaultValue=e}l=l??i,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=f?t.checked:!!l,t.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.name=c),ao(t)}function no(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Jl(t,e,a,l){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Ne(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,l&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Bf(t,e,a){if(e!=null&&(e=""+Ne(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ne(a):""}function Yf(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(r(92));if(nt(l)){if(1<l.length)throw Error(r(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=Ne(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),ao(t)}function kl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var g1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gf(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||g1.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function qf(t,e,a){if(e!=null&&typeof e!="object")throw Error(r(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",wt=!0);for(var i in e)l=e[i],e.hasOwnProperty(i)&&a[i]!==l&&(Gf(t,i,l),wt=!0)}else for(var u in e)e.hasOwnProperty(u)&&Gf(t,u,e[u])}function io(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var p1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),y1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function su(t){return y1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function na(){}var uo=null;function co(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Fl=null,Wl=null;function Lf(t){var e=Ql(t);if(e&&(t=e.stateNode)){var a=t[je]||null;t:switch(t=e.stateNode,e.type){case"input":if(lo(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Be(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var i=l[je]||null;if(!i)throw Error(r(90));lo(l,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&$f(l)}break t;case"textarea":Bf(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Jl(t,!!a.multiple,e,!1)}}}var oo=!1;function Xf(t,e,a){if(oo)return t(e,a);oo=!0;try{var l=t(e);return l}finally{if(oo=!1,(Fl!==null||Wl!==null)&&(sc(),Fl&&(e=Fl,t=Wl,Wl=Fl=null,Lf(e),t)))for(e=0;e<t.length;e++)Lf(t[e])}}function kn(t,e){var a=t.stateNode;if(a===null)return null;var l=a[je]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,e,typeof a));return a}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ro=!1;if(ja)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){ro=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{ro=!1}var Ba=null,so=null,fu=null;function Vf(){if(fu)return fu;var t,e=so,a=e.length,l,i="value"in Ba?Ba.value:Ba.textContent,u=i.length;for(t=0;t<a&&e[t]===i[t];t++);var c=a-t;for(l=1;l<=c&&e[a-l]===i[u-l];l++);return fu=i.slice(t,1<l?1-l:void 0)}function du(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function mu(){return!0}function Qf(){return!1}function pe(t){function e(a,l,i,u,c){this._reactName=a,this._targetInst=i,this.type=l,this.nativeEvent=u,this.target=c,this.currentTarget=null;for(var f in t)t.hasOwnProperty(f)&&(a=t[f],this[f]=a?a(u):u[f]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?mu:Qf,this.isPropagationStopped=Qf,this}return R(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=mu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=mu)},persist:function(){},isPersistent:mu}),e}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hu=pe(Ya),Wn=R({},Ya,{view:0,detail:0}),v1=pe(Wn),fo,mo,In,gu=R({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:go,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==In&&(In&&t.type==="mousemove"?(fo=t.screenX-In.screenX,mo=t.screenY-In.screenY):mo=fo=0,In=t),fo)},movementY:function(t){return"movementY"in t?t.movementY:mo}}),Zf=pe(gu),b1=R({},gu,{dataTransfer:0}),j1=pe(b1),x1=R({},Wn,{relatedTarget:0}),ho=pe(x1),S1=R({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),T1=pe(S1),E1=R({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),z1=pe(E1),w1=R({},Ya,{data:0}),Kf=pe(w1),A1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_1[t])?!!e[t]:!1}function go(){return N1}var M1=R({},Wn,{key:function(t){if(t.key){var e=A1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=du(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?O1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:go,charCode:function(t){return t.type==="keypress"?du(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?du(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),C1=pe(M1),D1=R({},gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jf=pe(D1),R1=R({},Ya,{submitter:0}),U1=pe(R1),$1=R({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:go}),H1=pe($1),B1=R({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),Y1=pe(B1),G1=R({},gu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),q1=pe(G1),L1=R({},Ya,{newState:0,oldState:0,source:0}),X1=pe(L1),V1=[9,13,27,32],po=ja&&"CompositionEvent"in window,Pn=null;ja&&"documentMode"in document&&(Pn=document.documentMode);var Q1=ja&&"TextEvent"in window&&!Pn,kf=ja&&(!po||Pn&&8<Pn&&11>=Pn),Ff=" ",Wf=!1;function If(t,e){switch(t){case"keyup":return V1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Il=!1;function Z1(t,e){switch(t){case"compositionend":return Pf(e);case"keypress":return e.which!==32?null:(Wf=!0,Ff);case"textInput":return t=e.data,t===Ff&&Wf?null:t;default:return null}}function K1(t,e){if(Il)return t==="compositionend"||!po&&If(t,e)?(t=Vf(),fu=so=Ba=null,Il=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kf&&e.locale!=="ko"?null:e.data;default:return null}}var J1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function td(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!J1[t.type]:e==="textarea"}function ed(t,e,a,l){Fl?Wl?Wl.push(l):Wl=[l]:Fl=l,e=pc(e,"onChange"),0<e.length&&(a=new hu("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var ti=null,ei=null;function k1(t){Lh(t,0)}function pu(t){var e=Jn(t);if($f(e))return t}function ad(t,e){if(t==="change")return e}var ld=!1;if(ja){var yo;if(ja){var vo="oninput"in document;if(!vo){var nd=document.createElement("div");nd.setAttribute("oninput","return;"),vo=typeof nd.oninput=="function"}yo=vo}else yo=!1;ld=yo&&(!document.documentMode||9<document.documentMode)}function id(){ti&&(ti.detachEvent("onpropertychange",ud),ei=ti=null)}function ud(t){if(t.propertyName==="value"&&pu(ei)){var e=[];ed(e,ei,t,co(t)),Xf(k1,e)}}function F1(t,e,a){t==="focusin"?(id(),ti=e,ei=a,ti.attachEvent("onpropertychange",ud)):t==="focusout"&&id()}function W1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return pu(ei)}function I1(t,e){if(t==="click")return pu(e)}function P1(t,e){if(t==="input"||t==="change")return pu(e)}function tp(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Me=typeof Object.is=="function"?Object.is:tp;function ai(t,e){if(Me(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var i=a[l];if(!Fc.call(e,i)||!Me(t[i],e[i]))return!1}return!0}function bo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function od(t,e){var a=cd(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=cd(a)}}function rd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=bo(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=bo(t.document)}return e}function jo(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var ep=ja&&"documentMode"in document&&11>=document.documentMode,Pl=null,xo=null,li=null,So=!1;function fd(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;So||Pl==null||Pl!==bo(l)||(l=Pl,"selectionStart"in l&&jo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),li&&ai(li,l)||(li=l,l=pc(xo,"onSelect"),0<l.length&&(e=new hu("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=Pl)))}function vl(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var tn={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionrun:vl("Transition","TransitionRun"),transitionstart:vl("Transition","TransitionStart"),transitioncancel:vl("Transition","TransitionCancel"),transitionend:vl("Transition","TransitionEnd")},To={},dd={};ja&&(dd=document.createElement("div").style,"AnimationEvent"in window||(delete tn.animationend.animation,delete tn.animationiteration.animation,delete tn.animationstart.animation),"TransitionEvent"in window||delete tn.transitionend.transition);function bl(t){if(To[t])return To[t];if(!tn[t])return t;var e=tn[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in dd)return To[t]=e[a];return t}var md=bl("animationend"),hd=bl("animationiteration"),gd=bl("animationstart"),ap=bl("transitionrun"),lp=bl("transitionstart"),np=bl("transitioncancel"),pd=bl("transitionend"),yd=new Map,Eo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Eo.push("scrollEnd");function Je(t,e){yd.set(t,e),yl(e,[t])}var ip=0;function xa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ie.identifierPrefix;var a=ip++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function vd(t){if(t==null||typeof t=="string")return t;var e=null,a=xn;if(a!==null)for(var l=0;l<a.length;l++){var i=t[a[l]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Sa(t,e){return t=vd(t),e=vd(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var yu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ye=[],en=0,zo=0;function vu(){for(var t=en,e=zo=en=0;e<t;){var a=Ye[e];Ye[e++]=null;var l=Ye[e];Ye[e++]=null;var i=Ye[e];Ye[e++]=null;var u=Ye[e];if(Ye[e++]=null,l!==null&&i!==null){var c=l.pending;c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i}u!==0&&bd(a,i,u)}}function bu(t,e,a,l){Ye[en++]=t,Ye[en++]=e,Ye[en++]=a,Ye[en++]=l,zo|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function wo(t,e,a,l){return bu(t,e,a,l),ju(t)}function jl(t,e){return bu(t,null,null,e),ju(t)}function bd(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var i=!1,u=t.return;u!==null;)u.childLanes|=a,l=u.alternate,l!==null&&(l.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(i=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,i&&e!==null&&(i=31-_e(a),t=u.hiddenUpdates,l=t[i],l===null?t[i]=[e]:l.push(e),e.lane=a|536870912),u):null}function ju(t){if(50<zi)throw zi=0,rc=null,Error(r(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var an={};function up(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(t,e,a,l){return new up(t,e,a,l)}function Ao(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ta(t,e){var a=t.alternate;return a===null?(a=xe(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jd(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function xu(t,e,a,l,i,u){var c=0;if(l=t,typeof l=="function")Ao(l)&&(c=1);else if(typeof l=="string")c=Ry(t,a,la.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Ct:return t=xe(31,a,e,i),t.elementType=Ct,t.lanes=u,t;case vt:return xl(a.children,i,u,e);case At:c=8,i|=24;break;case pt:return t=xe(12,a,e,i|2),t.elementType=pt,t.lanes=u,t;case Y:return t=xe(13,a,e,i),t.elementType=Y,t.lanes=u,t;case V:return t=xe(19,a,e,i),t.elementType=V,t.lanes=u,t;case lt:case m:return t=i|32,t=xe(30,a,e,t),t.elementType=m,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Nt:c=10;break t;case Bt:c=9;break t;case U:c=11;break t;case yt:c=14;break t;case ft:c=16,l=null;break t}c=29,a=Error(r(130,t===null?"null":typeof t,"")),l=null}return e=xe(c,a,e,i),e.elementType=t,e.type=l,e.lanes=u,e}function xl(t,e,a,l){return t=xe(7,t,l,e),t.lanes=a,t}function Oo(t,e,a){return t=xe(6,t,null,e),t.lanes=a,t}function xd(t){var e=xe(18,null,null,0);return e.stateNode=t,e}function _o(t,e,a){return e=xe(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Sd=new WeakMap;function Ge(t,e){if(typeof t=="object"&&t!==null){var a=Sd.get(t);return a!==void 0?a:(e={value:t,source:e,stack:pf(e)},Sd.set(t,e),e)}return{value:t,source:e,stack:pf(e)}}var ln=[],nn=0,Su=null,ni=0,qe=[],Le=0,Ga=null,ia=1,ua="";function Ea(t,e){ln[nn++]=ni,ln[nn++]=Su,Su=t,ni=e}function Td(t,e,a){qe[Le++]=ia,qe[Le++]=ua,qe[Le++]=Ga,Ga=t;var l=ia;t=ua;var i=32-_e(l)-1;l&=~(1<<i),a+=1;var u=32-_e(e)+i;if(30<u){var c=i-i%5;u=(l&(1<<c)-1).toString(32),l>>=c,i-=c,ia=1<<32-_e(e)+i|a<<i|l,ua=u+t}else ia=1<<u|a<<i|l,ua=t}function Tu(t){t.return!==null&&(Ea(t,1),Td(t,1,0))}function No(t){for(;t===Su;)Su=ln[--nn],ln[nn]=null,ni=ln[--nn],ln[nn]=null;for(;t===Ga;)Ga=qe[--Le],qe[Le]=null,ua=qe[--Le],qe[Le]=null,ia=qe[--Le],qe[Le]=null}function Ed(t,e){qe[Le++]=ia,qe[Le++]=ua,qe[Le++]=Ga,ia=e.id,ua=e.overflow,Ga=t}var ne=null,Gt=null,ht=!1,qa=null,Xe=!1,Mo=Error(r(519));function La(t){var e=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ii(Ge(e,t)),Mo}function zd(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[oe]=t,e[je]=l,a){case"dialog":jt("cancel",e),jt("close",e);break;case"iframe":case"object":case"embed":jt("load",e);break;case"video":case"audio":for(a=0;a<Ai.length;a++)jt(Ai[a],e);break;case"source":jt("error",e);break;case"img":case"image":case"link":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"input":jt("invalid",e),Hf(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":jt("invalid",e);break;case"textarea":jt("invalid",e),Yf(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||Zh(e.textContent,a)?(l.popover!=null&&(jt("beforetoggle",e),jt("toggle",e)),l.onScroll!=null&&jt("scroll",e),l.onScrollEnd!=null&&jt("scrollend",e),l.onClick!=null&&(e.onclick=na),e=!0):e=!1,e||La(t,!0)}function Eu(t){for(ne=t.return;ne;)switch(ne.tag){case 5:case 31:case 13:Xe=!1;return;case 27:case 3:Xe=!0;return;default:ne=ne.return}}function un(t){if(t!==ne)return!1;if(!ht)return Eu(t),ht=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||cs(t.type,t.memoizedProps)),a=!a),a&&Gt&&La(t),Eu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Gt=f0(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Gt=f0(t)}else e===27?(e=Gt,nl(t.type)?(t=ps,ps=null,Gt=t):Gt=e):Gt=ne?Qe(t.stateNode.nextSibling):null;return!0}function Sl(){Gt=ne=null,ht=!1}function Co(){var t=qa;return t!==null&&(Ee===null?Ee=t:Ee.push.apply(Ee,t),qa=null),t}function ii(t){qa===null?qa=[t]:qa.push(t)}var Do=aa(null),Tl=null,za=null;function Xa(t,e,a){Yt(Do,e._currentValue),e._currentValue=a}function wa(t){t._currentValue=Do.current,ce(Do)}function zu(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Ro(t,e,a,l){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var u=i.dependencies;if(u!==null){var c=i.child;u=u.firstContext;t:for(;u!==null;){var f=u;u=i;for(var h=0;h<e.length;h++)if(f.context===e[h]){u.lanes|=a,f=u.alternate,f!==null&&(f.lanes|=a),zu(u.return,a,t),l||(c=null);break t}u=f.next}}else if(i.tag===18){if(c=i.return,c===null)throw Error(r(341));c.lanes|=a,u=c.alternate,u!==null&&(u.lanes|=a),zu(c,a,t),c=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),zu(i.return,a,t),c=i.child,c=c!==null?c.sibling:null):c=i.child;if(c!==null)c.return=i;else for(c=i;c!==null;){if(c===t){c=null;break}if(i=c.sibling,i!==null){i.return=c.return,c=i;break}c=c.return}i=c}}function El(t,e,a,l){t=null;for(var i=e,u=!1;i!==null;){if(!u){if((i.flags&524288)!==0)u=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var c=i.alternate;if(c===null)throw Error(r(387));if(c=c.memoizedProps,c!==null){var f=i.type;Me(i.pendingProps.value,c.value)||(t!==null?t.push(f):t=[f])}}else if(i===Ii.current){if(c=i.alternate,c===null)throw Error(r(387));c.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Mn):t=[Mn])}i=i.return}return t!==null&&Ro(e,t,a,l),e.flags|=262144,t!==null}function wu(t){for(t=t.firstContext;t!==null;){if(!Me(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function zl(t){Tl=t,za=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function re(t){return wd(Tl,t)}function Au(t,e){return Tl===null&&zl(t),wd(t,e)}function wd(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},za===null){if(t===null)throw Error(r(308));za=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else za=za.next=e;return a}var cp=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},op=n.unstable_scheduleCallback,rp=n.unstable_NormalPriority,Ft={$$typeof:Nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uo(){return{controller:new cp,data:new Map,refCount:0}}function ui(t){t.refCount--,t.refCount===0&&op(rp,function(){t.controller.abort()})}function Ad(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];a.indexOf(l)===-1&&a.push(l)}}}var ci=null;function sp(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var oi=null,$o=0,wl=0,cn=null;function fp(t,e){if(oi===null){var a=oi=[];$o=0,wl=Ir(),cn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return $o++,e.then(Od,Od),e}function Od(){if(--$o===0&&(ci=null,oi!==null)){cn!==null&&(cn.status="fulfilled");var t=oi;oi=null,wl=0,cn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function dp(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(l.status="rejected",l.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),l}var _d=Z.S;Z.S=function(t,e){if(xh=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&fp(t,e),ci!==null)for(var a=zn;a!==null;)Ad(a,ci),a=a.next;if(a=t.types,a!==null){for(var l=zn;l!==null;)Ad(l,a),l=l.next;if(wl!==0){l=ci,l===null&&(l=ci=[]);for(var i=0;i<a.length;i++){var u=a[i];l.indexOf(u)===-1&&l.push(u)}}}_d!==null&&_d(t,e)};var Al=aa(null);function Ho(){var t=Al.current;return t!==null?t:Ht.pooledCache}function Ou(t,e){e===null?Yt(Al,Al.current):Yt(Al,e.pool)}function Nd(){var t=Ho();return t===null?null:{parent:Ft._currentValue,pool:t}}var on=Error(r(460)),Bo=Error(r(474)),_u=Error(r(542)),Nu={then:function(){}};function Md(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cd(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(na,na),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Rd(t),t===void 0&&!("reason"in e)?Error(r(600)):t;default:if(typeof e.status=="string")e.then(na,na);else{if(t=Ht,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=l}},function(l){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Rd(t),t}throw _l=e,on}}function Ol(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(_l=a,on):a}}var _l=null;function Dd(){if(_l===null)throw Error(r(459));var t=_l;return _l=null,t}function Rd(t){if(t===on||t===_u)throw Error(r(483))}var rn=null,ri=0;function Mu(t){var e=ri;return ri+=1,rn===null&&(rn=[]),Cd(rn,t,e)}function Va(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Cu(t,e){throw e.$$typeof===L?Error(r(525)):(t=Object.prototype.toString.call(e),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Ud(t){function e(v,p){if(t){var S=v.deletions;S===null?(v.deletions=[p],v.flags|=16):S.push(p)}}function a(v,p){if(!t)return null;for(;p!==null;)e(v,p),p=p.sibling;return null}function l(v){for(var p=new Map;v!==null;)v.key===null?p.set(v.index,v):p.set(v.key,v),v=v.sibling;return p}function i(v,p){return v=Ta(v,p),v.index=0,v.sibling=null,v}function u(v,p,S){return v.index=S,t?(S=v.alternate,S!==null?(S=S.index,S<p?(v.flags|=2,p):S):(v.flags|=134217730,p)):(v.flags|=1048576,p)}function c(v){return t&&v.alternate===null&&(v.flags|=134217730),v}function f(v,p,S,w){return p===null||p.tag!==6?(p=Oo(S,v.mode,w),p.return=v,p):(p=i(p,S),p.return=v,p)}function h(v,p,S,w){var B=S.type;return B===vt?(v=E(v,p,S.props.children,w,S.key),Va(v,S),v):p!==null&&(p.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===ft&&Ol(B)===p.type)?(p=i(p,S.props),Va(p,S),p.return=v,p):(p=xu(S.type,S.key,S.props,null,v.mode,w),Va(p,S),p.return=v,p)}function b(v,p,S,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=_o(S,v.mode,w),p.return=v,p):(p=i(p,S.children||[]),p.return=v,p)}function E(v,p,S,w,B){return p===null||p.tag!==7?(p=xl(S,v.mode,w,B),p.return=v,p):(p=i(p,S),p.return=v,p)}function A(v,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Oo(""+p,v.mode,S),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case kt:return S=xu(p.type,p.key,p.props,null,v.mode,S),Va(S,p),S.return=v,S;case W:return p=_o(p,v.mode,S),p.return=v,p;case ft:return p=Ol(p),A(v,p,S)}if(nt(p)||G(p))return p=xl(p,v.mode,S,null),p.return=v,p;if(typeof p.then=="function")return A(v,Mu(p),S);if(p.$$typeof===Nt)return A(v,Au(v,p),S);Cu(v,p)}return null}function y(v,p,S,w){var B=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return B!==null?null:f(v,p,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case kt:return S.key===B?h(v,p,S,w):null;case W:return S.key===B?b(v,p,S,w):null;case ft:return S=Ol(S),y(v,p,S,w)}if(nt(S)||G(S))return B!==null?null:E(v,p,S,w,null);if(typeof S.then=="function")return y(v,p,Mu(S),w);if(S.$$typeof===Nt)return y(v,p,Au(v,S),w);Cu(v,S)}return null}function T(v,p,S,w,B){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return v=v.get(S)||null,f(p,v,""+w,B);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case kt:return v=v.get(w.key===null?S:w.key)||null,h(p,v,w,B);case W:return v=v.get(w.key===null?S:w.key)||null,b(p,v,w,B);case ft:return w=Ol(w),T(v,p,S,w,B)}if(nt(w)||G(w))return v=v.get(S)||null,E(p,v,w,B,null);if(typeof w.then=="function")return T(v,p,S,Mu(w),B);if(w.$$typeof===Nt)return T(v,p,S,Au(p,w),B);Cu(p,w)}return null}function H(v,p,S,w){for(var B=null,St=null,K=p,I=p=0,Pt=null;K!==null&&I<S.length;I++){K.index>I?(Pt=K,K=null):Pt=K.sibling;var zt=y(v,K,S[I],w);if(zt===null){K===null&&(K=Pt);break}t&&K&&zt.alternate===null&&e(v,K),p=u(zt,p,I),St===null?B=zt:St.sibling=zt,St=zt,K=Pt}if(I===S.length)return a(v,K),ht&&Ea(v,I),B;if(K===null){for(;I<S.length;I++)K=A(v,S[I],w),K!==null&&(p=u(K,p,I),St===null?B=K:St.sibling=K,St=K);return ht&&Ea(v,I),B}for(K=l(K);I<S.length;I++)Pt=T(K,v,I,S[I],w),Pt!==null&&(t&&(zt=Pt.alternate,zt!==null&&K.delete(zt.key===null?I:zt.key)),p=u(Pt,p,I),St===null?B=Pt:St.sibling=Pt,St=Pt);return t&&K.forEach(function(rl){return e(v,rl)}),ht&&Ea(v,I),B}function X(v,p,S,w){if(S==null)throw Error(r(151));for(var B=null,St=null,K=p,I=p=0,Pt=null,zt=S.next();K!==null&&!zt.done;I++,zt=S.next()){K.index>I?(Pt=K,K=null):Pt=K.sibling;var rl=y(v,K,zt.value,w);if(rl===null){K===null&&(K=Pt);break}t&&K&&rl.alternate===null&&e(v,K),p=u(rl,p,I),St===null?B=rl:St.sibling=rl,St=rl,K=Pt}if(zt.done)return a(v,K),ht&&Ea(v,I),B;if(K===null){for(;!zt.done;I++,zt=S.next())zt=A(v,zt.value,w),zt!==null&&(p=u(zt,p,I),St===null?B=zt:St.sibling=zt,St=zt);return ht&&Ea(v,I),B}for(K=l(K);!zt.done;I++,zt=S.next())zt=T(K,v,I,zt.value,w),zt!==null&&(t&&(Pt=zt.alternate,Pt!==null&&K.delete(Pt.key===null?I:Pt.key)),p=u(zt,p,I),St===null?B=zt:St.sibling=zt,St=zt);return t&&K.forEach(function(Zy){return e(v,Zy)}),ht&&Ea(v,I),B}function rt(v,p,S,w){if(typeof S=="object"&&S!==null&&S.type===vt&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case kt:t:{for(var B=S.key;p!==null;){if(p.key===B){if(B=S.type,B===vt){if(p.tag===7){a(v,p.sibling),w=i(p,S.props.children),Va(w,S),w.return=v,v=w;break t}}else if(p.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===ft&&Ol(B)===p.type){a(v,p.sibling),w=i(p,S.props),Va(w,S),w.return=v,v=w;break t}a(v,p);break}else e(v,p);p=p.sibling}S.type===vt?(w=xl(S.props.children,v.mode,w,S.key),Va(w,S),w.return=v,v=w):(w=xu(S.type,S.key,S.props,null,v.mode,w),Va(w,S),w.return=v,v=w)}return c(v);case W:t:{for(B=S.key;p!==null;){if(p.key===B)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){a(v,p.sibling),w=i(p,S.children||[]),w.return=v,v=w;break t}else{a(v,p);break}else e(v,p);p=p.sibling}w=_o(S,v.mode,w),w.return=v,v=w}return c(v);case ft:return S=Ol(S),rt(v,p,S,w)}if(nt(S))return H(v,p,S,w);if(G(S)){if(B=G(S),typeof B!="function")throw Error(r(150));return S=B.call(S),X(v,p,S,w)}if(typeof S.then=="function")return rt(v,p,Mu(S),w);if(S.$$typeof===Nt)return rt(v,p,Au(v,S),w);Cu(v,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(a(v,p.sibling),w=i(p,S),w.return=v,v=w):(a(v,p),w=Oo(S,v.mode,w),w.return=v,v=w),c(v)):a(v,p)}return function(v,p,S,w){try{ri=0;var B=rt(v,p,S,w);return rn=null,B}catch(K){if(K===on||K===_u)throw K;var St=xe(29,K,null,v.mode);return St.lanes=w,St.return=v,St}finally{}}}var Nl=Ud(!0),$d=Ud(!1),Qa=!1;function Yo(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Go(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Ot&2)!==0){var i=l.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),l.pending=e,e=ju(t),bd(t,null,a),e}return bu(t,l,e,a),ju(t)}function si(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Tf(t,a)}}function qo(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var i=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var c={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?i=u=c:u=u.next=c,a=a.next}while(a!==null);u===null?i=u=e:u=u.next=e}else i=u=e;a={baseState:l.baseState,firstBaseUpdate:i,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Lo=!1;function fi(){if(Lo){var t=cn;if(t!==null)throw t}}function di(t,e,a,l){Lo=!1;var i=t.updateQueue;Qa=!1;var u=i.firstBaseUpdate,c=i.lastBaseUpdate,f=i.shared.pending;if(f!==null){i.shared.pending=null;var h=f,b=h.next;h.next=null,c===null?u=b:c.next=b,c=h;var E=t.alternate;E!==null&&(E=E.updateQueue,f=E.lastBaseUpdate,f!==c&&(f===null?E.firstBaseUpdate=b:f.next=b,E.lastBaseUpdate=h))}if(u!==null){var A=i.baseState;c=0,E=b=h=null,f=u;do{var y=f.lane&-536870913,T=y!==f.lane;if(T?(xt&y)===y:(l&y)===y){y!==0&&y===wl&&(Lo=!0),E!==null&&(E=E.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});t:{var H=t,X=f;y=e;var rt=a;switch(X.tag){case 1:if(H=X.payload,typeof H=="function"){A=H.call(rt,A,y);break t}A=H;break t;case 3:H.flags=H.flags&-65537|128;case 0:if(H=X.payload,y=typeof H=="function"?H.call(rt,A,y):H,y==null)break t;A=R({},A,y);break t;case 2:Qa=!0}}y=f.callback,y!==null&&(t.flags|=64,T&&(t.flags|=8192),T=i.callbacks,T===null?i.callbacks=[y]:T.push(y))}else T={lane:y,tag:f.tag,payload:f.payload,callback:f.callback,next:null},E===null?(b=E=T,h=A):E=E.next=T,c|=y;if(f=f.next,f===null){if(f=i.shared.pending,f===null)break;T=f,f=T.next,T.next=null,i.lastBaseUpdate=T,i.shared.pending=null}}while(!0);E===null&&(h=A),i.baseState=h,i.firstBaseUpdate=b,i.lastBaseUpdate=E,u===null&&(i.shared.lanes=0),tl|=c,t.lanes=c,t.memoizedState=A}}function Hd(t,e){if(typeof t!="function")throw Error(r(191,t));t.call(e)}function Bd(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Hd(a[t],e)}var Ja=aa(null),Du=aa(0);function Yd(t,e){t=Ma,Yt(Du,t),Yt(Ja,e),Ma=t|e.baseLanes}function Xo(){Yt(Du,Ma),Yt(Ja,Ja.current)}function Vo(){Ma=Du.current,ce(Ja),ce(Du)}var se=aa(null),ge=null;function ka(t){var e=t.alternate;Yt(fe,fe.current&1),Yt(se,t),ge===null&&(e===null||Ja.current!==null||e.memoizedState!==null)&&(ge=t)}function Qo(t){Yt(fe,fe.current),Yt(se,t),ge===null&&(ge=t)}function Gd(t){t.tag===22?(Yt(fe,fe.current),Yt(se,t),ge===null&&(ge=t)):Fa()}function Fa(){Yt(fe,fe.current),Yt(se,se.current)}function Ce(t){ce(se),ge===t&&(ge=null),ce(fe)}var fe=aa(0);function mi(t,e){Yt(se,se.current),Yt(fe,e)}function Zo(t){ce(fe),ce(se),ge===t&&(ge=null)}function Ru(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||hs(a)||gs(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Aa=0,ot=null,$t=null,Wt=null,Uu=!1,sn=!1,Ml=!1,$u=0,hi=0,fn=null,mp=0;function Zt(){throw Error(r(321))}function Ko(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Me(t[a],e[a]))return!1;return!0}function Jo(t,e,a,l,i,u){return Aa=u,ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Z.H=t===null||t.memoizedState===null?Tm:Em,Ml=!1,u=a(l,i),Ml=!1,sn&&(u=Ld(e,a,l,i)),qd(t),u}function qd(t){Z.H=Xu;var e=$t!==null&&$t.next!==null;if(Aa=0,Wt=$t=ot=null,Uu=!1,hi=0,fn=null,e)throw Error(r(300));t===null||It||(t=t.dependencies,t!==null&&wu(t)&&(It=!0))}function Ld(t,e,a,l){ot=t;var i=0;do{if(sn&&(fn=null),hi=0,sn=!1,25<=i)throw Error(r(301));if(i+=1,Wt=$t=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Z.H=xp,u=e(a,l)}while(sn);return u}function hp(){var t=Z.H,e=t.useState()[0];return e=typeof e.then=="function"?gi(e):e,t=t.useState()[0],($t!==null?$t.memoizedState:null)!==t&&(ot.flags|=1024),e}function ko(){var t=$u!==0;return $u=0,t}function Fo(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Wo(t){if(Uu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Uu=!1}Aa=0,Wt=$t=ot=null,sn=!1,hi=$u=0,fn=null}function ye(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?ot.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function Jt(){if($t===null){var t=ot.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=Wt===null?ot.memoizedState:Wt.next;if(e!==null)Wt=e,$t=t;else{if(t===null)throw ot.alternate===null?Error(r(467)):Error(r(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},Wt===null?ot.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function Hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gi(t){var e=hi;return hi+=1,fn===null&&(fn=[]),t=Cd(fn,t,e),e=ot,(Wt===null?e.memoizedState:Wt.next)===null&&(e=e.alternate,Z.H=e===null||e.memoizedState===null?Tm:Em),t}function Bu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return gi(t);if(t.$$typeof===_)return;if(t.$$typeof===Nt)return re(t)}throw Error(r(438,String(t)))}function Io(t){var e=null,a=ot.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=ot.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Hu(),ot.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=Et;return e.index++,a}function Oa(t,e){return typeof e=="function"?e(t):e}function Yu(t){var e=Jt();return Po(e,$t,t)}function Po(t,e,a){var l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=a;var i=t.baseQueue,u=l.pending;if(u!==null){if(i!==null){var c=i.next;i.next=u.next,u.next=c}e.baseQueue=i=u,l.pending=null}if(u=t.baseState,i===null)t.memoizedState=u;else{e=i.next;var f=c=null,h=null,b=e,E=!1;do{var A=b.lane&-536870913;if(A!==b.lane?(xt&A)===A:(Aa&A)===A){var y=b.revertLane;if(y===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),A===wl&&(E=!0);else if((Aa&y)===y){b=b.next,y===wl&&(E=!0);continue}else A={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},h===null?(f=h=A,c=u):h=h.next=A,ot.lanes|=y,tl|=y;A=b.action,Ml&&a(u,A),u=b.hasEagerState?b.eagerState:a(u,A)}else y={lane:A,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},h===null?(f=h=y,c=u):h=h.next=y,ot.lanes|=A,tl|=A;b=b.next}while(b!==null&&b!==e);if(h===null?c=u:h.next=f,!Me(u,t.memoizedState)&&(It=!0,E&&(a=cn,a!==null)))throw a;t.memoizedState=u,t.baseState=c,t.baseQueue=h,l.lastRenderedState=u}return i===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function tr(t){var e=Jt(),a=e.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var l=a.dispatch,i=a.pending,u=e.memoizedState;if(i!==null){a.pending=null;var c=i=i.next;do u=t(u,c.action),c=c.next;while(c!==i);Me(u,e.memoizedState)||(It=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),a.lastRenderedState=u}return[u,l]}function Xd(t,e,a){var l=ot,i=Jt(),u=ht;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=e();var c=!Me(($t||i).memoizedState,a);if(c&&(i.memoizedState=a,It=!0),i=i.queue,lr(Zd.bind(null,l,i,t),[t]),t=i.getSnapshot!==e||c||Wt!==null&&(Wt.memoizedState.tag&1)!==0,dn(t?9:8,{destroy:void 0},Qd.bind(null,l,i,a,e),null),t){if(l.flags|=2048,Ht===null)throw Error(r(349));u||(Aa&127)!==0||Vd(l,e,a)}return a}function Vd(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=ot.updateQueue,e===null?(e=Hu(),ot.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Qd(t,e,a,l){e.value=a,e.getSnapshot=l,Kd(e)&&Jd(t)}function Zd(t,e,a){return a(function(){Kd(e)&&Jd(t)})}function Kd(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Me(t,a)}catch{return!0}}function Jd(t){var e=jl(t,2);e!==null&&ze(e,t,2)}function er(t){var e=ye();if(typeof t=="function"){var a=t;if(t=a(),Ml){Ha(!0);try{a()}finally{Ha(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:t},e}function kd(t,e,a,l){return t.baseState=a,Po(t,$t,typeof l=="function"?l:Oa)}function gp(t,e,a,l,i){if(Lu(t))throw Error(r(485));if(t=e.action,t!==null){var u={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){u.listeners.push(c)}};Z.T!==null?a(!0):u.isTransition=!1,l(u),a=e.pending,a===null?(u.next=e.pending=u,Fd(e,u)):(u.next=a.next,e.pending=a.next=u)}}function Fd(t,e){var a=e.action,l=e.payload,i=t.state;if(e.isTransition){var u=Z.T,c={};c.types=u!==null?u.types:null,Z.T=c;try{var f=a(i,l),h=Z.S;h!==null&&h(c,f),Wd(t,e,f)}catch(b){ar(t,e,b)}finally{u!==null&&c.types!==null&&(u.types=c.types),Z.T=u}}else try{u=a(i,l),Wd(t,e,u)}catch(b){ar(t,e,b)}}function Wd(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Id(t,e,l)},function(l){return ar(t,e,l)}):Id(t,e,a)}function Id(t,e,a){e.status="fulfilled",e.value=a,Pd(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Fd(t,a)))}function ar(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,Pd(e),e=e.next;while(e!==l)}t.action=null}function Pd(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function tm(t,e){return e}function em(t,e){if(ht){var a=Ht.formState;if(a!==null){t:{var l=ot;if(ht){if(Gt){e:{for(var i=Gt,u=Xe;i.nodeType!==8;){if(!u){i=null;break e}if(i=Qe(i.nextSibling),i===null){i=null;break e}}u=i.data,i=u==="F!"||u==="F"?i:null}if(i){Gt=Qe(i.nextSibling),l=i.data==="F!";break t}}La(l)}l=!1}l&&(e=a[0])}}return a=ye(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:e},a.queue=l,a=jm.bind(null,ot,l),l.dispatch=a,l=er(!1),u=or.bind(null,ot,!1,l.queue),l=ye(),i={state:e,dispatch:null,action:t,pending:null},l.queue=i,a=gp.bind(null,ot,i,u,a),i.dispatch=a,l.memoizedState=t,[e,a,!1]}function am(t){var e=Jt();return lm(e,$t,t)}function lm(t,e,a){if(e=Po(t,e,tm)[0],t=Yu(Oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=gi(e)}catch(c){throw c===on?_u:c}else l=e;e=Jt();var i=e.queue,u=i.dispatch;return a!==e.memoizedState&&(ot.flags|=2048,dn(9,{destroy:void 0},pp.bind(null,i,a),null)),[l,u,t]}function pp(t,e){t.action=e}function nm(t){var e=Jt(),a=$t;if(a!==null)return lm(e,a,t);Jt(),e=e.memoizedState,a=Jt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function dn(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=ot.updateQueue,e===null&&(e=Hu(),ot.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function im(){return Jt().memoizedState}function Gu(t,e,a,l){var i=ye();ot.flags|=t,i.memoizedState=dn(1|e,{destroy:void 0},a,l===void 0?null:l)}function qu(t,e,a,l){var i=Jt();l=l===void 0?null:l;var u=i.memoizedState.inst;$t!==null&&l!==null&&Ko(l,$t.memoizedState.deps)?i.memoizedState=dn(e,u,a,l):(ot.flags|=t,i.memoizedState=dn(1|e,u,a,l))}function um(t,e){Gu(8390656,8,t,e)}function lr(t,e){qu(2048,8,t,e)}function yp(t){ot.flags|=4;var e=ot.updateQueue;if(e===null)e=Hu(),ot.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function cm(t){var e=Jt().memoizedState;return yp({ref:e,nextImpl:t}),function(){if((Ot&2)!==0)throw Error(r(440));return e.impl.apply(void 0,arguments)}}function om(t,e){return qu(4,2,t,e)}function rm(t,e){return qu(4,4,t,e)}function sm(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function fm(t,e,a){a=a!=null?a.concat([t]):null,qu(4,4,sm.bind(null,e,t),a)}function nr(){}function dm(t,e){var a=Jt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&Ko(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function mm(t,e){var a=Jt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&Ko(e,l[1]))return l[0];if(l=t(),Ml){Ha(!0);try{t()}finally{Ha(!1)}}return a.memoizedState=[l,e],l}function ir(t,e,a){return a===void 0||(Aa&1073741824)!==0&&(xt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Th(),ot.lanes|=t,tl|=t,a)}function hm(t,e,a,l){return Me(a,e)?a:Ja.current!==null?(t=ir(t,a,l),Me(t,e)||(It=!0),t):(Aa&106)===0||(Aa&1073741824)!==0&&(xt&261930)===0?(It=!0,t.memoizedState=a):(t=Th(),ot.lanes|=t,tl|=t,e)}function gm(t,e,a,l,i){var u=tt.p;tt.p=u!==0&&8>u?u:8;var c=Z.T,f={};f.types=c!==null?c.types:null,Z.T=f,or(t,!1,e,a);try{var h=i(),b=Z.S;if(b!==null&&b(f,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var E=dp(h,l);pi(t,e,E,$e(t))}else pi(t,e,l,$e(t))}catch(A){pi(t,e,{then:function(){},status:"rejected",reason:A},$e())}finally{tt.p=u,c!==null&&f.types!==null&&(c.types=f.types),Z.T=c}}function vp(){}function ur(t,e,a,l){if(t.tag!==5)throw Error(r(476));var i=pm(t).queue;gm(t,i,e,ya,a===null?vp:function(){return ym(t),a(l)})}function pm(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:ya},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ym(t){var e=pm(t);e.next===null&&(e=t.alternate.memoizedState),pi(t,e.next.queue,{},$e())}function cr(){return re(Mn)}function vm(){return Jt().memoizedState}function bm(){return Jt().memoizedState}function bp(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=$e();t=Za(a);var l=Ka(e,t,a);l!==null&&(ze(l,e,a),si(l,e,a)),e={cache:Uo()},t.payload=e;return}e=e.return}}function jp(t,e,a){var l=$e();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Lu(t)?xm(e,a):(a=wo(t,e,a,l),a!==null&&(ze(a,t,l),Sm(a,e,l)))}function jm(t,e,a){var l=$e();pi(t,e,a,l)}function pi(t,e,a,l){var i={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Lu(t))xm(e,i);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var c=e.lastRenderedState,f=u(c,a);if(i.hasEagerState=!0,i.eagerState=f,Me(f,c))return bu(t,e,i,0),Ht===null&&vu(),!1}catch{}finally{}if(a=wo(t,e,i,l),a!==null)return ze(a,t,l),Sm(a,e,l),!0}return!1}function or(t,e,a,l){if(l={lane:2,revertLane:Ir(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Lu(t)){if(e)throw Error(r(479))}else e=wo(t,a,l,2),e!==null&&ze(e,t,2)}function Lu(t){var e=t.alternate;return t===ot||e!==null&&e===ot}function xm(t,e){sn=Uu=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Sm(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Tf(t,a)}}var Xu={readContext:re,use:Bu,useCallback:Zt,useContext:Zt,useEffect:Zt,useImperativeHandle:Zt,useLayoutEffect:Zt,useInsertionEffect:Zt,useMemo:Zt,useReducer:Zt,useRef:Zt,useState:Zt,useDebugValue:Zt,useDeferredValue:Zt,useTransition:Zt,useSyncExternalStore:Zt,useId:Zt,useHostTransitionStatus:Zt,useFormState:Zt,useActionState:Zt,useOptimistic:Zt,useMemoCache:Zt,useCacheRefresh:Zt,useEffectEvent:Zt},Tm={readContext:re,use:Bu,useCallback:function(t,e){return ye().memoizedState=[t,e===void 0?null:e],t},useContext:re,useEffect:um,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Gu(4194308,4,sm.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Gu(4194308,4,t,e)},useInsertionEffect:function(t,e){Gu(4,2,t,e)},useMemo:function(t,e){var a=ye();e=e===void 0?null:e;var l=t();if(Ml){Ha(!0);try{t()}finally{Ha(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=ye();if(a!==void 0){var i=a(e);if(Ml){Ha(!0);try{a(e)}finally{Ha(!1)}}}else i=e;return l.memoizedState=l.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=jp.bind(null,ot,t),[l.memoizedState,t]},useRef:function(t){var e=ye();return t={current:t},e.memoizedState=t},useState:function(t){t=er(t);var e=t.queue,a=jm.bind(null,ot,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:nr,useDeferredValue:function(t,e){var a=ye();return ir(a,t,e)},useTransition:function(){var t=er(!1);return t=gm.bind(null,ot,t.queue,!0,!1),ye().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=ot,i=ye();if(ht){if(a===void 0)throw Error(r(407));a=a()}else{if(a=e(),Ht===null)throw Error(r(349));(xt&127)!==0||Vd(l,e,a)}i.memoizedState=a;var u={value:a,getSnapshot:e};return i.queue=u,um(Zd.bind(null,l,u,t),[t]),l.flags|=2048,dn(9,{destroy:void 0},Qd.bind(null,l,u,a,e),null),a},useId:function(){var t=ye(),e=Ht.identifierPrefix;if(ht){var a=ua,l=ia;a=(l&~(1<<32-_e(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=$u++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=mp++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:cr,useFormState:em,useActionState:em,useOptimistic:function(t){var e=ye();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=or.bind(null,ot,!0,a),a.dispatch=e,[t,e]},useMemoCache:Io,useCacheRefresh:function(){return ye().memoizedState=bp.bind(null,ot)},useEffectEvent:function(t){var e=ye(),a={impl:t};return e.memoizedState=a,function(){if((Ot&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Em={readContext:re,use:Bu,useCallback:dm,useContext:re,useEffect:lr,useImperativeHandle:fm,useInsertionEffect:om,useLayoutEffect:rm,useMemo:mm,useReducer:Yu,useRef:im,useState:function(){return Yu(Oa)},useDebugValue:nr,useDeferredValue:function(t,e){var a=Jt();return hm(a,$t.memoizedState,t,e)},useTransition:function(){var t=Yu(Oa)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:gi(t),e]},useSyncExternalStore:Xd,useId:vm,useHostTransitionStatus:cr,useFormState:am,useActionState:am,useOptimistic:function(t,e){var a=Jt();return kd(a,$t,t,e)},useMemoCache:Io,useCacheRefresh:bm,useEffectEvent:cm},xp={readContext:re,use:Bu,useCallback:dm,useContext:re,useEffect:lr,useImperativeHandle:fm,useInsertionEffect:om,useLayoutEffect:rm,useMemo:mm,useReducer:tr,useRef:im,useState:function(){return tr(Oa)},useDebugValue:nr,useDeferredValue:function(t,e){var a=Jt();return $t===null?ir(a,t,e):hm(a,$t.memoizedState,t,e)},useTransition:function(){var t=tr(Oa)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:gi(t),e]},useSyncExternalStore:Xd,useId:vm,useHostTransitionStatus:cr,useFormState:nm,useActionState:nm,useOptimistic:function(t,e){var a=Jt();return $t!==null?kd(a,$t,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Io,useCacheRefresh:bm,useEffectEvent:cm};function rr(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:R({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var sr={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=$e(),i=Za(l);i.payload=e,a!=null&&(i.callback=a),e=Ka(t,i,l),e!==null&&(ze(e,t,l),si(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=$e(),i=Za(l);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Ka(t,i,l),e!==null&&(ze(e,t,l),si(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=$e(),l=Za(a);l.tag=2,e!=null&&(l.callback=e),e=Ka(t,l,a),e!==null&&(ze(e,t,a),si(e,t,a))}};function zm(t,e,a,l,i,u,c){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,c):e.prototype&&e.prototype.isPureReactComponent?!ai(a,l)||!ai(i,u):!0}function wm(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&sr.enqueueReplaceState(e,e.state,null)}function Cl(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=R({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function Am(t){yu(t)}function Om(t){console.error(t)}function _m(t){yu(t)}function Vu(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Nm(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function fr(t,e,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Vu(t,e)},a}function Mm(t){return t=Za(t),t.tag=3,t}function Cm(t,e,a,l){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var u=l.value;t.payload=function(){return i(u)},t.callback=function(){Nm(e,a,l)}}var c=a.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){Nm(e,a,l),typeof i!="function"&&(el===null?el=new Set([this]):el.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function Sp(t,e,a,l,i){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&El(e,a,i,!0),a=se.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ge===null?fc():a.alternate===null&&Kt===0&&(Kt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,l===Nu?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),kr(t,l,i)),!1;case 22:return a.flags|=65536,l===Nu?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),kr(t,l,i)),!1}throw Error(r(435,a.tag))}return kr(t,l,i),fc(),!1}if(ht)return e=se.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,l!==Mo&&(t=Error(r(422),{cause:l}),ii(Ge(t,a)))):(l!==Mo&&(e=Error(r(423),{cause:l}),ii(Ge(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,l=Ge(l,a),i=fr(t.stateNode,l,i),qo(t,i),Kt!==4&&(Kt=2)),!1;var u=Error(r(520),{cause:l});if(u=Ge(u,a),Ei===null?Ei=[u]:Ei.push(u),Kt!==4&&(Kt=2),e===null)return!0;l=Ge(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=fr(a.stateNode,l,t),qo(a,t),!1;case 1:if(e=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(el===null||!el.has(u))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Mm(i),Cm(i,t,a,l),qo(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var dr=Error(r(461)),It=!1;function ee(t,e,a,l){e.child=t===null?$d(e,null,a,l):Nl(e,t.child,a,l)}function Dm(t,e,a,l,i){a=a.render;var u=e.ref;if("ref"in l){var c={};for(var f in l)f!=="ref"&&(c[f]=l[f])}else c=l;return zl(e),l=Jo(t,e,a,c,u,i),f=ko(),t!==null&&!It?(Fo(t,e,i),_a(t,e,i)):(ht&&f&&Tu(e),e.flags|=1,ee(t,e,l,i),e.child)}function Rm(t,e,a,l,i){if(t===null){var u=a.type;return typeof u=="function"&&!Ao(u)&&u.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=u,Um(t,e,u,l,i)):(t=xu(a.type,null,l,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!jr(t,i)){var c=u.memoizedProps;if(a=a.compare,a=a!==null?a:ai,a(c,l)&&t.ref===e.ref)return _a(t,e,i)}return e.flags|=1,t=Ta(u,l),t.ref=e.ref,t.return=e,e.child=t}function Um(t,e,a,l,i){if(t!==null){var u=t.memoizedProps;if(ai(u,l)&&t.ref===e.ref)if(It=!1,e.pendingProps=l=u,jr(t,i))(t.flags&131072)!==0&&(It=!0);else return e.lanes=t.lanes,_a(t,e,i)}return mr(t,e,a,l,i)}function $m(t,e,a,l){var i=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(l=e.child=t.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;l=i&~u}else l=0,e.child=null;return Hm(t,e,u,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ou(e,u!==null?u.cachePool:null),u!==null?Yd(e,u):Xo(),Gd(e);else return l=e.lanes=536870912,Hm(t,e,u!==null?u.baseLanes|a:a,a,l)}else u!==null?(Ou(e,u.cachePool),Yd(e,u),Fa(),e.memoizedState=null):(t!==null&&Ou(e,null),Xo(),Fa());return ee(t,e,i,a),e.child}function yi(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Hm(t,e,a,l,i){var u=Ho();return u=u===null?null:{parent:Ft._currentValue,pool:u},e.memoizedState={baseLanes:a,cachePool:u},t!==null&&Ou(e,null),Xo(),Gd(e),t!==null&&El(t,e,l,!0),e.childLanes=i,null}function Qu(t,e){return e=Zu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Bm(t,e,a){return Nl(e,t.child,null,a),t=Qu(e,e.pendingProps),t.flags|=2,Ce(e),e.memoizedState=null,t}function Tp(t,e,a){var l=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ht){if(l.mode==="hidden")return t=Qu(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},yi(null,t);if(Qo(e),(t=Gt)?(t=s0(t,Xe),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ia,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=xd(t),a.return=e,e.child=a,ne=e,Gt=null)):t=null,t===null)throw La(e);return e.lanes=536870912,null}return Qu(e,l)}var u=t.memoizedState;if(u!==null){var c=u.dehydrated;if(Qo(e),i)if(e.flags&256)e.flags&=-257,e=Bm(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(r(558));else if(It||El(t,e,a,!1),i=(a&t.childLanes)!==0,It||i){if(Ja.current===null){if(l=Ht,l!==null&&(c=Ef(l,a),c!==0&&c!==u.retryLane))throw u.retryLane=c,jl(t,c),ze(l,t,c),dr;fc()}e=Bm(t,e,a)}else t=u.treeContext,Gt=Qe(c.nextSibling),ne=e,ht=!0,qa=null,Xe=!1,t!==null&&Ed(e,t),e=Qu(e,l),e.flags|=134221824;return e}return t=Ta(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function mn(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function mr(t,e,a,l,i){return zl(e),a=Jo(t,e,a,l,void 0,i),l=ko(),t!==null&&!It?(Fo(t,e,i),_a(t,e,i)):(ht&&l&&Tu(e),e.flags|=1,ee(t,e,a,i),e.child)}function Ym(t,e,a,l,i,u){return zl(e),e.updateQueue=null,a=Ld(e,l,a,i),qd(t),l=ko(),t!==null&&!It?(Fo(t,e,u),_a(t,e,u)):(ht&&l&&Tu(e),e.flags|=1,ee(t,e,a,u),e.child)}function Gm(t,e,a,l,i){if(zl(e),e.stateNode===null){var u=an,c=a.contextType;typeof c=="object"&&c!==null&&(u=re(c)),u=new a(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=sr,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},Yo(e),c=a.contextType,u.context=typeof c=="object"&&c!==null?re(c):an,u.state=e.memoizedState,c=a.getDerivedStateFromProps,typeof c=="function"&&(rr(e,a,c,l),u.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(c=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),c!==u.state&&sr.enqueueReplaceState(u,u.state,null),di(e,l,u,i),fi(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var f=e.memoizedProps,h=Cl(a,f);u.props=h;var b=u.context,E=a.contextType;c=an,typeof E=="object"&&E!==null&&(c=re(E));var A=a.getDerivedStateFromProps;E=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function",f=e.pendingProps!==f,E||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f||b!==c)&&wm(e,u,l,c),Qa=!1;var y=e.memoizedState;u.state=y,di(e,l,u,i),fi(),b=e.memoizedState,f||y!==b||Qa?(typeof A=="function"&&(rr(e,a,A,l),b=e.memoizedState),(h=Qa||zm(e,a,h,l,y,b,c))?(E||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=b),u.props=l,u.state=b,u.context=c,l=h):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,Go(t,e),c=e.memoizedProps,E=Cl(a,c),u.props=E,A=e.pendingProps,y=u.context,b=a.contextType,h=an,typeof b=="object"&&b!==null&&(h=re(b)),f=a.getDerivedStateFromProps,(b=typeof f=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c!==A||y!==h)&&wm(e,u,l,h),Qa=!1,y=e.memoizedState,u.state=y,di(e,l,u,i),fi();var T=e.memoizedState;c!==A||y!==T||Qa||t!==null&&t.dependencies!==null&&wu(t.dependencies)?(typeof f=="function"&&(rr(e,a,f,l),T=e.memoizedState),(E=Qa||zm(e,a,E,l,y,T,h)||t!==null&&t.dependencies!==null&&wu(t.dependencies))?(b||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,T,h),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,T,h)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=T),u.props=l,u.state=T,u.context=h,l=E):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,mn(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=Nl(e,t.child,null,i),e.child=Nl(e,null,a,i)):ee(t,e,a,i),e.memoizedState=u.state,t=e.child):t=_a(t,e,i),t}function qm(t,e,a,l){return Sl(),e.flags|=256,ee(t,e,a,l),e.child}var hr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gr(t){return{baseLanes:t,cachePool:Nd()}}function pr(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Ue),t}function Lm(t,e,a){var l=e.pendingProps,i=!1,u=(e.flags&128)!==0,c;if((c=u)||(c=t!==null&&t.memoizedState===null?!1:(fe.current&2)!==0),c&&(i=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(ht){if(i?ka(e):Fa(),(t=Gt)?(t=s0(t,Xe),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ia,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=xd(t),a.return=e,e.child=a,ne=e,Gt=null)):t=null,t===null)throw La(e);return gs(t)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,i?(Fa(),i=e.mode,u=Zu({mode:"hidden",children:u},i),l=xl(l,i,a,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=gr(a),l.childLanes=pr(t,c,a),e.memoizedState=hr,yi(null,l)):(ka(e),yr(e,u))}var f=t.memoizedState;if(f!==null){var h=f.dehydrated;if(h!==null)return Ep(t,e,u,c,l,h,f,a)}return i?(Fa(),i=l.fallback,u=e.mode,f=t.child,h=f.sibling,l=Ta(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,h!==null?i=Ta(h,i):(i=xl(i,u,a,null),i.flags|=2),i.return=e,l.return=e,l.sibling=i,e.child=l,yi(null,l),l=e.child,i=t.child.memoizedState,i===null?i=gr(a):(u=i.cachePool,u!==null?(f=Ft._currentValue,u=u.parent!==f?{parent:f,pool:f}:u):u=Nd(),i={baseLanes:i.baseLanes|a,cachePool:u}),l.memoizedState=i,l.childLanes=pr(t,c,a),e.memoizedState=hr,yi(t.child,l)):(ka(e),a=t.child,t=a.sibling,a=Ta(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=a,e.memoizedState=null,a)}function yr(t,e){return e=Zu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Zu(t,e){return t=xe(22,t,null,e),t.lanes=0,t}function Ku(t,e,a){return Nl(e,t.child,null,a),t=yr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ep(t,e,a,l,i,u,c,f){if(a)return e.flags&256?(ka(e),e.flags&=-257,Ku(t,e,f)):e.memoizedState!==null?(Fa(),e.child=t.child,e.flags|=128,null):(Fa(),u=i.fallback,c=e.mode,i=Zu({mode:"visible",children:i.children},c),u=xl(u,c,f,null),u.flags|=2,i.return=e,u.return=e,i.sibling=u,e.child=i,Nl(e,t.child,null,f),i=e.child,i.memoizedState=gr(f),i.childLanes=pr(t,l,f),e.memoizedState=hr,yi(null,i));if(ka(e),gs(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var h=l.dgst;return l=h,l!==""&&(i=Error(r(419)),i.stack="",i.digest=l,ii({value:i,source:null,stack:null})),Ku(t,e,f)}if(It||El(t,e,f,!1),l=(f&t.childLanes)!==0,It||l){if(Ja.current!==null)return Ku(t,e,f);if(l=Ht,l!==null&&(i=Ef(l,f),i!==0&&i!==c.retryLane))throw c.retryLane=i,jl(t,i),ze(l,t,i),dr;return hs(u)||fc(),Ku(t,e,f)}return hs(u)?(e.flags|=192,e.child=t.child,null):(t=c.treeContext,Gt=Qe(u.nextSibling),ne=e,ht=!0,qa=null,Xe=!1,t!==null&&Ed(e,t),e=yr(e,i.children),e.flags|=134221824,e)}function Xm(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),zu(t.return,e,a)}function Vm(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Ru(a)===null&&(e=t),t=t.sibling}return e}function Ju(t,e,a,l,i,u){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:i,treeForkCount:u}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=a,c.tailMode=i,c.treeForkCount=u)}function vr(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function br(t,e,a){var l=e.pendingProps,i=l.revealOrder,u=l.tail;l=l.children;var c=fe.current;if(e.flags&128)return mi(e,c),null;var f=(c&2)!==0;if(f?(c=c&1|2,e.flags|=128):c&=1,mi(e,c),i==="backwards"&&t!==null?(vr(t),ee(t,e,l,a),vr(t)):ee(t,e,l,a),l=ht?ni:0,!f&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xm(t,a,e);else if(t.tag===19)Xm(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=Vm(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,vr(e)),Ju(e,!0,i,null,u,l);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Ru(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Ju(e,!0,a,null,u,l);break;case"together":Ju(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:a=Vm(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Ju(e,!1,i,a,u,l)}return e.child}function Qm(t,e,a){var l=e.pendingProps;return Xa(e,e.type,l.value),ee(t,e,l.children,a),e.child}function _a(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),tl|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(El(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(r(153));if(e.child!==null){for(t=e.child,a=Ta(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ta(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function jr(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&wu(t)))}function zp(t,e,a){switch(e.tag){case 3:Pi(e,e.stateNode.containerInfo),Xa(e,Ft,t.memoizedState.cache),Sl();break;case 27:case 5:Zc(e);break;case 4:Pi(e,e.stateNode.containerInfo);break;case 10:Xa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Qo(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return ka(e),e.flags|=128,null;l=El(t,e,a,!1);var i=e.child.childLanes;return l||(a&i)!==0?Lm(t,e,a):(ka(e),t=_a(t,e,a),t!==null?t.sibling:null)}ka(e);break;case 19:if(e.flags&128)return br(t,e,a);if(i=(t.flags&128)!==0,l=(a&e.childLanes)!==0,l||(El(t,e,a,!1),l=(a&e.childLanes)!==0),i){if(l)return br(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),mi(e,fe.current),l)break;return null;case 22:return e.lanes=0,$m(t,e,a,e.pendingProps);case 24:Xa(e,Ft,t.memoizedState.cache)}return _a(t,e,a)}function Zm(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)It=!0;else{if(!jr(t,a)&&(e.flags&128)===0)return It=!1,zp(t,e,a);It=(t.flags&131072)!==0}else It=!1,ht&&(e.flags&1048576)!==0&&Td(e,ni,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=Ol(e.elementType),e.type=t,typeof t=="function")Ao(t)?(l=Cl(t,l),e.tag=1,e=Gm(null,e,t,l,a)):(e.tag=0,e=mr(null,e,t,l,a));else{if(t!=null){var i=t.$$typeof;if(i===U){e.tag=11,e=Dm(null,e,t,l,a);break t}else if(i===yt){e.tag=14,e=Rm(null,e,t,l,a);break t}else if(i===Nt){e.tag=10,e.type=t,e=Qm(null,e,a);break t}}throw e=dt(t)||t,Error(r(306,e,""))}}return e;case 0:return mr(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,i=Cl(l,e.pendingProps),Gm(t,e,l,i,a);case 3:t:{if(Pi(e,e.stateNode.containerInfo),t===null)throw Error(r(387));l=e.pendingProps;var u=e.memoizedState;i=u.element,Go(t,e),di(e,l,null,a);var c=e.memoizedState;if(l=c.cache,Xa(e,Ft,l),l!==u.cache&&Ro(e,[Ft],a,!0),fi(),l=c.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=qm(t,e,l,a);break t}else if(l!==i){i=Ge(Error(r(424)),e),ii(i),e=qm(t,e,l,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Gt=Qe(t.firstChild),ne=e,ht=!0,qa=null,Xe=!0,a=$d(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Sl(),l===i){e=_a(t,e,a);break t}ee(t,e,l,a)}e=e.child}return e;case 26:return mn(t,e),t===null?(a=y0(e.type,null,e.pendingProps,null))?e.memoizedState=a:ht||(e.stateNode=Fh(e.type,e.pendingProps,Ua.current,e)):e.memoizedState=y0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Zc(e),t===null&&ht&&(l=e.stateNode=m0(e.type,e.pendingProps,Ua.current),ne=e,Xe=!0,i=Gt,nl(e.type)?(ps=i,Gt=Qe(l.firstChild)):Gt=i),ee(t,e,e.pendingProps.children,a),mn(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ht&&((i=l=Gt)&&(l=by(l,e.type,e.pendingProps,Xe),l!==null?(e.stateNode=l,ne=e,Gt=Qe(l.firstChild),Xe=!1,i=!0):i=!1),i||La(e)),Zc(e),i=e.type,u=e.pendingProps,c=t!==null?t.memoizedProps:null,l=u.children,cs(i,u)?l=null:c!==null&&cs(i,c)&&(e.flags|=32),e.memoizedState!==null&&(i=Jo(t,e,hp,null,null,a),Mn._currentValue=i),mn(t,e),ee(t,e,l,a),e.child;case 6:return t===null&&ht&&((t=a=Gt)&&(a=jy(a,e.pendingProps,Xe),a!==null?(e.stateNode=a,ne=e,Gt=null,t=!0):t=!1),t||La(e)),null;case 13:return Lm(t,e,a);case 4:return Pi(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Nl(e,null,l,a):ee(t,e,l,a),e.child;case 11:return Dm(t,e,e.type,e.pendingProps,a);case 7:return l=e.pendingProps,mn(t,e),ee(t,e,l,a),e.child;case 8:return ee(t,e,e.pendingProps.children,a),e.child;case 12:return ee(t,e,e.pendingProps.children,a),e.child;case 10:return Qm(t,e,a);case 9:return i=e.type._context,l=e.pendingProps.children,zl(e),i=re(i),l=l(i),e.flags|=1,ee(t,e,l,a),e.child;case 14:return Rm(t,e,e.type,e.pendingProps,a);case 15:return Um(t,e,e.type,e.pendingProps,a);case 19:return br(t,e,a);case 31:return Tp(t,e,a);case 22:return $m(t,e,a,e.pendingProps);case 24:return zl(e),l=re(Ft),t===null?(i=Ho(),i===null&&(i=Ht,u=Uo(),i.pooledCache=u,u.refCount++,u!==null&&(i.pooledCacheLanes|=a),i=u),e.memoizedState={parent:l,cache:i},Yo(e),Xa(e,Ft,i)):((t.lanes&a)!==0&&(Go(t,e),di(e,null,null,a),fi()),i=t.memoizedState,u=e.memoizedState,i.parent!==l?(i={parent:l,cache:l},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Xa(e,Ft,l)):(l=u.cache,Xa(e,Ft,l),l!==i.cache&&Ro(e,[Ft],a,!0))),ee(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:ht&&Tu(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:mn(t,e),ee(t,e,l.children,a),e.child;case 29:throw e.pendingProps}throw Error(r(156,e.tag))}function Na(t){t.flags|=4}function xr(t,e,a,l,i){var u;if((u=(t.mode&32)!==0)&&(u=a===null?x0(e,l):x0(e,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(Ah())t.flags|=8192;else throw _l=Nu,Bo}else t.flags&=-16777217}function Km(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!S0(e))if(Ah())t.flags|=8192;else throw _l=Nu,Bo}function ku(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xf():536870912,t.lanes|=e,vn|=e)}function vi(t,e){if(!ht)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,l|=i.subtreeFlags&1206910976,l|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,l|=i.subtreeFlags,l|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function wp(t,e,a){var l=e.pendingProps;switch(No(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(e),null;case 1:return qt(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),wa(Ft),Xl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(un(e)?Na(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Co())),qt(e),null;case 26:var i=e.type,u=e.memoizedState;return t===null?(Na(e),u!==null?(qt(e),Km(e,u)):(qt(e),xr(e,i,null,l,a))):u?u!==t.memoizedState?(Na(e),qt(e),Km(e,u)):(qt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Na(e),qt(e),xr(e,i,t,l,a)),null;case 27:if(tu(e),a=Ua.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return qt(e),e.subtreeFlags&=-33554433,null}t=la.current,un(e)?zd(e):(t=m0(i,l,a),e.stateNode=t,Na(e))}return qt(e),e.subtreeFlags&=-33554433,null;case 5:if(tu(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(!l){if(e.stateNode===null)throw Error(r(166));return qt(e),e.subtreeFlags&=-33554433,null}if(u=la.current,un(e))zd(e);else{var c=_i(Ua.current);switch(u){case 1:u=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:u=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":u=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":u=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":u=c.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?c.createElement(i,{is:l.is}):c.createElement(i)}}u[oe]=e,u[je]=l;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)u.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=u;t:switch(me(u,i,l),i){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Na(e)}}return qt(e),e.subtreeFlags&=-33554433,xr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Na(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(r(166));if(t=Ua.current,un(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,i=ne,i!==null)switch(i.tag){case 27:case 5:l=i.memoizedProps}t[oe]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Zh(t.nodeValue,a)),t||La(e,!0)}else t=_i(t).createTextNode(l),t[oe]=e,e.stateNode=t}return qt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=un(e),a!==null){if(t===null){if(!l)throw Error(r(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[oe]=e}else Sl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qt(e),t=!1}else a=Co(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ce(e),e):(Ce(e),null);if((e.flags&128)!==0)throw Error(r(558))}return qt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=un(e),l!==null&&l.dehydrated!==null){if(t===null){if(!i)throw Error(r(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));i[oe]=e}else Sl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qt(e),i=!1}else i=Co(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Ce(e),e):(Ce(e),null)}return Ce(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,i=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(i=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==i&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),ku(e,e.updateQueue),qt(e),null);case 4:return Xl(),t===null&&as(e.stateNode.containerInfo),e.flags|=67108864,qt(e),null;case 10:return wa(e.type),qt(e),null;case 19:if(Zo(e),l=e.memoizedState,l===null)return qt(e),null;if(i=(e.flags&128)!==0,u=l.rendering,u===null)if(i)vi(l,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Ru(t),u!==null){for(e.flags|=128,vi(l,!1),t=u.updateQueue,e.updateQueue=t,ku(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)jd(a,t),a=a.sibling;return mi(e,fe.current&1|2),ht&&Ea(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Ae()>cc&&(e.flags|=128,i=!0,vi(l,!1),e.lanes=4194304)}else{if(!i)if(t=Ru(u),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,ku(e,t),vi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!ht)return qt(e),null}else 2*Ae()-l.renderingStartTime>cc&&a!==536870912&&(e.flags|=128,i=!0,vi(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){t=l.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Ae(),t.sibling=null,u=fe.current,u=i?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||ht?mi(e,u):(a=u,Yt(se,e),Yt(fe,a),ge===null&&(ge=e)),ht&&Ea(e,l.treeForkCount),t}return qt(e),null;case 22:case 23:return Ce(e),Vo(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(qt(e),e.subtreeFlags&6&&(e.flags|=8192)):qt(e),a=e.updateQueue,a!==null&&ku(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&ce(Al),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),wa(Ft),qt(e),null;case 25:return null;case 30:return e.flags|=33554432,qt(e),null}throw Error(r(156,e.tag))}function Ap(t,e){switch(No(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return wa(Ft),Xl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return tu(e),null;case 31:if(e.memoizedState!==null){if(Ce(e),e.alternate===null)throw Error(r(340));Sl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ce(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(r(340));Sl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Zo(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Xl(),null;case 10:return wa(e.type),null;case 22:case 23:return Ce(e),Vo(),t!==null&&ce(Al),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return wa(Ft),null;case 25:return null;default:return null}}function Jm(t,e){switch(No(e),e.tag){case 3:wa(Ft),Xl();break;case 26:case 27:case 5:tu(e);break;case 4:Xl();break;case 31:e.memoizedState!==null&&Ce(e);break;case 13:Ce(e);break;case 19:Zo(e);break;case 10:wa(e.type);break;case 22:case 23:Ce(e),Vo(),t!==null&&ce(Al);break;case 24:wa(Ft)}}function bi(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){l=void 0;var u=a.create,c=a.inst;l=u(),c.destroy=l}a=a.next}while(a!==i)}}catch(f){Rt(e,e.return,f)}}function Wa(t,e,a){try{var l=e.updateQueue,i=l!==null?l.lastEffect:null;if(i!==null){var u=i.next;l=u;do{if((l.tag&t)===t){var c=l.inst,f=c.destroy;if(f!==void 0){c.destroy=void 0,i=e;var h=a,b=f;try{b()}catch(E){Rt(i,h,E)}}}l=l.next}while(l!==u)}}catch(E){Rt(e,e.return,E)}}function km(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Bd(e,a)}catch(l){Rt(t,t.return,l)}}}function Fm(t,e,a){a.props=Cl(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){Rt(t,e,l)}}function ca(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var i=t.stateNode,u=xa(t.memoizedProps,i);(i.ref===null||i.ref.name!==u)&&(i.ref=l0(u)),l=i.ref;break;case 7:if(t.stateNode===null){var c=new He(t);j(t.child,!1,yy,c,void 0,void 0),t.stateNode=c}l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(f){Rt(t,e,f)}}function de(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(i){Rt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Rt(t,e,i)}else a.current=null}function Fu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)r0(t.stateNode,e[a])}function Wm(t){for(var e=t.return;e!==null&&(Tr(e)&&r0(t.stateNode,e.stateNode),!Sr(e));)e=e.return}function ji(t){for(var e=t.return;e!==null&&(Tr(e)&&vy(t.stateNode,e.stateNode),!Sr(e));)e=e.return}function Sr(t){return t.tag===5||t.tag===3||t.tag===27}function Tr(t){return t&&t.tag===7&&t.stateNode!==null}function Er(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(i){Rt(t,t.return,i)}}function zr(t,e,a){try{var l=t.stateNode;Pp(l,t.type,a,e),l[je]=e}catch(i){Rt(t,t.return,i)}}function Im(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&nl(t.type)||t.tag===4}function wr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Im(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&nl(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ar(t,e,a,l){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=na)),Fu(t,l),wt=!0;else if(i!==4&&(i===27&&(Fu(t,l),l=null,nl(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Ar(t,e,a,l),t=t.sibling;t!==null;)Ar(t,e,a,l),t=t.sibling}function Wu(t,e,a,l){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),Fu(t,l),wt=!0;else if(i!==4&&(i===27&&(Fu(t,l),l=null,nl(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Wu(t,e,a,l),t=t.sibling;t!==null;)Wu(t,e,a,l),t=t.sibling}function Pm(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);me(e,l,a),e[oe]=t,e[je]=a}catch(u){Rt(t,t.return,u)}}var Iu=!1,De=null;function th(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Iu=!0)}var oa=null;function eh(){var t=oa;return oa=null,t}var Se=0;function hn(t,e,a,l,i){return Se=0,ah(t.child,e,a,l,i)}function ah(t,e,a,l,i){for(var u=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(l!==null){var f=ss(c);l.push(f),f.view&&(u=!0)}else u||ss(c).view&&(u=!0);Iu=!0,e0(c,Se===0?e:e+"_"+Se,a),Se++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||ah(t.child,e,a,l,i)&&(u=!0));t=t.sibling}return u}function ra(t,e){for(;t!==null;)t.tag===5?a0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ra(t.child,e)),t=t.sibling}function Pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(r(544));var a=e.name;e=Sa(e.default,e.share),e!=="none"&&(hn(t,a,e,null,!1)||ra(t.child,!1))}t=t.sibling}}function Or(t,e){if(t.tag===30){var a=t.stateNode,l=t.memoizedProps,i=xa(l,a),u=Sa(l.default,a.paired?l.share:l.enter);u!=="none"?hn(t,i,u,null,!1)?(Pu(t),a.paired||e||Sn(t,l.onEnter)):ra(t.child,!1):Pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Or(t,e),t=t.sibling;else Pu(t)}function _r(t){if(De!==null&&De.size!==0){var e=De;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var i=e.get(l);if(i!==void 0){var u=Sa(a.default,a.share);if(u!=="none"&&(hn(t,l,u,null,!1)?(u=t.stateNode,i.paired=u,u.paired=i,Sn(t,a.onShare)):ra(t.child,!1)),e.delete(l),e.size===0)break}}}_r(t)}t=t.sibling}}}function Nr(t){if(t.tag===30){var e=t.memoizedProps,a=xa(e,t.stateNode),l=De!==null?De.get(a):void 0,i=Sa(e.default,l!==void 0?e.share:e.exit);i!=="none"&&(hn(t,a,i,null,!1)?l!==void 0?(i=t.stateNode,l.paired=i,i.paired=l,De.delete(a),Sn(t,e.onShare)):Sn(t,e.onExit):ra(t.child,!1)),De!==null&&_r(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nr(t),t=t.sibling;else De!==null&&_r(t)}function lh(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=xa(e,t.stateNode);e=Sa(e.default,e.update),t.flags&=-5,e!=="none"&&hn(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&lh(t);t=t.sibling}}function Mr(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ra(t.child,!1))}Mr(t)}t=t.sibling}}function tc(t){if(t.tag===30)t.stateNode.paired=null,ra(t.child,!1),Mr(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)tc(t),t=t.sibling;else Mr(t)}function nh(t){for(t=t.child;t!==null;)t.tag===30?ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&nh(t),t=t.sibling}function Cr(t,e,a,l,i,u,c){for(var f=!1;e!==null;){if(e.tag===5){var h=e.stateNode;if(u!==null&&Se<u.length){var b=u[Se],E=ss(h);(b.view||E.view)&&(f=!0);var A;if(A=(t.flags&4)===0)if(E.clip)A=!0;else{A=b.rect;var y=E.rect;A=A.y!==y.y||A.x!==y.x||A.height!==y.height||A.width!==y.width}A&&(t.flags|=4),E.abs?E=!b.abs:(b=b.rect,E=E.rect,E=b.height!==E.height||b.width!==E.width),E&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&e0(h,Se===0?a:a+"_"+Se,i),f&&(t.flags&4)!==0||(oa===null&&(oa=[]),oa.push(h,Se===0?l:l+"_"+Se,e.memoizedProps)),Se++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c?t.flags|=e.flags&32:Cr(t,e.child,a,l,i,u,c)&&(f=!0));e=e.sibling}return f}function ih(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,l=t.stateNode,i=xa(a,l),u=Sa(a.default,a.update),c;c=t.memoizedState,t.memoizedState=null,l=t;var f=t.child;Se=0,i=Cr(l,f,i,i,u,c,!1),(t.flags&4)!==0&&i&&Sn(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&ih(t);t=t.sibling}}var ie=!1,Mt=!1,sa=!1,Dr=!1,uh=typeof WeakSet=="function"?WeakSet:Set,ue=null,fa=!1,xi=!1,ec=!1,Rr=!1;function Op(t,e,a){if(t=t.containerInfo,is=Cn,t=sd(t),jo(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var i=l.getSelection&&l.getSelection();if(i&&i.rangeCount!==0){l=i.anchorNode;var u=i.anchorOffset,c=i.focusNode;i=i.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break t}var f=0,h=-1,b=-1,E=0,A=0,y=t,T=null;e:for(;;){for(var H;y!==l||u!==0&&y.nodeType!==3||(h=f+u),y!==c||i!==0&&y.nodeType!==3||(b=f+i),y.nodeType===3&&(f+=y.nodeValue.length),(H=y.firstChild)!==null;)T=y,y=H;for(;;){if(y===t)break e;if(T===l&&++E===u&&(h=f),T===c&&++A===i&&(b=f),(H=y.nextSibling)!==null)break;y=T,T=y.parentNode}y=H}l=h===-1||b===-1?null:{start:h,end:b}}else l=null}l=l||{start:0,end:0}}else l=null;for(us={focusedElem:t,selectionRange:l},Cn=!1,a=(a&335544064)===a,ue=e,e=a?9270:1024;ue!==null;){if(t=ue,a&&(l=t.deletions,l!==null))for(u=0;u<l.length;u++)a&&Nr(l[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&th(t),ac(a);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&Nr(l),ac(a);continue}else if(l!==null&&l.memoizedState!==null){a&&th(t),ac(a);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,ue=l):(a&&lh(t),ac(a))}}De=null}function ac(t){for(;ue!==null;){var e=ue,a=t,l=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&l!==null){a=void 0,i=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var c=Cl(e.type,i);a=u.getSnapshotBeforeUpdate(c,l),u.__reactInternalSnapshotBeforeUpdate=a}catch(f){Rt(e,e.return,f)}}break;case 3:if((i&1024)!==0){if(l=e.stateNode.containerInfo,a=l.nodeType,a===9)ms(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":ms(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=xa(l.memoizedProps,l.stateNode),i=e.memoizedProps,i=Sa(i.default,i.update),i!=="none"&&hn(l,a,i,l.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(r(163))}if(l=e.sibling,l!==null){l.return=e.return,ue=l;break}ue=e.return}}function ch(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:da(t,a),l&4&&bi(5,a);break;case 1:if(da(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(c){Rt(a,a.return,c)}else{var i=Cl(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){Rt(a,a.return,c)}}l&64&&km(a),l&512&&ca(a,a.return);break;case 3:if(da(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Bd(t,e)}catch(c){Rt(a,a.return,c)}}break;case 27:e===null&&l&4&&Pm(a);case 26:case 5:da(t,a),e===null&&l&4&&Er(a),l&512&&ca(a,a.return);break;case 12:da(t,a);break;case 31:da(t,a),l&4&&fh(t,a);break;case 13:da(t,a),l&4&&dh(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Gp.bind(null,a),xy(t,a))));break;case 22:if(l=a.memoizedState!==null||ie,!l){var u=e!==null&&e.memoizedState!==null||Mt;e=ie,i=Mt,ie=l,(Mt=u)&&!i?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),We(t,a,l)):da(t,a),ie=e,Mt=i}break;case 30:da(t,a),l&512&&ca(a,a.return);break;case 7:l&512&&ca(a,a.return);default:da(t,a)}}function Ur(t,e){for(t=t.child;t!==null;)oh(t,e),t=t.sibling}function oh(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var i=t.stateNode,u=t.memoizedProps.style,c=u!=null&&u.hasOwnProperty("display")?u.display:null;i.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(h){Rt(t,t.return,h)}$r(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,wt=!0}catch(h){Rt(t,t.return,h)}break;case 18:try{var f=t.stateNode;e?t0(f,!0):t0(t.stateNode,!1)}catch(h){Rt(t,t.return,h)}break;case 22:case 23:t.memoizedState===null&&Ur(t,e);break;default:Ur(t,e)}}function $r(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,l=e;switch(a.tag){case 4:oh(a,l);break t;case 22:a.memoizedState===null&&$r(a,l);break t;default:$r(a,l)}}t=t.sibling}}function rh(t){var e=t.alternate;e!==null&&(t.alternate=null,rh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&cu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xt=null,Te=!1;function ke(t,e,a){for(a=a.child;a!==null;)sh(t,e,a),a=a.sibling}function sh(t,e,a){if(Oe&&typeof Oe.onCommitFiberUnmount=="function")try{Oe.onCommitFiberUnmount(Vn,a)}catch{}switch(a.tag){case 26:Mt||de(a,e),ke(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Mt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Mt||de(a,e),ji(a);var l=Xt,i=Te;nl(a.type)&&(Xt=a.stateNode,Te=!1),ke(t,e,a),h0(a.stateNode,a.type,a.memoizedProps),Xt=l,Te=i;break;case 5:Mt||de(a,e),ji(a);case 6:if(a.tag===6&&ji(a),l=Xt,i=Te,Xt=null,ke(t,e,a),Xt=l,Te=i,Xt!==null)if(Te)try{(Xt.nodeType===9?Xt.body:Xt.nodeName==="HTML"?Xt.ownerDocument.body:Xt).removeChild(a.stateNode),wt=!0}catch(u){Rt(a,e,u)}else try{Xt.removeChild(a.stateNode),wt=!0}catch(u){Rt(a,e,u)}break;case 18:Xt!==null&&(Te?(t=Xt,Ph(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Dn(t)):Ph(Xt,a.stateNode));break;case 4:l=Xt,i=Te,Xt=a.stateNode.containerInfo,Te=!0,ke(t,e,a),Xt=l,Te=i;break;case 0:case 11:case 14:case 15:Wa(2,a,e),Mt||Wa(4,a,e),ke(t,e,a);break;case 1:Mt||(de(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Fm(a,e,l)),ke(t,e,a);break;case 21:ke(t,e,a);break;case 22:Mt=(l=Mt)||a.memoizedState!==null,ke(t,e,a),Mt=l;break;case 30:de(a,e),ke(t,e,a);break;case 7:Mt||de(a,e),ke(t,e,a);break;default:ke(t,e,a)}}function fh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Dn(t)}catch(a){Rt(e,e.return,a)}}}function dh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Dn(t)}catch(a){Rt(e,e.return,a)}}function _p(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new uh),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new uh),e;default:throw Error(r(435,t.tag))}}function lc(t,e){var a=_p(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var i=qp.bind(null,t,l);l.then(i,i)}})}function ve(t,e,a){var l=e.deletions;if(l!==null)for(var i=0;i<l.length;i++){var u=l[i],c=t,f=e,h=f;t:for(;h!==null;){switch(h.tag){case 27:if(nl(h.type)){Xt=h.stateNode,Te=!1;break t}break;case 5:Xt=h.stateNode,Te=!1;break t;case 3:case 4:Xt=h.stateNode.containerInfo,Te=!0;break t}h=h.return}if(Xt===null)throw Error(r(160));sh(c,f,u),Xt=null,Te=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)mh(e,t,a),e=e.sibling}var Fe=null;function mh(t,e,a){var l=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var c=l[u];c.ref.impl=c.nextImpl}ve(e,t,a),be(t),i&4&&(Wa(3,t,t.return),bi(3,t),Wa(5,t,t.return));break;case 1:ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),i&64&&ie&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(u=Fe,ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),i&4)if(i=l!==null?l.memoizedState:null,a=t.memoizedState,l===null)if(a===null)if(t.stateNode===null)if(ie)t.stateNode=Fh(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,i=u.ownerDocument||u;e:switch(e){case"title":l=i.getElementsByTagName("title")[0],(!l||l[Kn]||l[oe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(e),i.head.insertBefore(l,i.querySelector("head > title"))),me(l,e,a),l[oe]=t,le(l),e=l;break t;case"link":if(u=j0("link","href",i).get(e+(a.href||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}l=i.createElement(e),me(l,e,a),i.head.appendChild(l);break;case"meta":if(u=j0("meta","content",i).get(e+(a.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}l=i.createElement(e),me(l,e,a),i.head.appendChild(l);break;default:throw Error(r(468,e))}l[oe]=t,le(l),e=l}t.stateNode=e}else ie||js(u,t.type,t.stateNode);else t.stateNode=b0(u,a,t.memoizedProps);else i!==a?(i===null?(e=l.stateNode,e===null||Mt||e.parentNode.removeChild(e)):i.count--,a===null?ie||js(u,t.type,t.stateNode):b0(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&zr(t,t.memoizedProps,l.memoizedProps);break;case 27:ve(e,t,a),be(t),i&512&&(Mt||l===null||de(l,l.return)),l!==null&&i&4&&zr(t,t.memoizedProps,l.memoizedProps);break;case 5:if(u=sa,sa=!1,ve(e,t,a),sa=u,be(t),i&512&&(Mt||l===null||de(l,l.return)),t.flags&32){e=t.stateNode;try{kl(e,""),wt=!0}catch(E){Rt(t,t.return,E)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,zr(t,e,l!==null?l.memoizedProps:e)),i&1024&&(Dr=!0);break;case 6:if(ve(e,t,a),be(t),i&4){if(t.stateNode===null)throw Error(r(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,wt=!0}catch(E){Rt(t,t.return,E)}}break;case 3:if(wt=!1,vc=null,u=Fe,Fe=Ni(e.containerInfo),ve(e,t,a),Fe=u,be(t),i&4&&l!==null&&l.memoizedState.isDehydrated)try{Dn(e.containerInfo)}catch(E){Rt(t,t.return,E)}Dr&&(Dr=!1,hh(t)),wt=!1;break;case 4:i=sa,sa=ie,l=Rf(),u=Fe,Fe=Ni(t.stateNode.containerInfo),ve(e,t,a),be(t),Fe=u,wt&&xi&&(ec=!0),wt=l,sa=i;break;case 12:ve(e,t,a),be(t);break;case 31:ve(e,t,a),be(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,lc(t,e)));break;case 13:ve(e,t,a),be(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(uc=Ae()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,lc(t,e)));break;case 22:u=t.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var f=ie,h=Mt,b=sa;ie=f||u,sa=b||u,Mt=h||c,ve(e,t,a),Mt=h,sa=b,ie=f,be(t),i&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||c||ie||Mt||(e=c||Mt,a=ie,l=Mt,ie=u||ie,Mt=e,Ia(t,2),ie=a,Mt=l),!u&&sa||Ur(t,u)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,lc(t,a))));break;case 19:ve(e,t,a),be(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,lc(t,e)));break;case 30:i&512&&(Mt||l===null||de(l,l.return)),i=Rf(),u=xi,c=(a&335544064)===a,f=t.memoizedProps,xi=c&&Sa(f.default,f.update)!=="none",ve(e,t,a),be(t),c&&l!==null&&wt&&(t.flags|=4),xi=u,wt=i;break;case 21:break;case 7:i&512&&(Mt||l===null||de(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:ve(e,t,a),be(t)}}function be(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(Im(l)){a=l;break}l=l.return}l=null;for(var i=t.return;i!==null;){if(Tr(i)){var u=i.stateNode;l===null?l=[u]:l.push(u)}if(Sr(i))break;i=i.return}var c=l;if(a==null)throw Error(r(160));switch(a.tag){case 27:var f=a.stateNode,h=wr(t);Wu(t,h,f,c);break;case 5:var b=a.stateNode;a.flags&32&&(kl(b,""),a.flags&=-33);var E=wr(t);Wu(t,E,b,c);break;case 3:case 4:var A=a.stateNode.containerInfo,y=wr(t);Ar(t,y,A,c);break;default:throw Error(r(161))}}catch(T){Rt(t,t.return,T)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function hh(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;hh(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Cn=!0,e.reset(),Cn=!1),t=t.sibling}}function gn(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)gh(e,t),e=e.sibling;else ih(e)}function gh(t,e){var a=t.alternate;if(a===null)Or(t,!1);else switch(t.tag){case 3:if(Rr=fa=!1,eh(),gn(e,t),!fa&&!ec){if(t=oa,t!==null)for(var l=0;l<t.length;l+=3){a=t[l];var i=t[l+1];a0(a,t[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rr=!0}oa=null;break;case 5:gn(e,t);break;case 4:l=fa,fa=!1,gn(e,t),fa&&(ec=!0),fa=l;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Or(t,!1):gn(e,t));break;case 30:l=fa,i=eh(),fa=!1,gn(e,t),fa&&(t.flags|=4);var u=t.memoizedProps,c=t.stateNode;e=xa(u,c),c=xa(a.memoizedProps,c);var f=Sa(u.default,u.update);f==="none"?e=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Se=0,e=Cr(t,a,e,c,f,u,!0),Se!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Sn(t,t.memoizedProps.onUpdate),oa=i):i!==null&&(i.push.apply(i,oa),oa=i),fa=(t.flags&32)!==0?!0:l;break;default:gn(e,t)}}function da(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ch(t,e.alternate,e),e=e.sibling}function Ia(t,e){for(t=t.child;t!==null;){var a=t,l=e;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ia(a,l);break;case 1:de(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&Fm(a,a.return,i),Ia(a,l);break;case 27:(l&2)!==0&&h0(a.stateNode,a.type,a.memoizedProps);case 5:de(a,a.return),a.tag!==5&&a.tag!==27||ji(a),Ia(a,l);break;case 6:ji(a);break;case 26:de(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Mt||i.parentNode.removeChild(i),Ia(a,l);break;case 22:a.memoizedState===null&&Ia(a,l);break;case 30:de(a,a.return),Ia(a,l);break;case 7:de(a,a.return);default:Ia(a,l)}t=t.sibling}}function We(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var l=e.alternate,i=t,u=e,c=u.flags,f=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:We(i,u,a),bi(4,u);break;case 1:if(We(i,u,a),l=u,i=l.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(E){Rt(l,l.return,E)}if(l=u,i=l.updateQueue,i!==null){var h=l.stateNode;try{var b=i.shared.hiddenCallbacks;if(b!==null)for(i.shared.hiddenCallbacks=null,i=0;i<b.length;i++)Hd(b[i],h)}catch(E){Rt(l,l.return,E)}}f&&c&64&&km(u),ca(u,u.return);break;case 27:(a&2)!==0&&Pm(u);case 5:u.tag!==5&&u.tag!==27||Wm(u),We(i,u,a),f&&l===null&&c&4&&Er(u),ca(u,u.return);break;case 6:Wm(u);break;case 26:h=u.stateNode,u.memoizedState!==null||h===null||ie||js(Ni(h.ownerDocument),u.type,h),We(i,u,a),f&&l===null&&c&4&&Er(u),ca(u,u.return);break;case 12:We(i,u,a);break;case 31:We(i,u,a),f&&c&4&&fh(i,u);break;case 13:We(i,u,a),f&&c&4&&dh(i,u);break;case 22:u.memoizedState===null&&We(i,u,a),ca(u,u.return);break;case 30:We(i,u,a),ca(u,u.return);break;case 7:ca(u,u.return);default:We(i,u,a)}e=e.sibling}}function Hr(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ui(a))}function Br(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ui(t))}function Ve(t,e,a,l){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)ph(t,e,a,l),e=e.sibling;else i&&nh(e)}function ph(t,e,a,l){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&tc(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:Ve(t,e,a,l),u&2048&&bi(9,e);break;case 1:Ve(t,e,a,l);break;case 3:Ve(t,e,a,l),i&&Rr&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&ui(u)));break;case 12:if(u&2048){Ve(t,e,a,l),u=e.stateNode;try{var c=e.memoizedProps,f=c.id,h=c.onPostCommit;typeof h=="function"&&h(f,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(b){Rt(e,e.return,b)}}else Ve(t,e,a,l);break;case 31:Ve(t,e,a,l);break;case 13:Ve(t,e,a,l);break;case 23:break;case 22:c=e.stateNode,f=e.alternate,e.memoizedState!==null?(i&&f!==null&&f.memoizedState===null&&tc(f),c._visibility&2?Ve(t,e,a,l):Si(t,e)):(i&&f!==null&&f.memoizedState!==null&&tc(e),c._visibility&2?Ve(t,e,a,l):(c._visibility|=2,pn(t,e,a,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&Hr(f,e);break;case 24:Ve(t,e,a,l),u&2048&&Br(e.alternate,e);break;case 30:i&&(u=e.alternate,u!==null&&(ra(u.child,!0),ra(e.child,!0))),Ve(t,e,a,l);break;default:Ve(t,e,a,l)}}function pn(t,e,a,l,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,c=e,f=a,h=l,b=c.flags;switch(c.tag){case 0:case 11:case 15:pn(u,c,f,h,i),bi(8,c);break;case 23:break;case 22:var E=c.stateNode;c.memoizedState!==null?E._visibility&2?pn(u,c,f,h,i):Si(u,c):(E._visibility|=2,pn(u,c,f,h,i)),i&&b&2048&&Hr(c.alternate,c);break;case 24:pn(u,c,f,h,i),i&&b&2048&&Br(c.alternate,c);break;default:pn(u,c,f,h,i)}e=e.sibling}}function Si(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,i=l.flags;switch(l.tag){case 22:Si(a,l),i&2048&&Hr(l.alternate,l);break;case 24:Si(a,l),i&2048&&Br(l.alternate,l);break;default:Si(a,l)}e=e.sibling}}var Dl=8192;function Rl(t,e,a){if(t.subtreeFlags&Dl)for(t=t.child;t!==null;)yh(t,e,a),t=t.sibling}function yh(t,e,a){switch(t.tag){case 26:Rl(t,e,a),t.flags&Dl&&(t.memoizedState!==null?Uy(a,Fe,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&E0(a,t)));break;case 5:Rl(t,e,a),t.flags&Dl&&(t=t.stateNode,(e&335544128)===e&&E0(a,t));break;case 3:case 4:var l=Fe;Fe=Ni(t.stateNode.containerInfo),Rl(t,e,a),Fe=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Dl,Dl=16777216,Rl(t,e,a),Dl=l):Rl(t,e,a));break;case 30:if((t.flags&Dl)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var i=t.stateNode;i.paired=null,De===null&&(De=new Map),De.set(l,i)}Rl(t,e,a);break;default:Rl(t,e,a)}}function vh(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ti(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ue=l,jh(l,t)}vh(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bh(t),t=t.sibling}function bh(t){switch(t.tag){case 0:case 11:case 15:Ti(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Ti(t);break;case 12:Ti(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,nc(t)):Ti(t);break;default:Ti(t)}}function nc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ue=l,jh(l,t)}vh(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Wa(8,e,e.return),nc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,nc(e));break;default:nc(e)}t=t.sibling}}function jh(t,e){for(;ue!==null;){var a=ue;switch(a.tag){case 0:case 11:case 15:Wa(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ui(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ue=l;else t:for(a=t;ue!==null;){l=ue;var i=l.sibling,u=l.return;if(rh(l),l===a){ue=null;break t}if(i!==null){i.return=u,ue=i;break t}ue=u}}}var Np={getCacheForType:function(t){var e=re(Ft),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return re(Ft).controller.signal}},Mp=typeof WeakMap=="function"?WeakMap:Map,Ot=0,Ht=null,bt=null,xt=0,Dt=0,Re=null,Pa=!1,yn=!1,Yr=!1,Ma=0,Kt=0,tl=0,Ul=0,ic=0,Ue=0,vn=0,Ei=null,Ee=null,Gr=!1,uc=0,xh=0,cc=1/0,oc=null,el=null,Qt=0,Ie=null,$l=null,ma=0,qr=0,Lr=null,Sh=null,bn=null,jn=null,xn=null,zi=0,rc=null;function $e(){return(Ot&2)!==0&&xt!==0?xt&-xt:Z.T!==null?Ir():zf()}function Th(){if(Ue===0)if((xt&536870912)===0||ht){var t=lu;lu<<=1,(lu&3932160)===0&&(lu=262144),Ue=t}else Ue=536870912;return t=se.current,t!==null&&(t.flags|=32),Ue}function Sn(t,e){if(e!=null){var a=t.stateNode,l=a.ref;l===null&&(l=a.ref=l0(xa(t.memoizedProps,a))),jn===null&&(jn=[]),jn.push(e.bind(null,l))}}function ze(t,e,a){(t===Ht&&(Dt===2||Dt===9)||t.cancelPendingCommit!==null)&&(Tn(t,0),al(t,xt,Ue,!1)),Zn(t,a),((Ot&2)===0||t!==Ht)&&(t===Ht&&((Ot&2)===0&&(Ul|=a),Kt===4&&al(t,xt,Ue,!1)),ha(t))}function Eh(t,e,a){if((Ot&6)!==0)throw Error(r(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Qn(t,e),i=l?Rp(t,e):Vr(t,e,!0),u=l;do{if(i===0){yn&&!l&&al(t,e,0,!1);break}else{if(a=t.current.alternate,u&&!Cp(a)){i=Vr(t,e,!1),u=!1;continue}if(i===2){if(u=e,t.errorRecoveryDisabledLanes&u)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var f=t;i=Ei;var h=f.current.memoizedState.isDehydrated;if(h&&(Tn(f,c).flags|=256),c=Vr(f,c,!1),c!==2&&c!==6){if(Yr&&!h){f.errorRecoveryDisabledLanes|=u,Ul|=u,i=4;break t}u=Ee,Ee=i,u!==null&&(Ee===null?Ee=u:Ee.push.apply(Ee,u))}i=c}if(u=!1,i!==2)continue}}if(i===1){Tn(t,0),al(t,e,0,!0);break}t:{switch(l=t,u=i,u){case 0:case 1:throw Error(r(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:al(l,e,Ue,!Pa);break t;case 2:Ee=null;break;case 3:case 5:break;default:throw Error(r(329))}if((e&62914560)===e&&(i=uc+300-Ae(),10<i)){if(al(l,e,Ue,!Pa),iu(l,0,!0)!==0)break t;ma=e,l.timeoutHandle=rs(zh.bind(null,l,a,Ee,oc,Gr,e,Ue,Ul,vn,Pa,u,"Throttled",-0,0),i);break t}zh(l,a,Ee,oc,Gr,e,Ue,Ul,vn,Pa,u,null,-0,0)}}break}while(!0);ha(t)}function zh(t,e,a,l,i,u,c,f,h,b,E,A,y,T){t.timeoutHandle=-1;var H=e.subtreeFlags,X=(u&335544064)===u;if(A=null,(X||H&8192||(H&16785408)===16785408)&&(A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:na},De=null,yh(e,u,A),X&&(H=A,X=t.containerInfo,X=(X.nodeType===9?X:X.ownerDocument).__reactViewTransition,X!=null&&(H.count++,H.waitingForViewTransition=!0,H=Di.bind(H),X.finished.then(H,H))),H=(u&62914560)===u?uc-Ae():(u&4194048)===u?xh-Ae():0,H=$y(A,H),H!==null)){ma=u,t.cancelPendingCommit=H(Dh.bind(null,t,e,u,a,l,i,c,f,h,b,E,A,null,y,T)),al(t,u,c,!b);return}Dh(t,e,u,a,l,i,c,f,h,b,E,A)}function Cp(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var i=a[l],u=i.getSnapshot;i=i.value;try{if(!Me(u(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function al(t,e,a,l){e=jf(t,e),e&=~ic,e&=~Ul,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var i=e;0<i;){var u=31-_e(i),c=1<<u;l[u]=-1,i&=~c}a!==0&&Sf(t,a,e)}function sc(){return(Ot&6)===0?(wi(0),!1):!0}function Xr(){if(bt!==null){if(Dt===0)var t=bt.return;else t=bt,za=Tl=null,Wo(t),rn=null,ri=0,t=bt;for(;t!==null;)Jm(t.alternate,t),t=t.return;bt=null}}function Tn(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ay(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ma=0,Xr(),Ht=t,bt=a=Ta(t.current,null),xt=e,Dt=0,Re=null,Pa=!1,yn=Qn(t,e),Yr=!1,vn=Ue=ic=Ul=tl=Kt=0,Ee=Ei=null,Gr=!1,Ma=jf(t,e),vu(),a}function wh(t,e){ot=null,Z.H=Xu,e===on||e===_u?(e=Dd(),Dt=3):e===Bo?(e=Dd(),Dt=4):Dt=e===dr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Re=e,bt===null&&(Kt=1,Vu(t,Ge(e,t.current)))}function Ah(){var t=se.current;return t===null?!0:(xt&4194048)===xt?ge===null:(xt&62914560)===xt||(xt&536870912)!==0?t===ge:!1}function Oh(){var t=Z.H;return Z.H=Xu,t===null?Xu:t}function _h(){var t=Z.A;return Z.A=Np,t}function fc(){Kt=4,Pa||(xt&4194048)!==xt&&se.current!==null||(yn=!0),(tl&134217727)===0&&(Ul&134217727)===0||Ht===null||al(Ht,xt,Ue,!1)}function Vr(t,e,a){var l=Ot;Ot|=2;var i=Oh(),u=_h();(Ht!==t||xt!==e)&&(oc=null,Tn(t,e)),e=!1;var c=Kt;t:do try{if(Dt!==0&&bt!==null){var f=bt,h=Re;switch(Dt){case 8:Xr(),c=6;break t;case 3:case 2:case 9:case 6:se.current===null&&(e=!0);var b=Dt;if(Dt=0,Re=null,En(t,f,h,b),a&&yn){c=0;break t}break;default:b=Dt,Dt=0,Re=null,En(t,f,h,b)}}Dp(),c=Kt;break}catch(E){wh(t,E)}while(!0);return e&&t.shellSuspendCounter++,za=Tl=null,Ot=l,Z.H=i,Z.A=u,bt===null&&(Ht=null,xt=0,vu()),c}function Dp(){for(;bt!==null;)Nh(bt)}function Rp(t,e){var a=Ot;Ot|=2;var l=Oh(),i=_h();Ht!==t||xt!==e?(oc=null,cc=Ae()+500,Tn(t,e)):yn=Qn(t,e);t:do try{if(Dt!==0&&bt!==null){e=bt;var u=Re;e:switch(Dt){case 1:Dt=0,Re=null,En(t,e,u,1);break;case 2:case 9:if(Md(u)){Dt=0,Re=null,Mh(e);break}e=function(){Dt!==2&&Dt!==9||Ht!==t||(Dt=7),ha(t)},u.then(e,e);break t;case 3:Dt=7;break t;case 4:Dt=5;break t;case 7:Md(u)?(Dt=0,Re=null,Mh(e)):(Dt=0,Re=null,En(t,e,u,7));break;case 5:var c=null;switch(bt.tag){case 26:c=bt.memoizedState;case 5:case 27:var f=bt;if(c?S0(c):f.stateNode.complete){Dt=0,Re=null;var h=f.sibling;if(h!==null)bt=h;else{var b=f.return;b!==null?(bt=b,dc(b)):bt=null}break e}}Dt=0,Re=null,En(t,e,u,5);break;case 6:Dt=0,Re=null,En(t,e,u,6);break;case 8:Xr(),Kt=6;break t;default:throw Error(r(462))}}Up();break}catch(E){wh(t,E)}while(!0);return za=Tl=null,Z.H=l,Z.A=i,Ot=a,bt!==null?0:(Ht=null,xt=0,vu(),Kt)}function Up(){for(;bt!==null&&!Ig();)Nh(bt)}function Nh(t){var e=Zm(t.alternate,t,Ma);t.memoizedProps=t.pendingProps,e===null?dc(t):bt=e}function Mh(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Ym(a,e,e.pendingProps,e.type,void 0,xt);break;case 11:e=Ym(a,e,e.pendingProps,e.type.render,e.ref,xt);break;case 5:Wo(e);var l=e;l===ne&&(ht?(Eu(l),l.tag===5&&l.stateNode!=null&&(Gt=l.stateNode)):(Eu(l),ht=!0));default:Jm(a,e),e=bt=jd(e,Ma),e=Zm(a,e,Ma)}t.memoizedProps=t.pendingProps,e===null?dc(t):bt=e}function En(t,e,a,l){za=Tl=null,Wo(e),rn=null,ri=0;var i=e.return;try{if(Sp(t,i,e,a,xt)){Kt=1,Vu(t,Ge(a,t.current)),bt=null;return}}catch(u){if(i!==null)throw bt=i,u;Kt=1,Vu(t,Ge(a,t.current)),bt=null;return}e.flags&32768?(ht||l===1?t=!0:yn||(xt&536870912)!==0?t=!1:(Pa=t=!0,(l===2||l===9||l===3||l===6)&&(l=se.current,l!==null&&l.tag===13&&(l.flags|=16384))),Ch(e,t)):dc(e)}function dc(t){var e=t;do{if((e.flags&32768)!==0){Ch(e,Pa);return}t=e.return;var a=wp(e.alternate,e,Ma);if(a!==null){bt=a;return}if(e=e.sibling,e!==null){bt=e;return}bt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Ch(t,e){do{var a=Ap(t.alternate,t);if(a!==null){a.flags&=32767,bt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){bt=t;return}bt=t=a}while(t!==null);Kt=6,bt=null}function Dh(t,e,a,l,i,u,c,f,h,b,E,A){t.cancelPendingCommit=null;do mc();while(Qt!==0);if((Ot&6)!==0)throw Error(r(327));if(e!==null){if(e===t.current)throw Error(r(177));t===Ht&&(bt=Ht=null,xt=0),$l=e,Ie=t,ma=a,Lr=i,Sh=l,$p(t,e,a,c,f,h,A)}}function $p(t,e,a,l,i,u,c){var f=e.lanes|e.childLanes;if(qr=f,f|=zo,o1(t,a,f,l,i,u),jn=null,(a&335544064)===a?(xn=sp(t),l=10262):(xn=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,Lp(eu,function(){return Jr(),null})):(t.callbackNode=null,t.callbackPriority=0),Iu=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null,i=tt.p,tt.p=2,u=Ot,Ot|=4;try{Op(t,e,a)}finally{Ot=u,tt.p=i,Z.T=l}}Qt=1,Iu?bn=oy(c,t.containerInfo,xn,Qr,Zr,Bp,Kr,Jr,Hp):(Qr(),Zr(),Kr())}function Hp(t){if(Qt!==0){var e=Ie.onRecoverableError;e(t,{componentStack:null})}}function Bp(){Qt===3&&(Qt=0,gh($l,Ie),Qt=4)}function Qr(){if(Qt===1){Qt=0;var t=Ie,e=$l,a=ma,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null;var i=tt.p;tt.p=2;var u=Ot;Ot|=4;try{xi=ec=!1,mh(e,t,a),a=us;var c=sd(t.containerInfo),f=a.focusedElem,h=a.selectionRange;if(c!==f&&f&&f.ownerDocument&&rd(f.ownerDocument.documentElement,f)){if(h!==null&&jo(f)){var b=h.start,E=h.end;if(E===void 0&&(E=b),"selectionStart"in f)f.selectionStart=b,f.selectionEnd=Math.min(E,f.value.length);else{var A=f.ownerDocument||document,y=A&&A.defaultView||window;if(y.getSelection){var T=y.getSelection(),H=f.textContent.length,X=Math.min(h.start,H),rt=h.end===void 0?X:Math.min(h.end,H);!T.extend&&X>rt&&(c=rt,rt=X,X=c);var v=od(f,X),p=od(f,rt);if(v&&p&&(T.rangeCount!==1||T.anchorNode!==v.node||T.anchorOffset!==v.offset||T.focusNode!==p.node||T.focusOffset!==p.offset)){var S=A.createRange();S.setStart(v.node,v.offset),T.removeAllRanges(),X>rt?(T.addRange(S),T.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),T.addRange(S))}}}}for(A=[],T=f;T=T.parentNode;)T.nodeType===1&&A.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<A.length;f++){var w=A[f];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}Cn=!!is,us=is=null}finally{Ot=u,tt.p=i,Z.T=l}}t.current=e,Qt=2}}function Zr(){if(Qt===2){Qt=0;var t=Ie,e=$l,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Z.T,Z.T=null;var l=tt.p;tt.p=2;var i=Ot;Ot|=4;try{ch(t,e.alternate,e)}finally{Ot=i,tt.p=l,Z.T=a}}Qt=3}}function Kr(){if(Qt===4||Qt===3){Qt=0;var t=bn;bn=null,Pg();var e=Ie,a=$l,l=ma,i=Sh,u=(l&335544064)===l?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?Qt=5:(Qt=0,$l=Ie=null,Rh(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(el=null),eo(l),a=a.stateNode,Oe&&typeof Oe.onCommitFiberRoot=="function")try{Oe.onCommitFiberRoot(Vn,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Z.T,u=tt.p,tt.p=2,Z.T=null;try{for(var c=e.onRecoverableError,f=0;f<i.length;f++){var h=i[f];c(h.value,{componentStack:h.stack})}}finally{Z.T=a,tt.p=u}}if(i=jn,c=xn,xn=null,i!==null&&(jn=null,c===null&&(c=[]),t!==null))for(h=0;h<i.length;h++)a=(0,i[h])(c),a!==void 0&&t.finished.finally(a);(ma&3)!==0&&mc(),ha(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===rc?zi++:(zi=0,rc=e):(zi=0,rc=null),wi(0)}}function Rh(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ui(e)))}function mc(){return bn!==null&&(bn.skipTransition(),bn=null),Qr(),Zr(),Kr(),Jr()}function Jr(){if(Qt!==5)return!1;var t=Ie,e=qr;qr=0;var a=eo(ma),l=Z.T,i=tt.p;try{tt.p=32>a?32:a,Z.T=null,a=Lr,Lr=null;var u=Ie,c=ma;if(Qt=0,$l=Ie=null,ma=0,(Ot&6)!==0)throw Error(r(331));var f=Ot;if(Ot|=4,bh(u.current),ph(u,u.current,c,a),Ot=f,wi(0,!1),Oe&&typeof Oe.onPostCommitFiberRoot=="function")try{Oe.onPostCommitFiberRoot(Vn,u)}catch{}return!0}finally{tt.p=i,Z.T=l,Rh(t,e)}}function Uh(t,e,a){e=Ge(a,e),e=fr(t.stateNode,e,2),t=Ka(t,e,2),t!==null&&(Zn(t,2),ha(t))}function Rt(t,e,a){if(t.tag===3)Uh(t,t,a);else for(;e!==null;){if(e.tag===3){Uh(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(el===null||!el.has(l))){t=Ge(a,t),a=Mm(2),l=Ka(e,a,2),l!==null&&(Cm(a,l,e,t),Zn(l,2),ha(l));break}}e=e.return}}function kr(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Mp;var i=new Set;l.set(e,i)}else i=l.get(e),i===void 0&&(i=new Set,l.set(e,i));i.has(a)||(Yr=!0,i.add(a),t=Yp.bind(null,t,e,a),e.then(t,t))}function Yp(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ht===t&&(xt&a)===a&&((Kt===4||Kt===3&&(xt&62914560)===xt&&300>Ae()-uc)&&(Ot&2)===0?Tn(t,0):ic|=a,vn===xt&&(vn=0)),ha(t)}function $h(t,e){e===0&&(e=xf()),t=jl(t,e),t!==null&&(Zn(t,e),ha(t))}function Gp(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),$h(t,a)}function qp(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(e),$h(t,a)}function Lp(t,e){return Wc(t,e)}var zn=null,wn=null,Fr=!1,hc=!1,Wr=!1,ll=0;function ha(t){t!==wn&&t.next===null&&(wn===null?zn=wn=t:wn=wn.next=t),hc=!0,Fr||(Fr=!0,Vp())}function wi(t,e){if(!Wr&&hc){Wr=!0;do for(var a=!1,l=zn;l!==null;){if(t!==0){var i=l.pendingLanes;if(i===0)var u=0;else{var c=l.suspendedLanes,f=l.pingedLanes;u=(1<<31-_e(42|t)+1)-1,u&=i&~(c&~f),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Gh(l,u))}else u=xt,u=iu(l,l===Ht?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Qn(l,u)||(a=!0,Gh(l,u));l=l.next}while(a);Wr=!1}}function Xp(){Hh()}function Hh(){hc=Fr=!1;var t=0;ll!==0&&ey()&&(t=ll);for(var e=Ae(),a=null,l=zn;l!==null;){var i=l.next,u=Bh(l,e);u===0?(l.next=null,a===null?zn=i:a.next=i,i===null&&(wn=a)):(a=l,(t!==0||(u&3)!==0)&&(hc=!0)),l=i}Qt!==0&&Qt!==5||wi(t),ll!==0&&(ll=0)}function Bh(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,i=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var c=31-_e(u),f=1<<c,h=i[c];h===-1?((f&a)===0||(f&l)!==0)&&(i[c]=c1(f,e)):h<=e&&(t.expiredLanes|=f),u&=~f}if(e=Ht,a=xt,a=iu(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(Dt===2||Dt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Ic(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Qn(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&Ic(l),eo(a)){case 2:case 8:a=vf;break;case 32:a=eu;break;case 268435456:a=bf;break;default:a=eu}return l=Yh.bind(null,t),a=Wc(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&Ic(l),t.callbackPriority=2,t.callbackNode=null,2}function Yh(t,e){if(Qt!==0&&Qt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(mc()&&t.callbackNode!==a)return null;var l=xt;return l=iu(t,t===Ht?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Eh(t,l,e),Bh(t,Ae()),t.callbackNode!=null&&t.callbackNode===a?Yh.bind(null,t):null)}function Gh(t,e){if(mc())return null;Eh(t,e,!0)}function Vp(){ly(function(){(Ot&6)!==0?Wc(yf,Xp):Hh()})}function Ir(){if(ll===0){var t=wl;t===0&&(t=au,au<<=1,(au&261888)===0&&(au=256)),ll=t}return ll}function qh(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:su(t)}function Qp(t,e,a,l,i){if(e==="submit"&&a&&a.stateNode===i){var u=qh((i[je]||null).action),c=l.submitter;c&&(e=(e=c[je]||null)?qh(e.formAction):c.getAttribute("formAction"),e!==null&&(u=e,c=null));var f=new hu("action","action",null,l,i);t.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ll!==0){var h=new FormData(i,c);ur(a,{pending:!0,data:h,method:i.method,action:u},null,h)}}else typeof u=="function"&&(f.preventDefault(),h=new FormData(i,c),ur(a,{pending:!0,data:h,method:i.method,action:u},u,h))},currentTarget:i}]})}}for(var Pr=0;Pr<Eo.length;Pr++){var ts=Eo[Pr],Zp=ts.toLowerCase(),Kp=ts[0].toUpperCase()+ts.slice(1);Je(Zp,"on"+Kp)}Je(md,"onAnimationEnd"),Je(hd,"onAnimationIteration"),Je(gd,"onAnimationStart"),Je("dblclick","onDoubleClick"),Je("focusin","onFocus"),Je("focusout","onBlur"),Je(ap,"onTransitionRun"),Je(lp,"onTransitionStart"),Je(np,"onTransitionCancel"),Je(pd,"onTransitionEnd"),Kl("onMouseEnter",["mouseout","mouseover"]),Kl("onMouseLeave",["mouseout","mouseover"]),Kl("onPointerEnter",["pointerout","pointerover"]),Kl("onPointerLeave",["pointerout","pointerover"]),yl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),yl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),yl("onBeforeInput",["compositionend","keypress","textInput","paste"]),yl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ai="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ai));function Lh(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],i=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var c=l.length-1;0<=c;c--){var f=l[c],h=f.instance,b=f.currentTarget;if(f=f.listener,h!==u&&i.isPropagationStopped())break t;u=f,i.currentTarget=b;try{u(i)}catch(E){yu(E)}i.currentTarget=null,u=h}else for(c=0;c<l.length;c++){if(f=l[c],h=f.instance,b=f.currentTarget,f=f.listener,h!==u&&i.isPropagationStopped())break t;u=f,i.currentTarget=b;try{u(i)}catch(E){yu(E)}i.currentTarget=null,u=h}}}}function jt(t,e){var a=e[Af];a===void 0&&(a=e[Af]=new Set);var l=t+"__bubble";a.has(l)||(Xh(e,t,2,!1),a.add(l))}function es(t,e,a){var l=0;e&&(l|=4),Xh(a,t,l,e)}var gc="_reactListening"+Math.random().toString(36).slice(2);function as(t){if(!t[gc]){t[gc]=!0,Nf.forEach(function(a){a!=="selectionchange"&&(Jp.has(a)||es(a,!1,t),es(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[gc]||(e[gc]=!0,es("selectionchange",!1,e))}}function Xh(t,e,a,l){switch(C0(e)){case 2:var i=Gy;break;case 8:i=qy;break;default:i=Ss}a=i.bind(null,e,a,t),i=void 0,!ro||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),l?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function ls(t,e,a,l,i){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var f=l.stateNode.containerInfo;if(f===i)break;if(c===4)for(c=l.return;c!==null;){var h=c.tag;if((h===3||h===4)&&c.stateNode.containerInfo===i)return;c=c.return}for(;f!==null;){if(c=pl(f),c===null)return;if(h=c.tag,h===5||h===6||h===26||h===27){l=u=c;continue t}f=f.parentNode}}l=l.return}Xf(function(){var b=u,E=co(a),A=[];t:{var y=yd.get(t);if(y!==void 0){var T=hu,H=t;switch(t){case"keypress":if(du(a)===0)break t;case"keydown":case"keyup":T=C1;break;case"focusin":H="focus",T=ho;break;case"focusout":H="blur",T=ho;break;case"beforeblur":case"afterblur":T=ho;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Zf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=j1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=H1;break;case md:case hd:case gd:T=T1;break;case pd:T=Y1;break;case"scroll":case"scrollend":T=v1;break;case"wheel":T=q1;break;case"copy":case"cut":case"paste":T=z1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Jf;break;case"submit":T=U1;break;case"toggle":case"beforetoggle":T=X1}var X=(e&4)!==0,rt=!X&&(t==="scroll"||t==="scrollend"),v=X?y!==null?y+"Capture":null:y;X=[];for(var p=b,S;p!==null;){var w=p;if(S=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||S===null||v===null||(w=kn(p,v),w!=null&&X.push(Oi(p,w,S))),rt)break;p=p.return}0<X.length&&(y=new T(y,H,null,a,E),A.push({event:y,listeners:X}))}}if((e&7)===0){t:{if(T=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",T&&a!==uo&&(H=a.relatedTarget||a.fromElement)&&(pl(H)||H[Vl]))break t;(y||T)&&(H=E.window===E?E:(T=E.ownerDocument)?T.defaultView||T.parentWindow:window,y?(T=a.relatedTarget||a.toElement,y=b,T=T?pl(T):null,T!==null&&(rt=x(T),X=T.tag,T!==rt||X!==5&&X!==27&&X!==6)&&(T=null)):(y=null,T=b),y!==T&&(X=Zf,w="onMouseLeave",v="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(X=Jf,w="onPointerLeave",v="onPointerEnter",p="pointer"),rt=y==null?H:Jn(y),S=T==null?H:Jn(T),H=new X(w,p+"leave",y,a,E),H.target=rt,H.relatedTarget=S,w=null,pl(E)===b&&(X=new X(v,p+"enter",T,a,E),X.target=S,X.relatedTarget=rt,w=X),rt=w,X=y&&T?ct(y,T,kp):null,y!==null&&Vh(A,H,y,X,!1),T!==null&&rt!==null&&Vh(A,rt,T,X,!0)))}t:{if(y=b?Jn(b):window,T=y.nodeName&&y.nodeName.toLowerCase(),T==="select"||T==="input"&&y.type==="file")var B=ad;else if(td(y))if(ld)B=P1;else{B=W1;var St=F1}else T=y.nodeName,!T||T.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?b&&io(b.elementType)&&(B=ad):B=I1;if(B&&(B=B(t,b))){ed(A,B,a,E);break t}St&&St(t,y,b)}switch(St=b?Jn(b):window,t){case"focusin":(td(St)||St.contentEditable==="true")&&(Pl=St,xo=b,li=null);break;case"focusout":li=xo=Pl=null;break;case"mousedown":So=!0;break;case"contextmenu":case"mouseup":case"dragend":So=!1,fd(A,a,E);break;case"selectionchange":if(ep)break;case"keydown":case"keyup":fd(A,a,E)}var K;if(po)t:{switch(t){case"compositionstart":var I="onCompositionStart";break t;case"compositionend":I="onCompositionEnd";break t;case"compositionupdate":I="onCompositionUpdate";break t}I=void 0}else Il?If(t,a)&&(I="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(I="onCompositionStart");I&&(kf&&a.locale!=="ko"&&(Il||I!=="onCompositionStart"?I==="onCompositionEnd"&&Il&&(K=Vf()):(Ba=E,so="value"in Ba?Ba.value:Ba.textContent,Il=!0)),St=pc(b,I),0<St.length&&(I=new Kf(I,t,null,a,E),A.push({event:I,listeners:St}),K?I.data=K:(K=Pf(a),K!==null&&(I.data=K)))),(K=Q1?Z1(t,a):K1(t,a))&&(I=pc(b,"onBeforeInput"),0<I.length&&(St=new Kf("onBeforeInput","beforeinput",null,a,E),A.push({event:St,listeners:I}),St.data=K)),Qp(A,t,b,a,E)}Lh(A,e)})}function Oi(t,e,a){return{instance:t,listener:e,currentTarget:a}}function pc(t,e){for(var a=e+"Capture",l=[];t!==null;){var i=t,u=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||u===null||(i=kn(t,a),i!=null&&l.unshift(Oi(t,i,u)),i=kn(t,e),i!=null&&l.push(Oi(t,i,u))),t.tag===3)return l;t=t.return}return[]}function kp(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Vh(t,e,a,l,i){for(var u=e._reactName,c=[];a!==null&&a!==l;){var f=a,h=f.alternate,b=f.stateNode;if(f=f.tag,h!==null&&h===l)break;f!==5&&f!==26&&f!==27||b===null||(h=b,i?(b=kn(a,u),b!=null&&c.unshift(Oi(a,b,h))):i||(b=kn(a,u),b!=null&&c.push(Oi(a,b,h)))),a=a.return}c.length!==0&&t.push({event:e,listeners:c})}var Fp=/\r\n?/g,Wp=/\u0000|\uFFFD/g;function Qh(t){return(typeof t=="string"?t:""+t).replace(Fp,`
`).replace(Wp,"")}function Zh(t,e){return e=Qh(e),Qh(t)===e}function Ut(t,e,a,l,i,u){switch(a){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||kl(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&kl(t,""+l);else return;break;case"className":ru(t,"class",l);break;case"tabIndex":ru(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":ru(t,a,l);break;case"style":qf(t,l,u);return;case"data":if(e!=="object"){ru(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=su(l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(e!=="input"&&Ut(t,e,"name",i.name,i,null),Ut(t,e,"formEncType",i.formEncType,i,null),Ut(t,e,"formMethod",i.formMethod,i,null),Ut(t,e,"formTarget",i.formTarget,i,null)):(Ut(t,e,"encType",i.encType,i,null),Ut(t,e,"method",i.method,i,null),Ut(t,e,"target",i.target,i,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=su(l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=na);return;case"onScroll":l!=null&&jt("scroll",t);return;case"onScrollEnd":l!=null&&jt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(i.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=su(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":jt("beforetoggle",t),jt("toggle",t),ou(t,"popover",l);break;case"xlinkActuate":ba(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ba(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ba(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ba(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ba(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ba(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ba(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ba(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ba(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ou(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=p1.get(a)||a,ou(t,a,l);else return}wt=!0}function ns(t,e,a,l,i,u){switch(a){case"style":qf(t,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(i.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof l=="string")kl(t,l);else if(typeof l=="number"||typeof l=="bigint")kl(t,""+l);else return;break;case"onScroll":l!=null&&jt("scroll",t);return;case"onScrollEnd":l!=null&&jt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=na);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Mf.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),u=a.slice(2,i?a.length-7:void 0),e=t[je]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(u,e,i),typeof l=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,l,i);break t}wt=!0,a in t?t[a]=l:l===!0?t.setAttribute(a,""):ou(t,a,l)}return}wt=!0}function me(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",t),jt("load",t);var l=!1,i=!1,u;for(u in a)if(a.hasOwnProperty(u)){var c=a[u];if(c!=null)switch(u){case"src":l=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:Ut(t,e,u,c,a,null)}}i&&Ut(t,e,"srcSet",a.srcSet,a,null),l&&Ut(t,e,"src",a.src,a,null);return;case"input":jt("invalid",t);var f=u=c=i=null,h=null,b=null;for(l in a)if(a.hasOwnProperty(l)){var E=a[l];if(E!=null)switch(l){case"name":i=E;break;case"type":c=E;break;case"checked":h=E;break;case"defaultChecked":b=E;break;case"value":u=E;break;case"defaultValue":f=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(137,e));break;default:Ut(t,e,l,E,a,null)}}Hf(t,u,f,h,b,c,i,!1);return;case"select":jt("invalid",t),l=c=u=null;for(i in a)if(a.hasOwnProperty(i)&&(f=a[i],f!=null))switch(i){case"value":u=f;break;case"defaultValue":c=f;break;case"multiple":l=f;default:Ut(t,e,i,f,a,null)}e=u,a=c,t.multiple=!!l,e!=null?Jl(t,!!l,e,!1):a!=null&&Jl(t,!!l,a,!0);return;case"textarea":jt("invalid",t),u=i=l=null;for(c in a)if(a.hasOwnProperty(c)&&(f=a[c],f!=null))switch(c){case"value":l=f;break;case"defaultValue":i=f;break;case"children":u=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(r(91));break;default:Ut(t,e,c,f,a,null)}Yf(t,l,i,u);return;case"option":for(h in a)if(a.hasOwnProperty(h)&&(l=a[h],l!=null))switch(h){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ut(t,e,h,l,a,null)}return;case"dialog":jt("beforetoggle",t),jt("toggle",t),jt("cancel",t),jt("close",t);break;case"iframe":case"object":jt("load",t);break;case"video":case"audio":for(l=0;l<Ai.length;l++)jt(Ai[l],t);break;case"image":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"embed":case"source":case"link":jt("error",t),jt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in a)if(a.hasOwnProperty(b)&&(l=a[b],l!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));default:Ut(t,e,b,l,a,null)}return;default:if(io(e)){for(E in a)a.hasOwnProperty(E)&&(l=a[E],l!==void 0&&ns(t,e,E,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&Ut(t,e,f,l,a,null))}var Ip={};function Pp(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,u=null,c=null,f=null,h=null,b=null,E=null;for(T in a){var A=a[T];if(a.hasOwnProperty(T)&&A!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":h=A;default:l.hasOwnProperty(T)||Ut(t,e,T,null,l,A)}}for(var y in l){var T=l[y];if(A=a[y],l.hasOwnProperty(y)&&(T!=null||A!=null))switch(y){case"type":T!==A&&(wt=!0),u=T;break;case"name":T!==A&&(wt=!0),i=T;break;case"checked":T!==A&&(wt=!0),b=T;break;case"defaultChecked":T!==A&&(wt=!0),E=T;break;case"value":T!==A&&(wt=!0),c=T;break;case"defaultValue":T!==A&&(wt=!0),f=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(137,e));break;default:T!==A&&Ut(t,e,y,T,l,A)}}lo(t,c,f,h,b,E,u,i);return;case"select":T=c=f=y=null;for(u in a)if(h=a[u],a.hasOwnProperty(u)&&h!=null)switch(u){case"value":break;case"multiple":T=h;default:l.hasOwnProperty(u)||Ut(t,e,u,null,l,h)}for(i in l)if(u=l[i],h=a[i],l.hasOwnProperty(i)&&(u!=null||h!=null))switch(i){case"value":u!==h&&(wt=!0),y=u;break;case"defaultValue":u!==h&&(wt=!0),f=u;break;case"multiple":u!==h&&(wt=!0),c=u;default:u!==h&&Ut(t,e,i,u,l,h)}e=f,a=c,l=T,y!=null?Jl(t,!!a,y,!1):!!l!=!!a&&(e!=null?Jl(t,!!a,e,!0):Jl(t,!!a,a?[]:"",!1));return;case"textarea":T=y=null;for(f in a)if(i=a[f],a.hasOwnProperty(f)&&i!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ut(t,e,f,null,l,i)}for(c in l)if(i=l[c],u=a[c],l.hasOwnProperty(c)&&(i!=null||u!=null))switch(c){case"value":i!==u&&(wt=!0),y=i;break;case"defaultValue":i!==u&&(wt=!0),T=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(r(91));break;default:i!==u&&Ut(t,e,c,i,l,u)}Bf(t,y,T);return;case"option":for(var H in a)if(y=a[H],a.hasOwnProperty(H)&&y!=null&&!l.hasOwnProperty(H))switch(H){case"selected":t.selected=!1;break;default:Ut(t,e,H,null,l,y)}for(h in l)if(y=l[h],T=a[h],l.hasOwnProperty(h)&&y!==T&&(y!=null||T!=null))switch(h){case"selected":y!==T&&(wt=!0),t.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:Ut(t,e,h,y,l,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var X in a)y=a[X],a.hasOwnProperty(X)&&y!=null&&!l.hasOwnProperty(X)&&Ut(t,e,X,null,l,y);for(b in l)if(y=l[b],T=a[b],l.hasOwnProperty(b)&&y!==T&&(y!=null||T!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(r(137,e));break;default:Ut(t,e,b,y,l,T)}return;default:if(io(e)){for(var rt in a)y=a[rt],a.hasOwnProperty(rt)&&y!==void 0&&!l.hasOwnProperty(rt)&&ns(t,e,rt,void 0,l,y);for(E in l)y=l[E],T=a[E],!l.hasOwnProperty(E)||y===T||y===void 0&&T===void 0||ns(t,e,E,y,l,T);return}}for(var v in a)y=a[v],a.hasOwnProperty(v)&&y!=null&&!l.hasOwnProperty(v)&&Ut(t,e,v,null,l,y);for(A in l)y=l[A],T=a[A],!l.hasOwnProperty(A)||y===T||y==null&&T==null||Ut(t,e,A,y,l,T)}function Kh(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ty(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var i=a[l],u=i.transferSize,c=i.initiatorType,f=i.duration;if(u&&f&&Kh(c)){for(c=0,f=i.responseEnd,l+=1;l<a.length;l++){var h=a[l],b=h.startTime;if(b>f)break;var E=h.transferSize,A=h.initiatorType;E&&Kh(A)&&(h=h.responseEnd,c+=E*(h<f?1:(f-b)/(h-b)))}if(--l,e+=8*(u+c)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var is=null,us=null;function _i(t){return t.nodeType===9?t:t.ownerDocument}function Jh(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kh(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Fh(t,e,a,l){return a=_i(a).createElement(t),a[oe]=l,a[je]=e,me(a,t,e),le(a),a}function cs(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var os=null;function ey(){var t=window.event;return t&&t.type==="popstate"?t===os?!1:(os=t,!0):(os=null,!1)}var rs=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,Wh=typeof Promise=="function"?Promise:void 0,Ih=typeof requestAnimationFrame=="function"?requestAnimationFrame:rs,ly=typeof queueMicrotask=="function"?queueMicrotask:typeof Wh<"u"?function(t){return Wh.resolve(null).then(t).catch(ny)}:rs;function ny(t){setTimeout(function(){throw t})}function nl(t){return t==="head"}function Ph(t,e){var a=e,l=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(i),Dn(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")ys(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ys(a);for(var u=a.firstChild;u;){var c=u.nextSibling,f=u.nodeName;u[Kn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=c}}else a==="body"&&ys(t.ownerDocument.body);a=i}while(a);Dn(e)}function t0(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function e0(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var i=l=0;i<e.length;i++){var u=e[i];0<u.width&&0<u.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function a0(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function iy(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ss(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return iy(e,a,t)}function uy(t){return t.documentElement.clientHeight}function cy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function oy(t,e,a,l,i,u,c,f,h){var b=e.nodeType===9?e:e.ownerDocument;try{var E=b.startViewTransition({update:function(){var y=b.defaultView,T=y.navigation&&y.navigation.transition,H=b.fonts.status;l();var X=[];if(H==="loaded"&&(uy(b),b.fonts.status==="loading"&&X.push(b.fonts.ready)),H=X.length,t!==null)for(var rt=t.suspenseyImages,v=0,p=0;p<rt.length;p++){var S=rt[p];if(!S.complete){var w=S.getBoundingClientRect();if(0<w.bottom&&0<w.right&&w.top<y.innerHeight&&w.left<y.innerWidth){if(v+=T0(S),v>bc){X.length=H;break}S=new Promise(cy.bind(S)),X.push(S)}}}if(0<X.length)return y=Promise.race([Promise.all(X),new Promise(function(B){return setTimeout(B,500)})]).then(i,i),(T?Promise.allSettled([T.finished,y]):y).then(u,u);if(i(),T)return T.finished.then(u,u);u()},types:a});b.__reactViewTransition=E;var A=[];return E.ready.then(function(){for(var y=b.documentElement.getAnimations({subtree:!0}),T=0;T<y.length;T++){var H=y[T],X=H.effect,rt=X.pseudoElement;if(rt!=null&&rt.startsWith("::view-transition")){A.push(H),H=X.getKeyframes();for(var v=rt=void 0,p=!0,S=0;S<H.length;S++){var w=H[S],B=w.width;if(rt===void 0)rt=B;else if(rt!==B){p=!1;break}if(B=w.height,v===void 0)v=B;else if(v!==B){p=!1;break}delete w.width,delete w.height,w.transform==="none"&&delete w.transform}p&&rt!==void 0&&v!==void 0&&(X.setKeyframes(H),p=getComputedStyle(X.target,X.pseudoElement),p.width!==rt||p.height!==v)&&(p=H[0],p.width=rt,p.height=v,p=H[H.length-1],p.width=rt,p.height=v,X.setKeyframes(H))}}c()},function(y){b.__reactViewTransition===E&&(b.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&h(y)}finally{l(),i(),c()}}),E.finished.finally(function(){for(var y=0;y<A.length;y++)A[y].cancel();b.__reactViewTransition===E&&(b.__reactViewTransition=null),f()}),E}catch{return l(),i(),c(),null}}function Hl(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Hl.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:R({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Hl.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),l=[],i=0;i<a.length;i++){var u=a[i].effect;u!==null&&u.target===t&&u.pseudoElement===e&&l.push(a[i])}return l},Hl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function l0(t){return{name:t,group:new Hl("group",t),imagePair:new Hl("image-pair",t),old:new Hl("old",t),new:new Hl("new",t)}}function He(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}He.prototype.addEventListener=function(t,e,a){var l=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(i0(u,t,e,a)===-1){var c=this,f=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(h){c.removeEventListener(t,e,a),typeof e=="function"?e.call(this,h):e.handleEvent(h)}),l!==null&&(i=c.removeEventListener.bind(c,t,e,a),l.addEventListener("abort",i,{once:!0}),i=l.removeEventListener.bind(l,"abort",i)),l=An(a),u.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:f,cleanup:i}),j(this._fragmentFiber.child,!1,ry,t,f,l)}this._eventListeners=u}};function ry(t,e,a,l){return F(t).addEventListener(e,a,l),!1}He.prototype.removeEventListener=function(t,e,a){var l=this._eventListeners;if(l!==null&&(e=i0(l,t,e,a),e!==-1)){var i=l[e];a=i.attachedListener;var u=i.cleanup;i=An(i.optionsOrUseCapture),j(this._fragmentFiber.child,!1,sy,t,a,i),l.splice(e,1),u!==null&&u()}};function sy(t,e,a,l){return F(t).removeEventListener(e,a,l),!1}function An(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function n0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function i0(t,e,a,l){if(t.length===0)return-1;l=n0(l);for(var i=0;i<t.length;i++){var u=t[i];if(u.type===e&&u.listener===a&&n0(u.optionsOrUseCapture)===l)return i}return-1}He.prototype.dispatchEvent=function(t){var e=D(this._fragmentFiber);if(e===null)return!0;e=F(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var u=a[i];l.addEventListener(u.type,u.attachedListener,An(u.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),a)for(i=0;i<a.length;i++)u=a[i],l.removeEventListener(u.type,u.attachedListener,An(u.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)},He.prototype.focus=function(t){j(this._fragmentFiber.child,!0,u0,t,void 0,void 0)};function u0(t,e){return t.tag===6?!1:(t=F(t),Sy(t,e))}He.prototype.focusLast=function(t){var e=[];j(this._fragmentFiber.child,!0,fs,e,void 0,void 0);for(var a=e.length-1;0<=a&&!u0(e[a],t);a--);};function fs(t,e){return e.push(t),!1}He.prototype.blur=function(){var t=D(this._fragmentFiber);t!==null&&(t=F(t),t=_i(t).activeElement,t!==null&&j(this._fragmentFiber.child,!1,fy,t,void 0,void 0))};function fy(t,e){return t.tag===6?!1:(t=F(t),t===e||t.contains(e)?(e.blur(),!0):!1)}He.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),j(this._fragmentFiber.child,!1,dy,t,void 0,void 0)};function dy(t,e){return t.tag===6||(t=F(t),e.observe(t)),!1}He.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),j(this._fragmentFiber.child,!1,my,t,void 0,void 0);for(var a=e=0;a<Pe.length;a++){var l=Pe[a];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):Pe[e++]=l}Pe.length=e}};function my(t,e){return t.tag===6||(t=F(t),e.unobserve(t)),!1}var Pe=[],ds=!1;function hy(t,e,a){Pe.push({fragmentInstance:t,observer:e,instance:a}),ds||(ds=!0,Ty(function(){ds=!1;var l=Pe;Pe=[];for(var i=0;i<l.length;i++){var u=l[i];u.observer.unobserve(u.instance)}}))}He.prototype.getClientRects=function(){var t=[];return j(this._fragmentFiber.child,!1,gy,t,void 0,void 0),t};function gy(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=F(t),e.push.apply(e,t.getClientRects());return!1}He.prototype.getRootNode=function(t){var e=D(this._fragmentFiber);return e===null?this:F(e).getRootNode(t)},He.prototype.compareDocumentPosition=function(t){var e=D(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];j(this._fragmentFiber.child,!1,fs,a,void 0,void 0);var l=F(e);if(a.length===0){if(a=l,P(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=l=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=k(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=F(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=F(a[0]),i=F(a[a.length-1]);var u=P(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=e.compareDocumentPosition(t),f=i.compareDocumentPosition(t),h=c&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&u&&c&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||u&&i===t||h||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!u&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||py(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function py(t,e,a,l,i){var u=pl(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=i.ownerDocument,i===u||i===u.documentElement||i===u.body;t:{for(u=e,e=D(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===a)&&(e=ct(a,u,gt),e===null?e=!1:(j(e,!0,it,u,a),u=st,st=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=ct(l,u,gt),e===null?e=!1:(j(e,!0,ut,u,l),u=st,q=st=null,e=u!==null)),e):!1}function c0(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}He.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var e=[];j(this._fragmentFiber.child,!1,fs,e,void 0,void 0);var a=t!==!1;if(e.length===0){var l=k(this._fragmentFiber);if(l=a?l[1]||l[0]||D(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=F(l),c0(t,a);return}if(l=F(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=a?e.length-1:0;l!==(a?-1:e.length);){var i=e[l];i.tag===6?(i=F(i),c0(i,a)):F(i).scrollIntoView(t),l+=a?-1:1}};function yy(t,e){return t=F(t),o0(t,e),!1}function o0(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function r0(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l];t.addEventListener(i.type,i.attachedListener,An(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){for(var c=0,f=0;f<Pe.length;f++){var h=Pe[f];(h.fragmentInstance!==e||h.observer!==u||h.instance!==t)&&(Pe[c++]=h)}Pe.length=c,u.observe(t)}),o0(t,e))}function vy(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l];t.removeEventListener(i.type,i.attachedListener,An(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?hy(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function ms(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ms(a),cu(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function by(t,e,a,l){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Kn])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Qe(t.nextSibling),t===null)break}return null}function jy(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Qe(t.nextSibling),t===null))return null;return t}function s0(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Qe(t.nextSibling),t===null))return null;return t}function hs(t){return t.data==="$?"||t.data==="$~"}function gs(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function xy(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Qe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ps=null;function f0(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Qe(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function d0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Sy(t,e){function a(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return l}function Ty(t){Ih(function(){Ih(function(e){return t(e)})})}function m0(t,e,a){switch(e=_i(a),t){case"html":if(t=e.documentElement,!t)throw Error(r(452));return t;case"head":if(t=e.head,!t)throw Error(r(453));return t;case"body":if(t=e.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function h0(t,e,a){for(var l in a){var i=a[l];a.hasOwnProperty(l)&&i!=null&&Ut(t,e,l,null,Ip,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===na&&(t.onclick=null),cu(t)}function ys(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);cu(t)}var Ze=new Map,g0=new Set;function Ni(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ca=tt.d;tt.d={f:Ey,r:zy,D:wy,C:Ay,L:Oy,m:_y,X:My,S:Ny,M:Cy};function Ey(){var t=Ca.f(),e=sc();return t||e}function zy(t){var e=Ql(t);e!==null&&e.tag===5&&e.type==="form"?ym(e):Ca.r(t)}var On=typeof document>"u"?null:document;function p0(t,e,a){var l=On;if(l&&typeof e=="string"&&e){var i=Be(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),g0.has(i)||(g0.add(i),t={rel:t,crossOrigin:a,href:e},l.querySelector(i)===null&&(e=l.createElement("link"),me(e,"link",t),le(e),l.head.appendChild(e)))}}function wy(t){Ca.D(t),p0("dns-prefetch",t,null)}function Ay(t,e){Ca.C(t,e),p0("preconnect",t,e)}function Oy(t,e,a){Ca.L(t,e,a);var l=On;if(l&&t&&e){var i='link[rel="preload"][as="'+Be(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Be(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Be(a.imageSizes)+'"]')):i+='[href="'+Be(t)+'"]';var u=i;switch(e){case"style":u=_n(t);break;case"script":u=Nn(t)}if(!(Ze.has(u)||(t=R({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Ze.set(u,t),l.querySelector(i)!==null||e==="style"&&l.querySelector(Mi(u))||e==="script"&&l.querySelector(Ci(u))))){var c=l.createElement("link");me(c,"link",t),e==="style"&&(c[uu]=!0,c.onload=c.onerror=function(){_f(c)}),le(c),l.head.appendChild(c)}}}function _y(t,e){Ca.m(t,e);var a=On;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Be(l)+'"][href="'+Be(t)+'"]',u=i;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Nn(t)}if(!Ze.has(u)&&(t=R({rel:"modulepreload",href:t},e),Ze.set(u,t),a.querySelector(i)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ci(u)))return}l=a.createElement("link"),me(l,"link",t),le(l),a.head.appendChild(l)}}}function Ny(t,e,a){Ca.S(t,e,a);var l=On;if(l&&t){var i=Zl(l).hoistableStyles,u=_n(t);e=e||"default";var c=i.get(u);if(!c){var f={loading:0,preload:null};if(c=l.querySelector(Mi(u)))f.loading=5;else{t=R({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Ze.get(u))&&vs(t,a);var h=c=l.createElement("link");le(h),me(h,"link",t),h._p=new Promise(function(b,E){h.onload=b,h.onerror=E}),h.addEventListener("load",function(){f.loading|=1}),h.addEventListener("error",function(){f.loading|=2}),f.loading|=4,yc(c,e,l)}c={type:"stylesheet",instance:c,count:1,state:f},i.set(u,c)}}}function My(t,e){Ca.X(t,e);var a=On;if(a&&t){var l=Zl(a).hoistableScripts,i=Nn(t),u=l.get(i);u||(u=a.querySelector(Ci(i)),u||(t=R({src:t,async:!0},e),(e=Ze.get(i))&&bs(t,e),u=a.createElement("script"),le(u),me(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(i,u))}}function Cy(t,e){Ca.M(t,e);var a=On;if(a&&t){var l=Zl(a).hoistableScripts,i=Nn(t),u=l.get(i);u||(u=a.querySelector(Ci(i)),u||(t=R({src:t,async:!0,type:"module"},e),(e=Ze.get(i))&&bs(t,e),u=a.createElement("script"),le(u),me(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(i,u))}}function y0(t,e,a,l){var i=(i=Ua.current)?Ni(i):null;if(!i)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=_n(a.href),e=Zl(i).hoistableStyles,l=e.get(a),l||(l={type:"style",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=_n(a.href);var u=Zl(i).hoistableStyles,c=u.get(t);if(c||(i=i.ownerDocument||i,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,c),(u=i.querySelector(Mi(t)))?u._p||(c.instance=u,c.state.loading=5):(u=Ze.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ze.set(t,u)),Dy(i,t,u,c.state))),e&&l===null)throw Error(r(528,""));return c}if(e&&l!==null)throw Error(r(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Nn(a),e=Zl(i).hoistableScripts,l=e.get(a),l||(l={type:"script",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function _n(t){return'href="'+Be(t)+'"'}function Mi(t){return'link[rel="stylesheet"]['+t+"]"}function v0(t){return R({},t,{"data-precedence":t.precedence,precedence:null})}function Dy(t,e,a,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[uu]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[uu]=!0,e.onload=e.onerror=_f.bind(null,e),me(e,"link",a),le(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function Nn(t){return'[src="'+Be(t)+'"]'}function Ci(t){return"script[async]"+t}function b0(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Be(a.href)+'"]');if(l)return e.instance=l,le(l),l;var i=R({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),le(l),me(l,"style",i),yc(l,a.precedence,t),e.instance=l;case"stylesheet":i=_n(a.href);var u=t.querySelector(Mi(i));if(u)return e.state.loading|=4,e.instance=u,le(u),u;l=v0(a),(i=Ze.get(i))&&vs(l,i),u=(t.ownerDocument||t).createElement("link"),le(u);var c=u;return c._p=new Promise(function(f,h){c.onload=f,c.onerror=h}),me(u,"link",l),e.state.loading|=4,yc(u,a.precedence,t),e.instance=u;case"script":return u=Nn(a.src),(i=t.querySelector(Ci(u)))?(e.instance=i,le(i),i):(l=a,(i=Ze.get(u))&&(l=R({},a),bs(l,i)),t=t.ownerDocument||t,i=t.createElement("script"),le(i),me(i,"link",l),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(r(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,yc(l,a.precedence,t));return e.instance}function yc(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=l.length?l[l.length-1]:null,u=i,c=0;c<l.length;c++){var f=l[c];if(f.dataset.precedence===e)u=f;else if(u!==i)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function vs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function bs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var vc=null;function j0(t,e,a){if(vc===null){var l=new Map,i=vc=new Map;i.set(a,l)}else i=vc,l=i.get(a),l||(l=new Map,i.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var u=a[i];if(!(u[Kn]||u[oe]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var c=u.getAttribute(e)||"";c=t+c;var f=l.get(c);f?f.push(u):l.set(c,[u])}}return l}function js(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Ry(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function x0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function S0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function T0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function E0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=T0(e),t.suspenseyImages.push(e)),t=Hy.bind(t),e.decode().then(t,t))}function Uy(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=_n(l.href),u=e.querySelector(Mi(i));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Di.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=u,le(u);return}u=e.ownerDocument||e,l=v0(l),(i=Ze.get(i))&&vs(l,i),u=u.createElement("link"),le(u);var c=u;c._p=new Promise(function(f,h){c.onload=f,c.onerror=h}),me(u,"link",l),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Di.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var bc=0;function $y(t,e){return t.stylesheets&&t.count===0&&xc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&xc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&bc===0&&(bc=62500*ty());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&xc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>bc?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(i)}}:null}function z0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)xc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Di(){this.count--,z0(this)}function Hy(){this.imgCount--,z0(this)}var jc=null;function xc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,jc=new Map,e.forEach(By,t),jc=null,Di.call(t))}function By(t,e){if(!(e.state.loading&4)){var a=jc.get(t);if(a)var l=a.get(null);else{a=new Map,jc.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<i.length;u++){var c=i[u];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(a.set(c.dataset.precedence,c),l=c)}l&&a.set(null,l)}i=e.instance,c=i.getAttribute("data-precedence"),u=a.get(c)||l,u===l&&a.set(null,i),a.set(c,i),this.count++,l=Di.bind(this),i.addEventListener("load",l),i.addEventListener("error",l),u?u.parentNode.insertBefore(i,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Mn={$$typeof:Nt,Provider:null,Consumer:null,_currentValue:ya,_currentValue2:ya,_threadCount:0};function Yy(t,e,a,l,i,u,c,f,h){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pc(0),this.hiddenUpdates=Pc(null),this.identifierPrefix=l,this.onUncaughtError=i,this.onCaughtError=u,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function w0(t,e,a,l,i,u,c,f,h,b,E,A){return t=new Yy(t,e,a,c,h,b,E,A,f),e=1,u===!0&&(e|=24),u=xe(3,null,null,e),t.current=u,u.stateNode=t,e=Uo(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:a,cache:e},Yo(u),t}function A0(t){return t?(t=an,t):an}function O0(t,e,a,l,i,u){i=A0(i),l.context===null?l.context=i:l.pendingContext=i,l=Za(e),l.payload={element:a},u=u===void 0?null:u,u!==null&&(l.callback=u),a=Ka(t,l,e),a!==null&&(ze(a,t,e),si(a,t,e))}function _0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function xs(t,e){_0(t,e),(t=t.alternate)&&_0(t,e)}function N0(t){if(t.tag===13||t.tag===31){var e=jl(t,67108864);e!==null&&ze(e,t,67108864),xs(t,67108864)}}function M0(t){if(t.tag===13||t.tag===31){var e=$e();e=to(e);var a=jl(t,e);a!==null&&ze(a,t,e),xs(t,e)}}var Cn=!0;function Gy(t,e,a,l){var i=Z.T;Z.T=null;var u=tt.p;try{tt.p=2,Ss(t,e,a,l)}finally{tt.p=u,Z.T=i}}function qy(t,e,a,l){var i=Z.T;Z.T=null;var u=tt.p;try{tt.p=8,Ss(t,e,a,l)}finally{tt.p=u,Z.T=i}}function Ss(t,e,a,l){if(Cn){var i=Ts(l);if(i===null)ls(t,e,l,Sc,a),D0(t,l);else if(Xy(i,t,e,a,l))l.stopPropagation();else if(D0(t,l),e&4&&-1<Ly.indexOf(t)){for(;i!==null;){var u=Ql(i);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var c=gl(u.pendingLanes);if(c!==0){var f=u;for(f.pendingLanes|=2,f.entangledLanes|=2;c;){var h=1<<31-_e(c);f.entanglements[1]|=h,c&=~h}ha(u),(Ot&6)===0&&(cc=Ae()+500,wi(0))}}break;case 31:case 13:f=jl(u,2),f!==null&&ze(f,u,2),sc(),xs(u,2)}if(u=Ts(l),u===null&&ls(t,e,l,Sc,a),u===i)break;i=u}i!==null&&l.stopPropagation()}else ls(t,e,l,null,a)}}function Ts(t){return t=co(t),Es(t)}var Sc=null;function Es(t){if(Sc=null,t=pl(t),t!==null){var e=x(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=O(e),t!==null)return t;t=null}else if(a===31){if(t=N(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Sc=t,null}function C0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(t1()){case yf:return 2;case vf:return 8;case eu:case e1:return 32;case bf:return 268435456;default:return 32}default:return 32}}var zs=!1,il=null,ul=null,cl=null,Ri=new Map,Ui=new Map,ol=[],Ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function D0(t,e){switch(t){case"focusin":case"focusout":il=null;break;case"dragenter":case"dragleave":ul=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":Ri.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ui.delete(e.pointerId)}}function $i(t,e,a,l,i,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:u,targetContainers:[i]},e!==null&&(e=Ql(e),e!==null&&N0(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function Xy(t,e,a,l,i){switch(e){case"focusin":return il=$i(il,t,e,a,l,i),!0;case"dragenter":return ul=$i(ul,t,e,a,l,i),!0;case"mouseover":return cl=$i(cl,t,e,a,l,i),!0;case"pointerover":var u=i.pointerId;return Ri.set(u,$i(Ri.get(u)||null,t,e,a,l,i)),!0;case"gotpointercapture":return u=i.pointerId,Ui.set(u,$i(Ui.get(u)||null,t,e,a,l,i)),!0}return!1}function R0(t){var e=pl(t.target);if(e!==null){var a=x(e);if(a!==null){if(e=a.tag,e===13){if(e=O(a),e!==null){t.blockedOn=e,wf(t.priority,function(){M0(a)});return}}else if(e===31){if(e=N(a),e!==null){t.blockedOn=e,wf(t.priority,function(){M0(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Ts(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);uo=l,a.target.dispatchEvent(l),uo=null}else return e=Ql(a),e!==null&&N0(e),t.blockedOn=a,!1;e.shift()}return!0}function U0(t,e,a){Tc(t)&&a.delete(e)}function Vy(){zs=!1,il!==null&&Tc(il)&&(il=null),ul!==null&&Tc(ul)&&(ul=null),cl!==null&&Tc(cl)&&(cl=null),Ri.forEach(U0),Ui.forEach(U0)}function Ec(t,e){t.blockedOn===e&&(t.blockedOn=null,zs||(zs=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,Vy)))}var zc=null;function $0(t){zc!==t&&(zc=t,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){zc===t&&(zc=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],i=t[e+2];if(typeof l!="function"){if(Es(l||a)===null)continue;break}var u=Ql(a);u!==null&&(t.splice(e,3),e-=3,ur(u,{pending:!0,data:i,method:a.method,action:l},l,i))}}))}function Dn(t){function e(h){return Ec(h,t)}il!==null&&Ec(il,t),ul!==null&&Ec(ul,t),cl!==null&&Ec(cl,t),Ri.forEach(e),Ui.forEach(e);for(var a=0;a<ol.length;a++){var l=ol[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ol.length&&(a=ol[0],a.blockedOn===null);)R0(a),a.blockedOn===null&&ol.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var i=a[l],u=a[l+1],c=i[je]||null;if(typeof u=="function")c||$0(a);else if(c){var f=null;if(u&&u.hasAttribute("formAction")){if(i=u,c=u[je]||null)f=c.formAction;else if(Es(i)!==null)continue}else f=c.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),$0(a)}}}function H0(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(c){return i=c})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function ws(t){this._internalRoot=t}wc.prototype.render=ws.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(r(409));var a=e.current,l=$e();O0(a,l,t,e,null,null)},wc.prototype.unmount=ws.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;O0(t.current,2,null,t,null,null),sc(),e[Vl]=null}};function wc(t){this._internalRoot=t}wc.prototype.unstable_scheduleHydration=function(t){if(t){var e=zf();t={blockedOn:null,target:t,priority:e};for(var a=0;a<ol.length&&e!==0&&e<ol[a].priority;a++);ol.splice(a,0,t),a===0&&R0(t)}};var B0=s.version;if(B0!=="19.3.1")throw Error(r(527,B0,"19.3.1"));tt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=$(e),t=t!==null?M(t):null,t=t===null?null:t.stateNode,t};var Qy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Z,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ac.isDisabled&&Ac.supportsFiber)try{Vn=Ac.inject(Qy),Oe=Ac}catch{}}return Bi.createRoot=function(t,e){if(!g(t))throw Error(r(299));var a=!1,l="",i=Am,u=Om,c=_m;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=w0(t,1,!1,null,null,a,l,null,i,u,c,H0),t[Vl]=e.current,as(t),new ws(e)},Bi.hydrateRoot=function(t,e,a){if(!g(t))throw Error(r(299));var l=!1,i="",u=Am,c=Om,f=_m,h=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(c=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(h=a.formState)),e=w0(t,1,!0,e,a??null,l,i,h,u,c,f,H0),e.context=A0(null),a=e.current,l=$e(),l=to(l),i=Za(l),i.callback=null,Ka(a,i,l),a=l,e.current.lanes=a,Zn(e,a),ha(e),t[Vl]=e.current,as(t),new wc(e)},Bi.version="19.3.1",Bi}var J0;function av(){if(J0)return Os.exports;J0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(s){console.error(s)}}return n(),Os.exports=ev(),Os.exports}var lv=av(),Tt=tf();const we=Ky(Tt);var Lt="-ms-",Qi="-moz-",_t="-webkit-",jg="comm",Gc="rule",ef="decl",nv="@import",iv="@namespace",xg="@keyframes",uv="@layer",Sg=Math.abs,af=String.fromCharCode,Qs=Object.assign;function cv(n,s){return ae(n,0)^45?(((s<<2^ae(n,0))<<2^ae(n,1))<<2^ae(n,2))<<2^ae(n,3):0}function Tg(n){return n.trim()}function Da(n,s){return(n=s.exec(n))?n[0]:n}function mt(n,s,d){return n.replace(s,d)}function Oc(n,s,d){return n.indexOf(s,d)}function ae(n,s){return n.charCodeAt(s)|0}function Gl(n,s,d){return n.slice(s,d)}function ta(n){return n.length}function Eg(n){return n.length}function Li(n,s){return s.push(n),n}function ov(n,s){return n.map(s).join("")}function k0(n,s){return n.filter(function(d){return!Da(d,s)})}var qc=1,$n=1,zg=0,Ke=0,te=0,Gn="";function Lc(n,s,d,r,g,x,O,N){return{value:n,root:s,parent:d,type:r,props:g,children:x,line:qc,column:$n,length:O,return:"",siblings:N}}function fl(n,s){return Qs(Lc("",null,null,"",null,null,0,n.siblings),n,{length:-n.length},s)}function Rn(n){for(;n.root;)n=fl(n.root,{children:[n]});Li(n,n.siblings)}function rv(){return te}function sv(){return te=Ke>0?ae(Gn,--Ke):0,$n--,te===10&&($n=1,qc--),te}function ea(){return te=Ke<zg?ae(Gn,Ke++):0,$n++,te===10&&($n=1,qc++),te}function dl(){return ae(Gn,Ke)}function _c(){return Ke}function Xc(n,s){return Gl(Gn,n,s)}function Ki(n){switch(n){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function fv(n){return qc=$n=1,zg=ta(Gn=n),Ke=0,[]}function dv(n){return Gn="",n}function Ds(n){return Tg(Xc(Ke-1,Zs(n===91?n+2:n===40?n+1:n)))}function mv(n){for(;(te=dl())&&te<33;)ea();return Ki(n)>2||Ki(te)>3?"":" "}function hv(n,s){for(;--s&&ea()&&!(te<48||te>102||te>57&&te<65||te>70&&te<97););return Xc(n,_c()+(s<6&&dl()==32&&ea()==32))}function Zs(n){for(;ea();)switch(te){case n:return Ke;case 34:case 39:n!==34&&n!==39&&Zs(te);break;case 40:n===41&&Zs(n);break;case 92:ea();break}return Ke}function gv(n,s){for(;ea()&&n+te!==57;)if(n+te===84&&dl()===47)break;return"/*"+Xc(s,Ke-1)+"*"+af(n===47?n:ea())}function pv(n){for(;!Ki(dl());)ea();return Xc(n,Ke)}function yv(n){return dv(Nc("",null,null,null,[""],n=fv(n),0,[0],n))}function Nc(n,s,d,r,g,x,O,N,z){for(var $=0,M=0,j=O,D=0,P=0,k=0,at=1,F=1,st=1,q=0,it="",ut=g,gt=x,ct=r,R=it;F;)switch(k=q,q=ea()){case 40:if(k!=108&&ae(R,j-1)==58){Oc(R+=mt(Ds(q),"&","&\f"),"&\f",Sg($?N[$-1]:0))!=-1&&(st=-1);break}case 34:case 39:case 91:R+=Ds(q);break;case 9:case 10:case 13:case 32:R+=mv(k);break;case 92:R+=hv(_c()-1,7);continue;case 47:switch(dl()){case 42:case 47:Li(vv(gv(ea(),_c()),s,d,z),z),(Ki(k||1)==5||Ki(dl()||1)==5)&&ta(R)&&Gl(R,-1,void 0)!==" "&&(R+=" ");break;default:R+="/"}break;case 123*at:N[$++]=ta(R)*st;case 125*at:case 59:case 0:switch(q){case 0:case 125:F=0;case 59+M:st==-1&&(R=mt(R,/\f/g,"")),P>0&&(ta(R)-j||at===0&&k===47)&&Li(P>32?W0(R+";",r,d,j-1,z):W0(mt(R," ","")+";",r,d,j-2,z),z);break;case 59:R+=";";default:if(Li(ct=F0(R,s,d,$,M,g,N,it,ut=[],gt=[],j,x),x),q===123)if(M===0)Nc(R,s,ct,ct,ut,x,j,N,gt);else{switch(D){case 99:if(ae(R,3)===110)break;case 108:if(ae(R,2)===97)break;default:M=0;case 100:case 109:case 115:}M?Nc(n,ct,ct,r&&Li(F0(n,ct,ct,0,0,g,N,it,g,ut=[],j,gt),gt),g,gt,j,N,r?ut:gt):Nc(R,ct,ct,ct,[""],gt,0,N,gt)}}$=M=P=0,at=st=1,it=R="",j=O;break;case 58:j=1+ta(R),P=k;default:if(at<1){if(q==123)--at;else if(q==125&&at++==0&&sv()==125)continue}switch(R+=af(q),q*at){case 38:st=M>0?1:(R+="\f",-1);break;case 44:N[$++]=(ta(R)-1)*st,st=1;break;case 64:dl()===45&&(R+=Ds(ea())),D=dl(),M=j=ta(it=R+=pv(_c())),q++;break;case 45:k===45&&ta(R)==2&&(at=0)}}return x}function F0(n,s,d,r,g,x,O,N,z,$,M,j){for(var D=g-1,P=g===0?x:[""],k=Eg(P),at=0,F=0,st=0;at<r;++at)for(var q=0,it=Gl(n,D+1,D=Sg(F=O[at])),ut=n;q<k;++q)(ut=Tg(F>0?P[q]+" "+it:mt(it,/&\f/g,P[q])))&&(z[st++]=ut);return Lc(n,s,d,g===0?Gc:N,z,$,M,j)}function vv(n,s,d,r){return Lc(n,s,d,jg,af(rv()),Gl(n,2,-2),0,r)}function W0(n,s,d,r,g){return Lc(n,s,d,ef,Gl(n,0,r),Gl(n,r+1,-1),r,g)}function wg(n,s,d){switch(cv(n,s)){case 5103:return _t+"print-"+n+n;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return _t+n+n;case 4855:return _t+n.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+n;case 4789:return Qi+n+n;case 5349:case 4246:case 4810:case 6968:case 2756:return _t+n+Qi+n+Lt+n+n;case 5936:switch(ae(n,s+11)){case 114:return _t+n+Lt+mt(n,/[svh]\w+-[tblr]{2}/,"tb")+n;case 108:return _t+n+Lt+mt(n,/[svh]\w+-[tblr]{2}/,"tb-rl")+n;case 45:return _t+n+Lt+mt(n,/[svh]\w+-[tblr]{2}/,"lr")+n}case 6828:case 4268:case 2903:return _t+n+Lt+n+n;case 6165:return _t+n+Lt+"flex-"+n+n;case 5187:return _t+n+mt(n,/(\w+).+(:[^]+)/,_t+"box-$1$2"+Lt+"flex-$1$2")+n;case 5443:return _t+n+Lt+"flex-item-"+mt(n,/flex-|-self/g,"")+(Da(n,/flex-|baseline/)?"":Lt+"grid-row-"+mt(n,/flex-|-self/g,""))+n;case 4675:return _t+n+Lt+"flex-line-pack"+mt(n,/align-content|flex-|-self/g,"")+n;case 5548:return _t+n+Lt+mt(n,"shrink","negative")+n;case 5292:return _t+n+Lt+mt(n,"basis","preferred-size")+n;case 6060:return _t+"box-"+mt(n,"-grow","")+_t+n+Lt+mt(n,"grow","positive")+n;case 4554:return _t+mt(n,/([^-])(transform)/g,"$1"+_t+"$2")+n;case 6187:return mt(mt(mt(n,/(zoom-|grab)/,_t+"$1"),/(image-set)/,_t+"$1"),n,"")+n;case 5495:case 3959:return mt(n,/(image-set\([^]*)/,_t+"$1$`$1");case 4968:return mt(mt(n,/(.+:)(flex-)?(.*)/,_t+"box-pack:$3"+Lt+"flex-pack:$3"),/space-between/,"justify")+_t+n+n;case 4200:if(!Da(n,/flex-|baseline/))return Lt+"grid-column-align"+Gl(n,s)+n;break;case 2592:case 3360:return Lt+mt(n,"template-","")+n;case 4384:case 3616:return d&&d.some(function(r,g){return s=g,Da(r.props,/grid-\w+-end/)})?~Oc(n+(d=d[s].value),"span",0)?n:Lt+mt(n,"-start","")+n+Lt+"grid-row-span:"+(~Oc(d,"span",0)?Da(d,/\d+/):+Da(d,/\d+/)-+Da(n,/\d+/))+";":Lt+mt(n,"-start","")+n;case 4896:case 4128:return d&&d.some(function(r){return Da(r.props,/grid-\w+-start/)})?n:Lt+mt(mt(n,"-end","-span"),"span ","")+n;case 4095:case 3583:case 4068:case 2532:return mt(n,/(.+)-inline(.+)/,_t+"$1$2")+n;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ta(n)-1-s>6)switch(ae(n,s+1)){case 109:if(ae(n,s+4)!==45)break;case 102:return mt(n,/(.+:)(.+)-([^]+)/,"$1"+_t+"$2-$3$1"+Qi+(ae(n,s+3)==108?"$3":"$2-$3"))+n;case 115:return~Oc(n,"stretch",0)?wg(mt(n,"stretch","fill-available"),s,d)+n:n}break;case 5152:case 5920:return mt(n,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,g,x,O,N,z,$){return Lt+g+":"+x+$+(O?Lt+g+"-span:"+(N?z:+z-+x)+$:"")+n});case 4949:if(ae(n,s+6)===121)return mt(n,":",":"+_t)+n;break;case 6444:switch(ae(n,ae(n,14)===45?18:11)){case 120:return mt(n,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+_t+(ae(n,14)===45?"inline-":"")+"box$3$1"+_t+"$2$3$1"+Lt+"$2box$3")+n;case 100:return mt(n,":",":"+Lt)+n}break;case 5719:case 2647:case 2135:case 3927:case 2391:return mt(n,"scroll-","scroll-snap-")+n}return n}function Rc(n,s){for(var d="",r=0;r<n.length;r++)d+=s(n[r],r,n,s)||"";return d}function bv(n,s,d,r){switch(n.type){case uv:if(n.children.length)break;case nv:case iv:case ef:return n.return=n.return||n.value;case jg:return"";case xg:return n.return=n.value+"{"+Rc(n.children,r)+"}";case Gc:if(!ta(n.value=n.props.join(",")))return""}return ta(d=Rc(n.children,r))?n.return=n.value+"{"+d+"}":""}function jv(n){var s=Eg(n);return function(d,r,g,x){for(var O="",N=0;N<s;N++)O+=n[N](d,r,g,x)||"";return O}}function xv(n){return function(s){s.root||(s=s.return)&&n(s)}}function Sv(n,s,d,r){if(n.length>-1&&!n.return)switch(n.type){case ef:n.return=wg(n.value,n.length,d);return;case xg:return Rc([fl(n,{value:mt(n.value,"@","@"+_t)})],r);case Gc:if(n.length)return ov(d=n.props,function(g){switch(Da(g,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Rn(fl(n,{props:[mt(g,/:(read-\w+)/,":"+Qi+"$1")]})),Rn(fl(n,{props:[g]})),Qs(n,{props:k0(d,r)});break;case"::placeholder":Rn(fl(n,{props:[mt(g,/:(plac\w+)/,":"+_t+"input-$1")]})),Rn(fl(n,{props:[mt(g,/:(plac\w+)/,":"+Qi+"$1")]})),Rn(fl(n,{props:[mt(g,/:(plac\w+)/,Lt+"input-$1")]})),Rn(fl(n,{props:[g]})),Qs(n,{props:k0(d,r)});break}return""})}}var Un={};function Ra(n,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${n} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Rs,Us;const Hn=typeof process<"u"&&Un!==void 0&&(Un.REACT_APP_SC_ATTR||Un.SC_ATTR)||"data-styled",Ag="active",Og="data-styled-version",Vc="6.7.0",lf=`/*!sc*/
`,Zi=typeof window<"u"&&typeof document<"u";if(!we.createContext)throw Ra(19);function I0(n){if(typeof process<"u"&&Un!==void 0){const s=Un[n];if(s!==void 0&&s!=="")return s!=="false"}}const Tv=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Us=(Rs=I0("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Rs!==void 0?Rs:I0("SC_DISABLE_SPEEDY"))!==null&&Us!==void 0?Us:typeof process<"u"&&Un!==void 0&&!1),_g="sc-keyframes-",Ev={};let Mc=new Map,Uc=new Map,Cc=1;const Xi=n=>{if(Mc.has(n))return Mc.get(n);for(;Uc.has(Cc);)Cc++;const s=Cc++;return Mc.set(n,s),Uc.set(s,n),s},zv=n=>Uc.get(n),wv=(n,s)=>{Cc=s+1,Mc.set(n,s),Uc.set(s,n)},nf=Object.freeze([]),Bn=Object.freeze({});function Ng(n,s,d=Bn){return n.theme!==d.theme&&n.theme||s||d.theme}const Av=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Ov=/(^-|-$)/g;function Mg(n){return n.replace(Av,"-").replace(Ov,"")}const _v=/(a)(d)/gi,P0=n=>String.fromCharCode(n+(n>25?39:97));function uf(n){let s,d="";for(s=Math.abs(n);s>52;s=s/52|0)d=P0(s%52)+d;return(P0(s%52)+d).replace(_v,"$1-$2")}const Ks=5381,Yl=(n,s)=>{let d=s.length;for(;d;)n=33*n^s.charCodeAt(--d);return n},Cg=n=>Yl(Ks,n);function cf(n){return uf(Cg(n)>>>0)}function Nv(n){return n.displayName||n.name||"Component"}function Js(n){return typeof n=="string"&&!0}function Mv(n){return Js(n)?`styled.${n}`:`Styled(${Nv(n)})`}const Dg=Symbol.for("react.memo"),Cv=Symbol.for("react.forward_ref"),Dv={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Rv={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Rg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Uv={[Cv]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Dg]:Rg};function tg(n){return("type"in(s=n)&&s.type.$$typeof)===Dg?Rg:"$$typeof"in n?Uv[n.$$typeof]:Dv;var s}const $v=Object.defineProperty,Hv=Object.getOwnPropertyNames,Bv=Object.getOwnPropertySymbols,Yv=Object.getOwnPropertyDescriptor,Gv=Object.getPrototypeOf,qv=Object.prototype;function Ug(n,s,d){if(typeof s!="string"){const r=Gv(s);r&&r!==qv&&Ug(n,r,d);const g=Hv(s).concat(Bv(s)),x=tg(n),O=tg(s);for(let N=0;N<g.length;++N){const z=g[N];if(!(z in Rv||d&&d[z]||O&&z in O||x&&z in x)){const $=Yv(s,z);try{$v(n,z,$)}catch{}}}}return n}function qn(n){return typeof n=="function"}const Lv=Symbol.for("react.forward_ref");function Xv(n){return n!=null&&(typeof n=="object"||typeof n=="function")&&n.$$typeof===Lv&&(ks(n)||n.styledComponentId===!0)}function ks(n){const s=n.styledComponentId;return typeof s=="string"&&s.length>0}function Vi(n,s){return n&&s?n+" "+s:n||s||""}function $c(n,s){return n.join("")}function Ji(n){return n!==null&&typeof n=="object"&&n.constructor.name===Object.name&&!("props"in n&&n.$$typeof)}function Fs(n,s,d=!1){if(!d&&!Ji(n)&&!Array.isArray(n))return s;if(Array.isArray(s))for(let r=0;r<s.length;r++)n[r]=Fs(n[r],s[r]);else if(Ji(s))for(const r in s)n[r]=Fs(n[r],s[r]);return n}function of(n,s){Object.defineProperty(n,"toString",{value:s})}const Vv=class{constructor(n){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=n,this._cGroup=0,this._cIndex=0}indexOfGroup(n){if(n===this._cGroup)return this._cIndex;let s=this._cIndex;if(n>this._cGroup)for(let d=this._cGroup;d<n;d++)s+=this.groupSizes[d];else for(let d=this._cGroup-1;d>=n;d--)s-=this.groupSizes[d];return this._cGroup=n,this._cIndex=s,s}insertRules(n,s){if(n>=this.groupSizes.length){const g=this.groupSizes,x=g.length;let O=x;for(;n>=O;)if(O<<=1,O<0)throw Ra(16,`${n}`);this.groupSizes=new Uint32Array(O),this.groupSizes.set(g),this.length=O;for(let N=x;N<O;N++)this.groupSizes[N]=0}let d=this.indexOfGroup(n+1),r=0;for(let g=0,x=s.length;g<x;g++)this.tag.insertRule(d,s[g])&&(this.groupSizes[n]++,d++,r++);r>0&&this._cGroup>n&&(this._cIndex+=r)}clearGroup(n){if(n<this.length){const s=this.groupSizes[n],d=this.indexOfGroup(n),r=d+s;this.groupSizes[n]=0;for(let g=d;g<r;g++)this.tag.deleteRule(d);s>0&&this._cGroup>n&&(this._cIndex-=s)}}getGroup(n){let s="";if(n>=this.length||this.groupSizes[n]===0)return s;const d=this.groupSizes[n],r=this.indexOfGroup(n),g=r+d;for(let x=r;x<g;x++)s+=this.tag.getRule(x)+lf;return s}},Qv=`style[${Hn}][${Og}="${Vc}"]`,Zv=new RegExp(`^${Hn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),eg=n=>typeof ShadowRoot<"u"&&n instanceof ShadowRoot||"host"in n&&n.nodeType===11,Ws=n=>{if(!n)return document;if(eg(n))return n;if("getRootNode"in n){const s=n.getRootNode();if(eg(s))return s}return document},Kv=(n,s,d)=>{const r=d.split(",");let g;for(let x=0,O=r.length;x<O;x++)(g=r[x])&&n.registerName(s,g)},Jv=(n,s)=>{var d;const r=((d=s.textContent)!==null&&d!==void 0?d:"").split(lf),g=[];for(let x=0,O=r.length;x<O;x++){const N=r[x].trim();if(!N)continue;const z=N.match(Zv);if(z){const $=0|parseInt(z[1],10),M=z[2];$!==0&&(wv(M,$),Kv(n,M,z[3]),n.getTag().insertRules($,g)),g.length=0}else g.push(N)}},$s=n=>{const d=Ws(n.options.target).querySelectorAll(Qv);for(let r=0,g=d.length;r<g;r++){const x=d[r];x&&x.getAttribute(Hn)!==Ag&&(Jv(n,x),x.parentNode&&x.parentNode.removeChild(x))}};let Yi=!1;function kv(){if(Yi!==!1)return Yi;if(typeof document<"u"){const n=document.head.querySelector('meta[property="csp-nonce"]');if(n)return Yi=n.nonce||n.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Yi=s.getAttribute("content")||void 0}return Yi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const $g=(n,s)=>{if(typeof document>"u")throw Ra(20);const d=document.head,r=n||d,g=document.createElement("style"),x=(z=>{const $=Array.from(z.querySelectorAll(`style[${Hn}]`));return $[$.length-1]})(r),O=x!==void 0?x.nextSibling:null;g.setAttribute(Hn,Ag),g.setAttribute(Og,Vc);const N=s||kv();return N&&g.setAttribute("nonce",N),r.insertBefore(g,O),g},Fv=class{constructor(n,s){this.element=$g(n,s),this.element.appendChild(document.createTextNode("")),this.sheet=(d=>{var r;if(d.sheet)return d.sheet;const g=(r=d.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let x=0,O=g.length;x<O;x++){const N=g[x];if(N.ownerNode===d)return N}throw Ra(17)})(this.element),this.length=0}insertRule(n,s){try{return this.sheet.insertRule(s,n),this.length++,!0}catch{return!1}}deleteRule(n){this.sheet.deleteRule(n),this.length--}getRule(n){const s=this.sheet.cssRules[n];return s&&s.cssText?s.cssText:""}},Wv=class{constructor(n,s){this.element=$g(n,s),this.nodes=this.element.childNodes,this.length=0}insertRule(n,s){if(n<=this.length&&n>=0){const d=document.createTextNode(s);return this.element.insertBefore(d,this.nodes[n]||null),this.length++,!0}return!1}deleteRule(n){this.element.removeChild(this.nodes[n]),this.length--}getRule(n){return n<this.length?this.nodes[n].textContent:""}};let ag=Zi;const Iv={isServer:!Zi,useCSSOMInjection:!Tv};class Fi{static registerId(s){return Xi(s)}constructor(s=Bn,d={},r){this.options=Object.assign(Object.assign({},Iv),s),this.gs=d,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!s.isServer,!this.server&&Zi&&ag&&(ag=!1,$s(this)),of(this,()=>(g=>{const x=g.getTag(),{length:O}=x;let N="";for(let z=0;z<O;z++){const $=zv(z);if($===void 0)continue;const M=g.names.get($);if(M===void 0||!M.size)continue;const j=x.getGroup(z);if(j.length===0)continue;const D=Hn+".g"+z+'[id="'+$+'"]';let P="";for(const k of M)k.length>0&&(P+=k+",");N+=j+D+'{content:"'+P+'"}'+lf}return N})(this))}rehydrate(){!this.server&&Zi&&$s(this)}reconstructWithOptions(s,d=!0){const r=new Fi(Object.assign(Object.assign({},this.options),s),this.gs,d&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Zi&&s.target!==this.options.target&&Ws(this.options.target)!==Ws(s.target)&&$s(r),r}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:d,target:r,nonce:g})=>d?new Fv(r,g):new Wv(r,g))(this.options),new Vv(s)));var s}hasNameForId(s,d){var r,g;return(g=(r=this.names.get(s))===null||r===void 0?void 0:r.has(d))!==null&&g!==void 0&&g}registerName(s,d){Xi(s),s.startsWith(_g)&&this.keyframeIds.add(s);const r=this.names.get(s);r?r.add(d):this.names.set(s,new Set([d]))}insertRules(s,d,r){this.registerName(s,d),this.getTag().insertRules(Xi(s),r)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Xi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Hg=new WeakSet,Pv=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function t2(n,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||Pv.has(n)||n.startsWith("--")?String(s).trim():s+"px"}const Bl=47;function lg(n){if(n.charCodeAt(0)===45&&n.charCodeAt(1)===45)return n;let s="";for(let d=0;d<n.length;d++){const r=n.charCodeAt(d);s+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):n[d]}return s.startsWith("ms-")?"-"+s:s}const Bg=Symbol.for("sc-keyframes");function e2(n){return typeof n=="object"&&n!==null&&Bg in n}function Yg(n){return qn(n)&&!(n.prototype&&n.prototype.isReactComponent)}const Gg=n=>n==null||n===!1||n==="",a2=Symbol.for("react.client.reference");function ng(n){return n.$$typeof===a2}function qg(n,s){for(const d in n){const r=n[d];n.hasOwnProperty(d)&&!Gg(r)&&(Array.isArray(r)&&Hg.has(r)||qn(r)?s.push(lg(d)+":",r,";"):Ji(r)?(s.push(d+" {"),qg(r,s),s.push("}")):s.push(lg(d)+": "+t2(d,r)+";"))}}function ml(n,s,d,r,g=[]){if(Gg(n))return g;if(typeof n=="string")return g.push(n),g;if(typeof n=="function"){if(ng(n))return g;if(ks(n))return g.push(`.${n.styledComponentId}`),g;if(Yg(n)&&s){const x=n(s);return ml(x,s,d,r,g)}return g.push(n),g}if(Array.isArray(n)){for(let x=0;x<n.length;x++)ml(n[x],s,d,r,g);return g}if(typeof n=="object"){if(ng(n))return g;if(ks(n))return g.push(`.${n.styledComponentId}`),g;if(e2(n))return d?(n.inject(d,r),g.push(n.getName(r))):g.push(n),g;if(Ji(n))return n.toString!==Object.prototype.toString?(g.push(n.toString()),g):(qg(n,g),g)}return g.push(n.toString()),g}const l2=Cg(Vc);class n2{constructor(s,d,r){this.rules=s,this.componentId=d,this.baseHash=Yl(l2,d),this.baseStyle=r,Fi.registerId(d)}generateAndInjectStyles(s,d,r){let g=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,d,r):"";{let x="";for(let O=0;O<this.rules.length;O++){const N=this.rules[O];if(typeof N=="string")x+=N;else if(N)if(Yg(N)){const z=N(s);typeof z=="string"?x+=z:z!=null&&z!==!1&&(x+=$c(ml(z,s,d,r)))}else x+=$c(ml(N,s,d,r))}if(x){this.dynamicNameCache||(this.dynamicNameCache=new Map);const O=r.hash?r.hash+x:x;let N=this.dynamicNameCache.get(O);if(!N){if(N=uf(Yl(Yl(this.baseHash,r.hash),x)>>>0),this.dynamicNameCache.size>=200){const z=this.dynamicNameCache.keys().next().value;z!==void 0&&this.dynamicNameCache.delete(z)}this.dynamicNameCache.set(O,N)}if(!d.hasNameForId(this.componentId,N)){const z=r(x,"."+N,void 0,this.componentId);d.insertRules(this.componentId,N,z)}g=Vi(g,N)}}return g}}const i2=/&/g;function Lg(n,s){let d=0;for(;--s>=0&&n.charCodeAt(s)===92;)d++;return!(1&~d)}function Hs(n){const s=n.length;let d="",r=0,g=0,x=0,O=!1,N=!1;for(let z=0;z<s;z++){const $=n.charCodeAt(z);if(x!==0||O||$!==Bl||n.charCodeAt(z+1)!==42)if(O)$===42&&n.charCodeAt(z+1)===Bl&&(O=!1,z++);else if($!==34&&$!==39||Lg(n,z)){if(x===0)if($===123)g++;else if($===125){if(g--,g<0){N=!0;let M=z+1;for(;M<s;){const j=n.charCodeAt(M);if(j===59||j===10)break;M++}M<s&&n.charCodeAt(M)===59&&M++,g=0,z=M-1,r=M;continue}g===0&&(d+=n.substring(r,z+1),r=z+1)}else $===59&&g===0&&(d+=n.substring(r,z+1),r=z+1)}else x===0?x=$:x===$&&(x=0);else O=!0,z++}return N||g!==0||x!==0?(r<s&&g===0&&x===0&&(d+=n.substring(r)),d):n}function Xg(n,s){const d=s+" ",r=","+d;for(let g=0;g<n.length;g++){const x=n[g];if(x.type==="rule"){x.value=(d+x.value).replaceAll(",",r);const O=x.props,N=[];for(let z=0;z<O.length;z++)N[z]=d+O[z];x.props=N}Array.isArray(x.children)&&x.type!=="@keyframes"&&Xg(x.children,s)}return n}function u2({options:n=Bn,plugins:s=nf}=Bn){let d,r,g;const x=(D,P,k)=>k.startsWith(r)&&k.endsWith(r)&&k.replaceAll(r,"").length>0?`.${d}`:D,O=s.slice();O.push(D=>{D.type===Gc&&D.value.includes("&")&&(g||(g=new RegExp(`\\${r}\\b`,"g")),D.props[0]=D.props[0].replace(i2,r).replace(g,x))}),n.prefix&&O.push(Sv),O.push(bv);let N=[];const z=jv(O.concat(xv(D=>N.push(D)))),$=(D,P="",k="",at="&")=>{d=at,r=P,g=void 0;const F=(function(q){const it=q.indexOf("//")!==-1,ut=q.indexOf("}")!==-1;if(!it&&!ut)return q;if(!it)return Hs(q);const gt=q.length;let ct="",R=0,L=0,kt=0,W=0,vt=0,At=!1;for(;L<gt;){const pt=q.charCodeAt(L);if(pt!==34&&pt!==39||Lg(q,L))if(kt===0)if(pt===Bl&&L+1<gt&&q.charCodeAt(L+1)===42){for(L+=2;L+1<gt&&(q.charCodeAt(L)!==42||q.charCodeAt(L+1)!==Bl);)L++;L+=2}else if(pt!==40)if(pt!==41)if(W>0)L++;else if(pt===42&&L+1<gt&&q.charCodeAt(L+1)===Bl)ct+=q.substring(R,L),L+=2,R=L,At=!0;else if(pt===Bl&&L+1<gt&&q.charCodeAt(L+1)===Bl){for(ct+=q.substring(R,L);L<gt&&q.charCodeAt(L)!==10;)L++;R=L,At=!0}else pt===123?vt++:pt===125&&vt--,L++;else W>0&&W--,L++;else W++,L++;else L++;else kt===0?kt=pt:kt===pt&&(kt=0),L++}return At?(R<gt&&(ct+=q.substring(R)),vt===0?ct:Hs(ct)):vt===0?q:Hs(q)})(D);let st=yv(k||P?k+" "+P+" { "+F+" }":F);return n.namespace&&(st=Xg(st,n.namespace)),N=[],Rc(st,z),N},M=n;let j=Ks;for(let D=0;D<s.length;D++){if(!s[D].name)throw Ra(15);j=Yl(j,s[D].name)}return M!=null&&M.namespace&&(j=Yl(j,M.namespace)),M!=null&&M.prefix&&(j=Yl(j,"p")),$.hash=j!==Ks?j.toString():"",$}const c2=new Fi,Is=u2(),Vg=we.createContext({shouldForwardProp:void 0,styleSheet:c2,stylis:Is,stylisPlugins:void 0});Vg.Consumer;function Qg(){return we.useContext(Vg)}const ki=we.createContext(void 0);ki.Consumer;function o2(n){const s=we.useContext(ki),d=we.useMemo(()=>(function(r,g){if(!r)throw Ra(14);if(qn(r))return r(g);if(Array.isArray(r)||typeof r!="object")throw Ra(8);return g?Object.assign(Object.assign({},g),r):r})(n.theme,s),[n.theme,s]);return n.children?we.createElement(ki.Provider,{value:d},n.children):null}const Bs={};function r2(n,s){const d=typeof n!="string"?"sc":Mg(n);Bs[d]=(Bs[d]||0)+1;const r=d+"-"+cf(Vc+d+Bs[d]);return s?s+"-"+r:r}function s2(n,s,d){const r=Xv(n),g=n,x=!Js(n),{attrs:O=nf,componentId:N=r2(s.displayName,s.parentComponentId),displayName:z=Mv(n)}=s,$=s.displayName&&s.componentId?Mg(s.displayName)+"-"+s.componentId:s.componentId||N,M=r&&g.attrs?g.attrs.concat(O).filter(Boolean):O;let{shouldForwardProp:j}=s;if(r&&g.shouldForwardProp){const at=g.shouldForwardProp;if(s.shouldForwardProp){const F=s.shouldForwardProp;j=(st,q)=>at(st,q)&&F(st,q)}else j=at}const D=new n2(d,$,r?g.componentStyle:void 0);function P(at,F){return(function(st,q,it){const{attrs:ut,componentStyle:gt,defaultProps:ct,foldedComponentIds:R,styledComponentId:L,target:kt}=st,W=we.useContext(ki),vt=Qg(),At=st.shouldForwardProp||vt.shouldForwardProp,pt=Ng(q,W,ct)||Bn,[Bt,Nt]=(function(Ct,lt,Et){const m=Object.assign(Object.assign({},lt),{className:void 0,theme:Et});let _=null;const Q=Ct.length>1;for(let G=0;G<Ct.length;G++){const J=Ct[G],dt=qn(J)?J(Q?Object.assign({},m):m):J;for(const nt in dt)nt==="className"?m.className=Vi(m.className,dt[nt]):nt==="style"?m.style=Object.assign(Object.assign({},m.style),dt[nt]):dt[nt]===void 0?nt in m&&(m[nt]!==void 0&&(_||(_=[])).push(nt),m[nt]=void 0):m[nt]=dt[nt]}return"className"in lt&&typeof lt.className=="string"&&(m.className=Vi(m.className,lt.className)),[m,_]})(ut,q,pt),U=gt.generateAndInjectStyles(Bt,vt.styleSheet,vt.stylis),Y=Bt.as||kt,V=Js(Y),yt=(function(Ct,lt,Et,m,_,Q){const G={};for(const J in Ct)J[0]==="$"||J==="as"||J==="theme"&&Ct.theme===Et||(J==="forwardedAs"?Ct.forwardedAs!==void 0&&(G.as=Ct.forwardedAs):Ct[J]===void 0?J==="className"||_||Q!==null&&Q.indexOf(J)!==-1||m&&!m(J,lt)||(G[J]=void 0):m&&!m(J,lt)||(G[J]=Ct[J]));return G})(Bt,Y,pt,At,V,Nt);let ft=Vi(R,L);return U&&(ft+=" "+U),Bt.className&&(ft+=" "+Bt.className),yt[V&&Y.includes("-")?"class":"className"]=ft,it&&(yt.ref=it),Tt.createElement(Y,yt)})(k,at,F)}P.displayName=z;let k=we.forwardRef(P);return k.attrs=M,k.componentStyle=D,k.displayName=z,k.shouldForwardProp=j,k.foldedComponentIds=r?Vi(g.foldedComponentIds,g.styledComponentId):"",k.styledComponentId=$,k.target=r?g.target:n,Object.defineProperty(k,"defaultProps",{get(){return this._foldedDefaultProps},set(at){this._foldedDefaultProps=r?(function(F,...st){for(const q of st)Fs(F,q,!0);return F})({},g.defaultProps,at):at}}),of(k,()=>`.${k.styledComponentId}`),x&&Ug(k,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),k}var f2=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ig(n,s){const d=[n[0]];for(let r=0,g=s.length;r<g;r+=1)d.push(s[r],n[r+1]);return d}const ug=n=>(Hg.add(n),n);function rf(n,...s){if(qn(n)||Ji(n))return ug(ml(ig(nf,[n,...s])));const d=n;return s.length===0&&d.length===1&&typeof d[0]=="string"?ml(d):ug(ml(ig(d,s)))}function Ps(n,s,d=Bn){if(!s)throw Ra(1,s);const r=(g,...x)=>n(s,d,rf(g,...x));return r.attrs=g=>Ps(n,s,Object.assign(Object.assign({},d),{attrs:Array.prototype.concat(d.attrs,g).filter(Boolean)})),r.withConfig=g=>Ps(n,s,Object.assign(Object.assign({},d),g)),r}const Zg=n=>Ps(s2,n),C=Zg;f2.forEach(n=>{C[n]=Zg(n)});const Gi=new WeakMap;class d2{constructor(s,d){this.rules=s,this.componentId=d,this.isStatic=(function(r){for(let g=0;g<r.length;g+=1)if(qn(r[g]))return!1;return!0})(s),Fi.registerId(this.componentId)}removeStyles(s,d){var r;(function(g,x,O){const N=Gi.get(g),z=N==null?void 0:N.get(x);N!==void 0&&z!==void 0&&(z.delete(O),z.size===0&&N.delete(x))})(d,this.componentId,s),this.rebuildGroup(d,(r=Gi.get(d))===null||r===void 0?void 0:r.get(this.componentId))}renderStyles(s,d,r,g){const x=this.componentId;if(this.isStatic){if(r.hasNameForId(x,x+s))(function($,M,j){var D,P;return(P=(D=Gi.get($))===null||D===void 0?void 0:D.get(M))===null||P===void 0?void 0:P.get(j)})(r,x,s)===void 0&&this.computeRules(s,d,r,g);else{const $=this.computeRules(s,d,r,g);r.insertRules(x,$.name,$.rules)}return}const O=this.buildEntry(s,d,r,g),N=this.entriesFor(r),z=N.get(s);if(N.set(s,O),r.server&&!z)r.insertRules(x,O.name,O.rules);else{if(!r.server&&z){const $=z.rules,M=O.rules;if($.length===M.length){let j=!0;for(let D=0;D<$.length;D++)if($[D]!==M[D]){j=!1;break}if(j)return}}this.rebuildGroup(r,N)}}buildEntry(s,d,r,g){const x=$c(ml(this.rules,d,r,g));return{name:this.componentId+s,rules:g(x,"")}}computeRules(s,d,r,g){const x=this.buildEntry(s,d,r,g);return this.entriesFor(r).set(s,x),x}entriesFor(s){let d=Gi.get(s);d===void 0&&(d=new Map,Gi.set(s,d));let r=d.get(this.componentId);return r===void 0&&(r=new Map,d.set(this.componentId,r)),r}rebuildGroup(s,d){if(s.clearRules(this.componentId),d!==void 0)for(const r of d.values())s.insertRules(this.componentId,r.name,r.rules)}}function sf(n,...s){const d=rf(n,...s),r=`sc-global-${cf(JSON.stringify(d))}`,g=new d2(d,r),x=N=>{const z=Qg(),$=we.useContext(ki);let M;{const j=we.useRef(null);j.current!==null&&j.current.sheet===z.styleSheet||(j.current={instance:z.styleSheet.allocateGSInstance(r),sheet:z.styleSheet}),M=j.current.instance}return z.styleSheet.server&&O(M,N,z.styleSheet,$,z.stylis),we.useLayoutEffect(()=>{z.styleSheet.server||O(M,N,z.styleSheet,$,z.stylis)},g.isStatic?[M,z.styleSheet,g]:[M,N,z.styleSheet,$,z.stylis,g]),we.useLayoutEffect(()=>()=>{z.styleSheet.server||g.removeStyles(M,z.styleSheet)},[M,z.styleSheet,g]),null};function O(N,z,$,M,j){if(g.isStatic)g.renderStyles(N,Ev,$,j);else{const D=Object.assign(Object.assign({},z),{theme:Ng(z,M,x.defaultProps)});g.renderStyles(N,D,$,j)}}return we.memo(x)}var Kg;class m2{constructor(s,d){this[Kg]=!0,this.inject=(r,g=Is)=>{const x=this.getName(g);if(!r.hasNameForId(this.id,x)){const O=g(this.rules,x,"@keyframes");r.insertRules(this.id,x,O)}},this.name=s,this.id=_g+s,this.rules=d,Xi(this.id),of(this,()=>{throw Ra(12,String(this.name))})}getName(s=Is){return s.hash?this.name+uf(+s.hash>>>0):this.name}}function Wi(n,...s){const d=$c(rf(n,...s)),r=cf(d);return new m2(r,d)}Kg=Bg;const h2={darkBg:"#050505",lightBg:"#FFFFFF",colors:{primary:"#E6007A",secondary:"#01FFFF",success:"#28A745",danger:"#DC3545",white:"#FFFFFF",black:"#050505",grey:"#CED4DA",lightGrey:"#6C757D",darkGrey:"#12161E"},jam:{color:{background:"#050505",surface:"#0B0E14",panel:"#12161F",raised:"#181E2A",media:"#090C14",ink:"#000000",text:"#E6EAF4",heading:"#FFFFFF",muted:"#9099A8",line:"rgb(255 255 255 / .12)",brandGray:"#384354",magenta:"#E6007A",magentaHover:"#FF1491",magentaDM:"#F42593",cyan:"#01FFFF"},font:{display:"'Unbounded', sans-serif",body:"'Roboto', system-ui, sans-serif"},type:{hero:"clamp(2.4rem, 5.5vw, 4.75rem)",section:"clamp(1.85rem, 3.4vw, 3rem)",card:"clamp(1.2rem, 1.6vw, 1.45rem)",lead:"clamp(1.0625rem, 1.45vw, 1.3rem)",body:"1rem",small:"0.875rem"},space:{1:"4px",2:"8px",3:"12px",4:"16px",6:"24px",8:"32px",12:"48px",16:"64px",24:"96px"},layout:{max:"1280px",gutter:"clamp(20px, 5.56vw, 80px)",gap:"clamp(20px, 2.23vw, 32px)",section:"clamp(64px, 8vw, 116px)",reading:"60ch"},breakpoint:{compact:"480px",small:"768px",hero:"1024px"},radius:{none:"0",control:"4px",panel:"6px"},border:{hairline:"1px solid rgb(255 255 255 / .12)",active:"3px solid #E6007A"},shadow:{raised:"0 8px 24px rgb(0 0 0 / .4)",overlay:"0 24px 48px rgb(0 0 0 / .55)",sunken:"inset 0 1px 4px rgb(0 0 0 / .35)",mediaGlow:"0 0 36px rgb(1 255 255 / .14)",magentaGlow:"0 0 36px rgb(230 0 122 / .24)"},motion:{fast:"160ms",panel:"280ms",ease:"cubic-bezier(.16, 1, .3, 1)"},gradient:{media:"radial-gradient(ellipse at 70% 20%, rgb(230 0 122 / .14), transparent 58%), radial-gradient(ellipse at 15% 80%, rgb(1 255 255 / .09), transparent 55%), #090C14"}}},g2=sf`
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
`,p2=C.div.attrs({className:"jam-page"})`
  min-height: 100vh;
  background: ${({theme:n})=>n.jam.color.background};
  color: ${({theme:n})=>n.jam.color.text};
  overflow-x: clip;

  p { max-width: ${({theme:n})=>n.jam.layout.reading}; }
  .muted {
    color: ${({theme:n})=>n.jam.color.muted};
    font-size: ${({theme:n})=>n.jam.type.small};
  }
`,pa=C.div.attrs({className:"jam-container"})``,Ln=C.section`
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
`,ff=C(Ln)`
  background: ${({theme:n})=>n.jam.color.surface};
  border-block: ${({theme:n})=>n.jam.border.hairline};
`,y2=C.p.attrs({className:"jam-label"})`
  color: ${({theme:n})=>n.jam.color.muted};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,ql=C(y2)`
  display: inline-flex;
  align-items: center;
  gap: ${({theme:n})=>n.jam.space[3]};
  color: ${({theme:n})=>n.jam.color.cyan};
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,hl=C.p`
  max-width: 54ch;
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.lead};
  line-height: 1.55;
`,Hc=C.span.withConfig({shouldForwardProp:n=>n!=="tone"}).attrs({"aria-hidden":!0})`
  display: inline-block;
  flex: 0 0 22px;
  width: 22px;
  height: 8px;
  background: ${({theme:n,tone:s})=>n.jam.color[s]};
  transform: skewX(32deg);
`,Yn=C.a.attrs(({$variant:n="primary"})=>({className:`jam-action jam-action-${n}`}))``,ga=C.a`
  font-size: ${({theme:n})=>n.jam.type.small};
  line-height: 1.43;
`,v2=C.div`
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
`;function Vt({children:n,delay:s=0}){const d=Tt.useRef(null),[r,g]=Tt.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return Tt.useEffect(()=>{if(r||!d.current||typeof IntersectionObserver>"u"){g(!0);return}const x=new IntersectionObserver(O=>{O.some(N=>N.isIntersecting)&&(g(!0),x.disconnect())},{rootMargin:"0px 0px -8% 0px",threshold:.05});return x.observe(d.current),()=>x.disconnect()},[r]),o.jsx(b2,{ref:d,$shown:r,$delay:s,children:n})}const b2=C.div`
  opacity: ${({$shown:n})=>n?1:0};
  transform: ${({$shown:n})=>n?"none":"translateY(22px)"};
  transition:
    opacity 620ms ${({theme:n})=>n.jam.motion.ease} ${({$delay:n})=>n}ms,
    transform 680ms ${({theme:n})=>n.jam.motion.ease} ${({$delay:n})=>n}ms;
`,j2=Wi`
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
`;function x2({items:n}){const s=[...n,...n];return o.jsx(S2,{"aria-hidden":"true",children:o.jsx(T2,{children:s.map((d,r)=>o.jsxs("span",{children:[d,o.jsx("i",{"aria-hidden":"true",children:"⟶"})]},`${d}-${r}`))})})}const S2=C.div`
  overflow: hidden;
  border-block: ${({theme:n})=>n.jam.border.hairline};
  background: ${({theme:n})=>n.jam.color.ink};
  padding-block: 18px;
  user-select: none;
`,T2=C.div`
  display: flex;
  width: max-content;
  animation: ${j2} 34s linear infinite;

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
`,E2=Wi`
  from { transform: translate3d(0, 0, 0) rotate(-18deg); }
  to { transform: translate3d(8px, -18px, 0) rotate(-6deg); }
`,z2=C.div.attrs({"aria-hidden":!0,children:o.jsxs(o.Fragment,{children:[o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{})]})})`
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
    animation: ${E2} 12s ease-in-out infinite alternate;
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
`;const w2=C.div`
  border: ${({theme:n})=>n.jam.border.hairline};
  border-color: color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 22%, rgb(255 255 255 / .14));
  border-radius: ${({theme:n})=>n.jam.radius.panel};
  background: ${({theme:n})=>n.jam.gradient.media};
  box-shadow: inset 0 0 36px color-mix(in srgb, ${({theme:n})=>n.jam.color.magenta} 14%, transparent), ${({theme:n})=>n.jam.shadow.sunken};
`,sl={K:"M293.500 292.663h34.283v78.360l61.343-78.360h36.440l-42.417 52.378 44.077 72.135h-39.097l-26.729-45.323-36.772 45.323H293.500Z",A:"M579.954 380.011h-10.522l-39.714-87.348h-45.273l-39.772 87.348h10.522l-16.964 37.258h36.799l10.384-24.007h64.379l10.384 24.007h36.717Z M507.040 318.914l20.269 46.685h-40.456Z",S:"M337.993 542.733c5.533 3.017 12.837 4.524 21.914 4.524 8.522 0 15.177-1.107 19.964-3.321 4.786-2.213 7.180-5.367 7.180-9.463 0-2.212-.609-4.053-1.826-5.519-1.219-1.466-3.279-2.669-6.184-3.612-2.906-.940-6.931-1.659-12.078-2.158l-23.076-2.159c-16.989-1.548-29.399-5.381-37.229-11.496-7.832-6.114-11.746-14.623-11.746-25.526 0-8.466 2.491-15.700 7.471-21.706 4.981-6.003 12.022-10.570 21.126-13.696 9.102-3.125 19.797-4.691 32.083-4.691 11.841 0 22.440 1.716 31.792 5.147 9.352 3.432 16.754 8.247 22.205 14.444 5.451 6.198 8.453 13.364 9.007 21.499h-35.030c-.609-4.483-3.417-8.010-8.425-10.584-5.009-2.573-11.746-3.859-20.212-3.859-7.859 0-14.016 1.051-18.470 3.154-4.455 2.103-6.681 5.091-6.681 8.965 0 3.043 1.382 5.410 4.150 7.097 2.767 1.690 7.608 2.893 14.526 3.612l24.820 2.407c11.787 1.107 21.222 3.017 28.306 5.727 7.083 2.711 12.230 6.420 15.440 11.123 3.209 4.704 4.815 10.653 4.815 17.846 0 8.633-2.602 16.229-7.803 22.786-5.203 6.557-12.535 11.635-21.998 15.232-9.463 3.596-20.392 5.395-32.787 5.395-12.784 0-24.102-1.814-33.951-5.437-9.850-3.624-17.543-8.728-23.076-15.314-5.535-6.585-8.440-14.195-8.716-22.827h35.030c.773 5.258 3.928 9.394 9.463 12.410Z",G:"M561.959 506.625h65.991v67.477h-26.012l.031-19.660c-5.367 6.100-12.106 10.867-20.212 14.304-8.108 3.437-17.502 5.156-28.181 5.156-13.114 0-25.014-2.565-35.693-7.692-10.681-5.127-19.120-12.598-25.318-22.413-6.198-9.813-9.296-21.483-9.296-35.011 0-13.582 3.125-25.267 9.380-35.052 6.253-9.785 14.845-17.242 25.774-22.371 10.929-5.127 23.283-7.692 37.063-7.692 13.337 0 25.055 2.079 35.155 6.238 10.098 4.157 18.206 9.924 24.321 17.297 6.114 7.373 10.086 15.883 11.911 25.530h-34.698c-1.108-4.159-3.334-7.761-6.681-10.812-3.349-3.048-7.583-5.391-12.701-7.026-5.119-1.636-10.862-2.454-17.225-2.454-7.803 0-14.526 1.372-20.171 4.116-5.644 2.744-9.989 6.834-13.031 12.267-3.045 5.434-4.566 12.087-4.566 19.958 0 7.984 1.646 14.748 4.939 20.292 3.292 5.544 7.997 9.729 14.111 12.557 6.114 2.828 13.378 4.241 21.790 4.241 8.522 0 16.007-1.289 22.454-3.867 6.446-2.577 11.413-6.278 14.900-11.102h-34.034Z",M:"M442.659 693.401l.206-61.858-40.923 100.020h-34.780l-40.841-98.368v98.368h-32.787V601.332h53.207l37.935 95.243 37.770-95.243h53.125v92.069Z",U:"M580.311 601.508v70.319c0 8.869-2.435 15.774-7.304 20.715-4.870 4.944-11.926 7.413-21.167 7.413-9.187 0-16.242-2.484-21.166-7.455-4.928-4.970-7.389-11.862-7.389-20.673v-31.662h9.418v-38.657h-34.448v38.657h-9.418v33.357c0 11.466 2.628 21.577 7.886 30.331 5.256 8.754 12.644 15.533 22.164 20.333 9.517 4.799 20.502 7.201 32.953 7.201 12.451 0 23.436-2.402 32.955-7.201 9.517-4.800 16.893-11.578 22.121-20.333 5.230-8.754 7.844-18.865 7.844-30.331v-72.014Z",2:"M689.622 610.128c2.165-2.700 5.062-4.770 8.691-6.211 3.629-1.440 7.708-2.160 12.237-2.160 4.231 0 7.969.655 11.213 1.964 3.243 1.309 5.754 3.134 7.535 5.470 1.779 2.337 2.669 5.016 2.669 8.038 0 2.377-.668 4.594-2.002 6.648-1.335 2.056-3.386 4.025-6.156 5.908-2.768 1.884-6.338 3.762-10.708 5.636l-1.572.665h21.566v12.088h-45.801v-10.638l19.222-10.456c2.867-1.551 5.013-2.801 6.437-3.748 1.424-.946 2.417-1.802 2.981-2.568.563-.766.845-1.622.845-2.569 0-1.470-.604-2.624-1.810-3.460-1.206-.835-2.877-1.254-5.013-1.254-2.789 0-4.900.575-6.333 1.723-1.434 1.148-2.250 2.628-2.447 4.442h-15.188c.257-3.646 1.469-6.819 3.634-9.519Z",0:"M768.528 645.268c-3.926-1.937-6.967-4.667-9.122-8.187-2.156-3.520-3.234-7.594-3.234-12.222 0-4.627 1.078-8.701 3.234-12.221 2.155-3.520 5.195-6.249 9.122-8.188 3.925-1.937 8.448-2.907 13.570-2.907s9.645.970 13.571 2.907c3.925 1.938 6.965 4.668 9.122 8.188 2.155 3.520 3.234 7.594 3.234 12.221 0 4.628-1.079 8.702-3.234 12.222-2.156 3.520-5.196 6.249-9.122 8.187-3.926 1.938-8.449 2.908-13.571 2.908s-9.645-.970-13.570-2.908Z M774.179 632.957c1.878 1.919 4.518 2.877 7.920 2.877s6.042-.958 7.921-2.877c1.878-1.918 2.818-4.617 2.818-8.098 0-3.480-.940-6.179-2.818-8.098-1.879-1.918-4.519-2.877-7.921-2.877s-6.042.959-7.920 2.877c-1.879 1.919-2.818 4.618-2.818 8.098 0 3.481.939 6.180 2.818 8.098Z"};function df({compact:n=!1}){const s=Tt.useId(),d=g=>`${s}-${g}`,r=g=>`#${d(g)}`;return o.jsxs("svg",{viewBox:n?"0 0 1200 250":"0 0 1200 256",role:"img","aria-labelledby":s,xmlns:"http://www.w3.org/2000/svg",children:[o.jsx("title",{id:s,children:"Kusama Game Jam 2027"}),o.jsxs("defs",{children:[o.jsx("path",{id:d("K"),d:sl.K,transform:"translate(-293.5 -292.663)"}),o.jsx("path",{id:d("A-cut"),d:sl.A,transform:"translate(-438.231 -292.663)"}),o.jsx("path",{id:d("A"),fillRule:"evenodd",d:"M56.737 0H102.010L158.663 124.513H121.945L111.561 100.506H47.182L36.799 124.513H0Z M79.331 26.251 99.600 72.936H59.144Z"}),o.jsx("path",{id:d("S"),d:sl.S,transform:"translate(-293.5 -443.784)"}),o.jsx("path",{id:d("G"),d:sl.G,transform:"translate(-483.268 -443.671)"}),o.jsxs("g",{id:d("M"),children:[o.jsx("path",{d:sl.M,transform:"translate(-293.534 -601.332)"}),o.jsx("path",{fill:"currentColor",d:"M156.461 92.069 182.036 130.231H149.331L124.039 92.491 124.214 92.069Z"})]}),o.jsx("path",{id:d("U"),d:sl.U,transform:"translate(-488.837 -601.508)"}),o.jsx("path",{id:d("E"),d:"M0 0H116V28H34V50H106V77H34V102H116V130H0Z"}),o.jsx("path",{id:d("J"),d:"M0 0H124V90L116 112 94 130H32L10 116 0 94V76H34V89L43 102H81L90 89V28H0Z"}),o.jsx("path",{id:d("2"),d:sl[2],transform:"translate(-685.988 -601.757)"}),o.jsx("path",{id:d("0"),d:sl[0],transform:"translate(-756.172 -601.543)"}),o.jsx("path",{id:d("7"),d:"M0 0H46V11L24 46.776H7L29 12H0Z"}),o.jsxs("g",{id:d("kusama"),children:[o.jsx("use",{href:r("K")}),o.jsx("use",{href:r("U"),x:"150"}),o.jsx("use",{href:r("S"),x:"292"}),o.jsx("use",{href:r("A"),x:"436",y:"3"}),o.jsx("use",{href:r("M"),x:"611"}),o.jsx("use",{href:r("A-cut"),x:"809",y:"3"})]}),o.jsxs("g",{id:d("game"),children:[o.jsx("use",{href:r("G")}),o.jsx("use",{href:r("A"),x:"160",y:"3"}),o.jsx("use",{href:r("M"),x:"335",color:"#01ffff"}),o.jsx("use",{href:r("E"),x:"533"})]}),o.jsxs("g",{id:d("jam"),children:[o.jsx("use",{href:r("J")}),o.jsx("use",{href:r("A"),x:"140",y:"3"}),o.jsx("use",{href:r("M"),x:"315",color:"#e6007a"})]}),o.jsxs("g",{id:d("year"),fill:"#e6007a",children:[o.jsx("use",{href:r("2")}),o.jsx("use",{href:r("0"),x:"53"}),o.jsx("use",{href:r("2"),x:"112"}),o.jsx("use",{href:r("7"),x:"166"})]})]}),o.jsxs("g",{fill:"#fff",color:"#fff",children:[o.jsx("g",{"data-logo-row":"kusama",children:o.jsx("use",{href:r("kusama"),transform:"scale(.75)"})}),o.jsx("g",{"data-logo-row":"year",children:o.jsx("use",{href:r("year"),transform:"translate(756 0) scale(2.088106508)"})}),o.jsxs("g",{transform:`translate(0 ${n?120:125}) scale(.99)`,children:[o.jsx("use",{href:r("game")}),o.jsx("use",{href:r("jam"),x:"713"})]})]})]})}function A2({heroDocked:n}){const[s,d]=Tt.useState(!1),r=s||n;return Tt.useEffect(()=>{const g=()=>{const x=document.getElementById("top");d(!!x&&x.getBoundingClientRect().bottom<=0)};return g(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g),()=>{window.removeEventListener("scroll",g),window.removeEventListener("resize",g)}},[]),o.jsxs(o.Fragment,{children:[o.jsx(O2,{}),o.jsx(D2,{href:"#main-content",children:"Skip to content"}),o.jsx(_2,{"data-visible":r,"data-docked":n,"aria-hidden":!r,children:o.jsxs(N2,{children:[o.jsx(M2,{href:"#top","aria-label":"Kusama Game Jam 2027 home",tabIndex:r&&!n?void 0:-1,children:o.jsx(df,{compact:!0})}),o.jsxs(C2,{"aria-label":"Main navigation",children:[o.jsx("a",{href:"#vision",tabIndex:r?void 0:-1,children:"Proposal"}),o.jsx("a",{href:"#rules",tabIndex:r?void 0:-1,children:"Rules"}),o.jsx("a",{href:"#categories",tabIndex:r?void 0:-1,children:"Categories"}),o.jsx("a",{href:"#playground",tabIndex:r?void 0:-1,children:"Playground"})]})]})})]})}const O2=sf`
  .jam-page section[id] { scroll-margin-top: 104px; }
  .jam-page #top { scroll-margin-top: 0; }
`,_2=C.header`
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
`,N2=C(pa)`
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:n})=>n.jam.space[6]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    min-height: 80px;
  }
`,M2=C.a`
  display: inline-flex;
  flex-shrink: 0;
  width: 168px;
  padding-block: 12px;

  svg { display: block; width: 100%; height: auto; }

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    width: 144px;
  }
`,C2=C.nav`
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
`,D2=C.a`
  position: fixed;
  top: ${({theme:n})=>n.jam.space[4]};
  left: ${({theme:n})=>n.jam.layout.gutter};
  z-index: 10;
  padding: ${({theme:n})=>n.jam.space[3]} ${({theme:n})=>n.jam.space[4]};
  background: ${({theme:n})=>n.jam.color.ink};
  transform: translateY(-200%);

  &:focus { transform: none; }
`;function Jg(n){const s=new URL(n);return s.searchParams.set("embedded","1"),s.href}const cg=Jg("https://ksmsociety.io/gamejam/canary/");Jg("https://ksmsociety.io/gamejam/afterimage/");const kg="https://ksmsociety.io/gamejam/afterimage/?hero",mf="https://ksmsociety.io/gamejam/canary/static/canary-rigged.glb",Bc=n=>`/gamejam/static/${n}`,qi=new URL(kg).origin,og=45e3,rg=2,R2="clamp(110px, 20vh, 200px)",Yc=600,Fg="cubic-bezier(.65, 0, .35, 1)",U2=new Set([" ","PageUp","PageDown","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"]),$2=new Set([" ","PageDown","ArrowDown"]);async function H2(n){const s=n.querySelector("svg");if(!s)return null;const d=s.viewBox.baseVal,r=parseFloat(getComputedStyle(n).width),g=r/d.width;let x=1/0,O=-1/0;for(const it of s.querySelectorAll("[data-logo-row]")){const ut=it.getBBox();x=Math.min(x,ut.y),O=Math.max(O,ut.y+ut.height)}if(!(O>x)||!(r>0))return null;const N=s.cloneNode(!0);N.setAttribute("width",String(d.width)),N.setAttribute("height",String(d.height));const z=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(N)],{type:"image/svg+xml"})),$=new Image;$.src=z;try{await $.decode()}finally{URL.revokeObjectURL(z)}const M=g*rg,j=document.createElement("canvas");j.width=Math.ceil(d.width*M),j.height=Math.ceil(O*M);const D=j.getContext("2d",{willReadFrequently:!0});if(!D)return null;D.drawImage($,0,0,d.width*M,d.height*M);const{data:P,width:k,height:at}=D.getImageData(0,0,j.width,j.height),F=1/(r*rg),st=[];let q=null;for(let it=0;it<k;it+=1){let ut=Math.floor(x*M);for(;ut<at&&P[(ut*k+it)*4+3]<128;)ut+=1;if(ut===at){q=null;continue}q||(q={left:it*F,step:F,top:[]},st.push(q)),q.top.push(ut*F)}return{letters:st.filter(({top:it})=>it.length>1),height:(O-x)/d.width}}function B2(n,s,d){const r=s.getBoundingClientRect(),g=d.getBoundingClientRect(),x=r.left-g.left,O=r.top-g.top;return{letters:n.letters.map(N=>({left:x+N.left*r.width,step:N.step*r.width,top:N.top.map(z=>O+z*r.width)})),height:n.height*r.width}}function Y2({onDockChange:n}){const s=Tt.useRef(null),d=Tt.useRef(null),r=Tt.useRef(null),g=Tt.useRef(null),x=Tt.useRef(null),[O,N]=Tt.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[z,$]=Tt.useState(!1),[M,j]=Tt.useState(!1),[D,P]=Tt.useState(!1),[k,at]=Tt.useState(0),[F,st]=Tt.useState(!1),[q,it]=Tt.useState(()=>window.scrollY>2||!!(window.location.hash&&window.location.hash!=="#top")),[ut,gt]=Tt.useState(!1),ct=q&&!O,R=Tt.useRef(ct);R.current=ct,Tt.useEffect(()=>{const W=window.matchMedia("(prefers-reduced-motion: reduce)"),vt=()=>N(W.matches);return W.addEventListener("change",vt),()=>W.removeEventListener("change",vt)},[]),Tt.useEffect(()=>{var Et;if($(!1),P(!1),gt(!1),O)return;const W=window.location.hash;!!(W&&W!=="#top")?(it(!0),requestAnimationFrame(()=>{const m=document.getElementById(W.slice(1));m&&m.scrollIntoView({behavior:"instant",block:"start"})})):window.scrollY>2&&it(!0);let At=0,pt=null,Bt=0;const Nt=()=>{var _;if(!pt||!r.current||!s.current)return;const m=B2(pt,r.current,s.current);(_=s.current.contentWindow)==null||_.postMessage({source:"kusama-hero",command:"logo",logo:m},qi)},U=()=>{const m=++At;r.current&&H2(r.current).then(_=>{m===At&&(pt=_,Nt())})},Y=()=>{cancelAnimationFrame(Bt);const m=performance.now()+Yc,_=()=>{Nt(),performance.now()<m&&(Bt=requestAnimationFrame(_))};Bt=requestAnimationFrame(_)};x.current=Y;const V=m=>{m.target===r.current&&m.propertyName==="transform"&&Nt()};(Et=r.current)==null||Et.addEventListener("transitionend",V);const yt=()=>{const m=r.current,_=g.current;!m||!_||(m.style.setProperty("--dock-x",`${_.offsetLeft-m.offsetLeft}px`),m.style.setProperty("--dock-y",`${_.offsetTop-m.offsetTop}px`),m.style.setProperty("--dock-scale",String(_.getBoundingClientRect().width/parseFloat(getComputedStyle(m).width))),Y())};yt();const ft=new ResizeObserver(()=>{yt(),U()});d.current&&ft.observe(d.current);const Ct=window.setTimeout(()=>{$(!0),st(!0),gt(!1)},og),lt=m=>{var _,Q,G;if(!(m.source!==((_=s.current)==null?void 0:_.contentWindow)||m.origin!==qi)&&!(!m.data||m.data.source!=="kusama-cinematic"))if(m.data.cue==="progress"){const J=m.data.progress;typeof J=="number"&&Number.isFinite(J)&&J>=0&&J<=1&&at(dt=>Math.max(dt,J))}else m.data.cue==="start"?(window.clearTimeout(Ct),at(1),st(!0),P(!0),$(!1),j(!1),window.scrollY<=2&&!R.current?(window.scrollTo({top:0,behavior:"instant"}),it(!1),gt(!0),U()):(it(!0),gt(!1),yt(),U(),(G=(Q=s.current)==null?void 0:Q.contentWindow)==null||G.postMessage({source:"kusama-hero",command:"skip"},qi))):m.data.cue==="title"?$(!0):m.data.cue==="flat"?j(!0):m.data.cue==="perched"&&gt(!1)};return window.addEventListener("message",lt),()=>{var m;At+=1,cancelAnimationFrame(Bt),x.current=null,ft.disconnect(),(m=r.current)==null||m.removeEventListener("transitionend",V),window.clearTimeout(Ct),window.removeEventListener("message",lt)}},[O]),Tt.useEffect(()=>{if(!ut)return;const W=document.documentElement,{overflow:vt,scrollbarGutter:At}=W.style;W.style.overflow="hidden",W.style.scrollbarGutter="stable";const pt=Y=>Y.preventDefault(),Bt=Y=>{if(!U2.has(Y.key))return;const V=Y.target instanceof Element?Y.target:null;V!=null&&V.closest("input, textarea, select, [contenteditable]")||Y.key===" "&&(V!=null&&V.closest("button"))||Y.preventDefault()},Nt=()=>window.scrollTo({top:0,behavior:"instant"}),U=window.setTimeout(()=>gt(!1),og);return window.addEventListener("wheel",pt,{passive:!1}),window.addEventListener("touchmove",pt,{passive:!1}),window.addEventListener("keydown",Bt),window.addEventListener("scroll",Nt),()=>{W.style.overflow=vt,W.style.scrollbarGutter=At,window.clearTimeout(U),window.removeEventListener("wheel",pt),window.removeEventListener("touchmove",pt),window.removeEventListener("keydown",Bt),window.removeEventListener("scroll",Nt)}},[ut]),Tt.useEffect(()=>{if(O||ut)return;let W=!1,vt=0,At=0,pt=window.scrollY<=0?performance.now():0,Bt=0,Nt=!1;const U=lt=>{W=!0,vt=lt,At=lt,pt=lt,R.current=!0,it(!0),window.scrollTo({top:0,behavior:"instant"})},Y=lt=>{const Et=performance.now(),m=Et-At;if(W){if(m<160&&Et-vt<1200){At=Et,lt.preventDefault();return}W=!1}if(!R.current){lt.deltaY>0&&(lt.preventDefault(),U(Et)),At=Et;return}window.scrollY<=0&&lt.deltaY<-6&&m>180&&Et-pt>180&&(lt.preventDefault(),R.current=!1,it(!1)),At=Et},V=lt=>{var Et;Bt=((Et=lt.touches[0])==null?void 0:Et.clientY)??0,Nt=window.scrollY<=0},yt=lt=>{var _;const Et=performance.now();if(W){if(Et-vt<600){lt.preventDefault();return}W=!1}const m=((_=lt.touches[0])==null?void 0:_.clientY)??Bt;!R.current&&Bt-m>10?(lt.preventDefault(),U(Et)):R.current&&Nt&&window.scrollY<=0&&m-Bt>40&&(lt.preventDefault(),R.current=!1,it(!1))},ft=lt=>{if(R.current||!$2.has(lt.key))return;const Et=lt.target instanceof Element?lt.target:null;Et!=null&&Et.closest("input, textarea, select, [contenteditable]")||lt.key===" "&&(Et!=null&&Et.closest("button, a"))||(lt.preventDefault(),U(performance.now()))},Ct=()=>{window.scrollY>2?(pt=0,R.current||(R.current=!0,it(!0))):pt===0&&(pt=performance.now())};return Ct(),window.addEventListener("wheel",Y,{passive:!1}),window.addEventListener("touchstart",V,{passive:!0}),window.addEventListener("touchmove",yt,{passive:!1}),window.addEventListener("keydown",ft),window.addEventListener("scroll",Ct,{passive:!0}),()=>{window.removeEventListener("wheel",Y),window.removeEventListener("touchstart",V),window.removeEventListener("touchmove",yt),window.removeEventListener("keydown",ft),window.removeEventListener("scroll",Ct)}},[O,ut]),Tt.useEffect(()=>{var W;n(ct),(W=x.current)==null||W.call(x)},[ct,n]);const L=()=>{var W,vt;$(!1),gt(!1),window.scrollTo({top:0,behavior:"instant"}),it(!1),(vt=(W=s.current)==null?void 0:W.contentWindow)==null||vt.postMessage({source:"kusama-hero",command:"restart"},qi)},kt=()=>{var W,vt;gt(!1),(vt=(W=s.current)==null?void 0:W.contentWindow)==null||vt.postMessage({source:"kusama-hero",command:"skip"},qi)};return o.jsxs(L2,{id:"top","aria-labelledby":"jam-title","data-motion":!O,children:[!O&&o.jsx(q2,{}),o.jsx(X2,{"data-motion":!O,"data-docked":ct,children:o.jsxs(V2,{"data-title":(z&&!M||O)&&!ct,children:[o.jsx(Q2,{"aria-hidden":"true","data-ready":D&&!O,children:!O&&o.jsx("iframe",{ref:s,src:kg,title:"Kusama canary cinematic",tabIndex:-1,allow:"autoplay"})}),!O&&o.jsxs(K2,{role:"progressbar","aria-label":"Loading cinematic","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(k*100),"aria-hidden":F,"data-complete":F,"data-pending":k===0&&!F,children:[o.jsxs("div",{className:"loading-label","aria-hidden":"true",children:[o.jsx("span",{children:"Loading"}),o.jsxs("span",{className:"loading-percentage",children:[Math.round(k*100),"%"]})]}),o.jsx("div",{className:"loading-track",children:o.jsx("div",{className:"loading-fill",style:{transform:`scaleX(${k})`}})})]}),O&&o.jsx(J2,{viewBox:"617 18 88 54","aria-hidden":"true",children:o.jsx("path",{d:"M623.6,67.12V68S655.75,55.3,662,58.58l-3.77,1.11c.33,0,6.44.4,6.44.4a8.58,8.58,0,0,0,3.87,6.24c3.68,2.43,3.75,3.75,3.75,3.75s-1.91.78-1.91,1.77a20.48,20.48,0,0,1,5.46-.79,20.22,20.22,0,0,1,4.92.79s-.19-1-2.76-1.77-5.05-3.49-6.3-5a7.06,7.06,0,0,1-1-6.9c.89-2.28,4-3.55,10.31-6.83,7.49-3.87,9.2-6.77,10.25-9s2.63-6.7,3.5-8.8a11.51,11.51,0,0,1,3.6-5c1.11-.85,6.17-2.76,6.17-2.76s-3.86-3.29-5.12-4.28a10.68,10.68,0,0,0-5.71-2.8c-2.68-.35-5.4,1.43-7.24,2.62S681.06,26,679.62,27s-5.13,2-11,5.59-29.17,18.46-29.17,18.46l6,.06L618.52,65.08h2.69l-3.88,3A8.69,8.69,0,0,0,623.64,67.12Z"})}),o.jsxs(k2,{ref:d,"data-visible":z||O||ct,"data-static":O,"data-docked":ct,children:[o.jsx("h1",{id:"jam-title",children:"Kusama Game Jam 2027"}),o.jsxs("div",{className:"title-lockup",ref:r,children:[o.jsx(df,{}),o.jsx("p",{className:"subtitle",children:"LEARN TO FLY"})]}),o.jsxs("div",{className:"title-details",children:[o.jsx("p",{className:"dates",children:"March 2027"}),o.jsx("p",{className:"stay-tuned",children:"stay tuned"})]}),!O&&o.jsx("div",{className:"dock-slot",ref:g})]}),o.jsxs(F2,{"data-ready":D||z||O,"data-docked":ct,children:[o.jsxs(I2,{href:"#overview","data-locked":ut,"aria-hidden":ut,tabIndex:ut?-1:void 0,onClick:W=>{O||ut||(W.preventDefault(),R.current=!0,it(!0),window.scrollTo({top:0,behavior:"instant"}))},children:[o.jsx("span",{children:"Explore the jam"}),o.jsx("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:o.jsx("path",{d:"M12 3v17m-7-7 7 7 7-7",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})})]}),!O&&o.jsxs(W2,{children:[ut&&o.jsxs(sg,{type:"button",onClick:kt,children:[o.jsx("span",{"aria-hidden":"true",children:"»"}),"Skip"]}),o.jsxs(sg,{type:"button",onClick:L,children:[o.jsx("span",{"aria-hidden":"true",children:"↻"}),"Restart animation"]})]})]})]})})]})}const G2=Wi`
  from { opacity: 0; transform: translateY(10px) scale(.97); }
  to { opacity: 1; transform: none; }
`,Ys=Wi`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`,q2=sf`
  :root {
    --jam-dock-height: ${R2};
    --jam-dock-logo-bottom: calc(var(--jam-dock-height) * .86);
    --jam-dock-logo-height: calc(var(--jam-dock-height) * .5);
    --jam-dock-logo-center: calc(var(--jam-dock-logo-bottom) - var(--jam-dock-logo-height) / 2);
    scroll-padding-top: var(--jam-dock-height);
  }
  html .jam-page section[id] { scroll-margin-top: 16px; }
  html .jam-page #overview { scroll-margin-top: 0; }
`,L2=C.section`
  &[data-motion='true'] { height: var(--jam-dock-height); }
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
    transition: height ${Yc}ms ${Fg}, box-shadow ${Yc}ms ease;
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
`,Z2=Wi`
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
    .subtitle { animation: ${Ys} .55s 1s both; }
    .dates { animation: ${Ys} .55s 2s both; }
    .stay-tuned { animation: ${Ys} .55s 3s both; }
  }
  &[data-static='true'] { transition: none; }
  &[data-static='false'] .title-lockup { transition: transform ${Yc}ms ${Fg}; }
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
`,sg=C.button`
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
`,eb=["Build with AI","3D & 2D canary","Three.js","Playable social experiments","Kusama Vision","March 2027"];function ab(){return o.jsxs(o.Fragment,{children:[o.jsxs(lb,{id:"overview","aria-labelledby":"overview-title",children:[o.jsx(z2,{}),o.jsx(pa,{children:o.jsxs(Vt,{children:[o.jsxs(ub,{children:[o.jsxs(ob,{"aria-hidden":"true",children:[o.jsx(Hc,{tone:"magenta"}),o.jsx(Hc,{tone:"cyan"})]}),o.jsx(rb,{children:"Kusama Vision proposal"}),o.jsxs("span",{children:["Draft by Lauro Gripa (",o.jsx(cb,{href:"https://x.com/laurogripa",target:"_blank",rel:"noreferrer",children:"@laurogripa"}),")"]})]}),o.jsxs("h2",{id:"overview-title",children:["Build with AI.",o.jsx("br",{}),o.jsx(nb,{children:"Make Kusama playable."})]}),o.jsx(ib,{children:"A Three.js browser-game jam built around the Kusama canary. Turning AI-assisted game makers into Kusama builders."}),o.jsxs(sb,{"aria-label":"Explore the jam",children:[o.jsx(Yn,{href:"#playground",children:"Open the playground"}),o.jsx(Yn,{href:"#vision",$variant:"secondary",children:"Read the strategy ↓"})]}),o.jsx(P2,{})]})})]}),o.jsx(x2,{items:eb})]})}const lb=C(Ln)`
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
`,ib=C(hl)`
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
`;function fb(){return o.jsx(ff,{id:"vision","aria-labelledby":"vision-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"01 / The strategy"}),o.jsxs(db,{children:[o.jsxs("h2",{id:"vision-title",children:["Fund playable art.",o.jsx("br",{}),"Bring builders on-chain."]}),o.jsx(hl,{children:"Games are the easiest front door into a protocol. Give builders the assets, cut the friction with AI, and reward real depth."})]})]}),o.jsxs(mb,{role:"list",children:[o.jsx(Vt,{delay:60,children:o.jsxs(Gs,{$accent:"cyan",children:[o.jsx(qs,{children:"01 / The bait"}),o.jsx("h3",{children:"AI + Three.js"}),o.jsx("p",{children:"Meet AI-assisted browser-game makers with a low-friction entry: open the browser, animate the canary, ship a playable game."})]})}),o.jsx(Vt,{delay:140,children:o.jsxs(Gs,{$accent:"magenta",children:[o.jsx(qs,{children:"02 / The hook"}),o.jsx("h3",{children:"On-chain depth"}),o.jsx("p",{children:"Craft and Kusama ethos can win entry tracks. The biggest prizes go to games powered by Asset Hub, PolkaVM, PAPI and XCM."})]})}),o.jsx(Vt,{delay:220,children:o.jsxs(Gs,{$accent:"cyan",children:[o.jsx(qs,{children:"03 / The outcome"}),o.jsx("h3",{children:"Playable social experiments"}),o.jsxs("p",{children:["Turn trust, identity, shared ownership and collective rules into living worlds for"," ",o.jsx("a",{href:"https://kusama.network/vision",rel:"noreferrer",children:"Kusama Vision's Art & Social Experiments"}),"."]})]})})]})]})})}const db=C.div`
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
`,Gs=C.li`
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
`,qs=C.span`
  display: inline-block;
  margin-bottom: ${({theme:n})=>n.jam.space[4]};
  color: ${({theme:n})=>n.jam.color.cyan};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;function hb(){return o.jsx(Ln,{id:"why-now","aria-labelledby":"why-now-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"02 / Why now"}),o.jsxs(gb,{children:[o.jsx("h2",{id:"why-now-title",children:"The audience is already shipping."}),o.jsx(hl,{children:"Browser 3D games and agentic coding are colliding right now. Kusama only needs to invite this wave in."})]})]}),o.jsxs(pb,{children:[o.jsx(Vt,{delay:60,children:o.jsxs(Ls,{children:[o.jsx(Xs,{$tone:"cyan",children:"945"}),o.jsx("h3",{children:"Vibe Jam 2026 entries"}),o.jsx("p",{children:"Free browser games built in days, with Three.js as the recommended engine."}),o.jsxs(Vs,{children:[o.jsx(ga,{href:"https://colyseus.io/blog/vibe-jam-2026/",rel:"noreferrer",children:"Colyseus report"})," · ",o.jsx(ga,{href:"https://vibejam.com/2026",rel:"noreferrer",children:"Vibe Jam rules"})]})]})}),o.jsx(Vt,{delay:140,children:o.jsxs(Ls,{children:[o.jsx(Xs,{$tone:"magenta",children:"51%"}),o.jsx("h3",{children:"Daily AI coding adoption"}),o.jsx("p",{children:"Over half of professional developers use AI tools daily, and 84% use or plan to."}),o.jsx(Vs,{children:o.jsx(ga,{href:"https://survey.stackoverflow.co/2025/ai",rel:"noreferrer",children:"Stack Overflow 2025"})})]})}),o.jsx(Vt,{delay:220,children:o.jsxs(Ls,{children:[o.jsx(Xs,{$tone:"cyan",children:"0"}),o.jsx("h3",{children:"Installs to play"}),o.jsx("p",{children:"Three.js runs natively in the browser. One click from a feed straight into play."}),o.jsx(Vs,{children:o.jsx(yb,{children:"Instant browser reach"})})]})})]})]})})}const gb=C.div`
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
`,Ls=C.div`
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
`,Xs=C.strong`
  display: block;
  color: ${({theme:n,$tone:s})=>n.jam.color[s]};
  font-family: ${({theme:n})=>n.jam.font.display};
  font-size: clamp(3rem, 5.8vw, 5.25rem);
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  line-height: 0.96;
  letter-spacing: -0.04em;
  margin-bottom: ${({theme:n})=>n.jam.space[6]};
`,Vs=C.div`
  margin-top: auto;
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
`,yb=C.span`
  color: ${({theme:n})=>n.jam.color.muted};
  font-size: ${({theme:n})=>n.jam.type.small};
`;function vb(){return o.jsx(ff,{id:"society","aria-labelledby":"society-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"03 / Precedent"}),o.jsxs(bb,{children:[o.jsx("h2",{id:"society-title",children:"Three.js in Kusama since 2021."}),o.jsx(hl,{children:"Kappa Sigma Mu has been experimenting with Three.js since 2021. With agentic coding putting Three.js in the spotlight, we can turn years of groundwork into open tools that let builders make games with far less friction."})]})]}),o.jsx(Vt,{delay:80,children:o.jsxs(jb,{children:[o.jsxs("figure",{children:[o.jsxs(fg,{as:"a",href:"https://ksmsociety.io/",rel:"noreferrer",children:[o.jsx(dg,{children:"2021 · 3D Canary"}),o.jsx("img",{src:Bc("society-canary.png"),alt:"The Society website’s wireframe 3D canary over a perspective grid, with cyan nodes and magenta fragments.",width:"800",height:"437",decoding:"async"})]}),o.jsxs("figcaption",{children:["Interactive 3D canary on"," ",o.jsx(ga,{href:"https://ksmsociety.io/",rel:"noreferrer",children:"ksmsociety.io"}),"."]})]}),o.jsxs("figure",{children:[o.jsxs(fg,{as:"a",href:"https://ksmsociety.io/gilbertogil",rel:"noreferrer",children:[o.jsx(dg,{children:"2022 · Gilberto Gil 3D"}),o.jsx("img",{src:Bc("society-gil.png"),alt:"Gilberto Gil’s 3D portrait on the Society website, rendered with a wireframe surface and cyan nodes.",width:"800",height:"437",decoding:"async"})]}),o.jsxs("figcaption",{children:["3D wireframe portrait on the"," ",o.jsx(ga,{href:"https://ksmsociety.io/gilbertogil",rel:"noreferrer",children:"Gilberto Gil page"}),"."]})]})]})}),o.jsx(Vt,{delay:140,children:o.jsxs(xb,{"aria-label":"Three.js milestone history",children:[o.jsxs("li",{children:[o.jsx("time",{dateTime:"2021-10-04",children:"2021"}),o.jsxs("div",{children:[o.jsx("strong",{children:"3D canary launches"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/43",rel:"noreferrer",children:"PR #43 ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2022-07-11",children:"2022"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Gilberto Gil 3D portrait"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/113",rel:"noreferrer",children:"PR #113 ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2024-01-07",children:"2024"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Animated 3D canary experiments"}),o.jsx(ga,{href:"https://x.com/laurogripa/status/1744060756071506394",target:"_blank",rel:"noreferrer",children:"Browser demo ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2025-02",children:"2025"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Kappa Sigma Mu V2.0 redesign"}),o.jsx(ga,{href:"https://ksmsociety.io/",rel:"noreferrer",children:"Live site ↗"})]})]}),o.jsxs("li",{children:[o.jsx("time",{dateTime:"2026-06-30",children:"2026"}),o.jsxs("div",{children:[o.jsx("strong",{children:"ThreeCanary rewritten"}),o.jsx(ga,{href:"https://github.com/KappaSigmaMu/kappasigmamu.github.io/pull/249",rel:"noreferrer",children:"PR #249 ↗"})]})]})]})})]})})}const bb=C.div`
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
`,fg=C(w2)`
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
`,dg=C.span`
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
`,Sb=[{name:"Asset Hub",role:"Assets & NFTs",href:"https://developers.polkadot.com/wiki/learn/how-to/what-is-asset-hub/"},{name:"PolkaVM / Revive",role:"Smart contracts",href:"https://forum.polkadot.network/t/revive-smart-contracts-status-update/16366"},{name:"polkadot-api (PAPI)",role:"Chain interactions",href:"https://developers.polkadot.com/chain-interactions/send-transactions/with-sdks/"},{name:"XCM",role:"Cross-chain play",href:"https://developers.polkadot.com/parachains/interoperability/get-started/"},{name:"People chain",role:"On-chain identity",href:"https://developers.polkadot.com/reference/polkadot-hub/people-and-identity/"},{name:"Society pallet",role:"Membership & rules",href:"https://github.com/polkadot-fellows/runtimes/pull/1356"}];function Tb(){return o.jsx(Ln,{id:"rules","aria-labelledby":"rules-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"04 / Rules & freedom"}),o.jsxs(Eb,{children:[o.jsxs("h2",{id:"rules-title",children:["Two rules.",o.jsx("br",{}),"Full creative freedom."]}),o.jsx(hl,{children:"We supply the tools, you choose the style. Use the canary in 3D or 2D, and no wallet is required just to enter."})]})]}),o.jsxs(zb,{role:"list",children:[o.jsx(Vt,{delay:60,children:o.jsxs(mg,{children:[o.jsxs(hg,{children:[o.jsx("span",{"aria-hidden":"true",children:"01"}),o.jsx("img",{src:Bc("gamejam-canary.png"),alt:"",width:"52",height:"52",loading:"lazy"})]}),o.jsx("h3",{children:"Animate the canary (3D or 2D)."}),o.jsx("p",{children:"Use the supplied 3D rig or a 2D animated version as a living part of the game, not a static sticker."})]})}),o.jsx(Vt,{delay:140,children:o.jsxs(mg,{children:[o.jsxs(hg,{children:[o.jsx("span",{"aria-hidden":"true",children:"02"}),o.jsxs("svg",{viewBox:"0 0 64 64",width:"52",height:"52",fill:"none","aria-hidden":"true",children:[o.jsx("path",{d:"M15 43 32 15 49 43H15Z",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("circle",{cx:"32",cy:"15",r:"4",fill:"currentColor"}),o.jsx("circle",{cx:"15",cy:"43",r:"4",fill:"currentColor"}),o.jsx("circle",{cx:"49",cy:"43",r:"4",fill:"currentColor"})]})]}),o.jsx("h3",{children:"Reference Kusama."}),o.jsx("p",{children:"Tie your game to Kusama through its story, mechanics, philosophy or live on-chain integration."})]})})]}),o.jsxs(Vt,{delay:180,children:[o.jsxs(wb,{children:[o.jsxs(Ab,{children:[o.jsx(Ob,{children:"Going for the bigger prizes?"}),o.jsx("p",{children:"Connect your gameplay to the Kusama / Polkadot stack. Name your network (mainnet, testnet or local) and show what runs on-chain."})]}),o.jsx(_b,{role:"list",children:Sb.map(n=>o.jsx("li",{children:o.jsxs(Nb,{href:n.href,target:"_blank",rel:"noreferrer",children:[o.jsxs("strong",{children:[n.name," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("span",{children:n.role})]})},n.name))})]}),o.jsxs(Mb,{children:[o.jsx(Yn,{href:mf,download:!0,children:"Download 3D canary (.glb)"}),o.jsx(Yn,{href:"#playground",$variant:"secondary",children:"Preview in playground ↓"})]})]})]})})}const Eb=C.div`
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
`,mg=C.li`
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
`,hg=C.div`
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
`;function Cb(n){const s=new URL(n);return s.searchParams.delete("embedded"),s.href}function Db({experience:n,children:s}){const[d,r]=Tt.useState(!1),g=Tt.useRef(null),x=Tt.useRef(!1),O=`${n.id}-stage`,N=n.controlsHint?`${n.id}-controls`:void 0;return Tt.useEffect(()=>{var z;!d&&x.current&&((z=g.current)==null||z.focus())},[d]),o.jsx(Ub,{id:O,role:"region","aria-label":n.title,children:d?o.jsx(Rb,{experience:n,onClose:()=>r(!1)}):o.jsxs($b,{children:[s,o.jsxs(Hb,{children:[o.jsx("h3",{children:n.title}),o.jsx("p",{children:n.tagline}),n.controlsHint&&o.jsx(Bb,{id:N,children:n.controlsHint}),o.jsxs(hf,{children:[o.jsxs(Dc,{ref:g,type:"button","aria-controls":O,"aria-describedby":N,onClick:()=>{x.current=!0,r(!0)},children:[n.action," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("a",{href:n.href,target:"_blank",rel:"noreferrer",children:"Open in new tab"})]})]})]})})}function Rb({experience:n,onClose:s}){const[d,r]=Tt.useState(!1),[g,x]=Tt.useState(""),O=Tt.useRef(null);async function N(){if(O.current)try{await O.current.requestFullscreen(),x("")}catch{x("Fullscreen is unavailable. Open in a new tab instead.")}}return o.jsxs(o.Fragment,{children:[o.jsxs(Yb,{children:[o.jsxs("div",{children:[o.jsx("strong",{children:n.title}),n.controlsHint&&o.jsx("span",{children:n.controlsHint})]}),o.jsxs(hf,{children:[o.jsxs(Dc,{as:"a",href:n.href,target:"_blank",rel:"noreferrer",children:["Open in new tab ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),document.fullscreenEnabled&&o.jsx(Dc,{type:"button",onClick:N,disabled:!d,children:"Fullscreen"}),o.jsx(Dc,{type:"button",onClick:s,autoFocus:!0,children:n.closeLabel})]})]}),g&&o.jsx(Gb,{role:"status",children:g}),o.jsxs(qb,{"aria-busy":!d,children:[!d&&o.jsxs(Lb,{role:"status",children:[o.jsxs("strong",{children:["Loading ",n.title,"…"]}),o.jsx("span",{children:"If it does not appear, use “Open in new tab”."})]}),o.jsx("iframe",{ref:O,src:n.src,title:`${n.title} interactive player`,allow:"fullscreen; gamepad",allowFullScreen:!0,onLoad:()=>r(!0),tabIndex:d?0:-1,style:{opacity:d?1:0}})]})]})}const Ub=C.div`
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
`,hf=C.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({theme:n})=>n.jam.space[3]};
  > a { display: inline-flex; align-items: center; min-height: 44px; }
`,Dc=C.button`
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
    ${hf} { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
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
`,Xb={id:"canary-playground",title:"Asset playground",tagline:"Preview every animation clip, adjust playback speed and orbit the supplied 3D canary rig.",src:cg,href:Cb(cg),action:"Launch playground",closeLabel:"Close playground"},Vb=[{name:"Three.js manual",description:"Set up a browser scene.",href:"https://threejs.org/manual/#en/creating-a-scene"},{name:"Asset Hub docs",description:"Assets, NFTs and network capabilities.",href:"https://developers.polkadot.com/wiki/learn/how-to/what-is-asset-hub/"},{name:"Society pallet",description:"Membership, voting and incentives.",href:"https://paritytech.github.io/polkadot-sdk/master/pallet_society/index.html"},{name:"OpenGov",description:"Public governance and collective rules.",href:"https://developers.polkadot.com/reference/governance/"}];function Qb(){return o.jsx(Zb,{id:"playground","aria-labelledby":"playground-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"06 / Playground"}),o.jsxs(Kb,{children:[o.jsx("h2",{id:"playground-title",children:"Inspect the canary."}),o.jsx(hl,{children:"Test the rigged 3D model and its animations right in the browser, then drop the .glb into your scene. An optimized 2D canary kit is coming to the playground too."})]})]}),o.jsx(Vt,{delay:80,children:o.jsx(Jb,{children:o.jsx(Db,{experience:Xb,children:o.jsxs(kb,{"aria-hidden":"true",children:[o.jsx("span",{children:"Canary / Animation study"}),o.jsx("img",{src:Bc("gamejam-canary.png"),alt:"",width:"880",height:"880",loading:"lazy"}),o.jsxs("div",{children:[o.jsx("span",{children:"Model"}),o.jsx("span",{children:"Motion"}),o.jsx("span",{children:"Camera"})]})]})})})}),o.jsx(Vt,{delay:140,children:o.jsxs(Fb,{"aria-label":"Builder downloads and documentation",children:[o.jsxs(Pb,{children:[o.jsxs(Wb,{children:[o.jsx("h3",{children:"Start with the rig"}),o.jsx(Ib,{children:"2D kit coming soon"})]}),o.jsx("p",{children:"The supplied 3D canary model and full animation set in one .glb package."}),o.jsx(Yn,{href:mf,download:!0,children:"Download 3D canary (.glb)"})]}),o.jsx(t3,{role:"list",children:Vb.map(n=>o.jsx("li",{children:o.jsxs("a",{href:n.href,target:"_blank",rel:"noreferrer",children:[o.jsxs("strong",{children:[n.name," ",o.jsx("span",{"aria-hidden":"true",children:"↗"})]}),o.jsx("span",{children:n.description})]})},n.name))})]})})]})})}const Zb=C(Ln)`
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
    ${Yn} { width: 100%; text-align: center; }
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
`;function e3(){return o.jsx(ff,{id:"categories","aria-labelledby":"categories-title",children:o.jsxs(pa,{children:[o.jsxs(Vt,{children:[o.jsx(ql,{children:"05 / Awards"}),o.jsxs(n3,{children:[o.jsx("h2",{id:"categories-title",children:"Four ways to win."}),o.jsx(hl,{children:"Clever games built around the canary and Kusama's philosophy can win open tracks without touching a wallet. The bigger prizes go to games where the stack drives play."})]})]}),o.jsx(Vt,{delay:60,children:o.jsxs(gg,{children:[o.jsxs(pg,{$tone:"cyan",children:[o.jsx(Hc,{tone:"cyan"}),o.jsx("span",{children:"Open entry · Canary + Kusama ethos"})]}),o.jsx(yg,{children:a3.map(n=>o.jsxs(vg,{$tone:"cyan",children:[o.jsxs(bg,{children:[o.jsx("span",{className:"num",children:n.number}),o.jsx("span",{className:"tag",children:n.tag})]}),o.jsx("h3",{children:n.name}),o.jsx("p",{className:"focus",children:n.focus}),o.jsx("p",{children:n.description})]},n.name))})]})}),o.jsx(Vt,{delay:140,children:o.jsxs(gg,{children:[o.jsxs(pg,{$tone:"magenta",children:[o.jsx(Hc,{tone:"magenta"}),o.jsx("span",{children:"Bigger prizes · Kusama / Polkadot stack"})]}),o.jsx(yg,{children:l3.map(n=>o.jsxs(vg,{$tone:"magenta",$featured:n.featured,children:[o.jsxs(bg,{children:[o.jsx("span",{className:"num",children:n.number}),o.jsx("span",{className:"tag",children:n.tag})]}),o.jsx("h3",{children:n.name}),o.jsx("p",{className:"focus",children:n.focus}),o.jsx("p",{children:n.description})]},n.name))})]})}),o.jsx(Vt,{delay:200,children:o.jsxs(i3,{"aria-label":"Example playable experiments",children:[o.jsxs(u3,{children:[o.jsx("h3",{children:"What could players build?"}),o.jsx("p",{children:"Use Three.js and any coding agents. We judge the game, not the prompt count."})]}),o.jsxs(c3,{role:"list",children:[o.jsx("li",{children:"A world whose rules change by vote."}),o.jsx("li",{children:"A level co-authored by many hands."}),o.jsx("li",{children:"A shared mission shaped by Society membership."})]})]})})]})})}const a3=[{number:"01",tag:"Open entry",name:"Creativity",focus:"Make something unexpected.",description:"Original art direction, inventive use of the 3D or 2D canary, or a sharp playable take on Kusama’s culture and philosophy."},{number:"02",tag:"Open entry",name:"Gameplay",focus:"Make it impossible to put down.",description:"Tight mechanics, strong game feel and genuine replayability, whether pure browser craft or chain-driven play."}],l3=[{number:"03",tag:"Bigger prize",name:"Technical expertise",focus:"Make the stack essential.",description:"Working integrations with PolkaVM / pallet-revive contracts, Asset Hub assets, PAPI, XCM or verifiable on-chain state.",featured:!1},{number:"04",tag:"Grand prize",name:"Overall / General",focus:"Creativity × on-chain depth.",description:"The top award: uniting standout gameplay, creative vision and deep Kusama/Polkadot integration. A wallet button alone is not enough.",featured:!0}],n3=C.div`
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
`,gg=C.div`
  margin-bottom: ${({theme:n})=>n.jam.space[12]};
`,pg=C.div`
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
`,yg=C.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({theme:n})=>n.jam.space[6]};

  @media (max-width: ${({theme:n})=>n.jam.breakpoint.small}) {
    grid-template-columns: 1fr;
    gap: ${({theme:n})=>n.jam.space[4]};
  }
`,vg=C.article`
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
`,bg=C.div`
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
`;function o3(){return o.jsx(Ln,{id:"faq","aria-labelledby":"faq-title",children:o.jsx(pa,{children:o.jsxs(Vt,{children:[o.jsx(ql,{children:"07 / FAQ"}),o.jsxs(v2,{children:[o.jsxs(r3,{children:[o.jsx("h2",{id:"faq-title",children:"Quick answers."}),o.jsx(hl,{children:"Key details about this Kusama Vision proposal, creative freedom and the stack."})]}),o.jsx(s3,{children:f3.map(n=>o.jsxs("details",{children:[o.jsx("summary",{children:n.title}),o.jsx("p",{children:n.answer})]},n.title))})]})]})})})}const r3=C.div`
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
`,f3=[{title:"Can I enter now?",answer:"Not yet. This is a draft proposal for Kusama Vision targeting March 2027. Final dates, prize pool and submission guidelines will open once funded."},{title:"Can I make a 2D game instead of 3D?",answer:"Yes. You have full creative freedom to use the canary in 3D or 2D. The rigged 3D .glb is ready today, and an optimized 2D version will be added to the playground later."},{title:"Do I have to connect to a blockchain?",answer:"Not to enter. You only need the animated canary and a clear Kusama reference. Clever games built around Kusama’s canary assets and philosophy can win Creativity or Gameplay, while Technical expertise and the Grand prize require real Kusama/Polkadot stack integration."},{title:"Do I have to use a specific AI tool?",answer:"No. Use any coding agents you like, or build completely by hand. There is no minimum or maximum percentage of AI-written code. Only the finished game matters."},{title:"Which parts of the stack should I build with?",answer:"Kusama Asset Hub assets and NFTs, PolkaVM / pallet-revive smart contracts, polkadot-api (PAPI), XCM, People chain identity or the Society pallet. Show clearly what runs on-chain and check runtime support on your target network."},{title:"Game Jam meets JAM?",answer:"A good pun and a real research direction. JAM (Join-Accumulate Machine) is the proposed successor to the relay chain. Experimental JAM entries are welcome; just label them clearly and name the implementation you use."}];function d3(){return o.jsx(m3,{children:o.jsxs(h3,{children:[o.jsx(g3,{children:o.jsx(df,{})}),o.jsxs(p3,{children:[o.jsxs("p",{children:["Draft proposal for Kusama Vision by Lauro Gripa (",o.jsx("a",{href:"https://x.com/laurogripa",target:"_blank",rel:"noreferrer",children:"@laurogripa"}),")"]}),o.jsxs(y3,{children:[o.jsx("a",{href:mf,rel:"noreferrer",children:"Download 3D canary (.glb)"}),o.jsx("a",{href:"https://kusama.network/vision",target:"_blank",rel:"noreferrer",children:"Kusama Vision ↗"}),o.jsx("a",{href:"#top",children:"Back to top ↑"})]})]})]})})}const m3=C.footer`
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
`,v3=()=>{const[n,s]=Tt.useState(!1);return Tt.useEffect(()=>{const d=document.title;return document.title="Kusama Game Jam 2027 · Proposal for Kusama Vision",()=>{document.title=d}},[]),o.jsxs(p2,{children:[o.jsx(A2,{heroDocked:n}),o.jsxs("main",{id:"main-content",tabIndex:-1,children:[o.jsx(Y2,{onDockChange:s}),o.jsx(ab,{}),o.jsx(fb,{}),o.jsx(hb,{}),o.jsx(vb,{}),o.jsx(Tb,{}),o.jsx(e3,{}),o.jsx(Qb,{}),o.jsx(o3,{})]}),o.jsx(d3,{})]})};lv.createRoot(document.getElementById("root")).render(o.jsxs(o2,{theme:h2,children:[o.jsx(g2,{}),o.jsx(v3,{})]}));
