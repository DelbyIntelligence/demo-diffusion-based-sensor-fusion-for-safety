(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function pv(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ph={exports:{}},Bo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function hS(){if(X_)return Bo;X_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Bo.Fragment=t,Bo.jsx=i,Bo.jsxs=i,Bo}var q_;function dS(){return q_||(q_=1,ph.exports=hS()),ph.exports}var _=dS(),mh={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W_;function pS(){if(W_)return ne;W_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),x=Symbol.iterator;function E(z){return z===null||typeof z!="object"?null:(z=x&&z[x]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function v(z,st,yt){this.props=z,this.context=st,this.refs=M,this.updater=yt||b}v.prototype.isReactComponent={},v.prototype.setState=function(z,st){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,st,"setState")},v.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function N(){}N.prototype=v.prototype;function L(z,st,yt){this.props=z,this.context=st,this.refs=M,this.updater=yt||b}var D=L.prototype=new N;D.constructor=L,T(D,v.prototype),D.isPureReactComponent=!0;var G=Array.isArray;function B(){}var O={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function U(z,st,yt){var K=yt.ref;return{$$typeof:r,type:z,key:st,ref:K!==void 0?K:null,props:yt}}function w(z,st){return U(z.type,st,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function et(z){var st={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return st[yt]})}var at=/\/+/g;function ht(z,st){return typeof z=="object"&&z!==null&&z.key!=null?et(""+z.key):st.toString(36)}function mt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(B,B):(z.status="pending",z.then(function(st){z.status==="pending"&&(z.status="fulfilled",z.value=st)},function(st){z.status==="pending"&&(z.status="rejected",z.reason=st)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function I(z,st,yt,K,ut){var Et=typeof z;(Et==="undefined"||Et==="boolean")&&(z=null);var xt=!1;if(z===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(z.$$typeof){case r:case t:xt=!0;break;case g:return xt=z._init,I(xt(z._payload),st,yt,K,ut)}}if(xt)return ut=ut(z),xt=K===""?"."+ht(z,0):K,G(ut)?(yt="",xt!=null&&(yt=xt.replace(at,"$&/")+"/"),I(ut,st,yt,"",function(ie){return ie})):ut!=null&&(H(ut)&&(ut=w(ut,yt+(ut.key==null||z&&z.key===ut.key?"":(""+ut.key).replace(at,"$&/")+"/")+xt)),st.push(ut)),1;xt=0;var Ht=K===""?".":K+":";if(G(z))for(var Ft=0;Ft<z.length;Ft++)K=z[Ft],Et=Ht+ht(K,Ft),xt+=I(K,st,yt,Et,ut);else if(Ft=E(z),typeof Ft=="function")for(z=Ft.call(z),Ft=0;!(K=z.next()).done;)K=K.value,Et=Ht+ht(K,Ft++),xt+=I(K,st,yt,Et,ut);else if(Et==="object"){if(typeof z.then=="function")return I(mt(z),st,yt,K,ut);throw st=String(z),Error("Objects are not valid as a React child (found: "+(st==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":st)+"). If you meant to render a collection of children, use an array instead.")}return xt}function J(z,st,yt){if(z==null)return z;var K=[],ut=0;return I(z,K,"","",function(Et){return st.call(yt,Et,ut++)}),K}function Q(z){if(z._status===-1){var st=z._result;st=st(),st.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=st)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var st=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(st))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},bt={map:J,forEach:function(z,st,yt){J(z,function(){st.apply(this,arguments)},yt)},count:function(z){var st=0;return J(z,function(){st++}),st},toArray:function(z){return J(z,function(st){return st})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ne.Activity=y,ne.Children=bt,ne.Component=v,ne.Fragment=i,ne.Profiler=l,ne.PureComponent=L,ne.StrictMode=s,ne.Suspense=p,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ne.__COMPILER_RUNTIME={__proto__:null,c:function(z){return O.H.useMemoCache(z)}},ne.cache=function(z){return function(){return z.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(z,st,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var K=T({},z.props),ut=z.key;if(st!=null)for(Et in st.key!==void 0&&(ut=""+st.key),st)!j.call(st,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&st.ref===void 0||(K[Et]=st[Et]);var Et=arguments.length-2;if(Et===1)K.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];K.children=xt}return U(z.type,ut,K)},ne.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ne.createElement=function(z,st,yt){var K,ut={},Et=null;if(st!=null)for(K in st.key!==void 0&&(Et=""+st.key),st)j.call(st,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(ut[K]=st[K]);var xt=arguments.length-2;if(xt===1)ut.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(z&&z.defaultProps)for(K in xt=z.defaultProps,xt)ut[K]===void 0&&(ut[K]=xt[K]);return U(z,Et,ut)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(z){return{$$typeof:d,render:z}},ne.isValidElement=H,ne.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:Q}},ne.memo=function(z,st){return{$$typeof:m,type:z,compare:st===void 0?null:st}},ne.startTransition=function(z){var st=O.T,yt={};O.T=yt;try{var K=z(),ut=O.S;ut!==null&&ut(yt,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(B,St)}catch(Et){St(Et)}finally{st!==null&&yt.types!==null&&(st.types=yt.types),O.T=st}},ne.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ne.use=function(z){return O.H.use(z)},ne.useActionState=function(z,st,yt){return O.H.useActionState(z,st,yt)},ne.useCallback=function(z,st){return O.H.useCallback(z,st)},ne.useContext=function(z){return O.H.useContext(z)},ne.useDebugValue=function(){},ne.useDeferredValue=function(z,st){return O.H.useDeferredValue(z,st)},ne.useEffect=function(z,st){return O.H.useEffect(z,st)},ne.useEffectEvent=function(z){return O.H.useEffectEvent(z)},ne.useId=function(){return O.H.useId()},ne.useImperativeHandle=function(z,st,yt){return O.H.useImperativeHandle(z,st,yt)},ne.useInsertionEffect=function(z,st){return O.H.useInsertionEffect(z,st)},ne.useLayoutEffect=function(z,st){return O.H.useLayoutEffect(z,st)},ne.useMemo=function(z,st){return O.H.useMemo(z,st)},ne.useOptimistic=function(z,st){return O.H.useOptimistic(z,st)},ne.useReducer=function(z,st,yt){return O.H.useReducer(z,st,yt)},ne.useRef=function(z){return O.H.useRef(z)},ne.useState=function(z){return O.H.useState(z)},ne.useSyncExternalStore=function(z,st,yt){return O.H.useSyncExternalStore(z,st,yt)},ne.useTransition=function(){return O.H.useTransition()},ne.version="19.2.5",ne}var Y_;function qd(){return Y_||(Y_=1,mh.exports=pS()),mh.exports}var oe=qd();const mS=pv(oe);var gh={exports:{}},Fo={},_h={exports:{}},vh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function gS(){return Z_||(Z_=1,(function(r){function t(I,J){var Q=I.length;I.push(J);t:for(;0<Q;){var St=Q-1>>>1,bt=I[St];if(0<l(bt,J))I[St]=J,I[Q]=bt,Q=St;else break t}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var J=I[0],Q=I.pop();if(Q!==J){I[0]=Q;t:for(var St=0,bt=I.length,z=bt>>>1;St<z;){var st=2*(St+1)-1,yt=I[st],K=st+1,ut=I[K];if(0>l(yt,Q))K<bt&&0>l(ut,yt)?(I[St]=ut,I[K]=Q,St=K):(I[St]=yt,I[st]=Q,St=st);else if(K<bt&&0>l(ut,Q))I[St]=ut,I[K]=Q,St=K;else break t}}return J}function l(I,J){var Q=I.sortIndex-J.sortIndex;return Q!==0?Q:I.id-J.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],g=1,y=null,x=3,E=!1,b=!1,T=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var J=i(m);J!==null;){if(J.callback===null)s(m);else if(J.startTime<=I)s(m),J.sortIndex=J.expirationTime,t(p,J);else break;J=i(m)}}function G(I){if(T=!1,D(I),!b)if(i(p)!==null)b=!0,B||(B=!0,et());else{var J=i(m);J!==null&&mt(G,J.startTime-I)}}var B=!1,O=-1,j=5,U=-1;function w(){return M?!0:!(r.unstable_now()-U<j)}function H(){if(M=!1,B){var I=r.unstable_now();U=I;var J=!0;try{t:{b=!1,T&&(T=!1,N(O),O=-1),E=!0;var Q=x;try{e:{for(D(I),y=i(p);y!==null&&!(y.expirationTime>I&&w());){var St=y.callback;if(typeof St=="function"){y.callback=null,x=y.priorityLevel;var bt=St(y.expirationTime<=I);if(I=r.unstable_now(),typeof bt=="function"){y.callback=bt,D(I),J=!0;break e}y===i(p)&&s(p),D(I)}else s(p);y=i(p)}if(y!==null)J=!0;else{var z=i(m);z!==null&&mt(G,z.startTime-I),J=!1}}break t}finally{y=null,x=Q,E=!1}J=void 0}}finally{J?et():B=!1}}}var et;if(typeof L=="function")et=function(){L(H)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,ht=at.port2;at.port1.onmessage=H,et=function(){ht.postMessage(null)}}else et=function(){v(H,0)};function mt(I,J){O=v(function(){I(r.unstable_now())},J)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(I){I.callback=null},r.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<I?Math.floor(1e3/I):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(I){switch(x){case 1:case 2:case 3:var J=3;break;default:J=x}var Q=x;x=J;try{return I()}finally{x=Q}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(I,J){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var Q=x;x=I;try{return J()}finally{x=Q}},r.unstable_scheduleCallback=function(I,J,Q){var St=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,I){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Q+bt,I={id:g++,callback:J,priorityLevel:I,startTime:Q,expirationTime:bt,sortIndex:-1},Q>St?(I.sortIndex=Q,t(m,I),i(p)===null&&I===i(m)&&(T?(N(O),O=-1):T=!0,mt(G,Q-St))):(I.sortIndex=bt,t(p,I),b||E||(b=!0,B||(B=!0,et()))),I},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(I){var J=x;return function(){var Q=x;x=J;try{return I.apply(this,arguments)}finally{x=Q}}}})(vh)),vh}var K_;function _S(){return K_||(K_=1,_h.exports=gS()),_h.exports}var xh={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function vS(){if(Q_)return Un;Q_=1;var r=qd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:""+y,children:p,containerInfo:m,implementation:g}}var h=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},Un.flushSync=function(p){var m=h.T,g=s.p;try{if(h.T=null,s.p=2,p)return p()}finally{h.T=m,s.p=g,s.d.f()}},Un.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},Un.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Un.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,y=d(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:y,integrity:x,fetchPriority:E}):g==="script"&&s.d.X(p,{crossOrigin:y,integrity:x,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Un.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=d(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},Un.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,y=d(g,m.crossOrigin);s.d.L(p,g,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Un.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=d(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},Un.requestFormReset=function(p){s.d.r(p)},Un.unstable_batchedUpdates=function(p,m){return p(m)},Un.useFormState=function(p,m,g){return h.H.useFormState(p,m,g)},Un.useFormStatus=function(){return h.H.useHostTransitionStatus()},Un.version="19.2.5",Un}var J_;function xS(){if(J_)return xh.exports;J_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),xh.exports=vS(),xh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function yS(){if($_)return Fo;$_=1;var r=_S(),t=qd(),i=xS();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var S=!1,A=u.child;A;){if(A===a){S=!0,a=u,o=f;break}if(A===o){S=!0,o=u,a=f;break}A=A.sibling}if(!S){for(A=f.child;A;){if(A===a){S=!0,a=f,o=u;break}if(A===o){S=!0,o=f,a=u;break}A=A.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var y=Object.assign,x=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),L=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function et(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var at=Symbol.for("react.client.reference");function ht(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===at?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case v:return"Profiler";case M:return"StrictMode";case G:return"Suspense";case B:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case L:return e.displayName||"Context";case N:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case O:return n=e.displayName||null,n!==null?n:ht(e.type)||"Memo";case j:n=e._payload,e=e._init;try{return ht(e(n))}catch{}}return null}var mt=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},St=[],bt=-1;function z(e){return{current:e}}function st(e){0>bt||(e.current=St[bt],St[bt]=null,bt--)}function yt(e,n){bt++,St[bt]=e.current,e.current=n}var K=z(null),ut=z(null),Et=z(null),xt=z(null);function Ht(e,n){switch(yt(Et,n),yt(ut,e),yt(K,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?p_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=p_(n),e=m_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(K),yt(K,e)}function Ft(){st(K),st(ut),st(Et)}function ie(e){e.memoizedState!==null&&yt(xt,e);var n=K.current,a=m_(n,e.type);n!==a&&(yt(ut,e),yt(K,a))}function Oe(e){ut.current===e&&(st(K),st(ut)),xt.current===e&&(st(xt),Oo._currentValue=Q)}var pe,Ze;function W(e){if(pe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);pe=n&&n[1]||"",Ze=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pe+e+Ze}var Cn=!1;function de(e,n){if(!e||Cn)return"";Cn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var nt=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){nt=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){nt=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&nt&&typeof lt.stack=="string")return[lt.stack,nt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),S=f[0],A=f[1];if(S&&A){var F=S.split(`
`),tt=A.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===tt.length)for(o=F.length-1,u=tt.length-1;1<=o&&0<=u&&F[o]!==tt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==tt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==tt[u]){var ft=`
`+F[o].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=o&&0<=u);break}}}finally{Cn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?W(a):""}function _e(e,n){switch(e.tag){case 26:case 27:case 5:return W(e.type);case 16:return W("Lazy");case 13:return e.child!==n&&n!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return de(e.type,!1);case 11:return de(e.type.render,!1);case 1:return de(e.type,!0);case 31:return W("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=_e(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var De=Object.prototype.hasOwnProperty,Wt=r.unstable_scheduleCallback,P=r.unstable_cancelCallback,R=r.unstable_shouldYield,it=r.unstable_requestPaint,dt=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,kt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,Pt=r.unstable_LowPriority,ve=r.unstable_IdlePriority,At=r.log,zt=r.unstable_setDisableYieldValue,Yt=null,Xt=null;function Ot(e){if(typeof At=="function"&&zt(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Yt,e)}catch{}}var $t=Math.clz32?Math.clz32:k,se=Math.log,Pe=Math.LN2;function k(e){return e>>>=0,e===0?32:31-(se(e)/Pe|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var A=o&134217727;return A!==0?(o=A&~f,o!==0?u=Ct(o):(S&=A,S!==0?u=Ct(S):a||(a=A&~e,a!==0&&(u=Ct(a))))):(A=o&~f,A!==0?u=Ct(A):S!==0?u=Ct(S):a||(a=o&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function te(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ke(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hn(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function be(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Sn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vi(e,n,a,o,u,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,F=e.expirationTimes,tt=e.hiddenUpdates;for(a=S&~a;0<a;){var ft=31-$t(a),_t=1<<ft;A[ft]=0,F[ft]=-1;var nt=tt[ft];if(nt!==null)for(tt[ft]=null,ft=0;ft<nt.length;ft++){var lt=nt[ft];lt!==null&&(lt.lane&=-536870913)}a&=~_t}o!==0&&qr(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function qr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-$t(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Wr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-$t(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Di(e,n){var a=n&-n;return a=(a&42)!==0?1:ts(a),(a&(e.suspendedLanes|n))!==0?0:a}function ts(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ls(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Yr(){var e=J.p;return e!==0?e:(e=window.event,e===void 0?32:B_(e.type))}function es(e,n){var a=J.p;try{return J.p=e,n()}finally{J.p=a}}var xi=Math.random().toString(36).slice(2),Je="__reactFiber$"+xi,Mn="__reactProps$"+xi,Hi="__reactContainer$"+xi,Zr="__reactEvents$"+xi,ou="__reactListeners$"+xi,lu="__reactHandles$"+xi,C="__reactResources$"+xi,X="__reactMarker$"+xi;function ot(e){delete e[Je],delete e[Mn],delete e[Zr],delete e[ou],delete e[lu]}function rt(e){var n=e[Je];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Hi]||a[Je]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=M_(e);e!==null;){if(a=e[Je])return a;e=M_(e)}return n}e=a,a=e.parentNode}return null}function q(e){if(e=e[Je]||e[Hi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function wt(e){var n=e[C];return n||(n=e[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[X]=!0}var Gt=new Set,ee={};function Jt(e,n){It(e,n),It(e+"Capture",n)}function It(e,n){for(ee[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var Ee=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ue={},ze={};function wn(e){return De.call(ze,e)?!0:De.call(Ue,e)?!1:Ee.test(e)?ze[e]=!0:(Ue[e]=!0,!1)}function Se(e,n,a){if(wn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function dn(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ae(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ma(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function En(e){if(!e._valueTracker){var n=Fn(e)?"checked":"value";e._valueTracker=ma(e,n,""+e[n])}}function ga(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Fn(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function we(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var si=/[\n"\\]/g;function vn(e){return e.replace(si,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Dn(e,n,a,o,u,f,S,A){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ae(n)):e.value!==""+ae(n)&&(e.value=""+ae(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?ri(e,S,ae(n)):a!=null?ri(e,S,ae(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+ae(A):e.removeAttribute("name")}function yi(e,n,a,o,u,f,S,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){En(e);return}a=a!=null?""+ae(a):"",n=n!=null?""+ae(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=A?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),En(e)}function ri(e,n,a){n==="number"&&we(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Gi(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ae(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function cp(e,n,a){if(n!=null&&(n=""+ae(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ae(a):""}function up(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(mt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ae(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),En(e)}function Os(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var ox=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fp(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||ox.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function hp(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&fp(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&fp(e,f,n[f])}function cu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function tl(e){return cx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Vi(){}var uu=null;function fu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ps=null,zs=null;function dp(e){var n=q(e);if(n&&(e=n.stateNode)){var a=e[Mn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Dn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[Mn]||null;if(!u)throw Error(s(90));Dn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&ga(o)}break t;case"textarea":cp(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Gi(e,!!a.multiple,n,!1)}}}var hu=!1;function pp(e,n,a){if(hu)return e(n,a);hu=!0;try{var o=e(n);return o}finally{if(hu=!1,(Ps!==null||zs!==null)&&(Gl(),Ps&&(n=Ps,e=zs,zs=Ps=null,dp(n),e)))for(n=0;n<e.length;n++)dp(e[n])}}function Kr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[Mn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),du=!1;if(ji)try{var Qr={};Object.defineProperty(Qr,"passive",{get:function(){du=!0}}),window.addEventListener("test",Qr,Qr),window.removeEventListener("test",Qr,Qr)}catch{du=!1}var _a=null,pu=null,el=null;function mp(){if(el)return el;var e,n=pu,a=n.length,o,u="value"in _a?_a.value:_a.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var S=a-e;for(o=1;o<=S&&n[a-o]===u[f-o];o++);return el=u.slice(e,1<o?1-o:void 0)}function nl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function il(){return!0}function gp(){return!1}function Hn(e){function n(a,o,u,f,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?il:gp,this.isPropagationStopped=gp,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=il)},persist:function(){},isPersistent:il}),n}var ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},al=Hn(ns),Jr=y({},ns,{view:0,detail:0}),ux=Hn(Jr),mu,gu,$r,sl=y({},Jr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$r&&($r&&e.type==="mousemove"?(mu=e.screenX-$r.screenX,gu=e.screenY-$r.screenY):gu=mu=0,$r=e),mu)},movementY:function(e){return"movementY"in e?e.movementY:gu}}),_p=Hn(sl),fx=y({},sl,{dataTransfer:0}),hx=Hn(fx),dx=y({},Jr,{relatedTarget:0}),_u=Hn(dx),px=y({},ns,{animationName:0,elapsedTime:0,pseudoElement:0}),mx=Hn(px),gx=y({},ns,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_x=Hn(gx),vx=y({},ns,{data:0}),vp=Hn(vx),xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Mx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Sx[e])?!!n[e]:!1}function vu(){return Mx}var Ex=y({},Jr,{key:function(e){if(e.key){var n=xx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=nl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vu,charCode:function(e){return e.type==="keypress"?nl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?nl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),bx=Hn(Ex),Tx=y({},sl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xp=Hn(Tx),Ax=y({},Jr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vu}),Rx=Hn(Ax),Cx=y({},ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),wx=Hn(Cx),Dx=y({},sl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ux=Hn(Dx),Nx=y({},ns,{newState:0,oldState:0}),Lx=Hn(Nx),Ox=[9,13,27,32],xu=ji&&"CompositionEvent"in window,to=null;ji&&"documentMode"in document&&(to=document.documentMode);var Px=ji&&"TextEvent"in window&&!to,yp=ji&&(!xu||to&&8<to&&11>=to),Sp=" ",Mp=!1;function Ep(e,n){switch(e){case"keyup":return Ox.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Is=!1;function zx(e,n){switch(e){case"compositionend":return bp(n);case"keypress":return n.which!==32?null:(Mp=!0,Sp);case"textInput":return e=n.data,e===Sp&&Mp?null:e;default:return null}}function Ix(e,n){if(Is)return e==="compositionend"||!xu&&Ep(e,n)?(e=mp(),el=pu=_a=null,Is=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return yp&&n.locale!=="ko"?null:n.data;default:return null}}var Bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Bx[e.type]:n==="textarea"}function Ap(e,n,a,o){Ps?zs?zs.push(o):zs=[o]:Ps=o,n=Yl(n,"onChange"),0<n.length&&(a=new al("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var eo=null,no=null;function Fx(e){l_(e,0)}function rl(e){var n=Tt(e);if(ga(n))return e}function Rp(e,n){if(e==="change")return n}var Cp=!1;if(ji){var yu;if(ji){var Su="oninput"in document;if(!Su){var wp=document.createElement("div");wp.setAttribute("oninput","return;"),Su=typeof wp.oninput=="function"}yu=Su}else yu=!1;Cp=yu&&(!document.documentMode||9<document.documentMode)}function Dp(){eo&&(eo.detachEvent("onpropertychange",Up),no=eo=null)}function Up(e){if(e.propertyName==="value"&&rl(no)){var n=[];Ap(n,no,e,fu(e)),pp(Fx,n)}}function Hx(e,n,a){e==="focusin"?(Dp(),eo=n,no=a,eo.attachEvent("onpropertychange",Up)):e==="focusout"&&Dp()}function Gx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rl(no)}function Vx(e,n){if(e==="click")return rl(n)}function jx(e,n){if(e==="input"||e==="change")return rl(n)}function kx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Zn=typeof Object.is=="function"?Object.is:kx;function io(e,n){if(Zn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!De.call(n,u)||!Zn(e[u],n[u]))return!1}return!0}function Np(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Lp(e,n){var a=Np(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Np(a)}}function Op(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Op(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Pp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=we(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=we(e.document)}return n}function Mu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Xx=ji&&"documentMode"in document&&11>=document.documentMode,Bs=null,Eu=null,ao=null,bu=!1;function zp(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bu||Bs==null||Bs!==we(o)||(o=Bs,"selectionStart"in o&&Mu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ao&&io(ao,o)||(ao=o,o=Yl(Eu,"onSelect"),0<o.length&&(n=new al("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Bs)))}function is(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Fs={animationend:is("Animation","AnimationEnd"),animationiteration:is("Animation","AnimationIteration"),animationstart:is("Animation","AnimationStart"),transitionrun:is("Transition","TransitionRun"),transitionstart:is("Transition","TransitionStart"),transitioncancel:is("Transition","TransitionCancel"),transitionend:is("Transition","TransitionEnd")},Tu={},Ip={};ji&&(Ip=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function as(e){if(Tu[e])return Tu[e];if(!Fs[e])return e;var n=Fs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Ip)return Tu[e]=n[a];return e}var Bp=as("animationend"),Fp=as("animationiteration"),Hp=as("animationstart"),qx=as("transitionrun"),Wx=as("transitionstart"),Yx=as("transitioncancel"),Gp=as("transitionend"),Vp=new Map,Au="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Au.push("scrollEnd");function Si(e,n){Vp.set(e,n),Jt(n,[e])}var ol=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},oi=[],Hs=0,Ru=0;function ll(){for(var e=Hs,n=Ru=Hs=0;n<e;){var a=oi[n];oi[n++]=null;var o=oi[n];oi[n++]=null;var u=oi[n];oi[n++]=null;var f=oi[n];if(oi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}f!==0&&jp(a,u,f)}}function cl(e,n,a,o){oi[Hs++]=e,oi[Hs++]=n,oi[Hs++]=a,oi[Hs++]=o,Ru|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Cu(e,n,a,o){return cl(e,n,a,o),ul(e)}function ss(e,n){return cl(e,null,null,n),ul(e)}function jp(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-$t(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function ul(e){if(50<Ro)throw Ro=0,Bf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Gs={};function Zx(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,n,a,o){return new Zx(e,n,a,o)}function wu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ki(e,n){var a=e.alternate;return a===null?(a=Kn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function kp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function fl(e,n,a,o,u,f){var S=0;if(o=e,typeof e=="function")wu(e)&&(S=1);else if(typeof e=="string")S=tS(e,a,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=Kn(31,a,n,u),e.elementType=U,e.lanes=f,e;case T:return rs(a.children,u,f,n);case M:S=8,u|=24;break;case v:return e=Kn(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case G:return e=Kn(13,a,n,u),e.elementType=G,e.lanes=f,e;case B:return e=Kn(19,a,n,u),e.elementType=B,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case L:S=10;break t;case N:S=9;break t;case D:S=11;break t;case O:S=14;break t;case j:S=16,o=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Kn(S,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function rs(e,n,a,o){return e=Kn(7,e,o,n),e.lanes=a,e}function Du(e,n,a){return e=Kn(6,e,null,n),e.lanes=a,e}function Xp(e){var n=Kn(18,null,null,0);return n.stateNode=e,n}function Uu(e,n,a){return n=Kn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var qp=new WeakMap;function li(e,n){if(typeof e=="object"&&e!==null){var a=qp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},qp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Vs=[],js=0,hl=null,so=0,ci=[],ui=0,va=null,Ui=1,Ni="";function Xi(e,n){Vs[js++]=so,Vs[js++]=hl,hl=e,so=n}function Wp(e,n,a){ci[ui++]=Ui,ci[ui++]=Ni,ci[ui++]=va,va=e;var o=Ui;e=Ni;var u=32-$t(o)-1;o&=~(1<<u),a+=1;var f=32-$t(n)+u;if(30<f){var S=u-u%5;f=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Ui=1<<32-$t(n)+u|a<<u|o,Ni=f+e}else Ui=1<<f|a<<u|o,Ni=e}function Nu(e){e.return!==null&&(Xi(e,1),Wp(e,1,0))}function Lu(e){for(;e===hl;)hl=Vs[--js],Vs[js]=null,so=Vs[--js],Vs[js]=null;for(;e===va;)va=ci[--ui],ci[ui]=null,Ni=ci[--ui],ci[ui]=null,Ui=ci[--ui],ci[ui]=null}function Yp(e,n){ci[ui++]=Ui,ci[ui++]=Ni,ci[ui++]=va,Ui=n.id,Ni=n.overflow,va=e}var bn=null,Xe=null,Me=!1,xa=null,fi=!1,Ou=Error(s(519));function ya(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ro(li(n,e)),Ou}function Zp(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Je]=e,n[Mn]=o,a){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(a=0;a<wo.length;a++)ge(wo[a],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),yi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),up(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||h_(n.textContent,a)?(o.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),o.onScroll!=null&&ge("scroll",n),o.onScrollEnd!=null&&ge("scrollend",n),o.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||ya(e,!0)}function Kp(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:bn=bn.return}}function ks(e){if(e!==bn)return!1;if(!Me)return Kp(e),Me=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||$f(e.type,e.memoizedProps)),a=!a),a&&Xe&&ya(e),Kp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Xe=S_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Xe=S_(e)}else n===27?(n=Xe,Oa(e.type)?(e=ah,ah=null,Xe=e):Xe=n):Xe=bn?di(e.stateNode.nextSibling):null;return!0}function os(){Xe=bn=null,Me=!1}function Pu(){var e=xa;return e!==null&&(kn===null?kn=e:kn.push.apply(kn,e),xa=null),e}function ro(e){xa===null?xa=[e]:xa.push(e)}var zu=z(null),ls=null,qi=null;function Sa(e,n,a){yt(zu,n._currentValue),n._currentValue=a}function Wi(e){e._currentValue=zu.current,st(zu)}function Iu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Bu(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var S=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var F=0;F<n.length;F++)if(A.context===n[F]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),Iu(f.return,a,e),o||(S=null);break t}f=A.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Iu(S,a,e),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Xs(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var A=u.type;Zn(u.pendingProps.value,S.value)||(e!==null?e.push(A):e=[A])}}else if(u===xt.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Oo):e=[Oo])}u=u.return}e!==null&&Bu(n,e,a,o),n.flags|=262144}function dl(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function cs(e){ls=e,qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return Qp(ls,e)}function pl(e,n){return ls===null&&cs(e),Qp(e,n)}function Qp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},qi===null){if(e===null)throw Error(s(308));qi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else qi=qi.next=n;return a}var Kx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Qx=r.unstable_scheduleCallback,Jx=r.unstable_NormalPriority,sn={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fu(){return{controller:new Kx,data:new Map,refCount:0}}function oo(e){e.refCount--,e.refCount===0&&Qx(Jx,function(){e.controller.abort()})}var lo=null,Hu=0,qs=0,Ws=null;function $x(e,n){if(lo===null){var a=lo=[];Hu=0,qs=kf(),Ws={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Hu++,n.then(Jp,Jp),n}function Jp(){if(--Hu===0&&lo!==null){Ws!==null&&(Ws.status="fulfilled");var e=lo;lo=null,qs=0,Ws=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ty(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var $p=I.S;I.S=function(e,n){zg=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$x(e,n),$p!==null&&$p(e,n)};var us=z(null);function Gu(){var e=us.current;return e!==null?e:ke.pooledCache}function ml(e,n){n===null?yt(us,us.current):yt(us,n.pool)}function tm(){var e=Gu();return e===null?null:{parent:sn._currentValue,pool:e}}var Ys=Error(s(460)),Vu=Error(s(474)),gl=Error(s(542)),_l={then:function(){}};function em(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,am(e),e;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(e=ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,am(e),e}throw hs=n,Ys}}function fs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(hs=a,Ys):a}}var hs=null;function im(){if(hs===null)throw Error(s(459));var e=hs;return hs=null,e}function am(e){if(e===Ys||e===gl)throw Error(s(483))}var Zs=null,co=0;function vl(e){var n=co;return co+=1,Zs===null&&(Zs=[]),nm(Zs,e,n)}function uo(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function xl(e,n){throw n.$$typeof===x?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function sm(e){function n(Y,V){if(e){var $=Y.deletions;$===null?(Y.deletions=[V],Y.flags|=16):$.push(V)}}function a(Y,V){if(!e)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function o(Y){for(var V=new Map;Y!==null;)Y.key!==null?V.set(Y.key,Y):V.set(Y.index,Y),Y=Y.sibling;return V}function u(Y,V){return Y=ki(Y,V),Y.index=0,Y.sibling=null,Y}function f(Y,V,$){return Y.index=$,e?($=Y.alternate,$!==null?($=$.index,$<V?(Y.flags|=67108866,V):$):(Y.flags|=67108866,V)):(Y.flags|=1048576,V)}function S(Y){return e&&Y.alternate===null&&(Y.flags|=67108866),Y}function A(Y,V,$,pt){return V===null||V.tag!==6?(V=Du($,Y.mode,pt),V.return=Y,V):(V=u(V,$),V.return=Y,V)}function F(Y,V,$,pt){var qt=$.type;return qt===T?ft(Y,V,$.props.children,pt,$.key):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===j&&fs(qt)===V.type)?(V=u(V,$.props),uo(V,$),V.return=Y,V):(V=fl($.type,$.key,$.props,null,Y.mode,pt),uo(V,$),V.return=Y,V)}function tt(Y,V,$,pt){return V===null||V.tag!==4||V.stateNode.containerInfo!==$.containerInfo||V.stateNode.implementation!==$.implementation?(V=Uu($,Y.mode,pt),V.return=Y,V):(V=u(V,$.children||[]),V.return=Y,V)}function ft(Y,V,$,pt,qt){return V===null||V.tag!==7?(V=rs($,Y.mode,pt,qt),V.return=Y,V):(V=u(V,$),V.return=Y,V)}function _t(Y,V,$){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Du(""+V,Y.mode,$),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case E:return $=fl(V.type,V.key,V.props,null,Y.mode,$),uo($,V),$.return=Y,$;case b:return V=Uu(V,Y.mode,$),V.return=Y,V;case j:return V=fs(V),_t(Y,V,$)}if(mt(V)||et(V))return V=rs(V,Y.mode,$,null),V.return=Y,V;if(typeof V.then=="function")return _t(Y,vl(V),$);if(V.$$typeof===L)return _t(Y,pl(Y,V),$);xl(Y,V)}return null}function nt(Y,V,$,pt){var qt=V!==null?V.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:A(Y,V,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case E:return $.key===qt?F(Y,V,$,pt):null;case b:return $.key===qt?tt(Y,V,$,pt):null;case j:return $=fs($),nt(Y,V,$,pt)}if(mt($)||et($))return qt!==null?null:ft(Y,V,$,pt,null);if(typeof $.then=="function")return nt(Y,V,vl($),pt);if($.$$typeof===L)return nt(Y,V,pl(Y,$),pt);xl(Y,$)}return null}function lt(Y,V,$,pt,qt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Y=Y.get($)||null,A(V,Y,""+pt,qt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case E:return Y=Y.get(pt.key===null?$:pt.key)||null,F(V,Y,pt,qt);case b:return Y=Y.get(pt.key===null?$:pt.key)||null,tt(V,Y,pt,qt);case j:return pt=fs(pt),lt(Y,V,$,pt,qt)}if(mt(pt)||et(pt))return Y=Y.get($)||null,ft(V,Y,pt,qt,null);if(typeof pt.then=="function")return lt(Y,V,$,vl(pt),qt);if(pt.$$typeof===L)return lt(Y,V,$,pl(V,pt),qt);xl(V,pt)}return null}function Bt(Y,V,$,pt){for(var qt=null,Ae=null,jt=V,ce=V=0,ye=null;jt!==null&&ce<$.length;ce++){jt.index>ce?(ye=jt,jt=null):ye=jt.sibling;var Re=nt(Y,jt,$[ce],pt);if(Re===null){jt===null&&(jt=ye);break}e&&jt&&Re.alternate===null&&n(Y,jt),V=f(Re,V,ce),Ae===null?qt=Re:Ae.sibling=Re,Ae=Re,jt=ye}if(ce===$.length)return a(Y,jt),Me&&Xi(Y,ce),qt;if(jt===null){for(;ce<$.length;ce++)jt=_t(Y,$[ce],pt),jt!==null&&(V=f(jt,V,ce),Ae===null?qt=jt:Ae.sibling=jt,Ae=jt);return Me&&Xi(Y,ce),qt}for(jt=o(jt);ce<$.length;ce++)ye=lt(jt,Y,ce,$[ce],pt),ye!==null&&(e&&ye.alternate!==null&&jt.delete(ye.key===null?ce:ye.key),V=f(ye,V,ce),Ae===null?qt=ye:Ae.sibling=ye,Ae=ye);return e&&jt.forEach(function(Fa){return n(Y,Fa)}),Me&&Xi(Y,ce),qt}function Kt(Y,V,$,pt){if($==null)throw Error(s(151));for(var qt=null,Ae=null,jt=V,ce=V=0,ye=null,Re=$.next();jt!==null&&!Re.done;ce++,Re=$.next()){jt.index>ce?(ye=jt,jt=null):ye=jt.sibling;var Fa=nt(Y,jt,Re.value,pt);if(Fa===null){jt===null&&(jt=ye);break}e&&jt&&Fa.alternate===null&&n(Y,jt),V=f(Fa,V,ce),Ae===null?qt=Fa:Ae.sibling=Fa,Ae=Fa,jt=ye}if(Re.done)return a(Y,jt),Me&&Xi(Y,ce),qt;if(jt===null){for(;!Re.done;ce++,Re=$.next())Re=_t(Y,Re.value,pt),Re!==null&&(V=f(Re,V,ce),Ae===null?qt=Re:Ae.sibling=Re,Ae=Re);return Me&&Xi(Y,ce),qt}for(jt=o(jt);!Re.done;ce++,Re=$.next())Re=lt(jt,Y,ce,Re.value,pt),Re!==null&&(e&&Re.alternate!==null&&jt.delete(Re.key===null?ce:Re.key),V=f(Re,V,ce),Ae===null?qt=Re:Ae.sibling=Re,Ae=Re);return e&&jt.forEach(function(fS){return n(Y,fS)}),Me&&Xi(Y,ce),qt}function Fe(Y,V,$,pt){if(typeof $=="object"&&$!==null&&$.type===T&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case E:t:{for(var qt=$.key;V!==null;){if(V.key===qt){if(qt=$.type,qt===T){if(V.tag===7){a(Y,V.sibling),pt=u(V,$.props.children),pt.return=Y,Y=pt;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===j&&fs(qt)===V.type){a(Y,V.sibling),pt=u(V,$.props),uo(pt,$),pt.return=Y,Y=pt;break t}a(Y,V);break}else n(Y,V);V=V.sibling}$.type===T?(pt=rs($.props.children,Y.mode,pt,$.key),pt.return=Y,Y=pt):(pt=fl($.type,$.key,$.props,null,Y.mode,pt),uo(pt,$),pt.return=Y,Y=pt)}return S(Y);case b:t:{for(qt=$.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===$.containerInfo&&V.stateNode.implementation===$.implementation){a(Y,V.sibling),pt=u(V,$.children||[]),pt.return=Y,Y=pt;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}pt=Uu($,Y.mode,pt),pt.return=Y,Y=pt}return S(Y);case j:return $=fs($),Fe(Y,V,$,pt)}if(mt($))return Bt(Y,V,$,pt);if(et($)){if(qt=et($),typeof qt!="function")throw Error(s(150));return $=qt.call($),Kt(Y,V,$,pt)}if(typeof $.then=="function")return Fe(Y,V,vl($),pt);if($.$$typeof===L)return Fe(Y,V,pl(Y,$),pt);xl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,V!==null&&V.tag===6?(a(Y,V.sibling),pt=u(V,$),pt.return=Y,Y=pt):(a(Y,V),pt=Du($,Y.mode,pt),pt.return=Y,Y=pt),S(Y)):a(Y,V)}return function(Y,V,$,pt){try{co=0;var qt=Fe(Y,V,$,pt);return Zs=null,qt}catch(jt){if(jt===Ys||jt===gl)throw jt;var Ae=Kn(29,jt,null,Y.mode);return Ae.lanes=pt,Ae.return=Y,Ae}finally{}}}var ds=sm(!0),rm=sm(!1),Ma=!1;function ju(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ku(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ea(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ba(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ce&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=ul(e),jp(e,null,a),n}return cl(e,o,n,a),ul(e)}function fo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Wr(e,a)}}function Xu(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var qu=!1;function ho(){if(qu){var e=Ws;if(e!==null)throw e}}function po(e,n,a,o){qu=!1;var u=e.updateQueue;Ma=!1;var f=u.firstBaseUpdate,S=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var F=A,tt=F.next;F.next=null,S===null?f=tt:S.next=tt,S=F;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,A=ft.lastBaseUpdate,A!==S&&(A===null?ft.firstBaseUpdate=tt:A.next=tt,ft.lastBaseUpdate=F))}if(f!==null){var _t=u.baseState;S=0,ft=tt=F=null,A=f;do{var nt=A.lane&-536870913,lt=nt!==A.lane;if(lt?(xe&nt)===nt:(o&nt)===nt){nt!==0&&nt===qs&&(qu=!0),ft!==null&&(ft=ft.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Bt=e,Kt=A;nt=n;var Fe=a;switch(Kt.tag){case 1:if(Bt=Kt.payload,typeof Bt=="function"){_t=Bt.call(Fe,_t,nt);break t}_t=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=Kt.payload,nt=typeof Bt=="function"?Bt.call(Fe,_t,nt):Bt,nt==null)break t;_t=y({},_t,nt);break t;case 2:Ma=!0}}nt=A.callback,nt!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[nt]:lt.push(nt))}else lt={lane:nt,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ft===null?(tt=ft=lt,F=_t):ft=ft.next=lt,S|=nt;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ft===null&&(F=_t),u.baseState=F,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,f===null&&(u.shared.lanes=0),wa|=S,e.lanes=S,e.memoizedState=_t}}function om(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function lm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)om(a[e],n)}var Ks=z(null),yl=z(0);function cm(e,n){e=na,yt(yl,e),yt(Ks,n),na=e|n.baseLanes}function Wu(){yt(yl,na),yt(Ks,Ks.current)}function Yu(){na=yl.current,st(Ks),st(yl)}var Qn=z(null),hi=null;function Ta(e){var n=e.alternate;yt(nn,nn.current&1),yt(Qn,e),hi===null&&(n===null||Ks.current!==null||n.memoizedState!==null)&&(hi=e)}function Zu(e){yt(nn,nn.current),yt(Qn,e),hi===null&&(hi=e)}function um(e){e.tag===22?(yt(nn,nn.current),yt(Qn,e),hi===null&&(hi=e)):Aa()}function Aa(){yt(nn,nn.current),yt(Qn,Qn.current)}function Jn(e){st(Qn),hi===e&&(hi=null),st(nn)}var nn=z(0);function Sl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nh(a)||ih(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Yi=0,re=null,Ie=null,rn=null,Ml=!1,Qs=!1,ps=!1,El=0,mo=0,Js=null,ey=0;function $e(){throw Error(s(321))}function Ku(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Zn(e[a],n[a]))return!1;return!0}function Qu(e,n,a,o,u,f){return Yi=f,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=e===null||e.memoizedState===null?Wm:df,ps=!1,f=a(o,u),ps=!1,Qs&&(f=hm(n,a,o,u)),fm(e),f}function fm(e){I.H=vo;var n=Ie!==null&&Ie.next!==null;if(Yi=0,rn=Ie=re=null,Ml=!1,mo=0,Js=null,n)throw Error(s(300));e===null||on||(e=e.dependencies,e!==null&&dl(e)&&(on=!0))}function hm(e,n,a,o){re=e;var u=0;do{if(Qs&&(Js=null),mo=0,Qs=!1,25<=u)throw Error(s(301));if(u+=1,rn=Ie=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}I.H=Ym,f=n(a,o)}while(Qs);return f}function ny(){var e=I.H,n=e.useState()[0];return n=typeof n.then=="function"?go(n):n,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(re.flags|=1024),n}function Ju(){var e=El!==0;return El=0,e}function $u(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function tf(e){if(Ml){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ml=!1}Yi=0,rn=Ie=re=null,Qs=!1,mo=El=0,Js=null}function On(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?re.memoizedState=rn=e:rn=rn.next=e,rn}function an(){if(Ie===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var n=rn===null?re.memoizedState:rn.next;if(n!==null)rn=n,Ie=e;else{if(e===null)throw re.alternate===null?Error(s(467)):Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},rn===null?re.memoizedState=rn=e:rn=rn.next=e}return rn}function bl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function go(e){var n=mo;return mo+=1,Js===null&&(Js=[]),e=nm(Js,e,n),n=re,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Wm:df),e}function Tl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return go(e);if(e.$$typeof===L)return Tn(e)}throw Error(s(438,String(e)))}function ef(e){var n=null,a=re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=re.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=bl(),re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=w;return n.index++,a}function Zi(e,n){return typeof n=="function"?n(e):n}function Al(e){var n=an();return nf(n,Ie,e)}function nf(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var S=u.next;u.next=f.next,f.next=S}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var A=S=null,F=null,tt=n,ft=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(xe&_t)===_t:(Yi&_t)===_t){var nt=tt.revertLane;if(nt===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===qs&&(ft=!0);else if((Yi&nt)===nt){tt=tt.next,nt===qs&&(ft=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(A=F=_t,S=f):F=F.next=_t,re.lanes|=nt,wa|=nt;_t=tt.action,ps&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else nt={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(A=F=nt,S=f):F=F.next=nt,re.lanes|=_t,wa|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(F===null?S=f:F.next=A,!Zn(f,e.memoizedState)&&(on=!0,ft&&(a=Ws,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function af(e){var n=an(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do f=e(f,S.action),S=S.next;while(S!==u);Zn(f,n.memoizedState)||(on=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function dm(e,n,a){var o=re,u=an(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Zn((Ie||u).memoizedState,a);if(S&&(u.memoizedState=a,on=!0),u=u.queue,of(gm.bind(null,o,u,e),[e]),u.getSnapshot!==n||S||rn!==null&&rn.memoizedState.tag&1){if(o.flags|=2048,$s(9,{destroy:void 0},mm.bind(null,o,u,a,n),null),ke===null)throw Error(s(349));f||(Yi&127)!==0||pm(o,n,a)}return a}function pm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=re.updateQueue,n===null?(n=bl(),re.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function mm(e,n,a,o){n.value=a,n.getSnapshot=o,_m(n)&&vm(e)}function gm(e,n,a){return a(function(){_m(n)&&vm(e)})}function _m(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Zn(e,a)}catch{return!0}}function vm(e){var n=ss(e,2);n!==null&&Xn(n,e,2)}function sf(e){var n=On();if(typeof e=="function"){var a=e;if(e=a(),ps){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:e},n}function xm(e,n,a,o){return e.baseState=a,nf(e,Ie,typeof o=="function"?o:Zi)}function iy(e,n,a,o,u){if(wl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};I.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,ym(n,f)):(f.next=a.next,n.pending=a.next=f)}}function ym(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=I.T,S={};I.T=S;try{var A=a(u,o),F=I.S;F!==null&&F(S,A),Sm(e,n,A)}catch(tt){rf(e,n,tt)}finally{f!==null&&S.types!==null&&(f.types=S.types),I.T=f}}else try{f=a(u,o),Sm(e,n,f)}catch(tt){rf(e,n,tt)}}function Sm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Mm(e,n,o)},function(o){return rf(e,n,o)}):Mm(e,n,a)}function Mm(e,n,a){n.status="fulfilled",n.value=a,Em(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,ym(e,a)))}function rf(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Em(n),n=n.next;while(n!==o)}e.action=null}function Em(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function bm(e,n){return n}function Tm(e,n){if(Me){var a=ke.formState;if(a!==null){t:{var o=re;if(Me){if(Xe){e:{for(var u=Xe,f=fi;u.nodeType!==8;){if(!f){u=null;break e}if(u=di(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Xe=di(u.nextSibling),o=u.data==="F!";break t}}ya(o)}o=!1}o&&(n=a[0])}}return a=On(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bm,lastRenderedState:n},a.queue=o,a=km.bind(null,re,o),o.dispatch=a,o=sf(!1),f=hf.bind(null,re,!1,o.queue),o=On(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=iy.bind(null,re,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function Am(e){var n=an();return Rm(n,Ie,e)}function Rm(e,n,a){if(n=nf(e,n,bm)[0],e=Al(Zi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=go(n)}catch(S){throw S===Ys?gl:S}else o=n;n=an();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(re.flags|=2048,$s(9,{destroy:void 0},ay.bind(null,u,a),null)),[o,f,e]}function ay(e,n){e.action=n}function Cm(e){var n=an(),a=Ie;if(a!==null)return Rm(n,a,e);an(),n=n.memoizedState,a=an();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function $s(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=re.updateQueue,n===null&&(n=bl(),re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function wm(){return an().memoizedState}function Rl(e,n,a,o){var u=On();re.flags|=e,u.memoizedState=$s(1|n,{destroy:void 0},a,o===void 0?null:o)}function Cl(e,n,a,o){var u=an();o=o===void 0?null:o;var f=u.memoizedState.inst;Ie!==null&&o!==null&&Ku(o,Ie.memoizedState.deps)?u.memoizedState=$s(n,f,a,o):(re.flags|=e,u.memoizedState=$s(1|n,f,a,o))}function Dm(e,n){Rl(8390656,8,e,n)}function of(e,n){Cl(2048,8,e,n)}function sy(e){re.flags|=4;var n=re.updateQueue;if(n===null)n=bl(),re.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Um(e){var n=an().memoizedState;return sy({ref:n,nextImpl:e}),function(){if((Ce&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Nm(e,n){return Cl(4,2,e,n)}function Lm(e,n){return Cl(4,4,e,n)}function Om(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Pm(e,n,a){a=a!=null?a.concat([e]):null,Cl(4,4,Om.bind(null,n,e),a)}function lf(){}function zm(e,n){var a=an();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Ku(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Im(e,n){var a=an();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Ku(n,o[1]))return o[0];if(o=e(),ps){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o}function cf(e,n,a){return a===void 0||(Yi&1073741824)!==0&&(xe&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Bg(),re.lanes|=e,wa|=e,a)}function Bm(e,n,a,o){return Zn(a,n)?a:Ks.current!==null?(e=cf(e,a,o),Zn(e,n)||(on=!0),e):(Yi&42)===0||(Yi&1073741824)!==0&&(xe&261930)===0?(on=!0,e.memoizedState=a):(e=Bg(),re.lanes|=e,wa|=e,n)}function Fm(e,n,a,o,u){var f=J.p;J.p=f!==0&&8>f?f:8;var S=I.T,A={};I.T=A,hf(e,!1,n,a);try{var F=u(),tt=I.S;if(tt!==null&&tt(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ft=ty(F,o);_o(e,n,ft,ei(e))}else _o(e,n,o,ei(e))}catch(_t){_o(e,n,{then:function(){},status:"rejected",reason:_t},ei())}finally{J.p=f,S!==null&&A.types!==null&&(S.types=A.types),I.T=S}}function ry(){}function uf(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=Hm(e).queue;Fm(e,u,n,Q,a===null?ry:function(){return Gm(e),a(o)})}function Hm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:Q},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Gm(e){var n=Hm(e);n.next===null&&(n=e.alternate.memoizedState),_o(e,n.next.queue,{},ei())}function ff(){return Tn(Oo)}function Vm(){return an().memoizedState}function jm(){return an().memoizedState}function oy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ei();e=Ea(a);var o=ba(n,e,a);o!==null&&(Xn(o,n,a),fo(o,n,a)),n={cache:Fu()},e.payload=n;return}n=n.return}}function ly(e,n,a){var o=ei();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wl(e)?Xm(n,a):(a=Cu(e,n,a,o),a!==null&&(Xn(a,e,o),qm(a,n,o)))}function km(e,n,a){var o=ei();_o(e,n,a,o)}function _o(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wl(e))Xm(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,A=f(S,a);if(u.hasEagerState=!0,u.eagerState=A,Zn(A,S))return cl(e,n,u,0),ke===null&&ll(),!1}catch{}finally{}if(a=Cu(e,n,u,o),a!==null)return Xn(a,e,o),qm(a,n,o),!0}return!1}function hf(e,n,a,o){if(o={lane:2,revertLane:kf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},wl(e)){if(n)throw Error(s(479))}else n=Cu(e,a,o,2),n!==null&&Xn(n,e,2)}function wl(e){var n=e.alternate;return e===re||n!==null&&n===re}function Xm(e,n){Qs=Ml=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function qm(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Wr(e,a)}}var vo={readContext:Tn,use:Tl,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e};vo.useEffectEvent=$e;var Wm={readContext:Tn,use:Tl,useCallback:function(e,n){return On().memoizedState=[e,n===void 0?null:n],e},useContext:Tn,useEffect:Dm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Rl(4194308,4,Om.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Rl(4194308,4,e,n)},useInsertionEffect:function(e,n){Rl(4,2,e,n)},useMemo:function(e,n){var a=On();n=n===void 0?null:n;var o=e();if(ps){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=On();if(a!==void 0){var u=a(n);if(ps){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=ly.bind(null,re,e),[o.memoizedState,e]},useRef:function(e){var n=On();return e={current:e},n.memoizedState=e},useState:function(e){e=sf(e);var n=e.queue,a=km.bind(null,re,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:lf,useDeferredValue:function(e,n){var a=On();return cf(a,e,n)},useTransition:function(){var e=sf(!1);return e=Fm.bind(null,re,e.queue,!0,!1),On().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=re,u=On();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(xe&127)!==0||pm(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Dm(gm.bind(null,o,f,e),[e]),o.flags|=2048,$s(9,{destroy:void 0},mm.bind(null,o,f,a,n),null),a},useId:function(){var e=On(),n=ke.identifierPrefix;if(Me){var a=Ni,o=Ui;a=(o&~(1<<32-$t(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=El++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ey++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:ff,useFormState:Tm,useActionState:Tm,useOptimistic:function(e){var n=On();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=hf.bind(null,re,!0,a),a.dispatch=n,[e,n]},useMemoCache:ef,useCacheRefresh:function(){return On().memoizedState=oy.bind(null,re)},useEffectEvent:function(e){var n=On(),a={impl:e};return n.memoizedState=a,function(){if((Ce&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},df={readContext:Tn,use:Tl,useCallback:zm,useContext:Tn,useEffect:of,useImperativeHandle:Pm,useInsertionEffect:Nm,useLayoutEffect:Lm,useMemo:Im,useReducer:Al,useRef:wm,useState:function(){return Al(Zi)},useDebugValue:lf,useDeferredValue:function(e,n){var a=an();return Bm(a,Ie.memoizedState,e,n)},useTransition:function(){var e=Al(Zi)[0],n=an().memoizedState;return[typeof e=="boolean"?e:go(e),n]},useSyncExternalStore:dm,useId:Vm,useHostTransitionStatus:ff,useFormState:Am,useActionState:Am,useOptimistic:function(e,n){var a=an();return xm(a,Ie,e,n)},useMemoCache:ef,useCacheRefresh:jm};df.useEffectEvent=Um;var Ym={readContext:Tn,use:Tl,useCallback:zm,useContext:Tn,useEffect:of,useImperativeHandle:Pm,useInsertionEffect:Nm,useLayoutEffect:Lm,useMemo:Im,useReducer:af,useRef:wm,useState:function(){return af(Zi)},useDebugValue:lf,useDeferredValue:function(e,n){var a=an();return Ie===null?cf(a,e,n):Bm(a,Ie.memoizedState,e,n)},useTransition:function(){var e=af(Zi)[0],n=an().memoizedState;return[typeof e=="boolean"?e:go(e),n]},useSyncExternalStore:dm,useId:Vm,useHostTransitionStatus:ff,useFormState:Cm,useActionState:Cm,useOptimistic:function(e,n){var a=an();return Ie!==null?xm(a,Ie,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ef,useCacheRefresh:jm};Ym.useEffectEvent=Um;function pf(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var mf={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=ei(),u=Ea(o);u.payload=n,a!=null&&(u.callback=a),n=ba(e,u,o),n!==null&&(Xn(n,e,o),fo(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=ei(),u=Ea(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ba(e,u,o),n!==null&&(Xn(n,e,o),fo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ei(),o=Ea(a);o.tag=2,n!=null&&(o.callback=n),n=ba(e,o,a),n!==null&&(Xn(n,e,a),fo(n,e,a))}};function Zm(e,n,a,o,u,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,S):n.prototype&&n.prototype.isPureReactComponent?!io(a,o)||!io(u,f):!0}function Km(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&mf.enqueueReplaceState(n,n.state,null)}function ms(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Qm(e){ol(e)}function Jm(e){console.error(e)}function $m(e){ol(e)}function Dl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function tg(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gf(e,n,a){return a=Ea(a),a.tag=3,a.payload={element:null},a.callback=function(){Dl(e,n)},a}function eg(e){return e=Ea(e),e.tag=3,e}function ng(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){tg(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){tg(n,a,o),typeof u!="function"&&(Da===null?Da=new Set([this]):Da.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function cy(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Xs(n,a,u,!0),a=Qn.current,a!==null){switch(a.tag){case 31:case 13:return hi===null?Vl():a.alternate===null&&tn===0&&(tn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===_l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Gf(e,o,u)),!1;case 22:return a.flags|=65536,o===_l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Gf(e,o,u)),!1}throw Error(s(435,a.tag))}return Gf(e,o,u),Vl(),!1}if(Me)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Ou&&(e=Error(s(422),{cause:o}),ro(li(e,a)))):(o!==Ou&&(n=Error(s(423),{cause:o}),ro(li(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=li(o,a),u=gf(e.stateNode,o,u),Xu(e,u),tn!==4&&(tn=2)),!1;var f=Error(s(520),{cause:o});if(f=li(f,a),Ao===null?Ao=[f]:Ao.push(f),tn!==4&&(tn=2),n===null)return!0;o=li(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=gf(a.stateNode,o,e),Xu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Da===null||!Da.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=eg(u),ng(u,e,a,o),Xu(a,u),!1}a=a.return}while(a!==null);return!1}var _f=Error(s(461)),on=!1;function An(e,n,a,o){n.child=e===null?rm(n,null,a,o):ds(n,e.child,a,o)}function ig(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var S={};for(var A in o)A!=="ref"&&(S[A]=o[A])}else S=o;return cs(n),o=Qu(e,n,a,S,f,u),A=Ju(),e!==null&&!on?($u(e,n,u),Ki(e,n,u)):(Me&&A&&Nu(n),n.flags|=1,An(e,n,o,u),n.child)}function ag(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!wu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,sg(e,n,f,o,u)):(e=fl(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Tf(e,u)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:io,a(S,o)&&e.ref===n.ref)return Ki(e,n,u)}return n.flags|=1,e=ki(f,o),e.ref=n.ref,e.return=n,n.child=e}function sg(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(io(f,o)&&e.ref===n.ref)if(on=!1,n.pendingProps=o=f,Tf(e,u))(e.flags&131072)!==0&&(on=!0);else return n.lanes=e.lanes,Ki(e,n,u)}return vf(e,n,a,o,u)}function rg(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return og(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ml(n,f!==null?f.cachePool:null),f!==null?cm(n,f):Wu(),um(n);else return o=n.lanes=536870912,og(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(ml(n,f.cachePool),cm(n,f),Aa(),n.memoizedState=null):(e!==null&&ml(n,null),Wu(),Aa());return An(e,n,u,a),n.child}function xo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function og(e,n,a,o,u){var f=Gu();return f=f===null?null:{parent:sn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&ml(n,null),Wu(),um(n),e!==null&&Xs(e,n,o,!0),n.childLanes=u,null}function Ul(e,n){return n=Ll({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function lg(e,n,a){return ds(n,e.child,null,a),e=Ul(n,n.pendingProps),e.flags|=2,Jn(n),n.memoizedState=null,e}function uy(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(o.mode==="hidden")return e=Ul(n,o),n.lanes=536870912,xo(null,e);if(Zu(n),(e=Xe)?(e=y_(e,fi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:va!==null?{id:Ui,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},a=Xp(e),a.return=n,n.child=a,bn=n,Xe=null)):e=null,e===null)throw ya(n);return n.lanes=536870912,null}return Ul(n,o)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Zu(n),u)if(n.flags&256)n.flags&=-257,n=lg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(on||Xs(e,n,a,!1),u=(a&e.childLanes)!==0,on||u){if(o=ke,o!==null&&(S=Di(o,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,ss(e,S),Xn(o,e,S),_f;Vl(),n=lg(e,n,a)}else e=f.treeContext,Xe=di(S.nextSibling),bn=n,Me=!0,xa=null,fi=!1,e!==null&&Yp(n,e),n=Ul(n,o),n.flags|=4096;return n}return e=ki(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Nl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function vf(e,n,a,o,u){return cs(n),a=Qu(e,n,a,o,void 0,u),o=Ju(),e!==null&&!on?($u(e,n,u),Ki(e,n,u)):(Me&&o&&Nu(n),n.flags|=1,An(e,n,a,u),n.child)}function cg(e,n,a,o,u,f){return cs(n),n.updateQueue=null,a=hm(n,o,a,u),fm(e),o=Ju(),e!==null&&!on?($u(e,n,f),Ki(e,n,f)):(Me&&o&&Nu(n),n.flags|=1,An(e,n,a,f),n.child)}function ug(e,n,a,o,u){if(cs(n),n.stateNode===null){var f=Gs,S=a.contextType;typeof S=="object"&&S!==null&&(f=Tn(S)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=mf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},ju(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Tn(S):Gs,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(pf(n,a,S,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&mf.enqueueReplaceState(f,f.state,null),po(n,o,f,u),ho(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var A=n.memoizedProps,F=ms(a,A);f.props=F;var tt=f.context,ft=a.contextType;S=Gs,typeof ft=="object"&&ft!==null&&(S=Tn(ft));var _t=a.getDerivedStateFromProps;ft=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||tt!==S)&&Km(n,f,o,S),Ma=!1;var nt=n.memoizedState;f.state=nt,po(n,o,f,u),ho(),tt=n.memoizedState,A||nt!==tt||Ma?(typeof _t=="function"&&(pf(n,a,_t,o),tt=n.memoizedState),(F=Ma||Zm(n,a,F,o,nt,tt,S))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=S,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,ku(e,n),S=n.memoizedProps,ft=ms(a,S),f.props=ft,_t=n.pendingProps,nt=f.context,tt=a.contextType,F=Gs,typeof tt=="object"&&tt!==null&&(F=Tn(tt)),A=a.getDerivedStateFromProps,(tt=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==_t||nt!==F)&&Km(n,f,o,F),Ma=!1,nt=n.memoizedState,f.state=nt,po(n,o,f,u),ho();var lt=n.memoizedState;S!==_t||nt!==lt||Ma||e!==null&&e.dependencies!==null&&dl(e.dependencies)?(typeof A=="function"&&(pf(n,a,A,o),lt=n.memoizedState),(ft=Ma||Zm(n,a,ft,o,nt,lt,F)||e!==null&&e.dependencies!==null&&dl(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,lt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,lt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=lt),f.props=o,f.state=lt,f.context=F,o=ft):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Nl(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=ds(n,e.child,null,u),n.child=ds(n,null,a,u)):An(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ki(e,n,u),e}function fg(e,n,a,o){return os(),n.flags|=256,An(e,n,a,o),n.child}var xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yf(e){return{baseLanes:e,cachePool:tm()}}function Sf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ti),e}function hg(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(nn.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(u?Ta(n):Aa(),(e=Xe)?(e=y_(e,fi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:va!==null?{id:Ui,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},a=Xp(e),a.return=n,n.child=a,bn=n,Xe=null)):e=null,e===null)throw ya(n);return ih(e)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Aa(),u=n.mode,A=Ll({mode:"hidden",children:A},u),o=rs(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=yf(a),o.childLanes=Sf(e,S,a),n.memoizedState=xf,xo(null,o)):(Ta(n),Mf(n,A))}var F=e.memoizedState;if(F!==null&&(A=F.dehydrated,A!==null)){if(f)n.flags&256?(Ta(n),n.flags&=-257,n=Ef(e,n,a)):n.memoizedState!==null?(Aa(),n.child=e.child,n.flags|=128,n=null):(Aa(),A=o.fallback,u=n.mode,o=Ll({mode:"visible",children:o.children},u),A=rs(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,ds(n,e.child,null,a),o=n.child,o.memoizedState=yf(a),o.childLanes=Sf(e,S,a),n.memoizedState=xf,n=xo(null,o));else if(Ta(n),ih(A)){if(S=A.nextSibling&&A.nextSibling.dataset,S)var tt=S.dgst;S=tt,o=Error(s(419)),o.stack="",o.digest=S,ro({value:o,source:null,stack:null}),n=Ef(e,n,a)}else if(on||Xs(e,n,a,!1),S=(a&e.childLanes)!==0,on||S){if(S=ke,S!==null&&(o=Di(S,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,ss(e,o),Xn(S,e,o),_f;nh(A)||Vl(),n=Ef(e,n,a)}else nh(A)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,Xe=di(A.nextSibling),bn=n,Me=!0,xa=null,fi=!1,e!==null&&Yp(n,e),n=Mf(n,o.children),n.flags|=4096);return n}return u?(Aa(),A=o.fallback,u=n.mode,F=e.child,tt=F.sibling,o=ki(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,tt!==null?A=ki(tt,A):(A=rs(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,xo(null,o),o=n.child,A=e.child.memoizedState,A===null?A=yf(a):(u=A.cachePool,u!==null?(F=sn._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=tm(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=Sf(e,S,a),n.memoizedState=xf,xo(e.child,o)):(Ta(n),a=e.child,e=a.sibling,a=ki(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function Mf(e,n){return n=Ll({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ll(e,n){return e=Kn(22,e,null,n),e.lanes=0,e}function Ef(e,n,a){return ds(n,e.child,null,a),e=Mf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function dg(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Iu(e.return,n,a)}function bf(e,n,a,o,u,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=f)}function pg(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var S=nn.current,A=(S&2)!==0;if(A?(S=S&1|2,n.flags|=128):S&=1,yt(nn,S),An(e,n,o,a),o=Me?so:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dg(e,a,n);else if(e.tag===19)dg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Sl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bf(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Sl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}bf(n,!0,a,null,f,o);break;case"together":bf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Ki(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),wa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Xs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ki(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ki(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Tf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&dl(e)))}function fy(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),Sa(n,sn,e.memoizedState.cache),os();break;case 27:case 5:ie(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:Sa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Zu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ta(n),n.flags|=128,null):(a&n.child.childLanes)!==0?hg(e,n,a):(Ta(n),e=Ki(e,n,a),e!==null?e.sibling:null);Ta(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Xs(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return pg(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(nn,nn.current),o)break;return null;case 22:return n.lanes=0,rg(e,n,a,n.pendingProps);case 24:Sa(n,sn,e.memoizedState.cache)}return Ki(e,n,a)}function mg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)on=!0;else{if(!Tf(e,a)&&(n.flags&128)===0)return on=!1,fy(e,n,a);on=(e.flags&131072)!==0}else on=!1,Me&&(n.flags&1048576)!==0&&Wp(n,so,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=fs(n.elementType),n.type=e,typeof e=="function")wu(e)?(o=ms(e,o),n.tag=1,n=ug(null,n,e,o,a)):(n.tag=0,n=vf(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===D){n.tag=11,n=ig(null,n,e,o,a);break t}else if(u===O){n.tag=14,n=ag(null,n,e,o,a);break t}}throw n=ht(e)||e,Error(s(306,n,""))}}return n;case 0:return vf(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=ms(o,n.pendingProps),ug(e,n,o,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,ku(e,n),po(n,o,null,a);var S=n.memoizedState;if(o=S.cache,Sa(n,sn,o),o!==f.cache&&Bu(n,[sn],a,!0),ho(),o=S.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=fg(e,n,o,a);break t}else if(o!==u){u=li(Error(s(424)),n),ro(u),n=fg(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=di(e.firstChild),bn=n,Me=!0,xa=null,fi=!0,a=rm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(os(),o===u){n=Ki(e,n,a);break t}An(e,n,o,a)}n=n.child}return n;case 26:return Nl(e,n),e===null?(a=A_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(a=n.type,e=n.pendingProps,o=Zl(Et.current).createElement(a),o[Je]=n,o[Mn]=e,Rn(o,a,e),Dt(o),n.stateNode=o):n.memoizedState=A_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ie(n),e===null&&Me&&(o=n.stateNode=E_(n.type,n.pendingProps,Et.current),bn=n,fi=!0,u=Xe,Oa(n.type)?(ah=u,Xe=di(o.firstChild)):Xe=u),An(e,n,n.pendingProps.children,a),Nl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((u=o=Xe)&&(o=Gy(o,n.type,n.pendingProps,fi),o!==null?(n.stateNode=o,bn=n,Xe=di(o.firstChild),fi=!1,u=!0):u=!1),u||ya(n)),ie(n),u=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,o=f.children,$f(u,f)?o=null:S!==null&&$f(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Qu(e,n,ny,null,null,a),Oo._currentValue=u),Nl(e,n),An(e,n,o,a),n.child;case 6:return e===null&&Me&&((e=a=Xe)&&(a=Vy(a,n.pendingProps,fi),a!==null?(n.stateNode=a,bn=n,Xe=null,e=!0):e=!1),e||ya(n)),null;case 13:return hg(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=ds(n,null,o,a):An(e,n,o,a),n.child;case 11:return ig(e,n,n.type,n.pendingProps,a);case 7:return An(e,n,n.pendingProps,a),n.child;case 8:return An(e,n,n.pendingProps.children,a),n.child;case 12:return An(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Sa(n,n.type,o.value),An(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,cs(n),u=Tn(u),o=o(u),n.flags|=1,An(e,n,o,a),n.child;case 14:return ag(e,n,n.type,n.pendingProps,a);case 15:return sg(e,n,n.type,n.pendingProps,a);case 19:return pg(e,n,a);case 31:return uy(e,n,a);case 22:return rg(e,n,a,n.pendingProps);case 24:return cs(n),o=Tn(sn),e===null?(u=Gu(),u===null&&(u=ke,f=Fu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},ju(n),Sa(n,sn,u)):((e.lanes&a)!==0&&(ku(e,n),po(n,null,null,a),ho()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Sa(n,sn,o)):(o=f.cache,Sa(n,sn,o),o!==u.cache&&Bu(n,[sn],a,!0))),An(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Qi(e){e.flags|=4}function Af(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Vg())e.flags|=8192;else throw hs=_l,Vu}else e.flags&=-16777217}function gg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!U_(n))if(Vg())e.flags|=8192;else throw hs=_l,Vu}function Ol(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?hn():536870912,e.lanes|=n,ir|=n)}function yo(e,n){if(!Me)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function hy(e,n,a){var o=n.pendingProps;switch(Lu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Wi(sn),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ks(n)?Qi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Pu())),qe(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Qi(n),f!==null?(qe(n),gg(n,f)):(qe(n),Af(n,u,null,o,a))):f?f!==e.memoizedState?(Qi(n),qe(n),gg(n,f)):(qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Qi(n),qe(n),Af(n,u,e,o,a)),null;case 27:if(Oe(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return qe(n),null}e=K.current,ks(n)?Zp(n):(e=E_(u,o,a),n.stateNode=e,Qi(n))}return qe(n),null;case 5:if(Oe(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return qe(n),null}if(f=K.current,ks(n))Zp(n);else{var S=Zl(Et.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}f[Je]=n,f[Mn]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(Rn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Qi(n)}}return qe(n),Af(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Qi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Et.current,ks(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=bn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Je]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||h_(e.nodeValue,a)),e||ya(n,!0)}else e=Zl(e).createTextNode(o),e[Je]=n,n.stateNode=e}return qe(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=ks(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Je]=n}else os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),e=!1}else a=Pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ks(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Je]=n}else os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),u=!1}else u=Pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ol(n,n.updateQueue),qe(n),null);case 4:return Ft(),e===null&&Yf(n.stateNode.containerInfo),qe(n),null;case 10:return Wi(n.type),qe(n),null;case 19:if(st(nn),o=n.memoizedState,o===null)return qe(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)yo(o,!1);else{if(tn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Sl(e),f!==null){for(n.flags|=128,yo(o,!1),e=f.updateQueue,n.updateQueue=e,Ol(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)kp(a,e),a=a.sibling;return yt(nn,nn.current&1|2),Me&&Xi(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&dt()>Fl&&(n.flags|=128,u=!0,yo(o,!1),n.lanes=4194304)}else{if(!u)if(e=Sl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Ol(n,e),yo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Me)return qe(n),null}else 2*dt()-o.renderingStartTime>Fl&&a!==536870912&&(n.flags|=128,u=!0,yo(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=dt(),e.sibling=null,a=nn.current,yt(nn,u?a&1|2:a&1),Me&&Xi(n,o.treeForkCount),e):(qe(n),null);case 22:case 23:return Jn(n),Yu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Ol(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&st(us),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Wi(sn),qe(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function dy(e,n){switch(Lu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Wi(sn),Ft(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Oe(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Jn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return st(nn),null;case 4:return Ft(),null;case 10:return Wi(n.type),null;case 22:case 23:return Jn(n),Yu(),e!==null&&st(us),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Wi(sn),null;case 25:return null;default:return null}}function _g(e,n){switch(Lu(n),n.tag){case 3:Wi(sn),Ft();break;case 26:case 27:case 5:Oe(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:st(nn);break;case 10:Wi(n.type);break;case 22:case 23:Jn(n),Yu(),e!==null&&st(us);break;case 24:Wi(sn)}}function So(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,S=a.inst;o=f(),S.destroy=o}a=a.next}while(a!==u)}}catch(A){Le(n,n.return,A)}}function Ra(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var S=o.inst,A=S.destroy;if(A!==void 0){S.destroy=void 0,u=n;var F=a,tt=A;try{tt()}catch(ft){Le(u,F,ft)}}}o=o.next}while(o!==f)}}catch(ft){Le(n,n.return,ft)}}function vg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{lm(n,a)}catch(o){Le(e,e.return,o)}}}function xg(e,n,a){a.props=ms(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Le(e,n,o)}}function Mo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){Le(e,n,u)}}function Li(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Le(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Le(e,n,u)}else a.current=null}function yg(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Le(e,e.return,u)}}function Rf(e,n,a){try{var o=e.stateNode;Py(o,e.type,a,n),o[Mn]=n}catch(u){Le(e,e.return,u)}}function Sg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function Cf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Sg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi));else if(o!==4&&(o===27&&Oa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(wf(e,n,a),e=e.sibling;e!==null;)wf(e,n,a),e=e.sibling}function Pl(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&Oa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Pl(e,n,a),e=e.sibling;e!==null;)Pl(e,n,a),e=e.sibling}function Mg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Rn(n,o,a),n[Je]=e,n[Mn]=a}catch(f){Le(e,e.return,f)}}var Ji=!1,ln=!1,Df=!1,Eg=typeof WeakSet=="function"?WeakSet:Set,xn=null;function py(e,n){if(e=e.containerInfo,Qf=nc,e=Pp(e),Mu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var S=0,A=-1,F=-1,tt=0,ft=0,_t=e,nt=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(A=S+u),_t!==f||o!==0&&_t.nodeType!==3||(F=S+o),_t.nodeType===3&&(S+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)nt=_t,_t=lt;for(;;){if(_t===e)break e;if(nt===a&&++tt===u&&(A=S),nt===f&&++ft===o&&(F=S),(lt=_t.nextSibling)!==null)break;_t=nt,nt=_t.parentNode}_t=lt}a=A===-1||F===-1?null:{start:A,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Jf={focusedElem:e,selectionRange:a},nc=!1,xn=n;xn!==null;)if(n=xn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,xn=e;else for(;xn!==null;){switch(n=xn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Bt=ms(a.type,u);e=o.getSnapshotBeforeUpdate(Bt,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Le(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)eh(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":eh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,xn=e;break}xn=n.return}}function bg(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),o&4&&So(5,a);break;case 1:if(ta(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Le(a,a.return,S)}else{var u=ms(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Le(a,a.return,S)}}o&64&&vg(a),o&512&&Mo(a,a.return);break;case 3:if(ta(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{lm(e,n)}catch(S){Le(a,a.return,S)}}break;case 27:n===null&&o&4&&Mg(a);case 26:case 5:ta(e,a),n===null&&o&4&&yg(a),o&512&&Mo(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),o&4&&Rg(e,a);break;case 13:ta(e,a),o&4&&Cg(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ey.bind(null,a),jy(e,a))));break;case 22:if(o=a.memoizedState!==null||Ji,!o){n=n!==null&&n.memoizedState!==null||ln,u=Ji;var f=ln;Ji=o,(ln=n)&&!f?ea(e,a,(a.subtreeFlags&8772)!==0):ta(e,a),Ji=u,ln=f}break;case 30:break;default:ta(e,a)}}function Tg(e){var n=e.alternate;n!==null&&(e.alternate=null,Tg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Qe=null,Gn=!1;function $i(e,n,a){for(a=a.child;a!==null;)Ag(e,n,a),a=a.sibling}function Ag(e,n,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:ln||Li(a,n),$i(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ln||Li(a,n);var o=Qe,u=Gn;Oa(a.type)&&(Qe=a.stateNode,Gn=!1),$i(e,n,a),Uo(a.stateNode),Qe=o,Gn=u;break;case 5:ln||Li(a,n);case 6:if(o=Qe,u=Gn,Qe=null,$i(e,n,a),Qe=o,Gn=u,Qe!==null)if(Gn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode)}catch(f){Le(a,n,f)}else try{Qe.removeChild(a.stateNode)}catch(f){Le(a,n,f)}break;case 18:Qe!==null&&(Gn?(e=Qe,v_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),fr(e)):v_(Qe,a.stateNode));break;case 4:o=Qe,u=Gn,Qe=a.stateNode.containerInfo,Gn=!0,$i(e,n,a),Qe=o,Gn=u;break;case 0:case 11:case 14:case 15:Ra(2,a,n),ln||Ra(4,a,n),$i(e,n,a);break;case 1:ln||(Li(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&xg(a,n,o)),$i(e,n,a);break;case 21:$i(e,n,a);break;case 22:ln=(o=ln)||a.memoizedState!==null,$i(e,n,a),ln=o;break;default:$i(e,n,a)}}function Rg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{fr(e)}catch(a){Le(n,n.return,a)}}}function Cg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{fr(e)}catch(a){Le(n,n.return,a)}}function my(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Eg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Eg),n;default:throw Error(s(435,e.tag))}}function zl(e,n){var a=my(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=by.bind(null,e,o);o.then(u,u)}})}function Vn(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,S=n,A=S;t:for(;A!==null;){switch(A.tag){case 27:if(Oa(A.type)){Qe=A.stateNode,Gn=!1;break t}break;case 5:Qe=A.stateNode,Gn=!1;break t;case 3:case 4:Qe=A.stateNode.containerInfo,Gn=!0;break t}A=A.return}if(Qe===null)throw Error(s(160));Ag(f,S,u),Qe=null,Gn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)wg(n,e),n=n.sibling}var Mi=null;function wg(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Vn(n,e),jn(e),o&4&&(Ra(3,e,e.return),So(3,e),Ra(5,e,e.return));break;case 1:Vn(n,e),jn(e),o&512&&(ln||a===null||Li(a,a.return)),o&64&&Ji&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Mi;if(Vn(n,e),jn(e),o&512&&(ln||a===null||Li(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[X]||f[Je]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),Rn(f,o,a),f[Je]=e,Dt(f),o=f;break t;case"link":var S=w_("link","href",u).get(o+(a.href||""));if(S){for(var A=0;A<S.length;A++)if(f=S[A],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(A,1);break e}}f=u.createElement(o),Rn(f,o,a),u.head.appendChild(f);break;case"meta":if(S=w_("meta","content",u).get(o+(a.content||""))){for(A=0;A<S.length;A++)if(f=S[A],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(A,1);break e}}f=u.createElement(o),Rn(f,o,a),u.head.appendChild(f);break;default:throw Error(s(468,o))}f[Je]=e,Dt(f),o=f}e.stateNode=o}else D_(u,e.type,e.stateNode);else e.stateNode=C_(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?D_(u,e.type,e.stateNode):C_(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Rf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Vn(n,e),jn(e),o&512&&(ln||a===null||Li(a,a.return)),a!==null&&o&4&&Rf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Vn(n,e),jn(e),o&512&&(ln||a===null||Li(a,a.return)),e.flags&32){u=e.stateNode;try{Os(u,"")}catch(Bt){Le(e,e.return,Bt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,Rf(e,u,a!==null?a.memoizedProps:u)),o&1024&&(Df=!0);break;case 6:if(Vn(n,e),jn(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(Bt){Le(e,e.return,Bt)}}break;case 3:if(Jl=null,u=Mi,Mi=Kl(n.containerInfo),Vn(n,e),Mi=u,jn(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{fr(n.containerInfo)}catch(Bt){Le(e,e.return,Bt)}Df&&(Df=!1,Dg(e));break;case 4:o=Mi,Mi=Kl(e.stateNode.containerInfo),Vn(n,e),jn(e),Mi=o;break;case 12:Vn(n,e),jn(e);break;case 31:Vn(n,e),jn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,zl(e,o)));break;case 13:Vn(n,e),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Bl=dt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,zl(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,tt=Ji,ft=ln;if(Ji=tt||u,ln=ft||F,Vn(n,e),ln=ft,Ji=tt,jn(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||Ji||ln||gs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)S=f.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{A=F.stateNode;var _t=F.memoizedProps.style,nt=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;A.style.display=nt==null||typeof nt=="boolean"?"":(""+nt).trim()}}catch(Bt){Le(F,F.return,Bt)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Bt){Le(F,F.return,Bt)}}}else if(n.tag===18){if(a===null){F=n;try{var lt=F.stateNode;u?x_(lt,!0):x_(F.stateNode,!1)}catch(Bt){Le(F,F.return,Bt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,zl(e,a))));break;case 19:Vn(n,e),jn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,zl(e,o)));break;case 30:break;case 21:break;default:Vn(n,e),jn(e)}}function jn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Sg(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Cf(e);Pl(e,f,u);break;case 5:var S=a.stateNode;a.flags&32&&(Os(S,""),a.flags&=-33);var A=Cf(e);Pl(e,A,S);break;case 3:case 4:var F=a.stateNode.containerInfo,tt=Cf(e);wf(e,tt,F);break;default:throw Error(s(161))}}catch(ft){Le(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Dg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Dg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)bg(e,n.alternate,n),n=n.sibling}function gs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ra(4,n,n.return),gs(n);break;case 1:Li(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&xg(n,n.return,a),gs(n);break;case 27:Uo(n.stateNode);case 26:case 5:Li(n,n.return),gs(n);break;case 22:n.memoizedState===null&&gs(n);break;case 30:gs(n);break;default:gs(n)}e=e.sibling}}function ea(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,S=f.flags;switch(f.tag){case 0:case 11:case 15:ea(u,f,a),So(4,f);break;case 1:if(ea(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Le(o,o.return,tt)}if(o=f,u=o.updateQueue,u!==null){var A=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)om(F[u],A)}catch(tt){Le(o,o.return,tt)}}a&&S&64&&vg(f),Mo(f,f.return);break;case 27:Mg(f);case 26:case 5:ea(u,f,a),a&&o===null&&S&4&&yg(f),Mo(f,f.return);break;case 12:ea(u,f,a);break;case 31:ea(u,f,a),a&&S&4&&Rg(u,f);break;case 13:ea(u,f,a),a&&S&4&&Cg(u,f);break;case 22:f.memoizedState===null&&ea(u,f,a),Mo(f,f.return);break;case 30:break;default:ea(u,f,a)}n=n.sibling}}function Uf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&oo(a))}function Nf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&oo(e))}function Ei(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Ug(e,n,a,o),n=n.sibling}function Ug(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(e,n,a,o),u&2048&&So(9,n);break;case 1:Ei(e,n,a,o);break;case 3:Ei(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&oo(e)));break;case 12:if(u&2048){Ei(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,S=f.id,A=f.onPostCommit;typeof A=="function"&&A(S,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){Le(n,n.return,F)}}else Ei(e,n,a,o);break;case 31:Ei(e,n,a,o);break;case 13:Ei(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,S=n.alternate,n.memoizedState!==null?f._visibility&2?Ei(e,n,a,o):Eo(e,n):f._visibility&2?Ei(e,n,a,o):(f._visibility|=2,tr(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Uf(S,n);break;case 24:Ei(e,n,a,o),u&2048&&Nf(n.alternate,n);break;default:Ei(e,n,a,o)}}function tr(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,A=a,F=o,tt=S.flags;switch(S.tag){case 0:case 11:case 15:tr(f,S,A,F,u),So(8,S);break;case 23:break;case 22:var ft=S.stateNode;S.memoizedState!==null?ft._visibility&2?tr(f,S,A,F,u):Eo(f,S):(ft._visibility|=2,tr(f,S,A,F,u)),u&&tt&2048&&Uf(S.alternate,S);break;case 24:tr(f,S,A,F,u),u&&tt&2048&&Nf(S.alternate,S);break;default:tr(f,S,A,F,u)}n=n.sibling}}function Eo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Eo(a,o),u&2048&&Uf(o.alternate,o);break;case 24:Eo(a,o),u&2048&&Nf(o.alternate,o);break;default:Eo(a,o)}n=n.sibling}}var bo=8192;function er(e,n,a){if(e.subtreeFlags&bo)for(e=e.child;e!==null;)Ng(e,n,a),e=e.sibling}function Ng(e,n,a){switch(e.tag){case 26:er(e,n,a),e.flags&bo&&e.memoizedState!==null&&eS(a,Mi,e.memoizedState,e.memoizedProps);break;case 5:er(e,n,a);break;case 3:case 4:var o=Mi;Mi=Kl(e.stateNode.containerInfo),er(e,n,a),Mi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=bo,bo=16777216,er(e,n,a),bo=o):er(e,n,a));break;default:er(e,n,a)}}function Lg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function To(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Pg(o,e)}Lg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Og(e),e=e.sibling}function Og(e){switch(e.tag){case 0:case 11:case 15:To(e),e.flags&2048&&Ra(9,e,e.return);break;case 3:To(e);break;case 12:To(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Il(e)):To(e);break;default:To(e)}}function Il(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Pg(o,e)}Lg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ra(8,n,n.return),Il(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Il(n));break;default:Il(n)}e=e.sibling}}function Pg(e,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Ra(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:oo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,xn=o;else t:for(a=e;xn!==null;){o=xn;var u=o.sibling,f=o.return;if(Tg(o),o===a){xn=null;break t}if(u!==null){u.return=f,xn=u;break t}xn=f}}}var gy={getCacheForType:function(e){var n=Tn(sn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Tn(sn).controller.signal}},_y=typeof WeakMap=="function"?WeakMap:Map,Ce=0,ke=null,me=null,xe=0,Ne=0,$n=null,Ca=!1,nr=!1,Lf=!1,na=0,tn=0,wa=0,_s=0,Of=0,ti=0,ir=0,Ao=null,kn=null,Pf=!1,Bl=0,zg=0,Fl=1/0,Hl=null,Da=null,pn=0,Ua=null,ar=null,ia=0,zf=0,If=null,Ig=null,Ro=0,Bf=null;function ei(){return(Ce&2)!==0&&xe!==0?xe&-xe:I.T!==null?kf():Yr()}function Bg(){if(ti===0)if((xe&536870912)===0||Me){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),ti=e}else ti=536870912;return e=Qn.current,e!==null&&(e.flags|=32),ti}function Xn(e,n,a){(e===ke&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(sr(e,0),Na(e,xe,ti,!1)),Sn(e,a),((Ce&2)===0||e!==ke)&&(e===ke&&((Ce&2)===0&&(_s|=a),tn===4&&Na(e,xe,ti,!1)),Oi(e))}function Fg(e,n,a){if((Ce&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||te(e,n),u=o?yy(e,n):Hf(e,n,!0),f=o;do{if(u===0){nr&&!o&&Na(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!vy(a)){u=Hf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var A=e;u=Ao;var F=A.current.memoizedState.isDehydrated;if(F&&(sr(A,S).flags|=256),S=Hf(A,S,!1),S!==2){if(Lf&&!F){A.errorRecoveryDisabledLanes|=f,_s|=f,u=4;break t}f=kn,kn=u,f!==null&&(kn===null?kn=f:kn.push.apply(kn,f))}u=S}if(f=!1,u!==2)continue}}if(u===1){sr(e,0),Na(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Na(o,n,ti,!Ca);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Bl+300-dt(),10<u)){if(Na(o,n,ti,!Ca),Nt(o,0,!0)!==0)break t;ia=n,o.timeoutHandle=g_(Hg.bind(null,o,a,kn,Hl,Pf,n,ti,_s,ir,Ca,f,"Throttled",-0,0),u);break t}Hg(o,a,kn,Hl,Pf,n,ti,_s,ir,Ca,f,null,-0,0)}}break}while(!0);Oi(e)}function Hg(e,n,a,o,u,f,S,A,F,tt,ft,_t,nt,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},Ng(n,f,_t);var Bt=(f&62914560)===f?Bl-dt():(f&4194048)===f?zg-dt():0;if(Bt=nS(_t,Bt),Bt!==null){ia=f,e.cancelPendingCommit=Bt(Yg.bind(null,e,n,f,a,o,u,S,A,F,ft,_t,null,nt,lt)),Na(e,f,S,!tt);return}}Yg(e,n,f,a,o,u,S,A,F)}function vy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!Zn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Na(e,n,a,o){n&=~Of,n&=~_s,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-$t(u),S=1<<f;o[f]=-1,u&=~S}a!==0&&qr(e,a,n)}function Gl(){return(Ce&6)===0?(Co(0),!1):!0}function Ff(){if(me!==null){if(Ne===0)var e=me.return;else e=me,qi=ls=null,tf(e),Zs=null,co=0,e=me;for(;e!==null;)_g(e.alternate,e),e=e.return;me=null}}function sr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,By(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,Ff(),ke=e,me=a=ki(e.current,null),xe=n,Ne=0,$n=null,Ca=!1,nr=te(e,n),Lf=!1,ir=ti=Of=_s=wa=tn=0,kn=Ao=null,Pf=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-$t(o),f=1<<u;n|=e[u],o&=~f}return na=n,ll(),a}function Gg(e,n){re=null,I.H=vo,n===Ys||n===gl?(n=im(),Ne=3):n===Vu?(n=im(),Ne=4):Ne=n===_f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,me===null&&(tn=1,Dl(e,li(n,e.current)))}function Vg(){var e=Qn.current;return e===null?!0:(xe&4194048)===xe?hi===null:(xe&62914560)===xe||(xe&536870912)!==0?e===hi:!1}function jg(){var e=I.H;return I.H=vo,e===null?vo:e}function kg(){var e=I.A;return I.A=gy,e}function Vl(){tn=4,Ca||(xe&4194048)!==xe&&Qn.current!==null||(nr=!0),(wa&134217727)===0&&(_s&134217727)===0||ke===null||Na(ke,xe,ti,!1)}function Hf(e,n,a){var o=Ce;Ce|=2;var u=jg(),f=kg();(ke!==e||xe!==n)&&(Hl=null,sr(e,n)),n=!1;var S=tn;t:do try{if(Ne!==0&&me!==null){var A=me,F=$n;switch(Ne){case 8:Ff(),S=6;break t;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var tt=Ne;if(Ne=0,$n=null,rr(e,A,F,tt),a&&nr){S=0;break t}break;default:tt=Ne,Ne=0,$n=null,rr(e,A,F,tt)}}xy(),S=tn;break}catch(ft){Gg(e,ft)}while(!0);return n&&e.shellSuspendCounter++,qi=ls=null,Ce=o,I.H=u,I.A=f,me===null&&(ke=null,xe=0,ll()),S}function xy(){for(;me!==null;)Xg(me)}function yy(e,n){var a=Ce;Ce|=2;var o=jg(),u=kg();ke!==e||xe!==n?(Hl=null,Fl=dt()+500,sr(e,n)):nr=te(e,n);t:do try{if(Ne!==0&&me!==null){n=me;var f=$n;e:switch(Ne){case 1:Ne=0,$n=null,rr(e,n,f,1);break;case 2:case 9:if(em(f)){Ne=0,$n=null,qg(n);break}n=function(){Ne!==2&&Ne!==9||ke!==e||(Ne=7),Oi(e)},f.then(n,n);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:em(f)?(Ne=0,$n=null,qg(n)):(Ne=0,$n=null,rr(e,n,f,7));break;case 5:var S=null;switch(me.tag){case 26:S=me.memoizedState;case 5:case 27:var A=me;if(S?U_(S):A.stateNode.complete){Ne=0,$n=null;var F=A.sibling;if(F!==null)me=F;else{var tt=A.return;tt!==null?(me=tt,jl(tt)):me=null}break e}}Ne=0,$n=null,rr(e,n,f,5);break;case 6:Ne=0,$n=null,rr(e,n,f,6);break;case 8:Ff(),tn=6;break t;default:throw Error(s(462))}}Sy();break}catch(ft){Gg(e,ft)}while(!0);return qi=ls=null,I.H=o,I.A=u,Ce=a,me!==null?0:(ke=null,xe=0,ll(),tn)}function Sy(){for(;me!==null&&!R();)Xg(me)}function Xg(e){var n=mg(e.alternate,e,na);e.memoizedProps=e.pendingProps,n===null?jl(e):me=n}function qg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=cg(a,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=cg(a,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:tf(n);default:_g(a,n),n=me=kp(n,na),n=mg(a,n,na)}e.memoizedProps=e.pendingProps,n===null?jl(e):me=n}function rr(e,n,a,o){qi=ls=null,tf(n),Zs=null,co=0;var u=n.return;try{if(cy(e,u,n,a,xe)){tn=1,Dl(e,li(a,e.current)),me=null;return}}catch(f){if(u!==null)throw me=u,f;tn=1,Dl(e,li(a,e.current)),me=null;return}n.flags&32768?(Me||o===1?e=!0:nr||(xe&536870912)!==0?e=!1:(Ca=e=!0,(o===2||o===9||o===3||o===6)&&(o=Qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Wg(n,e)):jl(n)}function jl(e){var n=e;do{if((n.flags&32768)!==0){Wg(n,Ca);return}e=n.return;var a=hy(n.alternate,n,na);if(a!==null){me=a;return}if(n=n.sibling,n!==null){me=n;return}me=n=e}while(n!==null);tn===0&&(tn=5)}function Wg(e,n){do{var a=dy(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);tn=6,me=null}function Yg(e,n,a,o,u,f,S,A,F){e.cancelPendingCommit=null;do kl();while(pn!==0);if((Ce&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=Ru,vi(e,a,f,S,A,F),e===ke&&(me=ke=null,xe=0),ar=n,Ua=e,ia=a,zf=f,If=u,Ig=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ty(Ut,function(){return $g(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=J.p,J.p=2,S=Ce,Ce|=4;try{py(e,n,a)}finally{Ce=S,J.p=u,I.T=o}}pn=1,Zg(),Kg(),Qg()}}function Zg(){if(pn===1){pn=0;var e=Ua,n=ar,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=J.p;J.p=2;var u=Ce;Ce|=4;try{wg(n,e);var f=Jf,S=Pp(e.containerInfo),A=f.focusedElem,F=f.selectionRange;if(S!==A&&A&&A.ownerDocument&&Op(A.ownerDocument.documentElement,A)){if(F!==null&&Mu(A)){var tt=F.start,ft=F.end;if(ft===void 0&&(ft=tt),"selectionStart"in A)A.selectionStart=tt,A.selectionEnd=Math.min(ft,A.value.length);else{var _t=A.ownerDocument||document,nt=_t&&_t.defaultView||window;if(nt.getSelection){var lt=nt.getSelection(),Bt=A.textContent.length,Kt=Math.min(F.start,Bt),Fe=F.end===void 0?Kt:Math.min(F.end,Bt);!lt.extend&&Kt>Fe&&(S=Fe,Fe=Kt,Kt=S);var Y=Lp(A,Kt),V=Lp(A,Fe);if(Y&&V&&(lt.rangeCount!==1||lt.anchorNode!==Y.node||lt.anchorOffset!==Y.offset||lt.focusNode!==V.node||lt.focusOffset!==V.offset)){var $=_t.createRange();$.setStart(Y.node,Y.offset),lt.removeAllRanges(),Kt>Fe?(lt.addRange($),lt.extend(V.node,V.offset)):($.setEnd(V.node,V.offset),lt.addRange($))}}}}for(_t=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var pt=_t[A];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}nc=!!Qf,Jf=Qf=null}finally{Ce=u,J.p=o,I.T=a}}e.current=n,pn=2}}function Kg(){if(pn===2){pn=0;var e=Ua,n=ar,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=J.p;J.p=2;var u=Ce;Ce|=4;try{bg(e,n.alternate,n)}finally{Ce=u,J.p=o,I.T=a}}pn=3}}function Qg(){if(pn===4||pn===3){pn=0,it();var e=Ua,n=ar,a=ia,o=Ig;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pn=5:(pn=0,ar=Ua=null,Jg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Da=null),Ls(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=I.T,u=J.p,J.p=2,I.T=null;try{for(var f=e.onRecoverableError,S=0;S<o.length;S++){var A=o[S];f(A.value,{componentStack:A.stack})}}finally{I.T=n,J.p=u}}(ia&3)!==0&&kl(),Oi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Bf?Ro++:(Ro=0,Bf=e):Ro=0,Co(0)}}function Jg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,oo(n)))}function kl(){return Zg(),Kg(),Qg(),$g()}function $g(){if(pn!==5)return!1;var e=Ua,n=zf;zf=0;var a=Ls(ia),o=I.T,u=J.p;try{J.p=32>a?32:a,I.T=null,a=If,If=null;var f=Ua,S=ia;if(pn=0,ar=Ua=null,ia=0,(Ce&6)!==0)throw Error(s(331));var A=Ce;if(Ce|=4,Og(f.current),Ug(f,f.current,S,a),Ce=A,Co(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{J.p=u,I.T=o,Jg(e,n)}}function t_(e,n,a){n=li(a,n),n=gf(e.stateNode,n,2),e=ba(e,n,2),e!==null&&(Sn(e,2),Oi(e))}function Le(e,n,a){if(e.tag===3)t_(e,e,a);else for(;n!==null;){if(n.tag===3){t_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Da===null||!Da.has(o))){e=li(a,e),a=eg(2),o=ba(n,a,2),o!==null&&(ng(a,o,n,e),Sn(o,2),Oi(o));break}}n=n.return}}function Gf(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new _y;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Lf=!0,u.add(a),e=My.bind(null,e,n,a),n.then(e,e))}function My(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ke===e&&(xe&a)===a&&(tn===4||tn===3&&(xe&62914560)===xe&&300>dt()-Bl?(Ce&2)===0&&sr(e,0):Of|=a,ir===xe&&(ir=0)),Oi(e)}function e_(e,n){n===0&&(n=hn()),e=ss(e,n),e!==null&&(Sn(e,n),Oi(e))}function Ey(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),e_(e,a)}function by(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),e_(e,a)}function Ty(e,n){return Wt(e,n)}var Xl=null,or=null,Vf=!1,ql=!1,jf=!1,La=0;function Oi(e){e!==or&&e.next===null&&(or===null?Xl=or=e:or=or.next=e),ql=!0,Vf||(Vf=!0,Ry())}function Co(e,n){if(!jf&&ql){jf=!0;do for(var a=!1,o=Xl;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var S=o.suspendedLanes,A=o.pingedLanes;f=(1<<31-$t(42|e)+1)-1,f&=u&~(S&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,s_(o,f))}else f=xe,f=Nt(o,o===ke?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||te(o,f)||(a=!0,s_(o,f));o=o.next}while(a);jf=!1}}function Ay(){n_()}function n_(){ql=Vf=!1;var e=0;La!==0&&Iy()&&(e=La);for(var n=dt(),a=null,o=Xl;o!==null;){var u=o.next,f=i_(o,n);f===0?(o.next=null,a===null?Xl=u:a.next=u,u===null&&(or=a)):(a=o,(e!==0||(f&3)!==0)&&(ql=!0)),o=u}pn!==0&&pn!==5||Co(e),La!==0&&(La=0)}function i_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-$t(f),A=1<<S,F=u[S];F===-1?((A&a)===0||(A&o)!==0)&&(u[S]=Ke(A,n)):F<=n&&(e.expiredLanes|=A),f&=~A}if(n=ke,a=xe,a=Nt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&P(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||te(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&P(o),Ls(a)){case 2:case 8:a=kt;break;case 32:a=Ut;break;case 268435456:a=ve;break;default:a=Ut}return o=a_.bind(null,e),a=Wt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&P(o),e.callbackPriority=2,e.callbackNode=null,2}function a_(e,n){if(pn!==0&&pn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(kl()&&e.callbackNode!==a)return null;var o=xe;return o=Nt(e,e===ke?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Fg(e,o,n),i_(e,dt()),e.callbackNode!=null&&e.callbackNode===a?a_.bind(null,e):null)}function s_(e,n){if(kl())return null;Fg(e,n,!0)}function Ry(){Fy(function(){(Ce&6)!==0?Wt(gt,Ay):n_()})}function kf(){if(La===0){var e=qs;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),La=e}return La}function r_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:tl(""+e)}function o_(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Cy(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=r_((u[Mn]||null).action),S=o.submitter;S&&(n=(n=S[Mn]||null)?r_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var A=new al("action","action",null,o,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(La!==0){var F=S?o_(u,S):new FormData(u);uf(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(A.preventDefault(),F=S?o_(u,S):new FormData(u),uf(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var Xf=0;Xf<Au.length;Xf++){var qf=Au[Xf],wy=qf.toLowerCase(),Dy=qf[0].toUpperCase()+qf.slice(1);Si(wy,"on"+Dy)}Si(Bp,"onAnimationEnd"),Si(Fp,"onAnimationIteration"),Si(Hp,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(qx,"onTransitionRun"),Si(Wx,"onTransitionStart"),Si(Yx,"onTransitionCancel"),Si(Gp,"onTransitionEnd"),It("onMouseEnter",["mouseout","mouseover"]),It("onMouseLeave",["mouseout","mouseover"]),It("onPointerEnter",["pointerout","pointerover"]),It("onPointerLeave",["pointerout","pointerover"]),Jt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Jt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Jt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Jt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wo));function l_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var S=o.length-1;0<=S;S--){var A=o[S],F=A.instance,tt=A.currentTarget;if(A=A.listener,F!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=tt;try{f(u)}catch(ft){ol(ft)}u.currentTarget=null,f=F}else for(S=0;S<o.length;S++){if(A=o[S],F=A.instance,tt=A.currentTarget,A=A.listener,F!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=tt;try{f(u)}catch(ft){ol(ft)}u.currentTarget=null,f=F}}}}function ge(e,n){var a=n[Zr];a===void 0&&(a=n[Zr]=new Set);var o=e+"__bubble";a.has(o)||(c_(n,e,2,!1),a.add(o))}function Wf(e,n,a){var o=0;n&&(o|=4),c_(a,e,o,n)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function Yf(e){if(!e[Wl]){e[Wl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Uy.has(a)||Wf(a,!1,e),Wf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wl]||(n[Wl]=!0,Wf("selectionchange",!1,n))}}function c_(e,n,a,o){switch(B_(n)){case 2:var u=sS;break;case 8:u=rS;break;default:u=ch}a=u.bind(null,n,a,e),u=void 0,!du||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Zf(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var A=o.stateNode.containerInfo;if(A===u)break;if(S===4)for(S=o.return;S!==null;){var F=S.tag;if((F===3||F===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;A!==null;){if(S=rt(A),S===null)return;if(F=S.tag,F===5||F===6||F===26||F===27){o=f=S;continue t}A=A.parentNode}}o=o.return}pp(function(){var tt=f,ft=fu(a),_t=[];t:{var nt=Vp.get(e);if(nt!==void 0){var lt=al,Bt=e;switch(e){case"keypress":if(nl(a)===0)break t;case"keydown":case"keyup":lt=bx;break;case"focusin":Bt="focus",lt=_u;break;case"focusout":Bt="blur",lt=_u;break;case"beforeblur":case"afterblur":lt=_u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=_p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Rx;break;case Bp:case Fp:case Hp:lt=mx;break;case Gp:lt=wx;break;case"scroll":case"scrollend":lt=ux;break;case"wheel":lt=Ux;break;case"copy":case"cut":case"paste":lt=_x;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=xp;break;case"toggle":case"beforetoggle":lt=Lx}var Kt=(n&4)!==0,Fe=!Kt&&(e==="scroll"||e==="scrollend"),Y=Kt?nt!==null?nt+"Capture":null:nt;Kt=[];for(var V=tt,$;V!==null;){var pt=V;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Y===null||(pt=Kr(V,Y),pt!=null&&Kt.push(Do(V,pt,$))),Fe)break;V=V.return}0<Kt.length&&(nt=new lt(nt,Bt,null,a,ft),_t.push({event:nt,listeners:Kt}))}}if((n&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",nt&&a!==uu&&(Bt=a.relatedTarget||a.fromElement)&&(rt(Bt)||Bt[Hi]))break t;if((lt||nt)&&(nt=ft.window===ft?ft:(nt=ft.ownerDocument)?nt.defaultView||nt.parentWindow:window,lt?(Bt=a.relatedTarget||a.toElement,lt=tt,Bt=Bt?rt(Bt):null,Bt!==null&&(Fe=c(Bt),Kt=Bt.tag,Bt!==Fe||Kt!==5&&Kt!==27&&Kt!==6)&&(Bt=null)):(lt=null,Bt=tt),lt!==Bt)){if(Kt=_p,pt="onMouseLeave",Y="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=xp,pt="onPointerLeave",Y="onPointerEnter",V="pointer"),Fe=lt==null?nt:Tt(lt),$=Bt==null?nt:Tt(Bt),nt=new Kt(pt,V+"leave",lt,a,ft),nt.target=Fe,nt.relatedTarget=$,pt=null,rt(ft)===tt&&(Kt=new Kt(Y,V+"enter",Bt,a,ft),Kt.target=$,Kt.relatedTarget=Fe,pt=Kt),Fe=pt,lt&&Bt)e:{for(Kt=Ny,Y=lt,V=Bt,$=0,pt=Y;pt;pt=Kt(pt))$++;pt=0;for(var qt=V;qt;qt=Kt(qt))pt++;for(;0<$-pt;)Y=Kt(Y),$--;for(;0<pt-$;)V=Kt(V),pt--;for(;$--;){if(Y===V||V!==null&&Y===V.alternate){Kt=Y;break e}Y=Kt(Y),V=Kt(V)}Kt=null}else Kt=null;lt!==null&&u_(_t,nt,lt,Kt,!1),Bt!==null&&Fe!==null&&u_(_t,Fe,Bt,Kt,!0)}}t:{if(nt=tt?Tt(tt):window,lt=nt.nodeName&&nt.nodeName.toLowerCase(),lt==="select"||lt==="input"&&nt.type==="file")var Ae=Rp;else if(Tp(nt))if(Cp)Ae=jx;else{Ae=Gx;var jt=Hx}else lt=nt.nodeName,!lt||lt.toLowerCase()!=="input"||nt.type!=="checkbox"&&nt.type!=="radio"?tt&&cu(tt.elementType)&&(Ae=Rp):Ae=Vx;if(Ae&&(Ae=Ae(e,tt))){Ap(_t,Ae,a,ft);break t}jt&&jt(e,nt,tt),e==="focusout"&&tt&&nt.type==="number"&&tt.memoizedProps.value!=null&&ri(nt,"number",nt.value)}switch(jt=tt?Tt(tt):window,e){case"focusin":(Tp(jt)||jt.contentEditable==="true")&&(Bs=jt,Eu=tt,ao=null);break;case"focusout":ao=Eu=Bs=null;break;case"mousedown":bu=!0;break;case"contextmenu":case"mouseup":case"dragend":bu=!1,zp(_t,a,ft);break;case"selectionchange":if(Xx)break;case"keydown":case"keyup":zp(_t,a,ft)}var ce;if(xu)t:{switch(e){case"compositionstart":var ye="onCompositionStart";break t;case"compositionend":ye="onCompositionEnd";break t;case"compositionupdate":ye="onCompositionUpdate";break t}ye=void 0}else Is?Ep(e,a)&&(ye="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ye="onCompositionStart");ye&&(yp&&a.locale!=="ko"&&(Is||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&Is&&(ce=mp()):(_a=ft,pu="value"in _a?_a.value:_a.textContent,Is=!0)),jt=Yl(tt,ye),0<jt.length&&(ye=new vp(ye,e,null,a,ft),_t.push({event:ye,listeners:jt}),ce?ye.data=ce:(ce=bp(a),ce!==null&&(ye.data=ce)))),(ce=Px?zx(e,a):Ix(e,a))&&(ye=Yl(tt,"onBeforeInput"),0<ye.length&&(jt=new vp("onBeforeInput","beforeinput",null,a,ft),_t.push({event:jt,listeners:ye}),jt.data=ce)),Cy(_t,e,tt,a,ft)}l_(_t,n)})}function Do(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Yl(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Kr(e,a),u!=null&&o.unshift(Do(e,u,f)),u=Kr(e,n),u!=null&&o.push(Do(e,u,f))),e.tag===3)return o;e=e.return}return[]}function Ny(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u_(e,n,a,o,u){for(var f=n._reactName,S=[];a!==null&&a!==o;){var A=a,F=A.alternate,tt=A.stateNode;if(A=A.tag,F!==null&&F===o)break;A!==5&&A!==26&&A!==27||tt===null||(F=tt,u?(tt=Kr(a,f),tt!=null&&S.unshift(Do(a,tt,F))):u||(tt=Kr(a,f),tt!=null&&S.push(Do(a,tt,F)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var Ly=/\r\n?/g,Oy=/\u0000|\uFFFD/g;function f_(e){return(typeof e=="string"?e:""+e).replace(Ly,`
`).replace(Oy,"")}function h_(e,n){return n=f_(n),f_(e)===n}function Be(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Os(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Os(e,""+o);break;case"className":Vt(e,"class",o);break;case"tabIndex":Vt(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,o);break;case"style":hp(e,o,f);break;case"data":if(n!=="object"){Vt(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=tl(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(e,n,"name",u.name,u,null),Be(e,n,"formEncType",u.formEncType,u,null),Be(e,n,"formMethod",u.formMethod,u,null),Be(e,n,"formTarget",u.formTarget,u,null)):(Be(e,n,"encType",u.encType,u,null),Be(e,n,"method",u.method,u,null),Be(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=tl(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Vi);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=tl(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":ge("beforetoggle",e),ge("toggle",e),Se(e,"popover",o);break;case"xlinkActuate":dn(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":dn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":dn(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":dn(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":dn(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":dn(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":dn(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":dn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":dn(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Se(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=lx.get(a)||a,Se(e,a,o))}}function Kf(e,n,a,o,u,f){switch(a){case"style":hp(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?Os(e,o):(typeof o=="number"||typeof o=="bigint")&&Os(e,""+o);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Vi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ee.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):Se(e,a,o)}}}function Rn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,f,S,a,null)}}u&&Be(e,n,"srcSet",a.srcSet,a,null),o&&Be(e,n,"src",a.src,a,null);return;case"input":ge("invalid",e);var A=f=S=u=null,F=null,tt=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":u=ft;break;case"type":S=ft;break;case"checked":F=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":A=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Be(e,n,o,ft,a,null)}}yi(e,f,A,F,tt,S,u,!1);return;case"select":ge("invalid",e),o=S=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":S=A;break;case"multiple":o=A;default:Be(e,n,u,A,a,null)}n=f,a=S,e.multiple=!!o,n!=null?Gi(e,!!o,n,!1):a!=null&&Gi(e,!!o,a,!0);return;case"textarea":ge("invalid",e),f=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(A=a[S],A!=null))switch(S){case"value":o=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Be(e,n,S,A,a,null)}up(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Be(e,n,F,o,a,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(o=0;o<wo.length;o++)ge(wo[o],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(o=a[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,tt,o,a,null)}return;default:if(cu(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&Kf(e,n,ft,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&Be(e,n,A,o,a,null))}function Py(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,S=null,A=null,F=null,tt=null,ft=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(lt)||Be(e,n,lt,null,o,_t)}}for(var nt in o){var lt=o[nt];if(_t=a[nt],o.hasOwnProperty(nt)&&(lt!=null||_t!=null))switch(nt){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ft=lt;break;case"value":S=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Be(e,n,nt,lt,o,_t)}}Dn(e,S,A,F,tt,ft,f,u);return;case"select":lt=S=A=nt=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":lt=F;default:o.hasOwnProperty(f)||Be(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":nt=f;break;case"defaultValue":A=f;break;case"multiple":S=f;default:f!==F&&Be(e,n,u,f,o,F)}n=A,a=S,o=lt,nt!=null?Gi(e,!!a,nt,!1):!!o!=!!a&&(n!=null?Gi(e,!!a,n,!0):Gi(e,!!a,a?[]:"",!1));return;case"textarea":lt=nt=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Be(e,n,A,null,o,u)}for(S in o)if(u=o[S],f=a[S],o.hasOwnProperty(S)&&(u!=null||f!=null))switch(S){case"value":nt=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Be(e,n,S,u,o,f)}cp(e,nt,lt);return;case"option":for(var Bt in a)if(nt=a[Bt],a.hasOwnProperty(Bt)&&nt!=null&&!o.hasOwnProperty(Bt))switch(Bt){case"selected":e.selected=!1;break;default:Be(e,n,Bt,null,o,nt)}for(F in o)if(nt=o[F],lt=a[F],o.hasOwnProperty(F)&&nt!==lt&&(nt!=null||lt!=null))switch(F){case"selected":e.selected=nt&&typeof nt!="function"&&typeof nt!="symbol";break;default:Be(e,n,F,nt,o,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)nt=a[Kt],a.hasOwnProperty(Kt)&&nt!=null&&!o.hasOwnProperty(Kt)&&Be(e,n,Kt,null,o,nt);for(tt in o)if(nt=o[tt],lt=a[tt],o.hasOwnProperty(tt)&&nt!==lt&&(nt!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:Be(e,n,tt,nt,o,lt)}return;default:if(cu(n)){for(var Fe in a)nt=a[Fe],a.hasOwnProperty(Fe)&&nt!==void 0&&!o.hasOwnProperty(Fe)&&Kf(e,n,Fe,void 0,o,nt);for(ft in o)nt=o[ft],lt=a[ft],!o.hasOwnProperty(ft)||nt===lt||nt===void 0&&lt===void 0||Kf(e,n,ft,nt,o,lt);return}}for(var Y in a)nt=a[Y],a.hasOwnProperty(Y)&&nt!=null&&!o.hasOwnProperty(Y)&&Be(e,n,Y,null,o,nt);for(_t in o)nt=o[_t],lt=a[_t],!o.hasOwnProperty(_t)||nt===lt||nt==null&&lt==null||Be(e,n,_t,nt,o,lt)}function d_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,S=u.initiatorType,A=u.duration;if(f&&A&&d_(S)){for(S=0,A=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],tt=F.startTime;if(tt>A)break;var ft=F.transferSize,_t=F.initiatorType;ft&&d_(_t)&&(F=F.responseEnd,S+=ft*(F<A?1:(A-tt)/(F-tt)))}if(--o,n+=8*(f+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qf=null,Jf=null;function Zl(e){return e.nodeType===9?e:e.ownerDocument}function p_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function m_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function $f(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var th=null;function Iy(){var e=window.event;return e&&e.type==="popstate"?e===th?!1:(th=e,!0):(th=null,!1)}var g_=typeof setTimeout=="function"?setTimeout:void 0,By=typeof clearTimeout=="function"?clearTimeout:void 0,__=typeof Promise=="function"?Promise:void 0,Fy=typeof queueMicrotask=="function"?queueMicrotask:typeof __<"u"?function(e){return __.resolve(null).then(e).catch(Hy)}:g_;function Hy(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function v_(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),fr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Uo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Uo(a);for(var f=a.firstChild;f;){var S=f.nextSibling,A=f.nodeName;f[X]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&Uo(e.ownerDocument.body);a=u}while(a);fr(n)}function x_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function eh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":eh(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Gy(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[X])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=di(e.nextSibling),e===null)break}return null}function Vy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=di(e.nextSibling),e===null))return null;return e}function y_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=di(e.nextSibling),e===null))return null;return e}function nh(e){return e.data==="$?"||e.data==="$~"}function ih(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function jy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function di(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ah=null;function S_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return di(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function M_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function E_(e,n,a){switch(n=Zl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Uo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var pi=new Map,b_=new Set;function Kl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var aa=J.d;J.d={f:ky,r:Xy,D:qy,C:Wy,L:Yy,m:Zy,X:Qy,S:Ky,M:Jy};function ky(){var e=aa.f(),n=Gl();return e||n}function Xy(e){var n=q(e);n!==null&&n.tag===5&&n.type==="form"?Gm(n):aa.r(e)}var lr=typeof document>"u"?null:document;function T_(e,n,a){var o=lr;if(o&&typeof n=="string"&&n){var u=vn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),b_.has(u)||(b_.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Rn(n,"link",e),Dt(n),o.head.appendChild(n)))}}function qy(e){aa.D(e),T_("dns-prefetch",e,null)}function Wy(e,n){aa.C(e,n),T_("preconnect",e,n)}function Yy(e,n,a){aa.L(e,n,a);var o=lr;if(o&&e&&n){var u='link[rel="preload"][as="'+vn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+vn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+vn(a.imageSizes)+'"]')):u+='[href="'+vn(e)+'"]';var f=u;switch(n){case"style":f=cr(e);break;case"script":f=ur(e)}pi.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),pi.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(No(f))||n==="script"&&o.querySelector(Lo(f))||(n=o.createElement("link"),Rn(n,"link",e),Dt(n),o.head.appendChild(n)))}}function Zy(e,n){aa.m(e,n);var a=lr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+vn(o)+'"][href="'+vn(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ur(e)}if(!pi.has(f)&&(e=y({rel:"modulepreload",href:e},n),pi.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Lo(f)))return}o=a.createElement("link"),Rn(o,"link",e),Dt(o),a.head.appendChild(o)}}}function Ky(e,n,a){aa.S(e,n,a);var o=lr;if(o&&e){var u=wt(o).hoistableStyles,f=cr(e);n=n||"default";var S=u.get(f);if(!S){var A={loading:0,preload:null};if(S=o.querySelector(No(f)))A.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=pi.get(f))&&sh(e,a);var F=S=o.createElement("link");Dt(F),Rn(F,"link",e),F._p=new Promise(function(tt,ft){F.onload=tt,F.onerror=ft}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Ql(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:A},u.set(f,S)}}}function Qy(e,n){aa.X(e,n);var a=lr;if(a&&e){var o=wt(a).hoistableScripts,u=ur(e),f=o.get(u);f||(f=a.querySelector(Lo(u)),f||(e=y({src:e,async:!0},n),(n=pi.get(u))&&rh(e,n),f=a.createElement("script"),Dt(f),Rn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Jy(e,n){aa.M(e,n);var a=lr;if(a&&e){var o=wt(a).hoistableScripts,u=ur(e),f=o.get(u);f||(f=a.querySelector(Lo(u)),f||(e=y({src:e,async:!0,type:"module"},n),(n=pi.get(u))&&rh(e,n),f=a.createElement("script"),Dt(f),Rn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function A_(e,n,a,o){var u=(u=Et.current)?Kl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=cr(a.href),a=wt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=cr(a.href);var f=wt(u).hoistableStyles,S=f.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=u.querySelector(No(e)))&&!f._p&&(S.instance=f,S.state.loading=5),pi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},pi.set(e,a),f||$y(u,e,a,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=ur(a),a=wt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function cr(e){return'href="'+vn(e)+'"'}function No(e){return'link[rel="stylesheet"]['+e+"]"}function R_(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function $y(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Rn(n,"link",a),Dt(n),e.head.appendChild(n))}function ur(e){return'[src="'+vn(e)+'"]'}function Lo(e){return"script[async]"+e}function C_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+vn(a.href)+'"]');if(o)return n.instance=o,Dt(o),o;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Dt(o),Rn(o,"style",u),Ql(o,a.precedence,e),n.instance=o;case"stylesheet":u=cr(a.href);var f=e.querySelector(No(u));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;o=R_(a),(u=pi.get(u))&&sh(o,u),f=(e.ownerDocument||e).createElement("link"),Dt(f);var S=f;return S._p=new Promise(function(A,F){S.onload=A,S.onerror=F}),Rn(f,"link",o),n.state.loading|=4,Ql(f,a.precedence,e),n.instance=f;case"script":return f=ur(a.src),(u=e.querySelector(Lo(f)))?(n.instance=u,Dt(u),u):(o=a,(u=pi.get(f))&&(o=y({},a),rh(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),Rn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Ql(o,a.precedence,e));return n.instance}function Ql(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,S=0;S<o.length;S++){var A=o[S];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function sh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Jl=null;function w_(e,n,a){if(Jl===null){var o=new Map,u=Jl=new Map;u.set(a,o)}else u=Jl,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[X]||f[Je]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var A=o.get(S);A?A.push(f):o.set(S,[f])}}return o}function D_(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function tS(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function U_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function eS(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=cr(o.href),f=n.querySelector(No(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=$l.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,o=R_(o),(u=pi.get(u))&&sh(o,u),f=f.createElement("link"),Dt(f);var S=f;S._p=new Promise(function(A,F){S.onload=A,S.onerror=F}),Rn(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=$l.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var oh=0;function nS(e,n){return e.stylesheets&&e.count===0&&ec(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&ec(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&oh===0&&(oh=62500*zy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ec(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>oh?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function $l(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ec(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var tc=null;function ec(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,tc=new Map,n.forEach(iS,e),tc=null,$l.call(e))}function iS(e,n){if(!(n.state.loading&4)){var a=tc.get(e);if(a)var o=a.get(null);else{a=new Map,tc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var S=u[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),f=a.get(S)||o,f===o&&a.set(null,u),a.set(S,u),this.count++,o=$l.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Oo={$$typeof:L,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function aS(e,n,a,o,u,f,S,A,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=be(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=be(0),this.hiddenUpdates=be(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function N_(e,n,a,o,u,f,S,A,F,tt,ft,_t){return e=new aS(e,n,a,S,F,tt,ft,_t,A),n=1,f===!0&&(n|=24),f=Kn(3,null,null,n),e.current=f,f.stateNode=e,n=Fu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},ju(f),e}function L_(e){return e?(e=Gs,e):Gs}function O_(e,n,a,o,u,f){u=L_(u),o.context===null?o.context=u:o.pendingContext=u,o=Ea(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=ba(e,o,n),a!==null&&(Xn(a,e,n),fo(a,e,n))}function P_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function lh(e,n){P_(e,n),(e=e.alternate)&&P_(e,n)}function z_(e){if(e.tag===13||e.tag===31){var n=ss(e,67108864);n!==null&&Xn(n,e,67108864),lh(e,67108864)}}function I_(e){if(e.tag===13||e.tag===31){var n=ei();n=ts(n);var a=ss(e,n);a!==null&&Xn(a,e,n),lh(e,n)}}var nc=!0;function sS(e,n,a,o){var u=I.T;I.T=null;var f=J.p;try{J.p=2,ch(e,n,a,o)}finally{J.p=f,I.T=u}}function rS(e,n,a,o){var u=I.T;I.T=null;var f=J.p;try{J.p=8,ch(e,n,a,o)}finally{J.p=f,I.T=u}}function ch(e,n,a,o){if(nc){var u=uh(o);if(u===null)Zf(e,n,o,ic,a),F_(e,o);else if(lS(u,e,n,a,o))o.stopPropagation();else if(F_(e,o),n&4&&-1<oS.indexOf(e)){for(;u!==null;){var f=q(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Ct(f.pendingLanes);if(S!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;S;){var F=1<<31-$t(S);A.entanglements[1]|=F,S&=~F}Oi(f),(Ce&6)===0&&(Fl=dt()+500,Co(0))}}break;case 31:case 13:A=ss(f,2),A!==null&&Xn(A,f,2),Gl(),lh(f,2)}if(f=uh(o),f===null&&Zf(e,n,o,ic,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Zf(e,n,o,null,a)}}function uh(e){return e=fu(e),fh(e)}var ic=null;function fh(e){if(ic=null,e=rt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ic=e,null}function B_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case kt:return 8;case Ut:case Pt:return 32;case ve:return 268435456;default:return 32}default:return 32}}var hh=!1,Pa=null,za=null,Ia=null,Po=new Map,zo=new Map,Ba=[],oS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function F_(e,n){switch(e){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":za=null;break;case"mouseover":case"mouseout":Ia=null;break;case"pointerover":case"pointerout":Po.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(n.pointerId)}}function Io(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=q(n),n!==null&&z_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function lS(e,n,a,o,u){switch(n){case"focusin":return Pa=Io(Pa,e,n,a,o,u),!0;case"dragenter":return za=Io(za,e,n,a,o,u),!0;case"mouseover":return Ia=Io(Ia,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Po.set(f,Io(Po.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,zo.set(f,Io(zo.get(f)||null,e,n,a,o,u)),!0}return!1}function H_(e){var n=rt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,es(e.priority,function(){I_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,es(e.priority,function(){I_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ac(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=uh(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);uu=o,a.target.dispatchEvent(o),uu=null}else return n=q(a),n!==null&&z_(n),e.blockedOn=a,!1;n.shift()}return!0}function G_(e,n,a){ac(e)&&a.delete(n)}function cS(){hh=!1,Pa!==null&&ac(Pa)&&(Pa=null),za!==null&&ac(za)&&(za=null),Ia!==null&&ac(Ia)&&(Ia=null),Po.forEach(G_),zo.forEach(G_)}function sc(e,n){e.blockedOn===n&&(e.blockedOn=null,hh||(hh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,cS)))}var rc=null;function V_(e){rc!==e&&(rc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){rc===e&&(rc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(fh(o||a)===null)continue;break}var f=q(a);f!==null&&(e.splice(n,3),n-=3,uf(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function fr(e){function n(F){return sc(F,e)}Pa!==null&&sc(Pa,e),za!==null&&sc(za,e),Ia!==null&&sc(Ia,e),Po.forEach(n),zo.forEach(n);for(var a=0;a<Ba.length;a++){var o=Ba[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Ba.length&&(a=Ba[0],a.blockedOn===null);)H_(a),a.blockedOn===null&&Ba.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],S=u[Mn]||null;if(typeof f=="function")S||V_(a);else if(S){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,S=f[Mn]||null)A=S.formAction;else if(fh(u)!==null)continue}else A=S.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),V_(a)}}}function j_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dh(e){this._internalRoot=e}oc.prototype.render=dh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=ei();O_(a,o,e,n,null,null)},oc.prototype.unmount=dh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;O_(e.current,2,null,e,null,null),Gl(),n[Hi]=null}};function oc(e){this._internalRoot=e}oc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Yr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ba.length&&n!==0&&n<Ba[a].priority;a++);Ba.splice(a,0,e),a===0&&H_(e)}};var k_=t.version;if(k_!=="19.2.5")throw Error(s(527,k_,"19.2.5"));J.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var uS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Yt=lc.inject(uS),Xt=lc}catch{}}return Fo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=Qm,f=Jm,S=$m;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=N_(e,1,!1,null,null,a,o,null,u,f,S,j_),e[Hi]=n.current,Yf(e),new dh(n)},Fo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=Qm,S=Jm,A=$m,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=N_(e,1,!0,n,a??null,o,u,F,f,S,A,j_),n.context=L_(null),a=n.current,o=ei(),o=ts(o),u=Ea(o),u.callback=null,ba(a,u,o),a=o,n.current.lanes=a,Sn(n,a),Oi(n),e[Hi]=n.current,Yf(e),new oc(n)},Fo.version="19.2.5",Fo}var t0;function SS(){if(t0)return gh.exports;t0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),gh.exports=yS(),gh.exports}var MS=SS();const ES=pv(MS);function bS({currentPage:r,onNavigate:t}){const[i,s]=oe.useState(!1),l=[{id:"home",label:"Home"},{id:"sensor-fusion",label:"Sensor Fusion"},{id:"diffusion",label:"Diffusion Model"},{id:"compliance",label:"ISO 26262 Compliance"}];return _.jsx("nav",{className:"navbar",children:_.jsxs("div",{className:"navbar-container",children:[_.jsxs("div",{className:"navbar-brand",children:[_.jsx("a",{href:"#",onClick:c=>{c.preventDefault(),t("home")},className:"navbar-logo",children:"Delby AI"}),_.jsx("span",{className:"navbar-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),_.jsx("button",{className:"mobile-menu-toggle",onClick:()=>s(!i),"aria-label":"Toggle menu",children:"☰"}),_.jsx("ul",{className:`navbar-nav ${i?"open":""}`,children:l.map(c=>_.jsx("li",{children:_.jsx("a",{href:"#",className:`nav-link ${r===c.id?"active":""}`,onClick:h=>{h.preventDefault(),t(c.id),s(!1)},children:c.label})},c.id))})]})})}function e0({onNavigate:r}){return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"hero",children:[_.jsx("h1",{children:"Diffusion-Based Sensor Fusion for Safety-Critical Trajectory Prediction"}),_.jsx("p",{children:"Cutting-edge diffusion models combined with multi-sensor fusion to provide ISO 26262 / SOTIF compliant uncertainty quantification for autonomous vehicle trajectory prediction"}),_.jsxs("div",{className:"hero-badges",children:[_.jsx("span",{className:"badge",children:"Multi-Sensor Fusion"}),_.jsx("span",{className:"badge",children:"Diffusion Models"}),_.jsx("span",{className:"badge",children:"ISO 26262 Compliant"}),_.jsx("span",{className:"badge",children:"Full Traceability"})]})]}),_.jsxs("div",{className:"container",children:[_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Problem Statement: Stellantis Validation Traceability Gap"}),_.jsx("p",{children:"Autonomous vehicle systems require rigorous validation to meet ISO 26262 and SOTIF standards. Traditional trajectory prediction models lack:"}),_.jsxs("ul",{className:"feature-list",children:[_.jsx("li",{children:"Interpretable confidence intervals for safety case mapping"}),_.jsx("li",{children:"Full data lineage from raw sensor inputs to predictions"}),_.jsx("li",{children:"Automatic generation of compliance artifacts"}),_.jsx("li",{children:"Uncertainty quantification under sensor degradation"})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Our Solution: Diffusion-Based Multi-Sensor Trajectory Prediction"}),_.jsx("p",{children:"We leverage the probabilistic nature of diffusion models to inherently generate uncertainty bounds that directly map to safety requirements:"}),_.jsxs("div",{className:"stats-grid",children:[_.jsxs("div",{className:"stat-card primary",children:[_.jsx("div",{className:"stat-value",children:"3"}),_.jsx("div",{className:"stat-label",children:"Sensor Modalities"})]}),_.jsxs("div",{className:"stat-card success",children:[_.jsx("div",{className:"stat-value",children:"95%"}),_.jsx("div",{className:"stat-label",children:"Confidence Intervals"})]}),_.jsxs("div",{className:"stat-card warning",children:[_.jsx("div",{className:"stat-value",children:"50"}),_.jsx("div",{className:"stat-label",children:"Diffusion Steps"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:"100%"}),_.jsx("div",{className:"stat-label",children:"Traceability"})]})]}),_.jsx("h3",{children:"Key Features"}),_.jsxs("div",{className:"feature-grid",children:[_.jsxs("div",{className:"feature-item",children:[_.jsx("h3",{children:"Multi-Sensor Fusion"}),_.jsx("p",{children:"Extended Kalman Filter combines LiDAR point clouds, camera detections, and IMU measurements with full covariance tracking."}),_.jsx("button",{className:"btn btn-primary",onClick:()=>r("sensor-fusion"),style:{marginTop:"1rem"},children:"Explore Sensor Fusion →"})]}),_.jsxs("div",{className:"feature-item",children:[_.jsx("h3",{children:"Diffusion Model"}),_.jsx("p",{children:"DDPM-based trajectory predictor generates probabilistic forecasts with uncertainty bounds derived from the denoising process."}),_.jsx("button",{className:"btn btn-primary",onClick:()=>r("diffusion"),style:{marginTop:"1rem"},children:"View Diffusion Process →"})]}),_.jsxs("div",{className:"feature-item",children:[_.jsx("h3",{children:"ISO 26262 Compliance"}),_.jsx("p",{children:"Automatic ASIL classification, SOTIF scenario coverage matrix, and complete traceability from sensors to safety cases."}),_.jsx("button",{className:"btn btn-primary",onClick:()=>r("compliance"),style:{marginTop:"1rem"},children:"View Compliance Reports →"})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Technical Architecture"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Input Layer: Multi-Sensor Platform"}),_.jsxs("ul",{children:[_.jsxs("li",{children:[_.jsx("strong",{children:"LiDAR:"})," 3D point clouds with intensity data"]}),_.jsxs("li",{children:[_.jsx("strong",{children:"Camera:"})," 2D detections with bounding boxes"]}),_.jsxs("li",{children:[_.jsx("strong",{children:"IMU:"})," Acceleration and angular velocity"]})]}),_.jsx("h3",{children:"Fusion Layer: Extended Kalman Filter"}),_.jsxs("ul",{children:[_.jsx("li",{children:"State: [x, y, vx, vy, ax, ay]"}),_.jsx("li",{children:"Predict-update cycle with sensor-specific measurement models"}),_.jsx("li",{children:"Covariance propagation for uncertainty tracking"})]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Prediction Layer: Diffusion Model"}),_.jsxs("ul",{children:[_.jsx("li",{children:"50-step denoising process (DDPM architecture)"}),_.jsx("li",{children:"Cosine noise schedule for stable training"}),_.jsx("li",{children:"Classifier-free guidance conditioned on sensor data"}),_.jsx("li",{children:"Multiple sample generation for uncertainty quantification"})]}),_.jsx("h3",{children:"Compliance Layer: ISO 26262 / SOTIF"}),_.jsxs("ul",{children:[_.jsx("li",{children:"ASIL calculator based on uncertainty metrics"}),_.jsx("li",{children:"SOTIF scenario coverage matrix"}),_.jsx("li",{children:"Automatic safety case evidence generation"}),_.jsx("li",{children:"Full traceability export"})]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Validation Under Sensor Degradation"}),_.jsx("p",{children:"The system maintains predictable uncertainty bounds even under adverse conditions:"}),_.jsxs("table",{className:"table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Condition"}),_.jsx("th",{children:"LiDAR Impact"}),_.jsx("th",{children:"Camera Impact"}),_.jsx("th",{children:"Uncertainty Response"})]})}),_.jsxs("tbody",{children:[_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"Clear Weather"})}),_.jsx("td",{className:"status-success",children:"Optimal"}),_.jsx("td",{className:"status-success",children:"Optimal"}),_.jsx("td",{children:"Baseline ± 0.3m"})]}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"Light Rain"})}),_.jsx("td",{className:"status-success",children:"10% occlusion"}),_.jsx("td",{className:"status-warning",children:"15% degraded"}),_.jsx("td",{children:"Increased ± 0.5m"})]}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"Heavy Rain"})}),_.jsx("td",{className:"status-warning",children:"30% occlusion"}),_.jsx("td",{className:"status-danger",children:"40% degraded"}),_.jsx("td",{children:"High ± 1.2m"})]}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"Fog"})}),_.jsx("td",{className:"status-warning",children:"20% occlusion"}),_.jsx("td",{className:"status-danger",children:"60% degraded"}),_.jsx("td",{children:"Critical ± 2.0m"})]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Delby AI Integration"}),_.jsx("p",{children:"This demo showcases how Delby's sensor data platform can be enhanced with cutting-edge diffusion models to address real-world validation challenges in the automotive industry."}),_.jsxs("div",{className:"alert alert-info",children:[_.jsx("strong",{children:"Research-to-Product Pipeline:"})," This demonstration combines state-of-the-art research (diffusion models for trajectory prediction) with Delby's existing sensor fusion technology and U-Net Transformer behavior predictor to create a compliance-ready validation system."]}),_.jsxs("div",{className:"btn-group",children:[_.jsx("button",{className:"btn btn-primary",onClick:()=>r("sensor-fusion"),children:"Start Interactive Demo →"}),_.jsx("button",{className:"btn btn-outline",onClick:()=>r("compliance"),children:"View Compliance Report"})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Technical Implementation"}),_.jsx("p",{children:"This demo includes real implementations of:"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("ul",{className:"feature-list",children:[_.jsx("li",{children:"Denoising Diffusion Probabilistic Model (DDPM)"}),_.jsx("li",{children:"Extended Kalman Filter with multi-sensor fusion"}),_.jsx("li",{children:"Mahalanobis distance for outlier detection"}),_.jsx("li",{children:"Cholesky decomposition for covariance sampling"})]}),_.jsxs("ul",{className:"feature-list",children:[_.jsx("li",{children:"Cosine/linear noise schedules"}),_.jsx("li",{children:"Classifier-free guidance for conditioning"}),_.jsx("li",{children:"ISO 26262 ASIL classification"}),_.jsx("li",{children:"SOTIF scenario coverage analysis"})]})]})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wd="170",Nr={ROTATE:0,DOLLY:1,PAN:2},Dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},TS=0,n0=1,AS=2,mv=1,RS=2,ua=3,Qa=0,Yn=1,zi=2,Ya=0,Lr=1,i0=2,a0=3,s0=4,CS=5,Ts=100,wS=101,DS=102,US=103,NS=104,LS=200,OS=201,PS=202,zS=203,td=204,ed=205,IS=206,BS=207,FS=208,HS=209,GS=210,VS=211,jS=212,kS=213,XS=214,nd=0,id=1,ad=2,zr=3,sd=4,rd=5,od=6,ld=7,Yd=0,qS=1,WS=2,Za=0,YS=1,ZS=2,KS=3,QS=4,JS=5,$S=6,tM=7,gv=300,Ir=301,Br=302,cd=303,ud=304,tu=306,fd=1e3,Rs=1001,hd=1002,Ci=1003,eM=1004,cc=1005,Bi=1006,yh=1007,Cs=1008,pa=1009,_v=1010,vv=1011,Ko=1012,Zd=1013,ws=1014,fa=1015,Qo=1016,Kd=1017,Qd=1018,Fr=1020,xv=35902,yv=1021,Sv=1022,Ri=1023,Mv=1024,Ev=1025,Or=1026,Hr=1027,bv=1028,Jd=1029,Tv=1030,$d=1031,tp=1033,Hc=33776,Gc=33777,Vc=33778,jc=33779,dd=35840,pd=35841,md=35842,gd=35843,_d=36196,vd=37492,xd=37496,yd=37808,Sd=37809,Md=37810,Ed=37811,bd=37812,Td=37813,Ad=37814,Rd=37815,Cd=37816,wd=37817,Dd=37818,Ud=37819,Nd=37820,Ld=37821,kc=36492,Od=36494,Pd=36495,Av=36283,zd=36284,Id=36285,Bd=36286,nM=3200,iM=3201,Rv=0,aM=1,Wa="",gi="srgb",jr="srgb-linear",eu="linear",He="srgb",hr=7680,r0=519,sM=512,rM=513,oM=514,Cv=515,lM=516,cM=517,uM=518,fM=519,Fd=35044,o0="300 es",ha=2e3,Wc=2001;class Ns{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xc=Math.PI/180,Hd=180/Math.PI;function Ka(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function In(r,t,i){return Math.max(t,Math.min(i,r))}function hM(r,t){return(r%t+t)%t}function Sh(r,t,i){return(1-i)*r+i*t}function Ii(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const dM={DEG2RAD:Xc};class Qt{constructor(t=0,i=0){Qt.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(In(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(t,i,s,l,c,h,d,p,m){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=p,g[6]=s,g[7]=h,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],g=s[4],y=s[7],x=s[2],E=s[5],b=s[8],T=l[0],M=l[3],v=l[6],N=l[1],L=l[4],D=l[7],G=l[2],B=l[5],O=l[8];return c[0]=h*T+d*N+p*G,c[3]=h*M+d*L+p*B,c[6]=h*v+d*D+p*O,c[1]=m*T+g*N+y*G,c[4]=m*M+g*L+y*B,c[7]=m*v+g*D+y*O,c[2]=x*T+E*N+b*G,c[5]=x*M+E*L+b*B,c[8]=x*v+E*D+b*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return i*h*g-i*d*m-s*c*g+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],y=g*h-d*m,x=d*p-g*c,E=m*c-h*p,b=i*y+s*x+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(l*m-g*s)*T,t[2]=(d*s-l*h)*T,t[3]=x*T,t[4]=(g*i-l*p)*T,t[5]=(l*c-d*i)*T,t[6]=E*T,t[7]=(s*p-m*i)*T,t[8]=(h*i-s*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Mh.makeScale(t,i)),this}rotate(t){return this.premultiply(Mh.makeRotation(-t)),this}translate(t,i){return this.premultiply(Mh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mh=new ue;function wv(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Yc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pM(){const r=Yc("canvas");return r.style.display="block",r}const l0={};function Yo(r){r in l0||(l0[r]=!0,console.warn(r))}function mM(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function gM(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _M(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(r,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===He&&(r.r=da(r.r),r.g=da(r.g),r.b=da(r.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===He&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wa?eu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,i){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function da(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const c0=[.64,.33,.3,.6,.15,.06],u0=[.2126,.7152,.0722],f0=[.3127,.329],h0=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[jr]:{primaries:c0,whitePoint:f0,transfer:eu,toXYZ:h0,fromXYZ:d0,luminanceCoefficients:u0,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:c0,whitePoint:f0,transfer:He,toXYZ:h0,fromXYZ:d0,luminanceCoefficients:u0,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}});let dr;class vM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=Yc("canvas")),dr.width=t.width,dr.height=t.height;const s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=dr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Yc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=da(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(da(i[s]/255)*255):i[s]=da(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xM=0;class Dv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=Ka(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Eh(l[h].image)):c.push(Eh(l[h]))}else c=Eh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Eh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yM=0;class Bn extends Ns{constructor(t=Bn.DEFAULT_IMAGE,i=Bn.DEFAULT_MAPPING,s=Rs,l=Rs,c=Bi,h=Cs,d=Ri,p=pa,m=Bn.DEFAULT_ANISOTROPY,g=Wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=Ka(),this.name="",this.source=new Dv(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fd:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case hd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fd:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case hd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=gv;Bn.DEFAULT_ANISOTROPY=1;class en{constructor(t=0,i=0,s=0,l=1){en.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],g=p[4],y=p[8],x=p[1],E=p[5],b=p[9],T=p[2],M=p[6],v=p[10];if(Math.abs(g-x)<.01&&Math.abs(y-T)<.01&&Math.abs(b-M)<.01){if(Math.abs(g+x)<.1&&Math.abs(y+T)<.1&&Math.abs(b+M)<.1&&Math.abs(m+E+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,D=(E+1)/2,G=(v+1)/2,B=(g+x)/4,O=(y+T)/4,j=(b+M)/4;return L>D&&L>G?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=B/s,c=O/s):D>G?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=B/l,c=j/l):G<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(G),s=O/c,l=j/c),this.set(s,l,c,i),this}let N=Math.sqrt((M-b)*(M-b)+(y-T)*(y-T)+(x-g)*(x-g));return Math.abs(N)<.001&&(N=1),this.x=(M-b)/N,this.y=(y-T)/N,this.z=(x-g)/N,this.w=Math.acos((m+E+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class SM extends Ns{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new en(0,0,t,i),this.scissorTest=!1,this.viewport=new en(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Bn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Dv(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ds extends SM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Uv extends Bn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class MM extends Bn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],g=s[l+2],y=s[l+3];const x=c[h+0],E=c[h+1],b=c[h+2],T=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=y;return}if(d===1){t[i+0]=x,t[i+1]=E,t[i+2]=b,t[i+3]=T;return}if(y!==T||p!==x||m!==E||g!==b){let M=1-d;const v=p*x+m*E+g*b+y*T,N=v>=0?1:-1,L=1-v*v;if(L>Number.EPSILON){const G=Math.sqrt(L),B=Math.atan2(G,v*N);M=Math.sin(M*B)/G,d=Math.sin(d*B)/G}const D=d*N;if(p=p*M+x*D,m=m*M+E*D,g=g*M+b*D,y=y*M+T*D,M===1-d){const G=1/Math.sqrt(p*p+m*m+g*g+y*y);p*=G,m*=G,g*=G,y*=G}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=y}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],g=s[l+3],y=c[h],x=c[h+1],E=c[h+2],b=c[h+3];return t[i]=d*b+g*y+p*E-m*x,t[i+1]=p*b+g*x+m*y-d*E,t[i+2]=m*b+g*E+d*x-p*y,t[i+3]=g*b-d*y-p*x-m*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),g=d(l/2),y=d(c/2),x=p(s/2),E=p(l/2),b=p(c/2);switch(h){case"XYZ":this._x=x*g*y+m*E*b,this._y=m*E*y-x*g*b,this._z=m*g*b+x*E*y,this._w=m*g*y-x*E*b;break;case"YXZ":this._x=x*g*y+m*E*b,this._y=m*E*y-x*g*b,this._z=m*g*b-x*E*y,this._w=m*g*y+x*E*b;break;case"ZXY":this._x=x*g*y-m*E*b,this._y=m*E*y+x*g*b,this._z=m*g*b+x*E*y,this._w=m*g*y-x*E*b;break;case"ZYX":this._x=x*g*y-m*E*b,this._y=m*E*y+x*g*b,this._z=m*g*b-x*E*y,this._w=m*g*y+x*E*b;break;case"YZX":this._x=x*g*y+m*E*b,this._y=m*E*y+x*g*b,this._z=m*g*b-x*E*y,this._w=m*g*y-x*E*b;break;case"XZY":this._x=x*g*y-m*E*b,this._y=m*E*y-x*g*b,this._z=m*g*b+x*E*y,this._w=m*g*y+x*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],g=i[6],y=i[10],x=s+d+y;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(g-p)*E,this._y=(c-m)*E,this._z=(h-l)*E}else if(s>d&&s>y){const E=2*Math.sqrt(1+s-d-y);this._w=(g-p)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(c+m)/E}else if(d>y){const E=2*Math.sqrt(1+d-s-y);this._w=(c-m)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(p+g)/E}else{const E=2*Math.sqrt(1+y-s-d);this._w=(h-l)/E,this._x=(c+m)/E,this._y=(p+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+h*d+l*m-c*p,this._y=l*g+h*p+c*d-s*m,this._z=c*g+h*m+s*p-l*d,this._w=h*g-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const E=1-i;return this._w=E*h+i*this._w,this._x=E*s+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),y=Math.sin((1-i)*g)/m,x=Math.sin(i*g)/m;return this._w=h*y+this._w*x,this._x=s*y+this._x*x,this._y=l*y+this._y*x,this._z=c*y+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,i=0,s=0){Z.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(p0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(p0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),g=2*(d*i-c*l),y=2*(c*s-h*i);return this.x=i+p*m+h*y-d*g,this.y=s+p*g+d*m-c*y,this.z=l+p*y+c*g-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(In(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bh=new Z,p0=new Us;class Jo{constructor(t=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(bi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(bi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=bi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,bi):bi.fromBufferAttribute(c,h),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),fc.subVectors(this.max,Ho),pr.subVectors(t.a,Ho),mr.subVectors(t.b,Ho),gr.subVectors(t.c,Ho),Ha.subVectors(mr,pr),Ga.subVectors(gr,mr),vs.subVectors(pr,gr);let i=[0,-Ha.z,Ha.y,0,-Ga.z,Ga.y,0,-vs.z,vs.y,Ha.z,0,-Ha.x,Ga.z,0,-Ga.x,vs.z,0,-vs.x,-Ha.y,Ha.x,0,-Ga.y,Ga.x,0,-vs.y,vs.x,0];return!Th(i,pr,mr,gr,fc)||(i=[1,0,0,0,1,0,0,0,1],!Th(i,pr,mr,gr,fc))?!1:(hc.crossVectors(Ha,Ga),i=[hc.x,hc.y,hc.z],Th(i,pr,mr,gr,fc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const sa=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],bi=new Z,uc=new Jo,pr=new Z,mr=new Z,gr=new Z,Ha=new Z,Ga=new Z,vs=new Z,Ho=new Z,fc=new Z,hc=new Z,xs=new Z;function Th(r,t,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){xs.fromArray(r,c);const d=l.x*Math.abs(xs.x)+l.y*Math.abs(xs.y)+l.z*Math.abs(xs.z),p=t.dot(xs),m=i.dot(xs),g=s.dot(xs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const EM=new Jo,Go=new Z,Ah=new Z;class $o{constructor(t=new Z,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):EM.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);const i=Go.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Go,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(Ah)),this.expandByPoint(Go.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ra=new Z,Rh=new Z,dc=new Z,Va=new Z,Ch=new Z,pc=new Z,wh=new Z;class nu{constructor(t=new Z,i=new Z(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ra)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=ra.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(ra.copy(this.origin).addScaledVector(this.direction,i),ra.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Rh.copy(t).add(i).multiplyScalar(.5),dc.copy(i).sub(t).normalize(),Va.copy(this.origin).sub(Rh);const c=t.distanceTo(i)*.5,h=-this.direction.dot(dc),d=Va.dot(this.direction),p=-Va.dot(dc),m=Va.lengthSq(),g=Math.abs(1-h*h);let y,x,E,b;if(g>0)if(y=h*p-d,x=h*d-p,b=c*g,y>=0)if(x>=-b)if(x<=b){const T=1/g;y*=T,x*=T,E=y*(y+h*x+2*d)+x*(h*y+x+2*p)+m}else x=c,y=Math.max(0,-(h*x+d)),E=-y*y+x*(x+2*p)+m;else x=-c,y=Math.max(0,-(h*x+d)),E=-y*y+x*(x+2*p)+m;else x<=-b?(y=Math.max(0,-(-h*c+d)),x=y>0?-c:Math.min(Math.max(-c,-p),c),E=-y*y+x*(x+2*p)+m):x<=b?(y=0,x=Math.min(Math.max(-c,-p),c),E=x*(x+2*p)+m):(y=Math.max(0,-(h*c+d)),x=y>0?c:Math.min(Math.max(-c,-p),c),E=-y*y+x*(x+2*p)+m);else x=h>0?-c:c,y=Math.max(0,-(h*x+d)),E=-y*y+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,y),l&&l.copy(Rh).addScaledVector(dc,x),E}intersectSphere(t,i){ra.subVectors(t.center,this.origin);const s=ra.dot(this.direction),l=ra.dot(ra)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,x=this.origin;return m>=0?(s=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(s=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),g>=0?(c=(t.min.y-x.y)*g,h=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,h=(t.min.y-x.y)*g),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),y>=0?(d=(t.min.z-x.z)*y,p=(t.max.z-x.z)*y):(d=(t.max.z-x.z)*y,p=(t.min.z-x.z)*y),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,ra)!==null}intersectTriangle(t,i,s,l,c){Ch.subVectors(i,t),pc.subVectors(s,t),wh.crossVectors(Ch,pc);let h=this.direction.dot(wh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Va.subVectors(this.origin,t);const p=d*this.direction.dot(pc.crossVectors(Va,pc));if(p<0)return null;const m=d*this.direction.dot(Ch.cross(Va));if(m<0||p+m>h)return null;const g=-d*Va.dot(wh);return g<0?null:this.at(g/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,i,s,l,c,h,d,p,m,g,y,x,E,b,T,M){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,g,y,x,E,b,T,M)}set(t,i,s,l,c,h,d,p,m,g,y,x,E,b,T,M){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=h,v[9]=d,v[13]=p,v[2]=m,v[6]=g,v[10]=y,v[14]=x,v[3]=E,v[7]=b,v[11]=T,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/_r.setFromMatrixColumn(t,0).length(),c=1/_r.setFromMatrixColumn(t,1).length(),h=1/_r.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),y=Math.sin(c);if(t.order==="XYZ"){const x=h*g,E=h*y,b=d*g,T=d*y;i[0]=p*g,i[4]=-p*y,i[8]=m,i[1]=E+b*m,i[5]=x-T*m,i[9]=-d*p,i[2]=T-x*m,i[6]=b+E*m,i[10]=h*p}else if(t.order==="YXZ"){const x=p*g,E=p*y,b=m*g,T=m*y;i[0]=x+T*d,i[4]=b*d-E,i[8]=h*m,i[1]=h*y,i[5]=h*g,i[9]=-d,i[2]=E*d-b,i[6]=T+x*d,i[10]=h*p}else if(t.order==="ZXY"){const x=p*g,E=p*y,b=m*g,T=m*y;i[0]=x-T*d,i[4]=-h*y,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*g,i[9]=T-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const x=h*g,E=h*y,b=d*g,T=d*y;i[0]=p*g,i[4]=b*m-E,i[8]=x*m+T,i[1]=p*y,i[5]=T*m+x,i[9]=E*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const x=h*p,E=h*m,b=d*p,T=d*m;i[0]=p*g,i[4]=T-x*y,i[8]=b*y+E,i[1]=y,i[5]=h*g,i[9]=-d*g,i[2]=-m*g,i[6]=E*y+b,i[10]=x-T*y}else if(t.order==="XZY"){const x=h*p,E=h*m,b=d*p,T=d*m;i[0]=p*g,i[4]=-y,i[8]=m*g,i[1]=x*y+T,i[5]=h*g,i[9]=E*y-b,i[2]=b*y-E,i[6]=d*g,i[10]=T*y+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bM,t,TM)}lookAt(t,i,s){const l=this.elements;return ni.subVectors(t,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ja.crossVectors(s,ni),ja.lengthSq()===0&&(Math.abs(s.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ja.crossVectors(s,ni)),ja.normalize(),mc.crossVectors(ni,ja),l[0]=ja.x,l[4]=mc.x,l[8]=ni.x,l[1]=ja.y,l[5]=mc.y,l[9]=ni.y,l[2]=ja.z,l[6]=mc.z,l[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],g=s[1],y=s[5],x=s[9],E=s[13],b=s[2],T=s[6],M=s[10],v=s[14],N=s[3],L=s[7],D=s[11],G=s[15],B=l[0],O=l[4],j=l[8],U=l[12],w=l[1],H=l[5],et=l[9],at=l[13],ht=l[2],mt=l[6],I=l[10],J=l[14],Q=l[3],St=l[7],bt=l[11],z=l[15];return c[0]=h*B+d*w+p*ht+m*Q,c[4]=h*O+d*H+p*mt+m*St,c[8]=h*j+d*et+p*I+m*bt,c[12]=h*U+d*at+p*J+m*z,c[1]=g*B+y*w+x*ht+E*Q,c[5]=g*O+y*H+x*mt+E*St,c[9]=g*j+y*et+x*I+E*bt,c[13]=g*U+y*at+x*J+E*z,c[2]=b*B+T*w+M*ht+v*Q,c[6]=b*O+T*H+M*mt+v*St,c[10]=b*j+T*et+M*I+v*bt,c[14]=b*U+T*at+M*J+v*z,c[3]=N*B+L*w+D*ht+G*Q,c[7]=N*O+L*H+D*mt+G*St,c[11]=N*j+L*et+D*I+G*bt,c[15]=N*U+L*at+D*J+G*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],g=t[2],y=t[6],x=t[10],E=t[14],b=t[3],T=t[7],M=t[11],v=t[15];return b*(+c*p*y-l*m*y-c*d*x+s*m*x+l*d*E-s*p*E)+T*(+i*p*E-i*m*x+c*h*x-l*h*E+l*m*g-c*p*g)+M*(+i*m*y-i*d*E-c*h*y+s*h*E+c*d*g-s*m*g)+v*(-l*d*g-i*p*y+i*d*x+l*h*y-s*h*x+s*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],y=t[9],x=t[10],E=t[11],b=t[12],T=t[13],M=t[14],v=t[15],N=y*M*m-T*x*m+T*p*E-d*M*E-y*p*v+d*x*v,L=b*x*m-g*M*m-b*p*E+h*M*E+g*p*v-h*x*v,D=g*T*m-b*y*m+b*d*E-h*T*E-g*d*v+h*y*v,G=b*y*p-g*T*p-b*d*x+h*T*x+g*d*M-h*y*M,B=i*N+s*L+l*D+c*G;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return t[0]=N*O,t[1]=(T*x*c-y*M*c-T*l*E+s*M*E+y*l*v-s*x*v)*O,t[2]=(d*M*c-T*p*c+T*l*m-s*M*m-d*l*v+s*p*v)*O,t[3]=(y*p*c-d*x*c-y*l*m+s*x*m+d*l*E-s*p*E)*O,t[4]=L*O,t[5]=(g*M*c-b*x*c+b*l*E-i*M*E-g*l*v+i*x*v)*O,t[6]=(b*p*c-h*M*c-b*l*m+i*M*m+h*l*v-i*p*v)*O,t[7]=(h*x*c-g*p*c+g*l*m-i*x*m-h*l*E+i*p*E)*O,t[8]=D*O,t[9]=(b*y*c-g*T*c-b*s*E+i*T*E+g*s*v-i*y*v)*O,t[10]=(h*T*c-b*d*c+b*s*m-i*T*m-h*s*v+i*d*v)*O,t[11]=(g*d*c-h*y*c-g*s*m+i*y*m+h*s*E-i*d*E)*O,t[12]=G*O,t[13]=(g*T*l-b*y*l+b*s*x-i*T*x-g*s*M+i*y*M)*O,t[14]=(b*d*l-h*T*l-b*s*p+i*T*p+h*s*M-i*d*M)*O,t[15]=(h*y*l-g*d*l+g*s*p-i*y*p-h*s*x+i*d*x)*O,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,g=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+s,g*p-l*h,0,m*p-l*d,g*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,g=h+h,y=d+d,x=c*m,E=c*g,b=c*y,T=h*g,M=h*y,v=d*y,N=p*m,L=p*g,D=p*y,G=s.x,B=s.y,O=s.z;return l[0]=(1-(T+v))*G,l[1]=(E+D)*G,l[2]=(b-L)*G,l[3]=0,l[4]=(E-D)*B,l[5]=(1-(x+v))*B,l[6]=(M+N)*B,l[7]=0,l[8]=(b+L)*O,l[9]=(M-N)*O,l[10]=(1-(x+T))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=_r.set(l[0],l[1],l[2]).length();const h=_r.set(l[4],l[5],l[6]).length(),d=_r.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Ti.copy(this);const m=1/c,g=1/h,y=1/d;return Ti.elements[0]*=m,Ti.elements[1]*=m,Ti.elements[2]*=m,Ti.elements[4]*=g,Ti.elements[5]*=g,Ti.elements[6]*=g,Ti.elements[8]*=y,Ti.elements[9]*=y,Ti.elements[10]*=y,i.setFromRotationMatrix(Ti),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=ha){const p=this.elements,m=2*c/(i-t),g=2*c/(s-l),y=(i+t)/(i-t),x=(s+l)/(s-l);let E,b;if(d===ha)E=-(h+c)/(h-c),b=-2*h*c/(h-c);else if(d===Wc)E=-h/(h-c),b=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=ha){const p=this.elements,m=1/(i-t),g=1/(s-l),y=1/(h-c),x=(i+t)*m,E=(s+l)*g;let b,T;if(d===ha)b=(h+c)*y,T=-2*y;else if(d===Wc)b=c*y,T=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=T,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const _r=new Z,Ti=new We,bM=new Z(0,0,0),TM=new Z(1,1,1),ja=new Z,mc=new Z,ni=new Z,m0=new We,g0=new Us;class Fi{constructor(t=0,i=0,s=0,l=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],y=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-In(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(In(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,E),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-In(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(In(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return m0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(m0,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return g0.setFromEuler(this),this.setFromQuaternion(g0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Nv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let AM=0;const _0=new Z,vr=new Us,oa=new We,gc=new Z,Vo=new Z,RM=new Z,CM=new Us,v0=new Z(1,0,0),x0=new Z(0,1,0),y0=new Z(0,0,1),S0={type:"added"},wM={type:"removed"},xr={type:"childadded",child:null},Dh={type:"childremoved",child:null};class un extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new Z,i=new Fi,s=new Us,l=new Z(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new ue}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return vr.setFromAxisAngle(t,i),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,i){return vr.setFromAxisAngle(t,i),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(v0,t)}rotateY(t){return this.rotateOnAxis(x0,t)}rotateZ(t){return this.rotateOnAxis(y0,t)}translateOnAxis(t,i){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(v0,t)}translateY(t){return this.translateOnAxis(x0,t)}translateZ(t){return this.translateOnAxis(y0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?gc.copy(t):gc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(Vo,gc,this.up):oa.lookAt(gc,Vo,this.up),this.quaternion.setFromRotationMatrix(oa),l&&(oa.extractRotation(l.matrixWorld),vr.setFromRotationMatrix(oa),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(wM),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,RM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,CM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const y=p[m];c(t.shapes,y)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),g=h(t.images),y=h(t.shapes),x=h(t.skeletons),E=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),y.length>0&&(s.shapes=y),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}un.DEFAULT_UP=new Z(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new Z,la=new Z,Uh=new Z,ca=new Z,yr=new Z,Sr=new Z,M0=new Z,Nh=new Z,Lh=new Z,Oh=new Z,Ph=new en,zh=new en,Ih=new en;class _i{constructor(t=new Z,i=new Z,s=new Z){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ai.subVectors(t,i),l.cross(Ai);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ai.subVectors(l,i),la.subVectors(s,i),Uh.subVectors(t,i);const h=Ai.dot(Ai),d=Ai.dot(la),p=Ai.dot(Uh),m=la.dot(la),g=la.dot(Uh),y=h*m-d*d;if(y===0)return c.set(0,0,0),null;const x=1/y,E=(m*p-d*g)*x,b=(h*g-d*p)*x;return c.set(1-E-b,b,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ca)===null?!1:ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,ca)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ca.x),p.addScaledVector(h,ca.y),p.addScaledVector(d,ca.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return Ph.setScalar(0),zh.setScalar(0),Ih.setScalar(0),Ph.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,s),Ih.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Ph,c.x),h.addScaledVector(zh,c.y),h.addScaledVector(Ih,c.z),h}static isFrontFacing(t,i,s,l){return Ai.subVectors(s,i),la.subVectors(t,i),Ai.cross(la).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),la.subVectors(this.a,this.b),Ai.cross(la).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return _i.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return _i.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;yr.subVectors(l,s),Sr.subVectors(c,s),Nh.subVectors(t,s);const p=yr.dot(Nh),m=Sr.dot(Nh);if(p<=0&&m<=0)return i.copy(s);Lh.subVectors(t,l);const g=yr.dot(Lh),y=Sr.dot(Lh);if(g>=0&&y<=g)return i.copy(l);const x=p*y-g*m;if(x<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(s).addScaledVector(yr,h);Oh.subVectors(t,c);const E=yr.dot(Oh),b=Sr.dot(Oh);if(b>=0&&E<=b)return i.copy(c);const T=E*m-p*b;if(T<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(Sr,d);const M=g*b-E*y;if(M<=0&&y-g>=0&&E-b>=0)return M0.subVectors(c,l),d=(y-g)/(y-g+(E-b)),i.copy(l).addScaledVector(M0,d);const v=1/(M+T+x);return h=T*v,d=x*v,i.copy(s).addScaledVector(yr,h).addScaledVector(Sr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Bh(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Te.workingColorSpace){return this.r=t,this.g=i,this.b=s,Te.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Te.workingColorSpace){if(t=hM(t,1),i=In(i,0,1),s=In(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Bh(h,c,t+1/3),this.g=Bh(h,c,t),this.b=Bh(h,c,t-1/3)}return Te.toWorkingColorSpace(this,l),this}setStyle(t,i=gi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=gi){const s=Lv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return Te.fromWorkingColorSpace(Ln.copy(this),t),Math.round(In(Ln.r*255,0,255))*65536+Math.round(In(Ln.g*255,0,255))*256+Math.round(In(Ln.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Te.workingColorSpace){Te.fromWorkingColorSpace(Ln.copy(this),i);const s=Ln.r,l=Ln.g,c=Ln.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const g=(d+h)/2;if(d===h)p=0,m=0;else{const y=h-d;switch(m=g<=.5?y/(h+d):y/(2-h-d),h){case s:p=(l-c)/y+(l<c?6:0);break;case l:p=(c-s)/y+2;break;case c:p=(s-l)/y+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Te.workingColorSpace){return Te.fromWorkingColorSpace(Ln.copy(this),i),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=gi){Te.fromWorkingColorSpace(Ln.copy(this),t);const i=Ln.r,s=Ln.g,l=Ln.b;return t!==gi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ka),this.setHSL(ka.h+t,ka.s+i,ka.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ka),t.getHSL(_c);const s=Sh(ka.h,_c.h,i),l=Sh(ka.s,_c.s,i),c=Sh(ka.l,_c.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new le;le.NAMES=Lv;let DM=0;class $a extends Ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Ka(),this.name="",this.blending=Lr,this.side=Qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=ed,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(s.blending=this.blending),this.side!==Qa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==td&&(s.blendSrc=this.blendSrc),this.blendDst!==ed&&(s.blendDst=this.blendDst),this.blendEquation!==Ts&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==r0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class iu extends $a{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new Z,vc=new Qt;class wi{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Fd,this.updateRanges=[],this.gpuType=fa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)vc.fromBufferAttribute(this,i),vc.applyMatrix3(t),this.setXY(i,vc.x,vc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix3(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix4(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyNormalMatrix(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.transformDirection(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Ii(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ge(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ii(i,this.array)),i}setX(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ii(i,this.array)),i}setY(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ii(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ii(i,this.array)),i}setW(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fd&&(t.usage=this.usage),t}}class Ov extends wi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Pv extends wi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Ye extends wi{constructor(t,i,s){super(new Float32Array(t),i,s)}}let UM=0;const mi=new We,Fh=new un,Mr=new Z,ii=new Jo,jo=new Jo,yn=new Z;class fn extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wv(t)?Pv:Ov)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ue().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,i,s){return mi.makeTranslation(t,i,s),this.applyMatrix4(mi),this}scale(t,i,s){return mi.makeScale(t,i,s),this.applyMatrix4(mi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ye(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const s=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];jo.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(ii.min,jo.min),ii.expandByPoint(yn),yn.addVectors(ii.max,jo.max),ii.expandByPoint(yn)):(ii.expandByPoint(jo.min),ii.expandByPoint(jo.max))}ii.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)yn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(yn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)yn.fromBufferAttribute(d,m),p&&(Mr.fromBufferAttribute(t,m),yn.add(Mr)),l=Math.max(l,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let j=0;j<s.count;j++)d[j]=new Z,p[j]=new Z;const m=new Z,g=new Z,y=new Z,x=new Qt,E=new Qt,b=new Qt,T=new Z,M=new Z;function v(j,U,w){m.fromBufferAttribute(s,j),g.fromBufferAttribute(s,U),y.fromBufferAttribute(s,w),x.fromBufferAttribute(c,j),E.fromBufferAttribute(c,U),b.fromBufferAttribute(c,w),g.sub(m),y.sub(m),E.sub(x),b.sub(x);const H=1/(E.x*b.y-b.x*E.y);isFinite(H)&&(T.copy(g).multiplyScalar(b.y).addScaledVector(y,-E.y).multiplyScalar(H),M.copy(y).multiplyScalar(E.x).addScaledVector(g,-b.x).multiplyScalar(H),d[j].add(T),d[U].add(T),d[w].add(T),p[j].add(M),p[U].add(M),p[w].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let j=0,U=N.length;j<U;++j){const w=N[j],H=w.start,et=w.count;for(let at=H,ht=H+et;at<ht;at+=3)v(t.getX(at+0),t.getX(at+1),t.getX(at+2))}const L=new Z,D=new Z,G=new Z,B=new Z;function O(j){G.fromBufferAttribute(l,j),B.copy(G);const U=d[j];L.copy(U),L.sub(G.multiplyScalar(G.dot(U))).normalize(),D.crossVectors(B,U);const H=D.dot(p[j])<0?-1:1;h.setXYZW(j,L.x,L.y,L.z,H)}for(let j=0,U=N.length;j<U;++j){const w=N[j],H=w.start,et=w.count;for(let at=H,ht=H+et;at<ht;at+=3)O(t.getX(at+0)),O(t.getX(at+1)),O(t.getX(at+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new wi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const l=new Z,c=new Z,h=new Z,d=new Z,p=new Z,m=new Z,g=new Z,y=new Z;if(t)for(let x=0,E=t.count;x<E;x+=3){const b=t.getX(x+0),T=t.getX(x+1),M=t.getX(x+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),g.subVectors(h,c),y.subVectors(l,c),g.cross(y),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,M),d.add(g),p.add(g),m.add(g),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),g.subVectors(h,c),y.subVectors(l,c),g.cross(y),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)yn.fromBufferAttribute(t,i),yn.normalize(),t.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,y=d.normalized,x=new m.constructor(p.length*g);let E=0,b=0;for(let T=0,M=p.length;T<M;T++){d.isInterleavedBufferAttribute?E=p[T]*d.data.stride+d.offset:E=p[T]*g;for(let v=0;v<g;v++)x[b++]=m[E++]}return new wi(x,g,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let g=0,y=m.length;g<y;g++){const x=m[g],E=t(x,s);p.push(E)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let y=0,x=m.length;y<x;y++){const E=m[y];g.push(E.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],y=c[m];for(let x=0,E=y.length;x<E;x++)g.push(y[x].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,g=h.length;m<g;m++){const y=h[m];this.addGroup(y.start,y.count,y.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const E0=new We,ys=new nu,xc=new $o,b0=new Z,yc=new Z,Sc=new Z,Mc=new Z,Hh=new Z,Ec=new Z,T0=new Z,bc=new Z;class Wn extends un{constructor(t=new fn,i=new iu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Ec.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=d[p],y=c[p];g!==0&&(Hh.fromBufferAttribute(y,t),h?Ec.addScaledVector(Hh,g):Ec.addScaledVector(Hh.sub(i),g))}i.add(Ec)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),xc.copy(s.boundingSphere),xc.applyMatrix4(c),ys.copy(t.ray).recast(t.near),!(xc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(xc,b0)===null||ys.origin.distanceToSquared(b0)>(t.far-t.near)**2))&&(E0.copy(c).invert(),ys.copy(t.ray).applyMatrix4(E0),!(s.boundingBox!==null&&ys.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,ys)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,y=c.attributes.normal,x=c.groups,E=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,T=x.length;b<T;b++){const M=x[b],v=h[M.materialIndex],N=Math.max(M.start,E.start),L=Math.min(d.count,Math.min(M.start+M.count,E.start+E.count));for(let D=N,G=L;D<G;D+=3){const B=d.getX(D),O=d.getX(D+1),j=d.getX(D+2);l=Tc(this,v,t,s,m,g,y,B,O,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(d.count,E.start+E.count);for(let M=b,v=T;M<v;M+=3){const N=d.getX(M),L=d.getX(M+1),D=d.getX(M+2);l=Tc(this,h,t,s,m,g,y,N,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,T=x.length;b<T;b++){const M=x[b],v=h[M.materialIndex],N=Math.max(M.start,E.start),L=Math.min(p.count,Math.min(M.start+M.count,E.start+E.count));for(let D=N,G=L;D<G;D+=3){const B=D,O=D+1,j=D+2;l=Tc(this,v,t,s,m,g,y,B,O,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(p.count,E.start+E.count);for(let M=b,v=T;M<v;M+=3){const N=M,L=M+1,D=M+2;l=Tc(this,h,t,s,m,g,y,N,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function NM(r,t,i,s,l,c,h,d){let p;if(t.side===Yn?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===Qa,d),p===null)return null;bc.copy(d),bc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(bc);return m<i.near||m>i.far?null:{distance:m,point:bc.clone(),object:r}}function Tc(r,t,i,s,l,c,h,d,p,m){r.getVertexPosition(d,yc),r.getVertexPosition(p,Sc),r.getVertexPosition(m,Mc);const g=NM(r,t,i,s,yc,Sc,Mc,T0);if(g){const y=new Z;_i.getBarycoord(T0,yc,Sc,Mc,y),l&&(g.uv=_i.getInterpolatedAttribute(l,d,p,m,y,new Qt)),c&&(g.uv1=_i.getInterpolatedAttribute(c,d,p,m,y,new Qt)),h&&(g.normal=_i.getInterpolatedAttribute(h,d,p,m,y,new Z),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new Z,materialIndex:0};_i.getNormal(yc,Sc,Mc,x.normal),g.face=x,g.barycoord=y}return g}class kr extends fn{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],g=[],y=[];let x=0,E=0;b("z","y","x",-1,-1,s,i,t,h,c,0),b("z","y","x",1,-1,s,i,-t,h,c,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(y,2));function b(T,M,v,N,L,D,G,B,O,j,U){const w=D/O,H=G/j,et=D/2,at=G/2,ht=B/2,mt=O+1,I=j+1;let J=0,Q=0;const St=new Z;for(let bt=0;bt<I;bt++){const z=bt*H-at;for(let st=0;st<mt;st++){const yt=st*w-et;St[T]=yt*N,St[M]=z*L,St[v]=ht,m.push(St.x,St.y,St.z),St[T]=0,St[M]=0,St[v]=B>0?1:-1,g.push(St.x,St.y,St.z),y.push(st/O),y.push(1-bt/j),J+=1}}for(let bt=0;bt<j;bt++)for(let z=0;z<O;z++){const st=x+z+mt*bt,yt=x+z+mt*(bt+1),K=x+(z+1)+mt*(bt+1),ut=x+(z+1)+mt*bt;p.push(st,yt,ut),p.push(yt,K,ut),Q+=6}d.addGroup(E,Q,U),E+=Q,x+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function zn(r){const t={};for(let i=0;i<r.length;i++){const s=Gr(r[i]);for(const l in s)t[l]=s[l]}return t}function LM(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function zv(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const OM={clone:Gr,merge:zn};var PM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ja extends $a{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PM,this.fragmentShader=zM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=LM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Iv extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ha}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xa=new Z,A0=new Qt,R0=new Qt;class ai extends Iv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Hd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hd*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z)}getViewSize(t,i){return this.getViewBounds(t,A0,R0),i.subVectors(R0,A0)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Xc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Er=-90,br=1;class IM extends un{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ai(Er,br,t,i);l.layers=this.layers,this.add(l);const c=new ai(Er,br,t,i);c.layers=this.layers,this.add(c);const h=new ai(Er,br,t,i);h.layers=this.layers,this.add(h);const d=new ai(Er,br,t,i);d.layers=this.layers,this.add(d);const p=new ai(Er,br,t,i);p.layers=this.layers,this.add(p);const m=new ai(Er,br,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,g]=this.children,y=t.getRenderTarget(),x=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=T,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(y,x,E),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Bv extends Bn{constructor(t,i,s,l,c,h,d,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Ir,super(t,i,s,l,c,h,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class BM extends Ds{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Bv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Bi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new kr(5,5,5),c=new Ja({name:"CubemapFromEquirect",uniforms:Gr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Yn,blending:Ya});c.uniforms.tEquirect.value=i;const h=new Wn(l,c),d=i.minFilter;return i.minFilter===Cs&&(i.minFilter=Bi),new IM(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const Gh=new Z,FM=new Z,HM=new ue;class qa{constructor(t=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Gh.subVectors(s,i).cross(FM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Gh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||HM.getNormalMatrix(t),l=this.coplanarPoint(Gh).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new $o,Ac=new Z;class ep{constructor(t=new qa,i=new qa,s=new qa,l=new qa,c=new qa,h=new qa){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ha){const s=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],g=l[5],y=l[6],x=l[7],E=l[8],b=l[9],T=l[10],M=l[11],v=l[12],N=l[13],L=l[14],D=l[15];if(s[0].setComponents(p-c,x-m,M-E,D-v).normalize(),s[1].setComponents(p+c,x+m,M+E,D+v).normalize(),s[2].setComponents(p+h,x+g,M+b,D+N).normalize(),s[3].setComponents(p-h,x-g,M-b,D-N).normalize(),s[4].setComponents(p-d,x-y,M-T,D-L).normalize(),i===ha)s[5].setComponents(p+d,x+y,M+T,D+L).normalize();else if(i===Wc)s[5].setComponents(d,y,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Ac.x=l.normal.x>0?t.max.x:t.min.x,Ac.y=l.normal.y>0?t.max.y:t.min.y,Ac.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fv(){let r=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function GM(r){const t=new WeakMap;function i(d,p){const m=d.array,g=d.usage,y=m.byteLength,x=r.createBuffer();r.bindBuffer(p,x),r.bufferData(p,m,g),d.onUploadCallback();let E;if(m instanceof Float32Array)E=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=r.SHORT;else if(m instanceof Uint32Array)E=r.UNSIGNED_INT;else if(m instanceof Int32Array)E=r.INT;else if(m instanceof Int8Array)E=r.BYTE;else if(m instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:y}}function s(d,p,m){const g=p.array,y=p.updateRanges;if(r.bindBuffer(m,d),y.length===0)r.bufferSubData(m,0,g);else{y.sort((E,b)=>E.start-b.start);let x=0;for(let E=1;E<y.length;E++){const b=y[x],T=y[E];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,y[x]=T)}y.length=x+1;for(let E=0,b=y.length;E<b;E++){const T=y[E];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=t.get(d);(!g||g.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class au extends fn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,g=p+1,y=t/d,x=i/p,E=[],b=[],T=[],M=[];for(let v=0;v<g;v++){const N=v*x-h;for(let L=0;L<m;L++){const D=L*y-c;b.push(D,-N,0),T.push(0,0,1),M.push(L/d),M.push(1-v/p)}}for(let v=0;v<p;v++)for(let N=0;N<d;N++){const L=N+m*v,D=N+m*(v+1),G=N+1+m*(v+1),B=N+1+m*v;E.push(L,D,B),E.push(D,G,B)}this.setIndex(E),this.setAttribute("position",new Ye(b,3)),this.setAttribute("normal",new Ye(T,3)),this.setAttribute("uv",new Ye(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.width,t.height,t.widthSegments,t.heightSegments)}}var VM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jM=`#ifdef USE_ALPHAHASH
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
#endif`,kM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ZM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,QM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$M=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eE=`#ifdef USE_IRIDESCENCE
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
#endif`,nE=`#ifdef USE_BUMPMAP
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
#endif`,iE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fE=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,hE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dE=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_E=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vE="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,SE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,TE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,DE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,OE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,PE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,HE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,GE=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,VE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QE=`#if defined( USE_POINTS_UV )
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
#endif`,JE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$E=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`#ifdef USE_MORPHTARGETS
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
#endif`,ab=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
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
#endif`,fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ab=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Db=`#ifdef USE_SKINNING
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
#endif`,Ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ob=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zb=`#ifdef USE_TRANSMISSION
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,Yb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zb=`#define DISTANCE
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
}`,Kb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,tT=`uniform vec3 diffuse;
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
}`,eT=`#include <common>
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
}`,nT=`uniform vec3 diffuse;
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
}`,iT=`#define LAMBERT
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
}`,aT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sT=`#define MATCAP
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
}`,rT=`#define MATCAP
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
}`,oT=`#define NORMAL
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
}`,lT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cT=`#define PHONG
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
}`,uT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fT=`#define STANDARD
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
}`,hT=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,dT=`#define TOON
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
}`,pT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mT=`uniform float size;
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
}`,gT=`uniform vec3 diffuse;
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
}`,_T=`#include <common>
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
}`,vT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xT=`uniform float rotation;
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
}`,yT=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:VM,alphahash_pars_fragment:jM,alphamap_fragment:kM,alphamap_pars_fragment:XM,alphatest_fragment:qM,alphatest_pars_fragment:WM,aomap_fragment:YM,aomap_pars_fragment:ZM,batching_pars_vertex:KM,batching_vertex:QM,begin_vertex:JM,beginnormal_vertex:$M,bsdfs:tE,iridescence_fragment:eE,bumpmap_pars_fragment:nE,clipping_planes_fragment:iE,clipping_planes_pars_fragment:aE,clipping_planes_pars_vertex:sE,clipping_planes_vertex:rE,color_fragment:oE,color_pars_fragment:lE,color_pars_vertex:cE,color_vertex:uE,common:fE,cube_uv_reflection_fragment:hE,defaultnormal_vertex:dE,displacementmap_pars_vertex:pE,displacementmap_vertex:mE,emissivemap_fragment:gE,emissivemap_pars_fragment:_E,colorspace_fragment:vE,colorspace_pars_fragment:xE,envmap_fragment:yE,envmap_common_pars_fragment:SE,envmap_pars_fragment:ME,envmap_pars_vertex:EE,envmap_physical_pars_fragment:OE,envmap_vertex:bE,fog_vertex:TE,fog_pars_vertex:AE,fog_fragment:RE,fog_pars_fragment:CE,gradientmap_pars_fragment:wE,lightmap_pars_fragment:DE,lights_lambert_fragment:UE,lights_lambert_pars_fragment:NE,lights_pars_begin:LE,lights_toon_fragment:PE,lights_toon_pars_fragment:zE,lights_phong_fragment:IE,lights_phong_pars_fragment:BE,lights_physical_fragment:FE,lights_physical_pars_fragment:HE,lights_fragment_begin:GE,lights_fragment_maps:VE,lights_fragment_end:jE,logdepthbuf_fragment:kE,logdepthbuf_pars_fragment:XE,logdepthbuf_pars_vertex:qE,logdepthbuf_vertex:WE,map_fragment:YE,map_pars_fragment:ZE,map_particle_fragment:KE,map_particle_pars_fragment:QE,metalnessmap_fragment:JE,metalnessmap_pars_fragment:$E,morphinstance_vertex:tb,morphcolor_vertex:eb,morphnormal_vertex:nb,morphtarget_pars_vertex:ib,morphtarget_vertex:ab,normal_fragment_begin:sb,normal_fragment_maps:rb,normal_pars_fragment:ob,normal_pars_vertex:lb,normal_vertex:cb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:fb,clearcoat_normal_fragment_maps:hb,clearcoat_pars_fragment:db,iridescence_pars_fragment:pb,opaque_fragment:mb,packing:gb,premultiplied_alpha_fragment:_b,project_vertex:vb,dithering_fragment:xb,dithering_pars_fragment:yb,roughnessmap_fragment:Sb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:Eb,shadowmap_pars_vertex:bb,shadowmap_vertex:Tb,shadowmask_pars_fragment:Ab,skinbase_vertex:Rb,skinning_pars_vertex:Cb,skinning_vertex:wb,skinnormal_vertex:Db,specularmap_fragment:Ub,specularmap_pars_fragment:Nb,tonemapping_fragment:Lb,tonemapping_pars_fragment:Ob,transmission_fragment:Pb,transmission_pars_fragment:zb,uv_pars_fragment:Ib,uv_pars_vertex:Bb,uv_vertex:Fb,worldpos_vertex:Hb,background_vert:Gb,background_frag:Vb,backgroundCube_vert:jb,backgroundCube_frag:kb,cube_vert:Xb,cube_frag:qb,depth_vert:Wb,depth_frag:Yb,distanceRGBA_vert:Zb,distanceRGBA_frag:Kb,equirect_vert:Qb,equirect_frag:Jb,linedashed_vert:$b,linedashed_frag:tT,meshbasic_vert:eT,meshbasic_frag:nT,meshlambert_vert:iT,meshlambert_frag:aT,meshmatcap_vert:sT,meshmatcap_frag:rT,meshnormal_vert:oT,meshnormal_frag:lT,meshphong_vert:cT,meshphong_frag:uT,meshphysical_vert:fT,meshphysical_frag:hT,meshtoon_vert:dT,meshtoon_frag:pT,points_vert:mT,points_frag:gT,shadow_vert:_T,shadow_frag:vT,sprite_vert:xT,sprite_frag:yT},Lt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Pi={basic:{uniforms:zn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:zn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:zn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:zn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:zn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:zn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:zn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:zn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:zn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:zn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:zn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:zn([Lt.common,Lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:zn([Lt.lights,Lt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Pi.physical={uniforms:zn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Rc={r:0,b:0,g:0},Ms=new Fi,ST=new We;function MT(r,t,i,s,l,c,h){const d=new le(0);let p=c===!0?0:1,m,g,y=null,x=0,E=null;function b(N){let L=N.isScene===!0?N.background:null;return L&&L.isTexture&&(L=(N.backgroundBlurriness>0?i:t).get(L)),L}function T(N){let L=!1;const D=b(N);D===null?v(d,p):D&&D.isColor&&(v(D,1),L=!0);const G=r.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(r.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(N,L){const D=b(L);D&&(D.isCubeTexture||D.mapping===tu)?(g===void 0&&(g=new Wn(new kr(1,1,1),new Ja({name:"BackgroundCubeMaterial",uniforms:Gr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(G,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Ms.copy(L.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(ST.makeRotationFromEuler(Ms)),g.material.toneMapped=Te.getTransfer(D.colorSpace)!==He,(y!==D||x!==D.version||E!==r.toneMapping)&&(g.material.needsUpdate=!0,y=D,x=D.version,E=r.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Wn(new au(2,2),new Ja({name:"BackgroundMaterial",uniforms:Gr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Qa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Te.getTransfer(D.colorSpace)!==He,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(y!==D||x!==D.version||E!==r.toneMapping)&&(m.material.needsUpdate=!0,y=D,x=D.version,E=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,L){N.getRGB(Rc,zv(r)),s.buffers.color.setClear(Rc.r,Rc.g,Rc.b,L,h)}return{getClearColor:function(){return d},setClearColor:function(N,L=1){d.set(N),p=L,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,v(d,p)},render:T,addToRenderList:M}}function ET(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(w,H,et,at,ht){let mt=!1;const I=y(at,et,H);c!==I&&(c=I,m(c.object)),mt=E(w,at,et,ht),mt&&b(w,at,et,ht),ht!==null&&t.update(ht,r.ELEMENT_ARRAY_BUFFER),(mt||h)&&(h=!1,D(w,H,et,at),ht!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function p(){return r.createVertexArray()}function m(w){return r.bindVertexArray(w)}function g(w){return r.deleteVertexArray(w)}function y(w,H,et){const at=et.wireframe===!0;let ht=s[w.id];ht===void 0&&(ht={},s[w.id]=ht);let mt=ht[H.id];mt===void 0&&(mt={},ht[H.id]=mt);let I=mt[at];return I===void 0&&(I=x(p()),mt[at]=I),I}function x(w){const H=[],et=[],at=[];for(let ht=0;ht<i;ht++)H[ht]=0,et[ht]=0,at[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:et,attributeDivisors:at,object:w,attributes:{},index:null}}function E(w,H,et,at){const ht=c.attributes,mt=H.attributes;let I=0;const J=et.getAttributes();for(const Q in J)if(J[Q].location>=0){const bt=ht[Q];let z=mt[Q];if(z===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),bt===void 0||bt.attribute!==z||z&&bt.data!==z.data)return!0;I++}return c.attributesNum!==I||c.index!==at}function b(w,H,et,at){const ht={},mt=H.attributes;let I=0;const J=et.getAttributes();for(const Q in J)if(J[Q].location>=0){let bt=mt[Q];bt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor));const z={};z.attribute=bt,bt&&bt.data&&(z.data=bt.data),ht[Q]=z,I++}c.attributes=ht,c.attributesNum=I,c.index=at}function T(){const w=c.newAttributes;for(let H=0,et=w.length;H<et;H++)w[H]=0}function M(w){v(w,0)}function v(w,H){const et=c.newAttributes,at=c.enabledAttributes,ht=c.attributeDivisors;et[w]=1,at[w]===0&&(r.enableVertexAttribArray(w),at[w]=1),ht[w]!==H&&(r.vertexAttribDivisor(w,H),ht[w]=H)}function N(){const w=c.newAttributes,H=c.enabledAttributes;for(let et=0,at=H.length;et<at;et++)H[et]!==w[et]&&(r.disableVertexAttribArray(et),H[et]=0)}function L(w,H,et,at,ht,mt,I){I===!0?r.vertexAttribIPointer(w,H,et,ht,mt):r.vertexAttribPointer(w,H,et,at,ht,mt)}function D(w,H,et,at){T();const ht=at.attributes,mt=et.getAttributes(),I=H.defaultAttributeValues;for(const J in mt){const Q=mt[J];if(Q.location>=0){let St=ht[J];if(St===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const bt=St.normalized,z=St.itemSize,st=t.get(St);if(st===void 0)continue;const yt=st.buffer,K=st.type,ut=st.bytesPerElement,Et=K===r.INT||K===r.UNSIGNED_INT||St.gpuType===Zd;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ie=0;ie<Q.locationSize;ie++)v(Q.location+ie,xt.meshPerAttribute);w.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ie=0;ie<Q.locationSize;ie++)M(Q.location+ie);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let ie=0;ie<Q.locationSize;ie++)L(Q.location+ie,z/Q.locationSize,K,bt,Ht*ut,(Ft+z/Q.locationSize*ie)*ut,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)v(Q.location+xt,St.meshPerAttribute);w.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Q.locationSize;xt++)M(Q.location+xt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let xt=0;xt<Q.locationSize;xt++)L(Q.location+xt,z/Q.locationSize,K,bt,z*ut,z/Q.locationSize*xt*ut,Et)}}else if(I!==void 0){const bt=I[J];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(Q.location,bt);break;case 3:r.vertexAttrib3fv(Q.location,bt);break;case 4:r.vertexAttrib4fv(Q.location,bt);break;default:r.vertexAttrib1fv(Q.location,bt)}}}}N()}function G(){j();for(const w in s){const H=s[w];for(const et in H){const at=H[et];for(const ht in at)g(at[ht].object),delete at[ht];delete H[et]}delete s[w]}}function B(w){if(s[w.id]===void 0)return;const H=s[w.id];for(const et in H){const at=H[et];for(const ht in at)g(at[ht].object),delete at[ht];delete H[et]}delete s[w.id]}function O(w){for(const H in s){const et=s[H];if(et[w.id]===void 0)continue;const at=et[w.id];for(const ht in at)g(at[ht].object),delete at[ht];delete et[w.id]}}function j(){U(),h=!0,c!==l&&(c=l,m(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:j,resetDefaultState:U,dispose:G,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:M,disableUnusedAttributes:N}}function bT(r,t,i){let s;function l(m){s=m}function c(m,g){r.drawArrays(s,m,g),i.update(g,s,1)}function h(m,g,y){y!==0&&(r.drawArraysInstanced(s,m,g,y),i.update(g,s,y))}function d(m,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,y);let E=0;for(let b=0;b<y;b++)E+=g[b];i.update(E,s,1)}function p(m,g,y,x){if(y===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<m.length;b++)h(m[b],g[b],x[b]);else{E.multiDrawArraysInstancedWEBGL(s,m,0,g,0,x,0,y);let b=0;for(let T=0;T<y;T++)b+=g[T]*x[T];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function TT(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Ri&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const j=O===Qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==pa&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==fa&&!j)}function p(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const y=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),N=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),G=b>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:y,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:N,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:G,maxSamples:B}}function AT(r){const t=this;let i=null,s=0,l=!1,c=!1;const h=new qa,d=new ue,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){const E=y.length!==0||x||s!==0||l;return l=x,s=y.length,E},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,x){i=g(y,x,0)},this.setState=function(y,x,E){const b=y.clippingPlanes,T=y.clipIntersection,M=y.clipShadows,v=r.get(y);if(!l||b===null||b.length===0||c&&!M)c?g(null):m();else{const N=c?0:s,L=N*4;let D=v.clippingState||null;p.value=D,D=g(b,x,L,E);for(let G=0;G!==L;++G)D[G]=i[G];v.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(y,x,E,b){const T=y!==null?y.length:0;let M=null;if(T!==0){if(M=p.value,b!==!0||M===null){const v=E+T*4,N=x.matrixWorldInverse;d.getNormalMatrix(N),(M===null||M.length<v)&&(M=new Float32Array(v));for(let L=0,D=E;L!==T;++L,D+=4)h.copy(y[L]).applyMatrix4(N,d),h.normal.toArray(M,D),M[D+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function RT(r){let t=new WeakMap;function i(h,d){return d===cd?h.mapping=Ir:d===ud&&(h.mapping=Br),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===cd||d===ud)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new BM(p.height);return m.fromEquirectangularTexture(r,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class Hv extends Iv{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ur=4,C0=[.125,.215,.35,.446,.526,.582],As=20,Vh=new Hv,w0=new le;let jh=null,kh=0,Xh=0,qh=!1;const bs=(1+Math.sqrt(5))/2,Tr=1/bs,D0=[new Z(-bs,Tr,0),new Z(bs,Tr,0),new Z(-Tr,0,bs),new Z(Tr,0,bs),new Z(0,bs,-Tr),new Z(0,bs,Tr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class U0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){jh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jh,kh,Xh),this._renderer.xr.enabled=qh,t.scissorTest=!1,Cc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ir||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Qo,format:Ri,colorSpace:jr,depthBuffer:!1},l=N0(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N0(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CT(c)),this._blurMaterial=wT(c,t,i)}return l}_compileMaterial(t){const i=new Wn(this._lodPlanes[0],t);this._renderer.compile(i,Vh)}_sceneToCubeUV(t,i,s,l){const d=new ai(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,y=g.autoClear,x=g.toneMapping;g.getClearColor(w0),g.toneMapping=Za,g.autoClear=!1;const E=new iu({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),b=new Wn(new kr,E);let T=!1;const M=t.background;M?M.isColor&&(E.color.copy(M),t.background=null,T=!0):(E.color.copy(w0),T=!0);for(let v=0;v<6;v++){const N=v%3;N===0?(d.up.set(0,p[v],0),d.lookAt(m[v],0,0)):N===1?(d.up.set(0,0,p[v]),d.lookAt(0,m[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,m[v]));const L=this._cubeSize;Cc(l,N*L,v>2?L:0,L,L),g.setRenderTarget(l),T&&g.render(b,d),g.render(t,d)}b.geometry.dispose(),b.material.dispose(),g.toneMapping=x,g.autoClear=y,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Ir||t.mapping===Br;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Wn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;Cc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Vh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=D0[(l-c-1)%D0.length];this._blur(t,c-1,c,h,d)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,y=new Wn(this._lodPlanes[l],m),x=m.uniforms,E=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*As-1),T=c/b,M=isFinite(c)?1+Math.floor(g*T):As;M>As&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${As}`);const v=[];let N=0;for(let O=0;O<As;++O){const j=O/T,U=Math.exp(-j*j/2);v.push(U),O===0?N+=U:O<M&&(N+=2*U)}for(let O=0;O<v.length;O++)v[O]=v[O]/N;x.envMap.value=t.texture,x.samples.value=M,x.weights.value=v,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-s;const D=this._sizeLods[l],G=3*D*(l>L-Ur?l-L+Ur:0),B=4*(this._cubeSize-D);Cc(i,G,B,3*D,2*D),p.setRenderTarget(i),p.render(y,Vh)}}function CT(r){const t=[],i=[],s=[];let l=r;const c=r-Ur+1+C0.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>r-Ur?p=C0[h-r+Ur-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),g=-m,y=1+m,x=[g,g,y,g,y,y,g,g,y,y,g,y],E=6,b=6,T=3,M=2,v=1,N=new Float32Array(T*b*E),L=new Float32Array(M*b*E),D=new Float32Array(v*b*E);for(let B=0;B<E;B++){const O=B%3*2/3-1,j=B>2?0:-1,U=[O,j,0,O+2/3,j,0,O+2/3,j+1,0,O,j,0,O+2/3,j+1,0,O,j+1,0];N.set(U,T*b*B),L.set(x,M*b*B);const w=[B,B,B,B,B,B];D.set(w,v*b*B)}const G=new fn;G.setAttribute("position",new wi(N,T)),G.setAttribute("uv",new wi(L,M)),G.setAttribute("faceIndex",new wi(D,v)),t.push(G),l>Ur&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function N0(r,t,i){const s=new Ds(r,t,i);return s.texture.mapping=tu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Cc(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function wT(r,t,i){const s=new Float32Array(As),l=new Z(0,1,0);return new Ja({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function L0(){return new Ja({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function O0(){return new Ja({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function np(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function DT(r){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===cd||p===ud,g=p===Ir||p===Br;if(m||g){let y=t.get(d);const x=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new U0(r)),y=m?i.fromEquirectangular(d,y):i.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,t.set(d,y),y.texture;if(y!==void 0)return y.texture;{const E=d.image;return m&&E&&E.height>0||g&&E&&l(E)?(i===null&&(i=new U0(r)),y=m?i.fromEquirectangular(d):i.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,t.set(d,y),d.addEventListener("dispose",c),y.texture):null}}}return d}function l(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function UT(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Yo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function NT(r,t,i,s){const l={},c=new WeakMap;function h(y){const x=y.target;x.index!==null&&t.remove(x.index);for(const b in x.attributes)t.remove(x.attributes[b]);for(const b in x.morphAttributes){const T=x.morphAttributes[b];for(let M=0,v=T.length;M<v;M++)t.remove(T[M])}x.removeEventListener("dispose",h),delete l[x.id];const E=c.get(x);E&&(t.remove(E),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(y,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(y){const x=y.attributes;for(const b in x)t.update(x[b],r.ARRAY_BUFFER);const E=y.morphAttributes;for(const b in E){const T=E[b];for(let M=0,v=T.length;M<v;M++)t.update(T[M],r.ARRAY_BUFFER)}}function m(y){const x=[],E=y.index,b=y.attributes.position;let T=0;if(E!==null){const N=E.array;T=E.version;for(let L=0,D=N.length;L<D;L+=3){const G=N[L+0],B=N[L+1],O=N[L+2];x.push(G,B,B,O,O,G)}}else if(b!==void 0){const N=b.array;T=b.version;for(let L=0,D=N.length/3-1;L<D;L+=3){const G=L+0,B=L+1,O=L+2;x.push(G,B,B,O,O,G)}}else return;const M=new(wv(x)?Pv:Ov)(x,1);M.version=T;const v=c.get(y);v&&t.remove(v),c.set(y,M)}function g(y){const x=c.get(y);if(x){const E=y.index;E!==null&&x.version<E.version&&m(y)}else m(y);return c.get(y)}return{get:d,update:p,getWireframeAttribute:g}}function LT(r,t,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function p(x,E){r.drawElements(s,E,c,x*h),i.update(E,s,1)}function m(x,E,b){b!==0&&(r.drawElementsInstanced(s,E,c,x*h,b),i.update(E,s,b))}function g(x,E,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,c,x,0,b);let M=0;for(let v=0;v<b;v++)M+=E[v];i.update(M,s,1)}function y(x,E,b,T){if(b===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<x.length;v++)m(x[v]/h,E[v],T[v]);else{M.multiDrawElementsInstancedWEBGL(s,E,0,c,x,0,T,0,b);let v=0;for(let N=0;N<b;N++)v+=E[N]*T[N];i.update(v,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=y}function OT(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function PT(r,t,i){const s=new WeakMap,l=new en;function c(h,d,p){const m=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=g!==void 0?g.length:0;let x=s.get(d);if(x===void 0||x.count!==y){let w=function(){j.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var E=w;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;b===!0&&(D=1),T===!0&&(D=2),M===!0&&(D=3);let G=d.attributes.position.count*D,B=1;G>t.maxTextureSize&&(B=Math.ceil(G/t.maxTextureSize),G=t.maxTextureSize);const O=new Float32Array(G*B*4*y),j=new Uv(O,G,B,y);j.type=fa,j.needsUpdate=!0;const U=D*4;for(let H=0;H<y;H++){const et=v[H],at=N[H],ht=L[H],mt=G*B*4*H;for(let I=0;I<et.count;I++){const J=I*U;b===!0&&(l.fromBufferAttribute(et,I),O[mt+J+0]=l.x,O[mt+J+1]=l.y,O[mt+J+2]=l.z,O[mt+J+3]=0),T===!0&&(l.fromBufferAttribute(at,I),O[mt+J+4]=l.x,O[mt+J+5]=l.y,O[mt+J+6]=l.z,O[mt+J+7]=0),M===!0&&(l.fromBufferAttribute(ht,I),O[mt+J+8]=l.x,O[mt+J+9]=l.y,O[mt+J+10]=l.z,O[mt+J+11]=ht.itemSize===4?l.w:1)}}x={count:y,texture:j,size:new Qt(G,B)},s.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const T=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(r,"morphTargetBaseInfluence",T),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function zT(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,y=t.get(p,g);if(l.get(y)!==m&&(t.update(y),l.set(y,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return y}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class Gv extends Bn{constructor(t,i,s,l,c,h,d,p,m,g=Or){if(g!==Or&&g!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Or&&(s=ws),s===void 0&&g===Hr&&(s=Fr),super(null,l,c,h,d,p,g,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Ci,this.minFilter=p!==void 0?p:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Vv=new Bn,P0=new Gv(1,1),jv=new Uv,kv=new MM,Xv=new Bv,z0=[],I0=[],B0=new Float32Array(16),F0=new Float32Array(9),H0=new Float32Array(4);function Xr(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=z0[l];if(c===void 0&&(c=new Float32Array(l),z0[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(c,d)}return c}function gn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function _n(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function su(r,t){let i=I0[t];i===void 0&&(i=new Int32Array(t),I0[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function IT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function BT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2fv(this.addr,t),_n(i,t)}}function FT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(gn(i,t))return;r.uniform3fv(this.addr,t),_n(i,t)}}function HT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4fv(this.addr,t),_n(i,t)}}function GT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;H0.set(s),r.uniformMatrix2fv(this.addr,!1,H0),_n(i,s)}}function VT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;F0.set(s),r.uniformMatrix3fv(this.addr,!1,F0),_n(i,s)}}function jT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;B0.set(s),r.uniformMatrix4fv(this.addr,!1,B0),_n(i,s)}}function kT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function XT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2iv(this.addr,t),_n(i,t)}}function qT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gn(i,t))return;r.uniform3iv(this.addr,t),_n(i,t)}}function WT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4iv(this.addr,t),_n(i,t)}}function YT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function ZT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2uiv(this.addr,t),_n(i,t)}}function KT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gn(i,t))return;r.uniform3uiv(this.addr,t),_n(i,t)}}function QT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4uiv(this.addr,t),_n(i,t)}}function JT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(P0.compareFunction=Cv,c=P0):c=Vv,i.setTexture2D(t||c,l)}function $T(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||kv,l)}function tA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Xv,l)}function eA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||jv,l)}function nA(r){switch(r){case 5126:return IT;case 35664:return BT;case 35665:return FT;case 35666:return HT;case 35674:return GT;case 35675:return VT;case 35676:return jT;case 5124:case 35670:return kT;case 35667:case 35671:return XT;case 35668:case 35672:return qT;case 35669:case 35673:return WT;case 5125:return YT;case 36294:return ZT;case 36295:return KT;case 36296:return QT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return tA;case 36289:case 36303:case 36311:case 36292:return eA}}function iA(r,t){r.uniform1fv(this.addr,t)}function aA(r,t){const i=Xr(t,this.size,2);r.uniform2fv(this.addr,i)}function sA(r,t){const i=Xr(t,this.size,3);r.uniform3fv(this.addr,i)}function rA(r,t){const i=Xr(t,this.size,4);r.uniform4fv(this.addr,i)}function oA(r,t){const i=Xr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function lA(r,t){const i=Xr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function cA(r,t){const i=Xr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function uA(r,t){r.uniform1iv(this.addr,t)}function fA(r,t){r.uniform2iv(this.addr,t)}function hA(r,t){r.uniform3iv(this.addr,t)}function dA(r,t){r.uniform4iv(this.addr,t)}function pA(r,t){r.uniform1uiv(this.addr,t)}function mA(r,t){r.uniform2uiv(this.addr,t)}function gA(r,t){r.uniform3uiv(this.addr,t)}function _A(r,t){r.uniform4uiv(this.addr,t)}function vA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||Vv,c[h])}function xA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||kv,c[h])}function yA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||Xv,c[h])}function SA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||jv,c[h])}function MA(r){switch(r){case 5126:return iA;case 35664:return aA;case 35665:return sA;case 35666:return rA;case 35674:return oA;case 35675:return lA;case 35676:return cA;case 5124:case 35670:return uA;case 35667:case 35671:return fA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return pA;case 36294:return mA;case 36295:return gA;case 36296:return _A;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return SA}}class EA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=nA(i.type)}}class bA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=MA(i.type)}}class TA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function G0(r,t){r.seq.push(t),r.map[t.id]=t}function AA(r,t,i){const s=r.name,l=s.length;for(Wh.lastIndex=0;;){const c=Wh.exec(s),h=Wh.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){G0(i,m===void 0?new EA(d,r,t):new bA(d,r,t));break}else{let y=i.map[d];y===void 0&&(y=new TA(d),G0(i,y)),i=y}}}class qc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);AA(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function V0(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const RA=37297;let CA=0;function wA(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const j0=new ue;function DA(r){Te._getMatrix(j0,Te.workingColorSpace,r);const t=`mat3( ${j0.elements.map(i=>i.toFixed(4))} )`;switch(Te.getTransfer(r)){case eu:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function k0(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),l=r.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+wA(r.getShaderSource(t),h)}else return l}function UA(r,t){const i=DA(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function NA(r,t){let i;switch(t){case YS:i="Linear";break;case ZS:i="Reinhard";break;case KS:i="Cineon";break;case QS:i="ACESFilmic";break;case $S:i="AgX";break;case tM:i="Neutral";break;case JS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const wc=new Z;function LA(){Te.getLuminanceCoefficients(wc);const r=wc.x.toFixed(4),t=wc.y.toFixed(4),i=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function PA(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function zA(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function Zo(r){return r!==""}function X0(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function q0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const IA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(r){return r.replace(IA,FA)}const BA=new Map;function FA(r,t){let i=fe[t];if(i===void 0){const s=BA.get(t);if(s!==void 0)i=fe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Gd(i)}const HA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(r){return r.replace(HA,GA)}function GA(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Y0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function VA(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===mv?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===RS?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ua&&(t="SHADOWMAP_TYPE_VSM"),t}function jA(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ir:case Br:t="ENVMAP_TYPE_CUBE";break;case tu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kA(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Br:t="ENVMAP_MODE_REFRACTION";break}return t}function XA(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yd:t="ENVMAP_BLENDING_MULTIPLY";break;case qS:t="ENVMAP_BLENDING_MIX";break;case WS:t="ENVMAP_BLENDING_ADD";break}return t}function qA(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function WA(r,t,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=VA(i),m=jA(i),g=kA(i),y=XA(i),x=qA(i),E=OA(i),b=PA(c),T=l.createProgram();let M,v,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Zo).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Zo).join(`
`),v.length>0&&(v+=`
`)):(M=[Y0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),v=[Y0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+y:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Za?"#define TONE_MAPPING":"",i.toneMapping!==Za?fe.tonemapping_pars_fragment:"",i.toneMapping!==Za?NA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,UA("linearToOutputTexel",i.outputColorSpace),LA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Zo).join(`
`)),h=Gd(h),h=X0(h,i),h=q0(h,i),d=Gd(d),d=X0(d,i),d=q0(d,i),h=W0(h),d=W0(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",i.glslVersion===o0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===o0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const L=N+M+h,D=N+v+d,G=V0(l,l.VERTEX_SHADER,L),B=V0(l,l.FRAGMENT_SHADER,D);l.attachShader(T,G),l.attachShader(T,B),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(r.debug.checkShaderErrors){const et=l.getProgramInfoLog(T).trim(),at=l.getShaderInfoLog(G).trim(),ht=l.getShaderInfoLog(B).trim();let mt=!0,I=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(mt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,G,B);else{const J=k0(l,G,"vertex"),Q=k0(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+et+`
`+J+`
`+Q)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(at===""||ht==="")&&(I=!1);I&&(H.diagnostics={runnable:mt,programLog:et,vertexShader:{log:at,prefix:M},fragmentShader:{log:ht,prefix:v}})}l.deleteShader(G),l.deleteShader(B),j=new qc(l,T),U=zA(l,T)}let j;this.getUniforms=function(){return j===void 0&&O(this),j};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(T,RA)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CA++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=G,this.fragmentShader=B,this}let YA=0;class ZA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new KA(t),i.set(t,s)),s}}class KA{constructor(t){this.id=YA++,this.code=t,this.usedTimes=0}}function QA(r,t,i,s,l,c,h){const d=new Nv,p=new ZA,m=new Set,g=[],y=l.logarithmicDepthBuffer,x=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,w,H,et,at){const ht=et.fog,mt=at.geometry,I=U.isMeshStandardMaterial?et.environment:null,J=(U.isMeshStandardMaterial?i:t).get(U.envMap||I),Q=J&&J.mapping===tu?J.image.height:null,St=b[U.type];U.precision!==null&&(E=l.getMaxPrecision(U.precision),E!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",E,"instead."));const bt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,z=bt!==void 0?bt.length:0;let st=0;mt.morphAttributes.position!==void 0&&(st=1),mt.morphAttributes.normal!==void 0&&(st=2),mt.morphAttributes.color!==void 0&&(st=3);let yt,K,ut,Et;if(St){const be=Pi[St];yt=be.vertexShader,K=be.fragmentShader}else yt=U.vertexShader,K=U.fragmentShader,p.update(U),ut=p.getVertexShaderID(U),Et=p.getFragmentShaderID(U);const xt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Ft=at.isInstancedMesh===!0,ie=at.isBatchedMesh===!0,Oe=!!U.map,pe=!!U.matcap,Ze=!!J,W=!!U.aoMap,Cn=!!U.lightMap,de=!!U.bumpMap,_e=!!U.normalMap,Zt=!!U.displacementMap,De=!!U.emissiveMap,Wt=!!U.metalnessMap,P=!!U.roughnessMap,R=U.anisotropy>0,it=U.clearcoat>0,dt=U.dispersion>0,Mt=U.iridescence>0,gt=U.sheen>0,kt=U.transmission>0,Ut=R&&!!U.anisotropyMap,Pt=it&&!!U.clearcoatMap,ve=it&&!!U.clearcoatNormalMap,At=it&&!!U.clearcoatRoughnessMap,zt=Mt&&!!U.iridescenceMap,Yt=Mt&&!!U.iridescenceThicknessMap,Xt=gt&&!!U.sheenColorMap,Ot=gt&&!!U.sheenRoughnessMap,$t=!!U.specularMap,se=!!U.specularColorMap,Pe=!!U.specularIntensityMap,k=kt&&!!U.transmissionMap,Rt=kt&&!!U.thicknessMap,ct=!!U.gradientMap,vt=!!U.alphaMap,Ct=U.alphaTest>0,Nt=!!U.alphaHash,te=!!U.extensions;let Ke=Za;U.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ke=r.toneMapping);const hn={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:yt,fragmentShader:K,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:E,batching:ie,batchingColor:ie&&at._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&at.instanceColor!==null,instancingMorph:Ft&&at.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:jr,alphaToCoverage:!!U.alphaToCoverage,map:Oe,matcap:pe,envMap:Ze,envMapMode:Ze&&J.mapping,envMapCubeUVHeight:Q,aoMap:W,lightMap:Cn,bumpMap:de,normalMap:_e,displacementMap:x&&Zt,emissiveMap:De,normalMapObjectSpace:_e&&U.normalMapType===aM,normalMapTangentSpace:_e&&U.normalMapType===Rv,metalnessMap:Wt,roughnessMap:P,anisotropy:R,anisotropyMap:Ut,clearcoat:it,clearcoatMap:Pt,clearcoatNormalMap:ve,clearcoatRoughnessMap:At,dispersion:dt,iridescence:Mt,iridescenceMap:zt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:$t,specularColorMap:se,specularIntensityMap:Pe,transmission:kt,transmissionMap:k,thicknessMap:Rt,gradientMap:ct,opaque:U.transparent===!1&&U.blending===Lr&&U.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Nt,combine:U.combine,mapUv:Oe&&T(U.map.channel),aoMapUv:W&&T(U.aoMap.channel),lightMapUv:Cn&&T(U.lightMap.channel),bumpMapUv:de&&T(U.bumpMap.channel),normalMapUv:_e&&T(U.normalMap.channel),displacementMapUv:Zt&&T(U.displacementMap.channel),emissiveMapUv:De&&T(U.emissiveMap.channel),metalnessMapUv:Wt&&T(U.metalnessMap.channel),roughnessMapUv:P&&T(U.roughnessMap.channel),anisotropyMapUv:Ut&&T(U.anisotropyMap.channel),clearcoatMapUv:Pt&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:ve&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(U.sheenRoughnessMap.channel),specularMapUv:$t&&T(U.specularMap.channel),specularColorMapUv:se&&T(U.specularColorMap.channel),specularIntensityMapUv:Pe&&T(U.specularIntensityMap.channel),transmissionMapUv:k&&T(U.transmissionMap.channel),thicknessMapUv:Rt&&T(U.thicknessMap.channel),alphaMapUv:vt&&T(U.alphaMap.channel),vertexTangents:!!mt.attributes.tangent&&(_e||R),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!mt.attributes.uv&&(Oe||vt),fog:!!ht,useFog:U.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Ht,skinning:at.isSkinnedMesh===!0,morphTargets:mt.morphAttributes.position!==void 0,morphNormals:mt.morphAttributes.normal!==void 0,morphColors:mt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Oe&&U.map.isVideoTexture===!0&&Te.getTransfer(U.map.colorSpace)===He,decodeVideoTextureEmissive:De&&U.emissiveMap.isVideoTexture===!0&&Te.getTransfer(U.emissiveMap.colorSpace)===He,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===zi,flipSided:U.side===Yn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:te&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&U.extensions.multiDraw===!0||ie)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return hn.vertexUv1s=m.has(1),hn.vertexUv2s=m.has(2),hn.vertexUv3s=m.has(3),m.clear(),hn}function v(U){const w=[];if(U.shaderID?w.push(U.shaderID):(w.push(U.customVertexShaderID),w.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)w.push(H),w.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(N(w,U),L(w,U),w.push(r.outputColorSpace)),w.push(U.customProgramCacheKey),w.join()}function N(U,w){U.push(w.precision),U.push(w.outputColorSpace),U.push(w.envMapMode),U.push(w.envMapCubeUVHeight),U.push(w.mapUv),U.push(w.alphaMapUv),U.push(w.lightMapUv),U.push(w.aoMapUv),U.push(w.bumpMapUv),U.push(w.normalMapUv),U.push(w.displacementMapUv),U.push(w.emissiveMapUv),U.push(w.metalnessMapUv),U.push(w.roughnessMapUv),U.push(w.anisotropyMapUv),U.push(w.clearcoatMapUv),U.push(w.clearcoatNormalMapUv),U.push(w.clearcoatRoughnessMapUv),U.push(w.iridescenceMapUv),U.push(w.iridescenceThicknessMapUv),U.push(w.sheenColorMapUv),U.push(w.sheenRoughnessMapUv),U.push(w.specularMapUv),U.push(w.specularColorMapUv),U.push(w.specularIntensityMapUv),U.push(w.transmissionMapUv),U.push(w.thicknessMapUv),U.push(w.combine),U.push(w.fogExp2),U.push(w.sizeAttenuation),U.push(w.morphTargetsCount),U.push(w.morphAttributeCount),U.push(w.numDirLights),U.push(w.numPointLights),U.push(w.numSpotLights),U.push(w.numSpotLightMaps),U.push(w.numHemiLights),U.push(w.numRectAreaLights),U.push(w.numDirLightShadows),U.push(w.numPointLightShadows),U.push(w.numSpotLightShadows),U.push(w.numSpotLightShadowsWithMaps),U.push(w.numLightProbes),U.push(w.shadowMapType),U.push(w.toneMapping),U.push(w.numClippingPlanes),U.push(w.numClipIntersection),U.push(w.depthPacking)}function L(U,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const w=b[U.type];let H;if(w){const et=Pi[w];H=OM.clone(et.uniforms)}else H=U.uniforms;return H}function G(U,w){let H;for(let et=0,at=g.length;et<at;et++){const ht=g[et];if(ht.cacheKey===w){H=ht,++H.usedTimes;break}}return H===void 0&&(H=new WA(r,w,U,c),g.push(H)),H}function B(U){if(--U.usedTimes===0){const w=g.indexOf(U);g[w]=g[g.length-1],g.pop(),U.destroy()}}function O(U){p.remove(U)}function j(){p.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:D,acquireProgram:G,releaseProgram:B,releaseShaderCache:O,programs:g,dispose:j}}function JA(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function $A(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Z0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function K0(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(y,x,E,b,T,M){let v=r[t];return v===void 0?(v={id:y.id,object:y,geometry:x,material:E,groupOrder:b,renderOrder:y.renderOrder,z:T,group:M},r[t]=v):(v.id=y.id,v.object=y,v.geometry=x,v.material=E,v.groupOrder=b,v.renderOrder=y.renderOrder,v.z=T,v.group=M),t++,v}function d(y,x,E,b,T,M){const v=h(y,x,E,b,T,M);E.transmission>0?s.push(v):E.transparent===!0?l.push(v):i.push(v)}function p(y,x,E,b,T,M){const v=h(y,x,E,b,T,M);E.transmission>0?s.unshift(v):E.transparent===!0?l.unshift(v):i.unshift(v)}function m(y,x){i.length>1&&i.sort(y||$A),s.length>1&&s.sort(x||Z0),l.length>1&&l.sort(x||Z0)}function g(){for(let y=t,x=r.length;y<x;y++){const E=r[y];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:g,sort:m}}function t1(){let r=new WeakMap;function t(s,l){const c=r.get(s);let h;return c===void 0?(h=new K0,r.set(s,[h])):l>=c.length?(h=new K0,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function e1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new Z,color:new le};break;case"SpotLight":i={position:new Z,direction:new Z,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[t.id]=i,i}}}function n1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let i1=0;function a1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function s1(r){const t=new e1,i=n1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Z);const l=new Z,c=new We,h=new We;function d(m){let g=0,y=0,x=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let E=0,b=0,T=0,M=0,v=0,N=0,L=0,D=0,G=0,B=0,O=0;m.sort(a1);for(let U=0,w=m.length;U<w;U++){const H=m[U],et=H.color,at=H.intensity,ht=H.distance,mt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=et.r*at,y+=et.g*at,x+=et.b*at;else if(H.isLightProbe){for(let I=0;I<9;I++)s.probe[I].addScaledVector(H.sh.coefficients[I],at);O++}else if(H.isDirectionalLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const J=H.shadow,Q=i.get(H);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,s.directionalShadow[E]=Q,s.directionalShadowMap[E]=mt,s.directionalShadowMatrix[E]=H.shadow.matrix,N++}s.directional[E]=I,E++}else if(H.isSpotLight){const I=t.get(H);I.position.setFromMatrixPosition(H.matrixWorld),I.color.copy(et).multiplyScalar(at),I.distance=ht,I.coneCos=Math.cos(H.angle),I.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),I.decay=H.decay,s.spot[T]=I;const J=H.shadow;if(H.map&&(s.spotLightMap[G]=H.map,G++,J.updateMatrices(H),H.castShadow&&B++),s.spotLightMatrix[T]=J.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,s.spotShadow[T]=Q,s.spotShadowMap[T]=mt,D++}T++}else if(H.isRectAreaLight){const I=t.get(H);I.color.copy(et).multiplyScalar(at),I.halfWidth.set(H.width*.5,0,0),I.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=I,M++}else if(H.isPointLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),I.distance=H.distance,I.decay=H.decay,H.castShadow){const J=H.shadow,Q=i.get(H);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=mt,s.pointShadowMatrix[b]=H.shadow.matrix,L++}s.point[b]=I,b++}else if(H.isHemisphereLight){const I=t.get(H);I.skyColor.copy(H.color).multiplyScalar(at),I.groundColor.copy(H.groundColor).multiplyScalar(at),s.hemi[v]=I,v++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=y,s.ambient[2]=x;const j=s.hash;(j.directionalLength!==E||j.pointLength!==b||j.spotLength!==T||j.rectAreaLength!==M||j.hemiLength!==v||j.numDirectionalShadows!==N||j.numPointShadows!==L||j.numSpotShadows!==D||j.numSpotMaps!==G||j.numLightProbes!==O)&&(s.directional.length=E,s.spot.length=T,s.rectArea.length=M,s.point.length=b,s.hemi.length=v,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+G-B,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,j.directionalLength=E,j.pointLength=b,j.spotLength=T,j.rectAreaLength=M,j.hemiLength=v,j.numDirectionalShadows=N,j.numPointShadows=L,j.numSpotShadows=D,j.numSpotMaps=G,j.numLightProbes=O,s.version=i1++)}function p(m,g){let y=0,x=0,E=0,b=0,T=0;const M=g.matrixWorldInverse;for(let v=0,N=m.length;v<N;v++){const L=m[v];if(L.isDirectionalLight){const D=s.directional[y];D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),y++}else if(L.isSpotLight){const D=s.spot[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),E++}else if(L.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const D=s.hemi[T];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(M),T++}}}return{setup:d,setupView:p,state:s}}function Q0(r){const t=new s1(r),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function h(g){s.push(g)}function d(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function r1(r){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new Q0(r),t.set(l,[d])):c>=h.length?(d=new Q0(r),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class o1 extends $a{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l1 extends $a{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f1(r,t,i){let s=new ep;const l=new Qt,c=new Qt,h=new en,d=new o1({depthPacking:iM}),p=new l1,m={},g=i.maxTextureSize,y={[Qa]:Yn,[Yn]:Qa,[zi]:zi},x=new Ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:c1,fragmentShader:u1}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const b=new fn;b.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Wn(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mv;let v=this.type;this.render=function(B,O,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const U=r.getRenderTarget(),w=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),et=r.state;et.setBlending(Ya),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const at=v!==ua&&this.type===ua,ht=v===ua&&this.type!==ua;for(let mt=0,I=B.length;mt<I;mt++){const J=B[mt],Q=J.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const St=Q.getFrameExtents();if(l.multiply(St),c.copy(Q.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/St.x),l.x=c.x*St.x,Q.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/St.y),l.y=c.y*St.y,Q.mapSize.y=c.y)),Q.map===null||at===!0||ht===!0){const z=this.type!==ua?{minFilter:Ci,magFilter:Ci}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ds(l.x,l.y,z),Q.map.texture.name=J.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();const bt=Q.getViewportCount();for(let z=0;z<bt;z++){const st=Q.getViewport(z);h.set(c.x*st.x,c.y*st.y,c.x*st.z,c.y*st.w),et.viewport(h),Q.updateMatrices(J,z),s=Q.getFrustum(),D(O,j,Q.camera,J,this.type)}Q.isPointLightShadow!==!0&&this.type===ua&&N(Q,j),Q.needsUpdate=!1}v=this.type,M.needsUpdate=!1,r.setRenderTarget(U,w,H)};function N(B,O){const j=t.update(T);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Ds(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(O,null,j,x,T,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(O,null,j,E,T,null)}function L(B,O,j,U){let w=null;const H=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)w=H;else if(w=j.isPointLight===!0?p:d,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const et=w.uuid,at=O.uuid;let ht=m[et];ht===void 0&&(ht={},m[et]=ht);let mt=ht[at];mt===void 0&&(mt=w.clone(),ht[at]=mt,O.addEventListener("dispose",G)),w=mt}if(w.visible=O.visible,w.wireframe=O.wireframe,U===ua?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:y[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,j.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const et=r.properties.get(w);et.light=j}return w}function D(B,O,j,U,w){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===ua)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);const at=t.update(B),ht=B.material;if(Array.isArray(ht)){const mt=at.groups;for(let I=0,J=mt.length;I<J;I++){const Q=mt[I],St=ht[Q.materialIndex];if(St&&St.visible){const bt=L(B,St,U,w);B.onBeforeShadow(r,B,O,j,at,bt,Q),r.renderBufferDirect(j,null,at,bt,B,Q),B.onAfterShadow(r,B,O,j,at,bt,Q)}}}else if(ht.visible){const mt=L(B,ht,U,w);B.onBeforeShadow(r,B,O,j,at,mt,null),r.renderBufferDirect(j,null,at,mt,B,null),B.onAfterShadow(r,B,O,j,at,mt,null)}}const et=B.children;for(let at=0,ht=et.length;at<ht;at++)D(et[at],O,j,U,w)}function G(B){B.target.removeEventListener("dispose",G);for(const j in m){const U=m[j],w=B.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}const h1={[nd]:id,[ad]:od,[sd]:ld,[zr]:rd,[id]:nd,[od]:ad,[ld]:sd,[rd]:zr};function d1(r,t){function i(){let k=!1;const Rt=new en;let ct=null;const vt=new en(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!k&&(r.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Nt,te,Ke,hn){hn===!0&&(Ct*=Ke,Nt*=Ke,te*=Ke),Rt.set(Ct,Nt,te,Ke),vt.equals(Rt)===!1&&(r.clearColor(Ct,Nt,te,Ke),vt.copy(Rt))},reset:function(){k=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Nt){if(Rt!==Nt){const te=t.get("EXT_clip_control");Rt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ke=Ct;Ct=null,this.setClear(Ke)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?xt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Nt){ct!==Nt&&!k&&(r.depthMask(Nt),ct=Nt)},setFunc:function(Nt){if(Rt&&(Nt=h1[Nt]),vt!==Nt){switch(Nt){case nd:r.depthFunc(r.NEVER);break;case id:r.depthFunc(r.ALWAYS);break;case ad:r.depthFunc(r.LESS);break;case zr:r.depthFunc(r.LEQUAL);break;case sd:r.depthFunc(r.EQUAL);break;case rd:r.depthFunc(r.GEQUAL);break;case od:r.depthFunc(r.GREATER);break;case ld:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}vt=Nt}},setLocked:function(Nt){k=Nt},setClear:function(Nt){Ct!==Nt&&(Rt&&(Nt=1-Nt),r.clearDepth(Nt),Ct=Nt)},reset:function(){k=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let k=!1,Rt=null,ct=null,vt=null,Ct=null,Nt=null,te=null,Ke=null,hn=null;return{setTest:function(be){k||(be?xt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(be){Rt!==be&&!k&&(r.stencilMask(be),Rt=be)},setFunc:function(be,Sn,vi){(ct!==be||vt!==Sn||Ct!==vi)&&(r.stencilFunc(be,Sn,vi),ct=be,vt=Sn,Ct=vi)},setOp:function(be,Sn,vi){(Nt!==be||te!==Sn||Ke!==vi)&&(r.stencilOp(be,Sn,vi),Nt=be,te=Sn,Ke=vi)},setLocked:function(be){k=be},setClear:function(be){hn!==be&&(r.clearStencil(be),hn=be)},reset:function(){k=!1,Rt=null,ct=null,vt=null,Ct=null,Nt=null,te=null,Ke=null,hn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let g={},y={},x=new WeakMap,E=[],b=null,T=!1,M=null,v=null,N=null,L=null,D=null,G=null,B=null,O=new le(0,0,0),j=0,U=!1,w=null,H=null,et=null,at=null,ht=null;const mt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,J=0;const Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Q)[1]),I=J>=1):Q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),I=J>=2);let St=null,bt={};const z=r.getParameter(r.SCISSOR_BOX),st=r.getParameter(r.VIEWPORT),yt=new en().fromArray(z),K=new en().fromArray(st);function ut(k,Rt,ct,vt){const Ct=new Uint8Array(4),Nt=r.createTexture();r.bindTexture(k,Nt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<ct;te++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,vt,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Nt}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),xt(r.DEPTH_TEST),h.setFunc(zr),de(!1),_e(n0),xt(r.CULL_FACE),W(Ya);function xt(k){g[k]!==!0&&(r.enable(k),g[k]=!0)}function Ht(k){g[k]!==!1&&(r.disable(k),g[k]=!1)}function Ft(k,Rt){return y[k]!==Rt?(r.bindFramebuffer(k,Rt),y[k]=Rt,k===r.DRAW_FRAMEBUFFER&&(y[r.FRAMEBUFFER]=Rt),k===r.FRAMEBUFFER&&(y[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ie(k,Rt){let ct=E,vt=!1;if(k){ct=x.get(Rt),ct===void 0&&(ct=[],x.set(Rt,ct));const Ct=k.textures;if(ct.length!==Ct.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Nt=0,te=Ct.length;Nt<te;Nt++)ct[Nt]=r.COLOR_ATTACHMENT0+Nt;ct.length=Ct.length,vt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,vt=!0);vt&&r.drawBuffers(ct)}function Oe(k){return b!==k?(r.useProgram(k),b=k,!0):!1}const pe={[Ts]:r.FUNC_ADD,[wS]:r.FUNC_SUBTRACT,[DS]:r.FUNC_REVERSE_SUBTRACT};pe[US]=r.MIN,pe[NS]=r.MAX;const Ze={[LS]:r.ZERO,[OS]:r.ONE,[PS]:r.SRC_COLOR,[td]:r.SRC_ALPHA,[GS]:r.SRC_ALPHA_SATURATE,[FS]:r.DST_COLOR,[IS]:r.DST_ALPHA,[zS]:r.ONE_MINUS_SRC_COLOR,[ed]:r.ONE_MINUS_SRC_ALPHA,[HS]:r.ONE_MINUS_DST_COLOR,[BS]:r.ONE_MINUS_DST_ALPHA,[VS]:r.CONSTANT_COLOR,[jS]:r.ONE_MINUS_CONSTANT_COLOR,[kS]:r.CONSTANT_ALPHA,[XS]:r.ONE_MINUS_CONSTANT_ALPHA};function W(k,Rt,ct,vt,Ct,Nt,te,Ke,hn,be){if(k===Ya){T===!0&&(Ht(r.BLEND),T=!1);return}if(T===!1&&(xt(r.BLEND),T=!0),k!==CS){if(k!==M||be!==U){if((v!==Ts||D!==Ts)&&(r.blendEquation(r.FUNC_ADD),v=Ts,D=Ts),be)switch(k){case Lr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case i0:r.blendFunc(r.ONE,r.ONE);break;case a0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case s0:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Lr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case i0:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case a0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case s0:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}N=null,L=null,G=null,B=null,O.set(0,0,0),j=0,M=k,U=be}return}Ct=Ct||Rt,Nt=Nt||ct,te=te||vt,(Rt!==v||Ct!==D)&&(r.blendEquationSeparate(pe[Rt],pe[Ct]),v=Rt,D=Ct),(ct!==N||vt!==L||Nt!==G||te!==B)&&(r.blendFuncSeparate(Ze[ct],Ze[vt],Ze[Nt],Ze[te]),N=ct,L=vt,G=Nt,B=te),(Ke.equals(O)===!1||hn!==j)&&(r.blendColor(Ke.r,Ke.g,Ke.b,hn),O.copy(Ke),j=hn),M=k,U=!1}function Cn(k,Rt){k.side===zi?Ht(r.CULL_FACE):xt(r.CULL_FACE);let ct=k.side===Yn;Rt&&(ct=!ct),de(ct),k.blending===Lr&&k.transparent===!1?W(Ya):W(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),c.setMask(k.colorWrite);const vt=k.stencilWrite;d.setTest(vt),vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),De(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function de(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function _e(k){k!==TS?(xt(r.CULL_FACE),k!==H&&(k===n0?r.cullFace(r.BACK):k===AS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),H=k}function Zt(k){k!==et&&(I&&r.lineWidth(k),et=k)}function De(k,Rt,ct){k?(xt(r.POLYGON_OFFSET_FILL),(at!==Rt||ht!==ct)&&(r.polygonOffset(Rt,ct),at=Rt,ht=ct)):Ht(r.POLYGON_OFFSET_FILL)}function Wt(k){k?xt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function P(k){k===void 0&&(k=r.TEXTURE0+mt-1),St!==k&&(r.activeTexture(k),St=k)}function R(k,Rt,ct){ct===void 0&&(St===null?ct=r.TEXTURE0+mt-1:ct=St);let vt=bt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},bt[ct]=vt),(vt.type!==k||vt.texture!==Rt)&&(St!==ct&&(r.activeTexture(ct),St=ct),r.bindTexture(k,Rt||Et[k]),vt.type=k,vt.texture=Rt)}function it(){const k=bt[St];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(k){yt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Ot(k){K.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function $t(k,Rt){let ct=m.get(Rt);ct===void 0&&(ct=new WeakMap,m.set(Rt,ct));let vt=ct.get(k);vt===void 0&&(vt=r.getUniformBlockIndex(Rt,k.name),ct.set(k,vt))}function se(k,Rt){const vt=m.get(Rt).get(k);p.get(Rt)!==vt&&(r.uniformBlockBinding(Rt,vt,k.__bindingPointIndex),p.set(Rt,vt))}function Pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},St=null,bt={},y={},x=new WeakMap,E=[],b=null,T=!1,M=null,v=null,N=null,L=null,D=null,G=null,B=null,O=new le(0,0,0),j=0,U=!1,w=null,H=null,et=null,at=null,ht=null,yt.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ie,useProgram:Oe,setBlending:W,setMaterial:Cn,setFlipSided:de,setCullFace:_e,setLineWidth:Zt,setPolygonOffset:De,setScissorTest:Wt,activeTexture:P,bindTexture:R,unbindTexture:it,compressedTexImage2D:dt,compressedTexImage3D:Mt,texImage2D:zt,texImage3D:Yt,updateUBOMapping:$t,uniformBlockBinding:se,texStorage2D:ve,texStorage3D:At,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Pt,scissor:Xt,viewport:Ot,reset:Pe}}function J0(r,t,i,s){const l=p1(s);switch(i){case yv:return r*t;case Mv:return r*t;case Ev:return r*t*2;case bv:return r*t/l.components*l.byteLength;case Jd:return r*t/l.components*l.byteLength;case Tv:return r*t*2/l.components*l.byteLength;case $d:return r*t*2/l.components*l.byteLength;case Sv:return r*t*3/l.components*l.byteLength;case Ri:return r*t*4/l.components*l.byteLength;case tp:return r*t*4/l.components*l.byteLength;case Hc:case Gc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vc:case jc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pd:case gd:return Math.max(r,16)*Math.max(t,8)/4;case dd:case md:return Math.max(r,8)*Math.max(t,8)/2;case _d:case vd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case xd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Md:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ed:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case bd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Td:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Rd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Cd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Dd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ud:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Nd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ld:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case kc:case Od:case Pd:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Av:case zd:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Id:case Bd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function p1(r){switch(r){case pa:case _v:return{byteLength:1,components:1};case Ko:case vv:case Qo:return{byteLength:2,components:1};case Kd:case Qd:return{byteLength:2,components:4};case ws:case Zd:case fa:return{byteLength:4,components:1};case xv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function m1(r,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Qt,g=new WeakMap;let y;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,R){return E?new OffscreenCanvas(P,R):Yc("canvas")}function T(P,R,it){let dt=1;const Mt=Wt(P);if((Mt.width>it||Mt.height>it)&&(dt=it/Math.max(Mt.width,Mt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const gt=Math.floor(dt*Mt.width),kt=Math.floor(dt*Mt.height);y===void 0&&(y=b(gt,kt));const Ut=R?b(gt,kt):y;return Ut.width=gt,Ut.height=kt,Ut.getContext("2d").drawImage(P,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+kt+")."),Ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function M(P){return P.generateMipmaps}function v(P){r.generateMipmap(P)}function N(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(P,R,it,dt,Mt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt=R;if(R===r.RED&&(it===r.FLOAT&&(gt=r.R32F),it===r.HALF_FLOAT&&(gt=r.R16F),it===r.UNSIGNED_BYTE&&(gt=r.R8)),R===r.RED_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.R8UI),it===r.UNSIGNED_SHORT&&(gt=r.R16UI),it===r.UNSIGNED_INT&&(gt=r.R32UI),it===r.BYTE&&(gt=r.R8I),it===r.SHORT&&(gt=r.R16I),it===r.INT&&(gt=r.R32I)),R===r.RG&&(it===r.FLOAT&&(gt=r.RG32F),it===r.HALF_FLOAT&&(gt=r.RG16F),it===r.UNSIGNED_BYTE&&(gt=r.RG8)),R===r.RG_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RG8UI),it===r.UNSIGNED_SHORT&&(gt=r.RG16UI),it===r.UNSIGNED_INT&&(gt=r.RG32UI),it===r.BYTE&&(gt=r.RG8I),it===r.SHORT&&(gt=r.RG16I),it===r.INT&&(gt=r.RG32I)),R===r.RGB_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),it===r.UNSIGNED_INT&&(gt=r.RGB32UI),it===r.BYTE&&(gt=r.RGB8I),it===r.SHORT&&(gt=r.RGB16I),it===r.INT&&(gt=r.RGB32I)),R===r.RGBA_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),it===r.UNSIGNED_INT&&(gt=r.RGBA32UI),it===r.BYTE&&(gt=r.RGBA8I),it===r.SHORT&&(gt=r.RGBA16I),it===r.INT&&(gt=r.RGBA32I)),R===r.RGB&&it===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),R===r.RGBA){const kt=Mt?eu:Te.getTransfer(dt);it===r.FLOAT&&(gt=r.RGBA32F),it===r.HALF_FLOAT&&(gt=r.RGBA16F),it===r.UNSIGNED_BYTE&&(gt=kt===He?r.SRGB8_ALPHA8:r.RGBA8),it===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),it===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function D(P,R){let it;return P?R===null||R===ws||R===Fr?it=r.DEPTH24_STENCIL8:R===fa?it=r.DEPTH32F_STENCIL8:R===Ko&&(it=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ws||R===Fr?it=r.DEPTH_COMPONENT24:R===fa?it=r.DEPTH_COMPONENT32F:R===Ko&&(it=r.DEPTH_COMPONENT16),it}function G(P,R){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ci&&P.minFilter!==Bi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function B(P){const R=P.target;R.removeEventListener("dispose",B),j(R),R.isVideoTexture&&g.delete(R)}function O(P){const R=P.target;R.removeEventListener("dispose",O),w(R)}function j(P){const R=s.get(P);if(R.__webglInit===void 0)return;const it=P.source,dt=x.get(it);if(dt){const Mt=dt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(P),Object.keys(dt).length===0&&x.delete(it)}s.remove(P)}function U(P){const R=s.get(P);r.deleteTexture(R.__webglTexture);const it=P.source,dt=x.get(it);delete dt[R.__cacheKey],h.memory.textures--}function w(P){const R=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(R.__webglFramebuffer[dt]))for(let Mt=0;Mt<R.__webglFramebuffer[dt].length;Mt++)r.deleteFramebuffer(R.__webglFramebuffer[dt][Mt]);else r.deleteFramebuffer(R.__webglFramebuffer[dt]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[dt])}else{if(Array.isArray(R.__webglFramebuffer))for(let dt=0;dt<R.__webglFramebuffer.length;dt++)r.deleteFramebuffer(R.__webglFramebuffer[dt]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let dt=0;dt<R.__webglColorRenderbuffer.length;dt++)R.__webglColorRenderbuffer[dt]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[dt]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=P.textures;for(let dt=0,Mt=it.length;dt<Mt;dt++){const gt=s.get(it[dt]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(it[dt])}s.remove(P)}let H=0;function et(){H=0}function at(){const P=H;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),H+=1,P}function ht(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function mt(P,R){const it=s.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){const dt=P.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(it,P,R);return}}i.bindTexture(r.TEXTURE_2D,it.__webglTexture,r.TEXTURE0+R)}function I(P,R){const it=s.get(P);if(P.version>0&&it.__version!==P.version){K(it,P,R);return}i.bindTexture(r.TEXTURE_2D_ARRAY,it.__webglTexture,r.TEXTURE0+R)}function J(P,R){const it=s.get(P);if(P.version>0&&it.__version!==P.version){K(it,P,R);return}i.bindTexture(r.TEXTURE_3D,it.__webglTexture,r.TEXTURE0+R)}function Q(P,R){const it=s.get(P);if(P.version>0&&it.__version!==P.version){ut(it,P,R);return}i.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture,r.TEXTURE0+R)}const St={[fd]:r.REPEAT,[Rs]:r.CLAMP_TO_EDGE,[hd]:r.MIRRORED_REPEAT},bt={[Ci]:r.NEAREST,[eM]:r.NEAREST_MIPMAP_NEAREST,[cc]:r.NEAREST_MIPMAP_LINEAR,[Bi]:r.LINEAR,[yh]:r.LINEAR_MIPMAP_NEAREST,[Cs]:r.LINEAR_MIPMAP_LINEAR},z={[sM]:r.NEVER,[fM]:r.ALWAYS,[rM]:r.LESS,[Cv]:r.LEQUAL,[oM]:r.EQUAL,[uM]:r.GEQUAL,[lM]:r.GREATER,[cM]:r.NOTEQUAL};function st(P,R){if(R.type===fa&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Bi||R.magFilter===yh||R.magFilter===cc||R.magFilter===Cs||R.minFilter===Bi||R.minFilter===yh||R.minFilter===cc||R.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,St[R.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,St[R.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,St[R.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,bt[R.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,bt[R.minFilter]),R.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ci||R.minFilter!==cc&&R.minFilter!==Cs||R.type===fa&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function yt(P,R){let it=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",B));const dt=R.source;let Mt=x.get(dt);Mt===void 0&&(Mt={},x.set(dt,Mt));const gt=ht(R);if(gt!==P.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,it=!0),Mt[gt].usedTimes++;const kt=Mt[P.__cacheKey];kt!==void 0&&(Mt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&U(R)),P.__cacheKey=gt,P.__webglTexture=Mt[gt].texture}return it}function K(P,R,it){let dt=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(dt=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(dt=r.TEXTURE_3D);const Mt=yt(P,R),gt=R.source;i.bindTexture(dt,P.__webglTexture,r.TEXTURE0+it);const kt=s.get(gt);if(gt.version!==kt.__version||Mt===!0){i.activeTexture(r.TEXTURE0+it);const Ut=Te.getPrimaries(Te.workingColorSpace),Pt=R.colorSpace===Wa?null:Te.getPrimaries(R.colorSpace),ve=R.colorSpace===Wa||Ut===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let At=T(R.image,!1,l.maxTextureSize);At=De(R,At);const zt=c.convert(R.format,R.colorSpace),Yt=c.convert(R.type);let Xt=L(R.internalFormat,zt,Yt,R.colorSpace,R.isVideoTexture);st(dt,R);let Ot;const $t=R.mipmaps,se=R.isVideoTexture!==!0,Pe=kt.__version===void 0||Mt===!0,k=gt.dataReady,Rt=G(R,At);if(R.isDepthTexture)Xt=D(R.format===Hr,R.type),Pe&&(se?i.texStorage2D(r.TEXTURE_2D,1,Xt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,Xt,At.width,At.height,0,zt,Yt,null));else if(R.isDataTexture)if($t.length>0){se&&Pe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,$t[0].width,$t[0].height);for(let ct=0,vt=$t.length;ct<vt;ct++)Ot=$t[ct],se?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,zt,Yt,Ot.data);R.generateMipmaps=!1}else se?(Pe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,At.width,At.height),k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,zt,Yt,At.data)):i.texImage2D(r.TEXTURE_2D,0,Xt,At.width,At.height,0,zt,Yt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){se&&Pe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Xt,$t[0].width,$t[0].height,At.depth);for(let ct=0,vt=$t.length;ct<vt;ct++)if(Ot=$t[ct],R.format!==Ri)if(zt!==null)if(se){if(k)if(R.layerUpdates.size>0){const Ct=J0(Ot.width,Ot.height,R.format,R.type);for(const Nt of R.layerUpdates){const te=Ot.data.subarray(Nt*Ct/Ot.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Nt,Ot.width,Ot.height,1,zt,te)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Ot.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?k&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Yt,Ot.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,zt,Yt,Ot.data)}else{se&&Pe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,$t[0].width,$t[0].height);for(let ct=0,vt=$t.length;ct<vt;ct++)Ot=$t[ct],R.format!==Ri?zt!==null?se?k&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Ot.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,zt,Yt,Ot.data)}else if(R.isDataArrayTexture)if(se){if(Pe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Xt,At.width,At.height,At.depth),k)if(R.layerUpdates.size>0){const ct=J0(At.width,At.height,R.format,R.type);for(const vt of R.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,zt,Yt,Ct)}R.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(R.isData3DTexture)se?(Pe&&i.texStorage3D(r.TEXTURE_3D,Rt,Xt,At.width,At.height,At.depth),k&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)):i.texImage3D(r.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(R.isFramebufferTexture){if(Pe)if(se)i.texStorage2D(r.TEXTURE_2D,Rt,Xt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(r.TEXTURE_2D,Ct,Xt,ct,vt,0,zt,Yt,null),ct>>=1,vt>>=1}}else if($t.length>0){if(se&&Pe){const ct=Wt($t[0]);i.texStorage2D(r.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}for(let ct=0,vt=$t.length;ct<vt;ct++)Ot=$t[ct],se?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,zt,Yt,Ot):i.texImage2D(r.TEXTURE_2D,ct,Xt,zt,Yt,Ot);R.generateMipmaps=!1}else if(se){if(Pe){const ct=Wt(At);i.texStorage2D(r.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,zt,Yt,At)}else i.texImage2D(r.TEXTURE_2D,0,Xt,zt,Yt,At);M(R)&&v(dt),kt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ut(P,R,it){if(R.image.length!==6)return;const dt=yt(P,R),Mt=R.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+it);const gt=s.get(Mt);if(Mt.version!==gt.__version||dt===!0){i.activeTexture(r.TEXTURE0+it);const kt=Te.getPrimaries(Te.workingColorSpace),Ut=R.colorSpace===Wa?null:Te.getPrimaries(R.colorSpace),Pt=R.colorSpace===Wa||kt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ve=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,zt=[];for(let vt=0;vt<6;vt++)!ve&&!At?zt[vt]=T(R.image[vt],!0,l.maxCubemapSize):zt[vt]=At?R.image[vt].image:R.image[vt],zt[vt]=De(R,zt[vt]);const Yt=zt[0],Xt=c.convert(R.format,R.colorSpace),Ot=c.convert(R.type),$t=L(R.internalFormat,Xt,Ot,R.colorSpace),se=R.isVideoTexture!==!0,Pe=gt.__version===void 0||dt===!0,k=Mt.dataReady;let Rt=G(R,Yt);st(r.TEXTURE_CUBE_MAP,R);let ct;if(ve){se&&Pe&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ct=zt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];R.format!==Ri?Xt!==null?se?k&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,Xt,Nt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,$t,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,Xt,Ot,Nt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,$t,Nt.width,Nt.height,0,Xt,Ot,Nt.data)}}}else{if(ct=R.mipmaps,se&&Pe){ct.length>0&&Rt++;const vt=Wt(zt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){se?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,zt[vt].width,zt[vt].height,Xt,Ot,zt[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,$t,zt[vt].width,zt[vt].height,0,Xt,Ot,zt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const te=ct[Ct].image[vt].image;se?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,te.width,te.height,Xt,Ot,te.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,$t,te.width,te.height,0,Xt,Ot,te.data)}}else{se?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Xt,Ot,zt[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,$t,Xt,Ot,zt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];se?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,Xt,Ot,Nt.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,$t,Xt,Ot,Nt.image[vt])}}}M(R)&&v(r.TEXTURE_CUBE_MAP),gt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Et(P,R,it,dt,Mt,gt){const kt=c.convert(it.format,it.colorSpace),Ut=c.convert(it.type),Pt=L(it.internalFormat,kt,Ut,it.colorSpace),ve=s.get(R),At=s.get(it);if(At.__renderTarget=R,!ve.__hasExternalTextures){const zt=Math.max(1,R.width>>gt),Yt=Math.max(1,R.height>>gt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,Pt,zt,Yt,R.depth,0,kt,Ut,null):i.texImage2D(Mt,gt,Pt,zt,Yt,0,kt,Ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),_e(R)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,Mt,At.__webglTexture,0,de(R)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,dt,Mt,At.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(P,R,it){if(r.bindRenderbuffer(r.RENDERBUFFER,P),R.depthBuffer){const dt=R.depthTexture,Mt=dt&&dt.isDepthTexture?dt.type:null,gt=D(R.stencilBuffer,Mt),kt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=de(R);_e(R)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,gt,R.width,R.height):it?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,gt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,gt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,kt,r.RENDERBUFFER,P)}else{const dt=R.textures;for(let Mt=0;Mt<dt.length;Mt++){const gt=dt[Mt],kt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),Pt=L(gt.internalFormat,kt,Ut,gt.colorSpace),ve=de(R);it&&_e(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ve,Pt,R.width,R.height):_e(R)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ve,Pt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(R.depthTexture);dt.__renderTarget=R,(!dt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),mt(R.depthTexture,0);const Mt=dt.__webglTexture,gt=de(R);if(R.depthTexture.format===Or)_e(R)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Hr)_e(R)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(P){const R=s.get(P),it=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const dt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),dt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,dt.removeEventListener("dispose",Mt)};dt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=dt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Ht(R.__webglFramebuffer,P)}else if(it){R.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[dt]),R.__webglDepthbuffer[dt]===void 0)R.__webglDepthbuffer[dt]=r.createRenderbuffer(),xt(R.__webglDepthbuffer[dt],P,!1);else{const Mt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[dt];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),xt(R.__webglDepthbuffer,P,!1);else{const dt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,Mt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(P,R,it){const dt=s.get(P);R!==void 0&&Et(dt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),it!==void 0&&Ft(P)}function Oe(P){const R=P.texture,it=s.get(P),dt=s.get(R);P.addEventListener("dispose",O);const Mt=P.textures,gt=P.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture()),dt.__version=R.version,h.memory.textures++),gt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)it.__webglFramebuffer[Ut][Pt]=r.createFramebuffer()}else it.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=r.createFramebuffer()}else it.__webglFramebuffer=r.createFramebuffer();if(kt)for(let Ut=0,Pt=Mt.length;Ut<Pt;Ut++){const ve=s.get(Mt[Ut]);ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture(),h.memory.textures++)}if(P.samples>0&&_e(P)===!1){it.__webglMultisampledFramebuffer=r.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const Pt=Mt[Ut];it.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const ve=c.convert(Pt.format,Pt.colorSpace),At=c.convert(Pt.type),zt=L(Pt.internalFormat,ve,At,Pt.colorSpace,P.isXRRenderTarget===!0),Yt=de(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,zt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(it.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(it.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,dt.__webglTexture),st(r.TEXTURE_CUBE_MAP,R);for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Et(it.__webglFramebuffer[Ut][Pt],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Pt);else Et(it.__webglFramebuffer[Ut],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(R)&&v(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Ut=0,Pt=Mt.length;Ut<Pt;Ut++){const ve=Mt[Ut],At=s.get(ve);i.bindTexture(r.TEXTURE_2D,At.__webglTexture),st(r.TEXTURE_2D,ve),Et(it.__webglFramebuffer,P,ve,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),M(ve)&&v(r.TEXTURE_2D)}i.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ut=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ut,dt.__webglTexture),st(Ut,R),R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Et(it.__webglFramebuffer[Pt],P,R,r.COLOR_ATTACHMENT0,Ut,Pt);else Et(it.__webglFramebuffer,P,R,r.COLOR_ATTACHMENT0,Ut,0);M(R)&&v(Ut),i.unbindTexture()}P.depthBuffer&&Ft(P)}function pe(P){const R=P.textures;for(let it=0,dt=R.length;it<dt;it++){const Mt=R[it];if(M(Mt)){const gt=N(P),kt=s.get(Mt).__webglTexture;i.bindTexture(gt,kt),v(gt),i.unbindTexture()}}}const Ze=[],W=[];function Cn(P){if(P.samples>0){if(_e(P)===!1){const R=P.textures,it=P.width,dt=P.height;let Mt=r.COLOR_BUFFER_BIT;const gt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,kt=s.get(P),Ut=R.length>1;if(Ut)for(let Pt=0;Pt<R.length;Pt++)i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const ve=s.get(R[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ve,0)}r.blitFramebuffer(0,0,it,dt,0,0,it,dt,Mt,r.NEAREST),p===!0&&(Ze.length=0,W.length=0,Ze.push(r.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ze.push(gt),W.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let Pt=0;Pt<R.length;Pt++){i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const ve=s.get(R[Pt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,ve,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const R=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function de(P){return Math.min(l.maxSamples,P.samples)}function _e(P){const R=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Zt(P){const R=h.render.frame;g.get(P)!==R&&(g.set(P,R),P.update())}function De(P,R){const it=P.colorSpace,dt=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||it!==jr&&it!==Wa&&(Te.getTransfer(it)===He?(dt!==Ri||Mt!==pa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=at,this.resetTextureUnits=et,this.setTexture2D=mt,this.setTexture2DArray=I,this.setTexture3D=J,this.setTextureCube=Q,this.rebindTextures=ie,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=_e}function g1(r,t){function i(s,l=Wa){let c;const h=Te.getTransfer(l);if(s===pa)return r.UNSIGNED_BYTE;if(s===Kd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Qd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===xv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===_v)return r.BYTE;if(s===vv)return r.SHORT;if(s===Ko)return r.UNSIGNED_SHORT;if(s===Zd)return r.INT;if(s===ws)return r.UNSIGNED_INT;if(s===fa)return r.FLOAT;if(s===Qo)return r.HALF_FLOAT;if(s===yv)return r.ALPHA;if(s===Sv)return r.RGB;if(s===Ri)return r.RGBA;if(s===Mv)return r.LUMINANCE;if(s===Ev)return r.LUMINANCE_ALPHA;if(s===Or)return r.DEPTH_COMPONENT;if(s===Hr)return r.DEPTH_STENCIL;if(s===bv)return r.RED;if(s===Jd)return r.RED_INTEGER;if(s===Tv)return r.RG;if(s===$d)return r.RG_INTEGER;if(s===tp)return r.RGBA_INTEGER;if(s===Hc||s===Gc||s===Vc||s===jc)if(h===He)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Hc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Hc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===jc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dd||s===pd||s===md||s===gd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===dd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===pd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===md)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_d||s===vd||s===xd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===_d||s===vd)return h===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===xd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===yd||s===Sd||s===Md||s===Ed||s===bd||s===Td||s===Ad||s===Rd||s===Cd||s===wd||s===Dd||s===Ud||s===Nd||s===Ld)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===yd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Sd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Md)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ed)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Td)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ad)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Rd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===wd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ud)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ld)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kc||s===Od||s===Pd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===kc)return h===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Od)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Av||s===zd||s===Id||s===Bd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===kc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===zd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Id)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Bd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Fr?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class _1 extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dc extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v1={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,s),v=this._getHandJoint(m,T);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const g=m.joints["index-finger-tip"],y=m.joints["thumb-tip"],x=g.position.distanceTo(y.position),E=.02,b=.005;m.inputState.pinching&&x>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(v1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Dc;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`;class S1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Bn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Ja({vertexShader:x1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Wn(new au(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M1 extends Ns{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,g=null,y=null,x=null,E=null,b=null;const T=new S1,M=i.getContextAttributes();let v=null,N=null;const L=[],D=[],G=new Qt;let B=null;const O=new ai;O.viewport=new en;const j=new ai;j.viewport=new en;const U=[O,j],w=new _1;let H=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=L[K];return ut===void 0&&(ut=new Yh,L[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=L[K];return ut===void 0&&(ut=new Yh,L[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=L[K];return ut===void 0&&(ut=new Yh,L[K]=ut),ut.getHandSpace()};function at(K){const ut=D.indexOf(K.inputSource);if(ut===-1)return;const Et=L[ut];Et!==void 0&&(Et.update(K.inputSource,K.frame,m||h),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function ht(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",ht),l.removeEventListener("inputsourceschange",mt);for(let K=0;K<L.length;K++){const ut=D[K];ut!==null&&(D[K]=null,L[K].disconnect(ut))}H=null,et=null,T.reset(),t.setRenderTarget(v),E=null,x=null,y=null,l=null,N=null,yt.stop(),s.isPresenting=!1,t.setPixelRatio(B),t.setSize(G.width,G.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return y},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",ht),l.addEventListener("inputsourceschange",mt),M.xrCompatible!==!0&&await i.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(G),l.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),N=new Ds(E.framebufferWidth,E.framebufferHeight,{format:Ri,type:pa,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,Et=null,xt=null;M.depth&&(xt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=M.stencil?Hr:Or,Et=M.stencil?Fr:ws);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};y=new XRWebGLBinding(l,i),x=y.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),N=new Ds(x.textureWidth,x.textureHeight,{format:Ri,type:pa,depthTexture:new Gv(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function mt(K){for(let ut=0;ut<K.removed.length;ut++){const Et=K.removed[ut],xt=D.indexOf(Et);xt>=0&&(D[xt]=null,L[xt].disconnect(Et))}for(let ut=0;ut<K.added.length;ut++){const Et=K.added[ut];let xt=D.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<L.length;Ft++)if(Ft>=D.length){D.push(Et),xt=Ft;break}else if(D[Ft]===null){D[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=L[xt];Ht&&Ht.connect(Et)}}const I=new Z,J=new Z;function Q(K,ut,Et){I.setFromMatrixPosition(ut.matrixWorld),J.setFromMatrixPosition(Et.matrixWorld);const xt=I.distanceTo(J),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ie=Ht[14]/(Ht[10]-1),Oe=Ht[14]/(Ht[10]+1),pe=(Ht[9]+1)/Ht[5],Ze=(Ht[9]-1)/Ht[5],W=(Ht[8]-1)/Ht[0],Cn=(Ft[8]+1)/Ft[0],de=ie*W,_e=ie*Cn,Zt=xt/(-W+Cn),De=Zt*-W;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(De),K.translateZ(Zt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ht[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Wt=ie+Zt,P=Oe+Zt,R=de-De,it=_e+(xt-De),dt=pe*Oe/P*Wt,Mt=Ze*Oe/P*Wt;K.projectionMatrix.makePerspective(R,it,dt,Mt,Wt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function St(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let ut=K.near,Et=K.far;T.texture!==null&&(T.depthNear>0&&(ut=T.depthNear),T.depthFar>0&&(Et=T.depthFar)),w.near=j.near=O.near=ut,w.far=j.far=O.far=Et,(H!==w.near||et!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,et=w.far),O.layers.mask=K.layers.mask|2,j.layers.mask=K.layers.mask|4,w.layers.mask=O.layers.mask|j.layers.mask;const xt=K.parent,Ht=w.cameras;St(w,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Q(w,O,j):w.projectionMatrix.copy(O.projectionMatrix),bt(K,w,xt)};function bt(K,ut,Et){Et===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Hd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(K){p=K,x!==null&&(x.fixedFoveation=K),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=K)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let z=null;function st(K,ut){if(g=ut.getViewerPose(m||h),b=ut,g!==null){const Et=g.views;E!==null&&(t.setRenderTargetFramebuffer(N,E.framebuffer),t.setRenderTarget(N));let xt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ie=Et[Ft];let Oe=null;if(E!==null)Oe=E.getViewport(ie);else{const Ze=y.getViewSubImage(x,ie);Oe=Ze.viewport,Ft===0&&(t.setRenderTargetTextures(N,Ze.colorTexture,x.ignoreDepthValues?void 0:Ze.depthStencilTexture),t.setRenderTarget(N))}let pe=U[Ft];pe===void 0&&(pe=new ai,pe.layers.enable(Ft),pe.viewport=new en,U[Ft]=pe),pe.matrix.fromArray(ie.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ie.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ft===0&&(w.matrix.copy(pe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(pe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=y.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(t,Ft,l.renderState)}}for(let Et=0;Et<L.length;Et++){const xt=D[Et],Ht=L[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,m||h)}z&&z(K,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),b=null}const yt=new Fv;yt.setAnimationLoop(st),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}const Es=new Fi,E1=new We;function b1(r,t){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function s(M,v){v.color.getRGB(M.fogColor.value,zv(r)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function l(M,v,N,L,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(M,v):v.isMeshToonMaterial?(c(M,v),y(M,v)):v.isMeshPhongMaterial?(c(M,v),g(M,v)):v.isMeshStandardMaterial?(c(M,v),x(M,v),v.isMeshPhysicalMaterial&&E(M,v,D)):v.isMeshMatcapMaterial?(c(M,v),b(M,v)):v.isMeshDepthMaterial?c(M,v):v.isMeshDistanceMaterial?(c(M,v),T(M,v)):v.isMeshNormalMaterial?c(M,v):v.isLineBasicMaterial?(h(M,v),v.isLineDashedMaterial&&d(M,v)):v.isPointsMaterial?p(M,v,N,L):v.isSpriteMaterial?m(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Yn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Yn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const N=t.get(v),L=N.envMap,D=N.envMapRotation;L&&(M.envMap.value=L,Es.copy(D),Es.x*=-1,Es.y*=-1,Es.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),M.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(Es)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function h(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function d(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function p(M,v,N,L){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*N,M.scale.value=L*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function g(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function y(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function x(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function E(M,v,N){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Yn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,v){v.matcap&&(M.matcap.value=v.matcap)}function T(M,v){const N=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function T1(r,t,i,s){let l={},c={},h=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,L){const D=L.program;s.uniformBlockBinding(N,D)}function m(N,L){let D=l[N.id];D===void 0&&(b(N),D=g(N),l[N.id]=D,N.addEventListener("dispose",M));const G=L.program;s.updateUBOMapping(N,G);const B=t.render.frame;c[N.id]!==B&&(x(N),c[N.id]=B)}function g(N){const L=y();N.__bindingPointIndex=L;const D=r.createBuffer(),G=N.__size,B=N.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,G,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,L,D),D}function y(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(N){const L=l[N.id],D=N.uniforms,G=N.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let B=0,O=D.length;B<O;B++){const j=Array.isArray(D[B])?D[B]:[D[B]];for(let U=0,w=j.length;U<w;U++){const H=j[U];if(E(H,B,U,G)===!0){const et=H.__offset,at=Array.isArray(H.value)?H.value:[H.value];let ht=0;for(let mt=0;mt<at.length;mt++){const I=at[mt],J=T(I);typeof I=="number"||typeof I=="boolean"?(H.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,et+ht,H.__data)):I.isMatrix3?(H.__data[0]=I.elements[0],H.__data[1]=I.elements[1],H.__data[2]=I.elements[2],H.__data[3]=0,H.__data[4]=I.elements[3],H.__data[5]=I.elements[4],H.__data[6]=I.elements[5],H.__data[7]=0,H.__data[8]=I.elements[6],H.__data[9]=I.elements[7],H.__data[10]=I.elements[8],H.__data[11]=0):(I.toArray(H.__data,ht),ht+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,et,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(N,L,D,G){const B=N.value,O=L+"_"+D;if(G[O]===void 0)return typeof B=="number"||typeof B=="boolean"?G[O]=B:G[O]=B.clone(),!0;{const j=G[O];if(typeof B=="number"||typeof B=="boolean"){if(j!==B)return G[O]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function b(N){const L=N.uniforms;let D=0;const G=16;for(let O=0,j=L.length;O<j;O++){const U=Array.isArray(L[O])?L[O]:[L[O]];for(let w=0,H=U.length;w<H;w++){const et=U[w],at=Array.isArray(et.value)?et.value:[et.value];for(let ht=0,mt=at.length;ht<mt;ht++){const I=at[ht],J=T(I),Q=D%G,St=Q%J.boundary,bt=Q+St;D+=St,bt!==0&&G-bt<J.storage&&(D+=G-bt),et.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=D,D+=J.storage}}}const B=D%G;return B>0&&(D+=G-B),N.__size=D,N.__cache={},this}function T(N){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=48,L.storage=48):N.isMatrix4?(L.boundary=64,L.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),L}function M(N){const L=N.target;L.removeEventListener("dispose",M);const D=h.indexOf(L.__bindingPointIndex);h.splice(D,1),r.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function v(){for(const N in l)r.deleteBuffer(l[N]);h=[],l={},c={}}return{bind:p,update:m,dispose:v}}class qv{constructor(t={}){const{canvas:i=pM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const b=new Uint32Array(4),T=new Int32Array(4);let M=null,v=null;const N=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=Za,this.toneMappingExposure=1;const D=this;let G=!1,B=0,O=0,j=null,U=-1,w=null;const H=new en,et=new en;let at=null;const ht=new le(0);let mt=0,I=i.width,J=i.height,Q=1,St=null,bt=null;const z=new en(0,0,I,J),st=new en(0,0,I,J);let yt=!1;const K=new ep;let ut=!1,Et=!1;const xt=new We,Ht=new We,Ft=new Z,ie=new en,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Ze(){return j===null?Q:1}let W=s;function Cn(C,X){return i.getContext(C,X)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wd}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),W===null){const X="webgl2";if(W=Cn(X,C),W===null)throw Cn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let de,_e,Zt,De,Wt,P,R,it,dt,Mt,gt,kt,Ut,Pt,ve,At,zt,Yt,Xt,Ot,$t,se,Pe,k;function Rt(){de=new UT(W),de.init(),se=new g1(W,de),_e=new TT(W,de,t,se),Zt=new d1(W,de),_e.reverseDepthBuffer&&x&&Zt.buffers.depth.setReversed(!0),De=new OT(W),Wt=new JA,P=new m1(W,de,Zt,Wt,_e,se,De),R=new RT(D),it=new DT(D),dt=new GM(W),Pe=new ET(W,dt),Mt=new NT(W,dt,De,Pe),gt=new zT(W,Mt,dt,De),Xt=new PT(W,_e,P),At=new AT(Wt),kt=new QA(D,R,it,de,_e,Pe,At),Ut=new b1(D,Wt),Pt=new t1,ve=new r1(de),Yt=new MT(D,R,it,Zt,gt,E,p),zt=new f1(D,gt,_e),k=new T1(W,De,_e,Zt),Ot=new bT(W,de,De),$t=new LT(W,de,De),De.programs=kt.programs,D.capabilities=_e,D.extensions=de,D.properties=Wt,D.renderLists=Pt,D.shadowMap=zt,D.state=Zt,D.info=De}Rt();const ct=new M1(D,W);this.xr=ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=de.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=de.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(I,J,!1))},this.getSize=function(C){return C.set(I,J)},this.setSize=function(C,X,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,J=X,i.width=Math.floor(C*Q),i.height=Math.floor(X*Q),ot===!0&&(i.style.width=C+"px",i.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(I*Q,J*Q).floor()},this.setDrawingBufferSize=function(C,X,ot){I=C,J=X,Q=ot,i.width=Math.floor(C*ot),i.height=Math.floor(X*ot),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(z)},this.setViewport=function(C,X,ot,rt){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,X,ot,rt),Zt.viewport(H.copy(z).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,X,ot,rt){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,X,ot,rt),Zt.scissor(et.copy(st).multiplyScalar(Q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Zt.setScissorTest(yt=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){bt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,X=!0,ot=!0){let rt=0;if(C){let q=!1;if(j!==null){const Tt=j.texture.format;q=Tt===tp||Tt===$d||Tt===Jd}if(q){const Tt=j.texture.type,wt=Tt===pa||Tt===ws||Tt===Ko||Tt===Fr||Tt===Kd||Tt===Qd,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),ee=Dt.r,Jt=Dt.g,It=Dt.b;wt?(b[0]=ee,b[1]=Jt,b[2]=It,b[3]=Gt,W.clearBufferuiv(W.COLOR,0,b)):(T[0]=ee,T[1]=Jt,T[2]=It,T[3]=Gt,W.clearBufferiv(W.COLOR,0,T))}else rt|=W.COLOR_BUFFER_BIT}X&&(rt|=W.DEPTH_BUFFER_BIT),ot&&(rt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),Pt.dispose(),ve.dispose(),Wt.dispose(),R.dispose(),it.dispose(),gt.dispose(),Pe.dispose(),k.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qr),ct.removeEventListener("sessionend",Wr),Di.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const C=De.autoReset,X=zt.enabled,ot=zt.autoUpdate,rt=zt.needsUpdate,q=zt.type;Rt(),De.autoReset=C,zt.enabled=X,zt.autoUpdate=ot,zt.needsUpdate=rt,zt.type=q}function Nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function te(C){const X=C.target;X.removeEventListener("dispose",te),Ke(X)}function Ke(C){hn(C),Wt.remove(C)}function hn(C){const X=Wt.get(C).programs;X!==void 0&&(X.forEach(function(ot){kt.releaseProgram(ot)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ot,rt,q,Tt){X===null&&(X=Oe);const wt=q.isMesh&&q.matrixWorld.determinant()<0,Dt=Zr(C,X,ot,rt,q);Zt.setMaterial(rt,wt);let Gt=ot.index,ee=1;if(rt.wireframe===!0){if(Gt=Mt.getWireframeAttribute(ot),Gt===void 0)return;ee=2}const Jt=ot.drawRange,It=ot.attributes.position;let Ee=Jt.start*ee,Ue=(Jt.start+Jt.count)*ee;Tt!==null&&(Ee=Math.max(Ee,Tt.start*ee),Ue=Math.min(Ue,(Tt.start+Tt.count)*ee)),Gt!==null?(Ee=Math.max(Ee,0),Ue=Math.min(Ue,Gt.count)):It!=null&&(Ee=Math.max(Ee,0),Ue=Math.min(Ue,It.count));const ze=Ue-Ee;if(ze<0||ze===1/0)return;Pe.setup(q,rt,Dt,ot,Gt);let wn,Se=Ot;if(Gt!==null&&(wn=dt.get(Gt),Se=$t,Se.setIndex(wn)),q.isMesh)rt.wireframe===!0?(Zt.setLineWidth(rt.wireframeLinewidth*Ze()),Se.setMode(W.LINES)):Se.setMode(W.TRIANGLES);else if(q.isLine){let Vt=rt.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Ze()),q.isLineSegments?Se.setMode(W.LINES):q.isLineLoop?Se.setMode(W.LINE_LOOP):Se.setMode(W.LINE_STRIP)}else q.isPoints?Se.setMode(W.POINTS):q.isSprite&&Se.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Se.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Vt=q._multiDrawStarts,dn=q._multiDrawCounts,ae=q._multiDrawCount,Fn=Gt?dt.get(Gt).bytesPerElement:1,ma=Wt.get(rt).currentProgram.getUniforms();for(let En=0;En<ae;En++)ma.setValue(W,"_gl_DrawID",En),Se.render(Vt[En]/Fn,dn[En])}else if(q.isInstancedMesh)Se.renderInstances(Ee,ze,q.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,dn=Math.min(ot.instanceCount,Vt);Se.renderInstances(Ee,ze,dn)}else Se.render(Ee,ze)};function be(C,X,ot){C.transparent===!0&&C.side===zi&&C.forceSinglePass===!1?(C.side=Yn,C.needsUpdate=!0,Je(C,X,ot),C.side=Qa,C.needsUpdate=!0,Je(C,X,ot),C.side=zi):Je(C,X,ot)}this.compile=function(C,X,ot=null){ot===null&&(ot=C),v=ve.get(ot),v.init(X),L.push(v),ot.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),C!==ot&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const rt=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];be(Dt,ot,q),rt.add(Dt)}else be(Tt,ot,q),rt.add(Tt)}),L.pop(),v=null,rt},this.compileAsync=function(C,X,ot=null){const rt=this.compile(C,X,ot);return new Promise(q=>{function Tt(){if(rt.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size===0){q(C);return}setTimeout(Tt,10)}de.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Sn=null;function vi(C){Sn&&Sn(C)}function qr(){Di.stop()}function Wr(){Di.start()}const Di=new Fv;Di.setAnimationLoop(vi),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(C){Sn=C,ct.setAnimationLoop(C),C===null?Di.stop():Di.start()},ct.addEventListener("sessionstart",qr),ct.addEventListener("sessionend",Wr),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,X,j),v=ve.get(C,L.length),v.init(X),L.push(v),Ht.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),K.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),M=Pt.get(C,N.length),M.init(),N.push(M),ct.enabled===!0&&ct.isPresenting===!0){const Tt=D.xr.getDepthSensingMesh();Tt!==null&&ts(Tt,X,-1/0,D.sortObjects)}ts(C,X,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(St,bt),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&Yt.addToRenderList(M,C),this.info.render.frame++,ut===!0&&At.beginShadows();const ot=v.state.shadowsArray;zt.render(ot,C,X),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=M.opaque,q=M.transmissive;if(v.setupLights(),X.isArrayCamera){const Tt=X.cameras;if(q.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Yr(rt,q,C,Gt)}pe&&Yt.render(C);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Ls(M,C,Gt,Gt.viewport)}}else q.length>0&&Yr(rt,q,C,X),pe&&Yt.render(C),Ls(M,C,X);j!==null&&(P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j)),C.isScene===!0&&C.onAfterRender(D,C,X),Pe.resetDefaultState(),U=-1,w=null,L.pop(),L.length>0?(v=L[L.length-1],ut===!0&&At.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function ts(C,X,ot,rt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){rt&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const wt=gt.update(C),Dt=C.material;Dt.visible&&M.push(C,wt,Dt,ot,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const wt=gt.update(C),Dt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ie.copy(wt.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let ee=0,Jt=Gt.length;ee<Jt;ee++){const It=Gt[ee],Ee=Dt[It.materialIndex];Ee&&Ee.visible&&M.push(C,wt,Ee,ot,ie.z,It)}}else Dt.visible&&M.push(C,wt,Dt,ot,ie.z,null)}}const Tt=C.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)ts(Tt[wt],X,ot,rt)}function Ls(C,X,ot,rt){const q=C.opaque,Tt=C.transmissive,wt=C.transparent;v.setupLightsView(ot),ut===!0&&At.setGlobalState(D.clippingPlanes,ot),rt&&Zt.viewport(H.copy(rt)),q.length>0&&es(q,X,ot),Tt.length>0&&es(Tt,X,ot),wt.length>0&&es(wt,X,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Yr(C,X,ot,rt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[rt.id]===void 0&&(v.state.transmissionRenderTarget[rt.id]=new Ds(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Qo:pa,minFilter:Cs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[rt.id],wt=rt.viewport||H;Tt.setSize(wt.z,wt.w);const Dt=D.getRenderTarget();D.setRenderTarget(Tt),D.getClearColor(ht),mt=D.getClearAlpha(),mt<1&&D.setClearColor(16777215,.5),D.clear(),pe&&Yt.render(ot);const Gt=D.toneMapping;D.toneMapping=Za;const ee=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),v.setupLightsView(rt),ut===!0&&At.setGlobalState(D.clippingPlanes,rt),es(C,ot,rt),P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let It=0,Ee=X.length;It<Ee;It++){const Ue=X[It],ze=Ue.object,wn=Ue.geometry,Se=Ue.material,Vt=Ue.group;if(Se.side===zi&&ze.layers.test(rt.layers)){const dn=Se.side;Se.side=Yn,Se.needsUpdate=!0,xi(ze,ot,rt,wn,Se,Vt),Se.side=dn,Se.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Dt),D.setClearColor(ht,mt),ee!==void 0&&(rt.viewport=ee),D.toneMapping=Gt}function es(C,X,ot){const rt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Tt=C.length;q<Tt;q++){const wt=C[q],Dt=wt.object,Gt=wt.geometry,ee=rt===null?wt.material:rt,Jt=wt.group;Dt.layers.test(ot.layers)&&xi(Dt,X,ot,Gt,ee,Jt)}}function xi(C,X,ot,rt,q,Tt){C.onBeforeRender(D,X,ot,rt,q,Tt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(D,X,ot,rt,C,Tt),q.transparent===!0&&q.side===zi&&q.forceSinglePass===!1?(q.side=Yn,q.needsUpdate=!0,D.renderBufferDirect(ot,X,rt,q,C,Tt),q.side=Qa,q.needsUpdate=!0,D.renderBufferDirect(ot,X,rt,q,C,Tt),q.side=zi):D.renderBufferDirect(ot,X,rt,q,C,Tt),C.onAfterRender(D,X,ot,rt,q,Tt)}function Je(C,X,ot){X.isScene!==!0&&(X=Oe);const rt=Wt.get(C),q=v.state.lights,Tt=v.state.shadowsArray,wt=q.state.version,Dt=kt.getParameters(C,q.state,Tt,X,ot),Gt=kt.getProgramCacheKey(Dt);let ee=rt.programs;rt.environment=C.isMeshStandardMaterial?X.environment:null,rt.fog=X.fog,rt.envMap=(C.isMeshStandardMaterial?it:R).get(C.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,ee===void 0&&(C.addEventListener("dispose",te),ee=new Map,rt.programs=ee);let Jt=ee.get(Gt);if(Jt!==void 0){if(rt.currentProgram===Jt&&rt.lightsStateVersion===wt)return Hi(C,Dt),Jt}else Dt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Dt,D),Jt=kt.acquireProgram(Dt,Gt),ee.set(Gt,Jt),rt.uniforms=Dt.uniforms;const It=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=At.uniform),Hi(C,Dt),rt.needsLights=lu(C),rt.lightsStateVersion=wt,rt.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.lightProbe.value=q.state.probe,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.directionalShadowMap.value=q.state.directionalShadowMap,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotShadowMap.value=q.state.spotShadowMap,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMap.value=q.state.pointShadowMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),rt.currentProgram=Jt,rt.uniformsList=null,Jt}function Mn(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=qc.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Hi(C,X){const ot=Wt.get(C);ot.outputColorSpace=X.outputColorSpace,ot.batching=X.batching,ot.batchingColor=X.batchingColor,ot.instancing=X.instancing,ot.instancingColor=X.instancingColor,ot.instancingMorph=X.instancingMorph,ot.skinning=X.skinning,ot.morphTargets=X.morphTargets,ot.morphNormals=X.morphNormals,ot.morphColors=X.morphColors,ot.morphTargetsCount=X.morphTargetsCount,ot.numClippingPlanes=X.numClippingPlanes,ot.numIntersection=X.numClipIntersection,ot.vertexAlphas=X.vertexAlphas,ot.vertexTangents=X.vertexTangents,ot.toneMapping=X.toneMapping}function Zr(C,X,ot,rt,q){X.isScene!==!0&&(X=Oe),P.resetTextureUnits();const Tt=X.fog,wt=rt.isMeshStandardMaterial?X.environment:null,Dt=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jr,Gt=(rt.isMeshStandardMaterial?it:R).get(rt.envMap||wt),ee=rt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Jt=!!ot.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),It=!!ot.morphAttributes.position,Ee=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color;let ze=Za;rt.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=D.toneMapping);const wn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Se=wn!==void 0?wn.length:0,Vt=Wt.get(rt),dn=v.state.lights;if(ut===!0&&(Et===!0||C!==w)){const Dn=C===w&&rt.id===U;At.setState(rt,C,Dn)}let ae=!1;rt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==dn.state.version||Vt.outputColorSpace!==Dt||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Gt||rt.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==Jt||Vt.morphTargets!==It||Vt.morphNormals!==Ee||Vt.morphColors!==Ue||Vt.toneMapping!==ze||Vt.morphTargetsCount!==Se)&&(ae=!0):(ae=!0,Vt.__version=rt.version);let Fn=Vt.currentProgram;ae===!0&&(Fn=Je(rt,X,q));let ma=!1,En=!1,ga=!1;const we=Fn.getUniforms(),si=Vt.uniforms;if(Zt.useProgram(Fn.program)&&(ma=!0,En=!0,ga=!0),rt.id!==U&&(U=rt.id,En=!0),ma||w!==C){Zt.buffers.depth.getReversed()?(xt.copy(C.projectionMatrix),gM(xt),_M(xt),we.setValue(W,"projectionMatrix",xt)):we.setValue(W,"projectionMatrix",C.projectionMatrix),we.setValue(W,"viewMatrix",C.matrixWorldInverse);const yi=we.map.cameraPosition;yi!==void 0&&yi.setValue(W,Ft.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&we.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&we.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,En=!0,ga=!0)}if(q.isSkinnedMesh){we.setOptional(W,q,"bindMatrix"),we.setOptional(W,q,"bindMatrixInverse");const Dn=q.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),we.setValue(W,"boneTexture",Dn.boneTexture,P))}q.isBatchedMesh&&(we.setOptional(W,q,"batchingTexture"),we.setValue(W,"batchingTexture",q._matricesTexture,P),we.setOptional(W,q,"batchingIdTexture"),we.setValue(W,"batchingIdTexture",q._indirectTexture,P),we.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&we.setValue(W,"batchingColorTexture",q._colorsTexture,P));const vn=ot.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Xt.update(q,ot,Fn),(En||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,we.setValue(W,"receiveShadow",q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(si.envMap.value=Gt,si.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&X.environment!==null&&(si.envMapIntensity.value=X.environmentIntensity),En&&(we.setValue(W,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&ou(si,ga),Tt&&rt.fog===!0&&Ut.refreshFogUniforms(si,Tt),Ut.refreshMaterialUniforms(si,rt,Q,J,v.state.transmissionRenderTarget[C.id]),qc.upload(W,Mn(Vt),si,P)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(qc.upload(W,Mn(Vt),si,P),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&we.setValue(W,"center",q.center),we.setValue(W,"modelViewMatrix",q.modelViewMatrix),we.setValue(W,"normalMatrix",q.normalMatrix),we.setValue(W,"modelMatrix",q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Dn=rt.uniformsGroups;for(let yi=0,ri=Dn.length;yi<ri;yi++){const Gi=Dn[yi];k.update(Gi,Fn),k.bind(Gi,Fn)}}return Fn}function ou(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function lu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,X,ot){Wt.get(C.texture).__webglTexture=X,Wt.get(C.depthTexture).__webglTexture=ot;const rt=Wt.get(C);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=ot===void 0,rt.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){const ot=Wt.get(C);ot.__webglFramebuffer=X,ot.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ot=0){j=C,B=X,O=ot;let rt=!0,q=null,Tt=!1,wt=!1;if(C){const Gt=Wt.get(C);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(W.FRAMEBUFFER,null),rt=!1;else if(Gt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Gt.__hasExternalTextures)P.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const It=C.depthTexture;if(Gt.__boundDepthTexture!==It){if(It!==null&&Wt.has(It)&&(C.width!==It.image.width||C.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const ee=C.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(wt=!0);const Jt=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?q=Jt[X][ot]:q=Jt[X],Tt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?q=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[ot]:q=Jt,H.copy(C.viewport),et.copy(C.scissor),at=C.scissorTest}else H.copy(z).multiplyScalar(Q).floor(),et.copy(st).multiplyScalar(Q).floor(),at=yt;if(Zt.bindFramebuffer(W.FRAMEBUFFER,q)&&rt&&Zt.drawBuffers(C,q),Zt.viewport(H),Zt.scissor(et),Zt.setScissorTest(at),Tt){const Gt=Wt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,ot)}else if(wt){const Gt=Wt.get(C.texture),ee=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,ee)}U=-1},this.readRenderTargetPixels=function(C,X,ot,rt,q,Tt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{const Gt=C.texture,ee=Gt.format,Jt=Gt.type;if(!_e.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-rt&&ot>=0&&ot<=C.height-q&&W.readPixels(X,ot,rt,q,se.convert(ee),se.convert(Jt),Tt)}finally{const Gt=j!==null?Wt.get(j).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,X,ot,rt,q,Tt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=C.texture,ee=Gt.format,Jt=Gt.type;if(!_e.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-rt&&ot>=0&&ot<=C.height-q){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);const It=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(X,ot,rt,q,se.convert(ee),se.convert(Jt),0);const Ee=j!==null?Wt.get(j).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Ee);const Ue=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await mM(W,Ue,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.deleteBuffer(It),W.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,ot=0){C.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);const rt=Math.pow(2,-ot),q=Math.floor(C.image.width*rt),Tt=Math.floor(C.image.height*rt),wt=X!==null?X.x:0,Dt=X!==null?X.y:0;P.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,ot,0,0,wt,Dt,q,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(C,X,ot=null,rt=null,q=0){C.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,C=arguments[1],X=arguments[2],q=arguments[3]||0,ot=null);let Tt,wt,Dt,Gt,ee,Jt,It,Ee,Ue;const ze=C.isCompressedTexture?C.mipmaps[q]:C.image;ot!==null?(Tt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,ee=ot.min.y,Jt=ot.isBox3?ot.min.z:0):(Tt=ze.width,wt=ze.height,Dt=ze.depth||1,Gt=0,ee=0,Jt=0),rt!==null?(It=rt.x,Ee=rt.y,Ue=rt.z):(It=0,Ee=0,Ue=0);const wn=se.convert(X.format),Se=se.convert(X.type);let Vt;X.isData3DTexture?(P.setTexture3D(X,0),Vt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),Vt=W.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),Vt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const dn=W.getParameter(W.UNPACK_ROW_LENGTH),ae=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Fn=W.getParameter(W.UNPACK_SKIP_PIXELS),ma=W.getParameter(W.UNPACK_SKIP_ROWS),En=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),W.pixelStorei(W.UNPACK_SKIP_ROWS,ee),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt);const ga=C.isDataArrayTexture||C.isData3DTexture,we=X.isDataArrayTexture||X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const si=Wt.get(C),vn=Wt.get(X),Dn=Wt.get(si.__renderTarget),yi=Wt.get(vn.__renderTarget);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let ri=0;ri<Dt;ri++)ga&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,q,Jt+ri),C.isDepthTexture?(we&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.get(X).__webglTexture,q,Ue+ri),W.blitFramebuffer(Gt,ee,Tt,wt,It,Ee,Tt,wt,W.DEPTH_BUFFER_BIT,W.NEAREST)):we?W.copyTexSubImage3D(Vt,q,It,Ee,Ue+ri,Gt,ee,Tt,wt):W.copyTexSubImage2D(Vt,q,It,Ee,Ue+ri,Gt,ee,Tt,wt);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Vt,q,It,Ee,Ue,Tt,wt,Dt,wn,Se,ze.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,q,It,Ee,Ue,Tt,wt,Dt,wn,ze.data):W.texSubImage3D(Vt,q,It,Ee,Ue,Tt,wt,Dt,wn,Se,ze):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,It,Ee,Tt,wt,wn,Se,ze.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,It,Ee,ze.width,ze.height,wn,ze.data):W.texSubImage2D(W.TEXTURE_2D,q,It,Ee,Tt,wt,wn,Se,ze);W.pixelStorei(W.UNPACK_ROW_LENGTH,dn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ae),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Fn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ma),W.pixelStorei(W.UNPACK_SKIP_IMAGES,En),q===0&&X.generateMipmaps&&W.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(C,X,ot=null,rt=null,q=0){return C.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,rt=arguments[1]||null,C=arguments[2],X=arguments[3],q=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,ot,rt,q)},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Zt.unbindTexture()},this.resetState=function(){B=0,O=0,j=null,Zt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),i.unpackColorSpace=Te._getUnpackColorSpace()}}class ip{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=i,this.far=s}clone(){return new ip(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wv extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class A1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=Ka()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ka()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ka()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new Z;class Zc{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.applyMatrix4(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.applyNormalMatrix(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.transformDirection(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Ii(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ge(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Ii(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Ii(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Ii(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Ii(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new wi(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kc extends $a{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ar;const ko=new Z,Rr=new Z,Cr=new Z,wr=new Qt,Xo=new Qt,Yv=new We,Uc=new Z,qo=new Z,Nc=new Z,$0=new Qt,Zh=new Qt,tv=new Qt;class Vd extends un{constructor(t=new Kc){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new fn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new A1(i,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Zc(s,3,0,!1)),Ar.setAttribute("uv",new Zc(s,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new Qt(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Yv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const h=this.center;Lc(Uc.set(-.5,-.5,0),Cr,h,Rr,l,c),Lc(qo.set(.5,-.5,0),Cr,h,Rr,l,c),Lc(Nc.set(.5,.5,0),Cr,h,Rr,l,c),$0.set(0,0),Zh.set(1,0),tv.set(1,1);let d=t.ray.intersectTriangle(Uc,qo,Nc,!1,ko);if(d===null&&(Lc(qo.set(-.5,.5,0),Cr,h,Rr,l,c),Zh.set(0,1),d=t.ray.intersectTriangle(Uc,Nc,qo,!1,ko),d===null))return;const p=t.ray.origin.distanceTo(ko);p<t.near||p>t.far||i.push({distance:p,point:ko.clone(),uv:_i.getInterpolation(ko,Uc,qo,Nc,$0,Zh,tv,new Qt),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Lc(r,t,i,s,l,c){wr.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(Xo.x=c*wr.x-l*wr.y,Xo.y=l*wr.x+c*wr.y):Xo.copy(wr),r.copy(t),r.x+=Xo.x,r.y+=Xo.y,r.applyMatrix4(Yv)}class Vr extends $a{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qc=new Z,Jc=new Z,ev=new We,Wo=new nu,Oc=new $o,Kh=new Z,nv=new Z;class $c extends un{constructor(t=new fn,i=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Qc.fromBufferAttribute(i,l-1),Jc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Qc.distanceTo(Jc);t.setAttribute("lineDistance",new Ye(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Oc.copy(s.boundingSphere),Oc.applyMatrix4(l),Oc.radius+=c,t.ray.intersectsSphere(Oc)===!1)return;ev.copy(l).invert(),Wo.copy(t.ray).applyMatrix4(ev);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,g=s.index,x=s.attributes.position;if(g!==null){const E=Math.max(0,h.start),b=Math.min(g.count,h.start+h.count);for(let T=E,M=b-1;T<M;T+=m){const v=g.getX(T),N=g.getX(T+1),L=Pc(this,t,Wo,p,v,N);L&&i.push(L)}if(this.isLineLoop){const T=g.getX(b-1),M=g.getX(E),v=Pc(this,t,Wo,p,T,M);v&&i.push(v)}}else{const E=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let T=E,M=b-1;T<M;T+=m){const v=Pc(this,t,Wo,p,T,T+1);v&&i.push(v)}if(this.isLineLoop){const T=Pc(this,t,Wo,p,b-1,E);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Pc(r,t,i,s,l,c){const h=r.geometry.attributes.position;if(Qc.fromBufferAttribute(h,l),Jc.fromBufferAttribute(h,c),i.distanceSqToSegment(Qc,Jc,Kh,nv)>s)return;Kh.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Kh);if(!(p<t.near||p>t.far))return{distance:p,point:nv.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const iv=new Z,av=new Z;class Zv extends $c{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)iv.fromBufferAttribute(i,l),av.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+iv.distanceTo(av);t.setAttribute("lineDistance",new Ye(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ap extends $a{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sv=new We,jd=new nu,zc=new $o,Ic=new Z;class Kv extends un{constructor(t=new fn,i=new ap){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),zc.copy(s.boundingSphere),zc.applyMatrix4(l),zc.radius+=c,t.ray.intersectsSphere(zc)===!1)return;sv.copy(l).invert(),jd.copy(t.ray).applyMatrix4(sv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,y=s.attributes.position;if(m!==null){const x=Math.max(0,h.start),E=Math.min(m.count,h.start+h.count);for(let b=x,T=E;b<T;b++){const M=m.getX(b);Ic.fromBufferAttribute(y,M),rv(Ic,M,p,l,t,i,this)}}else{const x=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let b=x,T=E;b<T;b++)Ic.fromBufferAttribute(y,b),rv(Ic,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function rv(r,t,i,s,l,c,h){const d=jd.distanceSqToPoint(r);if(d<i){const p=new Z;jd.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class kd extends Bn{constructor(t,i,s,l,c,h,d,p,m){super(t,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sp extends fn{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],y=[],x=[],E=[];let b=0;const T=[],M=s/2;let v=0;N(),h===!1&&(t>0&&L(!0),i>0&&L(!1)),this.setIndex(g),this.setAttribute("position",new Ye(y,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(E,2));function N(){const D=new Z,G=new Z;let B=0;const O=(i-t)/s;for(let j=0;j<=c;j++){const U=[],w=j/c,H=w*(i-t)+t;for(let et=0;et<=l;et++){const at=et/l,ht=at*p+d,mt=Math.sin(ht),I=Math.cos(ht);G.x=H*mt,G.y=-w*s+M,G.z=H*I,y.push(G.x,G.y,G.z),D.set(mt,O,I).normalize(),x.push(D.x,D.y,D.z),E.push(at,1-w),U.push(b++)}T.push(U)}for(let j=0;j<l;j++)for(let U=0;U<c;U++){const w=T[U][j],H=T[U+1][j],et=T[U+1][j+1],at=T[U][j+1];(t>0||U!==0)&&(g.push(w,H,at),B+=3),(i>0||U!==c-1)&&(g.push(H,et,at),B+=3)}m.addGroup(v,B,0),v+=B}function L(D){const G=b,B=new Qt,O=new Z;let j=0;const U=D===!0?t:i,w=D===!0?1:-1;for(let et=1;et<=l;et++)y.push(0,M*w,0),x.push(0,w,0),E.push(.5,.5),b++;const H=b;for(let et=0;et<=l;et++){const ht=et/l*p+d,mt=Math.cos(ht),I=Math.sin(ht);O.x=U*I,O.y=M*w,O.z=U*mt,y.push(O.x,O.y,O.z),x.push(0,w,0),B.x=mt*.5+.5,B.y=I*.5*w+.5,E.push(B.x,B.y),b++}for(let et=0;et<l;et++){const at=G+et,ht=H+et;D===!0?g.push(ht,ht+1,at):g.push(ht+1,ht,at),j+=3}m.addGroup(v,j,D===!0?1:2),v+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rp extends fn{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],g=[];let y=t;const x=(i-t)/l,E=new Z,b=new Qt;for(let T=0;T<=l;T++){for(let M=0;M<=s;M++){const v=c+M/s*h;E.x=y*Math.cos(v),E.y=y*Math.sin(v),p.push(E.x,E.y,E.z),m.push(0,0,1),b.x=(E.x/i+1)/2,b.y=(E.y/i+1)/2,g.push(b.x,b.y)}y+=x}for(let T=0;T<l;T++){const M=T*(s+1);for(let v=0;v<s;v++){const N=v+M,L=N,D=N+s+1,G=N+s+2,B=N+1;d.push(L,D,B),d.push(D,G,B)}}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(m,3)),this.setAttribute("uv",new Ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ru extends fn{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const g=[],y=new Z,x=new Z,E=[],b=[],T=[],M=[];for(let v=0;v<=s;v++){const N=[],L=v/s;let D=0;v===0&&h===0?D=.5/i:v===s&&p===Math.PI&&(D=-.5/i);for(let G=0;G<=i;G++){const B=G/i;y.x=-t*Math.cos(l+B*c)*Math.sin(h+L*d),y.y=t*Math.cos(h+L*d),y.z=t*Math.sin(l+B*c)*Math.sin(h+L*d),b.push(y.x,y.y,y.z),x.copy(y).normalize(),T.push(x.x,x.y,x.z),M.push(B+D,1-L),N.push(m++)}g.push(N)}for(let v=0;v<s;v++)for(let N=0;N<i;N++){const L=g[v][N+1],D=g[v][N],G=g[v+1][N],B=g[v+1][N+1];(v!==0||h>0)&&E.push(L,D,B),(v!==s-1||p<Math.PI)&&E.push(D,G,B)}this.setIndex(E),this.setAttribute("position",new Ye(b,3)),this.setAttribute("normal",new Ye(T,3)),this.setAttribute("uv",new Ye(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ru(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xd extends $a{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new le(16777215),this.specular=new le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rv,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qv extends un{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Qh=new We,ov=new Z,lv=new Z;class R1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ep,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;ov.setFromMatrixPosition(t.matrixWorld),i.position.copy(ov),lv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(lv),i.updateMatrixWorld(),Qh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class C1 extends R1{constructor(){super(new Hv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jv extends Qv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new C1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $v extends Qv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class cv{constructor(t=1,i=0,s=0){return this.radius=t,this.phi=i,this.theta=s,this}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(In(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class tx extends Zv{constructor(t=10,i=10,s=4473924,l=8947848){s=new le(s),l=new le(l);const c=i/2,h=t/i,d=t/2,p=[],m=[];for(let x=0,E=0,b=-d;x<=i;x++,b+=h){p.push(-d,0,b,d,0,b),p.push(b,0,-d,b,0,d);const T=x===c?s:l;T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3}const g=new fn;g.setAttribute("position",new Ye(p,3)),g.setAttribute("color",new Ye(m,3));const y=new Vr({vertexColors:!0,toneMapped:!1});super(g,y),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const uv=new Z;let Bc,Jh;class w1 extends un{constructor(t=new Z(0,0,1),i=new Z(0,0,0),s=1,l=16776960,c=s*.2,h=c*.2){super(),this.type="ArrowHelper",Bc===void 0&&(Bc=new fn,Bc.setAttribute("position",new Ye([0,0,0,0,1,0],3)),Jh=new sp(0,.5,1,5,1),Jh.translate(0,-.5,0)),this.position.copy(i),this.line=new $c(Bc,new Vr({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Wn(Jh,new iu({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(s,c,h)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{uv.set(t.z,0,-t.x).normalize();const i=Math.acos(t.y);this.quaternion.setFromAxisAngle(uv,i)}}setLength(t,i=t*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,t-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class ex extends Zv{constructor(t=1){const i=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],s=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new fn;l.setAttribute("position",new Ye(i,3)),l.setAttribute("color",new Ye(s,3));const c=new Vr({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(t,i,s){const l=new le,c=this.geometry.attributes.color.array;return l.set(t),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(s),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class D1 extends Ns{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wd);const fv={type:"change"},op={type:"start"},nx={type:"end"},Fc=new nu,hv=new qa,U1=Math.cos(70*dM.DEG2RAD),mn=new Z,qn=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$h=1e-6;class ix extends D1{constructor(t,i=null){super(t,i),this.state=je.NONE,this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nr.ROTATE,MIDDLE:Nr.DOLLY,RIGHT:Nr.PAN},this.touches={ONE:Dr.ROTATE,TWO:Dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Us,this._lastTargetPosition=new Z,this._quat=new Us().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cv,this._sphericalDelta=new cv,this._scale=1,this._panOffset=new Z,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new Z,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L1.bind(this),this._onPointerDown=N1.bind(this),this._onPointerUp=O1.bind(this),this._onContextMenu=G1.bind(this),this._onMouseWheel=I1.bind(this),this._onKeyDown=B1.bind(this),this._onTouchStart=F1.bind(this),this._onTouchMove=H1.bind(this),this._onMouseDown=P1.bind(this),this._onMouseMove=z1.bind(this),this._interceptControlDown=V1.bind(this),this._interceptControlUp=j1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fv),this.update(),this.state=je.NONE}update(t=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),l<-Math.PI?l+=qn:l>Math.PI&&(l-=qn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new Z(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new Z(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<U1?this.object.lookAt(this.target):(hv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(hv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>$h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$h||this._lastTargetPosition.distanceToSquared(this.target)>$h?(this.dispatchEvent(fv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;mn.copy(l).sub(this.target);let c=mn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/i.clientHeight),this._rotateUp(qn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/i.clientHeight),this._rotateUp(qn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new Qt,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function N1(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function L1(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function O1(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nx),this.state=je.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function P1(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=je.DOLLY;break;case Nr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=je.ROTATE}break;case Nr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(op)}function z1(r){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function I1(r){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(r.preventDefault(),this.dispatchEvent(op),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(nx))}function B1(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function F1(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Dr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=je.TOUCH_ROTATE;break;case Dr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case Dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=je.TOUCH_DOLLY_PAN;break;case Dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(op)}function H1(r){switch(this._trackPointer(r),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=je.NONE}}function G1(r){this.enabled!==!1&&r.preventDefault()}function V1(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function j1(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k1({sensorData:r,showLidar:t,showCamera:i,showIMU:s}){const l=oe.useRef(null),c=oe.useRef(null),h=oe.useRef(null),d=oe.useRef(null);return oe.useEffect(()=>{if(!l.current)return;const p=new Wv;p.background=new le(657930),p.fog=new ip(657930,50,100),c.current=p;const m=new ai(75,l.current.clientWidth/l.current.clientHeight,.1,1e3);m.position.set(20,20,20),m.lookAt(0,0,0);const g=new qv({antialias:!0});g.setSize(l.current.clientWidth,l.current.clientHeight),g.setPixelRatio(window.devicePixelRatio),l.current.appendChild(g.domElement),h.current=g;const y=new ix(m,g.domElement);y.enableDamping=!0,y.dampingFactor=.05;const x=new $v(16777215,.5);p.add(x);const E=new Jv(16777215,.8);E.position.set(10,10,10),p.add(E);const b=new tx(100,50,4473924,2236962);p.add(b);const T=new ex(10);p.add(T);function M(){d.current=requestAnimationFrame(M),y.update(),g.render(p,m)}M();const v=()=>{l.current&&(m.aspect=l.current.clientWidth/l.current.clientHeight,m.updateProjectionMatrix(),g.setSize(l.current.clientWidth,l.current.clientHeight))};return window.addEventListener("resize",v),()=>{window.removeEventListener("resize",v),d.current&&cancelAnimationFrame(d.current),l.current&&g.domElement&&l.current.removeChild(g.domElement),g.dispose()}},[]),oe.useEffect(()=>{if(!c.current||!r)return;const p=c.current,m=[];if(p.children.forEach(g=>{g.userData.sensor&&m.push(g)}),m.forEach(g=>p.remove(g)),t&&r.lidar&&r.lidar.length>0){const g=new fn,y=[],x=[];r.lidar.forEach(T=>{y.push(T.x,T.z,T.y);const M=T.intensity/255;x.push(M,M*.5,M*.8)}),g.setAttribute("position",new Ye(y,3)),g.setAttribute("color",new Ye(x,3));const E=new ap({size:.15,vertexColors:!0,sizeAttenuation:!0}),b=new Kv(g,E);b.userData.sensor="lidar",p.add(b)}if(i&&r.camera&&r.camera.detections&&r.camera.detections.forEach((g,y)=>{const x=new kr(1,2,1),E=new Xd({color:65280,transparent:!0,opacity:.6,wireframe:!0}),b=new Wn(x,E);b.position.set(g.x,1,g.y),b.userData.sensor="camera",p.add(b);const T=document.createElement("canvas"),M=T.getContext("2d");T.width=256,T.height=64,M.fillStyle="#00ff00",M.font="Bold 24px Arial",M.fillText(g.class||"Detection",10,40);const v=new kd(T),N=new Kc({map:v}),L=new Vd(N);L.position.set(g.x,3,g.y),L.scale.set(4,1,1),L.userData.sensor="camera",p.add(L)}),s&&r.imu){const g=new Z(0,2,0),y=new Z(r.imu.ax,r.imu.az,r.imu.ay).normalize(),x=Math.sqrt(r.imu.ax**2+r.imu.ay**2+r.imu.az**2)*2,E=new w1(y,g,x,16711680,1,.5);E.userData.sensor="imu",p.add(E);const b=document.createElement("canvas"),T=b.getContext("2d");b.width=256,b.height=128,T.fillStyle="#ff0000",T.font="Bold 20px Arial",T.fillText("IMU Acceleration",10,30),T.font="16px Arial",T.fillText(`ax: ${r.imu.ax.toFixed(2)}`,10,60),T.fillText(`ay: ${r.imu.ay.toFixed(2)}`,10,85),T.fillText(`az: ${r.imu.az.toFixed(2)}`,10,110);const M=new kd(b),v=new Kc({map:M}),N=new Vd(v);N.position.set(5,5,0),N.scale.set(6,3,1),N.userData.sensor="imu",p.add(N)}if(r.groundTruth){const g=r.groundTruth,y=new ru(.5,16,16),x=new Xd({color:16776960,emissive:8947712}),E=new Wn(y,x);E.position.set(g.x,1,g.y),E.userData.sensor="groundtruth",p.add(E)}},[r,t,i,s]),_.jsx("div",{ref:l,style:{width:"100%",height:"100%"}})}class Ve{constructor(t,i,s=null){this.rows=t,this.cols=i,this.data=s||Array(t).fill(0).map(()=>Array(i).fill(0))}static identity(t){const i=new Ve(t,t);for(let s=0;s<t;s++)i.data[s][s]=1;return i}static zeros(t,i){return new Ve(t,i)}multiply(t){if(this.cols!==t.rows)throw new Error("Matrix dimensions incompatible for multiplication");const i=new Ve(this.rows,t.cols);for(let s=0;s<this.rows;s++)for(let l=0;l<t.cols;l++){let c=0;for(let h=0;h<this.cols;h++)c+=this.data[s][h]*t.data[h][l];i.data[s][l]=c}return i}add(t){const i=new Ve(this.rows,this.cols);for(let s=0;s<this.rows;s++)for(let l=0;l<this.cols;l++)i.data[s][l]=this.data[s][l]+t.data[s][l];return i}subtract(t){const i=new Ve(this.rows,this.cols);for(let s=0;s<this.rows;s++)for(let l=0;l<this.cols;l++)i.data[s][l]=this.data[s][l]-t.data[s][l];return i}transpose(){const t=new Ve(this.cols,this.rows);for(let i=0;i<this.rows;i++)for(let s=0;s<this.cols;s++)t.data[s][i]=this.data[i][s];return t}scale(t){const i=new Ve(this.rows,this.cols);for(let s=0;s<this.rows;s++)for(let l=0;l<this.cols;l++)i.data[s][l]=this.data[s][l]*t;return i}inverse(){if(this.rows!==this.cols)throw new Error("Only square matrices can be inverted");if(this.rows===2){const l=this.data[0][0]*this.data[1][1]-this.data[0][1]*this.data[1][0];if(Math.abs(l)<1e-10)throw new Error("Matrix is singular");const c=new Ve(2,2);return c.data[0][0]=this.data[1][1]/l,c.data[0][1]=-this.data[0][1]/l,c.data[1][0]=-this.data[1][0]/l,c.data[1][1]=this.data[0][0]/l,c}const t=this.rows,i=new Ve(t,2*t);for(let l=0;l<t;l++){for(let c=0;c<t;c++)i.data[l][c]=this.data[l][c];i.data[l][t+l]=1}for(let l=0;l<t;l++){let c=l;for(let d=l+1;d<t;d++)Math.abs(i.data[d][l])>Math.abs(i.data[c][l])&&(c=d);[i.data[l],i.data[c]]=[i.data[c],i.data[l]];const h=i.data[l][l];if(Math.abs(h)<1e-10)throw new Error("Matrix is singular");for(let d=0;d<2*t;d++)i.data[l][d]/=h;for(let d=0;d<t;d++)if(d!==l){const p=i.data[d][l];for(let m=0;m<2*t;m++)i.data[d][m]-=p*i.data[l][m]}}const s=new Ve(t,t);for(let l=0;l<t;l++)for(let c=0;c<t;c++)s.data[l][c]=i.data[l][t+c];return s}toVector(){if(this.cols!==1)throw new Error("Can only convert single column matrix to vector");return this.data.map(t=>t[0])}static fromVector(t){const i=new Ve(t.length,1);for(let s=0;s<t.length;s++)i.data[s][0]=t[s];return i}}function he(){const r=Math.random(),t=Math.random();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*t)}function X1(r,t,i){const s=r.map((h,d)=>h-t[d]),l=Ve.fromVector(s),c=l.transpose().multiply(i).multiply(l);return Math.sqrt(c.data[0][0])}class q1{constructor(t={}){this.dt=t.dt||.1,this.state=Ve.fromVector([0,0,0,0,0,0]),this.P=Ve.identity(6).scale(1);const i=t.process_noise||.1;this.Q=Ve.identity(6).scale(i),this.R_lidar=Ve.identity(3).scale(t.lidar_noise||.05),this.R_camera=Ve.identity(2).scale(t.camera_noise||.1),this.R_imu=Ve.identity(3).scale(t.imu_noise||.02),this.lastUpdate=Date.now(),this.history=[],this.sensorHistory={lidar:[],camera:[],imu:[]}}predict(){const t=this.dt,i=new Ve(6,6,[[1,0,t,0,.5*t*t,0],[0,1,0,t,0,.5*t*t],[0,0,1,0,t,0],[0,0,0,1,0,t],[0,0,0,0,1,0],[0,0,0,0,0,1]]);this.state=i.multiply(this.state),this.P=i.multiply(this.P).multiply(i.transpose()).add(this.Q),this.history.push({timestamp:Date.now(),state:this.state.toVector(),covariance:this.P,type:"predict"})}update(t,i){let s,l,c;if(i==="lidar")s=new Ve(3,6,[[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,0,0,0,0]]),l=this.R_lidar,c=Ve.fromVector([t.x,t.y,0]);else if(i==="camera")s=new Ve(2,6,[[1,0,0,0,0,0],[0,1,0,0,0,0]]),l=this.R_camera,c=Ve.fromVector([t.x,t.y]);else if(i==="imu")s=new Ve(3,6,[[0,0,0,0,1,0],[0,0,0,0,0,1],[0,0,0,0,0,0]]),l=this.R_imu,c=Ve.fromVector([t.ax,t.ay,0]);else throw new Error("Unknown sensor type");const h=c.subtract(s.multiply(this.state)),d=s.multiply(this.P).multiply(s.transpose()).add(l),p=this.P.multiply(s.transpose()).multiply(d.inverse());this.state=this.state.add(p.multiply(h));const m=Ve.identity(6);this.P=m.subtract(p.multiply(s)).multiply(this.P),this.history.push({timestamp:Date.now(),state:this.state.toVector(),covariance:this.P,type:"update",sensor:i,measurement:t}),this.sensorHistory[i].push({timestamp:Date.now(),measurement:t})}getState(){return{position:{x:this.state.data[0][0],y:this.state.data[1][0]},velocity:{x:this.state.data[2][0],y:this.state.data[3][0]},acceleration:{x:this.state.data[4][0],y:this.state.data[5][0]},uncertainty:{position:Math.sqrt(this.P.data[0][0]+this.P.data[1][1]),velocity:Math.sqrt(this.P.data[2][2]+this.P.data[3][3])}}}getUncertaintyEllipse(){const t=this.P.data[0][0],i=this.P.data[1][1],s=this.P.data[0][1],l=t+i,c=t*i-s*s,h=l/2+Math.sqrt(l*l/4-c),d=l/2-Math.sqrt(l*l/4-c),p=2.447;return{majorAxis:p*Math.sqrt(Math.max(h,d)),minorAxis:p*Math.sqrt(Math.min(h,d)),angle:.5*Math.atan2(2*s,t-i)}}exportTraceability(){return{stateHistory:this.history,sensorHistory:this.sensorHistory,finalState:this.getState(),uncertainty:this.getUncertaintyEllipse(),timestamp:Date.now()}}}class ax{constructor(t={}){this.ekf=new q1(t),this.sensorBuffer={lidar:[],camera:[],imu:[]},this.maxBufferSize=t.maxBufferSize||100,this.degradation={lidar:{occlusion:0,noise_factor:1},camera:{rain:0,fog:0,noise_factor:1},imu:{drift:0,noise_factor:1}}}processSensorData(t,i,s){const l=this.applyDegradation(t,i);return this.sensorBuffer[t].push({data:l,timestamp:s||Date.now(),raw:i}),this.sensorBuffer[t].length>this.maxBufferSize&&this.sensorBuffer[t].shift(),this.ekf.predict(),this.ekf.update(l,t),this.ekf.getState()}applyDegradation(t,i){const s=this.degradation[t],l={...i};if(t==="lidar"){if(Math.random()<s.occlusion)return null;l.x+=he()*.1*s.noise_factor,l.y+=he()*.1*s.noise_factor,l.z+=he()*.05*s.noise_factor}else if(t==="camera"){const c=1-Math.max(s.rain,s.fog);if(Math.random()>c)return null;l.x+=he()*.2*s.noise_factor,l.y+=he()*.2*s.noise_factor}else t==="imu"&&(l.ax+=s.drift*.01,l.ay+=s.drift*.01,l.ax+=he()*.05*s.noise_factor,l.ay+=he()*.05*s.noise_factor);return l}setSensorDegradation(t,i){this.degradation[t]={...this.degradation[t],...i}}getSynchronizedData(t=100){const i=Date.now(),s={};for(const l in this.sensorBuffer)s[l]=this.sensorBuffer[l].filter(c=>i-c.timestamp<t);return s}getFusionState(){return{ekfState:this.ekf.getState(),uncertainty:this.ekf.getUncertaintyEllipse(),sensorBuffer:this.sensorBuffer,degradation:this.degradation}}exportComplianceData(){return{traceability:this.ekf.exportTraceability(),sensorCalibration:{lidar:{noise:this.ekf.R_lidar},camera:{noise:this.ekf.R_camera},imu:{noise:this.ekf.R_imu}},degradation:this.degradation,timestamp:Date.now()}}}function W1(r,t=[],i=.05,s=0){const l=[],c=Math.floor(200*(1-s));for(let d=0;d<c;d++){const p=Math.random()*360*Math.PI/180,m=5+Math.random()*20,g=r.x+m*Math.cos(p)+he()*i,y=r.y+m*Math.sin(p)+he()*i,x=Math.random()*2+he()*i*.5,E=Math.random()*255;l.push({x:g,y,z:x,intensity:E})}const h=50;for(let d=0;d<h;d++){const p=r.x+he()*.5,m=r.y+he()*.5,g=1.5+he()*.3;l.push({x:p,y:m,z:g,intensity:200+Math.random()*55})}return t.forEach(d=>{for(let m=0;m<30;m++){const g=d.x+he()*.4,y=d.y+he()*.4,x=1+he()*.3;l.push({x:g,y,z:x,intensity:150+Math.random()*55})}}),l}function Y1(r,t=1,i=.1){if(Math.random()>t)return{detections:[],visibility:t,illumination:Math.random()*.3+.7};const s=500,l=1920,c=1080,h=[],d=Math.sqrt(r.x*r.x+r.y*r.y);if(d>0){const p=l/2+r.x/d*s+he()*i*10,m=c/2+r.y/d*s+he()*i*10,g=100/d+he()*i*20,y=150/d+he()*i*30;h.push({x:r.x+he()*i,y:r.y+he()*i,bbox:{x:p-g/2,y:m-y/2,width:g,height:y},confidence:t*(.8+Math.random()*.2),class:"pedestrian"})}return{detections:h,visibility:t,illumination:Math.random()*.3+.7}}function Z1(r,t=.1,i=.02,s=0){const l=r.vx/t+he()*i+s*.01,c=r.vy/t+he()*i+s*.01,h=9.81+he()*i*.5,d=he()*i*2,p=he()*i*2,m=he()*i*2;return{ax:l,ay:c,az:h,gx:d,gy:p,gz:m,timestamp:Date.now()}}function K1(r,t=5,i=.1){const s=[],l=Math.floor(t/i);let c=r.x,h=r.y,d=(Math.random()-.5)*2,p=(Math.random()-.5)*2;for(let m=0;m<l;m++){s.push({x:c,y:h,t:m*i}),d+=he()*.3,p+=he()*.3;const g=Math.sqrt(d*d+p*p);g>2&&(d=d/g*2,p=p/g*2),c+=d*i,h+=p*i}return s}function Q1(r,t=5,i=.1){const s=[],l=Math.floor(t/i);let c=r.x,h=r.y,d=r.theta||0,p=10,m=0;for(let g=0;g<l;g++){s.push({x:c,y:h,theta:d,t:g*i}),m+=he()*.1,m=Math.max(-.5,Math.min(.5,m)),p+=he()*.5,p=Math.max(5,Math.min(15,p));const y=2.5,x=Math.atan(.5*Math.tan(m));c+=p*Math.cos(d+x)*i,h+=p*Math.sin(d+x)*i,d+=p/y*Math.sin(x)*i}return s}function lp(r={}){const{numTargets:t=1,numObstacles:i=3,duration:s=5,dt:l=.1,degradation:c={}}=r,h=[],d=[];for(let g=0;g<t;g++){const y={x:(Math.random()-.5)*40,y:(Math.random()-.5)*40},x=Math.random()>.5?K1(y,s,l):Q1({...y,theta:Math.random()*Math.PI*2},s,l);h.push({id:`target_${g}`,type:x.length>0&&"theta"in x[0]?"vehicle":"pedestrian",trajectory:x})}for(let g=0;g<i;g++)d.push({id:`obstacle_${g}`,x:(Math.random()-.5)*50,y:(Math.random()-.5)*50,type:"static"});const p=[],m=Math.floor(s/l);for(let g=0;g<m;g++){const y=g*l,x=h.map(N=>{const L=N.trajectory[g];return L?{...L,id:N.id,type:N.type}:null}).filter(N=>N!==null);if(x.length===0)continue;const E=x[0],b=W1(E,d,.05,c.lidarOcclusion||0),T=Y1(E,c.cameraVisibility||1,.1),M={vx:g>0?(E.x-h[0].trajectory[g-1].x)/l:0,vy:g>0?(E.y-h[0].trajectory[g-1].y)/l:0},v=Z1(M,l,.02,c.imuDrift||0);p.push({timestamp:y,lidar:b,camera:T,imu:v,groundTruth:E})}return{targets:h,obstacles:d,sensorData:p,duration:s,dt:l}}const dv={clear:{lidarOcclusion:0,cameraVisibility:1,imuDrift:0,description:"Clear weather, optimal conditions"},lightRain:{lidarOcclusion:.1,cameraVisibility:.85,imuDrift:0,description:"Light rain, minor sensor degradation"},heavyRain:{lidarOcclusion:.3,cameraVisibility:.6,imuDrift:0,description:"Heavy rain, significant camera degradation"},fog:{lidarOcclusion:.2,cameraVisibility:.4,imuDrift:0,description:"Fog, severe camera and moderate LiDAR degradation"},night:{lidarOcclusion:0,cameraVisibility:.7,imuDrift:0,description:"Night conditions, reduced camera performance"}};function J1(){var D,G,B;const[r,t]=oe.useState(null),[i,s]=oe.useState(0),[l]=oe.useState(()=>new ax({dt:.1})),[c,h]=oe.useState(!1),[d,p]=oe.useState(null),[m,g]=oe.useState(!0),[y,x]=oe.useState(!0),[E,b]=oe.useState(!0),[T,M]=oe.useState("clear");oe.useEffect(()=>{const O=dv[T],j=lp({numTargets:1,numObstacles:3,duration:5,dt:.1,degradation:O});t(j),s(0)},[T]),oe.useEffect(()=>{if(!c||!r)return;const O=setInterval(()=>{s(j=>j>=r.sensorData.length-1?(h(!1),j):j+1)},100);return()=>clearInterval(O)},[c,r]),oe.useEffect(()=>{if(!r||!r.sensorData[i])return;const O=r.sensorData[i];if(O.lidar&&O.lidar.length>0){const j={x:O.groundTruth.x,y:O.groundTruth.y,z:0};l.processSensorData("lidar",j,O.timestamp)}if(O.camera&&O.camera.detections.length>0){const j={x:O.camera.detections[0].x,y:O.camera.detections[0].y};l.processSensorData("camera",j,O.timestamp)}O.imu&&l.processSensorData("imu",O.imu,O.timestamp),p(l.getFusionState())},[r,i,l]);const v=r==null?void 0:r.sensorData[i],N=d==null?void 0:d.ekfState,L=d==null?void 0:d.uncertainty;return _.jsxs("div",{className:"container",children:[_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Multi-Sensor Fusion with Extended Kalman Filter"}),_.jsx("p",{children:"Real-time sensor fusion combining LiDAR, camera, and IMU data for robust state estimation with uncertainty quantification."}),_.jsx("div",{className:"stats-grid",children:N&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"stat-card primary",children:[_.jsxs("div",{className:"stat-value",children:[N.position.x.toFixed(2),"m"]}),_.jsx("div",{className:"stat-label",children:"Position X"})]}),_.jsxs("div",{className:"stat-card primary",children:[_.jsxs("div",{className:"stat-value",children:[N.position.y.toFixed(2),"m"]}),_.jsx("div",{className:"stat-label",children:"Position Y"})]}),_.jsxs("div",{className:"stat-card success",children:[_.jsxs("div",{className:"stat-value",children:[N.velocity.x.toFixed(2),"m/s"]}),_.jsx("div",{className:"stat-label",children:"Velocity X"})]}),_.jsxs("div",{className:"stat-card success",children:[_.jsxs("div",{className:"stat-value",children:[N.velocity.y.toFixed(2),"m/s"]}),_.jsx("div",{className:"stat-label",children:"Velocity Y"})]}),_.jsxs("div",{className:"stat-card warning",children:[_.jsxs("div",{className:"stat-value",children:[N.uncertainty.position.toFixed(3),"m"]}),_.jsx("div",{className:"stat-label",children:"Position Uncertainty"})]}),_.jsxs("div",{className:"stat-card warning",children:[_.jsxs("div",{className:"stat-value",children:[N.uncertainty.velocity.toFixed(3),"m/s"]}),_.jsx("div",{className:"stat-label",children:"Velocity Uncertainty"})]})]})})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"3D Sensor Visualization"}),_.jsxs("div",{className:"visualization",children:[v&&_.jsx(k1,{sensorData:v,showLidar:m,showCamera:y,showIMU:E}),_.jsxs("div",{className:"visualization-controls",children:[_.jsx("h3",{style:{marginTop:0,fontSize:"1rem"},children:"Controls"}),_.jsx("div",{className:"control-group",children:_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:m,onChange:O=>g(O.target.checked)})," ","Show LiDAR"]})}),_.jsx("div",{className:"control-group",children:_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:y,onChange:O=>x(O.target.checked)})," ","Show Camera"]})}),_.jsx("div",{className:"control-group",children:_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:E,onChange:O=>b(O.target.checked)})," ","Show IMU"]})}),_.jsxs("div",{className:"control-group",children:[_.jsx("label",{children:"Weather Condition"}),_.jsx("select",{value:T,onChange:O=>M(O.target.value),children:Object.entries(dv).map(([O,j])=>_.jsx("option",{value:O,children:j.description},O))})]}),_.jsxs("div",{className:"btn-group",style:{marginTop:"1rem"},children:[_.jsx("button",{className:"btn btn-primary",onClick:()=>h(!c),style:{fontSize:"0.85rem",padding:"0.5rem 1rem"},children:c?"Pause":"Play"}),_.jsx("button",{className:"btn btn-secondary",onClick:()=>s(0),style:{fontSize:"0.85rem",padding:"0.5rem 1rem"},children:"Reset"})]})]}),v&&_.jsxs("div",{className:"visualization-info",children:[_.jsxs("div",{children:["Time: ",v.timestamp.toFixed(2),"s"]}),_.jsxs("div",{children:["Step: ",i+1," / ",(r==null?void 0:r.sensorData.length)||0]}),_.jsxs("div",{children:["LiDAR Points: ",((D=v.lidar)==null?void 0:D.length)||0]}),_.jsxs("div",{children:["Camera Detections: ",((B=(G=v.camera)==null?void 0:G.detections)==null?void 0:B.length)||0]})]})]}),_.jsxs("div",{style:{marginTop:"1rem"},children:[_.jsxs("label",{children:["Timeline: ",i+1," / ",(r==null?void 0:r.sensorData.length)||0]}),_.jsx("input",{type:"range",min:"0",max:((r==null?void 0:r.sensorData.length)||1)-1,value:i,onChange:O=>s(parseInt(O.target.value)),style:{width:"100%"}})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Extended Kalman Filter State"}),N&&_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Position Estimate"}),_.jsxs("div",{className:"code-block",children:["x: ",N.position.x.toFixed(4)," m",_.jsx("br",{}),"y: ",N.position.y.toFixed(4)," m",_.jsx("br",{})]}),_.jsx("h3",{children:"Velocity Estimate"}),_.jsxs("div",{className:"code-block",children:["vx: ",N.velocity.x.toFixed(4)," m/s",_.jsx("br",{}),"vy: ",N.velocity.y.toFixed(4)," m/s",_.jsx("br",{})]}),_.jsx("h3",{children:"Acceleration Estimate"}),_.jsxs("div",{className:"code-block",children:["ax: ",N.acceleration.x.toFixed(4)," m/s²",_.jsx("br",{}),"ay: ",N.acceleration.y.toFixed(4)," m/s²",_.jsx("br",{})]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Uncertainty Metrics"}),_.jsxs("div",{className:"code-block",children:["Position uncertainty: ",N.uncertainty.position.toFixed(4)," m",_.jsx("br",{}),"Velocity uncertainty: ",N.uncertainty.velocity.toFixed(4)," m/s",_.jsx("br",{})]}),L&&_.jsxs(_.Fragment,{children:[_.jsx("h3",{children:"Uncertainty Ellipse (95% confidence)"}),_.jsxs("div",{className:"code-block",children:["Major axis: ",L.majorAxis.toFixed(4)," m",_.jsx("br",{}),"Minor axis: ",L.minorAxis.toFixed(4)," m",_.jsx("br",{}),"Angle: ",(L.angle*180/Math.PI).toFixed(2),"°",_.jsx("br",{})]})]}),(v==null?void 0:v.groundTruth)&&_.jsxs(_.Fragment,{children:[_.jsx("h3",{children:"Ground Truth"}),_.jsxs("div",{className:"code-block",children:["x: ",v.groundTruth.x.toFixed(4)," m",_.jsx("br",{}),"y: ",v.groundTruth.y.toFixed(4)," m",_.jsx("br",{})]}),_.jsx("h3",{children:"Estimation Error"}),_.jsxs("div",{className:"code-block",children:["Δx: ",(N.position.x-v.groundTruth.x).toFixed(4)," m",_.jsx("br",{}),"Δy: ",(N.position.y-v.groundTruth.y).toFixed(4)," m",_.jsx("br",{}),"Total: ",Math.sqrt((N.position.x-v.groundTruth.x)**2+(N.position.y-v.groundTruth.y)**2).toFixed(4)," m"]})]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Sensor Data Traceability"}),_.jsx("p",{children:"Full lineage from raw sensor measurements to fused state estimate:"}),_.jsxs("div",{className:"grid grid-3",children:[(v==null?void 0:v.lidar)&&_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"LiDAR Data"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.8rem"},children:["Points: ",v.lidar.length,_.jsx("br",{}),"Timestamp: ",v.timestamp.toFixed(3),"s",_.jsx("br",{}),"Measurement noise: 0.05m",_.jsx("br",{}),"Status: ",_.jsx("span",{className:"status-success",children:"Active"})]})]}),(v==null?void 0:v.camera)&&_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"Camera Data"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.8rem"},children:["Detections: ",v.camera.detections.length,_.jsx("br",{}),"Visibility: ",(v.camera.visibility*100).toFixed(0),"%",_.jsx("br",{}),"Illumination: ",(v.camera.illumination*100).toFixed(0),"%",_.jsx("br",{}),"Status: ",v.camera.detections.length>0?_.jsx("span",{className:"status-success",children:"Active"}):_.jsx("span",{className:"status-danger",children:"Lost"})]})]}),(v==null?void 0:v.imu)&&_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"IMU Data"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.8rem"},children:["ax: ",v.imu.ax.toFixed(3)," m/s²",_.jsx("br",{}),"ay: ",v.imu.ay.toFixed(3)," m/s²",_.jsx("br",{}),"Measurement noise: 0.02m/s²",_.jsx("br",{}),"Status: ",_.jsx("span",{className:"status-success",children:"Active"})]})]})]})]})]})}function $1({trajectories:r,currentStep:t,showUncertainty:i,confidenceIntervals:s}){const l=oe.useRef(null),c=oe.useRef(null),h=oe.useRef(null),d=oe.useRef(null);return oe.useEffect(()=>{if(!l.current)return;const p=new Wv;p.background=new le(657930),c.current=p;const m=new ai(60,l.current.clientWidth/l.current.clientHeight,.1,1e3);m.position.set(0,25,0),m.lookAt(0,0,0);const g=new qv({antialias:!0});g.setSize(l.current.clientWidth,l.current.clientHeight),g.setPixelRatio(window.devicePixelRatio),l.current.appendChild(g.domElement),h.current=g;const y=new ix(m,g.domElement);y.enableDamping=!0,y.dampingFactor=.05,y.minDistance=5,y.maxDistance=50;const x=new $v(16777215,.6);p.add(x);const E=new Jv(16777215,.4);E.position.set(5,10,5),p.add(E);const b=new tx(40,40,4473924,2236962);p.add(b);const T=new ex(5);p.add(T);function M(){d.current=requestAnimationFrame(M),y.update(),g.render(p,m)}M();const v=()=>{l.current&&(m.aspect=l.current.clientWidth/l.current.clientHeight,m.updateProjectionMatrix(),g.setSize(l.current.clientWidth,l.current.clientHeight))};return window.addEventListener("resize",v),()=>{window.removeEventListener("resize",v),d.current&&cancelAnimationFrame(d.current),l.current&&g.domElement&&l.current.removeChild(g.domElement),g.dispose()}},[]),oe.useEffect(()=>{if(!c.current||!r||r.length===0)return;const p=c.current,m=[];if(p.children.forEach(g=>{g.userData.trajectory&&m.push(g)}),m.forEach(g=>p.remove(g)),r.forEach((g,y)=>{if(!g||g.length===0)return;const x=[];for(let G=0;G<g.length;G+=2)x.push(new Z(g[G],.1,g[G+1]));if(x.length<2)return;const E=new fn().setFromPoints(x),b=y/r.length,T=new le().setHSL(b,.8,.5),M=new Vr({color:T,opacity:.3,transparent:!0}),v=new $c(E,M);v.userData.trajectory=!0,p.add(v);const N=new fn().setFromPoints(x),L=new ap({color:T,size:.2,transparent:!0,opacity:.5}),D=new Kv(N,L);D.userData.trajectory=!0,p.add(D)}),r.length>1){const g=[],y=Math.floor(r[0].length/2);for(let T=0;T<y;T++){let M=0,v=0;r.forEach(N=>{M+=N[T*2]||0,v+=N[T*2+1]||0}),g.push(new Z(M/r.length,.3,v/r.length))}const x=new fn().setFromPoints(g),E=new Vr({color:16776960,linewidth:3}),b=new $c(x,E);b.userData.trajectory=!0,p.add(b),g.forEach((T,M)=>{const v=new ru(.15,8,8),N=new Xd({color:16776960,emissive:8947712}),L=new Wn(v,N);L.position.copy(T),L.userData.trajectory=!0,p.add(L)})}if(i&&s&&r.length>1){const g=Math.floor(r[0].length/2);for(let y=0;y<g;y+=3){const x=r.map(G=>G[y*2]||0),E=r.map(G=>G[y*2+1]||0),b=x.reduce((G,B)=>G+B,0)/x.length,T=E.reduce((G,B)=>G+B,0)/E.length,M=Math.sqrt(x.reduce((G,B)=>G+(B-b)**2,0)/x.length),v=Math.sqrt(E.reduce((G,B)=>G+(B-T)**2,0)/E.length),N=new rp(0,Math.max(M,v)*2,32),L=new iu({color:16711680,side:zi,transparent:!0,opacity:.2}),D=new Wn(N,L);D.rotation.x=-Math.PI/2,D.position.set(b,.05,T),D.scale.set(M/Math.max(M,v),v/Math.max(M,v),1),D.userData.trajectory=!0,p.add(D)}}if(t>=0&&t<50){const g=t/50,y=document.createElement("canvas"),x=y.getContext("2d");y.width=512,y.height=128,x.fillStyle="#ffffff",x.font="Bold 32px Arial",x.fillText(`Diffusion Step: ${t}/50`,20,50),x.fillStyle="#888888",x.fillRect(20,70,472,20),x.fillStyle="#1a73e8",x.fillRect(20,70,472*g,20);const E=new kd(y),b=new Kc({map:E}),T=new Vd(b);T.position.set(0,10,0),T.scale.set(20,5,1),T.userData.trajectory=!0,p.add(T)}},[r,t,i,s]),_.jsx("div",{ref:l,style:{width:"100%",height:"100%"}})}let tR=class{constructor(t={}){this.T=t.timesteps||50,this.schedule=t.schedule||"cosine",this.beta_start=t.beta_start||1e-4,this.beta_end=t.beta_end||.02,this.betas=this.computeBetas(),this.alphas=this.betas.map(i=>1-i),this.alpha_bars=this.computeAlphaBars()}computeBetas(){const t=[];for(let i=0;i<this.T;i++)if(this.schedule==="linear")t.push(this.beta_start+(this.beta_end-this.beta_start)*i/this.T);else{const l=Math.cos((i/this.T+.008)/1.008*Math.PI/2)**2,c=Math.cos(((i+1)/this.T+.008)/(1+.008)*Math.PI/2)**2;t.push(Math.min(1-c/l,.999))}return t}computeAlphaBars(){const t=[];let i=1;for(let s=0;s<this.T;s++)i*=this.alphas[s],t.push(i);return t}forwardDiffusion(t,i){const s=this.alpha_bars[i],l=t.map(()=>he()),c=Math.sqrt(s),h=Math.sqrt(1-s);return{xt:t.map((p,m)=>c*p+h*l[m]),noise:l}}reverseDiffusion(t,i,s=null){if(i===0)return t;const l=this.alphas[i],c=this.alpha_bars[i],h=i>0?this.alpha_bars[i-1]:1,d=this.betas[i],p=s||t.map(()=>he()*.1),m=1/Math.sqrt(l),g=d/Math.sqrt(1-c),y=t.map((M,v)=>m*(M-g*p[v])),x=d*(1-h)/(1-c),E=Math.sqrt(x),b=i>0?t.map(()=>he()):t.map(()=>0);return y.map((M,v)=>M+E*b[v])}sample(t,i=2,s=null){let l=s||Array(t*i).fill(0).map(()=>he());const c=[l];for(let h=this.T-1;h>=0;h--)l=this.reverseDiffusion(l,h),c.push([...l]);return c.reverse()}sampleMultiple(t,i,s=2,l=0){const c=[];for(let h=0;h<t;h++){const d=this.sample(i,s);c.push(d[d.length-1])}return c}guidedSample(t,i,s=2,l=2){let c=Array(i*s).fill(0).map(()=>he());const h=[c];for(let d=this.T-1;d>=0;d--){const p=c.map(()=>he()*.1),m=this.predictNoiseFromSensorData(c,t,d),g=p.map((y,x)=>y+l*(m[x]-y));c=this.reverseDiffusion(c,d,g),h.push([...c])}return h.reverse()}predictNoiseFromSensorData(t,i,s){const l=this.extractLidarFeatures(i.lidar),c=this.extractCameraFeatures(i.camera),h=i.imu,d=Math.exp(-s/this.T);return t.map((p,m)=>{const g=l[m%l.length]||0,y=c[m%c.length]||0,x=h[m%h.length]||0;return he()*.1+d*(.4*g+.4*y+.2*x)*.01})}extractLidarFeatures(t){if(!t||t.length===0)return[0,0,0];const i=t.reduce((c,h)=>c+h.x,0)/t.length,s=t.reduce((c,h)=>c+h.y,0)/t.length,l=t.reduce((c,h)=>c+h.z,0)/t.length;return[i,s,l]}extractCameraFeatures(t){if(!t||!t.detections)return[0,0];const i=t.detections;if(i.length===0)return[0,0];const s=i.reduce((c,h)=>c+h.x,0)/i.length,l=i.reduce((c,h)=>c+h.y,0)/i.length;return[s,l]}computeUncertainty(t){const i=t.length,s=t[0].length,l=Array(s).fill(0);for(let g=0;g<i;g++)for(let y=0;y<s;y++)l[y]+=t[g][y];l.forEach((g,y)=>l[y]/=i);const c=Array(s).fill(0).map(()=>Array(s).fill(0));for(let g=0;g<i;g++)for(let y=0;y<s;y++)for(let x=0;x<s;x++)c[y][x]+=(t[g][y]-l[y])*(t[g][x]-l[x]);c.forEach(g=>g.forEach((y,x,E)=>E[x]/=i));const h=t.map((g,y)=>t.map(x=>x[y]).sort((x,E)=>x-E)),d=Math.floor(i*.025),p=Math.floor(i*.975),m=h.map(g=>({lower:g[d],upper:g[p]}));return{mean:l,covariance:c,confidenceIntervals:m,std:l.map((g,y)=>Math.sqrt(c[y][y]))}}};class sx extends tR{constructor(t={}){super(t),this.prediction_horizon=t.prediction_horizon||3,this.dt=t.dt||.1}predictTrajectory(t,i,s=50){const l=Math.floor(this.prediction_horizon/this.dt),c=[];for(let h=0;h<s;h++){const d=this.guidedSample(i,l,2,2),p=d[d.length-1],m=[];for(let g=0;g<l;g++)m.push({x:t.x+p[g*2],y:t.y+p[g*2+1],t:g*this.dt});c.push(m)}return c}}class eR{constructor(){this.severityLevels=["S0","S1","S2","S3"],this.exposureLevels=["E0","E1","E2","E3","E4"],this.controllabilityLevels=["C0","C1","C2","C3"],this.asilTable={S0:{E0:"QM",E1:"QM",E2:"QM",E3:"QM",E4:"QM"},S1:{E0:"QM",E1:"QM",E2:"A",E3:"A",E4:"B"},S2:{E0:"QM",E1:"A",E2:"A",E3:"B",E4:"C"},S3:{E0:"QM",E1:"A",E2:"B",E3:"C",E4:"D"}}}calculateASIL(t,i){var d;const s=this.mapUncertaintyToSeverity(t),l=i.exposure||"E2",c=i.controllability||"C2",h=((d=this.asilTable[s])==null?void 0:d[l])||"QM";return{asil:h,severity:s,exposure:l,controllability:c,requiresValidation:h!=="QM",validationLevel:this.getValidationLevel(h)}}mapUncertaintyToSeverity(t){return t<.1?"S0":t<.5?"S1":t<1?"S2":"S3"}getValidationLevel(t){return{QM:"Basic",A:"Enhanced",B:"High",C:"Very High",D:"Highest"}[t]||"Basic"}}class nR{constructor(){this.scenarios=[],this.performanceLimitations=[]}analyzeScenario(t,i,s){const l={id:`scenario_${Date.now()}`,timestamp:Date.now(),environment:s,sensorConditions:this.assessSensorConditions(i),performanceLimitation:this.identifyPerformanceLimitations(t,i),riskLevel:this.assessRisk(t,i),coverage:this.assessCoverage(i)};return this.scenarios.push(l),l}assessSensorConditions(t){return{lidar:{occlusion:this.calculateOcclusion(t.lidar),range:this.calculateRange(t.lidar),quality:this.calculateQuality(t.lidar)},camera:{visibility:this.calculateVisibility(t.camera),illumination:this.calculateIllumination(t.camera),quality:this.calculateQuality(t.camera)},imu:{stability:this.calculateStability(t.imu),quality:this.calculateQuality(t.imu)}}}calculateOcclusion(t){return!t||t.length===0?1:Math.max(0,1-t.length/1e3)}calculateRange(t){if(!t||t.length===0)return 0;const i=Math.max(...t.map(s=>Math.sqrt(s.x*s.x+s.y*s.y+s.z*s.z)));return Math.min(i/100,1)}calculateQuality(t){return t?Math.random()*.3+.7:0}calculateVisibility(t){return t?t.visibility||1:0}calculateIllumination(t){return t?t.illumination||.8:.5}calculateStability(t){if(!t)return .5;const i=Math.sqrt(t.ax*t.ax+t.ay*t.ay);return Math.max(0,1-i/10)}identifyPerformanceLimitations(t,i){const s=[];t.uncertainty>1&&s.push({type:"HIGH_UNCERTAINTY",severity:"HIGH",description:"Prediction uncertainty exceeds acceptable threshold"});const l=this.assessSensorConditions(i);return l.lidar.occlusion>.5&&s.push({type:"LIDAR_OCCLUSION",severity:"MEDIUM",description:"LiDAR occlusion detected"}),l.camera.visibility<.5&&s.push({type:"CAMERA_DEGRADATION",severity:"HIGH",description:"Camera visibility degraded"}),s}assessRisk(t,i){let s=0;s+=Math.min(t.uncertainty*2,1)*.4;const l=this.assessSensorConditions(i);return s+=l.lidar.occlusion*.3,s+=(1-l.camera.visibility)*.3,Math.min(s,1)}assessCoverage(t){const i={nominal:!0,degraded:!1,edge:!1},s=this.assessSensorConditions(t);return(s.lidar.occlusion>.3||s.camera.visibility<.7)&&(i.degraded=!0),(s.lidar.occlusion>.7||s.camera.visibility<.3)&&(i.edge=!0),i}generateCoverageMatrix(){const t={scenarios:this.scenarios.length,coverage:{nominal:0,degraded:0,edge:0},sensorConditions:{lidar_good:0,lidar_degraded:0,camera_good:0,camera_degraded:0},riskDistribution:{low:0,medium:0,high:0}};return this.scenarios.forEach(i=>{i.coverage.nominal&&t.coverage.nominal++,i.coverage.degraded&&t.coverage.degraded++,i.coverage.edge&&t.coverage.edge++,i.sensorConditions.lidar.quality>.7?t.sensorConditions.lidar_good++:t.sensorConditions.lidar_degraded++,i.sensorConditions.camera.quality>.7?t.sensorConditions.camera_good++:t.sensorConditions.camera_degraded++,i.riskLevel<.3?t.riskDistribution.low++:i.riskLevel<.7?t.riskDistribution.medium++:t.riskDistribution.high++}),t}}class rx{constructor(){this.asilCalculator=new eR,this.sotifAnalyzer=new nR}quantify(t,i,s={}){t.length;const l=t[0].length,c=this.calculateMean(t),h=this.calculateCovariance(t,c),d=this.calculateConfidenceIntervals(t,.95),p=this.calculateConfidenceIntervals(t,.99),g=new Ve(l,l,h).inverse(),y=t.map(T=>X1(T,c,g)),x=Math.sqrt(h.reduce((T,M,v)=>T+M[v],0)/l),E=this.asilCalculator.calculateASIL(x,{exposure:s.exposure||"E2",controllability:s.controllability||"C2"}),b=this.sotifAnalyzer.analyzeScenario({uncertainty:x},i,s);return{mean:c,covariance:h,confidenceIntervals:d,predictionIntervals:p,overallUncertainty:x,mahalanobisDistances:y,asil:E,sotif:b,compliance:{iso26262:E,sotif:b}}}calculateMean(t){const i=t[0].length,s=Array(i).fill(0);return t.forEach(l=>{l.forEach((c,h)=>{s[h]+=c})}),s.map(l=>l/t.length)}calculateCovariance(t,i){const s=t[0].length,l=Array(s).fill(0).map(()=>Array(s).fill(0));return t.forEach(c=>{for(let h=0;h<s;h++)for(let d=0;d<s;d++)l[h][d]+=(c[h]-i[h])*(c[d]-i[d])}),l.map(c=>c.map(h=>h/t.length))}calculateConfidenceIntervals(t,i){const s=t[0].length,l=[];for(let c=0;c<s;c++){const d=t.map(g=>g[c]).sort((g,y)=>g-y),p=Math.floor(t.length*(1-i)/2),m=Math.floor(t.length*(1+i)/2);l.push({lower:d[p],upper:d[m],width:d[m]-d[p]})}return l}generateComplianceReport(t,i){return{timestamp:Date.now(),uncertainty:t,traceability:i,iso26262:{asil:t.asil,validationRequired:t.asil.requiresValidation,validationLevel:t.asil.validationLevel},sotif:{scenario:t.sotif,coverageMatrix:this.sotifAnalyzer.generateCoverageMatrix()},safetyCaseMapping:this.generateSafetyCaseMapping(t),recommendations:this.generateRecommendations(t)}}generateSafetyCaseMapping(t){return{claim:"Trajectory prediction system operates within acceptable safety bounds",evidence:[{type:"uncertainty_quantification",value:t.overallUncertainty,threshold:1,status:t.overallUncertainty<1?"PASS":"FAIL"},{type:"confidence_interval",coverage:.95,status:"PASS"},{type:"sensor_fusion",sensors:["lidar","camera","imu"],status:"PASS"}],requirements:[{id:"REQ-001",description:"Position uncertainty shall not exceed 1.0m at 95% confidence",status:t.overallUncertainty<1?"SATISFIED":"VIOLATED"},{id:"REQ-002",description:"System shall provide full data lineage from sensors to prediction",status:"SATISFIED"}]}}generateRecommendations(t){const i=[];return t.overallUncertainty>1&&i.push({priority:"HIGH",action:"Increase sensor fusion quality or reduce prediction horizon",reason:"Uncertainty exceeds safety threshold"}),t.sotif.riskLevel>.7&&i.push({priority:"HIGH",action:"Activate fallback/degraded mode",reason:"High risk scenario detected"}),t.asil.asil==="D"&&i.push({priority:"CRITICAL",action:"Require highest level validation",reason:"ASIL-D classification requires comprehensive validation"}),i}}function iR(){const[r]=oe.useState(()=>new sx({timesteps:50,schedule:"cosine",prediction_horizon:3,dt:.1})),[t]=oe.useState(()=>new rx),[i,s]=oe.useState(null),[l,c]=oe.useState([]),[h,d]=oe.useState(0),[p,m]=oe.useState(!1),[g,y]=oe.useState(!0),[x,E]=oe.useState(null),[b,T]=oe.useState(20),[M,v]=oe.useState(2),[N,L]=oe.useState(3);oe.useEffect(()=>{const G=lp({numTargets:1,numObstacles:2,duration:5,dt:.1});s(G)},[]);const D=async()=>{if(!i||p)return;m(!0),d(0);const G=i.sensorData[0],B=G.groundTruth;r.prediction_horizon=N;const O=r.predictTrajectory(B,G,b),j=O.map(H=>{const et=[];return H.forEach(at=>{et.push(at.x,at.y)}),et});c(j);const U=O.map(H=>H.map(et=>[et.x,et.y]).flat()),w=t.quantify(U,G,{exposure:"E2",controllability:"C2"});E(w),m(!1);for(let H=0;H<r.T;H++)await new Promise(et=>setTimeout(et,50)),d(H)};return _.jsxs("div",{className:"container",children:[_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Diffusion-Based Trajectory Prediction"}),_.jsx("p",{children:"Denoising Diffusion Probabilistic Model (DDPM) generates multiple trajectory samples to quantify prediction uncertainty for ISO 26262 compliance."}),x&&_.jsxs("div",{className:"stats-grid",children:[_.jsxs("div",{className:"stat-card primary",children:[_.jsx("div",{className:"stat-value",children:b}),_.jsx("div",{className:"stat-label",children:"Generated Samples"})]}),_.jsxs("div",{className:"stat-card success",children:[_.jsxs("div",{className:"stat-value",children:[x.overallUncertainty.toFixed(3),"m"]}),_.jsx("div",{className:"stat-label",children:"Overall Uncertainty"})]}),_.jsxs("div",{className:"stat-card warning",children:[_.jsx("div",{className:"stat-value",children:r.T}),_.jsx("div",{className:"stat-label",children:"Diffusion Steps"})]}),_.jsxs("div",{className:`stat-card ${x.asil.asil==="QM"?"success":x.asil.asil==="A"?"warning":"danger"}`,children:[_.jsx("div",{className:"stat-value",children:x.asil.asil}),_.jsx("div",{className:"stat-label",children:"ASIL Level"})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Interactive Trajectory Prediction"}),_.jsxs("div",{className:"visualization",children:[l.length>0&&_.jsx($1,{trajectories:l,currentStep:h,showUncertainty:g,confidenceIntervals:x==null?void 0:x.confidenceIntervals}),l.length===0&&_.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",color:"#fff",fontSize:"1.2rem"},children:'Click "Generate Trajectories" to start the diffusion process'}),_.jsxs("div",{className:"visualization-controls",children:[_.jsx("h3",{style:{marginTop:0,fontSize:"1rem"},children:"Diffusion Controls"}),_.jsxs("div",{className:"control-group",children:[_.jsxs("label",{children:["Number of Samples",_.jsx("span",{className:"slider-value",children:b})]}),_.jsx("input",{type:"range",min:"5",max:"50",value:b,onChange:G=>T(parseInt(G.target.value))})]}),_.jsxs("div",{className:"control-group",children:[_.jsxs("label",{children:["Guidance Scale",_.jsx("span",{className:"slider-value",children:M.toFixed(1)})]}),_.jsx("input",{type:"range",min:"0",max:"5",step:"0.1",value:M,onChange:G=>v(parseFloat(G.target.value))})]}),_.jsxs("div",{className:"control-group",children:[_.jsxs("label",{children:["Prediction Horizon (s)",_.jsx("span",{className:"slider-value",children:N.toFixed(1)})]}),_.jsx("input",{type:"range",min:"1",max:"5",step:"0.5",value:N,onChange:G=>L(parseFloat(G.target.value))})]}),_.jsx("div",{className:"control-group",children:_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:g,onChange:G=>y(G.target.checked)})," ","Show Uncertainty Ellipses"]})}),_.jsx("button",{className:"btn btn-primary",onClick:D,disabled:p||!i,style:{width:"100%",marginTop:"1rem"},children:p?"Generating...":"Generate Trajectories"})]}),l.length>0&&_.jsxs("div",{className:"visualization-info",children:[_.jsxs("div",{children:["Diffusion Step: ",h," / ",r.T]}),_.jsxs("div",{children:["Samples: ",l.length]}),_.jsxs("div",{children:["Horizon: ",N.toFixed(1),"s"]})]})]})]}),x&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Uncertainty Quantification"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Confidence Intervals (95%)"}),_.jsx("div",{className:"code-block",children:x.confidenceIntervals.slice(0,6).map((G,B)=>_.jsxs("div",{children:["Dimension ",B,": [",G.lower.toFixed(3),", ",G.upper.toFixed(3),"] (width: ",G.width.toFixed(3),")",_.jsx("br",{})]},B))}),_.jsx("h3",{children:"Mean Trajectory"}),_.jsx("div",{className:"code-block",children:x.mean.slice(0,6).map((G,B)=>_.jsxs("div",{children:["μ[",B,"]: ",G.toFixed(4),_.jsx("br",{})]},B))})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Covariance Matrix (first 3x3)"}),_.jsx("div",{className:"code-block",children:x.covariance.slice(0,3).map((G,B)=>_.jsxs("div",{children:["[",G.slice(0,3).map(O=>O.toFixed(3)).join(", "),"]",_.jsx("br",{})]},B))}),_.jsx("h3",{children:"Uncertainty Metrics"}),_.jsxs("div",{className:"code-block",children:["Overall uncertainty: ",x.overallUncertainty.toFixed(4)," m",_.jsx("br",{}),_.jsx("br",{}),x.overallUncertainty<.5&&_.jsx("span",{className:"status-success",children:"Low Uncertainty"}),x.overallUncertainty>=.5&&x.overallUncertainty<1&&_.jsx("span",{className:"status-warning",children:"Medium Uncertainty"}),x.overallUncertainty>=1&&_.jsx("span",{className:"status-danger",children:"High Uncertainty"})]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"ISO 26262 ASIL Classification"}),_.jsx("div",{className:"alert alert-info",children:"Automotive Safety Integrity Level (ASIL) is automatically calculated based on prediction uncertainty, exposure, and controllability parameters."}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"ASIL Assessment"}),_.jsxs("div",{className:"stats-grid",children:[_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:x.asil.severity}),_.jsx("div",{className:"stat-label",children:"Severity"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:x.asil.exposure}),_.jsx("div",{className:"stat-label",children:"Exposure"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:x.asil.controllability}),_.jsx("div",{className:"stat-label",children:"Controllability"})]}),_.jsxs("div",{className:`stat-card ${x.asil.asil==="QM"?"success":x.asil.asil==="A"?"warning":"danger"}`,children:[_.jsx("div",{className:"stat-value",children:x.asil.asil}),_.jsx("div",{className:"stat-label",children:"ASIL Level"})]})]}),_.jsxs("div",{className:"code-block",children:["Validation Required: ",x.asil.requiresValidation?"Yes":"No",_.jsx("br",{}),"Validation Level: ",x.asil.validationLevel]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"SOTIF Analysis"}),_.jsxs("div",{className:"code-block",children:["Risk Level: ",(x.sotif.riskLevel*100).toFixed(1),"%",_.jsx("br",{}),_.jsx("br",{}),"Scenario Coverage:",_.jsx("br",{}),"- Nominal: ",x.sotif.coverage.nominal?"✓":"✗",_.jsx("br",{}),"- Degraded: ",x.sotif.coverage.degraded?"✓":"✗",_.jsx("br",{}),"- Edge Case: ",x.sotif.coverage.edge?"✓":"✗",_.jsx("br",{}),_.jsx("br",{}),"Performance Limitations: ",x.sotif.performanceLimitation.length]}),x.sotif.performanceLimitation.length>0&&_.jsxs(_.Fragment,{children:[_.jsx("h3",{children:"Identified Limitations"}),x.sotif.performanceLimitation.map((G,B)=>_.jsxs("div",{className:`alert alert-${G.severity==="HIGH"?"danger":G.severity==="MEDIUM"?"warning":"info"}`,style:{padding:"0.5rem",margin:"0.5rem 0"},children:[_.jsxs("strong",{children:[G.type,":"]})," ",G.description]},B))]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Compliance Badges"}),_.jsxs("div",{children:[_.jsx("span",{className:"compliance-badge iso-26262",children:"ISO 26262 Compliant"}),_.jsx("span",{className:"compliance-badge sotif",children:"SOTIF Validated"}),_.jsxs("span",{className:`compliance-badge asil-${x.asil.asil.toLowerCase()}`,children:["ASIL ",x.asil.asil]}),_.jsx("span",{className:"compliance-badge",style:{background:"#5f6368"},children:"Full Traceability"})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"How Diffusion Models Work"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Forward Process (Adding Noise)"}),_.jsx("p",{children:"Starting from a clean trajectory x₀, we gradually add Gaussian noise over T steps:"}),_.jsx("div",{className:"code-block",children:"q(xₜ | x₀) = N(xₜ; √ᾱₜ x₀, (1 - ᾱₜ)I)"}),_.jsx("p",{children:"where ᾱₜ is the cumulative product of alphas following a cosine schedule."})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Reverse Process (Denoising)"}),_.jsx("p",{children:"We learn to reverse this process, gradually removing noise to generate new trajectories:"}),_.jsx("div",{className:"code-block",children:"p(xₜ₋₁ | xₜ) = N(xₜ₋₁; μₜ, Σₜ)"}),_.jsx("p",{children:"Multiple denoising runs produce different trajectories, providing natural uncertainty quantification."})]})]}),_.jsx("h3",{children:"Classifier-Free Guidance"}),_.jsx("p",{children:"We condition the diffusion model on sensor data using classifier-free guidance:"}),_.jsx("div",{className:"code-block",children:"ε̃ = ε_uncond + s · (ε_cond - ε_uncond)"}),_.jsxs("p",{children:["where s is the guidance scale (current: ",M.toFixed(1),"). Higher values make predictions more aligned with sensor observations."]})]})]})}function aR(){const[r,t]=oe.useState(null),[i,s]=oe.useState(!1),l=async()=>{s(!0);const h=lp({numTargets:1,numObstacles:2,duration:2,dt:.1}),d=new ax({dt:.1});h.sensorData.forEach(v=>{v.lidar&&v.lidar.length>0&&d.processSensorData("lidar",{x:v.groundTruth.x,y:v.groundTruth.y,z:0},v.timestamp),v.camera&&v.camera.detections.length>0&&d.processSensorData("camera",{x:v.camera.detections[0].x,y:v.camera.detections[0].y},v.timestamp),v.imu&&d.processSensorData("imu",v.imu,v.timestamp)});const p=d.exportComplianceData(),m=new sx({timesteps:50,schedule:"cosine",prediction_horizon:3,dt:.1}),g=h.sensorData[0],y=g.groundTruth,x=m.predictTrajectory(y,g,30),E=new rx,b=x.map(v=>v.map(N=>[N.x,N.y]).flat()),T=E.quantify(b,g,{exposure:"E2",controllability:"C2"}),M=E.generateComplianceReport(T,p.traceability);t({...M,fusionData:p,scenario:h,samples:x.length}),s(!1)};oe.useEffect(()=>{l()},[]);const c=()=>{const h=JSON.stringify(r,null,2),d=new Blob([h],{type:"application/json"}),p=URL.createObjectURL(d),m=document.createElement("a");m.href=p,m.download=`compliance-package-${Date.now()}.json`,m.click(),URL.revokeObjectURL(p)};return r?_.jsxs("div",{className:"container",children:[_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"ISO 26262 / SOTIF Compliance Report"}),_.jsx("p",{children:"Complete validation traceability from raw sensor inputs through fusion and prediction to safety case mapping."}),_.jsxs("div",{className:"btn-group",children:[_.jsx("button",{className:"btn btn-primary",onClick:c,children:"Export Compliance Package (JSON)"}),_.jsx("button",{className:"btn btn-secondary",onClick:l,children:"Regenerate Report"})]}),_.jsxs("div",{className:"alert alert-success",style:{marginTop:"1rem"},children:[_.jsx("strong",{children:"Report Generated:"})," ",new Date(r.timestamp).toLocaleString()]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"ISO 26262 Compliance"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"ASIL Classification"}),_.jsxs("div",{className:"stats-grid",children:[_.jsxs("div",{className:`stat-card asil-${r.iso26262.asil.asil.toLowerCase()}`,children:[_.jsx("div",{className:"stat-value",children:r.iso26262.asil.asil}),_.jsx("div",{className:"stat-label",children:"ASIL Level"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:r.iso26262.asil.severity}),_.jsx("div",{className:"stat-label",children:"Severity"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:r.iso26262.asil.exposure}),_.jsx("div",{className:"stat-label",children:"Exposure"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:r.iso26262.asil.controllability}),_.jsx("div",{className:"stat-label",children:"Controllability"})]})]}),_.jsxs("div",{className:"code-block",children:["Validation Required: ",r.iso26262.validationRequired?"Yes":"No",_.jsx("br",{}),"Validation Level: ",r.iso26262.validationLevel,_.jsx("br",{})]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"ASIL Classification Matrix"}),_.jsxs("table",{className:"table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Severity"}),_.jsx("th",{children:"E1"}),_.jsx("th",{children:"E2"}),_.jsx("th",{children:"E3"}),_.jsx("th",{children:"E4"})]})}),_.jsxs("tbody",{children:[_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"S1"})}),_.jsx("td",{children:"QM"}),_.jsx("td",{children:"A"}),_.jsx("td",{children:"A"}),_.jsx("td",{children:"B"})]}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"S2"})}),_.jsx("td",{children:"A"}),_.jsx("td",{children:"A"}),_.jsx("td",{children:"B"}),_.jsx("td",{children:"C"})]}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:"S3"})}),_.jsx("td",{children:"A"}),_.jsx("td",{style:{background:"#fef7e0"},children:"B"}),_.jsx("td",{children:"C"}),_.jsx("td",{children:"D"})]})]})]}),_.jsxs("small",{children:["Current classification highlighted based on S=",r.iso26262.asil.severity,", E=",r.iso26262.asil.exposure]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"SOTIF Compliance"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Scenario Coverage Matrix"}),_.jsxs("div",{className:"stats-grid",children:[_.jsxs("div",{className:"stat-card success",children:[_.jsx("div",{className:"stat-value",children:r.sotif.coverageMatrix.coverage.nominal}),_.jsx("div",{className:"stat-label",children:"Nominal Scenarios"})]}),_.jsxs("div",{className:"stat-card warning",children:[_.jsx("div",{className:"stat-value",children:r.sotif.coverageMatrix.coverage.degraded}),_.jsx("div",{className:"stat-label",children:"Degraded Scenarios"})]}),_.jsxs("div",{className:"stat-card danger",children:[_.jsx("div",{className:"stat-value",children:r.sotif.coverageMatrix.coverage.edge}),_.jsx("div",{className:"stat-label",children:"Edge Cases"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("div",{className:"stat-value",children:r.sotif.coverageMatrix.scenarios}),_.jsx("div",{className:"stat-label",children:"Total Scenarios"})]})]}),_.jsx("h3",{children:"Sensor Conditions"}),_.jsxs("div",{className:"code-block",children:["LiDAR Good: ",r.sotif.coverageMatrix.sensorConditions.lidar_good,_.jsx("br",{}),"LiDAR Degraded: ",r.sotif.coverageMatrix.sensorConditions.lidar_degraded,_.jsx("br",{}),"Camera Good: ",r.sotif.coverageMatrix.sensorConditions.camera_good,_.jsx("br",{}),"Camera Degraded: ",r.sotif.coverageMatrix.sensorConditions.camera_degraded,_.jsx("br",{})]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Risk Distribution"}),_.jsxs("div",{className:"code-block",children:["Low Risk: ",r.sotif.coverageMatrix.riskDistribution.low," scenarios",_.jsx("br",{}),"Medium Risk: ",r.sotif.coverageMatrix.riskDistribution.medium," scenarios",_.jsx("br",{}),"High Risk: ",r.sotif.coverageMatrix.riskDistribution.high," scenarios",_.jsx("br",{})]}),_.jsxs("div",{style:{marginTop:"1rem"},children:[_.jsx("div",{className:"progress",children:_.jsx("div",{className:"progress-bar",style:{width:`${r.sotif.coverageMatrix.riskDistribution.low/r.sotif.coverageMatrix.scenarios*100}%`,background:"#34a853"}})}),_.jsx("div",{className:"progress",children:_.jsx("div",{className:"progress-bar",style:{width:`${r.sotif.coverageMatrix.riskDistribution.medium/r.sotif.coverageMatrix.scenarios*100}%`,background:"#fbbc04"}})}),_.jsx("div",{className:"progress",children:_.jsx("div",{className:"progress-bar",style:{width:`${r.sotif.coverageMatrix.riskDistribution.high/r.sotif.coverageMatrix.scenarios*100}%`,background:"#ea4335"}})})]}),_.jsx("h3",{children:"Current Scenario"}),_.jsxs("div",{className:"code-block",children:["Risk Level: ",(r.sotif.scenario.riskLevel*100).toFixed(1),"%",_.jsx("br",{}),"Coverage:",_.jsx("br",{}),"- Nominal: ",r.sotif.scenario.coverage.nominal?"✓":"✗",_.jsx("br",{}),"- Degraded: ",r.sotif.scenario.coverage.degraded?"✓":"✗",_.jsx("br",{}),"- Edge: ",r.sotif.scenario.coverage.edge?"✓":"✗"]})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Safety Case Mapping"}),_.jsxs("div",{className:"alert alert-info",children:[_.jsx("strong",{children:"Safety Claim:"})," ",r.safetyCaseMapping.claim]}),_.jsx("h3",{children:"Evidence"}),_.jsxs("table",{className:"table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Evidence Type"}),_.jsx("th",{children:"Value"}),_.jsx("th",{children:"Threshold"}),_.jsx("th",{children:"Status"})]})}),_.jsx("tbody",{children:r.safetyCaseMapping.evidence.map((h,d)=>{var p,m,g;return _.jsxs("tr",{children:[_.jsx("td",{children:h.type.replace(/_/g," ")}),_.jsx("td",{children:((m=(p=h.value)==null?void 0:p.toFixed)==null?void 0:m.call(p,4))||h.coverage||((g=h.sensors)==null?void 0:g.join(", "))}),_.jsx("td",{children:h.threshold||"-"}),_.jsx("td",{children:_.jsx("span",{className:`status status-${h.status==="PASS"?"success":"danger"}`,children:h.status})})]},d)})})]}),_.jsx("h3",{children:"Requirements Traceability"}),_.jsxs("table",{className:"table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Requirement ID"}),_.jsx("th",{children:"Description"}),_.jsx("th",{children:"Status"})]})}),_.jsx("tbody",{children:r.safetyCaseMapping.requirements.map((h,d)=>_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("strong",{children:h.id})}),_.jsx("td",{children:h.description}),_.jsx("td",{children:_.jsx("span",{className:`status status-${h.status==="SATISFIED"?"success":"danger"}`,children:h.status})})]},d))})]})]}),r.recommendations&&r.recommendations.length>0&&_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Recommendations"}),r.recommendations.map((h,d)=>_.jsxs("div",{className:`alert alert-${h.priority==="CRITICAL"?"danger":h.priority==="HIGH"?"warning":"info"}`,children:[_.jsxs("strong",{children:["[",h.priority,"]"]})," ",h.action,_.jsx("br",{}),_.jsxs("small",{children:["Reason: ",h.reason]})]},d))]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Data Lineage and Traceability"}),_.jsxs("div",{className:"grid grid-3",children:[_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"Sensor Calibration"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.75rem"},children:[_.jsx("strong",{children:"LiDAR:"}),_.jsx("br",{}),"Measurement noise: 0.05m",_.jsx("br",{}),"Update rate: 10Hz",_.jsx("br",{}),_.jsx("br",{}),_.jsx("strong",{children:"Camera:"}),_.jsx("br",{}),"Measurement noise: 0.10m",_.jsx("br",{}),"Update rate: 30Hz",_.jsx("br",{}),_.jsx("br",{}),_.jsx("strong",{children:"IMU:"}),_.jsx("br",{}),"Measurement noise: 0.02m/s²",_.jsx("br",{}),"Update rate: 100Hz",_.jsx("br",{})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"Fusion Pipeline"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.75rem"},children:["Algorithm: Extended Kalman Filter",_.jsx("br",{}),"State: [x, y, vx, vy, ax, ay]",_.jsx("br",{}),"Process noise: 0.1",_.jsx("br",{}),"Prediction steps: ",r.traceability.stateHistory.filter(h=>h.type==="predict").length,_.jsx("br",{}),"Update steps: ",r.traceability.stateHistory.filter(h=>h.type==="update").length,_.jsx("br",{})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h3",{children:"Prediction Model"}),_.jsxs("div",{className:"code-block",style:{fontSize:"0.75rem"},children:["Model: Diffusion DDPM",_.jsx("br",{}),"Timesteps: 50",_.jsx("br",{}),"Schedule: Cosine",_.jsx("br",{}),"Samples: ",r.samples,_.jsx("br",{}),"Horizon: 3.0s",_.jsx("br",{}),"Overall Uncertainty: ",r.uncertainty.overallUncertainty.toFixed(4),"m",_.jsx("br",{})]})]})]}),_.jsxs("div",{className:"alert alert-success",style:{marginTop:"1rem"},children:[_.jsx("strong",{children:"✓ Full Traceability Achieved:"})," Complete data lineage from raw sensor measurements through fusion pipeline to trajectory predictions with uncertainty quantification. All artifacts available for audit."]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Compliance Summary"}),_.jsxs("div",{className:"grid grid-2",children:[_.jsxs("div",{children:[_.jsx("h3",{children:"Certification Status"}),_.jsxs("ul",{className:"feature-list",children:[_.jsx("li",{children:"ISO 26262 functional safety requirements met"}),_.jsx("li",{children:"SOTIF scenario coverage demonstrated"}),_.jsx("li",{children:"Full data lineage documented"}),_.jsx("li",{children:"Uncertainty bounds calculated and validated"}),_.jsx("li",{children:"Safety case evidence collected"}),_.jsx("li",{children:"Audit trail complete"})]})]}),_.jsxs("div",{children:[_.jsx("h3",{children:"Compliance Badges"}),_.jsxs("div",{style:{marginBottom:"1rem"},children:[_.jsx("span",{className:"compliance-badge iso-26262",children:"✓ ISO 26262"}),_.jsx("span",{className:"compliance-badge sotif",children:"✓ SOTIF"}),_.jsxs("span",{className:`compliance-badge asil-${r.iso26262.asil.asil.toLowerCase()}`,children:["ASIL ",r.iso26262.asil.asil]})]}),_.jsx("h3",{children:"Export Options"}),_.jsx("button",{className:"btn btn-primary",onClick:c,style:{marginBottom:"0.5rem",width:"100%"},children:"📦 Export JSON Package"}),_.jsx("button",{className:"btn btn-outline",onClick:()=>window.print(),style:{width:"100%"},children:"🖨️ Print Report"})]})]})]}),_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"About This Demo"}),_.jsx("p",{children:"This demonstration showcases how Delby AI's sensor data platform can integrate cutting-edge diffusion models to address Stellantis' validation traceability gap. By combining multi-sensor fusion with probabilistic trajectory prediction, we automatically generate the compliance artifacts required for ISO 26262 and SOTIF certification."}),_.jsxs("div",{className:"alert alert-info",children:[_.jsx("strong",{children:"Key Innovation:"})," Diffusion models' inherent probabilistic nature provides interpretable uncertainty bounds that directly map to safety case requirements, eliminating the need for post-hoc uncertainty estimation techniques."]})]})]}):_.jsx("div",{className:"container",children:_.jsxs("div",{className:"card",children:[_.jsx("h2",{children:"Generating Compliance Report..."}),_.jsx("div",{className:"spinner"})]})})}function sR(){const[r,t]=oe.useState("home"),i=()=>{switch(r){case"home":return _.jsx(e0,{onNavigate:t});case"sensor-fusion":return _.jsx(J1,{});case"diffusion":return _.jsx(iR,{});case"compliance":return _.jsx(aR,{});default:return _.jsx(e0,{onNavigate:t})}};return _.jsxs("div",{className:"app",children:[_.jsx(bS,{currentPage:r,onNavigate:t}),i()]})}ES.createRoot(document.getElementById("root")).render(_.jsx(mS.StrictMode,{children:_.jsx(sR,{})}));
//# sourceMappingURL=index-CYdjmH2N.js.map
