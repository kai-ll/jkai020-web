(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function LM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ud={exports:{}},fe={};var n_;function OM(){if(n_)return fe;n_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function U(B,pt,et){this.props=B,this.context=pt,this.refs=v,this.updater=et||A}U.prototype.isReactComponent={},U.prototype.setState=function(B,pt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,pt,"setState")},U.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=U.prototype;function D(B,pt,et){this.props=B,this.context=pt,this.refs=v,this.updater=et||A}var P=D.prototype=new N;P.constructor=D,y(P,U.prototype),P.isPureReactComponent=!0;var L=Array.isArray;function z(){}var k={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(B,pt,et){var at=et.ref;return{$$typeof:o,type:B,key:pt,ref:at!==void 0?at:null,props:et}}function V(B,pt){return R(B.type,pt,B.props)}function J(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ot(B){var pt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(et){return pt[et]})}var ht=/\/+/g;function Y(B,pt){return typeof B=="object"&&B!==null&&B.key!=null?ot(""+B.key):pt.toString(36)}function G(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(z,z):(B.status="pending",B.then(function(pt){B.status==="pending"&&(B.status="fulfilled",B.value=pt)},function(pt){B.status==="pending"&&(B.status="rejected",B.reason=pt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function K(B,pt,et,at,Mt){var Pt=typeof B;(Pt==="undefined"||Pt==="boolean")&&(B=null);var Rt=!1;if(B===null)Rt=!0;else switch(Pt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(B.$$typeof){case o:case e:Rt=!0;break;case _:return Rt=B._init,K(Rt(B._payload),pt,et,at,Mt)}}if(Rt)return Mt=Mt(B),Rt=at===""?"."+Y(B,0):at,L(Mt)?(et="",Rt!=null&&(et=Rt.replace(ht,"$&/")+"/"),K(Mt,pt,et,"",function(le){return le})):Mt!=null&&(J(Mt)&&(Mt=V(Mt,et+(Mt.key==null||B&&B.key===Mt.key?"":(""+Mt.key).replace(ht,"$&/")+"/")+Rt)),pt.push(Mt)),1;Rt=0;var bt=at===""?".":at+":";if(L(B))for(var Vt=0;Vt<B.length;Vt++)at=B[Vt],Pt=bt+Y(at,Vt),Rt+=K(at,pt,et,Pt,Mt);else if(Vt=T(B),typeof Vt=="function")for(B=Vt.call(B),Vt=0;!(at=B.next()).done;)at=at.value,Pt=bt+Y(at,Vt++),Rt+=K(at,pt,et,Pt,Mt);else if(Pt==="object"){if(typeof B.then=="function")return K(G(B),pt,et,at,Mt);throw pt=String(B),Error("Objects are not valid as a React child (found: "+(pt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":pt)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function W(B,pt,et){if(B==null)return B;var at=[],Mt=0;return K(B,at,"","",function(Pt){return pt.call(et,Pt,Mt++)}),at}function dt(B){if(B._status===-1){var pt=B._result,et=pt();et.then(function(at){(B._status===0||B._status===-1)&&(B._status=1,B._result=at,et.status===void 0&&(et.status="fulfilled",et.value=at))},function(at){(B._status===0||B._status===-1)&&(B._status=2,B._result=at,et.status===void 0&&(et.status="rejected",et.reason=at))}),B._status===-1&&(B._status=0,B._result=et)}if(B._status===1)return B._result.default;throw B._result}var xt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var pt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(pt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function It(B){var pt=k.T,et={};et.types=pt!==null?pt.types:null,k.T=et;try{var at=B(),Mt=k.S;Mt!==null&&Mt(et,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(z,xt)}catch(Pt){xt(Pt)}finally{pt!==null&&et.types!==null&&(pt.types=et.types),k.T=pt}}function Zt(B){var pt=k.T;if(pt!==null){var et=pt.types;et===null?pt.types=[B]:et.indexOf(B)===-1&&et.push(B)}else It(Zt.bind(null,B))}var ve={map:W,forEach:function(B,pt,et){W(B,function(){pt.apply(this,arguments)},et)},count:function(B){var pt=0;return W(B,function(){pt++}),pt},toArray:function(B){return W(B,function(pt){return pt})||[]},only:function(B){if(!J(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return fe.Activity=m,fe.Children=ve,fe.Component=U,fe.Fragment=i,fe.Profiler=c,fe.PureComponent=D,fe.StrictMode=r,fe.Suspense=x,fe.ViewTransition=S,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,fe.__COMPILER_RUNTIME={__proto__:null,c:function(B){return k.H.useMemoCache(B)}},fe.addTransitionType=Zt,fe.cache=function(B){return function(){return B.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(B,pt,et){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var at=y({},B.props),Mt=B.key;if(pt!=null)for(Pt in pt.key!==void 0&&(Mt=""+pt.key),pt)!w.call(pt,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&pt.ref===void 0||(at[Pt]=pt[Pt]);var Pt=arguments.length-2;if(Pt===1)at.children=et;else if(1<Pt){for(var Rt=Array(Pt),bt=0;bt<Pt;bt++)Rt[bt]=arguments[bt+2];at.children=Rt}return R(B.type,Mt,at)},fe.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},fe.createElement=function(B,pt,et){var at,Mt={},Pt=null;if(pt!=null)for(at in pt.key!==void 0&&(Pt=""+pt.key),pt)w.call(pt,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(Mt[at]=pt[at]);var Rt=arguments.length-2;if(Rt===1)Mt.children=et;else if(1<Rt){for(var bt=Array(Rt),Vt=0;Vt<Rt;Vt++)bt[Vt]=arguments[Vt+2];Mt.children=bt}if(B&&B.defaultProps)for(at in Rt=B.defaultProps,Rt)Mt[at]===void 0&&(Mt[at]=Rt[at]);return R(B,Pt,Mt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(B){return{$$typeof:d,render:B}},fe.isValidElement=J,fe.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:dt}},fe.memo=function(B,pt){return{$$typeof:p,type:B,compare:pt===void 0?null:pt}},fe.startTransition=It,fe.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},fe.use=function(B){return k.H.use(B)},fe.useActionState=function(B,pt,et){return k.H.useActionState(B,pt,et)},fe.useCallback=function(B,pt){return k.H.useCallback(B,pt)},fe.useContext=function(B){return k.H.useContext(B)},fe.useDebugValue=function(){},fe.useDeferredValue=function(B,pt){return k.H.useDeferredValue(B,pt)},fe.useEffect=function(B,pt){return k.H.useEffect(B,pt)},fe.useEffectEvent=function(B){return k.H.useEffectEvent(B)},fe.useId=function(){return k.H.useId()},fe.useImperativeHandle=function(B,pt,et){return k.H.useImperativeHandle(B,pt,et)},fe.useInsertionEffect=function(B,pt){return k.H.useInsertionEffect(B,pt)},fe.useLayoutEffect=function(B,pt){return k.H.useLayoutEffect(B,pt)},fe.useMemo=function(B,pt){return k.H.useMemo(B,pt)},fe.useOptimistic=function(B,pt){return k.H.useOptimistic(B,pt)},fe.useReducer=function(B,pt,et){return k.H.useReducer(B,pt,et)},fe.useRef=function(B){return k.H.useRef(B)},fe.useState=function(B){return k.H.useState(B)},fe.useSyncExternalStore=function(B,pt,et){return k.H.useSyncExternalStore(B,pt,et)},fe.useTransition=function(){return k.H.useTransition()},fe.version="19.3.1",fe}var i_;function Ip(){return i_||(i_=1,ud.exports=OM()),ud.exports}var en=Ip();const ut=LM(en);var fd={exports:{}},ol={},hd={exports:{}},dd={};var a_;function PM(){return a_||(a_=1,(function(o){function e(G,K){var W=G.length;G.push(K);t:for(;0<W;){var dt=W-1>>>1,xt=G[dt];if(0<c(xt,K))G[dt]=K,G[W]=xt,W=dt;else break t}}function i(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var K=G[0],W=G.pop();if(W!==K){G[0]=W;t:for(var dt=0,xt=G.length,It=xt>>>1;dt<It;){var Zt=2*(dt+1)-1,ve=G[Zt],B=Zt+1,pt=G[B];if(0>c(ve,W))B<xt&&0>c(pt,ve)?(G[dt]=pt,G[B]=W,dt=B):(G[dt]=ve,G[Zt]=W,dt=Zt);else if(B<xt&&0>c(pt,W))G[dt]=pt,G[B]=W,dt=B;else break t}}return K}function c(G,K){var W=G.sortIndex-K.sortIndex;return W!==0?W:G.id-K.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],p=[],_=1,m=null,S=3,M=!1,T=!1,A=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(G){for(var K=i(p);K!==null;){if(K.callback===null)r(p);else if(K.startTime<=G)r(p),K.sortIndex=K.expirationTime,e(x,K);else break;K=i(p)}}function P(G){if(A=!1,D(G),!T)if(i(x)!==null)T=!0,L||(L=!0,J());else{var K=i(p);K!==null&&Y(P,K.startTime-G)}}var L=!1,z=-1,k=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<k)}function V(){if(y=!1,L){var G=o.unstable_now();w=G;var K=!0;try{t:{T=!1,A&&(A=!1,U(z),z=-1),M=!0;var W=S;try{e:{for(D(G),m=i(x);m!==null&&!(m.expirationTime>G&&R());){var dt=m.callback;if(typeof dt=="function"){m.callback=null,S=m.priorityLevel;var xt=dt(m.expirationTime<=G);if(G=o.unstable_now(),typeof xt=="function"){m.callback=xt,D(G),K=!0;break e}m===i(x)&&r(x),D(G)}else r(x);m=i(x)}if(m!==null)K=!0;else{var It=i(p);It!==null&&Y(P,It.startTime-G),K=!1}}break t}finally{m=null,S=W,M=!1}K=void 0}}finally{K?J():L=!1}}}var J;if(typeof N=="function")J=function(){N(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,ht=ot.port2;ot.port1.onmessage=V,J=function(){ht.postMessage(null)}}else J=function(){v(V,0)};function Y(G,K){z=v(function(){G(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(G){switch(S){case 1:case 2:case 3:var K=3;break;default:K=S}var W=S;S=K;try{return G()}finally{S=W}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(G,K){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=S;S=G;try{return K()}finally{S=W}},o.unstable_scheduleCallback=function(G,K,W){var dt=o.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?dt+W:dt):W=dt,G){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=W+xt,G={id:_++,callback:K,priorityLevel:G,startTime:W,expirationTime:xt,sortIndex:-1},W>dt?(G.sortIndex=W,e(p,G),i(x)===null&&G===i(p)&&(A?(U(z),z=-1):A=!0,Y(P,W-dt))):(G.sortIndex=xt,e(x,G),T||M||(T=!0,L||(L=!0,J()))),G},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(G){var K=S;return function(){var W=S;S=K;try{return G.apply(this,arguments)}finally{S=W}}}})(dd)),dd}var s_;function zM(){return s_||(s_=1,hd.exports=PM()),hd.exports}var pd={exports:{}},On={};var r_;function IM(){if(r_)return On;r_=1;var o=Ip();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:_,containerInfo:m,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:f,_reason:_}},On.createPortal=function(_,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(_,m,null,S)},On.flushSync=function(_){var m=x.T,S=r.p;try{if(x.T=null,r.p=2,_)return _()}finally{x.T=m,r.p=S,r.d.f()}},On.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(_,m))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(_)},On.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin);r.d.L(_,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(_,m){if(typeof _=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,m){return _(m)},On.useFormState=function(_,m,S){return x.H.useFormState(_,m,S)},On.useFormStatus=function(){return x.H.useHostTransitionStatus()},On.version="19.3.1",On}var o_;function BM(){if(o_)return pd.exports;o_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=IM(),pd.exports}var l_;function FM(){if(l_)return ol;l_=1;var o=zM(),e=Ip(),i=BM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return x(l),t;if(u===s)return x(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,b=l.child;b;){if(b===a){g=!0,a=l,s=u;break}if(b===s){g=!0,s=l,a=u;break}b=b.sibling}if(!g){for(b=u.child;b;){if(b===a){g=!0,a=u,s=l;break}if(b===s){g=!0,s=u,a=l;break}b=b.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var v=null,U=null;function N(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(v=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,k=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),dt=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),It=Symbol.for("react.activity"),Zt=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),pt=Symbol.for("react.recoverable"),et=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=et&&t[et]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ot:return"Profiler";case J:return"StrictMode";case K:return"Suspense";case W:return"SuspenseList";case It:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case Y:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dt:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case xt:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var Rt=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},Xe=[],H=-1;function ce(t){return{current:t}}function $t(t){0>H||(t.current=Xe[H],Xe[H]=null,H--)}function ee(t,n){H++,Xe[H]=t.current,t.current=n}var Ft=ce(null),Be=ce(null),qt=ce(null),re=ce(null);function O(t,n){switch(ee(qt,n),ee(Be,t),ee(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?fg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=fg(n),t=hg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(Ft),ee(Ft,t)}function E(){$t(Ft),$t(Be),$t(qt)}function it(t){var n=t.memoizedState;n!==null&&(Br._currentValue=n.memoizedState,ee(re,t)),n=Ft.current;var a=hg(n,t.type);n!==a&&(ee(Be,t),ee(Ft,a))}function _t(t){Be.current===t&&($t(Ft),$t(Be)),re.current===t&&($t(re),Br._currentValue=le)}var St,ft;function Xt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ft}var Nt=!1;function Qt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ut){var q=Ut}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ut){q=Ut}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){q=Ut}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ut){if(Ut&&q&&typeof Ut.stack=="string")return[Ut.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],b=u[1];if(g&&b){var I=g.split(`
`),Z=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Z.length)for(s=I.length-1,l=Z.length-1;1<=s&&0<=l&&I[s]!==Z[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Z[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Z[l]){var st=`
`+I[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=l);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function yt(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ct=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,te=o.unstable_cancelCallback,Ht=o.unstable_shouldYield,oe=o.unstable_requestPaint,F=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Dt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,vt=o.unstable_LowPriority,kt=o.unstable_IdlePriority,ue=o.log,We=o.unstable_setDisableYieldValue,De=null,$e=null;function fn(t){if(typeof ue=="function"&&We(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(De,t)}catch{}}var Fn=Math.clz32?Math.clz32:ea,Tl=Math.log,Al=Math.LN2;function ea(t){return t>>>=0,t===0?32:31-(Tl(t)/Al|0)|0}var La=256,_s=262144,vs=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ss(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~u,s!==0?l=di(s):(g&=b,g!==0?l=di(g):a||(a=b&~t,a!==0&&(l=di(a))))):(b=s&~u,b!==0?l=di(b):g!==0?l=di(g):a||(a=s&~t,a!==0&&(l=di(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Bi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function xo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Fn(a),l=1<<s;n|=t[s],a&=~l}return n}function Rl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=vs;return vs<<=1,(vs&62914560)===0&&(vs=4194304),t}function go(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Bu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,Z=t.hiddenUpdates;for(a=g&~a;0<a;){var st=31-Fn(a),gt=1<<st;b[st]=0,I[st]=-1;var q=Z[st];if(q!==null)for(Z[st]=null,st=0;st<q.length;st++){var nt=q[st];nt!==null&&(nt.lane&=-536870913)}a&=~gt}s!==0&&wl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function wl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Fn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Dl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Fn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:Q(a),(a&(t.suspendedLanes|n))!==0?0:a}function Q(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ct(){var t=Vt.p;return t!==0?t:(t=window.event,t===void 0?32:Zg(t.type))}function $(t,n){var a=Vt.p;try{return Vt.p=t,n()}finally{Vt.p=a}}var Tt=Math.random().toString(36).slice(2),At="__reactFiber$"+Tt,Ot="__reactProps$"+Tt,Bt="__reactContainer$"+Tt,ie="__reactEvents$"+Tt,se="__reactListeners$"+Tt,Jt="__reactHandles$"+Tt,Se="__reactResources$"+Tt,Ue="__reactMarker$"+Tt,je="__reactLoad$"+Tt;function Ze(t){delete t[At],delete t[Ot],delete t[se],delete t[Jt]}function we(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[Bt]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=wg(t);t!==null;){if(a=t[At])return a;t=wg(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[At]||t[Bt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ye(t){var n=t[Se];return n||(n=t[Se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function na(t){t[je]=void 0}var Pn=new Set,Oa={};function Pe(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(Oa[t]=n,t=0;t<n.length;t++)Pn.add(n[t])}var qn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Cn={};function _o(t){return Ct.call(Cn,t)?!0:Ct.call(Mn,t)?!1:qn.test(t)?Cn[t]=!0:(Mn[t]=!0,!1)}var ge=!1;function Qp(){var t=ge;return ge=!1,t}function Ul(t,n,a){if(_o(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Nl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $v(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Fu(t){if(!t._valueTracker){var n=Jp(t)?"checked":"value";t._valueTracker=$v(t,n,""+t[n])}}function $p(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Jp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var tS=/[\n"\\]/g;function pi(t){return t.replace(tS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Hu(t,n,a,s,l,u,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Gu(t,ei(t.value)):Gu(t,ei(n)):a!=null?Gu(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ei(b):t.removeAttribute("name")}function tm(t,n,a,s,l,u,g,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Fu(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Fu(t)}function Gu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function nr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function em(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function nm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Rt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Fu(t)}function ir(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var eS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function im(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||eS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function am(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ge=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(im(t,l,s),ge=!0)}else for(var u in n)n.hasOwnProperty(u)&&im(t,u,n[u])}function Vu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ll(t){return iS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Xu=null;function ku(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,sr=null;function sm(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Hu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ot]||null;if(!l)throw Error(r(90));Hu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&$p(s)}break t;case"textarea":em(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&nr(t,!!a.multiple,n,!1)}}}var Yu=!1;function rm(t,n,a){if(Yu)return t(n,a);Yu=!0;try{var s=t(n);return s}finally{if(Yu=!1,(ar!==null||sr!==null)&&(Lc(),ar&&(n=ar,t=sr,sr=ar=null,sm(n),t)))for(n=0;n<t.length;n++)sm(t[n])}}function vo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=!1;if(aa)try{var So={};Object.defineProperty(So,"passive",{get:function(){qu=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{qu=!1}var Pa=null,Wu=null,Ol=null;function om(){if(Ol)return Ol;var t,n=Wu,a=n.length,s,l="value"in Pa?Pa.value:Pa.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Ol=l.slice(t,1<s?1-s:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function lm(){return!1}function Hn(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:lm,this.isPropagationStopped=lm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Hn(za),yo=z({},za,{view:0,detail:0}),aS=Hn(yo),ju,Zu,Mo,Bl=z({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(ju=t.screenX-Mo.screenX,Zu=t.screenY-Mo.screenY):Zu=ju=0,Mo=t),ju)},movementY:function(t){return"movementY"in t?t.movementY:Zu}}),cm=Hn(Bl),sS=z({},Bl,{dataTransfer:0}),rS=Hn(sS),oS=z({},yo,{relatedTarget:0}),Ku=Hn(oS),lS=z({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),cS=Hn(lS),uS=z({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fS=Hn(uS),hS=z({},za,{data:0}),um=Hn(hS),dS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=mS[t])?!!n[t]:!1}function Qu(){return xS}var gS=z({},yo,{key:function(t){if(t.key){var n=dS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?pS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_S=Hn(gS),vS=z({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fm=Hn(vS),SS=z({},za,{submitter:0}),yS=Hn(SS),MS=z({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),bS=Hn(MS),ES=z({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),TS=Hn(ES),AS=z({},Bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),RS=Hn(AS),CS=z({},za,{newState:0,oldState:0,source:0}),wS=Hn(CS),DS=[9,13,27,32],Ju=aa&&"CompositionEvent"in window,bo=null;aa&&"documentMode"in document&&(bo=document.documentMode);var US=aa&&"TextEvent"in window&&!bo,hm=aa&&(!Ju||bo&&8<bo&&11>=bo),dm=" ",pm=!1;function mm(t,n){switch(t){case"keyup":return DS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rr=!1;function NS(t,n){switch(t){case"compositionend":return xm(n);case"keypress":return n.which!==32?null:(pm=!0,dm);case"textInput":return t=n.data,t===dm&&pm?null:t;default:return null}}function LS(t,n){if(rr)return t==="compositionend"||!Ju&&mm(t,n)?(t=om(),Ol=Wu=Pa=null,rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return hm&&n.locale!=="ko"?null:n.data;default:return null}}var OS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!OS[t.type]:n==="textarea"}function _m(t,n,a,s){ar?sr?sr.push(s):sr=[s]:ar=s,n=Fc(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Eo=null,To=null;function PS(t){sg(t,0)}function Fl(t){var n=Fe(t);if($p(n))return t}function vm(t,n){if(t==="change")return n}var Sm=!1;if(aa){var $u;if(aa){var tf="oninput"in document;if(!tf){var ym=document.createElement("div");ym.setAttribute("oninput","return;"),tf=typeof ym.oninput=="function"}$u=tf}else $u=!1;Sm=$u&&(!document.documentMode||9<document.documentMode)}function Mm(){Eo&&(Eo.detachEvent("onpropertychange",bm),To=Eo=null)}function bm(t){if(t.propertyName==="value"&&Fl(To)){var n=[];_m(n,To,t,ku(t)),rm(PS,n)}}function zS(t,n,a){t==="focusin"?(Mm(),Eo=n,To=a,Eo.attachEvent("onpropertychange",bm)):t==="focusout"&&Mm()}function IS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(To)}function BS(t,n){if(t==="click")return Fl(n)}function FS(t,n){if(t==="input"||t==="change")return Fl(n)}function HS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:HS;function Ao(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Ct.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function ef(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Tm(t,n){var a=Em(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Em(a)}}function Am(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Am(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Rm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ef(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ef(t.document)}return n}function nf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var GS=aa&&"documentMode"in document&&11>=document.documentMode,or=null,af=null,Ro=null,sf=!1;function Cm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;sf||or==null||or!==ef(s)||(s=or,"selectionStart"in s&&nf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ro&&Ao(Ro,s)||(Ro=s,s=Fc(af,"onSelect"),0<s.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=or)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var lr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},rf={},wm={};aa&&(wm=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function bs(t){if(rf[t])return rf[t];if(!lr[t])return t;var n=lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in wm)return rf[t]=n[a];return t}var Dm=bs("animationend"),Um=bs("animationiteration"),Nm=bs("animationstart"),VS=bs("transitionrun"),XS=bs("transitionstart"),kS=bs("transitioncancel"),Lm=bs("transitionend"),Om=new Map,of="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");of.push("scrollEnd");function Ri(t,n){Om.set(t,n),Pe(n,[t])}var YS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=YS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Pm(t){if(t==null||typeof t=="string")return t;var n=null,a=Cr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ra(t,n){return t=Pm(t),n=Pm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Hl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],cr=0,lf=0;function Gl(){for(var t=cr,n=lf=cr=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var l=mi[n];mi[n++]=null;var u=mi[n];if(mi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&zm(a,l,u)}}function Vl(t,n,a,s){mi[cr++]=t,mi[cr++]=n,mi[cr++]=a,mi[cr++]=s,lf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function cf(t,n,a,s){return Vl(t,n,a,s),Xl(t)}function Es(t,n){return Vl(t,null,null,n),Xl(t)}function zm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Fn(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Xl(t){if(50<Zo)throw Zo=0,Nc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function qS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,s){return new qS(t,n,a,s)}function uf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Im(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")uf(s)&&(g=1);else if(typeof s=="string")g=SM(t,a,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case It:return t=Wn(31,a,n,l),t.elementType=It,t.lanes=u,t;case V:return Ts(a.children,l,u,n);case J:g=8,l|=24;break;case ot:return t=Wn(12,a,n,l|2),t.elementType=ot,t.lanes=u,t;case K:return t=Wn(13,a,n,l),t.elementType=K,t.lanes=u,t;case W:return t=Wn(19,a,n,l),t.elementType=W,t.lanes=u,t;case Zt:case B:return t=l|32,t=Wn(30,a,n,t),t.elementType=B,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case Y:g=10;break t;case ht:g=9;break t;case G:g=11;break t;case dt:g=14;break t;case xt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Wn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Ts(t,n,a,s){return t=Wn(7,t,s,n),t.lanes=a,t}function ff(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function Bm(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function hf(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Fm=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var a=Fm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:yt(n)},Fm.set(t,n),n)}return{value:t,source:n,stack:yt(n)}}var fr=[],hr=0,Yl=null,Co=0,gi=[],_i=0,Ia=null,Hi=1,Gi="";function la(t,n){fr[hr++]=Co,fr[hr++]=Yl,Yl=t,Co=n}function Hm(t,n,a){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ia,Ia=t;var s=Hi;t=Gi;var l=32-Fn(s)-1;s&=~(1<<l),a+=1;var u=32-Fn(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Hi=1<<32-Fn(n)+l|a<<l|s,Gi=u+t}else Hi=1<<u|a<<l|s,Gi=t}function ql(t){t.return!==null&&(la(t,1),Hm(t,1,0))}function df(t){for(;t===Yl;)Yl=fr[--hr],fr[hr]=null,Co=fr[--hr],fr[hr]=null;for(;t===Ia;)Ia=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null,Hi=gi[--_i],gi[_i]=null}function Gm(t,n){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ia,Hi=n.id,Gi=n.overflow,Ia=t}var bn=null,Qe=null,Me=!1,Ba=null,vi=!1,pf=Error(r(519));function Fa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wo(xi(n,t)),pf}function Vm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[At]=t,n[Ot]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<Qo.length;a++)Ee(Qo[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),tm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),nm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||cg(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Fa(t,!0)}function Wl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:bn=bn.return}}function dr(t){if(t!==bn)return!1;if(!Me)return Wl(t),Me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||kh(t.type,t.memoizedProps)),a=!a),a&&Qe&&Fa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Cg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Cg(t)}else n===27?(n=Qe,es(t.type)?(t=$h,$h=null,Qe=t):Qe=n):Qe=bn?yi(t.stateNode.nextSibling):null;return!0}function As(){Qe=bn=null,Me=!1}function mf(){var t=Ba;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Ba=null),t}function wo(t){Ba===null?Ba=[t]:Ba.push(t)}var xf=ce(null),Rs=null,ca=null;function Ha(t,n,a){ee(xf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=xf.current,$t(xf)}function jl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function gf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),jl(u.return,a,t),s||(g=null);break t}u=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),jl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),jl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Cs(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var b=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===re.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Br):t=[Br])}l=l.return}return t!==null&&gf(n,t,a,s),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Rs=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Xm(Rs,t)}function Kl(t,n){return Rs===null&&ws(t),Xm(t,n)}function Xm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var WS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},jS=o.unstable_scheduleCallback,ZS=o.unstable_NormalPriority,hn={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new WS,data:new Map,refCount:0}}function Do(t){t.refCount--,t.refCount===0&&jS(ZS,function(){t.controller.abort()})}function km(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Uo=null;function KS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var No=null,vf=0,Ds=0,pr=null;function QS(t,n){if(No===null){var a=No=[];vf=0,Ds=Ph(),pr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return vf++,n.then(Ym,Ym),n}function Ym(){if(--vf===0&&(Uo=null,No!==null)){pr!==null&&(pr.status="fulfilled");var t=No;No=null,Ds=0,pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function JS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var qm=bt.S;bt.S=function(t,n){if(Bx=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&QS(t,n),Uo!==null)for(var a=Nr;a!==null;)km(a,Uo),a=a.next;if(a=t.types,a!==null){for(var s=Nr;s!==null;)km(s,a),s=s.next;if(Ds!==0){s=Uo,s===null&&(s=Uo=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}qm!==null&&qm(t,n)};var Us=ce(null);function Sf(){var t=Us.current;return t!==null?t:Ke.pooledCache}function Ql(t,n){n===null?ee(Us,Us.current):ee(Us,n.pool)}function Wm(){var t=Sf();return t===null?null:{parent:hn._currentValue,pool:t}}var mr=Error(r(460)),yf=Error(r(474)),Jl=Error(r(542)),$l={then:function(){}};function jm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Zm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Qm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Qm(t),t}throw Ls=n,mr}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,mr):a}}var Ls=null;function Km(){if(Ls===null)throw Error(r(459));var t=Ls;return Ls=null,t}function Qm(t){if(t===mr||t===Jl)throw Error(r(483))}var xr=null,Lo=0;function tc(t){var n=Lo;return Lo+=1,xr===null&&(xr=[]),Zm(xr,t,n)}function Ga(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ec(t,n){throw n.$$typeof===k?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Jm(t){function n(j,X){if(t){var tt=j.deletions;tt===null?(j.deletions=[X],j.flags|=16):tt.push(X)}}function a(j,X){if(!t)return null;for(;X!==null;)n(j,X),X=X.sibling;return null}function s(j){for(var X=new Map;j!==null;)j.key===null?X.set(j.index,j):X.set(j.key,j),j=j.sibling;return X}function l(j,X){return j=oa(j,X),j.index=0,j.sibling=null,j}function u(j,X,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<X?(j.flags|=2,X):tt):(j.flags|=134217730,X)):(j.flags|=1048576,X)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,X,tt,mt){return X===null||X.tag!==6?(X=ff(tt,j.mode,mt),X.return=j,X):(X=l(X,tt),X.return=j,X)}function I(j,X,tt,mt){var Gt=tt.type;return Gt===V?(j=st(j,X,tt.props.children,mt,tt.key),Ga(j,tt),j):X!==null&&(X.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===xt&&Ns(Gt)===X.type)?(X=l(X,tt.props),Ga(X,tt),X.return=j,X):(X=kl(tt.type,tt.key,tt.props,null,j.mode,mt),Ga(X,tt),X.return=j,X)}function Z(j,X,tt,mt){return X===null||X.tag!==4||X.stateNode.containerInfo!==tt.containerInfo||X.stateNode.implementation!==tt.implementation?(X=hf(tt,j.mode,mt),X.return=j,X):(X=l(X,tt.children||[]),X.return=j,X)}function st(j,X,tt,mt,Gt){return X===null||X.tag!==7?(X=Ts(tt,j.mode,mt,Gt),X.return=j,X):(X=l(X,tt),X.return=j,X)}function gt(j,X,tt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=ff(""+X,j.mode,tt),X.return=j,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case w:return tt=kl(X.type,X.key,X.props,null,j.mode,tt),Ga(tt,X),tt.return=j,tt;case R:return X=hf(X,j.mode,tt),X.return=j,X;case xt:return X=Ns(X),gt(j,X,tt)}if(Rt(X)||at(X))return X=Ts(X,j.mode,tt,null),X.return=j,X;if(typeof X.then=="function")return gt(j,tc(X),tt);if(X.$$typeof===Y)return gt(j,Kl(j,X),tt);ec(j,X)}return null}function q(j,X,tt,mt){var Gt=X!==null?X.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Gt!==null?null:b(j,X,""+tt,mt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:return tt.key===Gt?I(j,X,tt,mt):null;case R:return tt.key===Gt?Z(j,X,tt,mt):null;case xt:return tt=Ns(tt),q(j,X,tt,mt)}if(Rt(tt)||at(tt))return Gt!==null?null:st(j,X,tt,mt,null);if(typeof tt.then=="function")return q(j,X,tc(tt),mt);if(tt.$$typeof===Y)return q(j,X,Kl(j,tt),mt);ec(j,tt)}return null}function nt(j,X,tt,mt,Gt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return j=j.get(tt)||null,b(X,j,""+mt,Gt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case w:return j=j.get(mt.key===null?tt:mt.key)||null,I(X,j,mt,Gt);case R:return j=j.get(mt.key===null?tt:mt.key)||null,Z(X,j,mt,Gt);case xt:return mt=Ns(mt),nt(j,X,tt,mt,Gt)}if(Rt(mt)||at(mt))return j=j.get(tt)||null,st(X,j,mt,Gt,null);if(typeof mt.then=="function")return nt(j,X,tt,tc(mt),Gt);if(mt.$$typeof===Y)return nt(j,X,tt,Kl(X,mt),Gt);ec(X,mt)}return null}function Ut(j,X,tt,mt){for(var Gt=null,Re=null,Kt=X,ae=X=0,mn=null;Kt!==null&&ae<tt.length;ae++){Kt.index>ae?(mn=Kt,Kt=null):mn=Kt.sibling;var Ne=q(j,Kt,tt[ae],mt);if(Ne===null){Kt===null&&(Kt=mn);break}t&&Kt&&Ne.alternate===null&&n(j,Kt),X=u(Ne,X,ae),Re===null?Gt=Ne:Re.sibling=Ne,Re=Ne,Kt=mn}if(ae===tt.length)return a(j,Kt),Me&&la(j,ae),Gt;if(Kt===null){for(;ae<tt.length;ae++)Kt=gt(j,tt[ae],mt),Kt!==null&&(X=u(Kt,X,ae),Re===null?Gt=Kt:Re.sibling=Kt,Re=Kt);return Me&&la(j,ae),Gt}for(Kt=s(Kt);ae<tt.length;ae++)mn=nt(Kt,j,ae,tt[ae],mt),mn!==null&&(t&&(Ne=mn.alternate,Ne!==null&&Kt.delete(Ne.key===null?ae:Ne.key)),X=u(mn,X,ae),Re===null?Gt=mn:Re.sibling=mn,Re=mn);return t&&Kt.forEach(function(rs){return n(j,rs)}),Me&&la(j,ae),Gt}function Yt(j,X,tt,mt){if(tt==null)throw Error(r(151));for(var Gt=null,Re=null,Kt=X,ae=X=0,mn=null,Ne=tt.next();Kt!==null&&!Ne.done;ae++,Ne=tt.next()){Kt.index>ae?(mn=Kt,Kt=null):mn=Kt.sibling;var rs=q(j,Kt,Ne.value,mt);if(rs===null){Kt===null&&(Kt=mn);break}t&&Kt&&rs.alternate===null&&n(j,Kt),X=u(rs,X,ae),Re===null?Gt=rs:Re.sibling=rs,Re=rs,Kt=mn}if(Ne.done)return a(j,Kt),Me&&la(j,ae),Gt;if(Kt===null){for(;!Ne.done;ae++,Ne=tt.next())Ne=gt(j,Ne.value,mt),Ne!==null&&(X=u(Ne,X,ae),Re===null?Gt=Ne:Re.sibling=Ne,Re=Ne);return Me&&la(j,ae),Gt}for(Kt=s(Kt);!Ne.done;ae++,Ne=tt.next())Ne=nt(Kt,j,ae,Ne.value,mt),Ne!==null&&(t&&(mn=Ne.alternate,mn!==null&&Kt.delete(mn.key===null?ae:mn.key)),X=u(Ne,X,ae),Re===null?Gt=Ne:Re.sibling=Ne,Re=Ne);return t&&Kt.forEach(function(NM){return n(j,NM)}),Me&&la(j,ae),Gt}function me(j,X,tt,mt){if(typeof tt=="object"&&tt!==null&&tt.type===V&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:t:{for(var Gt=tt.key;X!==null;){if(X.key===Gt){if(Gt=tt.type,Gt===V){if(X.tag===7){a(j,X.sibling),mt=l(X,tt.props.children),Ga(mt,tt),mt.return=j,j=mt;break t}}else if(X.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===xt&&Ns(Gt)===X.type){a(j,X.sibling),mt=l(X,tt.props),Ga(mt,tt),mt.return=j,j=mt;break t}a(j,X);break}else n(j,X);X=X.sibling}tt.type===V?(mt=Ts(tt.props.children,j.mode,mt,tt.key),Ga(mt,tt),mt.return=j,j=mt):(mt=kl(tt.type,tt.key,tt.props,null,j.mode,mt),Ga(mt,tt),mt.return=j,j=mt)}return g(j);case R:t:{for(Gt=tt.key;X!==null;){if(X.key===Gt)if(X.tag===4&&X.stateNode.containerInfo===tt.containerInfo&&X.stateNode.implementation===tt.implementation){a(j,X.sibling),mt=l(X,tt.children||[]),mt.return=j,j=mt;break t}else{a(j,X);break}else n(j,X);X=X.sibling}mt=hf(tt,j.mode,mt),mt.return=j,j=mt}return g(j);case xt:return tt=Ns(tt),me(j,X,tt,mt)}if(Rt(tt))return Ut(j,X,tt,mt);if(at(tt)){if(Gt=at(tt),typeof Gt!="function")throw Error(r(150));return tt=Gt.call(tt),Yt(j,X,tt,mt)}if(typeof tt.then=="function")return me(j,X,tc(tt),mt);if(tt.$$typeof===Y)return me(j,X,Kl(j,tt),mt);ec(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,X!==null&&X.tag===6?(a(j,X.sibling),mt=l(X,tt),mt.return=j,j=mt):(a(j,X),mt=ff(tt,j.mode,mt),mt.return=j,j=mt),g(j)):a(j,X)}return function(j,X,tt,mt){try{Lo=0;var Gt=me(j,X,tt,mt);return xr=null,Gt}catch(Kt){if(Kt===mr||Kt===Jl)throw Kt;var Re=Wn(29,Kt,null,j.mode);return Re.lanes=mt,Re.return=j,Re}}}var Os=Jm(!0),$m=Jm(!1),Va=!1;function Mf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Xl(t),zm(t,null,a),n}return Vl(t,s,n,a),Xl(t)}function Oo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Dl(t,a)}}function Ef(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Tf=!1;function Po(){if(Tf){var t=pr;if(t!==null)throw t}}function zo(t,n,a,s){Tf=!1;var l=t.updateQueue;Va=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,Z=I.next;I.next=null,g===null?u=Z:g.next=Z,g=I;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==g&&(b===null?st.firstBaseUpdate=Z:b.next=Z,st.lastBaseUpdate=I))}if(u!==null){var gt=l.baseState;g=0,st=Z=I=null,b=u;do{var q=b.lane&-536870913,nt=q!==b.lane;if(nt?(Ae&q)===q:(s&q)===q){q!==0&&q===Ds&&(Tf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ut=t,Yt=b;q=n;var me=a;switch(Yt.tag){case 1:if(Ut=Yt.payload,typeof Ut=="function"){gt=Ut.call(me,gt,q);break t}gt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=Yt.payload,q=typeof Ut=="function"?Ut.call(me,gt,q):Ut,q==null)break t;gt=z({},gt,q);break t;case 2:Va=!0}}q=b.callback,q!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=l.callbacks,nt===null?l.callbacks=[q]:nt.push(q))}else nt={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Z=st=nt,I=gt):st=st.next=nt,g|=q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,l.lastBaseUpdate=nt,l.shared.pending=null}}while(!0);st===null&&(I=gt),l.baseState=I,l.firstBaseUpdate=Z,l.lastBaseUpdate=st,u===null&&(l.shared.lanes=0),Qa|=g,t.lanes=g,t.memoizedState=gt}}function t0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function e0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)t0(a[t],n)}var Ya=ce(null),nc=ce(0);function n0(t,n){t=ma,ee(nc,t),ee(Ya,n),ma=t|n.baseLanes}function Af(){ee(nc,ma),ee(Ya,Ya.current)}function Rf(){ma=nc.current,$t(Ya),$t(nc)}var Dn=ce(null),zn=null;function qa(t){var n=t.alternate;ee(Un,Un.current&1),ee(Dn,t),zn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(zn=t)}function Cf(t){ee(Un,Un.current),ee(Dn,t),zn===null&&(zn=t)}function i0(t){t.tag===22?(ee(Un,Un.current),ee(Dn,t),zn===null&&(zn=t)):Wa()}function Wa(){ee(Un,Un.current),ee(Dn,Dn.current)}function ii(t){$t(Dn),zn===t&&(zn=null),$t(Un)}var Un=ce(0);function Io(t,n){ee(Dn,Dn.current),ee(Un,n)}function wf(t){$t(Un),$t(Dn),zn===t&&(zn=null)}function ic(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Qh(a)||Jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,pe=null,ke=null,dn=null,ac=!1,gr=!1,Ps=!1,sc=0,Bo=0,_r=null,$S=0;function an(){throw Error(r(321))}function Df(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Uf(t,n,a,s,l,u){return fa=u,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?H0:G0,Ps=!1,u=a(s,l),Ps=!1,gr&&(u=s0(n,a,s,l)),a0(t),u}function a0(t){bt.H=hc;var n=ke!==null&&ke.next!==null;if(fa=0,dn=ke=pe=null,ac=!1,Bo=0,_r=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Zl(t)&&(pn=!0))}function s0(t,n,a,s){pe=t;var l=0;do{if(gr&&(_r=null),Bo=0,gr=!1,25<=l)throw Error(r(301));if(l+=1,dn=ke=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}bt.H=oy,u=n(a,s)}while(gr);return u}function ty(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Fo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(pe.flags|=1024),n}function Nf(){var t=sc!==0;return sc=0,t}function Lf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Of(t){if(ac){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ac=!1}fa=0,dn=ke=pe=null,gr=!1,Bo=sc=0,_r=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?pe.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(ke===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=dn===null?pe.memoizedState:dn.next;if(n!==null)dn=n,ke=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},dn===null?pe.memoizedState=dn=t:dn=dn.next=t}return dn}function rc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(t){var n=Bo;return Bo+=1,_r===null&&(_r=[]),t=Zm(_r,t,n),n=pe,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?H0:G0),t}function oc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fo(t);if(t.$$typeof===pt)return;if(t.$$typeof===Y)return wn(t)}throw Error(r(438,String(t)))}function Pf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=pe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=rc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ve;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function lc(t){var n=cn();return zf(n,ke,t)}function zf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=g=null,I=null,Z=n,st=!1;do{var gt=Z.lane&-536870913;if(gt!==Z.lane?(Ae&gt)===gt:(fa&gt)===gt){var q=Z.revertLane;if(q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),gt===Ds&&(st=!0);else if((fa&q)===q){Z=Z.next,q===Ds&&(st=!0);continue}else gt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(b=I=gt,g=u):I=I.next=gt,pe.lanes|=q,Qa|=q;gt=Z.action,Ps&&a(u,gt),u=Z.hasEagerState?Z.eagerState:a(u,gt)}else q={lane:gt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(b=I=q,g=u):I=I.next=q,pe.lanes|=gt,Qa|=gt;Z=Z.next}while(Z!==null&&Z!==n);if(I===null?g=u:I.next=b,!ni(u,t.memoizedState)&&(pn=!0,st&&(a=pr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function If(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ni(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function r0(t,n,a){var s=pe,l=cn(),u=Me;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ni((ke||l).memoizedState,a);if(g&&(l.memoizedState=a,pn=!0),l=l.queue,Hf(c0.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||dn!==null&&(dn.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},l0.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));u||(fa&127)!==0||o0(s,n,a)}return a}function o0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=rc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function l0(t,n,a,s){n.value=a,n.getSnapshot=s,u0(n)&&f0(t)}function c0(t,n,a){return a(function(){u0(n)&&f0(t)})}function u0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function f0(t){var n=Es(t,2);n!==null&&Qn(n,t,2)}function Bf(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Ps){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function h0(t,n,a,s){return t.baseState=a,zf(t,ke,typeof s=="function"?s:ha)}function ey(t,n,a,s,l){if(fc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};bt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,d0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function d0(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=bt.T,g={};g.types=u!==null?u.types:null,bt.T=g;try{var b=a(l,s),I=bt.S;I!==null&&I(g,b),p0(t,n,b)}catch(Z){Ff(t,n,Z)}finally{u!==null&&g.types!==null&&(u.types=g.types),bt.T=u}}else try{u=a(l,s),p0(t,n,u)}catch(Z){Ff(t,n,Z)}}function p0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){m0(t,n,s)},function(s){return Ff(t,n,s)}):m0(t,n,a)}function m0(t,n,a){n.status="fulfilled",n.value=a,x0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,d0(t,a)))}function Ff(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,x0(n),n=n.next;while(n!==s)}t.action=null}function x0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function g0(t,n){return n}function _0(t,n){if(Me){var a=Ke.formState;if(a!==null){t:{var s=pe;if(Me){if(Qe){e:{for(var l=Qe,u=vi;l.nodeType!==8;){if(!u){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Qe=yi(l.nextSibling),s=l.data==="F!";break t}}Fa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:g0,lastRenderedState:n},a.queue=s,a=I0.bind(null,pe,s),s.dispatch=a,s=Bf(!1),u=Yf.bind(null,pe,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=ey.bind(null,pe,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function v0(t){var n=cn();return S0(n,ke,t)}function S0(t,n,a){if(n=zf(t,n,g0)[0],t=lc(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Fo(n)}catch(g){throw g===mr?Jl:g}else s=n;n=cn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,vr(9,{destroy:void 0},ny.bind(null,l,a),null)),[s,u,t]}function ny(t,n){t.action=n}function y0(t){var n=cn(),a=ke;if(a!==null)return S0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function vr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=pe.updateQueue,n===null&&(n=rc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function M0(){return cn().memoizedState}function cc(t,n,a,s){var l=Gn();pe.flags|=t,l.memoizedState=vr(1|n,{destroy:void 0},a,s===void 0?null:s)}function uc(t,n,a,s){var l=cn();s=s===void 0?null:s;var u=l.memoizedState.inst;ke!==null&&s!==null&&Df(s,ke.memoizedState.deps)?l.memoizedState=vr(n,u,a,s):(pe.flags|=t,l.memoizedState=vr(1|n,u,a,s))}function b0(t,n){cc(8390656,8,t,n)}function Hf(t,n){uc(2048,8,t,n)}function iy(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=rc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function E0(t){var n=cn().memoizedState;return iy({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function T0(t,n){return uc(4,2,t,n)}function A0(t,n){return uc(4,4,t,n)}function R0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function C0(t,n,a){a=a!=null?a.concat([t]):null,uc(4,4,R0.bind(null,n,t),a)}function Gf(){}function w0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Df(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function D0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Df(n,s[1]))return s[0];if(s=t(),Ps){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function Vf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Hx(),pe.lanes|=t,Qa|=t,a)}function U0(t,n,a,s){return ni(a,n)?a:Ya.current!==null?(t=Vf(t,a,s),ni(t,n)||(pn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ae&261930)===0?(pn=!0,t.memoizedState=a):(t=Hx(),pe.lanes|=t,Qa|=t,n)}function N0(t,n,a,s,l){var u=Vt.p;Vt.p=u!==0&&8>u?u:8;var g=bt.T,b={};b.types=g!==null?g.types:null,bt.T=b,Yf(t,!1,n,a);try{var I=l(),Z=bt.S;if(Z!==null&&Z(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var st=JS(I,s);Ho(t,n,st,oi(t))}else Ho(t,n,s,oi(t))}catch(gt){Ho(t,n,{then:function(){},status:"rejected",reason:gt},oi())}finally{Vt.p=u,g!==null&&b.types!==null&&(g.types=b.types),bt.T=g}}function ay(){}function Xf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=L0(t).queue;N0(t,l,n,le,a===null?ay:function(){return O0(t),a(s)})}function L0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function O0(t){var n=L0(t);n.next===null&&(n=t.alternate.memoizedState),Ho(t,n.next.queue,{},oi())}function kf(){return wn(Br)}function P0(){return cn().memoizedState}function z0(){return cn().memoizedState}function sy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Xa(a);var s=ka(n,t,a);s!==null&&(Qn(s,n,a),Oo(s,n,a)),n={cache:_f()},t.payload=n;return}n=n.return}}function ry(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fc(t)?B0(n,a):(a=cf(t,n,a,s),a!==null&&(Qn(a,t,s),F0(a,n,s)))}function I0(t,n,a){var s=oi();Ho(t,n,a,s)}function Ho(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(fc(t))B0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,b=u(g,a);if(l.hasEagerState=!0,l.eagerState=b,ni(b,g))return Vl(t,n,l,0),Ke===null&&Gl(),!1}catch{}if(a=cf(t,n,l,s),a!==null)return Qn(a,t,s),F0(a,n,s),!0}return!1}function Yf(t,n,a,s){if(s={lane:2,revertLane:Ph(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},fc(t)){if(n)throw Error(r(479))}else n=cf(t,a,s,2),n!==null&&Qn(n,t,2)}function fc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function B0(t,n){gr=ac=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function F0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Dl(t,a)}}var hc={readContext:wn,use:oc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},H0={readContext:wn,use:oc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:b0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,cc(4194308,4,R0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return cc(4194308,4,t,n)},useInsertionEffect:function(t,n){cc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Ps){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(Ps){fn(!0);try{a(n)}finally{fn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=ry.bind(null,pe,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Bf(t);var n=t.queue,a=I0.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Gf,useDeferredValue:function(t,n){var a=Gn();return Vf(a,t,n)},useTransition:function(){var t=Bf(!1);return t=N0.bind(null,pe,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=pe,l=Gn();if(Me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ae&127)!==0||o0(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,b0(c0.bind(null,s,u,t),[t]),s.flags|=2048,vr(9,{destroy:void 0},l0.bind(null,s,u,a,n),null),a},useId:function(){var t=Gn(),n=Ke.identifierPrefix;if(Me){var a=Gi,s=Hi;a=(s&~(1<<32-Fn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=$S++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:kf,useFormState:_0,useActionState:_0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Pf,useCacheRefresh:function(){return Gn().memoizedState=sy.bind(null,pe)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},G0={readContext:wn,use:oc,useCallback:w0,useContext:wn,useEffect:Hf,useImperativeHandle:C0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:D0,useReducer:lc,useRef:M0,useState:function(){return lc(ha)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=cn();return U0(a,ke.memoizedState,t,n)},useTransition:function(){var t=lc(ha)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:r0,useId:P0,useHostTransitionStatus:kf,useFormState:v0,useActionState:v0,useOptimistic:function(t,n){var a=cn();return h0(a,ke,t,n)},useMemoCache:Pf,useCacheRefresh:z0,useEffectEvent:E0},oy={readContext:wn,use:oc,useCallback:w0,useContext:wn,useEffect:Hf,useImperativeHandle:C0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:D0,useReducer:If,useRef:M0,useState:function(){return If(ha)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=cn();return ke===null?Vf(a,t,n):U0(a,ke.memoizedState,t,n)},useTransition:function(){var t=If(ha)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:r0,useId:P0,useHostTransitionStatus:kf,useFormState:y0,useActionState:y0,useOptimistic:function(t,n){var a=cn();return ke!==null?h0(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Pf,useCacheRefresh:z0,useEffectEvent:E0};function qf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Xa(s);l.payload=n,a!=null&&(l.callback=a),n=ka(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Xa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=ka(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Xa(a);s.tag=2,n!=null&&(s.callback=n),n=ka(t,s,a),n!==null&&(Qn(n,t,a),Oo(n,t,a))}};function V0(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Ao(a,s)||!Ao(l,u):!0}function X0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function k0(t){Hl(t)}function Y0(t){console.error(t)}function q0(t){Hl(t)}function dc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function W0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function jf(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){dc(t,n)},a}function j0(t){return t=Xa(t),t.tag=3,t}function Z0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){W0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){W0(n,a,s),typeof l!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function ly(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,l,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Oc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===$l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Nh(t,s,l)),!1;case 22:return a.flags|=65536,s===$l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Nh(t,s,l)),!1}throw Error(r(435,a.tag))}return Nh(t,s,l),Oc(),!1}if(Me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==pf&&(t=Error(r(422),{cause:s}),wo(xi(t,a)))):(s!==pf&&(n=Error(r(423),{cause:s}),wo(xi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=xi(s,a),l=jf(t.stateNode,s,l),Ef(t,l),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=xi(u,a),jo===null?jo=[u]:jo.push(u),sn!==4&&(sn=2),n===null)return!0;s=xi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=jf(a.stateNode,s,t),Ef(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ja===null||!Ja.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=j0(l),Z0(l,t,a,s),Ef(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Zf=Error(r(461)),pn=!1;function _n(t,n,a,s){n.child=t===null?$m(n,null,a,s):Os(n,t.child,a,s)}function K0(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var b in s)b!=="ref"&&(g[b]=s[b])}else g=s;return ws(n),s=Uf(t,n,a,g,u,l),b=Nf(),t!==null&&!pn?(Lf(t,n,l),da(t,n,l)):(Me&&b&&ql(n),n.flags|=1,_n(t,n,s,l),n.child)}function Q0(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!uf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,J0(t,n,u,s,l)):(t=kl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ih(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Ao,a(g,s)&&t.ref===n.ref)return da(t,n,l)}return n.flags|=1,t=oa(u,s),t.ref=n.ref,t.return=n,n.child=t}function J0(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Ao(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,ih(t,l))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,da(t,n,l)}return Kf(t,n,a,s,l)}function $0(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return tx(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(n,u!==null?u.cachePool:null),u!==null?n0(n,u):Af(),i0(n);else return s=n.lanes=536870912,tx(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Ql(n,u.cachePool),n0(n,u),Wa(),n.memoizedState=null):(t!==null&&Ql(n,null),Af(),Wa());return _n(t,n,l,a),n.child}function Go(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function tx(t,n,a,s,l){var u=Sf();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Ql(n,null),Af(),i0(n),t!==null&&Cs(t,n,s,!0),n.childLanes=l,null}function pc(t,n){return n=mc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ex(t,n,a){return Os(n,t.child,null,a),t=pc(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function cy(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Me){if(s.mode==="hidden")return t=pc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Go(null,t);if(Cf(n),(t=Qe)?(t=Rg(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Bm(t),a.return=n,n.child=a,bn=n,Qe=null)):t=null,t===null)throw Fa(n);return n.lanes=536870912,null}return pc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Cf(n),l)if(n.flags&256)n.flags&=-257,n=ex(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Cs(t,n,a,!1),l=(a&t.childLanes)!==0,pn||l){if(Ya.current===null){if(s=Ke,s!==null&&(g=C(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,Es(t,g),Qn(s,t,g),Zf;Oc()}n=ex(t,n,a)}else t=u.treeContext,Qe=yi(g.nextSibling),bn=n,Me=!0,Ba=null,vi=!1,t!==null&&Gm(n,t),n=pc(n,s),n.flags|=134221824;return n}return t=oa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Sr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Kf(t,n,a,s,l){return ws(n),a=Uf(t,n,a,s,void 0,l),s=Nf(),t!==null&&!pn?(Lf(t,n,l),da(t,n,l)):(Me&&s&&ql(n),n.flags|=1,_n(t,n,a,l),n.child)}function nx(t,n,a,s,l,u){return ws(n),n.updateQueue=null,a=s0(n,s,a,l),a0(t),s=Nf(),t!==null&&!pn?(Lf(t,n,u),da(t,n,u)):(Me&&s&&ql(n),n.flags|=1,_n(t,n,a,u),n.child)}function ix(t,n,a,s,l){if(ws(n),n.stateNode===null){var u=ur,g=a.contextType;typeof g=="object"&&g!==null&&(u=wn(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Wf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Mf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?wn(g):ur,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(qf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Wf.enqueueReplaceState(u,u.state,null),zo(n,s,u,l),Po(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,I=zs(a,b);u.props=I;var Z=u.context,st=a.contextType;g=ur,typeof st=="object"&&st!==null&&(g=wn(st));var gt=a.getDerivedStateFromProps;st=typeof gt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Z!==g)&&X0(n,u,s,g),Va=!1;var q=n.memoizedState;u.state=q,zo(n,s,u,l),Po(),Z=n.memoizedState,b||q!==Z||Va?(typeof gt=="function"&&(qf(n,a,gt,s),Z=n.memoizedState),(I=Va||V0(n,a,I,s,q,Z,g))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),u.props=s,u.state=Z,u.context=g,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,bf(t,n),g=n.memoizedProps,st=zs(a,g),u.props=st,gt=n.pendingProps,q=u.context,Z=a.contextType,I=ur,typeof Z=="object"&&Z!==null&&(I=wn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==gt||q!==I)&&X0(n,u,s,I),Va=!1,q=n.memoizedState,u.state=q,zo(n,s,u,l),Po();var nt=n.memoizedState;g!==gt||q!==nt||Va||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof b=="function"&&(qf(n,a,b,s),nt=n.memoizedState),(st=Va||V0(n,a,st,s,q,nt,I)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(Z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,nt,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,nt,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=nt),u.props=s,u.state=nt,u.context=I,s=st):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Sr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Os(n,t.child,null,l),n.child=Os(n,null,a,l)):_n(t,n,a,l),n.memoizedState=u.state,t=n.child):t=da(t,n,l),t}function ax(t,n,a,s){return As(),n.flags|=256,_n(t,n,a,s),n.child}var Qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jf(t){return{baseLanes:t,cachePool:Wm()}}function $f(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function sx(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Me){if(l?qa(n):Wa(),(t=Qe)?(t=Rg(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Bm(t),a.return=n,n.child=a,bn=n,Qe=null)):t=null,t===null)throw Fa(n);return Jh(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Wa(),l=n.mode,u=mc({mode:"hidden",children:u},l),s=Ts(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=Jf(a),s.childLanes=$f(t,g,a),n.memoizedState=Qf,Go(null,s)):(qa(n),th(n,u))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return uy(t,n,u,g,s,I,b,a)}return l?(Wa(),l=s.fallback,u=n.mode,b=t.child,I=b.sibling,s=oa(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=oa(I,l):(l=Ts(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Go(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Jf(a):(u=l.cachePool,u!==null?(b=hn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=Wm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=$f(t,g,a),n.memoizedState=Qf,Go(t.child,s)):(qa(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function th(t,n){return n=mc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function mc(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return Os(n,t.child,null,a),t=th(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function uy(t,n,a,s,l,u,g,b){if(a)return n.flags&256?(qa(n),n.flags&=-257,xc(t,n,b)):n.memoizedState!==null?(Wa(),n.child=t.child,n.flags|=128,null):(Wa(),u=l.fallback,g=n.mode,l=mc({mode:"visible",children:l.children},g),u=Ts(u,g,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Os(n,t.child,null,b),l=n.child,l.memoizedState=Jf(b),l.childLanes=$f(t,s,b),n.memoizedState=Qf,Go(null,l));if(qa(n),Jh(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,wo({value:l,source:null,stack:null})),xc(t,n,b)}if(pn||Cs(t,n,b,!1),s=(b&t.childLanes)!==0,pn||s){if(Ya.current!==null)return xc(t,n,b);if(s=Ke,s!==null&&(l=C(s,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,Es(t,l),Qn(s,t,l),Zf;return Qh(u)||Oc(),xc(t,n,b)}return Qh(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Qe=yi(u.nextSibling),bn=n,Me=!0,Ba=null,vi=!1,t!==null&&Gm(n,t),n=th(n,l.children),n.flags|=134221824,n)}function rx(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),jl(t.return,n,a)}function ox(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ic(a)===null&&(n=t),t=t.sibling}return n}function gc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function nh(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Un.current;if(n.flags&128)return Io(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,Io(n,g),l==="backwards"&&t!==null?(eh(t),_n(t,n,s,a),eh(t)):_n(t,n,s,a),s=Me?Co:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rx(t,a,n);else if(t.tag===19)rx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=ox(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,eh(n)),gc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ic(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gc(n,!0,a,null,u,s);break;case"together":gc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=ox(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gc(n,!1,l,a,u,s)}return n.child}function lx(t,n,a){var s=n.pendingProps;return Ha(n,n.type,s.value),_n(t,n,s.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ih(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function fy(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ha(n,hn,t.memoizedState.cache),As();break;case 27:case 5:it(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Cf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return qa(n),n.flags|=128,null;s=Cs(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?sx(t,n,a):(qa(n),t=da(t,n,a),t!==null?t.sibling:null)}qa(n);break;case 19:if(n.flags&128)return nh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Cs(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return nh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Io(n,Un.current),s)break;return null;case 22:return n.lanes=0,$0(t,n,a,n.pendingProps);case 24:Ha(n,hn,t.memoizedState.cache)}return da(t,n,a)}function cx(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!ih(t,a)&&(n.flags&128)===0)return pn=!1,fy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Me&&(n.flags&1048576)!==0&&Hm(n,Co,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")uf(t)?(s=zs(t,s),n.tag=1,n=ix(null,n,t,s,a)):(n.tag=0,n=Kf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===G){n.tag=11,n=K0(null,n,t,s,a);break t}else if(l===dt){n.tag=14,n=Q0(null,n,t,s,a);break t}else if(l===Y){n.tag=10,n.type=t,n=lx(null,n,a);break t}}throw n=Pt(t)||t,Error(r(306,n,""))}}return n;case 0:return Kf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=zs(s,n.pendingProps),ix(t,n,s,l,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,bf(t,n),zo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Ha(n,hn,s),s!==u.cache&&gf(n,[hn],a,!0),Po(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=ax(t,n,s,a);break t}else if(s!==l){l=xi(Error(r(424)),n),wo(l),n=ax(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=yi(t.firstChild),bn=n,Me=!0,Ba=null,vi=!0,a=$m(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(As(),s===l){n=da(t,n,a);break t}_n(t,n,s,a)}n=n.child}return n;case 26:return Sr(t,n),t===null?(a=Og(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=dg(n.type,n.pendingProps,qt.current,n)):n.memoizedState=Og(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&Me&&(s=n.stateNode=Dg(n.type,n.pendingProps,qt.current),bn=n,vi=!0,l=Qe,es(n.type)?($h=l,Qe=yi(s.firstChild)):Qe=l),_n(t,n,n.pendingProps.children,a),Sr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Me&&((l=s=Qe)&&(s=sM(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,bn=n,Qe=yi(s.firstChild),vi=!1,l=!0):l=!1),l||Fa(n)),it(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,kh(l,u)?s=null:g!==null&&kh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Uf(t,n,ty,null,null,a),Br._currentValue=l),Sr(t,n),_n(t,n,s,a),n.child;case 6:return t===null&&Me&&((t=a=Qe)&&(a=rM(a,n.pendingProps,vi),a!==null?(n.stateNode=a,bn=n,Qe=null,t=!0):t=!1),t||Fa(n)),null;case 13:return sx(t,n,a);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Os(n,null,s,a):_n(t,n,s,a),n.child;case 11:return K0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Sr(t,n),_n(t,n,s,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return lx(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,ws(n),l=wn(l),s=s(l),n.flags|=1,_n(t,n,s,a),n.child;case 14:return Q0(t,n,n.type,n.pendingProps,a);case 15:return J0(t,n,n.type,n.pendingProps,a);case 19:return nh(t,n,a);case 31:return cy(t,n,a);case 22:return $0(t,n,a,n.pendingProps);case 24:return ws(n),s=wn(hn),t===null?(l=Sf(),l===null&&(l=Ke,u=_f(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},Mf(n),Ha(n,hn,l)):((t.lanes&a)!==0&&(bf(t,n),zo(n,null,null,a),Po()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ha(n,hn,s)):(s=u.cache,Ha(n,hn,s),s!==l.cache&&gf(n,[hn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Me&&ql(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Sr(t,n),_n(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function pa(t){t.flags|=4}function ah(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Bg(n,s):Bg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(kx())t.flags|=8192;else throw Ls=$l,yf}else t.flags&=-16777217}function ux(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Fg(n))if(kx())t.flags|=8192;else throw Ls=$l,yf}function _c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Tr|=n)}function Vo(t,n){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function hy(t,n,a){var s=n.pendingProps;switch(df(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ua(hn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mf())),Je(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(pa(n),u!==null?(Je(n),ux(n,u)):(Je(n),ah(n,l,null,s,a))):u?u!==t.memoizedState?(pa(n),Je(n),ux(n,u)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&pa(n),Je(n),ah(n,l,t,s,a)),null;case 27:if(_t(n),a=qt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ft.current,dr(n)?Vm(n):(t=Dg(l,s,a),n.stateNode=t,pa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(u=Ft.current,dr(n))Vm(n);else{var g=$o(qt.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[At]=n,u[Ot]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Ln(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&pa(n)}}return Je(n),n.subtreeFlags&=-33554433,ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=qt.current,dr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=bn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||cg(t.nodeValue,a)),t||Fa(n,!0)}else t=$o(t).createTextNode(s),t[At]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=dr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[At]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=dr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[At]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_c(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&Fh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ua(n.type),Je(n),null;case 19:if(wf(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Vo(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ic(t),u!==null){for(n.flags|=128,Vo(s,!1),t=u.updateQueue,n.updateQueue=t,_c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Im(a,t),a=a.sibling;return Io(n,Un.current&1|2),Me&&la(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Dc&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304)}else{if(!l)if(t=ic(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_c(n,t),Vo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Me)return Je(n),null}else 2*F()-s.renderingStartTime>Dc&&a!==536870912&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,u=Un.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Me?Io(n,u):(a=u,ee(Dn,n),ee(Un,a),zn===null&&(zn=n)),Me&&la(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ii(n),Rf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&_c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&$t(Us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(hn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function dy(t,n){switch(df(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(hn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ua(n.type),null;case 22:case 23:return ii(n),Rf(),t!==null&&$t(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(hn),null;case 25:return null;default:return null}}function fx(t,n){switch(df(n),n.tag){case 3:ua(hn),E();break;case 26:case 27:case 5:_t(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:wf(n);break;case 10:ua(n.type);break;case 22:case 23:ii(n),Rf(),t!==null&&$t(Us);break;case 24:ua(hn)}}function Xo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(b){Ge(n,n.return,b)}}function ja(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var I=a,Z=b;try{Z()}catch(st){Ge(l,I,st)}}}s=s.next}while(s!==u)}}catch(st){Ge(n,n.return,st)}}function hx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{e0(n,a)}catch(s){Ge(t,t.return,s)}}}function dx(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=Sg(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);m(t.child,!1,iM,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ge(t,n,b)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ge(t,n,l)}else a.current=null}function vc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ag(t.stateNode,n[a])}function px(t){for(var n=t.return;n!==null&&(rh(n)&&Ag(t.stateNode,n.stateNode),!sh(n));)n=n.return}function ko(t){for(var n=t.return;n!==null&&(rh(n)&&aM(t.stateNode,n.stateNode),!sh(n));)n=n.return}function sh(t){return t.tag===5||t.tag===3||t.tag===27}function rh(t){return t&&t.tag===7&&t.stateNode!==null}function oh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ge(t,t.return,l)}}function lh(t,n,a){try{var s=t.stateNode;Fy(s,t.type,a,n),s[Ot]=n}catch(l){Ge(t,t.return,l)}}function mx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&es(t.type)||t.tag===4}function ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||mx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&es(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),vc(t,s),ge=!0;else if(l!==4&&(l===27&&(vc(t,s),s=null,es(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(uh(t,n,a,s),t=t.sibling;t!==null;)uh(t,n,a,s),t=t.sibling}function Sc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),vc(t,s),ge=!0;else if(l!==4&&(l===27&&(vc(t,s),s=null,es(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Sc(t,n,a,s),t=t.sibling;t!==null;)Sc(t,n,a,s),t=t.sibling}function xx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Ln(n,s,a),n[At]=t,n[Ot]=a}catch(u){Ge(t,t.return,u)}}var yc=!1,ai=null;function gx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yc=!0)}var Xi=null;function _x(){var t=Xi;return Xi=null,t}var jn=0;function yr(t,n,a,s,l){return jn=0,vx(t.child,n,a,s,l)}function vx(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var b=Wh(g);s.push(b),b.view&&(u=!0)}else u||Wh(g).view&&(u=!0);yc=!0,_g(g,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||vx(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function ki(t,n){for(;t!==null;)t.tag===5?vg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Mc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(yr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function fh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=sa(s,a),u=ra(s.default,a.paired?s.share:s.enter);u!=="none"?yr(t,l,u,null,!1)?(Mc(t),a.paired||n||wr(t,s.onEnter)):ki(t.child,!1):Mc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fh(t,n),t=t.sibling;else Mc(t)}function hh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=ra(a.default,a.share);if(u!=="none"&&(yr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,wr(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}hh(t)}t=t.sibling}}}function dh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=ra(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(yr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),wr(t,n.onShare)):wr(t,n.onExit):ki(t.child,!1)),ai!==null&&hh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dh(t),t=t.sibling;else ai!==null&&hh(t)}function Sx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&yr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Sx(t);t=t.sibling}}function ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}ph(t)}t=t.sibling}}function bc(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)bc(t),t=t.sibling;else ph(t)}function yx(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&yx(t),t=t.sibling}function mh(t,n,a,s,l,u,g){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&jn<u.length){var Z=u[jn],st=Wh(I);(Z.view||st.view)&&(b=!0);var gt;if(gt=(t.flags&4)===0)if(st.clip)gt=!0;else{gt=Z.rect;var q=st.rect;gt=gt.y!==q.y||gt.x!==q.x||gt.height!==q.height||gt.width!==q.width}gt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&_g(I,jn===0?a:a+"_"+jn,l),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(I,jn===0?s:s+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:mh(t,n.child,a,s,l,u,g)&&(b=!0));n=n.sibling}return b}function Mx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=sa(a,s),u=ra(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;jn=0,l=mh(s,b,l,l,u,g,!1),(t.flags&4)!==0&&l&&wr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Mx(t);t=t.sibling}}var En=!1,Ie=!1,Yi=!1,xh=!1,bx=typeof WeakSet=="function"?WeakSet:Set,Tn=null,qi=!1,Yo=!1,Ec=!1,gh=!1;function py(t,n,a){if(t=t.containerInfo,Vh=Fr,t=Rm(t),nf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var b=0,I=-1,Z=-1,st=0,gt=0,q=t,nt=null;e:for(;;){for(var Ut;q!==s||u!==0&&q.nodeType!==3||(I=b+u),q!==g||l!==0&&q.nodeType!==3||(Z=b+l),q.nodeType===3&&(b+=q.nodeValue.length),(Ut=q.firstChild)!==null;)nt=q,q=Ut;for(;;){if(q===t)break e;if(nt===s&&++st===u&&(I=b),nt===g&&++gt===l&&(Z=b),(Ut=q.nextSibling)!==null)break;q=nt,nt=q.parentNode}q=Ut}s=I===-1||Z===-1?null:{start:I,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Xh={focusedElem:t,selectionRange:s},Fr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&dh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&gx(t),Tc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&dh(s),Tc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&gx(t),Tc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&Sx(t),Tc(a))}}ai=null}function Tc(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=zs(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Kh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Kh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ra(l.default,l.update),l!=="none"&&yr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Ex(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),s&4&&Xo(5,a);break;case 1:if(Wi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ge(a,a.return,g)}else{var l=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ge(a,a.return,g)}}s&64&&hx(a),s&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{e0(t,n)}catch(g){Ge(a,a.return,g)}}break;case 27:n===null&&s&4&&xx(a);case 26:case 5:Wi(t,a),n===null&&s&4&&oh(a),s&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),s&4&&Cx(t,a);break;case 13:Wi(t,a),s&4&&wx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ay.bind(null,a),oM(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var u=n!==null&&n.memoizedState!==null||Ie;n=En,l=Ie,En=s,(Ie=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Wi(t,a),En=n,Ie=l}break;case 30:Wi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Wi(t,a)}}function _h(t,n){for(t=t.child;t!==null;)Tx(t,n),t=t.sibling}function Tx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Ge(t,t.return,I)}vh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ge=!0}catch(I){Ge(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?gg(b,!0):gg(t.stateNode,!1)}catch(I){Ge(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&_h(t,n);break;default:_h(t,n)}}function vh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Tx(a,s);break t;case 22:a.memoizedState===null&&vh(a,s);break t;default:vh(a,s)}}t=t.sibling}}function Ax(t){var n=t.alternate;n!==null&&(t.alternate=null,Ax(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Zn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)Rx(t,n,a),a=a.sibling}function Rx(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Ie||Nn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Nn(a,n),ko(a);var s=tn,l=Zn;es(a.type)&&(tn=a.stateNode,Zn=!1),Ci(t,n,a),Ug(a.stateNode,a.type,a.memoizedProps),tn=s,Zn=l;break;case 5:Ie||Nn(a,n),ko(a);case 6:if(a.tag===6&&ko(a),s=tn,l=Zn,tn=null,Ci(t,n,a),tn=s,Zn=l,tn!==null)if(Zn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ge=!0}catch(u){Ge(a,n,u)}else try{tn.removeChild(a.stateNode),ge=!0}catch(u){Ge(a,n,u)}break;case 18:tn!==null&&(Zn?(t=tn,xg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hr(t)):xg(tn,a.stateNode));break;case 4:s=tn,l=Zn,tn=a.stateNode.containerInfo,Zn=!0,Ci(t,n,a),tn=s,Zn=l;break;case 0:case 11:case 14:case 15:ja(2,a,n),Ie||ja(4,a,n),Ci(t,n,a);break;case 1:Ie||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&dx(a,n,s)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ci(t,n,a),Ie=s;break;case 30:Nn(a,n),Ci(t,n,a);break;case 7:Ie||Nn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function Cx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(a){Ge(n,n.return,a)}}}function wx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(a){Ge(n,n.return,a)}}function my(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new bx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new bx),n;default:throw Error(r(435,t.tag))}}function Ac(t,n){var a=my(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Ry.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(es(I.type)){tn=I.stateNode,Zn=!1;break t}break;case 5:tn=I.stateNode,Zn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if(tn===null)throw Error(r(160));Rx(g,b,u),tn=null,Zn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Dx(n,t,a),n=n.sibling}var wi=null;function Dx(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}Vn(n,t,a),Xn(t),l&4&&(ja(3,t,t.return),Xo(3,t),ja(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=wi,Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=dg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ue]||s[At]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Ln(s,n,a),s[At]=t,Le(s),n=s;break t;case"link":if(u=Ig("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Ig("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[At]=t,Le(s),n=s}t.stateNode=n}else En||id(u,t.type,t.stateNode);else t.stateNode=zg(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?En||id(u,t.type,t.stateNode):zg(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&lh(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),s!==null&&l&4&&lh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Yi,Yi=!1,Vn(n,t,a),Yi=u,Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{ir(n,""),ge=!0}catch(st){Ge(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,lh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(xh=!0);break;case 6:if(Vn(n,t,a),Xn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ge=!0}catch(st){Ge(t,t.return,st)}}break;case 3:if(ge=!1,Gc=null,u=wi,wi=tl(n.containerInfo),Vn(n,t,a),wi=u,Xn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(st){Ge(t,t.return,st)}xh&&(xh=!1,Ux(t)),ge=!1;break;case 4:l=Yi,Yi=En,s=Qp(),u=wi,wi=tl(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),wi=u,ge&&Yo&&(Ec=!0),ge=s,Yi=l;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(wc=F()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var b=En,I=Ie,Z=Yi;En=b||u,Yi=Z||u,Ie=I||g,Vn(n,t,a),Ie=I,Yi=Z,En=b,Xn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||En||Ie||(n=g||Ie,a=En,s=Ie,En=u||En,Ie=n,Za(t,2),En=a,Ie=s),!u&&Yi||_h(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ac(t,a))));break;case 19:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 30:l&512&&(Ie||s===null||Nn(s,s.return)),l=Qp(),u=Yo,g=(a&335544064)===a,b=t.memoizedProps,Yo=g&&ra(b.default,b.update)!=="none",Vn(n,t,a),Xn(t),g&&s!==null&&ge&&(t.flags|=4),Yo=u,ge=l;break;case 21:break;case 7:l&512&&(Ie||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(mx(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(rh(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(sh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=ch(t);Sc(t,I,b,g);break;case 5:var Z=a.stateNode;a.flags&32&&(ir(Z,""),a.flags&=-33);var st=ch(t);Sc(t,st,Z,g);break;case 3:case 4:var gt=a.stateNode.containerInfo,q=ch(t);uh(t,q,gt,g);break;default:throw Error(r(161))}}catch(nt){Ge(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ux(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ux(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Nx(n,t),n=n.sibling;else Mx(n)}function Nx(t,n){var a=t.alternate;if(a===null)fh(t,!1);else switch(t.tag){case 3:if(gh=qi=!1,_x(),Mr(n,t),!qi&&!Ec){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];vg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),gh=!0}Xi=null;break;case 5:Mr(n,t);break;case 4:s=qi,qi=!1,Mr(n,t),qi&&(Ec=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?fh(t,!1):Mr(n,t));break;case 30:s=qi,l=_x(),qi=!1,Mr(n,t),qi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=sa(u,g),g=sa(a.memoizedProps,g);var b=ra(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=mh(t,a,n,g,b,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wr(t,t.memoizedProps.onUpdate),Xi=l):l!==null&&(l.push.apply(l,Xi),Xi=l),qi=(t.flags&32)!==0?!0:s;break;default:Mr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ex(t,n.alternate,n),n=n.sibling}function Za(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),Za(a,s);break;case 1:Nn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&dx(a,a.return,l),Za(a,s);break;case 27:(s&2)!==0&&Ug(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||ko(a),Za(a,s);break;case 6:ko(a);break;case 26:Nn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),Za(a,s);break;case 22:a.memoizedState===null&&Za(a,s);break;case 30:Nn(a,a.return),Za(a,s);break;case 7:Nn(a,a.return);default:Za(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Di(l,u,a),Xo(4,u);break;case 1:if(Di(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ge(s,s.return,st)}if(s=u,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)t0(Z[l],I)}catch(st){Ge(s,s.return,st)}}b&&g&64&&hx(u),Vi(u,u.return);break;case 27:(a&2)!==0&&xx(u);case 5:u.tag!==5&&u.tag!==27||px(u),Di(l,u,a),b&&s===null&&g&4&&oh(u),Vi(u,u.return);break;case 6:px(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||En||id(tl(I.ownerDocument),u.type,I),Di(l,u,a),b&&s===null&&g&4&&oh(u),Vi(u,u.return);break;case 12:Di(l,u,a);break;case 31:Di(l,u,a),b&&g&4&&Cx(l,u);break;case 13:Di(l,u,a),b&&g&4&&wx(l,u);break;case 22:u.memoizedState===null&&Di(l,u,a),Vi(u,u.return);break;case 30:Di(l,u,a),Vi(u,u.return);break;case 7:Vi(u,u.return);default:Di(l,u,a)}n=n.sibling}}function Sh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Do(a))}function yh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Do(t))}function Si(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Lx(t,n,a,s),n=n.sibling;else l&&yx(n)}function Lx(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&bc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,s),u&2048&&Xo(9,n);break;case 1:Si(t,n,a,s);break;case 3:Si(t,n,a,s),l&&gh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Do(u)));break;case 12:if(u&2048){Si(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,b=g.id,I=g.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Z){Ge(n,n.return,Z)}}else Si(t,n,a,s);break;case 31:Si(t,n,a,s);break;case 13:Si(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&bc(b),g._visibility&2?Si(t,n,a,s):qo(t,n)):(l&&b!==null&&b.memoizedState!==null&&bc(n),g._visibility&2?Si(t,n,a,s):(g._visibility|=2,br(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Sh(b,n);break;case 24:Si(t,n,a,s),u&2048&&yh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(ki(u.child,!0),ki(n.child,!0))),Si(t,n,a,s);break;default:Si(t,n,a,s)}}function br(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,b=a,I=s,Z=g.flags;switch(g.tag){case 0:case 11:case 15:br(u,g,b,I,l),Xo(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?br(u,g,b,I,l):qo(u,g):(st._visibility|=2,br(u,g,b,I,l)),l&&Z&2048&&Sh(g.alternate,g);break;case 24:br(u,g,b,I,l),l&&Z&2048&&yh(g.alternate,g);break;default:br(u,g,b,I,l)}n=n.sibling}}function qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:qo(a,s),l&2048&&Sh(s.alternate,s);break;case 24:qo(a,s),l&2048&&yh(s.alternate,s);break;default:qo(a,s)}n=n.sibling}}var Is=8192;function Bs(t,n,a){if(t.subtreeFlags&Is)for(t=t.child;t!==null;)Ox(t,n,a),t=t.sibling}function Ox(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&Is&&(t.memoizedState!==null?yM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Gg(a,t)));break;case 5:Bs(t,n,a),t.flags&Is&&(t=t.stateNode,(n&335544128)===n&&Gg(a,t));break;case 3:case 4:var s=wi;wi=tl(t.stateNode.containerInfo),Bs(t,n,a),wi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Is,Is=16777216,Bs(t,n,a),Is=s):Bs(t,n,a));break;case 30:if((t.flags&Is)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}Bs(t,n,a);break;default:Bs(t,n,a)}}function Px(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Ix(s,t)}Px(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zx(t),t=t.sibling}function zx(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&ja(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Rc(t)):Wo(t);break;default:Wo(t)}}function Rc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Ix(s,t)}Px(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Rc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Rc(n));break;default:Rc(n)}t=t.sibling}}function Ix(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Do(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,u=s.return;if(Ax(s),s===a){Tn=null;break t}if(l!==null){l.return=u,Tn=l;break t}Tn=u}}}var xy={getCacheForType:function(t){var n=wn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(hn).controller.signal}},gy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,be=null,Ae=0,He=0,si=null,Ka=!1,Er=!1,Mh=!1,ma=0,sn=0,Qa=0,Fs=0,Cc=0,ri=0,Tr=0,jo=null,Kn=null,bh=!1,wc=0,Bx=0,Dc=1/0,Uc=null,Ja=null,nn=0,Ui=null,Hs=null,ji=0,Eh=0,Th=null,Fx=null,Ar=null,Rr=null,Cr=null,Zo=0,Nc=null;function oi(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?Ph():ct()}function Hx(){if(ri===0)if((Ae&536870912)===0||Me){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),ri=t}else ri=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ri}function wr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Sg(sa(t.memoizedProps,a))),Rr===null&&(Rr=[]),Rr.push(n.bind(null,s))}}function Qn(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Dr(t,0),$a(t,Ae,ri,!1)),ys(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(Fs|=a),sn===4&&$a(t,Ae,ri,!1)),Zi(t))}function Gx(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Bi(t,n),l=s?Sy(t,n):Rh(t,n,!0),u=s;do{if(l===0){Er&&!s&&$a(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!_y(a)){l=Rh(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=jo;var I=b.current.memoizedState.isDehydrated;if(I&&(Dr(b,g).flags|=256),g=Rh(b,g,!1),g!==2&&g!==6){if(Mh&&!I){b.errorRecoveryDisabledLanes|=u,Fs|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Dr(t,0),$a(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:$a(s,n,ri,!Ka);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=wc+300-F(),10<l)){if($a(s,n,ri,!Ka),Ss(s,0,!0)!==0)break t;ji=n,s.timeoutHandle=qh(Vx.bind(null,s,a,Kn,Uc,bh,n,ri,Fs,Tr,Ka,u,"Throttled",-0,0),l);break t}Vx(s,a,Kn,Uc,bh,n,ri,Fs,Tr,Ka,u,null,-0,0)}}break}while(!0);Zi(t)}function Vx(t,n,a,s,l,u,g,b,I,Z,st,gt,q,nt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,Yt=(u&335544064)===u;if(gt=null,(Yt||Ut&8192||(Ut&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ai=null,Ox(n,u,gt),Yt&&(Ut=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=il.bind(Ut),Yt.finished.then(Ut,Ut))),Ut=(u&62914560)===u?wc-F():(u&4194048)===u?Bx-F():0,Ut=MM(gt,Ut),Ut!==null)){ji=u,t.cancelPendingCommit=Ut(Kx.bind(null,t,n,u,a,s,l,g,b,I,Z,st,gt,null,q,nt)),$a(t,u,g,!Z);return}Kx(t,n,u,a,s,l,g,b,I,Z,st,gt)}function _y(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ni(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $a(t,n,a,s){n=xo(t,n),n&=~Cc,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Fn(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&wl(t,a,n)}function Lc(){return(ze&6)===0?(Ko(0),!1):!0}function Ah(){if(be!==null){if(He===0)var t=be.return;else t=be,ca=Rs=null,Of(t),xr=null,Lo=0,t=be;for(;t!==null;)fx(t.alternate,t),t=t.return;be=null}}function Dr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Vy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ah(),Ke=t,be=a=oa(t.current,null),Ae=n,He=0,si=null,Ka=!1,Er=Bi(t,n),Mh=!1,Tr=ri=Cc=Fs=Qa=sn=0,Kn=jo=null,bh=!1,ma=xo(t,n),Gl(),a}function Xx(t,n){pe=null,bt.H=hc,n===mr||n===Jl?(n=Km(),He=3):n===yf?(n=Km(),He=4):He=n===Zf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,be===null&&(sn=1,dc(t,xi(n,t.current)))}function kx(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?zn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===zn:!1}function Yx(){var t=bt.H;return bt.H=hc,t===null?hc:t}function qx(){var t=bt.A;return bt.A=xy,t}function Oc(){sn=4,Ka||(Ae&4194048)!==Ae&&Dn.current!==null||(Er=!0),(Qa&134217727)===0&&(Fs&134217727)===0||Ke===null||$a(Ke,Ae,ri,!1)}function Rh(t,n,a){var s=ze;ze|=2;var l=Yx(),u=qx();(Ke!==t||Ae!==n)&&(Uc=null,Dr(t,n)),n=!1;var g=sn;t:do try{if(He!==0&&be!==null){var b=be,I=si;switch(He){case 8:Ah(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var Z=He;if(He=0,si=null,Ur(t,b,I,Z),a&&Er){g=0;break t}break;default:Z=He,He=0,si=null,Ur(t,b,I,Z)}}vy(),g=sn;break}catch(st){Xx(t,st)}while(!0);return n&&t.shellSuspendCounter++,ca=Rs=null,ze=s,bt.H=l,bt.A=u,be===null&&(Ke=null,Ae=0,Gl()),g}function vy(){for(;be!==null;)Wx(be)}function Sy(t,n){var a=ze;ze|=2;var s=Yx(),l=qx();Ke!==t||Ae!==n?(Uc=null,Dc=F()+500,Dr(t,n)):Er=Bi(t,n);t:do try{if(He!==0&&be!==null){n=be;var u=si;e:switch(He){case 1:He=0,si=null,Ur(t,n,u,1);break;case 2:case 9:if(jm(u)){He=0,si=null,jx(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),Zi(t)},u.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:jm(u)?(He=0,si=null,jx(n)):(He=0,si=null,Ur(t,n,u,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var b=be;if(g?Fg(g):b.stateNode.complete){He=0,si=null;var I=b.sibling;if(I!==null)be=I;else{var Z=b.return;Z!==null?(be=Z,Pc(Z)):be=null}break e}}He=0,si=null,Ur(t,n,u,5);break;case 6:He=0,si=null,Ur(t,n,u,6);break;case 8:Ah(),sn=6;break t;default:throw Error(r(462))}}yy();break}catch(st){Xx(t,st)}while(!0);return ca=Rs=null,bt.H=s,bt.A=l,ze=a,be!==null?0:(Ke=null,Ae=0,Gl(),sn)}function yy(){for(;be!==null&&!Ht();)Wx(be)}function Wx(t){var n=cx(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Pc(t):be=n}function jx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=nx(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=nx(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Of(n);var s=n;s===bn&&(Me?(Wl(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(Wl(s),Me=!0));default:fx(a,n),n=be=Im(n,ma),n=cx(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Pc(t):be=n}function Ur(t,n,a,s){ca=Rs=null,Of(n),xr=null,Lo=0;var l=n.return;try{if(ly(t,l,n,a,Ae)){sn=1,dc(t,xi(a,t.current)),be=null;return}}catch(u){if(l!==null)throw be=l,u;sn=1,dc(t,xi(a,t.current)),be=null;return}n.flags&32768?(Me||s===1?t=!0:Er||(Ae&536870912)!==0?t=!1:(Ka=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Zx(n,t)):Pc(n)}function Pc(t){var n=t;do{if((n.flags&32768)!==0){Zx(n,Ka);return}t=n.return;var a=hy(n.alternate,n,ma);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);sn===0&&(sn=5)}function Zx(t,n){do{var a=dy(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);sn=6,be=null}function Kx(t,n,a,s,l,u,g,b,I,Z,st,gt){t.cancelPendingCommit=null;do zc();while(nn!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(be=Ke=null,Ae=0),Hs=n,Ui=t,ji=a,Th=l,Fx=s,My(t,n,a,g,b,I,gt)}}function My(t,n,a,s,l,u,g){var b=n.lanes|n.childLanes;if(Eh=b,b|=lf,Bu(t,a,b,s,l,u),Rr=null,(a&335544064)===a?(Cr=KS(t),s=10262):(Cr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Cy(Et,function(){return Uh(),null})):(t.callbackNode=null,t.callbackPriority=0),yc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null,l=Vt.p,Vt.p=2,u=ze,ze|=4;try{py(t,n,a)}finally{ze=u,Vt.p=l,bt.T=s}}nn=1,yc?Ar=jy(g,t.containerInfo,Cr,Ch,wh,Ey,Dh,Uh,by):(Ch(),wh(),Dh())}function by(t){if(nn!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function Ey(){nn===3&&(nn=0,Nx(Hs,Ui),nn=4)}function Ch(){if(nn===1){nn=0;var t=Ui,n=Hs,a=ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null;var l=Vt.p;Vt.p=2;var u=ze;ze|=4;try{Yo=Ec=!1,Dx(n,t,a),a=Xh;var g=Rm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&Am(b.ownerDocument.documentElement,b)){if(I!==null&&nf(b)){var Z=I.start,st=I.end;if(st===void 0&&(st=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(st,b.value.length);else{var gt=b.ownerDocument||document,q=gt&&gt.defaultView||window;if(q.getSelection){var nt=q.getSelection(),Ut=b.textContent.length,Yt=Math.min(I.start,Ut),me=I.end===void 0?Yt:Math.min(I.end,Ut);!nt.extend&&Yt>me&&(g=me,me=Yt,Yt=g);var j=Tm(b,Yt),X=Tm(b,me);if(j&&X&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==X.node||nt.focusOffset!==X.offset)){var tt=gt.createRange();tt.setStart(j.node,j.offset),nt.removeAllRanges(),Yt>me?(nt.addRange(tt),nt.extend(X.node,X.offset)):(tt.setEnd(X.node,X.offset),nt.addRange(tt))}}}}for(gt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<gt.length;b++){var mt=gt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Fr=!!Vh,Xh=Vh=null}finally{ze=u,Vt.p=l,bt.T=s}}t.current=n,nn=2}}function wh(){if(nn===2){nn=0;var t=Ui,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var s=Vt.p;Vt.p=2;var l=ze;ze|=4;try{Ex(t,n.alternate,n)}finally{ze=l,Vt.p=s,bt.T=a}}nn=3}}function Dh(){if(nn===4||nn===3){nn=0;var t=Ar;Ar=null,oe();var n=Ui,a=Hs,s=ji,l=Fx,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Hs=Ui=null,Qx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Ja=null),lt(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=bt.T,u=Vt.p,Vt.p=2,bt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];g(I.value,{componentStack:I.stack})}}finally{bt.T=a,Vt.p=u}}if(l=Rr,g=Cr,Cr=null,l!==null&&(Rr=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&zc(),Zi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Nc?Zo++:(Zo=0,Nc=n):(Zo=0,Nc=null),Ko(0)}}function Qx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Do(n)))}function zc(){return Ar!==null&&(Ar.skipTransition(),Ar=null),Ch(),wh(),Dh(),Uh()}function Uh(){if(nn!==5)return!1;var t=Ui,n=Eh;Eh=0;var a=lt(ji),s=bt.T,l=Vt.p;try{Vt.p=32>a?32:a,bt.T=null,a=Th,Th=null;var u=Ui,g=ji;if(nn=0,Hs=Ui=null,ji=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,zx(u.current),Lx(u,u.current,g,a),ze=b,Ko(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(De,u)}catch{}return!0}finally{Vt.p=l,bt.T=s,Qx(t,n)}}function Jx(t,n,a){n=xi(a,n),n=jf(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(ys(t,2),Zi(t))}function Ge(t,n,a){if(t.tag===3)Jx(t,t,a);else for(;n!==null;){if(n.tag===3){Jx(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ja===null||!Ja.has(s))){t=xi(a,t),a=j0(2),s=ka(n,a,2),s!==null&&(Z0(a,s,n,t),ys(s,2),Zi(s));break}}n=n.return}}function Nh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new gy;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Mh=!0,l.add(a),t=Ty.bind(null,t,n,a),n.then(t,t))}function Ty(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>F()-wc)&&(ze&2)===0?Dr(t,0):Cc|=a,Tr===Ae&&(Tr=0)),Zi(t)}function $x(t,n){n===0&&(n=Cl()),t=Es(t,n),t!==null&&(ys(t,n),Zi(t))}function Ay(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),$x(t,a)}function Ry(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),$x(t,a)}function Cy(t,n){return ne(t,n)}var Nr=null,Lr=null,Lh=!1,Ic=!1,Oh=!1,ts=0;function Zi(t){t!==Lr&&t.next===null&&(Lr===null?Nr=Lr=t:Lr=Lr.next=t),Ic=!0,Lh||(Lh=!0,Dy())}function Ko(t,n){if(!Oh&&Ic){Oh=!0;do for(var a=!1,s=Nr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,b=s.pingedLanes;u=(1<<31-Fn(42|t)+1)-1,u&=l&~(g&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,ig(s,u))}else u=Ae,u=Ss(s,s===Ke?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Bi(s,u)||(a=!0,ig(s,u));s=s.next}while(a);Oh=!1}}function wy(){tg()}function tg(){Ic=Lh=!1;var t=0;ts!==0&&Gy()&&(t=ts);for(var n=F(),a=null,s=Nr;s!==null;){var l=s.next,u=eg(s,n);u===0?(s.next=null,a===null?Nr=l:a.next=l,l===null&&(Lr=a)):(a=s,(t!==0||(u&3)!==0)&&(Ic=!0)),s=l}nn!==0&&nn!==5||Ko(t),ts!==0&&(ts=0)}function eg(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Fn(u),b=1<<g,I=l[g];I===-1?((b&a)===0||(b&s)!==0)&&(l[g]=Rl(b,n)):I<=n&&(t.expiredLanes|=b),u&=~b}if(n=Ke,a=Ae,a=Ss(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&te(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Bi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&te(s),lt(a)){case 2:case 8:a=Dt;break;case 32:a=Et;break;case 268435456:a=kt;break;default:a=Et}return s=ng.bind(null,t),a=ne(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&te(s),t.callbackPriority=2,t.callbackNode=null,2}function ng(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zc()&&t.callbackNode!==a)return null;var s=Ae;return s=Ss(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Gx(t,s,n),eg(t,F()),t.callbackNode!=null&&t.callbackNode===a?ng.bind(null,t):null)}function ig(t,n){if(zc())return null;Gx(t,n,!0)}function Dy(){Xy(function(){(ze&6)!==0?ne(wt,wy):tg()})}function Ph(){if(ts===0){var t=Ds;t===0&&(t=La,La<<=1,(La&261888)===0&&(La=256)),ts=t}return ts}function ag(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ll(t)}function Uy(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=ag((l[Ot]||null).action),g=s.submitter;g&&(n=(n=g[Ot]||null)?ag(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var b=new Il("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ts!==0){var I=new FormData(l,g);Xf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(b.preventDefault(),I=new FormData(l,g),Xf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var zh=0;zh<of.length;zh++){var Ih=of[zh],Ny=Ih.toLowerCase(),Ly=Ih[0].toUpperCase()+Ih.slice(1);Ri(Ny,"on"+Ly)}Ri(Dm,"onAnimationEnd"),Ri(Um,"onAnimationIteration"),Ri(Nm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(VS,"onTransitionRun"),Ri(XS,"onTransitionStart"),Ri(kS,"onTransitionCancel"),Ri(Lm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function sg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var b=s[g],I=b.instance,Z=b.currentTarget;if(b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(st){Hl(st)}l.currentTarget=null,u=I}else for(g=0;g<s.length;g++){if(b=s[g],I=b.instance,Z=b.currentTarget,b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(st){Hl(st)}l.currentTarget=null,u=I}}}}function Ee(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var s=t+"__bubble";a.has(s)||(rg(n,t,2,!1),a.add(s))}function Bh(t,n,a){var s=0;n&&(s|=4),rg(a,t,s,n)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function Fh(t){if(!t[Bc]){t[Bc]=!0,Pn.forEach(function(a){a!=="selectionchange"&&(Oy.has(a)||Bh(a,!1,t),Bh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Bc]||(n[Bc]=!0,Bh("selectionchange",!1,n))}}function rg(t,n,a,s){switch(Zg(n)){case 2:var l=AM;break;case 8:l=RM;break;default:l=sd}a=l.bind(null,n,a,t),l=void 0,!qu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Hh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var b=s.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=we(b),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=u=g;continue t}b=b.parentNode}}s=s.return}rm(function(){var Z=u,st=ku(a),gt=[];t:{var q=Om.get(t);if(q!==void 0){var nt=Il,Ut=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":nt=_S;break;case"focusin":Ut="focus",nt=Ku;break;case"focusout":Ut="blur",nt=Ku;break;case"beforeblur":case"afterblur":nt=Ku;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=rS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=bS;break;case Dm:case Um:case Nm:nt=cS;break;case Lm:nt=TS;break;case"scroll":case"scrollend":nt=aS;break;case"wheel":nt=RS;break;case"copy":case"cut":case"paste":nt=fS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=fm;break;case"submit":nt=yS;break;case"toggle":case"beforetoggle":nt=wS}var Yt=(n&4)!==0,me=!Yt&&(t==="scroll"||t==="scrollend"),j=Yt?q!==null?q+"Capture":null:q;Yt=[];for(var X=Z,tt;X!==null;){var mt=X;if(tt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||tt===null||j===null||(mt=vo(X,j),mt!=null&&Yt.push(Jo(X,mt,tt))),me)break;X=X.return}0<Yt.length&&(q=new nt(q,Ut,null,a,st),gt.push({event:q,listeners:Yt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",nt&&a!==Xu&&(Ut=a.relatedTarget||a.fromElement)&&(we(Ut)||Ut[Bt]))break t;(q||nt)&&(Ut=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,q?(nt=a.relatedTarget||a.toElement,q=Z,nt=nt?we(nt):null,nt!==null&&(me=f(nt),Yt=nt.tag,nt!==me||Yt!==5&&Yt!==27&&Yt!==6)&&(nt=null)):(q=null,nt=Z),q!==nt&&(Yt=cm,mt="onMouseLeave",j="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=fm,mt="onPointerLeave",j="onPointerEnter",X="pointer"),me=q==null?Ut:Fe(q),tt=nt==null?Ut:Fe(nt),Ut=new Yt(mt,X+"leave",q,a,st),Ut.target=me,Ut.relatedTarget=tt,mt=null,we(st)===Z&&(Yt=new Yt(j,X+"enter",nt,a,st),Yt.target=tt,Yt.relatedTarget=me,mt=Yt),me=mt,Yt=q&&nt?L(q,nt,Py):null,q!==null&&og(gt,Ut,q,Yt,!1),nt!==null&&me!==null&&og(gt,me,nt,Yt,!0)))}t:{if(q=Z?Fe(Z):window,nt=q.nodeName&&q.nodeName.toLowerCase(),nt==="select"||nt==="input"&&q.type==="file")var Gt=vm;else if(gm(q))if(Sm)Gt=FS;else{Gt=IS;var Re=zS}else nt=q.nodeName,!nt||nt.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Z&&Vu(Z.elementType)&&(Gt=vm):Gt=BS;if(Gt&&(Gt=Gt(t,Z))){_m(gt,Gt,a,st);break t}Re&&Re(t,q,Z)}switch(Re=Z?Fe(Z):window,t){case"focusin":(gm(Re)||Re.contentEditable==="true")&&(or=Re,af=Z,Ro=null);break;case"focusout":Ro=af=or=null;break;case"mousedown":sf=!0;break;case"contextmenu":case"mouseup":case"dragend":sf=!1,Cm(gt,a,st);break;case"selectionchange":if(GS)break;case"keydown":case"keyup":Cm(gt,a,st)}var Kt;if(Ju)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else rr?mm(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(hm&&a.locale!=="ko"&&(rr||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&rr&&(Kt=om()):(Pa=st,Wu="value"in Pa?Pa.value:Pa.textContent,rr=!0)),Re=Fc(Z,ae),0<Re.length&&(ae=new um(ae,t,null,a,st),gt.push({event:ae,listeners:Re}),Kt?ae.data=Kt:(Kt=xm(a),Kt!==null&&(ae.data=Kt)))),(Kt=US?NS(t,a):LS(t,a))&&(ae=Fc(Z,"onBeforeInput"),0<ae.length&&(Re=new um("onBeforeInput","beforeinput",null,a,st),gt.push({event:Re,listeners:ae}),Re.data=Kt)),Uy(gt,t,Z,a,st)}sg(gt,n)})}function Jo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=vo(t,a),l!=null&&s.unshift(Jo(t,l,u)),l=vo(t,n),l!=null&&s.push(Jo(t,l,u))),t.tag===3)return s;t=t.return}return[]}function Py(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function og(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var b=a,I=b.alternate,Z=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||Z===null||(I=Z,l?(Z=vo(a,u),Z!=null&&g.unshift(Jo(a,Z,I))):l||(Z=vo(a,u),Z!=null&&g.push(Jo(a,Z,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var zy=/\r\n?/g,Iy=/\u0000|\uFFFD/g;function lg(t){return(typeof t=="string"?t:""+t).replace(zy,`
`).replace(Iy,"")}function cg(t,n){return n=lg(n),lg(t)===n}function Ve(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ir(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ir(t,""+s);else return;break;case"className":Nl(t,"class",s);break;case"tabIndex":Nl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(t,a,s);break;case"style":am(t,s,u);return;case"data":if(n!=="object"){Nl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ll(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ll(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ll(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Ul(t,"popover",s);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ul(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=nS.get(a)||a,Ul(t,a,s);else return}ge=!0}function Gh(t,n,a,s,l,u){switch(a){case"style":am(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ir(t,s);else if(typeof s=="number"||typeof s=="bigint")ir(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Oa.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}ge=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ul(t,a,s)}return}ge=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,u,g,a,null)}}l&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var b=u=g=l=null,I=null,Z=null;for(s in a)if(a.hasOwnProperty(s)){var st=a[s];if(st!=null)switch(s){case"name":l=st;break;case"type":g=st;break;case"checked":I=st;break;case"defaultChecked":Z=st;break;case"value":u=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:Ve(t,n,s,st,a,null)}}tm(t,u,b,I,Z,g,l,!1);return;case"select":Ee("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":g=b;break;case"multiple":s=b;default:Ve(t,n,l,b,a,null)}n=u,a=g,t.multiple=!!s,n!=null?nr(t,!!s,n,!1):a!=null&&nr(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":s=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ve(t,n,g,b,a,null)}nm(t,s,l,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ve(t,n,I,s,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<Qo.length;s++)Ee(Qo[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(s=a[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,Z,s,a,null)}return;default:if(Vu(n)){for(st in a)a.hasOwnProperty(st)&&(s=a[st],s!==void 0&&Gh(t,n,st,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ve(t,n,b,s,a,null))}var By={};function Fy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,b=null,I=null,Z=null,st=null;for(nt in a){var gt=a[nt];if(a.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":I=gt;default:s.hasOwnProperty(nt)||Ve(t,n,nt,null,s,gt)}}for(var q in s){var nt=s[q];if(gt=a[q],s.hasOwnProperty(q)&&(nt!=null||gt!=null))switch(q){case"type":nt!==gt&&(ge=!0),u=nt;break;case"name":nt!==gt&&(ge=!0),l=nt;break;case"checked":nt!==gt&&(ge=!0),Z=nt;break;case"defaultChecked":nt!==gt&&(ge=!0),st=nt;break;case"value":nt!==gt&&(ge=!0),g=nt;break;case"defaultValue":nt!==gt&&(ge=!0),b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==gt&&Ve(t,n,q,nt,s,gt)}}Hu(t,g,b,I,Z,st,u,l);return;case"select":nt=g=b=q=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":nt=I;default:s.hasOwnProperty(u)||Ve(t,n,u,null,s,I)}for(l in s)if(u=s[l],I=a[l],s.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(ge=!0),q=u;break;case"defaultValue":u!==I&&(ge=!0),b=u;break;case"multiple":u!==I&&(ge=!0),g=u;default:u!==I&&Ve(t,n,l,u,s,I)}n=b,a=g,s=nt,q!=null?nr(t,!!a,q,!1):!!s!=!!a&&(n!=null?nr(t,!!a,n,!0):nr(t,!!a,a?[]:"",!1));return;case"textarea":nt=q=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(ge=!0),q=l;break;case"defaultValue":l!==u&&(ge=!0),nt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Ve(t,n,g,l,s,u)}em(t,q,nt);return;case"option":for(var Ut in a)q=a[Ut],a.hasOwnProperty(Ut)&&q!=null&&!s.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Ve(t,n,Ut,null,s,q));for(I in s)q=s[I],nt=a[I],s.hasOwnProperty(I)&&q!==nt&&(q!=null||nt!=null)&&(I==="selected"?(q!==nt&&(ge=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol"):Ve(t,n,I,q,s,nt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)q=a[Yt],a.hasOwnProperty(Yt)&&q!=null&&!s.hasOwnProperty(Yt)&&Ve(t,n,Yt,null,s,q);for(Z in s)if(q=s[Z],nt=a[Z],s.hasOwnProperty(Z)&&q!==nt&&(q!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:Ve(t,n,Z,q,s,nt)}return;default:if(Vu(n)){for(var me in a)q=a[me],a.hasOwnProperty(me)&&q!==void 0&&!s.hasOwnProperty(me)&&Gh(t,n,me,void 0,s,q);for(st in s)q=s[st],nt=a[st],!s.hasOwnProperty(st)||q===nt||q===void 0&&nt===void 0||Gh(t,n,st,q,s,nt);return}}for(var j in a)q=a[j],a.hasOwnProperty(j)&&q!=null&&!s.hasOwnProperty(j)&&Ve(t,n,j,null,s,q);for(gt in s)q=s[gt],nt=a[gt],!s.hasOwnProperty(gt)||q===nt||q==null&&nt==null||Ve(t,n,gt,q,s,nt)}function ug(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,b=l.duration;if(u&&b&&ug(g)){for(g=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Z=I.startTime;if(Z>b)break;var st=I.transferSize,gt=I.initiatorType;st&&ug(gt)&&(I=I.responseEnd,g+=st*(I<b?1:(b-Z)/(I-Z)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Vh=null,Xh=null;function $o(t){return t.nodeType===9?t:t.ownerDocument}function fg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function dg(t,n,a,s){return a=$o(a).createElement(t),a[At]=s,a[Ot]=n,Ln(a,t,n),Le(a),a}function kh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function Gy(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var qh=typeof setTimeout=="function"?setTimeout:void 0,Vy=typeof clearTimeout=="function"?clearTimeout:void 0,pg=typeof Promise=="function"?Promise:void 0,mg=typeof requestAnimationFrame=="function"?requestAnimationFrame:qh,Xy=typeof queueMicrotask=="function"?queueMicrotask:typeof pg<"u"?function(t){return pg.resolve(null).then(t).catch(ky)}:qh;function ky(t){setTimeout(function(){throw t})}function es(t){return t==="head"}function xg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Hr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")td(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,td(a);for(var u=a.firstChild;u;){var g=u.nextSibling,b=u.nodeName;u[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&td(t.ownerDocument.body);a=l}while(a);Hr(n)}function gg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function _g(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function vg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Yy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Yy(n,a,t)}function qy(t){return t.documentElement.clientHeight}function Wy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function jy(t,n,a,s,l,u,g,b,I){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var q=Z.defaultView,nt=q.navigation&&q.navigation.transition,Ut=Z.fonts.status;s();var Yt=[];if(Ut==="loaded"&&(qy(Z),Z.fonts.status==="loading"&&Yt.push(Z.fonts.ready)),Ut=Yt.length,t!==null)for(var me=t.suspenseyImages,j=0,X=0;X<me.length;X++){var tt=me[X];if(!tt.complete){var mt=tt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<q.innerHeight&&mt.left<q.innerWidth){if(j+=Hg(tt),j>Vc){Yt.length=Ut;break}tt=new Promise(Wy.bind(tt)),Yt.push(tt)}}}if(0<Yt.length)return q=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(l,l),(nt?Promise.allSettled([nt.finished,q]):q).then(u,u);if(l(),nt)return nt.finished.then(u,u);u()},types:a});Z.__reactViewTransition=st;var gt=[];return st.ready.then(function(){for(var q=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<q.length;nt++){var Ut=q[nt],Yt=Ut.effect,me=Yt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){gt.push(Ut),Ut=Yt.getKeyframes();for(var j=me=void 0,X=!0,tt=0;tt<Ut.length;tt++){var mt=Ut[tt],Gt=mt.width;if(me===void 0)me=Gt;else if(me!==Gt){X=!1;break}if(Gt=mt.height,j===void 0)j=Gt;else if(j!==Gt){X=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}X&&me!==void 0&&j!==void 0&&(Yt.setKeyframes(Ut),X=getComputedStyle(Yt.target,Yt.pseudoElement),X.width!==me||X.height!==j)&&(X=Ut[0],X.width=me,X.height=j,X=Ut[Ut.length-1],X.width=me,X.height=j,Yt.setKeyframes(Ut))}}g()},function(q){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{typeof q=="object"&&q!==null&&q.name==="InvalidStateError"&&(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null),q!==null&&I(q)}finally{s(),l(),g()}}),st.finished.finally(function(){for(var q=0;q<gt.length;q++)gt[q].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),b()}),st}catch{return s(),l(),g(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Sg(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Mg(u,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Or(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),m(this._fragmentFiber.child,!1,Zy,t,b,s)}this._eventListeners=u}};function Zy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Mg(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=Or(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Ky,t,a,l),s.splice(n,1),u!==null&&u()}};function Ky(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Or(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function yg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Mg(t,n,a,s){if(t.length===0)return-1;s=yg(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&yg(u.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){m(this._fragmentFiber.child,!0,bg,t,void 0,void 0)};function bg(t,n){return t.tag===6?!1:(t=y(t),lM(t,n))}li.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!bg(n[a],t);a--);};function jh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=$o(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,Qy,t,void 0,void 0))};function Qy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,Jy,t,void 0,void 0)};function Jy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,$y,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var s=Ni[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ni[n++]=s}Ni.length=n}};function $y(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],Zh=!1;function tM(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),Zh||(Zh=!0,cM(function(){Zh=!1;var s=Ni;Ni=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}li.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,eM,t,void 0,void 0),t};function eM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,jh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nM(t,n,a,s,l){var u=we(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=L(a,u,P),n===null?n=!1:(m(n,!0,N,u,a),u=v,v=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=L(s,u,P),n===null?n=!1:(m(n,!0,D,u,s),u=v,U=v=null,n=u!==null)),n):!1}function Eg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Eg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Eg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function iM(t,n){return t=y(t),Tg(t,n),!1}function Tg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ag(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,b=0;b<Ni.length;b++){var I=Ni[b];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Ni[g++]=I)}Ni.length=g,u.observe(t)}),Tg(t,n))}function aM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?tM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Kh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Kh(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function sM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function rM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Rg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function Qh(t){return t.data==="$?"||t.data==="$~"}function Jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var $h=null;function Cg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function wg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function lM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function cM(t){mg(function(){mg(function(n){return t(n)})})}function Dg(t,n,a){switch(n=$o(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Ug(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ve(t,n,s,null,By,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),Ze(t)}function td(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var Mi=new Map,Ng=new Set;function tl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Vt.d;Vt.d={f:uM,r:fM,D:hM,C:dM,L:pM,m:mM,X:gM,S:xM,M:_M};function uM(){var t=xa.f(),n=Lc();return t||n}function fM(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?O0(n):xa.r(t)}var Pr=typeof document>"u"?null:document;function Lg(t,n,a){var s=Pr;if(s&&typeof n=="string"&&n){var l=pi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Ng.has(l)||(Ng.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Ln(n,"link",t),Le(n),s.head.appendChild(n)))}}function hM(t){xa.D(t),Lg("dns-prefetch",t,null)}function dM(t,n){xa.C(t,n),Lg("preconnect",t,n)}function pM(t,n,a){xa.L(t,n,a);var s=Pr;if(s&&t&&n){var l='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pi(a.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var u=l;switch(n){case"style":u=zr(t);break;case"script":u=Ir(t)}if(!(Mi.has(u)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(el(u))||n==="script"&&s.querySelector(nl(u))))){var g=s.createElement("link");Ln(g,"link",t),n==="style"&&(g[je]=!0,g.onload=g.onerror=function(){na(g)}),Le(g),s.head.appendChild(g)}}}function mM(t,n){xa.m(t,n);var a=Pr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ir(t)}if(!Mi.has(u)&&(t=z({rel:"modulepreload",href:t},n),Mi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(u)))return}s=a.createElement("link"),Ln(s,"link",t),Le(s),a.head.appendChild(s)}}}function xM(t,n,a){xa.S(t,n,a);var s=Pr;if(s&&t){var l=ye(s).hoistableStyles,u=zr(t);n=n||"default";var g=l.get(u);if(!g){var b={loading:0,preload:null};if(g=s.querySelector(el(u)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(u))&&ed(t,a);var I=g=s.createElement("link");Le(I),Ln(I,"link",t),I._p=new Promise(function(Z,st){I.onload=Z,I.onerror=st}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Hc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(u,g)}}}function gM(t,n){xa.X(t,n);var a=Pr;if(a&&t){var s=ye(a).hoistableScripts,l=Ir(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0},n),(n=Mi.get(l))&&nd(t,n),u=a.createElement("script"),Le(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function _M(t,n){xa.M(t,n);var a=Pr;if(a&&t){var s=ye(a).hoistableScripts,l=Ir(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0,type:"module"},n),(n=Mi.get(l))&&nd(t,n),u=a.createElement("script"),Le(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Og(t,n,a,s){var l=(l=qt.current)?tl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zr(a.href),n=ye(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zr(a.href);var u=ye(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(el(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Mi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,u)),vM(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ir(a),n=ye(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function zr(t){return'href="'+pi(t)+'"'}function el(t){return'link[rel="stylesheet"]['+t+"]"}function Pg(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function vM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=na.bind(null,n),Ln(n,"link",a),Le(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ir(t){return'[src="'+pi(t)+'"]'}function nl(t){return"script[async]"+t}function zg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Le(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Le(s),Ln(s,"style",l),Hc(s,a.precedence,t),n.instance=s;case"stylesheet":l=zr(a.href);var u=t.querySelector(el(l));if(u)return n.state.loading|=4,n.instance=u,Le(u),u;s=Pg(a),(l=Mi.get(l))&&ed(s,l),u=(t.ownerDocument||t).createElement("link"),Le(u);var g=u;return g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(u,"link",s),n.state.loading|=4,Hc(u,a.precedence,t),n.instance=u;case"script":return u=Ir(a.src),(l=t.querySelector(nl(u)))?(n.instance=l,Le(l),l):(s=a,(l=Mi.get(u))&&(s=z({},a),nd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Ln(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Hc(s,a.precedence,t));return n.instance}function Hc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var b=s[g];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Gc=null;function Ig(t,n,a){if(Gc===null){var s=new Map,l=Gc=new Map;l.set(a,s)}else l=Gc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[Ue]||u[At]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var b=s.get(g);b?b.push(u):s.set(g,[u])}}return s}function id(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function SM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Bg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Fg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Hg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Hg(n),t.suspenseyImages.push(n)),t=bM.bind(t),n.decode().then(t,t))}function yM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=zr(s.href),u=n.querySelector(el(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Le(u);return}u=n.ownerDocument||n,s=Pg(s),(l=Mi.get(l))&&ed(s,l),u=u.createElement("link"),Le(u);var g=u;g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vc=0;function MM(t,n){return t.stylesheets&&t.count===0&&kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Vc===0&&(Vc=62500*Hy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Vc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Vg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)kc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function il(){this.count--,Vg(this)}function bM(){this.imgCount--,Vg(this)}var Xc=null;function kc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xc=new Map,n.forEach(EM,t),Xc=null,il.call(t))}function EM(t,n){if(!(n.state.loading&4)){var a=Xc.get(t);if(a)var s=a.get(null);else{a=new Map,Xc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=il.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Br={$$typeof:Y,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function TM(t,n,a,s,l,u,g,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=go(0),this.hiddenUpdates=go(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Xg(t,n,a,s,l,u,g,b,I,Z,st,gt){return t=new TM(t,n,a,g,I,Z,st,gt,b),n=1,u===!0&&(n|=24),u=Wn(3,null,null,n),t.current=u,u.stateNode=t,n=_f(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Mf(u),t}function kg(t){return t?(t=ur,t):ur}function Yg(t,n,a,s,l,u){l=kg(l),s.context===null?s.context=l:s.pendingContext=l,s=Xa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=ka(t,s,n),a!==null&&(Qn(a,t,n),Oo(a,t,n))}function qg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ad(t,n){qg(t,n),(t=t.alternate)&&qg(t,n)}function Wg(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&Qn(n,t,67108864),ad(t,67108864)}}function jg(t){if(t.tag===13||t.tag===31){var n=oi();n=Q(n);var a=Es(t,n);a!==null&&Qn(a,t,n),ad(t,n)}}var Fr=!0;function AM(t,n,a,s){var l=bt.T;bt.T=null;var u=Vt.p;try{Vt.p=2,sd(t,n,a,s)}finally{Vt.p=u,bt.T=l}}function RM(t,n,a,s){var l=bt.T;bt.T=null;var u=Vt.p;try{Vt.p=8,sd(t,n,a,s)}finally{Vt.p=u,bt.T=l}}function sd(t,n,a,s){if(Fr){var l=rd(s);if(l===null)Hh(t,n,s,Yc,a),Kg(t,s);else if(wM(l,t,n,a,s))s.stopPropagation();else if(Kg(t,s),n&4&&-1<CM.indexOf(t)){for(;l!==null;){var u=jt(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=di(u.pendingLanes);if(g!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var I=1<<31-Fn(g);b.entanglements[1]|=I,g&=~I}Zi(u),(ze&6)===0&&(Dc=F()+500,Ko(0))}}break;case 31:case 13:b=Es(u,2),b!==null&&Qn(b,u,2),Lc(),ad(u,2)}if(u=rd(s),u===null&&Hh(t,n,s,Yc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Hh(t,n,s,null,a)}}function rd(t){return t=ku(t),od(t)}var Yc=null;function od(t){if(Yc=null,t=we(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Yc=t,null}function Zg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case wt:return 2;case Dt:return 8;case Et:case vt:return 32;case kt:return 268435456;default:return 32}default:return 32}}var ld=!1,ns=null,is=null,as=null,al=new Map,sl=new Map,ss=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kg(t,n){switch(t){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":as=null;break;case"pointerover":case"pointerout":al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(n.pointerId)}}function rl(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=jt(n),n!==null&&Wg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function wM(t,n,a,s,l){switch(n){case"focusin":return ns=rl(ns,t,n,a,s,l),!0;case"dragenter":return is=rl(is,t,n,a,s,l),!0;case"mouseover":return as=rl(as,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return al.set(u,rl(al.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,sl.set(u,rl(sl.get(u)||null,t,n,a,s,l)),!0}return!1}function Qg(t){var n=we(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,$(t.priority,function(){jg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,$(t.priority,function(){jg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=rd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Xu=s,a.target.dispatchEvent(s),Xu=null}else return n=jt(a),n!==null&&Wg(n),t.blockedOn=a,!1;n.shift()}return!0}function Jg(t,n,a){qc(t)&&a.delete(n)}function DM(){ld=!1,ns!==null&&qc(ns)&&(ns=null),is!==null&&qc(is)&&(is=null),as!==null&&qc(as)&&(as=null),al.forEach(Jg),sl.forEach(Jg)}function Wc(t,n){t.blockedOn===n&&(t.blockedOn=null,ld||(ld=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DM)))}var jc=null;function $g(t){jc!==t&&(jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jc===t&&(jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(od(s||a)===null)continue;break}var u=jt(a);u!==null&&(t.splice(n,3),n-=3,Xf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Hr(t){function n(I){return Wc(I,t)}ns!==null&&Wc(ns,t),is!==null&&Wc(is,t),as!==null&&Wc(as,t),al.forEach(n),sl.forEach(n);for(var a=0;a<ss.length;a++){var s=ss[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ss.length&&(a=ss[0],a.blockedOn===null);)Qg(a),a.blockedOn===null&&ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[Ot]||null;if(typeof u=="function")g||$g(a);else if(g){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Ot]||null)b=g.formAction;else if(od(l)!==null)continue}else b=g.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),$g(a)}}}function t_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function cd(t){this._internalRoot=t}Zc.prototype.render=cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Yg(a,s,t,n,null,null)},Zc.prototype.unmount=cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Yg(t.current,2,null,t,null,null),Lc(),n[Bt]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var n=ct();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ss.length&&n!==0&&n<ss[a].priority;a++);ss.splice(a,0,t),a===0&&Qg(t)}};var e_=e.version;if(e_!=="19.3.1")throw Error(r(527,e_,"19.3.1"));Vt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var UM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kc.isDisabled&&Kc.supportsFiber)try{De=Kc.inject(UM),$e=Kc}catch{}}return ol.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=k0,u=Y0,g=q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Xg(t,1,!1,null,null,a,s,null,l,u,g,t_),t[Bt]=n.current,Fh(t),new cd(n)},ol.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=k0,g=Y0,b=q0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Xg(t,1,!0,n,a??null,s,l,I,u,g,b,t_),n.context=kg(null),a=n.current,s=oi(),s=Q(s),l=Xa(s),l.callback=null,ka(a,l,s),a=s,n.current.lanes=a,ys(n,a),Zi(n),t[Bt]=n.current,Fh(t),new Zc(n)},ol.version="19.3.1",ol}var c_;function HM(){if(c_)return fd.exports;c_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=FM(),fd.exports}var GM=HM();const u_=o=>{let e;const i=new Set,r=(p,_)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=_??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(M=>M(e,S))}},c=()=>e,d={setState:r,getState:c,getInitialState:()=>x,subscribe:p=>(i.add(p),()=>i.delete(p))},x=e=o(r,c,d);return d},VM=(o=>o?u_(o):u_),XM=o=>o;function kM(o,e=XM){const i=ut.useSyncExternalStore(o.subscribe,ut.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return ut.useDebugValue(i),i}const f_=o=>{const e=VM(o),i=r=>kM(e,r);return Object.assign(i,e),i},YM=(o=>o?f_(o):f_),no=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),qM={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...no("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...no("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...no("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},_v="jkai020.studio.v1";function WM(){try{const o=JSON.parse(localStorage.getItem(_v)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(qM)}const jM=YM(o=>({project:WM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(_v,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Bp="181",io={ROTATE:0,DOLLY:1,PAN:2},eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ZM=0,h_=1,KM=2,vv=1,QM=2,ba=3,gs=0,ti=1,Aa=2,wa=0,ao=1,d_=2,p_=3,m_=4,JM=5,Zs=100,$M=101,tb=102,eb=103,nb=104,ib=200,ab=201,sb=202,rb=203,Wd=204,jd=205,ob=206,lb=207,cb=208,ub=209,fb=210,hb=211,db=212,pb=213,mb=214,Zd=0,Kd=1,Qd=2,ro=3,Jd=4,$d=5,tp=6,ep=7,Sv=0,xb=1,gb=2,xs=0,_b=1,vb=2,Sb=3,yb=4,Mb=5,bb=6,Eb=7,yv=300,oo=301,lo=302,np=303,ip=304,Ou=306,ap=1e3,Ra=1001,sp=1002,fi=1003,Tb=1004,Qc=1005,Ai=1006,md=1007,Qs=1008,$i=1009,Mv=1010,bv=1011,gl=1012,Fp=1013,Js=1014,Ca=1015,fo=1016,Hp=1017,Gp=1018,_l=1020,Ev=35902,Tv=35899,Av=1021,Rv=1022,Ii=1023,vl=1026,Sl=1027,Cv=1028,Vp=1029,Xp=1030,kp=1031,Yp=1033,yu=33776,Mu=33777,bu=33778,Eu=33779,rp=35840,op=35841,lp=35842,cp=35843,up=36196,fp=37492,hp=37496,dp=37808,pp=37809,mp=37810,xp=37811,gp=37812,_p=37813,vp=37814,Sp=37815,yp=37816,Mp=37817,bp=37818,Ep=37819,Tp=37820,Ap=37821,Rp=36492,Cp=36494,wp=36495,Dp=36283,Up=36284,Np=36285,Lp=36286,Ab=3200,Rb=3201,wv=0,Cb=1,ps="",Ei="srgb",co="srgb-linear",Ru="linear",Ye="srgb",Gr=7680,x_=519,wb=512,Db=513,Ub=514,Dv=515,Nb=516,Lb=517,Ob=518,Pb=519,g_=35044,__="300 es",Qi=2e3,Cu=2001;function Uv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function wu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function zb(){const o=wu("canvas");return o.style.display="block",o}const v_={};function S_(...o){const e="THREE."+o.shift();console.log(e,...o)}function he(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function yl(...o){const e=o.join(" ");e in v_||(v_[e]=!0,he(...o))}function Ib(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class er{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=Math.PI/180,Op=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function Bb(o,e){return(o%e+e)%e}function xd(o,e,i){return(1-i)*o+i*e}function ll(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Fb={DEG2RAD:Tu};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $s{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let x=r[c+0],p=r[c+1],_=r[c+2],m=r[c+3],S=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=p,e[i+2]=_,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(m!==A||x!==S||p!==M||_!==T){let y=x*S+p*M+_*T+m*A;y<0&&(S=-S,M=-M,T=-T,A=-A,y=-y);let v=1-d;if(y<.9995){const U=Math.acos(y),N=Math.sin(U);v=Math.sin(v*U)/N,d=Math.sin(d*U)/N,x=x*v+S*d,p=p*v+M*d,_=_*v+T*d,m=m*v+A*d}else{x=x*v+S*d,p=p*v+M*d,_=_*v+T*d,m=m*v+A*d;const U=1/Math.sqrt(x*x+p*p+_*_+m*m);x*=U,p*=U,_*=U,m*=U}}e[i]=x,e[i+1]=p,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],x=r[c+1],p=r[c+2],_=r[c+3],m=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+_*m+x*M-p*S,e[i+1]=x*T+_*S+p*m-d*M,e[i+2]=p*T+_*M+d*S-x*m,e[i+3]=_*T-d*m-x*S-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,p=d(r/2),_=d(c/2),m=d(f/2),S=x(r/2),M=x(c/2),T=x(f/2);switch(h){case"XYZ":this._x=S*_*m+p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m-S*M*T;break;case"YXZ":this._x=S*_*m+p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m+S*M*T;break;case"ZXY":this._x=S*_*m-p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m-S*M*T;break;case"ZYX":this._x=S*_*m-p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m+S*M*T;break;case"YZX":this._x=S*_*m+p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m-S*M*T;break;case"XZY":this._x=S*_*m-p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m+S*M*T;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],x=i[9],p=i[2],_=i[6],m=i[10],S=r+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-x)*M,this._y=(f-p)*M,this._z=(h-c)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(_-x)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+p)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-p)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(x+_)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-c)/M,this._x=(f+p)/M,this._y=(x+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,x=i._y,p=i._z,_=i._w;return this._x=r*_+h*d+c*p-f*x,this._y=c*_+h*x+f*d-r*p,this._z=f*_+h*p+r*x-c*d,this._w=h*_-r*d-c*x-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,c=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,c=-c,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);x=Math.sin(x*p)/_,i=Math.sin(i*p)/_,this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(e=0,i=0,r=0){rt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(y_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(y_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,x=e.w,p=2*(h*c-d*r),_=2*(d*i-f*c),m=2*(f*r-h*i);return this.x=i+x*p+h*m-d*_,this.y=r+x*_+d*p-f*m,this.z=c+x*m+f*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=c*x-f*d,this.y=f*h-r*x,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return gd.copy(this).projectOnVector(e),this.sub(gd)}reflect(e){return this.sub(gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gd=new rt,y_=new $s;class xe{constructor(e,i,r,c,f,h,d,x,p){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p)}set(e,i,r,c,f,h,d,x,p){const _=this.elements;return _[0]=e,_[1]=c,_[2]=d,_[3]=i,_[4]=f,_[5]=x,_[6]=r,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],p=r[1],_=r[4],m=r[7],S=r[2],M=r[5],T=r[8],A=c[0],y=c[3],v=c[6],U=c[1],N=c[4],D=c[7],P=c[2],L=c[5],z=c[8];return f[0]=h*A+d*U+x*P,f[3]=h*y+d*N+x*L,f[6]=h*v+d*D+x*z,f[1]=p*A+_*U+m*P,f[4]=p*y+_*N+m*L,f[7]=p*v+_*D+m*z,f[2]=S*A+M*U+T*P,f[5]=S*y+M*N+T*L,f[8]=S*v+M*D+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-r*f*_+r*d*x+c*f*p-c*h*x}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8],m=_*h-d*p,S=d*x-_*f,M=p*f-h*x,T=i*m+r*S+c*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(c*p-_*r)*A,e[2]=(d*r-c*h)*A,e[3]=S*A,e[4]=(_*i-c*x)*A,e[5]=(c*f-d*i)*A,e[6]=M*A,e[7]=(r*x-p*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const x=Math.cos(f),p=Math.sin(f);return this.set(r*x,r*p,-r*(x*h+p*d)+h+e,-c*p,c*x,-c*(-p*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(_d.makeScale(e,i)),this}rotate(e){return this.premultiply(_d.makeRotation(-e)),this}translate(e,i){return this.premultiply(_d.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _d=new xe,M_=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b_=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hb(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(c.r=Da(c.r),c.g=Da(c.g),c.b=Da(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(c.r=so(c.r),c.g=so(c.g),c.b=so(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===ps?Ru:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return yl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return yl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[co]:{primaries:e,whitePoint:r,transfer:Ru,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),o}const Oe=Hb();function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vr;class Gb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Vr===void 0&&(Vr=wu("canvas")),Vr.width=e.width,Vr.height=e.height;const c=Vr.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),r=Vr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=wu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Da(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Da(i[r]/255)*255):i[r]=Da(i[r]);return{data:i,width:e.width,height:e.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vb=0;class qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(vd(c[h].image)):f.push(vd(c[h]))}else f=vd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function vd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Gb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let Xb=0;const Sd=new rt;class Yn extends er{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,r=Ra,c=Ra,f=Ai,h=Qs,d=Ii,x=$i,p=Yn.DEFAULT_ANISOTROPY,_=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Ml(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=x,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){he(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){he(`Texture.setValues(): property '${i}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ap:e.x=e.x-Math.floor(e.x);break;case Ra:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ap:e.y=e.y-Math.floor(e.y);break;case Ra:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=yv;Yn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,c=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const x=e.elements,p=x[0],_=x[4],m=x[8],S=x[1],M=x[5],T=x[9],A=x[2],y=x[6],v=x[10];if(Math.abs(_-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(M+1)/2,P=(v+1)/2,L=(_+S)/4,z=(m+A)/4,k=(T+y)/4;return N>D&&N>P?N<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(N),c=L/r,f=z/r):D>P?D<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),r=L/c,f=k/c):P<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(P),r=z/f,c=k/f),this.set(r,c,f,i),this}let U=Math.sqrt((y-T)*(y-T)+(m-A)*(m-A)+(S-_)*(S-_));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(m-A)/U,this.z=(S-_)/U,this.w=Math.acos((p+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kb extends er{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const c={width:e,height:i,depth:r.depth},f=new Yn(c);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new qp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends kb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Nv extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yb extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jc.copy(r.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),$c.subVectors(this.max,cl),Xr.subVectors(e.a,cl),kr.subVectors(e.b,cl),Yr.subVectors(e.c,cl),os.subVectors(kr,Xr),ls.subVectors(Yr,kr),Vs.subVectors(Xr,Yr);let i=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Vs.z,Vs.y,os.z,0,-os.x,ls.z,0,-ls.x,Vs.z,0,-Vs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Vs.y,Vs.x,0];return!yd(i,Xr,kr,Yr,$c)||(i=[1,0,0,0,1,0,0,0,1],!yd(i,Xr,kr,Yr,$c))?!1:(tu.crossVectors(os,ls),i=[tu.x,tu.y,tu.z],yd(i,Xr,kr,Yr,$c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ga=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Li=new rt,Jc=new bl,Xr=new rt,kr=new rt,Yr=new rt,os=new rt,ls=new rt,Vs=new rt,cl=new rt,$c=new rt,tu=new rt,Xs=new rt;function yd(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){Xs.fromArray(o,f);const d=c.x*Math.abs(Xs.x)+c.y*Math.abs(Xs.y)+c.z*Math.abs(Xs.z),x=e.dot(Xs),p=i.dot(Xs),_=r.dot(Xs);if(Math.max(-Math.max(x,p,_),Math.min(x,p,_))>d)return!1}return!0}const qb=new bl,ul=new rt,Md=new rt;class Pu{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):qb.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(ul,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(Md)),this.expandByPoint(ul.copy(e.center).sub(Md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _a=new rt,bd=new rt,eu=new rt,cs=new rt,Ed=new rt,nu=new rt,Td=new rt;class Wp{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){bd.copy(e).add(i).multiplyScalar(.5),eu.copy(i).sub(e).normalize(),cs.copy(this.origin).sub(bd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(eu),d=cs.dot(this.direction),x=-cs.dot(eu),p=cs.lengthSq(),_=Math.abs(1-h*h);let m,S,M,T;if(_>0)if(m=h*x-d,S=h*d-x,T=f*_,m>=0)if(S>=-T)if(S<=T){const A=1/_;m*=A,S*=A,M=m*(m+h*S+2*d)+S*(h*m+S+2*x)+p}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-x),f),M=-m*m+S*(S+2*x)+p):S<=T?(m=0,S=Math.min(Math.max(-f,-x),f),M=S*(S+2*x)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-x),f),M=-m*m+S*(S+2*x)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(bd).addScaledVector(eu,S),M}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const r=_a.dot(this.direction),c=_a.dot(_a)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,x;const p=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,c=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,c=(e.min.x-S.x)*p),_>=0?(f=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(f=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(e.min.z-S.z)*m,x=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,x=(e.min.z-S.z)*m),r>x||d>c)||((d>r||r!==r)&&(r=d),(x<c||c!==c)&&(c=x),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,r,c,f){Ed.subVectors(i,e),nu.subVectors(r,e),Td.crossVectors(Ed,nu);let h=this.direction.dot(Td),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cs.subVectors(this.origin,e);const x=d*this.direction.dot(nu.crossVectors(cs,nu));if(x<0)return null;const p=d*this.direction.dot(Ed.cross(cs));if(p<0||x+p>h)return null;const _=-d*cs.dot(Td);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,c,f,h,d,x,p,_,m,S,M,T,A,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p,_,m,S,M,T,A,y)}set(e,i,r,c,f,h,d,x,p,_,m,S,M,T,A,y){const v=this.elements;return v[0]=e,v[4]=i,v[8]=r,v[12]=c,v[1]=f,v[5]=h,v[9]=d,v[13]=x,v[2]=p,v[6]=_,v[10]=m,v[14]=S,v[3]=M,v[7]=T,v[11]=A,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/qr.setFromMatrixColumn(e,0).length(),f=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(c),p=Math.sin(c),_=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*_,M=h*m,T=d*_,A=d*m;i[0]=x*_,i[4]=-x*m,i[8]=p,i[1]=M+T*p,i[5]=S-A*p,i[9]=-d*x,i[2]=A-S*p,i[6]=T+M*p,i[10]=h*x}else if(e.order==="YXZ"){const S=x*_,M=x*m,T=p*_,A=p*m;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*p,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*_,M=x*m,T=p*_,A=p*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=A-S*d,i[2]=-h*p,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*_,M=h*m,T=d*_,A=d*m;i[0]=x*_,i[4]=T*p-M,i[8]=S*p+A,i[1]=x*m,i[5]=A*p+S,i[9]=M*p-T,i[2]=-p,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,M=h*p,T=d*x,A=d*p;i[0]=x*_,i[4]=A-S*m,i[8]=T*m+M,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=M*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*x,M=h*p,T=d*x,A=d*p;i[0]=x*_,i[4]=-m,i[8]=p*_,i[1]=S*m+A,i[5]=h*_,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*_,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wb,e,jb)}lookAt(e,i,r){const c=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),us.crossVectors(r,ci),us.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),us.crossVectors(r,ci)),us.normalize(),iu.crossVectors(ci,us),c[0]=us.x,c[4]=iu.x,c[8]=ci.x,c[1]=us.y,c[5]=iu.y,c[9]=ci.y,c[2]=us.z,c[6]=iu.z,c[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],p=r[12],_=r[1],m=r[5],S=r[9],M=r[13],T=r[2],A=r[6],y=r[10],v=r[14],U=r[3],N=r[7],D=r[11],P=r[15],L=c[0],z=c[4],k=c[8],w=c[12],R=c[1],V=c[5],J=c[9],ot=c[13],ht=c[2],Y=c[6],G=c[10],K=c[14],W=c[3],dt=c[7],xt=c[11],It=c[15];return f[0]=h*L+d*R+x*ht+p*W,f[4]=h*z+d*V+x*Y+p*dt,f[8]=h*k+d*J+x*G+p*xt,f[12]=h*w+d*ot+x*K+p*It,f[1]=_*L+m*R+S*ht+M*W,f[5]=_*z+m*V+S*Y+M*dt,f[9]=_*k+m*J+S*G+M*xt,f[13]=_*w+m*ot+S*K+M*It,f[2]=T*L+A*R+y*ht+v*W,f[6]=T*z+A*V+y*Y+v*dt,f[10]=T*k+A*J+y*G+v*xt,f[14]=T*w+A*ot+y*K+v*It,f[3]=U*L+N*R+D*ht+P*W,f[7]=U*z+N*V+D*Y+P*dt,f[11]=U*k+N*J+D*G+P*xt,f[15]=U*w+N*ot+D*K+P*It,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],x=e[9],p=e[13],_=e[2],m=e[6],S=e[10],M=e[14],T=e[3],A=e[7],y=e[11],v=e[15];return T*(+f*x*m-c*p*m-f*d*S+r*p*S+c*d*M-r*x*M)+A*(+i*x*M-i*p*S+f*h*S-c*h*M+c*p*_-f*x*_)+y*(+i*p*m-i*d*M-f*h*m+r*h*M+f*d*_-r*p*_)+v*(-c*d*_-i*x*m+i*d*S+c*h*m-r*h*S+r*x*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8],m=e[9],S=e[10],M=e[11],T=e[12],A=e[13],y=e[14],v=e[15],U=m*y*p-A*S*p+A*x*M-d*y*M-m*x*v+d*S*v,N=T*S*p-_*y*p-T*x*M+h*y*M+_*x*v-h*S*v,D=_*A*p-T*m*p+T*d*M-h*A*M-_*d*v+h*m*v,P=T*m*x-_*A*x-T*d*S+h*A*S+_*d*y-h*m*y,L=i*U+r*N+c*D+f*P;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return e[0]=U*z,e[1]=(A*S*f-m*y*f-A*c*M+r*y*M+m*c*v-r*S*v)*z,e[2]=(d*y*f-A*x*f+A*c*p-r*y*p-d*c*v+r*x*v)*z,e[3]=(m*x*f-d*S*f-m*c*p+r*S*p+d*c*M-r*x*M)*z,e[4]=N*z,e[5]=(_*y*f-T*S*f+T*c*M-i*y*M-_*c*v+i*S*v)*z,e[6]=(T*x*f-h*y*f-T*c*p+i*y*p+h*c*v-i*x*v)*z,e[7]=(h*S*f-_*x*f+_*c*p-i*S*p-h*c*M+i*x*M)*z,e[8]=D*z,e[9]=(T*m*f-_*A*f-T*r*M+i*A*M+_*r*v-i*m*v)*z,e[10]=(h*A*f-T*d*f+T*r*p-i*A*p-h*r*v+i*d*v)*z,e[11]=(_*d*f-h*m*f-_*r*p+i*m*p+h*r*M-i*d*M)*z,e[12]=P*z,e[13]=(_*A*c-T*m*c+T*r*S-i*A*S-_*r*y+i*m*y)*z,e[14]=(T*d*c-h*A*c-T*r*x+i*A*x+h*r*y-i*d*y)*z,e[15]=(h*m*c-_*d*c+_*r*x-i*m*x-h*r*S+i*d*S)*z,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,p=f*h,_=f*d;return this.set(p*h+r,p*d-c*x,p*x+c*d,0,p*d+c*x,_*d+r,_*x-c*h,0,p*x-c*d,_*x+c*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,p=f+f,_=h+h,m=d+d,S=f*p,M=f*_,T=f*m,A=h*_,y=h*m,v=d*m,U=x*p,N=x*_,D=x*m,P=r.x,L=r.y,z=r.z;return c[0]=(1-(A+v))*P,c[1]=(M+D)*P,c[2]=(T-N)*P,c[3]=0,c[4]=(M-D)*L,c[5]=(1-(S+v))*L,c[6]=(y+U)*L,c[7]=0,c[8]=(T+N)*z,c[9]=(y-U)*z,c[10]=(1-(S+A))*z,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=qr.set(c[0],c[1],c[2]).length();const h=qr.set(c[4],c[5],c[6]).length(),d=qr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Oi.copy(this);const p=1/f,_=1/h,m=1/d;return Oi.elements[0]*=p,Oi.elements[1]*=p,Oi.elements[2]*=p,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=m,Oi.elements[9]*=m,Oi.elements[10]*=m,i.setFromRotationMatrix(Oi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=Qi,x=!1){const p=this.elements,_=2*f/(i-e),m=2*f/(r-c),S=(i+e)/(i-e),M=(r+c)/(r-c);let T,A;if(x)T=f/(h-f),A=h*f/(h-f);else if(d===Qi)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Cu)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=Qi,x=!1){const p=this.elements,_=2/(i-e),m=2/(r-c),S=-(i+e)/(i-e),M=-(r+c)/(r-c);let T,A;if(x)T=1/(h-f),A=h/(h-f);else if(d===Qi)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Cu)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const qr=new rt,Oi=new on,Wb=new rt(0,0,0),jb=new rt(1,1,1),us=new rt,iu=new rt,ci=new rt,E_=new on,T_=new $s;class ta{constructor(e=0,i=0,r=0,c=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],x=c[1],p=c[5],_=c[9],m=c[2],S=c[6],M=c[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(x,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return E_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return T_.setFromEuler(this),this.setFromQuaternion(T_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Lv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zb=0;const A_=new rt,Wr=new $s,va=new on,au=new rt,fl=new rt,Kb=new rt,Qb=new $s,R_=new rt(1,0,0),C_=new rt(0,1,0),w_=new rt(0,0,1),D_={type:"added"},Jb={type:"removed"},jr={type:"childadded",child:null},Ad={type:"childremoved",child:null};class Rn extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new rt,i=new ta,r=new $s,c=new rt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new on},normalMatrix:{value:new xe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(R_,e)}rotateY(e){return this.rotateOnAxis(C_,e)}rotateZ(e){return this.rotateOnAxis(w_,e)}translateOnAxis(e,i){return A_.copy(e).applyQuaternion(this.quaternion),this.position.add(A_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(R_,e)}translateY(e){return this.translateOnAxis(C_,e)}translateZ(e){return this.translateOnAxis(w_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?au.copy(e):au.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(fl,au,this.up):va.lookAt(au,fl,this.up),this.quaternion.setFromRotationMatrix(va),c&&(va.extractRotation(c.matrixWorld),Wr.setFromRotationMatrix(va),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D_),jr.child=e,this.dispatchEvent(jr),jr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Jb),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D_),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,Kb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,Qb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let p=0,_=x.length;p<_;p++){const m=x[p];f(e.shapes,m)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,p=this.material.length;x<p;x++)d.push(f(e.materials,this.material[x]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];c.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),p=h(e.textures),_=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=c,r;function h(d){const x=[];for(const p in d){const _=d[p];delete _.metadata,x.push(_)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Rn.DEFAULT_UP=new rt(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new rt,Sa=new rt,Rd=new rt,ya=new rt,Zr=new rt,Kr=new rt,U_=new rt,Cd=new rt,wd=new rt,Dd=new rt,Ud=new rn,Nd=new rn,Ld=new rn;class zi{constructor(e=new rt,i=new rt,r=new rt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Pi.subVectors(e,i),c.cross(Pi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Pi.subVectors(c,i),Sa.subVectors(r,i),Rd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(Sa),x=Pi.dot(Rd),p=Sa.dot(Sa),_=Sa.dot(Rd),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(p*x-d*_)*S,T=(h*_-d*x)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,r,c,f,h,d,x){return this.getBarycoord(e,i,r,c,ya)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,ya.x),x.addScaledVector(h,ya.y),x.addScaledVector(d,ya.z),x)}static getInterpolatedAttribute(e,i,r,c,f,h){return Ud.setScalar(0),Nd.setScalar(0),Ld.setScalar(0),Ud.fromBufferAttribute(e,i),Nd.fromBufferAttribute(e,r),Ld.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Ud,f.x),h.addScaledVector(Nd,f.y),h.addScaledVector(Ld,f.z),h}static isFrontFacing(e,i,r,c){return Pi.subVectors(r,i),Sa.subVectors(e,i),Pi.cross(Sa).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Pi.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return zi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Zr.subVectors(c,r),Kr.subVectors(f,r),Cd.subVectors(e,r);const x=Zr.dot(Cd),p=Kr.dot(Cd);if(x<=0&&p<=0)return i.copy(r);wd.subVectors(e,c);const _=Zr.dot(wd),m=Kr.dot(wd);if(_>=0&&m<=_)return i.copy(c);const S=x*m-_*p;if(S<=0&&x>=0&&_<=0)return h=x/(x-_),i.copy(r).addScaledVector(Zr,h);Dd.subVectors(e,f);const M=Zr.dot(Dd),T=Kr.dot(Dd);if(T>=0&&M<=T)return i.copy(f);const A=M*p-x*T;if(A<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(Kr,d);const y=_*T-M*m;if(y<=0&&m-_>=0&&M-T>=0)return U_.subVectors(f,c),d=(m-_)/(m-_+(M-T)),i.copy(c).addScaledVector(U_,d);const v=1/(y+A+S);return h=A*v,d=S*v,i.copy(r).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},su={h:0,s:0,l:0};function Od(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,c=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,c),this}setHSL(e,i,r,c=Oe.workingColorSpace){if(e=Bb(e,1),i=Te(i,0,1),r=Te(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Od(h,f,e+1/3),this.g=Od(h,f,e),this.b=Od(h,f,e-1/3)}return Oe.colorSpaceToWorking(this,c),this}setStyle(e,i=Ei){function r(f){f!==void 0&&parseFloat(f)<1&&he("Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:he("Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);he("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ei){const r=Ov[e.toLowerCase()];return r!==void 0?this.setHex(r,i):he("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return Oe.workingToColorSpace(Bn.copy(this),e),Math.round(Te(Bn.r*255,0,255))*65536+Math.round(Te(Bn.g*255,0,255))*256+Math.round(Te(Bn.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,c=Bn.g,f=Bn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let x,p;const _=(d+h)/2;if(d===h)x=0,p=0;else{const m=h-d;switch(p=_<=.5?m/(h+d):m/(2-h-d),h){case r:x=(c-f)/m+(c<f?6:0);break;case c:x=(f-r)/m+2;break;case f:x=(r-c)/m+4;break}x/=6}return e.h=x,e.s=p,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ei){Oe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,c=Bn.b;return e!==Ei?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+i,fs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(fs),e.getHSL(su);const r=xd(fs.h,su.h,i),c=xd(fs.s,su.s,i),f=xd(fs.l,su.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ce;Ce.NAMES=Ov;let $b=0;class ho extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=ao,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=jd,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){he(`Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){he(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==gs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Wd&&(r.blendSrc=this.blendSrc),this.blendDst!==jd&&(r.blendDst=this.blendDst),this.blendEquation!==Zs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==x_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pv extends ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=Sv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new rt,ru=new de;let tE=0;class Ji{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=g_,this.updateRanges=[],this.gpuType=Ca,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ru.fromBufferAttribute(this,i),ru.applyMatrix3(e),this.setXY(i,ru.x,ru.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ll(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ll(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ll(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ll(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ll(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==g_&&(e.usage=this.usage),e}}class zv extends Ji{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Iv extends Ji{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends Ji{constructor(e,i,r){super(new Float32Array(e),i,r)}}let eE=0;const bi=new on,Pd=new Rn,Qr=new rt,ui=new bl,hl=new bl,An=new rt;class hi extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uv(e)?Iv:zv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new xe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];hl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ui.min,hl.min),ui.expandByPoint(An),An.addVectors(ui.max,hl.max),ui.expandByPoint(An)):(ui.expandByPoint(hl.min),ui.expandByPoint(hl.max))}ui.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)An.fromBufferAttribute(d,p),x&&(Qr.fromBufferAttribute(e,p),An.add(Qr)),c=Math.max(c,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let k=0;k<r.count;k++)d[k]=new rt,x[k]=new rt;const p=new rt,_=new rt,m=new rt,S=new de,M=new de,T=new de,A=new rt,y=new rt;function v(k,w,R){p.fromBufferAttribute(r,k),_.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,k),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,R),_.sub(p),m.sub(p),M.sub(S),T.sub(S);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(V),y.copy(m).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(V),d[k].add(A),d[w].add(A),d[R].add(A),x[k].add(y),x[w].add(y),x[R].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let k=0,w=U.length;k<w;++k){const R=U[k],V=R.start,J=R.count;for(let ot=V,ht=V+J;ot<ht;ot+=3)v(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const N=new rt,D=new rt,P=new rt,L=new rt;function z(k){P.fromBufferAttribute(c,k),L.copy(P);const w=d[k];N.copy(w),N.sub(P.multiplyScalar(P.dot(w))).normalize(),D.crossVectors(L,w);const V=D.dot(x[k])<0?-1:1;h.setXYZW(k,N.x,N.y,N.z,V)}for(let k=0,w=U.length;k<w;++k){const R=U[k],V=R.start,J=R.count;for(let ot=V,ht=V+J;ot<ht;ot+=3)z(e.getX(ot+0)),z(e.getX(ot+1)),z(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const c=new rt,f=new rt,h=new rt,d=new rt,x=new rt,p=new rt,_=new rt,m=new rt;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),_.subVectors(h,f),m.subVectors(c,f),_.cross(m),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),d.add(_),x.add(_),p.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,x.x,x.y,x.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,M=i.count;S<M;S+=3)c.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,f),m.subVectors(c,f),_.cross(m),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,x){const p=d.array,_=d.itemSize,m=d.normalized,S=new p.constructor(x.length*_);let M=0,T=0;for(let A=0,y=x.length;A<y;A++){d.isInterleavedBufferAttribute?M=x[A]*d.data.stride+d.offset:M=x[A]*_;for(let v=0;v<_;v++)S[T++]=p[M++]}return new Ji(S,_,m)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new hi,r=this.index.array,c=this.attributes;for(const d in c){const x=c[d],p=e(x,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const x=[],p=f[d];for(let _=0,m=p.length;_<m;_++){const S=p[_],M=e(S,r);x.push(M)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const p in x)x[p]!==void 0&&(e[p]=x[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const p=r[x];e.data.attributes[x]=p.toJSON(e.data)}const c={};let f=!1;for(const x in this.morphAttributes){const p=this.morphAttributes[x],_=[];for(let m=0,S=p.length;m<S;m++){const M=p[m];_.push(M.toJSON(e.data))}_.length>0&&(c[x]=_,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const c=e.attributes;for(const p in c){const _=c[p];this.setAttribute(p,_.clone(i))}const f=e.morphAttributes;for(const p in f){const _=[],m=f[p];for(let S=0,M=m.length;S<M;S++)_.push(m[S].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const N_=new on,ks=new Wp,ou=new Pu,L_=new rt,lu=new rt,cu=new rt,uu=new rt,zd=new rt,fu=new rt,O_=new rt,hu=new rt;class Ua extends Rn{constructor(e=new hi,i=new Pv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){fu.set(0,0,0);for(let x=0,p=f.length;x<p;x++){const _=d[x],m=f[x];_!==0&&(zd.fromBufferAttribute(m,e),h?fu.addScaledVector(zd,_):fu.addScaledVector(zd.sub(i),_))}i.add(fu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ou.copy(r.boundingSphere),ou.applyMatrix4(f),ks.copy(e.ray).recast(e.near),!(ou.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ou,L_)===null||ks.origin.distanceToSquared(L_)>(e.far-e.near)**2))&&(N_.copy(f).invert(),ks.copy(e.ray).applyMatrix4(N_),!(r.boundingBox!==null&&ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,p=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],U=Math.max(y.start,M.start),N=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=U,P=N;D<P;D+=3){const L=d.getX(D),z=d.getX(D+1),k=d.getX(D+2);c=du(this,v,e,r,p,_,m,L,z,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const U=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);c=du(this,h,e,r,p,_,m,U,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],U=Math.max(y.start,M.start),N=Math.min(x.count,Math.min(y.start+y.count,M.start+M.count));for(let D=U,P=N;D<P;D+=3){const L=D,z=D+1,k=D+2;c=du(this,v,e,r,p,_,m,L,z,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,M.start),A=Math.min(x.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const U=y,N=y+1,D=y+2;c=du(this,h,e,r,p,_,m,U,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}}}function nE(o,e,i,r,c,f,h,d){let x;if(e.side===ti?x=r.intersectTriangle(h,f,c,!0,d):x=r.intersectTriangle(c,f,h,e.side===gs,d),x===null)return null;hu.copy(d),hu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(hu);return p<i.near||p>i.far?null:{distance:p,point:hu.clone(),object:o}}function du(o,e,i,r,c,f,h,d,x,p){o.getVertexPosition(d,lu),o.getVertexPosition(x,cu),o.getVertexPosition(p,uu);const _=nE(o,e,i,r,lu,cu,uu,O_);if(_){const m=new rt;zi.getBarycoord(O_,lu,cu,uu,m),c&&(_.uv=zi.getInterpolatedAttribute(c,d,x,p,m,new de)),f&&(_.uv1=zi.getInterpolatedAttribute(f,d,x,p,m,new de)),h&&(_.normal=zi.getInterpolatedAttribute(h,d,x,p,m,new rt),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:x,c:p,normal:new rt,materialIndex:0};zi.getNormal(lu,cu,uu,S.normal),_.face=S,_.barycoord=m}return _}class po extends hi{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const x=[],p=[],_=[],m=[];let S=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,c,h,2),T("x","z","y",1,-1,e,r,-i,c,h,3),T("x","y","z",1,-1,e,i,r,c,f,4),T("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(x),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(_,3)),this.setAttribute("uv",new gn(m,2));function T(A,y,v,U,N,D,P,L,z,k,w){const R=D/z,V=P/k,J=D/2,ot=P/2,ht=L/2,Y=z+1,G=k+1;let K=0,W=0;const dt=new rt;for(let xt=0;xt<G;xt++){const It=xt*V-ot;for(let Zt=0;Zt<Y;Zt++){const ve=Zt*R-J;dt[A]=ve*U,dt[y]=It*N,dt[v]=ht,p.push(dt.x,dt.y,dt.z),dt[A]=0,dt[y]=0,dt[v]=L>0?1:-1,_.push(dt.x,dt.y,dt.z),m.push(Zt/z),m.push(1-xt/k),K+=1}}for(let xt=0;xt<k;xt++)for(let It=0;It<z;It++){const Zt=S+It+Y*xt,ve=S+It+Y*(xt+1),B=S+(It+1)+Y*(xt+1),pt=S+(It+1)+Y*xt;x.push(Zt,ve,pt),x.push(ve,B,pt),W+=6}d.addGroup(M,W,w),M+=W,S+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const c in r)e[c]=r[c]}return e}function iE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Bv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const aE={clone:uo,merge:kn};var sE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Na extends ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sE,this.fragmentShader=rE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=iE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Fv extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new rt,P_=new de,z_=new de;class Ti extends Fv{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(Tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,i){return this.getViewBounds(e,P_,z_),i.subVectors(z_,P_)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Tu*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,p=h.fullHeight;f+=h.offsetX*c/x,i-=h.offsetY*r/p,c*=h.width/x,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Jr=-90,$r=1;class oE extends Rn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ti(Jr,$r,e,i);c.layers=this.layers,this.add(c);const f=new Ti(Jr,$r,e,i);f.layers=this.layers,this.add(f);const h=new Ti(Jr,$r,e,i);h.layers=this.layers,this.add(h);const d=new Ti(Jr,$r,e,i);d.layers=this.layers,this.add(d);const x=new Ti(Jr,$r,e,i);x.layers=this.layers,this.add(x);const p=new Ti(Jr,$r,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,x]=i;for(const p of i)this.remove(p);if(e===Qi)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Cu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,p,_]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,x),e.setRenderTarget(r,4,c),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,c),e.render(i,_),e.setRenderTarget(m,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Hv extends Yn{constructor(e=[],i=oo,r,c,f,h,d,x,p,_){super(e,i,r,c,f,h,d,x,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lE extends tr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Hv(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new po(5,5,5),f=new Na({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:wa});f.uniforms.tEquirect.value=i;const h=new Ua(c,f),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Ai),new oE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class ml extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cE={type:"move"};class Id{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ml,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ml,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ml,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,x=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),v=this._getHandJoint(p,A);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const _=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=_.position.distanceTo(m.position),M=.02,T=.005;p.inputState.pinching&&S>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(cE)))}return d!==null&&(d.visible=c!==null),x!==null&&(x.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ml;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class uE extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class fE extends Yn{constructor(e=null,i=1,r=1,c,f,h,d,x,p=fi,_=fi,m,S){super(null,h,d,x,p,_,c,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bd=new rt,hE=new rt,dE=new xe;class ds{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Bd.subVectors(r,i).cross(hE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Bd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||dE.getNormalMatrix(e),c=this.coplanarPoint(Bd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ys=new Pu,pE=new de(.5,.5),pu=new rt;class jp{constructor(e=new ds,i=new ds,r=new ds,c=new ds,f=new ds,h=new ds){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Qi,r=!1){const c=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],p=f[3],_=f[4],m=f[5],S=f[6],M=f[7],T=f[8],A=f[9],y=f[10],v=f[11],U=f[12],N=f[13],D=f[14],P=f[15];if(c[0].setComponents(p-h,M-_,v-T,P-U).normalize(),c[1].setComponents(p+h,M+_,v+T,P+U).normalize(),c[2].setComponents(p+d,M+m,v+A,P+N).normalize(),c[3].setComponents(p-d,M-m,v-A,P-N).normalize(),r)c[4].setComponents(x,S,y,D).normalize(),c[5].setComponents(p-x,M-S,v-y,P-D).normalize();else if(c[4].setComponents(p-x,M-S,v-y,P-D).normalize(),i===Qi)c[5].setComponents(p+x,M+S,v+y,P+D).normalize();else if(i===Cu)c[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);const i=pE.distanceTo(e.center);return Ys.radius=.7071067811865476+i,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(pu.x=c.normal.x>0?e.max.x:e.min.x,pu.y=c.normal.y>0?e.max.y:e.min.y,pu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gv extends ho{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Du=new rt,Uu=new rt,I_=new on,dl=new Wp,mu=new Pu,Fd=new rt,B_=new rt;class mE extends Rn{constructor(e=new hi,i=new Gv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Du.fromBufferAttribute(i,c-1),Uu.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Du.distanceTo(Uu);e.setAttribute("lineDistance",new gn(r,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),mu.copy(r.boundingSphere),mu.applyMatrix4(c),mu.radius+=f,e.ray.intersectsSphere(mu)===!1)return;I_.copy(c).invert(),dl.copy(e.ray).applyMatrix4(I_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,p=this.isLineSegments?2:1,_=r.index,S=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=p){const v=_.getX(A),U=_.getX(A+1),N=xu(this,e,dl,x,v,U,A);N&&i.push(N)}if(this.isLineLoop){const A=_.getX(T-1),y=_.getX(M),v=xu(this,e,dl,x,A,y,T-1);v&&i.push(v)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=p){const v=xu(this,e,dl,x,A,A+1,A);v&&i.push(v)}if(this.isLineLoop){const A=xu(this,e,dl,x,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function xu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Du.fromBufferAttribute(d,c),Uu.fromBufferAttribute(d,f),i.distanceSqToSegment(Du,Uu,Fd,B_)>r)return;Fd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Fd);if(!(p<e.near||p>e.far))return{distance:p,point:B_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const F_=new rt,H_=new rt;class xE extends mE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)F_.fromBufferAttribute(i,c),H_.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+F_.distanceTo(H_);e.setAttribute("lineDistance",new gn(r,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vv extends Yn{constructor(e,i,r=Js,c,f,h,d=fi,x=fi,p,_=vl,m=1){if(_!==vl&&_!==Sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,c,f,h,d,x,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Xv extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nu extends hi{constructor(e=1,i=1,r=4,c=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:c,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),c=Math.max(3,Math.floor(c)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],p=[],_=i/2,m=Math.PI/2*e,S=i,M=2*m+S,T=r*2+f,A=c+1,y=new rt,v=new rt;for(let U=0;U<=T;U++){let N=0,D=0,P=0,L=0;if(U<=r){const w=U/r,R=w*Math.PI/2;D=-_-e*Math.cos(R),P=e*Math.sin(R),L=-e*Math.cos(R),N=w*m}else if(U<=r+f){const w=(U-r)/f;D=-_+w*i,P=e,L=0,N=m+w*S}else{const w=(U-r-f)/r,R=w*Math.PI/2;D=_+e*Math.sin(R),P=e*Math.cos(R),L=e*Math.sin(R),N=m+S+w*m}const z=Math.max(0,Math.min(1,N/M));let k=0;U===0?k=.5/c:U===T&&(k=-.5/c);for(let w=0;w<=c;w++){const R=w/c,V=R*Math.PI*2,J=Math.sin(V),ot=Math.cos(V);v.x=-P*ot,v.y=D,v.z=P*J,d.push(v.x,v.y,v.z),y.set(-P*ot,L,P*J),y.normalize(),x.push(y.x,y.y,y.z),p.push(R+k,z)}if(U>0){const w=(U-1)*A;for(let R=0;R<c;R++){const V=w+R,J=w+R+1,ot=U*A+R,ht=U*A+R+1;h.push(V,J,ot),h.push(J,ht,ot)}}}this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Lu extends hi{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const p=this;c=Math.floor(c),f=Math.floor(f);const _=[],m=[],S=[],M=[];let T=0;const A=[],y=r/2;let v=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(M,2));function U(){const D=new rt,P=new rt;let L=0;const z=(i-e)/r;for(let k=0;k<=f;k++){const w=[],R=k/f,V=R*(i-e)+e;for(let J=0;J<=c;J++){const ot=J/c,ht=ot*x+d,Y=Math.sin(ht),G=Math.cos(ht);P.x=V*Y,P.y=-R*r+y,P.z=V*G,m.push(P.x,P.y,P.z),D.set(Y,z,G).normalize(),S.push(D.x,D.y,D.z),M.push(ot,1-R),w.push(T++)}A.push(w)}for(let k=0;k<c;k++)for(let w=0;w<f;w++){const R=A[w][k],V=A[w+1][k],J=A[w+1][k+1],ot=A[w][k+1];(e>0||w!==0)&&(_.push(R,V,ot),L+=3),(i>0||w!==f-1)&&(_.push(V,J,ot),L+=3)}p.addGroup(v,L,0),v+=L}function N(D){const P=T,L=new de,z=new rt;let k=0;const w=D===!0?e:i,R=D===!0?1:-1;for(let J=1;J<=c;J++)m.push(0,y*R,0),S.push(0,R,0),M.push(.5,.5),T++;const V=T;for(let J=0;J<=c;J++){const ht=J/c*x+d,Y=Math.cos(ht),G=Math.sin(ht);z.x=w*G,z.y=y*R,z.z=w*Y,m.push(z.x,z.y,z.z),S.push(0,R,0),L.x=Y*.5+.5,L.y=G*.5*R+.5,M.push(L.x,L.y),T++}for(let J=0;J<c;J++){const ot=P+J,ht=V+J;D===!0?_.push(ht,ht+1,ot):_.push(ht+1,ht,ot),k+=3}p.addGroup(v,k,D===!0?1:2),v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class El extends hi{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(c),p=d+1,_=x+1,m=e/d,S=i/x,M=[],T=[],A=[],y=[];for(let v=0;v<_;v++){const U=v*S-h;for(let N=0;N<p;N++){const D=N*m-f;T.push(D,-U,0),A.push(0,0,1),y.push(N/d),y.push(1-v/x)}}for(let v=0;v<x;v++)for(let U=0;U<d;U++){const N=U+p*v,D=U+p*(v+1),P=U+1+p*(v+1),L=U+1+p*v;M.push(N,D,L),M.push(D,P,L)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zp extends hi{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let p=0;const _=[],m=new rt,S=new rt,M=[],T=[],A=[],y=[];for(let v=0;v<=r;v++){const U=[],N=v/r;let D=0;v===0&&h===0?D=.5/i:v===r&&x===Math.PI&&(D=-.5/i);for(let P=0;P<=i;P++){const L=P/i;m.x=-e*Math.cos(c+L*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(c+L*f)*Math.sin(h+N*d),T.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),y.push(L+D,1-N),U.push(p++)}_.push(U)}for(let v=0;v<r;v++)for(let U=0;U<i;U++){const N=_[v][U+1],D=_[v][U],P=_[v+1][U],L=_[v+1][U+1];(v!==0||h>0)&&M.push(N,D,L),(v!==r-1||x<Math.PI)&&M.push(D,P,L)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gE extends ho{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wv,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _E extends ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ab,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vE extends ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kv extends Rn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class SE extends kv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Hd=new on,G_=new rt,V_=new rt;class yE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jp,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;G_.setFromMatrixPosition(e.matrixWorld),i.position.copy(G_),V_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(V_),i.updateMatrixWorld(),Hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yv extends Fv{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,x=c-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=_*this.view.offsetY,x=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ME extends yE{constructor(){super(new Yv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bE extends kv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new ME}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class EE extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class X_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Te(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class TE extends xE{constructor(e=10,i=10,r=4473924,c=8947848){r=new Ce(r),c=new Ce(c);const f=i/2,h=e/i,d=e/2,x=[],p=[];for(let S=0,M=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const A=S===f?r:c;A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3}const _=new hi;_.setAttribute("position",new gn(x,3)),_.setAttribute("color",new gn(p,3));const m=new Gv({vertexColors:!0,toneMapped:!1});super(_,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class AE extends er{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){he("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function k_(o,e,i,r){const c=RE(r);switch(i){case Av:return o*e;case Cv:return o*e/c.components*c.byteLength;case Vp:return o*e/c.components*c.byteLength;case Xp:return o*e*2/c.components*c.byteLength;case kp:return o*e*2/c.components*c.byteLength;case Rv:return o*e*3/c.components*c.byteLength;case Ii:return o*e*4/c.components*c.byteLength;case Yp:return o*e*4/c.components*c.byteLength;case yu:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:case cp:return Math.max(o,16)*Math.max(e,8)/4;case rp:case lp:return Math.max(o,8)*Math.max(e,8)/2;case up:case fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case _p:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Rp:case Cp:case wp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function RE(o){switch(o){case $i:case Mv:return{byteLength:1,components:1};case gl:case bv:case fo:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Js:case Fp:case Ca:return{byteLength:4,components:1};case Ev:case Tv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);function qv(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function CE(o){const e=new WeakMap;function i(d,x){const p=d.array,_=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,p,_),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,x,p){const _=x.array,m=x.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,_);else{m.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<m.length;M++){const T=m[S],A=m[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let M=0,T=m.length;M<T;M++){const A=m[M];o.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,x));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,x),p.version=d.version}}return{get:c,remove:f,update:h}}var wE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DE=`#ifdef USE_ALPHAHASH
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
#endif`,UE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PE=`#ifdef USE_AOMAP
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
#endif`,zE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IE=`#ifdef USE_BATCHING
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
#endif`,BE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VE=`#ifdef USE_IRIDESCENCE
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
#endif`,XE=`#ifdef USE_BUMPMAP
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,JE=`#define PI 3.141592653589793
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
} // validated`,$E=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t3=`vec3 transformedNormal = objectNormal;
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
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s3="gl_FragColor = linearToOutputTexel( gl_FragColor );",r3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o3=`#ifdef USE_ENVMAP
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
#endif`,l3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,c3=`#ifdef USE_ENVMAP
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
#endif`,u3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f3=`#ifdef USE_ENVMAP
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
#endif`,h3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x3=`#ifdef USE_GRADIENTMAP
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
}`,g3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S3=`uniform bool receiveShadow;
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
#endif`,y3=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,M3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A3=`PhysicalMaterial material;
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
#endif`,R3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,C3=`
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
#endif`,w3=`#if defined( RE_IndirectDiffuse )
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
#endif`,D3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B3=`#if defined( USE_POINTS_UV )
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
#endif`,F3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k3=`#ifdef USE_MORPHTARGETS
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
#endif`,Y3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q3=`#ifdef USE_NORMALMAP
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
#endif`,J3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,W1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,tT=`#define TOON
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
}`,eT=`#define TOON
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
}`,nT=`uniform float size;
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
}`,iT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,sT=`uniform vec3 color;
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
}`,rT=`uniform float rotation;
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
}`,oT=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:wE,alphahash_pars_fragment:DE,alphamap_fragment:UE,alphamap_pars_fragment:NE,alphatest_fragment:LE,alphatest_pars_fragment:OE,aomap_fragment:PE,aomap_pars_fragment:zE,batching_pars_vertex:IE,batching_vertex:BE,begin_vertex:FE,beginnormal_vertex:HE,bsdfs:GE,iridescence_fragment:VE,bumpmap_pars_fragment:XE,clipping_planes_fragment:kE,clipping_planes_pars_fragment:YE,clipping_planes_pars_vertex:qE,clipping_planes_vertex:WE,color_fragment:jE,color_pars_fragment:ZE,color_pars_vertex:KE,color_vertex:QE,common:JE,cube_uv_reflection_fragment:$E,defaultnormal_vertex:t3,displacementmap_pars_vertex:e3,displacementmap_vertex:n3,emissivemap_fragment:i3,emissivemap_pars_fragment:a3,colorspace_fragment:s3,colorspace_pars_fragment:r3,envmap_fragment:o3,envmap_common_pars_fragment:l3,envmap_pars_fragment:c3,envmap_pars_vertex:u3,envmap_physical_pars_fragment:y3,envmap_vertex:f3,fog_vertex:h3,fog_pars_vertex:d3,fog_fragment:p3,fog_pars_fragment:m3,gradientmap_pars_fragment:x3,lightmap_pars_fragment:g3,lights_lambert_fragment:_3,lights_lambert_pars_fragment:v3,lights_pars_begin:S3,lights_toon_fragment:M3,lights_toon_pars_fragment:b3,lights_phong_fragment:E3,lights_phong_pars_fragment:T3,lights_physical_fragment:A3,lights_physical_pars_fragment:R3,lights_fragment_begin:C3,lights_fragment_maps:w3,lights_fragment_end:D3,logdepthbuf_fragment:U3,logdepthbuf_pars_fragment:N3,logdepthbuf_pars_vertex:L3,logdepthbuf_vertex:O3,map_fragment:P3,map_pars_fragment:z3,map_particle_fragment:I3,map_particle_pars_fragment:B3,metalnessmap_fragment:F3,metalnessmap_pars_fragment:H3,morphinstance_vertex:G3,morphcolor_vertex:V3,morphnormal_vertex:X3,morphtarget_pars_vertex:k3,morphtarget_vertex:Y3,normal_fragment_begin:q3,normal_fragment_maps:W3,normal_pars_fragment:j3,normal_pars_vertex:Z3,normal_vertex:K3,normalmap_pars_fragment:Q3,clearcoat_normal_fragment_begin:J3,clearcoat_normal_fragment_maps:$3,clearcoat_pars_fragment:t1,iridescence_pars_fragment:e1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:a1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:o1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:h1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:x1,skinnormal_vertex:g1,specularmap_fragment:_1,specularmap_pars_fragment:v1,tonemapping_fragment:S1,tonemapping_pars_fragment:y1,transmission_fragment:M1,transmission_pars_fragment:b1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:w1,backgroundCube_vert:D1,backgroundCube_frag:U1,cube_vert:N1,cube_frag:L1,depth_vert:O1,depth_frag:P1,distanceRGBA_vert:z1,distanceRGBA_frag:I1,equirect_vert:B1,equirect_frag:F1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:X1,meshlambert_vert:k1,meshlambert_frag:Y1,meshmatcap_vert:q1,meshmatcap_frag:W1,meshnormal_vert:j1,meshnormal_frag:Z1,meshphong_vert:K1,meshphong_frag:Q1,meshphysical_vert:J1,meshphysical_frag:$1,meshtoon_vert:tT,meshtoon_frag:eT,points_vert:nT,points_frag:iT,shadow_vert:aT,shadow_frag:sT,sprite_vert:rT,sprite_frag:oT},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ki={basic:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:kn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:kn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:kn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:kn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:kn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:kn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:kn([zt.common,zt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:kn([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ki.physical={uniforms:kn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const gu={r:0,b:0,g:0},qs=new ta,lT=new on;function cT(o,e,i,r,c,f,h){const d=new Ce(0);let x=f===!0?0:1,p,_,m=null,S=0,M=null;function T(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const P=T(N);P===null?v(d,x):P&&P.isColor&&(v(P,1),D=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const P=T(D);P&&(P.isCubeTexture||P.mapping===Ou)?(_===void 0&&(_=new Ua(new po(1,1,1),new Na({name:"BackgroundCubeMaterial",uniforms:uo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(L,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(_)),qs.copy(D.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(lT.makeRotationFromEuler(qs)),_.material.toneMapped=Oe.getTransfer(P.colorSpace)!==Ye,(m!==P||S!==P.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=P,S=P.version,M=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(p===void 0&&(p=new Ua(new El(2,2),new Na({name:"BackgroundMaterial",uniforms:uo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(p)),p.material.uniforms.t2D.value=P,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(P.colorSpace)!==Ye,P.matrixAutoUpdate===!0&&P.updateMatrix(),p.material.uniforms.uvTransform.value.copy(P.matrix),(m!==P||S!==P.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,m=P,S=P.version,M=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function v(N,D){N.getRGB(gu,Bv(o)),r.buffers.color.setClear(gu.r,gu.g,gu.b,D,h)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),x=D,v(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(N){x=N,v(d,x)},render:A,addToRenderList:y,dispose:U}}function uT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=S(null);let f=c,h=!1;function d(R,V,J,ot,ht){let Y=!1;const G=m(ot,J,V);f!==G&&(f=G,p(f.object)),Y=M(R,ot,J,ht),Y&&T(R,ot,J,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,D(R,V,J,ot),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function x(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function m(R,V,J){const ot=J.wireframe===!0;let ht=r[R.id];ht===void 0&&(ht={},r[R.id]=ht);let Y=ht[V.id];Y===void 0&&(Y={},ht[V.id]=Y);let G=Y[ot];return G===void 0&&(G=S(x()),Y[ot]=G),G}function S(R){const V=[],J=[],ot=[];for(let ht=0;ht<i;ht++)V[ht]=0,J[ht]=0,ot[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:ot,object:R,attributes:{},index:null}}function M(R,V,J,ot){const ht=f.attributes,Y=V.attributes;let G=0;const K=J.getAttributes();for(const W in K)if(K[W].location>=0){const xt=ht[W];let It=Y[W];if(It===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(It=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(It=R.instanceColor)),xt===void 0||xt.attribute!==It||It&&xt.data!==It.data)return!0;G++}return f.attributesNum!==G||f.index!==ot}function T(R,V,J,ot){const ht={},Y=V.attributes;let G=0;const K=J.getAttributes();for(const W in K)if(K[W].location>=0){let xt=Y[W];xt===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(xt=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(xt=R.instanceColor));const It={};It.attribute=xt,xt&&xt.data&&(It.data=xt.data),ht[W]=It,G++}f.attributes=ht,f.attributesNum=G,f.index=ot}function A(){const R=f.newAttributes;for(let V=0,J=R.length;V<J;V++)R[V]=0}function y(R){v(R,0)}function v(R,V){const J=f.newAttributes,ot=f.enabledAttributes,ht=f.attributeDivisors;J[R]=1,ot[R]===0&&(o.enableVertexAttribArray(R),ot[R]=1),ht[R]!==V&&(o.vertexAttribDivisor(R,V),ht[R]=V)}function U(){const R=f.newAttributes,V=f.enabledAttributes;for(let J=0,ot=V.length;J<ot;J++)V[J]!==R[J]&&(o.disableVertexAttribArray(J),V[J]=0)}function N(R,V,J,ot,ht,Y,G){G===!0?o.vertexAttribIPointer(R,V,J,ht,Y):o.vertexAttribPointer(R,V,J,ot,ht,Y)}function D(R,V,J,ot){A();const ht=ot.attributes,Y=J.getAttributes(),G=V.defaultAttributeValues;for(const K in Y){const W=Y[K];if(W.location>=0){let dt=ht[K];if(dt===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor)),dt!==void 0){const xt=dt.normalized,It=dt.itemSize,Zt=e.get(dt);if(Zt===void 0)continue;const ve=Zt.buffer,B=Zt.type,pt=Zt.bytesPerElement,et=B===o.INT||B===o.UNSIGNED_INT||dt.gpuType===Fp;if(dt.isInterleavedBufferAttribute){const at=dt.data,Mt=at.stride,Pt=dt.offset;if(at.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)v(W.location+Rt,at.meshPerAttribute);R.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)y(W.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let Rt=0;Rt<W.locationSize;Rt++)N(W.location+Rt,It/W.locationSize,B,xt,Mt*pt,(Pt+It/W.locationSize*Rt)*pt,et)}else{if(dt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)v(W.location+at,dt.meshPerAttribute);R.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let at=0;at<W.locationSize;at++)y(W.location+at);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let at=0;at<W.locationSize;at++)N(W.location+at,It/W.locationSize,B,xt,It*pt,It/W.locationSize*at*pt,et)}}else if(G!==void 0){const xt=G[K];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(W.location,xt);break;case 3:o.vertexAttrib3fv(W.location,xt);break;case 4:o.vertexAttrib4fv(W.location,xt);break;default:o.vertexAttrib1fv(W.location,xt)}}}}U()}function P(){k();for(const R in r){const V=r[R];for(const J in V){const ot=V[J];for(const ht in ot)_(ot[ht].object),delete ot[ht];delete V[J]}delete r[R]}}function L(R){if(r[R.id]===void 0)return;const V=r[R.id];for(const J in V){const ot=V[J];for(const ht in ot)_(ot[ht].object),delete ot[ht];delete V[J]}delete r[R.id]}function z(R){for(const V in r){const J=r[V];if(J[R.id]===void 0)continue;const ot=J[R.id];for(const ht in ot)_(ot[ht].object),delete ot[ht];delete J[R.id]}}function k(){w(),h=!0,f!==c&&(f=c,p(f.object))}function w(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:k,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:y,disableUnusedAttributes:U}}function fT(o,e,i){let r;function c(p){r=p}function f(p,_){o.drawArrays(r,p,_),i.update(_,r,1)}function h(p,_,m){m!==0&&(o.drawArraysInstanced(r,p,_,m),i.update(_,r,m))}function d(p,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,m);let M=0;for(let T=0;T<m;T++)M+=_[T];i.update(M,r,1)}function x(p,_,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<p.length;T++)h(p[T],_[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,_,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=_[A]*S[A];i.update(T,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function hT(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(z){return!(z!==Ii&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const k=z===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==$i&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ca&&!k)}function x(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=x(p);_!==p&&(he("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=T>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:P,maxSamples:L}}function dT(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new ds,d=new xe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||r!==0||c;return c=S,r=m.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=_(m,S,0)},this.setState=function(m,S,M){const T=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,v=o.get(m);if(!c||T===null||T.length===0||f&&!y)f?_(null):p();else{const U=f?0:r,N=U*4;let D=v.clippingState||null;x.value=D,D=_(T,S,N,M);for(let P=0;P!==N;++P)D[P]=i[P];v.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function p(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(m,S,M,T){const A=m!==null?m.length:0;let y=null;if(A!==0){if(y=x.value,T!==!0||y===null){const v=M+A*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<v)&&(y=new Float32Array(v));for(let N=0,D=M;N!==A;++N,D+=4)h.copy(m[N]).applyMatrix4(U,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function pT(o){let e=new WeakMap;function i(h,d){return d===np?h.mapping=oo:d===ip&&(h.mapping=lo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===np||d===ip)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new lE(x.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",c),i(p.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const ms=4,Y_=[.125,.215,.35,.446,.526,.582],Ks=20,mT=256,pl=new Yv,q_=new Ce;let Gd=null,Vd=0,Xd=0,kd=!1;const xT=new rt;class W_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=xT}=f;Gd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,c,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Gd,Vd,Xd),this._renderer.xr.enabled=kd,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:fo,format:Ii,colorSpace:co,depthBuffer:!1},c=j_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gT(f)),this._blurMaterial=vT(f,e,i),this._ggxMaterial=_T(f,e,i)}return c}_compileMaterial(e){const i=new Ua(new hi,e);this._renderer.compile(i,pl)}_sceneToCubeUV(e,i,r,c,f){const x=new Ti(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(q_),m.toneMapping=xs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(c),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ua(new po,new Pv({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let v=!1;const U=e.background;U?U.isColor&&(y.color.copy(U),e.background=null,v=!0):(y.color.copy(q_),v=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+_[N],f.y,f.z)):D===1?(x.up.set(0,0,p[N]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+_[N],f.z)):(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+_[N]));const P=this._cubeSize;to(c,D*P,N>2?P:0,P,P),m.setRenderTarget(c),v&&m.render(A,x),m.render(e,x)}m.toneMapping=M,m.autoClear=S,e.background=U}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===oo||e.mapping===lo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=K_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z_());const f=c?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;to(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,pl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const c=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,p=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-_*_),S=.05+p*.95,M=m*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-ms?r-T+ms:0),v=4*(this._cubeSize-A);x.envMap.value=e.texture,x.roughness.value=M,x.mipInt.value=T-i,to(f,y,v,3*A,2*A),c.setRenderTarget(f),c.render(d,pl),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,to(e,y,v,3*A,2*A),c.setRenderTarget(e),c.render(d,pl)}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const x=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const _=3,m=this._lodMeshes[c];m.material=p;const S=p.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ks-1),A=f/T,y=isFinite(f)?1+Math.floor(_*A):Ks;y>Ks&&he(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ks}`);const v=[];let U=0;for(let z=0;z<Ks;++z){const k=z/A,w=Math.exp(-k*k/2);v.push(w),z===0?U+=w:z<y&&(U+=2*w)}for(let z=0;z<v.length;z++)v[z]=v[z]/U;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=T,S.mipInt.value=N-r;const D=this._sizeLods[c],P=3*D*(c>N-ms?c-N+ms:0),L=4*(this._cubeSize-D);to(i,P,L,3*D,2*D),x.setRenderTarget(i),x.render(m,pl)}}function gT(o){const e=[],i=[],r=[];let c=o;const f=o-ms+1+Y_.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);e.push(d);let x=1/d;h>o-ms?x=Y_[h-o+ms-1]:h===0&&(x=0),i.push(x);const p=1/(d-2),_=-p,m=1+p,S=[_,_,m,_,m,m,_,_,m,m,_,m],M=6,T=6,A=3,y=2,v=1,U=new Float32Array(A*T*M),N=new Float32Array(y*T*M),D=new Float32Array(v*T*M);for(let L=0;L<M;L++){const z=L%3*2/3-1,k=L>2?0:-1,w=[z,k,0,z+2/3,k,0,z+2/3,k+1,0,z,k,0,z+2/3,k+1,0,z,k+1,0];U.set(w,A*T*L),N.set(S,y*T*L);const R=[L,L,L,L,L,L];D.set(R,v*T*L)}const P=new hi;P.setAttribute("position",new Ji(U,A)),P.setAttribute("uv",new Ji(N,y)),P.setAttribute("faceIndex",new Ji(D,v)),r.push(new Ua(P,null)),c>ms&&c--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function j_(o,e,i){const r=new tr(o,e,i);return r.texture.mapping=Ou,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function to(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function _T(o,e,i){return new Na({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function vT(o,e,i){const r=new Float32Array(Ks),c=new rt(0,1,0);return new Na({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:zu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function Z_(){return new Na({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function K_(){return new Na({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function ST(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,p=x===np||x===ip,_=x===oo||x===lo;if(p||_){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new W_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new W_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let x=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&x++;return x===p}function f(d){const x=d.target;x.removeEventListener("dispose",f);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function yT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const c=o.getExtension(r);return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&yl("WebGLRenderer: "+r+" extension not supported."),c}}}function MT(o,e,i,r){const c={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete c[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return c[S.id]===!0||(S.addEventListener("dispose",h),c[S.id]=!0,i.memory.geometries++),S}function x(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function p(m){const S=[],M=m.index,T=m.attributes.position;let A=0;if(M!==null){const U=M.array;A=M.version;for(let N=0,D=U.length;N<D;N+=3){const P=U[N+0],L=U[N+1],z=U[N+2];S.push(P,L,L,z,z,P)}}else if(T!==void 0){const U=T.array;A=T.version;for(let N=0,D=U.length/3-1;N<D;N+=3){const P=N+0,L=N+1,z=N+2;S.push(P,L,L,z,z,P)}}else return;const y=new(Uv(S)?Iv:zv)(S,1);y.version=A;const v=f.get(m);v&&e.remove(v),f.set(m,y)}function _(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:x,getWireframeAttribute:_}}function bT(o,e,i){let r;function c(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function p(S,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,S*h,T),i.update(M,r,T))}function _(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,T);let y=0;for(let v=0;v<T;v++)y+=M[v];i.update(y,r,1)}function m(S,M,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)p(S[v]/h,M[v],A[v]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,A,0,T);let v=0;for(let U=0;U<T;U++)v+=M[U]*A[U];i.update(v,r,1)}}this.setMode=c,this.setIndex=d,this.render=x,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function ET(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function TT(o,e,i){const r=new WeakMap,c=new rn;function f(h,d,x){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let P=d.attributes.position.count*D,L=1;P>e.maxTextureSize&&(L=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const z=new Float32Array(P*L*4*m),k=new Nv(z,P,L,m);k.type=Ca,k.needsUpdate=!0;const w=D*4;for(let V=0;V<m;V++){const J=v[V],ot=U[V],ht=N[V],Y=P*L*4*V;for(let G=0;G<J.count;G++){const K=G*w;T===!0&&(c.fromBufferAttribute(J,G),z[Y+K+0]=c.x,z[Y+K+1]=c.y,z[Y+K+2]=c.z,z[Y+K+3]=0),A===!0&&(c.fromBufferAttribute(ot,G),z[Y+K+4]=c.x,z[Y+K+5]=c.y,z[Y+K+6]=c.z,z[Y+K+7]=0),y===!0&&(c.fromBufferAttribute(ht,G),z[Y+K+8]=c.x,z[Y+K+9]=c.y,z[Y+K+10]=c.z,z[Y+K+11]=ht.itemSize===4?c.w:1)}}S={count:m,texture:k,size:new de(P,L)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",A),x.getUniforms().setValue(o,"morphTargetInfluences",p)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function AT(o,e,i,r){let c=new WeakMap;function f(x){const p=r.render.frame,_=x.geometry,m=e.get(x,_);if(c.get(m)!==p&&(e.update(m),c.set(m,p)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),c.get(x)!==p&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),c.set(x,p))),x.isSkinnedMesh){const S=x.skeleton;c.get(S)!==p&&(S.update(),c.set(S,p))}return m}function h(){c=new WeakMap}function d(x){const p=x.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const Wv=new Yn,Q_=new Vv(1,1),jv=new Nv,Zv=new Yb,Kv=new Hv,J_=[],$_=[],tv=new Float32Array(16),ev=new Float32Array(9),nv=new Float32Array(4);function mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=J_[c];if(f===void 0&&(f=new Float32Array(c),J_[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Iu(o,e){let i=$_[e];i===void 0&&(i=new Int32Array(e),$_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function RT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function CT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function wT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function DT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function UT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;nv.set(r),o.uniformMatrix2fv(this.addr,!1,nv),yn(i,r)}}function NT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;ev.set(r),o.uniformMatrix3fv(this.addr,!1,ev),yn(i,r)}}function LT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;tv.set(r),o.uniformMatrix4fv(this.addr,!1,tv),yn(i,r)}}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function BT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function FT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function HT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function GT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function VT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(Q_.compareFunction=Dv,f=Q_):f=Wv,i.setTexture2D(e||f,c)}function XT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||Zv,c)}function kT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||Kv,c)}function YT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||jv,c)}function qT(o){switch(o){case 5126:return RT;case 35664:return CT;case 35665:return wT;case 35666:return DT;case 35674:return UT;case 35675:return NT;case 35676:return LT;case 5124:case 35670:return OT;case 35667:case 35671:return PT;case 35668:case 35672:return zT;case 35669:case 35673:return IT;case 5125:return BT;case 36294:return FT;case 36295:return HT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return VT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return YT}}function WT(o,e){o.uniform1fv(this.addr,e)}function jT(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function ZT(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function KT(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function QT(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function JT(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function $T(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function tA(o,e){o.uniform1iv(this.addr,e)}function eA(o,e){o.uniform2iv(this.addr,e)}function nA(o,e){o.uniform3iv(this.addr,e)}function iA(o,e){o.uniform4iv(this.addr,e)}function aA(o,e){o.uniform1uiv(this.addr,e)}function sA(o,e){o.uniform2uiv(this.addr,e)}function rA(o,e){o.uniform3uiv(this.addr,e)}function oA(o,e){o.uniform4uiv(this.addr,e)}function lA(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||Wv,f[h])}function cA(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||Zv,f[h])}function uA(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||Kv,f[h])}function fA(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||jv,f[h])}function hA(o){switch(o){case 5126:return WT;case 35664:return jT;case 35665:return ZT;case 35666:return KT;case 35674:return QT;case 35675:return JT;case 35676:return $T;case 5124:case 35670:return tA;case 35667:case 35671:return eA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return aA;case 36294:return sA;case 36295:return rA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return fA}}class dA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=qT(i.type)}}class pA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=hA(i.type)}}class mA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const Yd=/(\w+)(\])?(\[|\.)?/g;function iv(o,e){o.seq.push(e),o.map[e.id]=e}function xA(o,e,i){const r=o.name,c=r.length;for(Yd.lastIndex=0;;){const f=Yd.exec(r),h=Yd.lastIndex;let d=f[1];const x=f[2]==="]",p=f[3];if(x&&(d=d|0),p===void 0||p==="["&&h+2===c){iv(i,p===void 0?new dA(d,o,e):new pA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new mA(d),iv(i,m)),i=m}}}class Au{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);xA(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function av(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const gA=37297;let _A=0;function vA(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const sv=new xe;function SA(o){Oe._getMatrix(sv,Oe.workingColorSpace,o);const e=`mat3( ${sv.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Ru:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function rv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+vA(o.getShaderSource(e),d)}else return f}function yA(o,e){const i=SA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function MA(o,e){let i;switch(e){case _b:i="Linear";break;case vb:i="Reinhard";break;case Sb:i="Cineon";break;case yb:i="ACESFilmic";break;case bb:i="AgX";break;case Eb:i="Neutral";break;case Mb:i="Custom";break;default:he("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _u=new rt;function bA(){Oe.getLuminanceCoefficients(_u);const o=_u.x.toFixed(4),e=_u.y.toFixed(4),i=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function TA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function AA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function xl(o){return o!==""}function ov(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(RA,wA)}const CA=new Map;function wA(o,e){let i=_e[e];if(i===void 0){const r=CA.get(e);if(r!==void 0)i=_e[r],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Pp(i)}const DA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cv(o){return o.replace(DA,UA)}function UA(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function uv(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function NA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===vv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===QM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function LA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Ou:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function PA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Sv:e="ENVMAP_BLENDING_MULTIPLY";break;case xb:e="ENVMAP_BLENDING_MIX";break;case gb:e="ENVMAP_BLENDING_ADD";break}return e}function zA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function IA(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=NA(i),p=LA(i),_=OA(i),m=PA(i),S=zA(i),M=EA(i),T=TA(f),A=c.createProgram();let y,v,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),v.length>0&&(v+=`
`)):(y=[uv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),v=[uv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==xs?"#define TONE_MAPPING":"",i.toneMapping!==xs?_e.tonemapping_pars_fragment:"",i.toneMapping!==xs?MA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,yA("linearToOutputTexel",i.outputColorSpace),bA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),h=Pp(h),h=ov(h,i),h=lv(h,i),d=Pp(d),d=ov(d,i),d=lv(d,i),h=cv(h),d=cv(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===__?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===__?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=U+y+h,D=U+v+d,P=av(c,c.VERTEX_SHADER,N),L=av(c,c.FRAGMENT_SHADER,D);c.attachShader(A,P),c.attachShader(A,L),i.index0AttributeName!==void 0?c.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function z(V){if(o.debug.checkShaderErrors){const J=c.getProgramInfoLog(A)||"",ot=c.getShaderInfoLog(P)||"",ht=c.getShaderInfoLog(L)||"",Y=J.trim(),G=ot.trim(),K=ht.trim();let W=!0,dt=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,P,L);else{const xt=rv(c,P,"vertex"),It=rv(c,L,"fragment");un("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Y+`
`+xt+`
`+It)}else Y!==""?he("WebGLProgram: Program Info Log:",Y):(G===""||K==="")&&(dt=!1);dt&&(V.diagnostics={runnable:W,programLog:Y,vertexShader:{log:G,prefix:y},fragmentShader:{log:K,prefix:v}})}c.deleteShader(P),c.deleteShader(L),k=new Au(c,A),w=AA(c,A)}let k;this.getUniforms=function(){return k===void 0&&z(this),k};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=c.getProgramParameter(A,gA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=_A++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=L,this}let BA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new HA(e),i.set(e,r)),r}}class HA{constructor(e){this.id=BA++,this.code=e,this.usedTimes=0}}function GA(o,e,i,r,c,f,h){const d=new Lv,x=new FA,p=new Set,_=[],m=c.logarithmicDepthBuffer,S=c.vertexTextures;let M=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,R,V,J,ot){const ht=J.fog,Y=ot.geometry,G=w.isMeshStandardMaterial?J.environment:null,K=(w.isMeshStandardMaterial?i:e).get(w.envMap||G),W=K&&K.mapping===Ou?K.image.height:null,dt=T[w.type];w.precision!==null&&(M=c.getMaxPrecision(w.precision),M!==w.precision&&he("WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,It=xt!==void 0?xt.length:0;let Zt=0;Y.morphAttributes.position!==void 0&&(Zt=1),Y.morphAttributes.normal!==void 0&&(Zt=2),Y.morphAttributes.color!==void 0&&(Zt=3);let ve,B,pt,et;if(dt){const De=Ki[dt];ve=De.vertexShader,B=De.fragmentShader}else ve=w.vertexShader,B=w.fragmentShader,x.update(w),pt=x.getVertexShaderID(w),et=x.getFragmentShaderID(w);const at=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Pt=ot.isInstancedMesh===!0,Rt=ot.isBatchedMesh===!0,bt=!!w.map,Vt=!!w.matcap,le=!!K,Xe=!!w.aoMap,H=!!w.lightMap,ce=!!w.bumpMap,$t=!!w.normalMap,ee=!!w.displacementMap,Ft=!!w.emissiveMap,Be=!!w.metalnessMap,qt=!!w.roughnessMap,re=w.anisotropy>0,O=w.clearcoat>0,E=w.dispersion>0,it=w.iridescence>0,_t=w.sheen>0,St=w.transmission>0,ft=re&&!!w.anisotropyMap,Xt=O&&!!w.clearcoatMap,Nt=O&&!!w.clearcoatNormalMap,Qt=O&&!!w.clearcoatRoughnessMap,Wt=it&&!!w.iridescenceMap,yt=it&&!!w.iridescenceThicknessMap,Ct=_t&&!!w.sheenColorMap,ne=_t&&!!w.sheenRoughnessMap,te=!!w.specularMap,Ht=!!w.specularColorMap,oe=!!w.specularIntensityMap,F=St&&!!w.transmissionMap,Lt=St&&!!w.thicknessMap,wt=!!w.gradientMap,Dt=!!w.alphaMap,Et=w.alphaTest>0,vt=!!w.alphaHash,kt=!!w.extensions;let ue=xs;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ue=o.toneMapping);const We={shaderID:dt,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:B,defines:w.defines,customVertexShaderID:pt,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&ot._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&ot.instanceColor!==null,instancingMorph:Pt&&ot.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:co,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:Vt,envMap:le,envMapMode:le&&K.mapping,envMapCubeUVHeight:W,aoMap:Xe,lightMap:H,bumpMap:ce,normalMap:$t,displacementMap:S&&ee,emissiveMap:Ft,normalMapObjectSpace:$t&&w.normalMapType===Cb,normalMapTangentSpace:$t&&w.normalMapType===wv,metalnessMap:Be,roughnessMap:qt,anisotropy:re,anisotropyMap:ft,clearcoat:O,clearcoatMap:Xt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Qt,dispersion:E,iridescence:it,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:_t,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:te,specularColorMap:Ht,specularIntensityMap:oe,transmission:St,transmissionMap:F,thicknessMap:Lt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===ao&&w.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Et,alphaHash:vt,combine:w.combine,mapUv:bt&&A(w.map.channel),aoMapUv:Xe&&A(w.aoMap.channel),lightMapUv:H&&A(w.lightMap.channel),bumpMapUv:ce&&A(w.bumpMap.channel),normalMapUv:$t&&A(w.normalMap.channel),displacementMapUv:ee&&A(w.displacementMap.channel),emissiveMapUv:Ft&&A(w.emissiveMap.channel),metalnessMapUv:Be&&A(w.metalnessMap.channel),roughnessMapUv:qt&&A(w.roughnessMap.channel),anisotropyMapUv:ft&&A(w.anisotropyMap.channel),clearcoatMapUv:Xt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&A(w.sheenRoughnessMap.channel),specularMapUv:te&&A(w.specularMap.channel),specularColorMapUv:Ht&&A(w.specularColorMap.channel),specularIntensityMapUv:oe&&A(w.specularIntensityMap.channel),transmissionMapUv:F&&A(w.transmissionMap.channel),thicknessMapUv:Lt&&A(w.thicknessMap.channel),alphaMapUv:Dt&&A(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&($t||re),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!Y.attributes.uv&&(bt||Dt),fog:!!ht,useFog:w.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Mt,skinning:ot.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Zt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===Ye,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===Ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Aa,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:kt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&w.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return We.vertexUv1s=p.has(1),We.vertexUv2s=p.has(2),We.vertexUv3s=p.has(3),p.clear(),We}function v(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const V in w.defines)R.push(V),R.push(w.defines[V]);return w.isRawShaderMaterial===!1&&(U(R,w),N(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function U(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function N(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const R=T[w.type];let V;if(R){const J=Ki[R];V=aE.clone(J.uniforms)}else V=w.uniforms;return V}function P(w,R){let V;for(let J=0,ot=_.length;J<ot;J++){const ht=_[J];if(ht.cacheKey===R){V=ht,++V.usedTimes;break}}return V===void 0&&(V=new IA(o,R,w,f),_.push(V)),V}function L(w){if(--w.usedTimes===0){const R=_.indexOf(w);_[R]=_[_.length-1],_.pop(),w.destroy()}}function z(w){x.remove(w)}function k(){x.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:P,releaseProgram:L,releaseShaderCache:z,programs:_,dispose:k}}function VA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function XA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function fv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function hv(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(m,S,M,T,A,y){let v=o[e];return v===void 0?(v={id:m.id,object:m,geometry:S,material:M,groupOrder:T,renderOrder:m.renderOrder,z:A,group:y},o[e]=v):(v.id=m.id,v.object=m,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=m.renderOrder,v.z=A,v.group=y),e++,v}function d(m,S,M,T,A,y){const v=h(m,S,M,T,A,y);M.transmission>0?r.push(v):M.transparent===!0?c.push(v):i.push(v)}function x(m,S,M,T,A,y){const v=h(m,S,M,T,A,y);M.transmission>0?r.unshift(v):M.transparent===!0?c.unshift(v):i.unshift(v)}function p(m,S){i.length>1&&i.sort(m||XA),r.length>1&&r.sort(S||fv),c.length>1&&c.sort(S||fv)}function _(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:x,finish:_,sort:p}}function kA(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new hv,o.set(r,[h])):c>=f.length?(h=new hv,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function YA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new rt,color:new Ce};break;case"SpotLight":i={position:new rt,direction:new rt,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[e.id]=i,i}}}function qA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let WA=0;function jA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function ZA(o){const e=new YA,i=qA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new rt);const c=new rt,f=new on,h=new on;function d(p){let _=0,m=0,S=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let M=0,T=0,A=0,y=0,v=0,U=0,N=0,D=0,P=0,L=0,z=0;p.sort(jA);for(let w=0,R=p.length;w<R;w++){const V=p[w],J=V.color,ot=V.intensity,ht=V.distance,Y=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=J.r*ot,m+=J.g*ot,S+=J.b*ot;else if(V.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(V.sh.coefficients[G],ot);z++}else if(V.isDirectionalLight){const G=e.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const K=V.shadow,W=i.get(V);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,r.directionalShadow[M]=W,r.directionalShadowMap[M]=Y,r.directionalShadowMatrix[M]=V.shadow.matrix,U++}r.directional[M]=G,M++}else if(V.isSpotLight){const G=e.get(V);G.position.setFromMatrixPosition(V.matrixWorld),G.color.copy(J).multiplyScalar(ot),G.distance=ht,G.coneCos=Math.cos(V.angle),G.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),G.decay=V.decay,r.spot[A]=G;const K=V.shadow;if(V.map&&(r.spotLightMap[P]=V.map,P++,K.updateMatrices(V),V.castShadow&&L++),r.spotLightMatrix[A]=K.matrix,V.castShadow){const W=i.get(V);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,r.spotShadow[A]=W,r.spotShadowMap[A]=Y,D++}A++}else if(V.isRectAreaLight){const G=e.get(V);G.color.copy(J).multiplyScalar(ot),G.halfWidth.set(V.width*.5,0,0),G.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=G,y++}else if(V.isPointLight){const G=e.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),G.distance=V.distance,G.decay=V.decay,V.castShadow){const K=V.shadow,W=i.get(V);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,r.pointShadow[T]=W,r.pointShadowMap[T]=Y,r.pointShadowMatrix[T]=V.shadow.matrix,N++}r.point[T]=G,T++}else if(V.isHemisphereLight){const G=e.get(V);G.skyColor.copy(V.color).multiplyScalar(ot),G.groundColor.copy(V.groundColor).multiplyScalar(ot),r.hemi[v]=G,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=m,r.ambient[2]=S;const k=r.hash;(k.directionalLength!==M||k.pointLength!==T||k.spotLength!==A||k.rectAreaLength!==y||k.hemiLength!==v||k.numDirectionalShadows!==U||k.numPointShadows!==N||k.numSpotShadows!==D||k.numSpotMaps!==P||k.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+P-L,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=z,k.directionalLength=M,k.pointLength=T,k.spotLength=A,k.rectAreaLength=y,k.hemiLength=v,k.numDirectionalShadows=U,k.numPointShadows=N,k.numSpotShadows=D,k.numSpotMaps=P,k.numLightProbes=z,r.version=WA++)}function x(p,_){let m=0,S=0,M=0,T=0,A=0;const y=_.matrixWorldInverse;for(let v=0,U=p.length;v<U;v++){const N=p[v];if(N.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),m++}else if(N.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),S++}else if(N.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:x,state:r}}function dv(o){const e=new ZA(o),i=[],r=[];function c(_){p.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function x(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:p,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function KA(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new dv(o),e.set(c,[d])):f>=h.length?(d=new dv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const QA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JA=`uniform sampler2D shadow_pass;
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
}`;function $A(o,e,i){let r=new jp;const c=new de,f=new de,h=new rn,d=new _E({depthPacking:Rb}),x=new vE,p={},_=i.maxTextureSize,m={[gs]:ti,[ti]:gs,[Aa]:Aa},S=new Na({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:QA,fragmentShader:JA}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new hi;T.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Ua(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vv;let v=this.type;this.render=function(L,z,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),J=o.state;J.setBlending(wa),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ot=v!==ba&&this.type===ba,ht=v===ba&&this.type!==ba;for(let Y=0,G=L.length;Y<G;Y++){const K=L[Y],W=K.shadow;if(W===void 0){he("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;c.copy(W.mapSize);const dt=W.getFrameExtents();if(c.multiply(dt),f.copy(W.mapSize),(c.x>_||c.y>_)&&(c.x>_&&(f.x=Math.floor(_/dt.x),c.x=f.x*dt.x,W.mapSize.x=f.x),c.y>_&&(f.y=Math.floor(_/dt.y),c.y=f.y*dt.y,W.mapSize.y=f.y)),W.map===null||ot===!0||ht===!0){const It=this.type!==ba?{minFilter:fi,magFilter:fi}:{};W.map!==null&&W.map.dispose(),W.map=new tr(c.x,c.y,It),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const xt=W.getViewportCount();for(let It=0;It<xt;It++){const Zt=W.getViewport(It);h.set(f.x*Zt.x,f.y*Zt.y,f.x*Zt.z,f.y*Zt.w),J.viewport(h),W.updateMatrices(K,It),r=W.getFrustum(),D(z,k,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===ba&&U(W,k),W.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,V)};function U(L,z){const k=e.update(A);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,M.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new tr(c.x,c.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(z,null,k,S,A,null),M.uniforms.shadow_pass.value=L.mapPass.texture,M.uniforms.resolution.value=L.mapSize,M.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(z,null,k,M,A,null)}function N(L,z,k,w){let R=null;const V=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)R=V;else if(R=k.isPointLight===!0?x:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const J=R.uuid,ot=z.uuid;let ht=p[J];ht===void 0&&(ht={},p[J]=ht);let Y=ht[ot];Y===void 0&&(Y=R.clone(),ht[ot]=Y,z.addEventListener("dispose",P)),R=Y}if(R.visible=z.visible,R.wireframe=z.wireframe,w===ba?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:m[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,k.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const J=o.properties.get(R);J.light=k}return R}function D(L,z,k,w,R){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===ba)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const ot=e.update(L),ht=L.material;if(Array.isArray(ht)){const Y=ot.groups;for(let G=0,K=Y.length;G<K;G++){const W=Y[G],dt=ht[W.materialIndex];if(dt&&dt.visible){const xt=N(L,dt,w,R);L.onBeforeShadow(o,L,z,k,ot,xt,W),o.renderBufferDirect(k,null,ot,xt,L,W),L.onAfterShadow(o,L,z,k,ot,xt,W)}}}else if(ht.visible){const Y=N(L,ht,w,R);L.onBeforeShadow(o,L,z,k,ot,Y,null),o.renderBufferDirect(k,null,ot,Y,L,null),L.onAfterShadow(o,L,z,k,ot,Y,null)}}const J=L.children;for(let ot=0,ht=J.length;ot<ht;ot++)D(J[ot],z,k,w,R)}function P(L){L.target.removeEventListener("dispose",P);for(const k in p){const w=p[k],R=L.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const t2={[Zd]:Kd,[Qd]:tp,[Jd]:ep,[ro]:$d,[Kd]:Zd,[tp]:Qd,[ep]:Jd,[$d]:ro};function e2(o,e){function i(){let F=!1;const Lt=new rn;let wt=null;const Dt=new rn(0,0,0,0);return{setMask:function(Et){wt!==Et&&!F&&(o.colorMask(Et,Et,Et,Et),wt=Et)},setLocked:function(Et){F=Et},setClear:function(Et,vt,kt,ue,We){We===!0&&(Et*=ue,vt*=ue,kt*=ue),Lt.set(Et,vt,kt,ue),Dt.equals(Lt)===!1&&(o.clearColor(Et,vt,kt,ue),Dt.copy(Lt))},reset:function(){F=!1,wt=null,Dt.set(-1,0,0,0)}}}function r(){let F=!1,Lt=!1,wt=null,Dt=null,Et=null;return{setReversed:function(vt){if(Lt!==vt){const kt=e.get("EXT_clip_control");vt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Lt=vt;const ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(vt){vt?at(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(vt){wt!==vt&&!F&&(o.depthMask(vt),wt=vt)},setFunc:function(vt){if(Lt&&(vt=t2[vt]),Dt!==vt){switch(vt){case Zd:o.depthFunc(o.NEVER);break;case Kd:o.depthFunc(o.ALWAYS);break;case Qd:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case Jd:o.depthFunc(o.EQUAL);break;case $d:o.depthFunc(o.GEQUAL);break;case tp:o.depthFunc(o.GREATER);break;case ep:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Dt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){Et!==vt&&(Lt&&(vt=1-vt),o.clearDepth(vt),Et=vt)},reset:function(){F=!1,wt=null,Dt=null,Et=null,Lt=!1}}}function c(){let F=!1,Lt=null,wt=null,Dt=null,Et=null,vt=null,kt=null,ue=null,We=null;return{setTest:function(De){F||(De?at(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(De){Lt!==De&&!F&&(o.stencilMask(De),Lt=De)},setFunc:function(De,$e,fn){(wt!==De||Dt!==$e||Et!==fn)&&(o.stencilFunc(De,$e,fn),wt=De,Dt=$e,Et=fn)},setOp:function(De,$e,fn){(vt!==De||kt!==$e||ue!==fn)&&(o.stencilOp(De,$e,fn),vt=De,kt=$e,ue=fn)},setLocked:function(De){F=De},setClear:function(De){We!==De&&(o.clearStencil(De),We=De)},reset:function(){F=!1,Lt=null,wt=null,Dt=null,Et=null,vt=null,kt=null,ue=null,We=null}}}const f=new i,h=new r,d=new c,x=new WeakMap,p=new WeakMap;let _={},m={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,U=null,N=null,D=null,P=null,L=null,z=new Ce(0,0,0),k=0,w=!1,R=null,V=null,J=null,ot=null,ht=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let dt=null,xt={};const It=o.getParameter(o.SCISSOR_BOX),Zt=o.getParameter(o.VIEWPORT),ve=new rn().fromArray(It),B=new rn().fromArray(Zt);function pt(F,Lt,wt,Dt){const Et=new Uint8Array(4),vt=o.createTexture();o.bindTexture(F,vt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let kt=0;kt<wt;kt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Dt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Lt+kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return vt}const et={};et[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(ro),ce(!1),$t(h_),at(o.CULL_FACE),Xe(wa);function at(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function Mt(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function Pt(F,Lt){return m[F]!==Lt?(o.bindFramebuffer(F,Lt),m[F]=Lt,F===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Lt),F===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Rt(F,Lt){let wt=M,Dt=!1;if(F){wt=S.get(Lt),wt===void 0&&(wt=[],S.set(Lt,wt));const Et=F.textures;if(wt.length!==Et.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,kt=Et.length;vt<kt;vt++)wt[vt]=o.COLOR_ATTACHMENT0+vt;wt.length=Et.length,Dt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Dt=!0);Dt&&o.drawBuffers(wt)}function bt(F){return T!==F?(o.useProgram(F),T=F,!0):!1}const Vt={[Zs]:o.FUNC_ADD,[$M]:o.FUNC_SUBTRACT,[tb]:o.FUNC_REVERSE_SUBTRACT};Vt[eb]=o.MIN,Vt[nb]=o.MAX;const le={[ib]:o.ZERO,[ab]:o.ONE,[sb]:o.SRC_COLOR,[Wd]:o.SRC_ALPHA,[fb]:o.SRC_ALPHA_SATURATE,[cb]:o.DST_COLOR,[ob]:o.DST_ALPHA,[rb]:o.ONE_MINUS_SRC_COLOR,[jd]:o.ONE_MINUS_SRC_ALPHA,[ub]:o.ONE_MINUS_DST_COLOR,[lb]:o.ONE_MINUS_DST_ALPHA,[hb]:o.CONSTANT_COLOR,[db]:o.ONE_MINUS_CONSTANT_COLOR,[pb]:o.CONSTANT_ALPHA,[mb]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(F,Lt,wt,Dt,Et,vt,kt,ue,We,De){if(F===wa){A===!0&&(Mt(o.BLEND),A=!1);return}if(A===!1&&(at(o.BLEND),A=!0),F!==JM){if(F!==y||De!==w){if((v!==Zs||D!==Zs)&&(o.blendEquation(o.FUNC_ADD),v=Zs,D=Zs),De)switch(F){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case d_:o.blendFunc(o.ONE,o.ONE);break;case p_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case m_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",F);break}else switch(F){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case d_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case p_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case m_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",F);break}U=null,N=null,P=null,L=null,z.set(0,0,0),k=0,y=F,w=De}return}Et=Et||Lt,vt=vt||wt,kt=kt||Dt,(Lt!==v||Et!==D)&&(o.blendEquationSeparate(Vt[Lt],Vt[Et]),v=Lt,D=Et),(wt!==U||Dt!==N||vt!==P||kt!==L)&&(o.blendFuncSeparate(le[wt],le[Dt],le[vt],le[kt]),U=wt,N=Dt,P=vt,L=kt),(ue.equals(z)===!1||We!==k)&&(o.blendColor(ue.r,ue.g,ue.b,We),z.copy(ue),k=We),y=F,w=!1}function H(F,Lt){F.side===Aa?Mt(o.CULL_FACE):at(o.CULL_FACE);let wt=F.side===ti;Lt&&(wt=!wt),ce(wt),F.blending===ao&&F.transparent===!1?Xe(wa):Xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Dt=F.stencilWrite;d.setTest(Dt),Dt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(F){R!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),R=F)}function $t(F){F!==ZM?(at(o.CULL_FACE),F!==V&&(F===h_?o.cullFace(o.BACK):F===KM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),V=F}function ee(F){F!==J&&(G&&o.lineWidth(F),J=F)}function Ft(F,Lt,wt){F?(at(o.POLYGON_OFFSET_FILL),(ot!==Lt||ht!==wt)&&(o.polygonOffset(Lt,wt),ot=Lt,ht=wt)):Mt(o.POLYGON_OFFSET_FILL)}function Be(F){F?at(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function qt(F){F===void 0&&(F=o.TEXTURE0+Y-1),dt!==F&&(o.activeTexture(F),dt=F)}function re(F,Lt,wt){wt===void 0&&(dt===null?wt=o.TEXTURE0+Y-1:wt=dt);let Dt=xt[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},xt[wt]=Dt),(Dt.type!==F||Dt.texture!==Lt)&&(dt!==wt&&(o.activeTexture(wt),dt=wt),o.bindTexture(F,Lt||et[F]),Dt.type=F,Dt.texture=Lt)}function O(){const F=xt[dt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function _t(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Nt(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Qt(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Wt(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function yt(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ct(F){ve.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),ve.copy(F))}function ne(F){B.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function te(F,Lt){let wt=p.get(Lt);wt===void 0&&(wt=new WeakMap,p.set(Lt,wt));let Dt=wt.get(F);Dt===void 0&&(Dt=o.getUniformBlockIndex(Lt,F.name),wt.set(F,Dt))}function Ht(F,Lt){const Dt=p.get(Lt).get(F);x.get(Lt)!==Dt&&(o.uniformBlockBinding(Lt,Dt,F.__bindingPointIndex),x.set(Lt,Dt))}function oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},dt=null,xt={},m={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,U=null,N=null,D=null,P=null,L=null,z=new Ce(0,0,0),k=0,w=!1,R=null,V=null,J=null,ot=null,ht=null,ve.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:at,disable:Mt,bindFramebuffer:Pt,drawBuffers:Rt,useProgram:bt,setBlending:Xe,setMaterial:H,setFlipSided:ce,setCullFace:$t,setLineWidth:ee,setPolygonOffset:Ft,setScissorTest:Be,activeTexture:qt,bindTexture:re,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:it,texImage2D:Wt,texImage3D:yt,updateUBOMapping:te,uniformBlockBinding:Ht,texStorage2D:Nt,texStorage3D:Qt,texSubImage2D:_t,texSubImage3D:St,compressedTexSubImage2D:ft,compressedTexSubImage3D:Xt,scissor:Ct,viewport:ne,reset:oe}}function n2(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new de,_=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return M?new OffscreenCanvas(O,E):wu("canvas")}function A(O,E,it){let _t=1;const St=re(O);if((St.width>it||St.height>it)&&(_t=it/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ft=Math.floor(_t*St.width),Xt=Math.floor(_t*St.height);m===void 0&&(m=T(ft,Xt));const Nt=E?T(ft,Xt):m;return Nt.width=ft,Nt.height=Xt,Nt.getContext("2d").drawImage(O,0,0,ft,Xt),he("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ft+"x"+Xt+")."),Nt}else return"data"in O&&he("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function y(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,E,it,_t,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ft=E;if(E===o.RED&&(it===o.FLOAT&&(ft=o.R32F),it===o.HALF_FLOAT&&(ft=o.R16F),it===o.UNSIGNED_BYTE&&(ft=o.R8)),E===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.R8UI),it===o.UNSIGNED_SHORT&&(ft=o.R16UI),it===o.UNSIGNED_INT&&(ft=o.R32UI),it===o.BYTE&&(ft=o.R8I),it===o.SHORT&&(ft=o.R16I),it===o.INT&&(ft=o.R32I)),E===o.RG&&(it===o.FLOAT&&(ft=o.RG32F),it===o.HALF_FLOAT&&(ft=o.RG16F),it===o.UNSIGNED_BYTE&&(ft=o.RG8)),E===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RG8UI),it===o.UNSIGNED_SHORT&&(ft=o.RG16UI),it===o.UNSIGNED_INT&&(ft=o.RG32UI),it===o.BYTE&&(ft=o.RG8I),it===o.SHORT&&(ft=o.RG16I),it===o.INT&&(ft=o.RG32I)),E===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),it===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),it===o.UNSIGNED_INT&&(ft=o.RGB32UI),it===o.BYTE&&(ft=o.RGB8I),it===o.SHORT&&(ft=o.RGB16I),it===o.INT&&(ft=o.RGB32I)),E===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),it===o.UNSIGNED_INT&&(ft=o.RGBA32UI),it===o.BYTE&&(ft=o.RGBA8I),it===o.SHORT&&(ft=o.RGBA16I),it===o.INT&&(ft=o.RGBA32I)),E===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),E===o.RGBA){const Xt=St?Ru:Oe.getTransfer(_t);it===o.FLOAT&&(ft=o.RGBA32F),it===o.HALF_FLOAT&&(ft=o.RGBA16F),it===o.UNSIGNED_BYTE&&(ft=Xt===Ye?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function D(O,E){let it;return O?E===null||E===Js||E===_l?it=o.DEPTH24_STENCIL8:E===Ca?it=o.DEPTH32F_STENCIL8:E===gl&&(it=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Js||E===_l?it=o.DEPTH_COMPONENT24:E===Ca?it=o.DEPTH_COMPONENT32F:E===gl&&(it=o.DEPTH_COMPONENT16),it}function P(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==fi&&O.minFilter!==Ai?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function L(O){const E=O.target;E.removeEventListener("dispose",L),k(E),E.isVideoTexture&&_.delete(E)}function z(O){const E=O.target;E.removeEventListener("dispose",z),R(E)}function k(O){const E=r.get(O);if(E.__webglInit===void 0)return;const it=O.source,_t=S.get(it);if(_t){const St=_t[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(O),Object.keys(_t).length===0&&S.delete(it)}r.remove(O)}function w(O){const E=r.get(O);o.deleteTexture(E.__webglTexture);const it=O.source,_t=S.get(it);delete _t[E.__cacheKey],h.memory.textures--}function R(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let St=0;St<E.__webglFramebuffer[_t].length;St++)o.deleteFramebuffer(E.__webglFramebuffer[_t][St]);else o.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)o.deleteFramebuffer(E.__webglFramebuffer[_t]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const it=O.textures;for(let _t=0,St=it.length;_t<St;_t++){const ft=r.get(it[_t]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),r.remove(it[_t])}r.remove(O)}let V=0;function J(){V=0}function ot(){const O=V;return O>=c.maxTextures&&he("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+c.maxTextures),V+=1,O}function ht(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function Y(O,E){const it=r.get(O);if(O.isVideoTexture&&Be(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const _t=O.image;if(_t===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{et(it,O,E);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+E)}function G(O,E){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){et(it,O,E);return}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+E)}function K(O,E){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){et(it,O,E);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+E)}function W(O,E){const it=r.get(O);if(O.version>0&&it.__version!==O.version){at(it,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+E)}const dt={[ap]:o.REPEAT,[Ra]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},xt={[fi]:o.NEAREST,[Tb]:o.NEAREST_MIPMAP_NEAREST,[Qc]:o.NEAREST_MIPMAP_LINEAR,[Ai]:o.LINEAR,[md]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},It={[wb]:o.NEVER,[Pb]:o.ALWAYS,[Db]:o.LESS,[Dv]:o.LEQUAL,[Ub]:o.EQUAL,[Ob]:o.GEQUAL,[Nb]:o.GREATER,[Lb]:o.NOTEQUAL};function Zt(O,E){if(E.type===Ca&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ai||E.magFilter===md||E.magFilter===Qc||E.magFilter===Qs||E.minFilter===Ai||E.minFilter===md||E.minFilter===Qc||E.minFilter===Qs)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,dt[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,dt[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,dt[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,It[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==Qc&&E.minFilter!==Qs||E.type===Ca&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function ve(O,E){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",L));const _t=E.source;let St=S.get(_t);St===void 0&&(St={},S.set(_t,St));const ft=ht(E);if(ft!==O.__cacheKey){St[ft]===void 0&&(St[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),St[ft].usedTimes++;const Xt=St[O.__cacheKey];Xt!==void 0&&(St[O.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(E)),O.__cacheKey=ft,O.__webglTexture=St[ft].texture}return it}function B(O,E,it){return Math.floor(Math.floor(O/it)/E)}function pt(O,E,it,_t){const ft=O.updateRanges;if(ft.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,it,_t,E.data);else{ft.sort((yt,Ct)=>yt.start-Ct.start);let Xt=0;for(let yt=1;yt<ft.length;yt++){const Ct=ft[Xt],ne=ft[yt],te=Ct.start+Ct.count,Ht=B(ne.start,E.width,4),oe=B(Ct.start,E.width,4);ne.start<=te+1&&Ht===oe&&B(ne.start+ne.count-1,E.width,4)===Ht?Ct.count=Math.max(Ct.count,ne.start+ne.count-Ct.start):(++Xt,ft[Xt]=ne)}ft.length=Xt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Ct=ft.length;yt<Ct;yt++){const ne=ft[yt],te=Math.floor(ne.start/4),Ht=Math.ceil(ne.count/4),oe=te%E.width,F=Math.floor(te/E.width),Lt=Ht,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,oe),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,oe,F,Lt,wt,it,_t,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function et(O,E,it){let _t=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=o.TEXTURE_3D);const St=ve(O,E),ft=E.source;i.bindTexture(_t,O.__webglTexture,o.TEXTURE0+it);const Xt=r.get(ft);if(ft.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+it);const Nt=Oe.getPrimaries(Oe.workingColorSpace),Qt=E.colorSpace===ps?null:Oe.getPrimaries(E.colorSpace),Wt=E.colorSpace===ps||Nt===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=A(E.image,!1,c.maxTextureSize);yt=qt(E,yt);const Ct=f.convert(E.format,E.colorSpace),ne=f.convert(E.type);let te=N(E.internalFormat,Ct,ne,E.colorSpace,E.isVideoTexture);Zt(_t,E);let Ht;const oe=E.mipmaps,F=E.isVideoTexture!==!0,Lt=Xt.__version===void 0||St===!0,wt=ft.dataReady,Dt=P(E,yt);if(E.isDepthTexture)te=D(E.format===Sl,E.type),Lt&&(F?i.texStorage2D(o.TEXTURE_2D,1,te,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,te,yt.width,yt.height,0,Ct,ne,null));else if(E.isDataTexture)if(oe.length>0){F&&Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,te,oe[0].width,oe[0].height);for(let Et=0,vt=oe.length;Et<vt;Et++)Ht=oe[Et],F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ht.width,Ht.height,Ct,ne,Ht.data):i.texImage2D(o.TEXTURE_2D,Et,te,Ht.width,Ht.height,0,Ct,ne,Ht.data);E.generateMipmaps=!1}else F?(Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,te,yt.width,yt.height),wt&&pt(E,yt,Ct,ne)):i.texImage2D(o.TEXTURE_2D,0,te,yt.width,yt.height,0,Ct,ne,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,te,oe[0].width,oe[0].height,yt.depth);for(let Et=0,vt=oe.length;Et<vt;Et++)if(Ht=oe[Et],E.format!==Ii)if(Ct!==null)if(F){if(wt)if(E.layerUpdates.size>0){const kt=k_(Ht.width,Ht.height,E.format,E.type);for(const ue of E.layerUpdates){const We=Ht.data.subarray(ue*kt/Ht.data.BYTES_PER_ELEMENT,(ue+1)*kt/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ue,Ht.width,Ht.height,1,Ct,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ht.width,Ht.height,yt.depth,Ct,Ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,te,Ht.width,Ht.height,yt.depth,0,Ht.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?wt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ht.width,Ht.height,yt.depth,Ct,ne,Ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,te,Ht.width,Ht.height,yt.depth,0,Ct,ne,Ht.data)}else{F&&Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,te,oe[0].width,oe[0].height);for(let Et=0,vt=oe.length;Et<vt;Et++)Ht=oe[Et],E.format!==Ii?Ct!==null?F?wt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Ht.width,Ht.height,Ct,Ht.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,te,Ht.width,Ht.height,0,Ht.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ht.width,Ht.height,Ct,ne,Ht.data):i.texImage2D(o.TEXTURE_2D,Et,te,Ht.width,Ht.height,0,Ct,ne,Ht.data)}else if(E.isDataArrayTexture)if(F){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,te,yt.width,yt.height,yt.depth),wt)if(E.layerUpdates.size>0){const Et=k_(yt.width,yt.height,E.format,E.type);for(const vt of E.layerUpdates){const kt=yt.data.subarray(vt*Et/yt.data.BYTES_PER_ELEMENT,(vt+1)*Et/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,yt.width,yt.height,1,Ct,ne,kt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ne,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,te,yt.width,yt.height,yt.depth,0,Ct,ne,yt.data);else if(E.isData3DTexture)F?(Lt&&i.texStorage3D(o.TEXTURE_3D,Dt,te,yt.width,yt.height,yt.depth),wt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ne,yt.data)):i.texImage3D(o.TEXTURE_3D,0,te,yt.width,yt.height,yt.depth,0,Ct,ne,yt.data);else if(E.isFramebufferTexture){if(Lt)if(F)i.texStorage2D(o.TEXTURE_2D,Dt,te,yt.width,yt.height);else{let Et=yt.width,vt=yt.height;for(let kt=0;kt<Dt;kt++)i.texImage2D(o.TEXTURE_2D,kt,te,Et,vt,0,Ct,ne,null),Et>>=1,vt>>=1}}else if(oe.length>0){if(F&&Lt){const Et=re(oe[0]);i.texStorage2D(o.TEXTURE_2D,Dt,te,Et.width,Et.height)}for(let Et=0,vt=oe.length;Et<vt;Et++)Ht=oe[Et],F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ct,ne,Ht):i.texImage2D(o.TEXTURE_2D,Et,te,Ct,ne,Ht);E.generateMipmaps=!1}else if(F){if(Lt){const Et=re(yt);i.texStorage2D(o.TEXTURE_2D,Dt,te,Et.width,Et.height)}wt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,ne,yt)}else i.texImage2D(o.TEXTURE_2D,0,te,Ct,ne,yt);y(E)&&v(_t),Xt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function at(O,E,it){if(E.image.length!==6)return;const _t=ve(O,E),St=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const ft=r.get(St);if(St.version!==ft.__version||_t===!0){i.activeTexture(o.TEXTURE0+it);const Xt=Oe.getPrimaries(Oe.workingColorSpace),Nt=E.colorSpace===ps?null:Oe.getPrimaries(E.colorSpace),Qt=E.colorSpace===ps||Xt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let vt=0;vt<6;vt++)!Wt&&!yt?Ct[vt]=A(E.image[vt],!0,c.maxCubemapSize):Ct[vt]=yt?E.image[vt].image:E.image[vt],Ct[vt]=qt(E,Ct[vt]);const ne=Ct[0],te=f.convert(E.format,E.colorSpace),Ht=f.convert(E.type),oe=N(E.internalFormat,te,Ht,E.colorSpace),F=E.isVideoTexture!==!0,Lt=ft.__version===void 0||_t===!0,wt=St.dataReady;let Dt=P(E,ne);Zt(o.TEXTURE_CUBE_MAP,E);let Et;if(Wt){F&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,oe,ne.width,ne.height);for(let vt=0;vt<6;vt++){Et=Ct[vt].mipmaps;for(let kt=0;kt<Et.length;kt++){const ue=Et[kt];E.format!==Ii?te!==null?F?wt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,0,0,ue.width,ue.height,te,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,oe,ue.width,ue.height,0,ue.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,0,0,ue.width,ue.height,te,Ht,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,oe,ue.width,ue.height,0,te,Ht,ue.data)}}}else{if(Et=E.mipmaps,F&&Lt){Et.length>0&&Dt++;const vt=re(Ct[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,oe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(yt){F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ct[vt].width,Ct[vt].height,te,Ht,Ct[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,oe,Ct[vt].width,Ct[vt].height,0,te,Ht,Ct[vt].data);for(let kt=0;kt<Et.length;kt++){const We=Et[kt].image[vt].image;F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,0,0,We.width,We.height,te,Ht,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,oe,We.width,We.height,0,te,Ht,We.data)}}else{F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,te,Ht,Ct[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,oe,te,Ht,Ct[vt]);for(let kt=0;kt<Et.length;kt++){const ue=Et[kt];F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,0,0,te,Ht,ue.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,oe,te,Ht,ue.image[vt])}}}y(E)&&v(o.TEXTURE_CUBE_MAP),ft.__version=St.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Mt(O,E,it,_t,St,ft){const Xt=f.convert(it.format,it.colorSpace),Nt=f.convert(it.type),Qt=N(it.internalFormat,Xt,Nt,it.colorSpace),Wt=r.get(E),yt=r.get(it);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){const Ct=Math.max(1,E.width>>ft),ne=Math.max(1,E.height>>ft);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ft,Qt,Ct,ne,E.depth,0,Xt,Nt,null):i.texImage2D(St,ft,Qt,Ct,ne,0,Xt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Ft(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,St,yt.__webglTexture,0,ee(E)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,St,yt.__webglTexture,ft),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pt(O,E,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const _t=E.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,ft=D(E.stencilBuffer,St),Xt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ee(E);Ft(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ft,E.width,E.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ft,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ft,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,O)}else{const _t=E.textures;for(let St=0;St<_t.length;St++){const ft=_t[St],Xt=f.convert(ft.format,ft.colorSpace),Nt=f.convert(ft.type),Qt=N(ft.internalFormat,Xt,Nt,ft.colorSpace),Wt=ee(E);it&&Ft(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Qt,E.width,E.height):Ft(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Qt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=r.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const St=_t.__webglTexture,ft=ee(E);if(E.depthTexture.format===vl)Ft(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(E.depthTexture.format===Sl)Ft(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function bt(O){const E=r.get(O),it=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const _t=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){const St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=_t}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const _t=O.texture.mipmaps;_t&&_t.length>0?Rt(E.__webglFramebuffer[0],O):Rt(E.__webglFramebuffer,O)}else if(it){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=o.createRenderbuffer(),Pt(E.__webglDepthbuffer[_t],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ft)}}else{const _t=O.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Pt(E.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ft)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(O,E,it){const _t=r.get(O);E!==void 0&&Mt(_t.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&bt(O)}function le(O){const E=O.texture,it=r.get(O),_t=r.get(E);O.addEventListener("dispose",z);const St=O.textures,ft=O.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=E.version,h.memory.textures++),ft){it.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer[Nt]=[];for(let Qt=0;Qt<E.mipmaps.length;Qt++)it.__webglFramebuffer[Nt][Qt]=o.createFramebuffer()}else it.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)it.__webglFramebuffer[Nt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Nt=0,Qt=St.length;Nt<Qt;Nt++){const Wt=r.get(St[Nt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Ft(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Nt=0;Nt<St.length;Nt++){const Qt=St[Nt];it.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Nt]);const Wt=f.convert(Qt.format,Qt.colorSpace),yt=f.convert(Qt.type),Ct=N(Qt.internalFormat,Wt,yt,Qt.colorSpace,O.isXRRenderTarget===!0),ne=ee(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Ct,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Pt(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Zt(o.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Qt=0;Qt<E.mipmaps.length;Qt++)Mt(it.__webglFramebuffer[Nt][Qt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Qt);else Mt(it.__webglFramebuffer[Nt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(E)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Nt=0,Qt=St.length;Nt<Qt;Nt++){const Wt=St[Nt],yt=r.get(Wt);let Ct=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,yt.__webglTexture),Zt(Ct,Wt),Mt(it.__webglFramebuffer,O,Wt,o.COLOR_ATTACHMENT0+Nt,Ct,0),y(Wt)&&v(Ct)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,_t.__webglTexture),Zt(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Qt=0;Qt<E.mipmaps.length;Qt++)Mt(it.__webglFramebuffer[Qt],O,E,o.COLOR_ATTACHMENT0,Nt,Qt);else Mt(it.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Nt,0);y(E)&&v(Nt),i.unbindTexture()}O.depthBuffer&&bt(O)}function Xe(O){const E=O.textures;for(let it=0,_t=E.length;it<_t;it++){const St=E[it];if(y(St)){const ft=U(O),Xt=r.get(St).__webglTexture;i.bindTexture(ft,Xt),v(ft),i.unbindTexture()}}}const H=[],ce=[];function $t(O){if(O.samples>0){if(Ft(O)===!1){const E=O.textures,it=O.width,_t=O.height;let St=o.COLOR_BUFFER_BIT;const ft=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=r.get(O),Nt=E.length>1;if(Nt)for(let Wt=0;Wt<E.length;Wt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Qt=O.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,yt,0)}o.blitFramebuffer(0,0,it,_t,0,0,it,_t,St,o.NEAREST),x===!0&&(H.length=0,ce.length=0,H.push(o.COLOR_ATTACHMENT0+Wt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(H.push(ft),ce.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ce)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<E.length;Wt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,yt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&x){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ee(O){return Math.min(c.maxSamples,O.samples)}function Ft(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(O){const E=h.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function qt(O,E){const it=O.colorSpace,_t=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==co&&it!==ps&&(Oe.getTransfer(it)===Ye?(_t!==Ii||St!==$i)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",it)),E}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=ot,this.resetTextureUnits=J,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Vt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ft}function i2(o,e){function i(r,c=ps){let f;const h=Oe.getTransfer(c);if(r===$i)return o.UNSIGNED_BYTE;if(r===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Ev)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Tv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Mv)return o.BYTE;if(r===bv)return o.SHORT;if(r===gl)return o.UNSIGNED_SHORT;if(r===Fp)return o.INT;if(r===Js)return o.UNSIGNED_INT;if(r===Ca)return o.FLOAT;if(r===fo)return o.HALF_FLOAT;if(r===Av)return o.ALPHA;if(r===Rv)return o.RGB;if(r===Ii)return o.RGBA;if(r===vl)return o.DEPTH_COMPONENT;if(r===Sl)return o.DEPTH_STENCIL;if(r===Cv)return o.RED;if(r===Vp)return o.RED_INTEGER;if(r===Xp)return o.RG;if(r===kp)return o.RG_INTEGER;if(r===Yp)return o.RGBA_INTEGER;if(r===yu||r===Mu||r===bu||r===Eu)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===yu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===yu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rp||r===op||r===lp||r===cp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===rp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===op)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===up||r===fp||r===hp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===up||r===fp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===hp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dp||r===pp||r===mp||r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===Mp||r===bp||r===Ep||r===Tp||r===Ap)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rp||r===Cp||r===wp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Rp)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Dp||r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Dp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_l?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Xv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Na({vertexShader:a2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ua(new El(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o2 extends er{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",x=1,p=null,_=null,m=null,S=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",y=new r2,v={},U=i.getContextAttributes();let N=null,D=null;const P=[],L=[],z=new de;let k=null;const w=new Ti;w.viewport=new rn;const R=new Ti;R.viewport=new rn;const V=[w,R],J=new EE;let ot=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=P[et];return at===void 0&&(at=new Id,P[et]=at),at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=P[et];return at===void 0&&(at=new Id,P[et]=at),at.getGripSpace()},this.getHand=function(et){let at=P[et];return at===void 0&&(at=new Id,P[et]=at),at.getHandSpace()};function Y(et){const at=L.indexOf(et.inputSource);if(at===-1)return;const Mt=P[at];Mt!==void 0&&(Mt.update(et.inputSource,et.frame,p||h),Mt.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){c.removeEventListener("select",Y),c.removeEventListener("selectstart",Y),c.removeEventListener("selectend",Y),c.removeEventListener("squeeze",Y),c.removeEventListener("squeezestart",Y),c.removeEventListener("squeezeend",Y),c.removeEventListener("end",G),c.removeEventListener("inputsourceschange",K);for(let et=0;et<P.length;et++){const at=L[et];at!==null&&(L[et]=null,P[et].disconnect(at))}ot=null,ht=null,y.reset();for(const et in v)delete v[et];e.setRenderTarget(N),M=null,S=null,m=null,c=null,D=null,pt.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){f=et,r.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){d=et,r.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(et){p=et},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(c,i)),m},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(et){if(c=et,c!==null){if(N=e.getRenderTarget(),c.addEventListener("select",Y),c.addEventListener("selectstart",Y),c.addEventListener("selectend",Y),c.addEventListener("squeeze",Y),c.addEventListener("squeezestart",Y),c.addEventListener("squeezeend",Y),c.addEventListener("end",G),c.addEventListener("inputsourceschange",K),U.xrCompatible!==!0&&await i.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(z),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,Rt=null;U.depth&&(Rt=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=U.stencil?Sl:vl,Pt=U.stencil?_l:Js);const bt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(bt),c.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new tr(S.textureWidth,S.textureHeight,{format:Ii,type:$i,depthTexture:new Vv(S.textureWidth,S.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,i,Mt),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new tr(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),p=null,h=await c.requestReferenceSpace(d),pt.setContext(c),pt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(et){for(let at=0;at<et.removed.length;at++){const Mt=et.removed[at],Pt=L.indexOf(Mt);Pt>=0&&(L[Pt]=null,P[Pt].disconnect(Mt))}for(let at=0;at<et.added.length;at++){const Mt=et.added[at];let Pt=L.indexOf(Mt);if(Pt===-1){for(let bt=0;bt<P.length;bt++)if(bt>=L.length){L.push(Mt),Pt=bt;break}else if(L[bt]===null){L[bt]=Mt,Pt=bt;break}if(Pt===-1)break}const Rt=P[Pt];Rt&&Rt.connect(Mt)}}const W=new rt,dt=new rt;function xt(et,at,Mt){W.setFromMatrixPosition(at.matrixWorld),dt.setFromMatrixPosition(Mt.matrixWorld);const Pt=W.distanceTo(dt),Rt=at.projectionMatrix.elements,bt=Mt.projectionMatrix.elements,Vt=Rt[14]/(Rt[10]-1),le=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],H=(Rt[9]-1)/Rt[5],ce=(Rt[8]-1)/Rt[0],$t=(bt[8]+1)/bt[0],ee=Vt*ce,Ft=Vt*$t,Be=Pt/(-ce+$t),qt=Be*-ce;if(at.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(qt),et.translateZ(Be),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Rt[10]===-1)et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const re=Vt+Be,O=le+Be,E=ee-qt,it=Ft+(Pt-qt),_t=Xe*le/O*re,St=H*le/O*re;et.projectionMatrix.makePerspective(E,it,_t,St,re,O),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function It(et,at){at===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(c===null)return;let at=et.near,Mt=et.far;y.texture!==null&&(y.depthNear>0&&(at=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),J.near=R.near=w.near=at,J.far=R.far=w.far=Mt,(ot!==J.near||ht!==J.far)&&(c.updateRenderState({depthNear:J.near,depthFar:J.far}),ot=J.near,ht=J.far),J.layers.mask=et.layers.mask|6,w.layers.mask=J.layers.mask&3,R.layers.mask=J.layers.mask&5;const Pt=et.parent,Rt=J.cameras;It(J,Pt);for(let bt=0;bt<Rt.length;bt++)It(Rt[bt],Pt);Rt.length===2?xt(J,w,R):J.projectionMatrix.copy(w.projectionMatrix),Zt(et,J,Pt)};function Zt(et,at,Mt){Mt===null?et.matrix.copy(at.matrixWorld):(et.matrix.copy(Mt.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Op*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(S===null&&M===null))return x},this.setFoveation=function(et){x=et,S!==null&&(S.fixedFoveation=et),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=et)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(et){return v[et]};let ve=null;function B(et,at){if(_=at.getViewerPose(p||h),T=at,_!==null){const Mt=_.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Pt=!1;Mt.length!==J.cameras.length&&(J.cameras.length=0,Pt=!0);for(let le=0;le<Mt.length;le++){const Xe=Mt[le];let H=null;if(M!==null)H=M.getViewport(Xe);else{const $t=m.getViewSubImage(S,Xe);H=$t.viewport,le===0&&(e.setRenderTargetTextures(D,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(D))}let ce=V[le];ce===void 0&&(ce=new Ti,ce.layers.enable(le),ce.viewport=new rn,V[le]=ce),ce.matrix.fromArray(Xe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Xe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(H.x,H.y,H.width,H.height),le===0&&(J.matrix.copy(ce.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Pt===!0&&J.cameras.push(ce)}const Rt=c.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&A){m=r.getBinding();const le=m.getDepthInformation(Mt[0]);le&&le.isValid&&le.texture&&y.init(le,c.renderState)}if(Rt&&Rt.includes("camera-access")&&A){e.state.unbindTexture(),m=r.getBinding();for(let le=0;le<Mt.length;le++){const Xe=Mt[le].camera;if(Xe){let H=v[Xe];H||(H=new Xv,v[Xe]=H);const ce=m.getCameraImage(Xe);H.sourceTexture=ce}}}}for(let Mt=0;Mt<P.length;Mt++){const Pt=L[Mt],Rt=P[Mt];Pt!==null&&Rt!==void 0&&Rt.update(Pt,at,p||h)}ve&&ve(et,at),at.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:at}),T=null}const pt=new qv;pt.setAnimationLoop(B),this.setAnimationLoop=function(et){ve=et},this.dispose=function(){}}}const Ws=new ta,l2=new on;function c2(o,e){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,Bv(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function c(y,v,U,N,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),m(y,v)):v.isMeshPhongMaterial?(f(y,v),_(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,D)):v.isMeshMatcapMaterial?(f(y,v),T(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),A(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?x(y,v,U,N):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ti&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ti&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const U=e.get(v),N=U.envMap,D=U.envMapRotation;N&&(y.envMap.value=N,Ws.copy(D),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),y.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(Ws)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function x(y,v,U,N){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*U,y.scale.value=N*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function _(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function m(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,U){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ti&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function A(y,v){const U=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function u2(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(U,N){const D=N.program;r.uniformBlockBinding(U,D)}function p(U,N){let D=c[U.id];D===void 0&&(T(U),D=_(U),c[U.id]=D,U.addEventListener("dispose",y));const P=N.program;r.updateUBOMapping(U,P);const L=e.render.frame;f[U.id]!==L&&(S(U),f[U.id]=L)}function _(U){const N=m();U.__bindingPointIndex=N;const D=o.createBuffer(),P=U.__size,L=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,P,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const N=c[U.id],D=U.uniforms,P=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,z=D.length;L<z;L++){const k=Array.isArray(D[L])?D[L]:[D[L]];for(let w=0,R=k.length;w<R;w++){const V=k[w];if(M(V,L,w,P)===!0){const J=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let ht=0;for(let Y=0;Y<ot.length;Y++){const G=ot[Y],K=A(G);typeof G=="number"||typeof G=="boolean"?(V.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,J+ht,V.__data)):G.isMatrix3?(V.__data[0]=G.elements[0],V.__data[1]=G.elements[1],V.__data[2]=G.elements[2],V.__data[3]=0,V.__data[4]=G.elements[3],V.__data[5]=G.elements[4],V.__data[6]=G.elements[5],V.__data[7]=0,V.__data[8]=G.elements[6],V.__data[9]=G.elements[7],V.__data[10]=G.elements[8],V.__data[11]=0):(G.toArray(V.__data,ht),ht+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,J,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,N,D,P){const L=U.value,z=N+"_"+D;if(P[z]===void 0)return typeof L=="number"||typeof L=="boolean"?P[z]=L:P[z]=L.clone(),!0;{const k=P[z];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return P[z]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function T(U){const N=U.uniforms;let D=0;const P=16;for(let z=0,k=N.length;z<k;z++){const w=Array.isArray(N[z])?N[z]:[N[z]];for(let R=0,V=w.length;R<V;R++){const J=w[R],ot=Array.isArray(J.value)?J.value:[J.value];for(let ht=0,Y=ot.length;ht<Y;ht++){const G=ot[ht],K=A(G),W=D%P,dt=W%K.boundary,xt=W+dt;D+=dt,xt!==0&&P-xt<K.storage&&(D+=P-xt),J.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=D,D+=K.storage}}}const L=D%P;return L>0&&(D+=P-L),U.__size=D,U.__cache={},this}function A(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):he("WebGLRenderer: Unsupported uniform value type.",U),N}function y(U){const N=U.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(c[N.id]),delete c[N.id],delete f[N.id]}function v(){for(const U in c)o.deleteBuffer(c[U]);h=[],c={},f={}}return{bind:x,update:p,dispose:v}}const f2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ma=null;function h2(){return Ma===null&&(Ma=new fE(f2,32,32,Xp,fo),Ma.minFilter=Ai,Ma.magFilter=Ai,Ma.wrapS=Ra,Ma.wrapT=Ra,Ma.generateMipmaps=!1,Ma.needsUpdate=!0),Ma}class d2{constructor(e={}){const{canvas:i=zb(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Set([Yp,kp,Vp]),A=new Set([$i,Js,gl,_l,Hp,Gp]),y=new Uint32Array(4),v=new Int32Array(4);let U=null,N=null;const D=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let z=!1;this._outputColorSpace=Ei;let k=0,w=0,R=null,V=-1,J=null;const ot=new rn,ht=new rn;let Y=null;const G=new Ce(0);let K=0,W=i.width,dt=i.height,xt=1,It=null,Zt=null;const ve=new rn(0,0,W,dt),B=new rn(0,0,W,dt);let pt=!1;const et=new jp;let at=!1,Mt=!1;const Pt=new on,Rt=new rt,bt=new rn,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Xe(){return R===null?xt:1}let H=r;function ce(C,Q){return i.getContext(C,Q)}try{const C={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",vt,!1),i.addEventListener("webglcontextcreationerror",kt,!1),H===null){const Q="webgl2";if(H=ce(Q,C),H===null)throw ce(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let $t,ee,Ft,Be,qt,re,O,E,it,_t,St,ft,Xt,Nt,Qt,Wt,yt,Ct,ne,te,Ht,oe,F,Lt;function wt(){$t=new yT(H),$t.init(),oe=new i2(H,$t),ee=new hT(H,$t,e,oe),Ft=new e2(H,$t),ee.reversedDepthBuffer&&S&&Ft.buffers.depth.setReversed(!0),Be=new ET(H),qt=new VA,re=new n2(H,$t,Ft,qt,ee,oe,Be),O=new pT(L),E=new ST(L),it=new CE(H),F=new uT(H,it),_t=new MT(H,it,Be,F),St=new AT(H,_t,it,Be),ne=new TT(H,ee,re),Wt=new dT(qt),ft=new GA(L,O,E,$t,ee,F,Wt),Xt=new c2(L,qt),Nt=new kA,Qt=new KA($t),Ct=new cT(L,O,E,Ft,St,M,x),yt=new $A(L,St,ee),Lt=new u2(H,Be,ee,Ft),te=new fT(H,$t,Be),Ht=new bT(H,$t,Be),Be.programs=ft.programs,L.capabilities=ee,L.extensions=$t,L.properties=qt,L.renderLists=Nt,L.shadowMap=yt,L.state=Ft,L.info=Be}wt();const Dt=new o2(L,H);this.xr=Dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=$t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=$t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C!==void 0&&(xt=C,this.setSize(W,dt,!1))},this.getSize=function(C){return C.set(W,dt)},this.setSize=function(C,Q,lt=!0){if(Dt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,dt=Q,i.width=Math.floor(C*xt),i.height=Math.floor(Q*xt),lt===!0&&(i.style.width=C+"px",i.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(W*xt,dt*xt).floor()},this.setDrawingBufferSize=function(C,Q,lt){W=C,dt=Q,xt=lt,i.width=Math.floor(C*lt),i.height=Math.floor(Q*lt),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,Q,lt,ct){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,Q,lt,ct),Ft.viewport(ot.copy(ve).multiplyScalar(xt).round())},this.getScissor=function(C){return C.copy(B)},this.setScissor=function(C,Q,lt,ct){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,Q,lt,ct),Ft.scissor(ht.copy(B).multiplyScalar(xt).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){Ft.setScissorTest(pt=C)},this.setOpaqueSort=function(C){It=C},this.setTransparentSort=function(C){Zt=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,lt=!0){let ct=0;if(C){let $=!1;if(R!==null){const Tt=R.texture.format;$=T.has(Tt)}if($){const Tt=R.texture.type,At=A.has(Tt),Ot=Ct.getClearColor(),Bt=Ct.getClearAlpha(),ie=Ot.r,se=Ot.g,Jt=Ot.b;At?(y[0]=ie,y[1]=se,y[2]=Jt,y[3]=Bt,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=ie,v[1]=se,v[2]=Jt,v[3]=Bt,H.clearBufferiv(H.COLOR,0,v))}else ct|=H.COLOR_BUFFER_BIT}Q&&(ct|=H.DEPTH_BUFFER_BIT),lt&&(ct|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",vt,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),Ct.dispose(),Nt.dispose(),Qt.dispose(),qt.dispose(),O.dispose(),E.dispose(),St.dispose(),F.dispose(),Lt.dispose(),ft.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Tl),Dt.removeEventListener("sessionend",Al),ea.stop()};function Et(C){C.preventDefault(),S_("WebGLRenderer: Context Lost."),z=!0}function vt(){S_("WebGLRenderer: Context Restored."),z=!1;const C=Be.autoReset,Q=yt.enabled,lt=yt.autoUpdate,ct=yt.needsUpdate,$=yt.type;wt(),Be.autoReset=C,yt.enabled=Q,yt.autoUpdate=lt,yt.needsUpdate=ct,yt.type=$}function kt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const Q=C.target;Q.removeEventListener("dispose",ue),We(Q)}function We(C){De(C),qt.remove(C)}function De(C){const Q=qt.get(C).programs;Q!==void 0&&(Q.forEach(function(lt){ft.releaseProgram(lt)}),C.isShaderMaterial&&ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,lt,ct,$,Tt){Q===null&&(Q=Vt);const At=$.isMesh&&$.matrixWorld.determinant()<0,Ot=Cl(C,Q,lt,ct,$);Ft.setMaterial(ct,At);let Bt=lt.index,ie=1;if(ct.wireframe===!0){if(Bt=_t.getWireframeAttribute(lt),Bt===void 0)return;ie=2}const se=lt.drawRange,Jt=lt.attributes.position;let Se=se.start*ie,Ue=(se.start+se.count)*ie;Tt!==null&&(Se=Math.max(Se,Tt.start*ie),Ue=Math.min(Ue,(Tt.start+Tt.count)*ie)),Bt!==null?(Se=Math.max(Se,0),Ue=Math.min(Ue,Bt.count)):Jt!=null&&(Se=Math.max(Se,0),Ue=Math.min(Ue,Jt.count));const je=Ue-Se;if(je<0||je===1/0)return;F.setup($,ct,Ot,lt,Bt);let Ze,we=te;if(Bt!==null&&(Ze=it.get(Bt),we=Ht,we.setIndex(Ze)),$.isMesh)ct.wireframe===!0?(Ft.setLineWidth(ct.wireframeLinewidth*Xe()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if($.isLine){let jt=ct.linewidth;jt===void 0&&(jt=1),Ft.setLineWidth(jt*Xe()),$.isLineSegments?we.setMode(H.LINES):$.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else $.isPoints?we.setMode(H.POINTS):$.isSprite&&we.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)yl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))we.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const jt=$._multiDrawStarts,Fe=$._multiDrawCounts,ye=$._multiDrawCount,Le=Bt?it.get(Bt).bytesPerElement:1,na=qt.get(ct).currentProgram.getUniforms();for(let Pn=0;Pn<ye;Pn++)na.setValue(H,"_gl_DrawID",Pn),we.render(jt[Pn]/Le,Fe[Pn])}else if($.isInstancedMesh)we.renderInstances(Se,je,$.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Fe=Math.min(lt.instanceCount,jt);we.renderInstances(Se,je,Fe)}else we.render(Se,je)};function $e(C,Q,lt){C.transparent===!0&&C.side===Aa&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Bi(C,Q,lt),C.side=gs,C.needsUpdate=!0,Bi(C,Q,lt),C.side=Aa):Bi(C,Q,lt)}this.compile=function(C,Q,lt=null){lt===null&&(lt=C),N=Qt.get(lt),N.init(Q),P.push(N),lt.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(N.pushLight($),$.castShadow&&N.pushShadow($))}),C!==lt&&C.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(N.pushLight($),$.castShadow&&N.pushShadow($))}),N.setupLights();const ct=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let At=0;At<Tt.length;At++){const Ot=Tt[At];$e(Ot,lt,$),ct.add(Ot)}else $e(Tt,lt,$),ct.add(Tt)}),N=P.pop(),ct},this.compileAsync=function(C,Q,lt=null){const ct=this.compile(C,Q,lt);return new Promise($=>{function Tt(){if(ct.forEach(function(At){qt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){$(C);return}setTimeout(Tt,10)}$t.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let fn=null;function Fn(C){fn&&fn(C)}function Tl(){ea.stop()}function Al(){ea.start()}const ea=new qv;ea.setAnimationLoop(Fn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(C){fn=C,Dt.setAnimationLoop(C),C===null?ea.stop():ea.start()},Dt.addEventListener("sessionstart",Tl),Dt.addEventListener("sessionend",Al),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(Q),Q=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,Q,R),N=Qt.get(C,P.length),N.init(Q),P.push(N),Pt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),et.setFromProjectionMatrix(Pt,Qi,Q.reversedDepth),Mt=this.localClippingEnabled,at=Wt.init(this.clippingPlanes,Mt),U=Nt.get(C,D.length),U.init(),D.push(U),Dt.enabled===!0&&Dt.isPresenting===!0){const Tt=L.xr.getDepthSensingMesh();Tt!==null&&La(Tt,Q,-1/0,L.sortObjects)}La(C,Q,0,L.sortObjects),U.finish(),L.sortObjects===!0&&U.sort(It,Zt),le=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,le&&Ct.addToRenderList(U,C),this.info.render.frame++,at===!0&&Wt.beginShadows();const lt=N.state.shadowsArray;yt.render(lt,C,Q),at===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=U.opaque,$=U.transmissive;if(N.setupLights(),Q.isArrayCamera){const Tt=Q.cameras;if($.length>0)for(let At=0,Ot=Tt.length;At<Ot;At++){const Bt=Tt[At];vs(ct,$,C,Bt)}le&&Ct.render(C);for(let At=0,Ot=Tt.length;At<Ot;At++){const Bt=Tt[At];_s(U,C,Bt,Bt.viewport)}}else $.length>0&&vs(ct,$,C,Q),le&&Ct.render(C),_s(U,C,Q);R!==null&&w===0&&(re.updateMultisampleRenderTarget(R),re.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(L,C,Q),F.resetDefaultState(),V=-1,J=null,P.pop(),P.length>0?(N=P[P.length-1],at===!0&&Wt.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?U=D[D.length-1]:U=null};function La(C,Q,lt,ct){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)N.pushLight(C),C.castShadow&&N.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||et.intersectsSprite(C)){ct&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const At=St.update(C),Ot=C.material;Ot.visible&&U.push(C,At,Ot,lt,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||et.intersectsObject(C))){const At=St.update(C),Ot=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),bt.copy(At.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ot)){const Bt=At.groups;for(let ie=0,se=Bt.length;ie<se;ie++){const Jt=Bt[ie],Se=Ot[Jt.materialIndex];Se&&Se.visible&&U.push(C,At,Se,lt,bt.z,Jt)}}else Ot.visible&&U.push(C,At,Ot,lt,bt.z,null)}}const Tt=C.children;for(let At=0,Ot=Tt.length;At<Ot;At++)La(Tt[At],Q,lt,ct)}function _s(C,Q,lt,ct){const{opaque:$,transmissive:Tt,transparent:At}=C;N.setupLightsView(lt),at===!0&&Wt.setGlobalState(L.clippingPlanes,lt),ct&&Ft.viewport(ot.copy(ct)),$.length>0&&di($,Q,lt),Tt.length>0&&di(Tt,Q,lt),At.length>0&&di(At,Q,lt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function vs(C,Q,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[ct.id]===void 0&&(N.state.transmissionRenderTarget[ct.id]=new tr(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?fo:$i,minFilter:Qs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Tt=N.state.transmissionRenderTarget[ct.id],At=ct.viewport||ot;Tt.setSize(At.z*L.transmissionResolutionScale,At.w*L.transmissionResolutionScale);const Ot=L.getRenderTarget(),Bt=L.getActiveCubeFace(),ie=L.getActiveMipmapLevel();L.setRenderTarget(Tt),L.getClearColor(G),K=L.getClearAlpha(),K<1&&L.setClearColor(16777215,.5),L.clear(),le&&Ct.render(lt);const se=L.toneMapping;L.toneMapping=xs;const Jt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),N.setupLightsView(ct),at===!0&&Wt.setGlobalState(L.clippingPlanes,ct),di(C,lt,ct),re.updateMultisampleRenderTarget(Tt),re.updateRenderTargetMipmap(Tt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ue=0,je=Q.length;Ue<je;Ue++){const Ze=Q[Ue],{object:we,geometry:jt,material:Fe,group:ye}=Ze;if(Fe.side===Aa&&we.layers.test(ct.layers)){const Le=Fe.side;Fe.side=ti,Fe.needsUpdate=!0,Ss(we,lt,ct,jt,Fe,ye),Fe.side=Le,Fe.needsUpdate=!0,Se=!0}}Se===!0&&(re.updateMultisampleRenderTarget(Tt),re.updateRenderTargetMipmap(Tt))}L.setRenderTarget(Ot,Bt,ie),L.setClearColor(G,K),Jt!==void 0&&(ct.viewport=Jt),L.toneMapping=se}function di(C,Q,lt){const ct=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,Tt=C.length;$<Tt;$++){const At=C[$],{object:Ot,geometry:Bt,group:ie}=At;let se=At.material;se.allowOverride===!0&&ct!==null&&(se=ct),Ot.layers.test(lt.layers)&&Ss(Ot,Q,lt,Bt,se,ie)}}function Ss(C,Q,lt,ct,$,Tt){C.onBeforeRender(L,Q,lt,ct,$,Tt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(L,Q,lt,ct,C,Tt),$.transparent===!0&&$.side===Aa&&$.forceSinglePass===!1?($.side=ti,$.needsUpdate=!0,L.renderBufferDirect(lt,Q,ct,$,C,Tt),$.side=gs,$.needsUpdate=!0,L.renderBufferDirect(lt,Q,ct,$,C,Tt),$.side=Aa):L.renderBufferDirect(lt,Q,ct,$,C,Tt),C.onAfterRender(L,Q,lt,ct,$,Tt)}function Bi(C,Q,lt){Q.isScene!==!0&&(Q=Vt);const ct=qt.get(C),$=N.state.lights,Tt=N.state.shadowsArray,At=$.state.version,Ot=ft.getParameters(C,$.state,Tt,Q,lt),Bt=ft.getProgramCacheKey(Ot);let ie=ct.programs;ct.environment=C.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(C.isMeshStandardMaterial?E:O).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",ue),ie=new Map,ct.programs=ie);let se=ie.get(Bt);if(se!==void 0){if(ct.currentProgram===se&&ct.lightsStateVersion===At)return Rl(C,Ot),se}else Ot.uniforms=ft.getUniforms(C),C.onBeforeCompile(Ot,L),se=ft.acquireProgram(Ot,Bt),ie.set(Bt,se),ct.uniforms=Ot.uniforms;const Jt=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Jt.clippingPlanes=Wt.uniform),Rl(C,Ot),ct.needsLights=ys(C),ct.lightsStateVersion=At,ct.needsLights&&(Jt.ambientLightColor.value=$.state.ambient,Jt.lightProbe.value=$.state.probe,Jt.directionalLights.value=$.state.directional,Jt.directionalLightShadows.value=$.state.directionalShadow,Jt.spotLights.value=$.state.spot,Jt.spotLightShadows.value=$.state.spotShadow,Jt.rectAreaLights.value=$.state.rectArea,Jt.ltc_1.value=$.state.rectAreaLTC1,Jt.ltc_2.value=$.state.rectAreaLTC2,Jt.pointLights.value=$.state.point,Jt.pointLightShadows.value=$.state.pointShadow,Jt.hemisphereLights.value=$.state.hemi,Jt.directionalShadowMap.value=$.state.directionalShadowMap,Jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Jt.spotShadowMap.value=$.state.spotShadowMap,Jt.spotLightMatrix.value=$.state.spotLightMatrix,Jt.spotLightMap.value=$.state.spotLightMap,Jt.pointShadowMap.value=$.state.pointShadowMap,Jt.pointShadowMatrix.value=$.state.pointShadowMatrix),ct.currentProgram=se,ct.uniformsList=null,se}function xo(C){if(C.uniformsList===null){const Q=C.currentProgram.getUniforms();C.uniformsList=Au.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function Rl(C,Q){const lt=qt.get(C);lt.outputColorSpace=Q.outputColorSpace,lt.batching=Q.batching,lt.batchingColor=Q.batchingColor,lt.instancing=Q.instancing,lt.instancingColor=Q.instancingColor,lt.instancingMorph=Q.instancingMorph,lt.skinning=Q.skinning,lt.morphTargets=Q.morphTargets,lt.morphNormals=Q.morphNormals,lt.morphColors=Q.morphColors,lt.morphTargetsCount=Q.morphTargetsCount,lt.numClippingPlanes=Q.numClippingPlanes,lt.numIntersection=Q.numClipIntersection,lt.vertexAlphas=Q.vertexAlphas,lt.vertexTangents=Q.vertexTangents,lt.toneMapping=Q.toneMapping}function Cl(C,Q,lt,ct,$){Q.isScene!==!0&&(Q=Vt),re.resetTextureUnits();const Tt=Q.fog,At=ct.isMeshStandardMaterial?Q.environment:null,Ot=R===null?L.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:co,Bt=(ct.isMeshStandardMaterial?E:O).get(ct.envMap||At),ie=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,se=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Jt=!!lt.morphAttributes.position,Se=!!lt.morphAttributes.normal,Ue=!!lt.morphAttributes.color;let je=xs;ct.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(je=L.toneMapping);const Ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=Ze!==void 0?Ze.length:0,jt=qt.get(ct),Fe=N.state.lights;if(at===!0&&(Mt===!0||C!==J)){const Mn=C===J&&ct.id===V;Wt.setState(ct,C,Mn)}let ye=!1;ct.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Fe.state.version||jt.outputColorSpace!==Ot||$.isBatchedMesh&&jt.batching===!1||!$.isBatchedMesh&&jt.batching===!0||$.isBatchedMesh&&jt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&jt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&jt.instancing===!1||!$.isInstancedMesh&&jt.instancing===!0||$.isSkinnedMesh&&jt.skinning===!1||!$.isSkinnedMesh&&jt.skinning===!0||$.isInstancedMesh&&jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&jt.instancingMorph===!1&&$.morphTexture!==null||jt.envMap!==Bt||ct.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Wt.numPlanes||jt.numIntersection!==Wt.numIntersection)||jt.vertexAlphas!==ie||jt.vertexTangents!==se||jt.morphTargets!==Jt||jt.morphNormals!==Se||jt.morphColors!==Ue||jt.toneMapping!==je||jt.morphTargetsCount!==we)&&(ye=!0):(ye=!0,jt.__version=ct.version);let Le=jt.currentProgram;ye===!0&&(Le=Bi(ct,Q,$));let na=!1,Pn=!1,Oa=!1;const Pe=Le.getUniforms(),ln=jt.uniforms;if(Ft.useProgram(Le.program)&&(na=!0,Pn=!0,Oa=!0),ct.id!==V&&(V=ct.id,Pn=!0),na||J!==C){Ft.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",C.projectionMatrix),Pe.setValue(H,"viewMatrix",C.matrixWorldInverse);const Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,Rt.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,Pn=!0,Oa=!0)}if($.isSkinnedMesh){Pe.setOptional(H,$,"bindMatrix"),Pe.setOptional(H,$,"bindMatrixInverse");const Mn=$.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pe.setValue(H,"boneTexture",Mn.boneTexture,re))}$.isBatchedMesh&&(Pe.setOptional(H,$,"batchingTexture"),Pe.setValue(H,"batchingTexture",$._matricesTexture,re),Pe.setOptional(H,$,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",$._indirectTexture,re),Pe.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",$._colorsTexture,re));const qn=lt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ne.update($,lt,Le),(Pn||jt.receiveShadow!==$.receiveShadow)&&(jt.receiveShadow=$.receiveShadow,Pe.setValue(H,"receiveShadow",$.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ln.envMap.value=Bt,ln.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(ln.envMapIntensity.value=Q.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=h2()),Pn&&(Pe.setValue(H,"toneMappingExposure",L.toneMappingExposure),jt.needsLights&&go(ln,Oa),Tt&&ct.fog===!0&&Xt.refreshFogUniforms(ln,Tt),Xt.refreshMaterialUniforms(ln,ct,xt,dt,N.state.transmissionRenderTarget[C.id]),Au.upload(H,xo(jt),ln,re)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Au.upload(H,xo(jt),ln,re),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Pe.setValue(H,"center",$.center),Pe.setValue(H,"modelViewMatrix",$.modelViewMatrix),Pe.setValue(H,"normalMatrix",$.normalMatrix),Pe.setValue(H,"modelMatrix",$.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Mn=ct.uniformsGroups;for(let Cn=0,_o=Mn.length;Cn<_o;Cn++){const ge=Mn[Cn];Lt.update(ge,Le),Lt.bind(ge,Le)}}return Le}function go(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function ys(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Q,lt){const ct=qt.get(C);ct.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=Q,qt.get(C.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:lt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){const lt=qt.get(C);lt.__webglFramebuffer=Q,lt.__useDefaultFramebuffer=Q===void 0};const Bu=H.createFramebuffer();this.setRenderTarget=function(C,Q=0,lt=0){R=C,k=Q,w=lt;let ct=!0,$=null,Tt=!1,At=!1;if(C){const Bt=qt.get(C);if(Bt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(H.FRAMEBUFFER,null),ct=!1;else if(Bt.__webglFramebuffer===void 0)re.setupRenderTarget(C);else if(Bt.__hasExternalTextures)re.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Jt=C.depthTexture;if(Bt.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(C)}}const ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(At=!0);const se=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(se[Q])?$=se[Q][lt]:$=se[Q],Tt=!0):C.samples>0&&re.useMultisampledRTT(C)===!1?$=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(se)?$=se[lt]:$=se,ot.copy(C.viewport),ht.copy(C.scissor),Y=C.scissorTest}else ot.copy(ve).multiplyScalar(xt).floor(),ht.copy(B).multiplyScalar(xt).floor(),Y=pt;if(lt!==0&&($=Bu),Ft.bindFramebuffer(H.FRAMEBUFFER,$)&&ct&&Ft.drawBuffers(C,$),Ft.viewport(ot),Ft.scissor(ht),Ft.setScissorTest(Y),Tt){const Bt=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Bt.__webglTexture,lt)}else if(At){const Bt=Q;for(let ie=0;ie<C.textures.length;ie++){const se=qt.get(C.textures[ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ie,se.__webglTexture,lt,Bt)}}else if(C!==null&&lt!==0){const Bt=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Bt.__webglTexture,lt)}V=-1},this.readRenderTargetPixels=function(C,Q,lt,ct,$,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt){Ft.bindFramebuffer(H.FRAMEBUFFER,Bt);try{const ie=C.textures[Ot],se=ie.format,Jt=ie.type;if(!ee.textureFormatReadable(se)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Jt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-ct&&lt>=0&&lt<=C.height-$&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(Q,lt,ct,$,oe.convert(se),oe.convert(Jt),Tt))}finally{const ie=R!==null?qt.get(R).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(C,Q,lt,ct,$,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt)if(Q>=0&&Q<=C.width-ct&&lt>=0&&lt<=C.height-$){Ft.bindFramebuffer(H.FRAMEBUFFER,Bt);const ie=C.textures[Ot],se=ie.format,Jt=ie.type;if(!ee.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(Q,lt,ct,$,oe.convert(se),oe.convert(Jt),0);const Ue=R!==null?qt.get(R).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,Ue);const je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ib(H,je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.deleteBuffer(Se),H.deleteSync(je),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,lt=0){const ct=Math.pow(2,-lt),$=Math.floor(C.image.width*ct),Tt=Math.floor(C.image.height*ct),At=Q!==null?Q.x:0,Ot=Q!==null?Q.y:0;re.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,At,Ot,$,Tt),Ft.unbindTexture()};const wl=H.createFramebuffer(),Dl=H.createFramebuffer();this.copyTextureToTexture=function(C,Q,lt=null,ct=null,$=0,Tt=null){Tt===null&&($!==0?(yl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=$,$=0):Tt=0);let At,Ot,Bt,ie,se,Jt,Se,Ue,je;const Ze=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(lt!==null)At=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Bt=lt.isBox3?lt.max.z-lt.min.z:1,ie=lt.min.x,se=lt.min.y,Jt=lt.isBox3?lt.min.z:0;else{const qn=Math.pow(2,-$);At=Math.floor(Ze.width*qn),Ot=Math.floor(Ze.height*qn),C.isDataArrayTexture?Bt=Ze.depth:C.isData3DTexture?Bt=Math.floor(Ze.depth*qn):Bt=1,ie=0,se=0,Jt=0}ct!==null?(Se=ct.x,Ue=ct.y,je=ct.z):(Se=0,Ue=0,je=0);const we=oe.convert(Q.format),jt=oe.convert(Q.type);let Fe;Q.isData3DTexture?(re.setTexture3D(Q,0),Fe=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(re.setTexture2DArray(Q,0),Fe=H.TEXTURE_2D_ARRAY):(re.setTexture2D(Q,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),Le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),na=H.getParameter(H.UNPACK_SKIP_PIXELS),Pn=H.getParameter(H.UNPACK_SKIP_ROWS),Oa=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,se),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);const Pe=C.isDataArrayTexture||C.isData3DTexture,ln=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){const qn=qt.get(C),Mn=qt.get(Q),Cn=qt.get(qn.__renderTarget),_o=qt.get(Mn.__renderTarget);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let ge=0;ge<Bt;ge++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,$,Jt+ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(Q).__webglTexture,Tt,je+ge)),H.blitFramebuffer(ie,se,At,Ot,Se,Ue,At,Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||qt.has(C)){const qn=qt.get(C),Mn=qt.get(Q);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,wl),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Dl);for(let Cn=0;Cn<Bt;Cn++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qn.__webglTexture,$,Jt+Cn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qn.__webglTexture,$),ln?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,Tt,je+Cn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,Tt),$!==0?H.blitFramebuffer(ie,se,At,Ot,Se,Ue,At,Ot,H.COLOR_BUFFER_BIT,H.NEAREST):ln?H.copyTexSubImage3D(Fe,Tt,Se,Ue,je+Cn,ie,se,At,Ot):H.copyTexSubImage2D(Fe,Tt,Se,Ue,ie,se,At,Ot);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,Tt,Se,Ue,je,At,Ot,Bt,we,jt,Ze.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,Tt,Se,Ue,je,At,Ot,Bt,we,Ze.data):H.texSubImage3D(Fe,Tt,Se,Ue,je,At,Ot,Bt,we,jt,Ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Se,Ue,At,Ot,we,jt,Ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Se,Ue,Ze.width,Ze.height,we,Ze.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Se,Ue,At,Ot,we,jt,Ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,na),H.pixelStorei(H.UNPACK_SKIP_ROWS,Pn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Oa),Tt===0&&Q.generateMipmaps&&H.generateMipmap(Fe),Ft.unbindTexture()},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?re.setTextureCube(C,0):C.isData3DTexture?re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?re.setTexture2DArray(C,0):re.setTexture2D(C,0),Ft.unbindTexture()},this.resetState=function(){k=0,w=0,R=null,Ft.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const pv={type:"change"},Kp={type:"start"},Qv={type:"end"},vu=new Wp,mv=new ds,p2=Math.cos(70*Fb.DEG2RAD),vn=new rt,$n=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6;class m2 extends AE{constructor(e,i=null){super(e,i),this.state=qe.NONE,this.target=new rt,this.cursor=new rt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:io.ROTATE,MIDDLE:io.DOLLY,RIGHT:io.PAN},this.touches={ONE:eo.ROTATE,TWO:eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new rt,this._lastQuaternion=new $s,this._lastTargetPosition=new rt,this._quat=new $s().setFromUnitVectors(e.up,new rt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new X_,this._sphericalDelta=new X_,this._scale=1,this._panOffset=new rt,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new rt,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g2.bind(this),this._onPointerDown=x2.bind(this),this._onPointerUp=_2.bind(this),this._onContextMenu=T2.bind(this),this._onMouseWheel=y2.bind(this),this._onKeyDown=M2.bind(this),this._onTouchStart=b2.bind(this),this._onTouchMove=E2.bind(this),this._onMouseDown=v2.bind(this),this._onMouseMove=S2.bind(this),this._interceptControlDown=A2.bind(this),this._interceptControlUp=R2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pv),this.update(),this.state=qe.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),c<-Math.PI?c+=$n:c>Math.PI&&(c-=$n),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new rt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const p=new rt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(vu.origin.copy(this.object.position),vu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vu.direction))<p2?this.object.lookAt(this.target):(mv.setFromNormalAndCoplanarPoint(this.object.up,this.target),vu.intersectPlane(mv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(pv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;vn.copy(c).sub(this.target);let f=vn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new de,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function x2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function g2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function _2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qv),this.state=qe.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function v2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case io.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=qe.DOLLY;break;case io.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}break;case io.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Kp)}function S2(o){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function y2(o){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(o.preventDefault(),this.dispatchEvent(Kp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Qv))}function M2(o){this.enabled!==!1&&this._handleKeyDown(o)}function b2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case eo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=qe.TOUCH_ROTATE;break;case eo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=qe.TOUCH_DOLLY_PAN;break;case eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Kp)}function E2(o){switch(this._trackPointer(o),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=qe.NONE}}function T2(o){this.enabled!==!1&&o.preventDefault()}function A2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let zp=()=>{};function Jv(){zp(),zp=()=>{}}function C2(o,e,i){Jv();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},c=new uE;c.background=new Ce(3423568);const f=new Ti(42,9/16,.1,100);let h;try{h=new d2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new m2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,c.add(new SE(16777215,6713472,2.1));const x=new bE(16777215,2);x.position.set(4,7,5),c.add(x);const p=(v,U,N,D,P,L=c)=>{const z=new Ua(v,new gE({color:U}));return z.position.set(N,D,P),L.add(z),z};p(new El(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,c.add(new TE(20,20,8884643,6712957));function _(v){const U=new ml;c.add(U),p(new Nu(.25,.65,4,8),v,0,1.03,0,U),p(new Zp(.24,16,12),v,0,1.72,0,U);for(const N of[-.14,.14])p(new Nu(.095,.48,4,8),v,N,.37,0,U);return p(new po(.12,.09,.1),2435382,0,1.72,.22,U),U}const m=_(8829413),S=_(14984842);p(new Lu(.65,.65,.1,32),9205348,0,.85,0),p(new Lu(.08,.12,.8,16),7234397,0,.4,0);function M(v=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),v){const U=r.angle*Math.PI/180,N=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(U)*N,r.height,Math.cos(U)*N),d.target.set(0,1,0),d.update()}}M();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[v,U,N,D,P]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const L=document.createElement("label");L.textContent=U+" ";const z=document.createElement("span");z.textContent=r[v],L.append(z);const k=document.createElement("input");k.type="range",k.min=N,k.max=D,k.step=P,k.value=r[v],k.addEventListener("input",()=>{r[v]=Number(k.value),z.textContent=k.value,M(!["a","az","b","bz"].includes(v)),i()}),L.append(k),T.append(L)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(c,f)}y(),zp=()=>{cancelAnimationFrame(A),d.dispose(),c.traverse(v=>{v.geometry?.dispose(),v.material&&v.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const w2="https://www.googleapis.com/auth/drive.readonly",xv="https://www.googleapis.com/auth/drive",Ea="https://www.googleapis.com/drive/v3/files",Su={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function Ta(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function js(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",c=await(await Ta(o,Ea+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(c.files.length!==1||c.nextPageToken)throw new Error("Expected one "+i+" in folder");return c.files[0].id}function gv({token:o,id:e,video:i=!1}){const[r,c]=en.useState(""),[f,h]=en.useState("");return en.useEffect(()=>{let d=!0,x="";return c(""),h(""),e&&Ta(o,Ea+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(x=URL.createObjectURL(p),c(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?ut.createElement("small",null,f):r?i?ut.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):ut.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):ut.createElement("small",null,"Loading media…"):ut.createElement("small",null,"Drive backup pending")}function D2({onEditor:o}){const[e,i]=en.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,c]=en.useState(""),[f,h]=en.useState(""),[d,x]=en.useState(null),[p,_]=en.useState(""),[m,S]=en.useState(!1),[M,T]=en.useState(!1),[A,y]=en.useState(!1),[v,U]=en.useState(""),[N,D]=en.useState(null),[P,L]=en.useState(""),z=en.useRef(void 0);en.useEffect(()=>{const Y=document.createElement("script");return Y.src="https://accounts.google.com/gsi/client",Y.async=!0,Y.onload=()=>S(!0),Y.onerror=()=>_("Google Identity Services failed to load"),document.head.appendChild(Y),()=>{Y.remove(),window.clearTimeout(z.current)}},[]);function k(){window.clearTimeout(z.current),h(""),x(null),y(!1),D(null),U("")}function w(Y=!1){_(""),Y||k();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:Y?xv:w2,include_granted_scopes:!0,callback:K=>{if(K.error||!K.access_token){_(K.error||"Authorization failed");return}h(K.access_token),y(String(K.scope||"").split(" ").includes(xv)),window.clearTimeout(z.current),z.current=window.setTimeout(()=>{k(),_("Session expired; reconnect Google Drive")},Math.max(0,(Number(K.expires_in)||3600)-30)*1e3)},error_callback:()=>_("Google authorization cancelled or failed")}).requestAccessToken({prompt:"consent"})}catch(G){_(String(G))}}async function R(){T(!0),x(null),D(null),U(""),_("");try{const Y=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if((await(await Ta(f,Ea+"/"+encodeURIComponent(Y)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");const K=await js(f,Y,"SER001"),W=await js(f,K,"episodes"),dt=await js(f,W,"EP001"),xt=await js(f,dt,"episode.json"),It=await(await Ta(f,Ea+"/"+xt+"?alt=media")).text(),Zt=JSON.parse(It);if(!Array.isArray(Zt.scenes)||!Array.isArray(Zt.asset_refs)||typeof Zt.title!="string")throw new Error("Invalid episode manifest");x(Zt),D({id:xt,ep:dt,series:K,original:It}),U(JSON.stringify(Zt,null,2))}catch(Y){_(String(Y))}finally{T(!1)}}function V(Y){const G=JSON.parse(Y);if(!d||G.series_id!==d.series_id||G.episode_id!==d.episode_id||typeof G.title!="string"||!Array.isArray(G.asset_refs)||!Array.isArray(G.scenes)||G.asset_refs.some(K=>!K||typeof K.id!="string")||G.scenes.some(K=>!K||typeof K.scene_id!="string"||!K.generation))throw new Error("Invalid manifest or episode identity mismatch");return G}async function J(Y,G,K){const W="'"+Y+"' in parents and trashed = false and name = '"+G+"'",dt=await(await Ta(f,Ea+"?"+new URLSearchParams({q:W,fields:"files(id),nextPageToken"}))).json();if(dt.files.length||dt.nextPageToken)throw new Error("File already exists: "+G);const xt="jkai_"+crypto.randomUUID(),It=new Blob(["--"+xt+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:G,parents:[Y]}),`\r
--`+xt+`\r
Content-Type: `+(K.type||"application/octet-stream")+`\r
\r
`,K,`\r
--`+xt+`--\r
`]),Zt=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+f,"Content-Type":"multipart/related; boundary="+xt},body:It});if(!Zt.ok)throw new Error("Upload failed: "+Zt.status);return await Zt.json()}async function ot(){if(!(!N||!A||M)){T(!0),_(""),L("");try{const Y=V(v),G=await(await Ta(f,Ea+"/"+N.id+"?alt=media")).text();if(G!==N.original)throw new Error("Manifest changed remotely; reload before saving");if(d?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const K=new Date().toISOString().replace(/[^0-9]/g,"");if(await J(N.ep,"episode.backup."+K+".json",new Blob([G],{type:"application/json"})),await(await Ta(f,Ea+"/"+N.id+"?alt=media")).text()!==G)throw new Error("Concurrent change detected; backup retained");Y.version=Math.max(Number(Y.version)||0,Number(JSON.parse(G).version)||0)+1,Y.updated_at=new Date().toISOString();const dt=JSON.stringify(Y,null,2),xt=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+N.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+f,"Content-Type":"application/json"},body:dt});if(!xt.ok)throw new Error("Save failed: "+xt.status);const It=await(await Ta(f,Ea+"/"+N.id+"?alt=media")).text();if(It!==dt)throw new Error("Save readback mismatch");D({...N,original:It}),x(Y),U(dt),L("Manifest saved and verified")}catch(Y){_(String(Y))}finally{T(!1)}}}async function ht(Y,G,K){if(!(!N||!A||M)){T(!0),_(""),L("");try{const W=V(v),dt=Y==="asset"?W.asset_refs[G]:W.scenes[G];if(!dt)throw new Error("Invalid target");if(Y==="previz"&&!dt.previz)throw new Error("No previz record");const xt=K.name.split(".").pop()?.toLowerCase()||"";if(Y==="asset"?!["png","jpg","jpeg","webp"].includes(xt):xt!=="mp4")throw new Error("Unsupported file extension");const It=Y==="asset"?dt.id:dt.scene_id+"_"+dt.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(It))throw new Error("Invalid asset ID");if(K.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const Zt=Y==="asset"?await js(f,await js(f,N.series,"assets"),"characters"):await js(f,N.ep,Y==="shot"?"shots":"previz"),ve=It+"_"+Y+"_v"+String(dt.version||1).padStart(3,"0")+"."+xt;if(!window.confirm("Upload "+ve+" to Drive?"))return;const B=await J(Zt,ve,K),pt=await(await Ta(f,Ea+"/"+B.id+"?fields=id,size,parents")).json();if(Number(pt.size)!==K.size||!pt.parents?.includes(Zt))throw new Error("Upload verification failed");Y==="asset"?dt.file_id=B.id:Y==="shot"?dt.generation.output_file_id=B.id:dt.previz.file_id=B.id,U(JSON.stringify(W,null,2)),L("Media uploaded. Save manifest to register the file ID.")}catch(W){_(String(W))}finally{T(!1)}}}return ut.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},ut.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},ut.createElement("strong",null,"JKAI020 · Animation Studio"),ut.createElement("button",{disabled:M,onClick:o},"Local 3D sandbox")),ut.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},ut.createElement("h1",null,"Google Drive Studio"),ut.createElement("div",{style:Su},f?ut.createElement(ut.Fragment,null,ut.createElement("label",null,"Animation Studio folder URL or ID",ut.createElement("input",{disabled:M,value:r,onChange:Y=>{c(Y.target.value),x(null),D(null),U("")}})),ut.createElement("button",{disabled:M||!r.trim(),onClick:R},M?"Loading…":"Load / refresh production")," ",ut.createElement("button",{disabled:M,onClick:()=>{window.google.accounts.oauth2.revoke(f,()=>{}),k()}},"Disconnect")):ut.createElement(ut.Fragment,null,ut.createElement("label",null,"Google OAuth client ID",ut.createElement("input",{value:e,onChange:Y=>i(Y.target.value),placeholder:"…apps.googleusercontent.com"})),ut.createElement("button",{disabled:!m||!e.trim(),onClick:()=>w(!1)},"Connect Google Drive")),f&&!A&&ut.createElement("button",{disabled:M,onClick:()=>w(!0)},"Enable Drive editing"),ut.createElement("p",null,A?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),P&&ut.createElement("p",{role:"status"},P),p&&ut.createElement("p",{role:"alert"},p)),f&&d&&ut.createElement(ut.Fragment,null,ut.createElement("h1",null,d.title),ut.createElement("p",null,d.series_id," / ",d.episode_id," · ",d.duration_sec,"s · ",d.aspect_ratio," · ",d.status),A&&ut.createElement("section",{style:Su},ut.createElement("h2",null,"Manifest Import / Save"),ut.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:M,onChange:async Y=>{try{const G=Y.target.files?.[0];if(G){const K=await G.text();V(K),U(K),_("")}}catch(G){_(String(G))}}}),ut.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:M,value:v,onChange:Y=>U(Y.target.value)}),ut.createElement("button",{disabled:M||!N,onClick:ot},"Save manifest to Drive")),ut.createElement("h2",null,"Characters"),ut.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},d.asset_refs.map((Y,G)=>ut.createElement("article",{key:Y.id,style:Su},ut.createElement("h3",null,Y.id),ut.createElement(gv,{token:f,id:Y.file_id}),ut.createElement("p",null,Y.description),A&&ut.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:M,onChange:K=>{const W=K.target.files?.[0];W&&ht("asset",G,W)}})))),ut.createElement("h2",null,"Scenes"),ut.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},d.scenes.map((Y,G)=>ut.createElement("article",{key:Y.scene_id,style:Su},ut.createElement("h3",null,Y.scene_id),ut.createElement(gv,{token:f,id:Y.generation?.output_file_id||null,video:!0}),ut.createElement("p",null,Y.action),ut.createElement("p",null,Y.duration_sec,"s · ",Y.status),ut.createElement("p",null,Y.previz?"Previz registered":"Previz missing"),A&&ut.createElement(ut.Fragment,null,ut.createElement("label",null,"Shot MP4",ut.createElement("input",{type:"file",accept:"video/mp4",disabled:M,onChange:K=>{const W=K.target.files?.[0];W&&ht("shot",G,W)}})),Y.previz&&ut.createElement("label",null,"Previz MP4",ut.createElement("input",{type:"file",accept:"video/mp4",disabled:M,onChange:K=>{const W=K.target.files?.[0];W&&ht("previz",G,W)}})))))))))}const U2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function N2({shot:o,onSave:e,identity:i}){const r=en.useRef(null),c=en.useRef({shot:o,onSave:e});return c.current={shot:o,onSave:e},en.useEffect(()=>{const f=structuredClone(c.current.shot);return C2(r.current,f,()=>{f.blocking&&c.current.onSave({...f.blocking})}),Jv},[i,o.camera]),ut.createElement("div",{className:"panel"},ut.createElement("div",{className:"row"},ut.createElement("h2",null,"Previz Monitor"),ut.createElement("small",null,"9:16 · ",o.camera)),ut.createElement("div",{className:"preview"},ut.createElement("div",{ref:r,style:{lineHeight:0}})),ut.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function L2(){const{project:o,ei:e,si:i,hi:r,edit:c,select:f}=jM(),[h,d]=en.useState(!0),[x,p]=en.useState("Previz"),[_,m]=en.useState(!0),[S,M]=en.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],v=D=>c(P=>Object.assign(P.episodes[e].scenes[i].shots[r],D));function U(D){const P=prompt("Name")?.trim();P&&(c(L=>{const z=L.episodes[e],k=z.scenes[i];D==="episode"&&L.episodes.push({name:P,script:"",scenes:[{name:"SC01",shots:[no()]}]}),D==="scene"&&z.scenes.push({name:P,shots:[no()]}),D==="shot"&&k.shots.push(no(P)),D==="asset"&&L.assets.push({name:P,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,A.shots.length))}function N(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),P=document.createElement("a");P.href=D,P.download="jkai020-project.json",P.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?ut.createElement(D2,{onEditor:()=>d(!1)}):ut.createElement(ut.Fragment,null,ut.createElement("header",null,ut.createElement("div",null,ut.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!_)},"☰"),ut.createElement("strong",null,"JKAI020"),ut.createElement("small",null,"AI Animation Studio")),ut.createElement("div",null,ut.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),ut.createElement("span",{className:"status"},"REACT PREVIEW")," ",ut.createElement("button",{onClick:()=>M(!S)},"Inspector"))),ut.createElement("div",{className:"layout "+(_?"":"no-left ")+(S?"":"no-right")},_&&ut.createElement("aside",{className:"left"},ut.createElement("h2",null,"Production"),ut.createElement("label",null,"Series",ut.createElement("input",{value:o.series,onChange:D=>c(P=>{P.series=D.target.value})})),ut.createElement("div",{className:"tree"},ut.createElement("h3",null,"Episodes"),o.episodes.map((D,P)=>ut.createElement("button",{key:P,className:e===P?"active":"",onClick:()=>f(P,0,0)},D.name)),ut.createElement("button",{onClick:()=>U("episode")},"＋ Episode"),ut.createElement("h3",null,"Scenes"),T.scenes.map((D,P)=>ut.createElement("button",{key:P,className:"scene "+(i===P?"active":""),onClick:()=>f(e,P,0)},D.name)),ut.createElement("button",{onClick:()=>U("scene")},"＋ Scene"),ut.createElement("h3",null,"Shots"),A.shots.map((D,P)=>ut.createElement("button",{key:P,className:"shot "+(r===P?"active":""),onClick:()=>f(e,i,P)},D.name)),ut.createElement("button",{onClick:()=>U("shot")},"＋ Shot"))),ut.createElement("main",null,ut.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),ut.createElement("h1",null,y.name),ut.createElement("nav",null,U2.map(D=>ut.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>p(D)},D))),x==="Story"?ut.createElement("div",{className:"panel"},ut.createElement("h2",null,"Episode Script"),ut.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>c(P=>{P.episodes[e].script=D.target.value})})):x==="Assets"?ut.createElement("div",{className:"panel"},ut.createElement("div",{className:"row"},ut.createElement("h2",null,"Asset Library"),ut.createElement("button",{onClick:()=>U("asset")},"＋ Asset")),ut.createElement("div",{className:"cards"},o.assets.map((D,P)=>ut.createElement("div",{className:"card",key:P},ut.createElement("small",null,D.type),ut.createElement("p",null,D.name))))):x==="Previz"?ut.createElement(ut.Fragment,null,ut.createElement(N2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>v({blocking:D})}),ut.createElement("div",{className:"panel"},ut.createElement("div",{className:"row"},ut.createElement("h2",null,"Scene Timeline"),ut.createElement("small",null,A.shots.reduce((D,P)=>D+P.duration,0)," sec")),ut.createElement("div",{className:"timeline"},A.shots.map((D,P)=>ut.createElement("button",{key:P,className:r===P?"active":"",onClick:()=>f(e,i,P)},D.name,ut.createElement("small",null,D.duration," sec")))))):ut.createElement("div",{className:"panel"},ut.createElement("h2",null,x," Studio"),ut.createElement("p",{className:"notice"},"연동 예정"))),S&&ut.createElement("aside",{className:"right"},ut.createElement("h2",null,"Shot Inspector"),ut.createElement("label",null,"Shot name",ut.createElement("input",{value:y.name,onChange:D=>v({name:D.target.value})})),ut.createElement("label",null,"Duration (sec)",ut.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>v({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),ut.createElement("label",null,"Camera",ut.createElement("select",{value:y.camera,onChange:D=>v({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>ut.createElement("option",{key:D},D)))),ut.createElement("label",null,"Direction",ut.createElement("textarea",{value:y.direction,onChange:D=>v({direction:D.target.value})})),ut.createElement("label",null,"Status",ut.createElement("select",{value:y.status,onChange:D=>v({status:D.target.value})},["Draft","Review","Approved"].map(D=>ut.createElement("option",{key:D},D)))),ut.createElement("h3",null,"Storage"),ut.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),ut.createElement("button",{onClick:N},"Export project JSON"))))}GM.createRoot(document.getElementById("root")).render(ut.createElement(L2,null));
