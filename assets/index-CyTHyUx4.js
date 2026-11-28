(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function NM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ud={exports:{}},ce={};var n_;function LM(){if(n_)return ce;n_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function L(B,dt,$){this.props=B,this.context=dt,this.refs=v,this.updater=$||A}L.prototype.isReactComponent={},L.prototype.setState=function(B,dt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,dt,"setState")},L.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=L.prototype;function D(B,dt,$){this.props=B,this.context=dt,this.refs=v,this.updater=$||A}var P=D.prototype=new U;P.constructor=D,y(P,L.prototype),P.isPureReactComponent=!0;var N=Array.isArray;function z(){}var X={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(B,dt,$){var nt=$.ref;return{$$typeof:o,type:B,key:dt,ref:nt!==void 0?nt:null,props:$}}function V(B,dt){return R(B.type,dt,B.props)}function Z(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function st(B){var dt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return dt[$]})}var ht=/\/+/g;function ut(B,dt){return typeof B=="object"&&B!==null&&B.key!=null?st(""+B.key):dt.toString(36)}function q(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(z,z):(B.status="pending",B.then(function(dt){B.status==="pending"&&(B.status="fulfilled",B.value=dt)},function(dt){B.status==="pending"&&(B.status="rejected",B.reason=dt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ot(B,dt,$,nt,Mt){var Pt=typeof B;(Pt==="undefined"||Pt==="boolean")&&(B=null);var Rt=!1;if(B===null)Rt=!0;else switch(Pt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(B.$$typeof){case o:case e:Rt=!0;break;case _:return Rt=B._init,ot(Rt(B._payload),dt,$,nt,Mt)}}if(Rt)return Mt=Mt(B),Rt=nt===""?"."+ut(B,0):nt,N(Mt)?($="",Rt!=null&&($=Rt.replace(ht,"$&/")+"/"),ot(Mt,dt,$,"",function(oe){return oe})):Mt!=null&&(Z(Mt)&&(Mt=V(Mt,$+(Mt.key==null||B&&B.key===Mt.key?"":(""+Mt.key).replace(ht,"$&/")+"/")+Rt)),dt.push(Mt)),1;Rt=0;var bt=nt===""?".":nt+":";if(N(B))for(var Gt=0;Gt<B.length;Gt++)nt=B[Gt],Pt=bt+ut(nt,Gt),Rt+=ot(nt,dt,$,Pt,Mt);else if(Gt=T(B),typeof Gt=="function")for(B=Gt.call(B),Gt=0;!(nt=B.next()).done;)nt=nt.value,Pt=bt+ut(nt,Gt++),Rt+=ot(nt,dt,$,Pt,Mt);else if(Pt==="object"){if(typeof B.then=="function")return ot(q(B),dt,$,nt,Mt);throw dt=String(B),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function Q(B,dt,$){if(B==null)return B;var nt=[],Mt=0;return ot(B,nt,"","",function(Pt){return dt.call($,Pt,Mt++)}),nt}function _t(B){if(B._status===-1){var dt=B._result,$=dt();$.then(function(nt){(B._status===0||B._status===-1)&&(B._status=1,B._result=nt,$.status===void 0&&($.status="fulfilled",$.value=nt))},function(nt){(B._status===0||B._status===-1)&&(B._status=2,B._result=nt,$.status===void 0&&($.status="rejected",$.reason=nt))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var vt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Yt(B){var dt=X.T,$={};$.types=dt!==null?dt.types:null,X.T=$;try{var nt=B(),Mt=X.S;Mt!==null&&Mt($,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(z,vt)}catch(Pt){vt(Pt)}finally{dt!==null&&$.types!==null&&(dt.types=$.types),X.T=dt}}function he(B){var dt=X.T;if(dt!==null){var $=dt.types;$===null?dt.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Yt(he.bind(null,B))}var Te={map:Q,forEach:function(B,dt,$){Q(B,function(){dt.apply(this,arguments)},$)},count:function(B){var dt=0;return Q(B,function(){dt++}),dt},toArray:function(B){return Q(B,function(dt){return dt})||[]},only:function(B){if(!Z(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ce.Activity=m,ce.Children=Te,ce.Component=L,ce.Fragment=i,ce.Profiler=u,ce.PureComponent=D,ce.StrictMode=r,ce.Suspense=x,ce.ViewTransition=S,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(B){return X.H.useMemoCache(B)}},ce.addTransitionType=he,ce.cache=function(B){return function(){return B.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(B,dt,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var nt=y({},B.props),Mt=B.key;if(dt!=null)for(Pt in dt.key!==void 0&&(Mt=""+dt.key),dt)!w.call(dt,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&dt.ref===void 0||(nt[Pt]=dt[Pt]);var Pt=arguments.length-2;if(Pt===1)nt.children=$;else if(1<Pt){for(var Rt=Array(Pt),bt=0;bt<Pt;bt++)Rt[bt]=arguments[bt+2];nt.children=Rt}return R(B.type,Mt,nt)},ce.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},ce.createElement=function(B,dt,$){var nt,Mt={},Pt=null;if(dt!=null)for(nt in dt.key!==void 0&&(Pt=""+dt.key),dt)w.call(dt,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(Mt[nt]=dt[nt]);var Rt=arguments.length-2;if(Rt===1)Mt.children=$;else if(1<Rt){for(var bt=Array(Rt),Gt=0;Gt<Rt;Gt++)bt[Gt]=arguments[Gt+2];Mt.children=bt}if(B&&B.defaultProps)for(nt in Rt=B.defaultProps,Rt)Mt[nt]===void 0&&(Mt[nt]=Rt[nt]);return R(B,Pt,Mt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(B){return{$$typeof:d,render:B}},ce.isValidElement=Z,ce.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:_t}},ce.memo=function(B,dt){return{$$typeof:p,type:B,compare:dt===void 0?null:dt}},ce.startTransition=Yt,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(B){return X.H.use(B)},ce.useActionState=function(B,dt,$){return X.H.useActionState(B,dt,$)},ce.useCallback=function(B,dt){return X.H.useCallback(B,dt)},ce.useContext=function(B){return X.H.useContext(B)},ce.useDebugValue=function(){},ce.useDeferredValue=function(B,dt){return X.H.useDeferredValue(B,dt)},ce.useEffect=function(B,dt){return X.H.useEffect(B,dt)},ce.useEffectEvent=function(B){return X.H.useEffectEvent(B)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(B,dt,$){return X.H.useImperativeHandle(B,dt,$)},ce.useInsertionEffect=function(B,dt){return X.H.useInsertionEffect(B,dt)},ce.useLayoutEffect=function(B,dt){return X.H.useLayoutEffect(B,dt)},ce.useMemo=function(B,dt){return X.H.useMemo(B,dt)},ce.useOptimistic=function(B,dt){return X.H.useOptimistic(B,dt)},ce.useReducer=function(B,dt,$){return X.H.useReducer(B,dt,$)},ce.useRef=function(B){return X.H.useRef(B)},ce.useState=function(B){return X.H.useState(B)},ce.useSyncExternalStore=function(B,dt,$){return X.H.useSyncExternalStore(B,dt,$)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var i_;function Ip(){return i_||(i_=1,ud.exports=LM()),ud.exports}var xn=Ip();const ft=NM(xn);var cd={exports:{}},al={},fd={exports:{}},hd={};var a_;function OM(){return a_||(a_=1,(function(o){function e(q,ot){var Q=q.length;q.push(ot);t:for(;0<Q;){var _t=Q-1>>>1,vt=q[_t];if(0<u(vt,ot))q[_t]=ot,q[Q]=vt,Q=_t;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var ot=q[0],Q=q.pop();if(Q!==ot){q[0]=Q;t:for(var _t=0,vt=q.length,Yt=vt>>>1;_t<Yt;){var he=2*(_t+1)-1,Te=q[he],B=he+1,dt=q[B];if(0>u(Te,Q))B<vt&&0>u(dt,Te)?(q[_t]=dt,q[B]=Q,_t=B):(q[_t]=Te,q[he]=Q,_t=he);else if(B<vt&&0>u(dt,Q))q[_t]=dt,q[B]=Q,_t=B;else break t}}return ot}function u(q,ot){var Q=q.sortIndex-ot.sortIndex;return Q!==0?Q:q.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],p=[],_=1,m=null,S=3,M=!1,T=!1,A=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var ot=i(p);ot!==null;){if(ot.callback===null)r(p);else if(ot.startTime<=q)r(p),ot.sortIndex=ot.expirationTime,e(x,ot);else break;ot=i(p)}}function P(q){if(A=!1,D(q),!T)if(i(x)!==null)T=!0,N||(N=!0,Z());else{var ot=i(p);ot!==null&&ut(P,ot.startTime-q)}}var N=!1,z=-1,X=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<X)}function V(){if(y=!1,N){var q=o.unstable_now();w=q;var ot=!0;try{t:{T=!1,A&&(A=!1,L(z),z=-1),M=!0;var Q=S;try{e:{for(D(q),m=i(x);m!==null&&!(m.expirationTime>q&&R());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,S=m.priorityLevel;var vt=_t(m.expirationTime<=q);if(q=o.unstable_now(),typeof vt=="function"){m.callback=vt,D(q),ot=!0;break e}m===i(x)&&r(x),D(q)}else r(x);m=i(x)}if(m!==null)ot=!0;else{var Yt=i(p);Yt!==null&&ut(P,Yt.startTime-q),ot=!1}}break t}finally{m=null,S=Q,M=!1}ot=void 0}}finally{ot?Z():N=!1}}}var Z;if(typeof U=="function")Z=function(){U(V)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ht=st.port2;st.port1.onmessage=V,Z=function(){ht.postMessage(null)}}else Z=function(){v(V,0)};function ut(q,ot){z=v(function(){q(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var ot=3;break;default:ot=S}var Q=S;S=ot;try{return q()}finally{S=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,ot){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=S;S=q;try{return ot()}finally{S=Q}},o.unstable_scheduleCallback=function(q,ot,Q){var _t=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?_t+Q:_t):Q=_t,q){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=Q+vt,q={id:_++,callback:ot,priorityLevel:q,startTime:Q,expirationTime:vt,sortIndex:-1},Q>_t?(q.sortIndex=Q,e(p,q),i(x)===null&&q===i(p)&&(A?(L(z),z=-1):A=!0,ut(P,Q-_t))):(q.sortIndex=vt,e(x,q),T||M||(T=!0,N||(N=!0,Z()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var ot=S;return function(){var Q=S;S=ot;try{return q.apply(this,arguments)}finally{S=Q}}}})(hd)),hd}var s_;function PM(){return s_||(s_=1,fd.exports=OM()),fd.exports}var dd={exports:{}},On={};var r_;function zM(){if(r_)return On;r_=1;var o=Ip();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:m,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:f,_reason:_}},On.createPortal=function(_,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(_,m,null,S)},On.flushSync=function(_){var m=x.T,S=r.p;try{if(x.T=null,r.p=2,_)return _()}finally{x.T=m,r.p=S,r.d.f()}},On.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(_,m))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(_)},On.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin);r.d.L(_,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(_,m){if(typeof _=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,m){return _(m)},On.useFormState=function(_,m,S){return x.H.useFormState(_,m,S)},On.useFormStatus=function(){return x.H.useHostTransitionStatus()},On.version="19.3.1",On}var o_;function IM(){if(o_)return dd.exports;o_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=zM(),dd.exports}var l_;function BM(){if(l_)return al;l_=1;var o=PM(),e=Ip(),i=IM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return x(l),t;if(c===s)return x(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var g=!1,b=l.child;b;){if(b===a){g=!0,a=l,s=c;break}if(b===s){g=!0,s=l,a=c;break}b=b.sibling}if(!g){for(b=c.child;b;){if(b===a){g=!0,a=c,s=l;break}if(b===s){g=!0,s=c,a=l;break}b=b.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var v=null,L=null;function U(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function D(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(v=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,X=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Yt=Symbol.for("react.activity"),he=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),$=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case st:return"Profiler";case Z:return"StrictMode";case ot:return"Suspense";case Q:return"SuspenseList";case Yt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var Rt=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Xe=[],H=-1;function le(t){return{current:t}}function Jt(t){0>H||(t.current=Xe[H],Xe[H]=null,H--)}function te(t,n){H++,Xe[H]=t.current,t.current=n}var Bt=le(null),Be=le(null),qt=le(null),se=le(null);function O(t,n){switch(te(qt,n),te(Be,t),te(Bt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?fg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=fg(n),t=hg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Bt),te(Bt,t)}function E(){Jt(Bt),Jt(Be),Jt(qt)}function et(t){var n=t.memoizedState;n!==null&&(Pr._currentValue=n.memoizedState,te(se,t)),n=Bt.current;var a=hg(n,t.type);n!==a&&(te(Be,t),te(Bt,a))}function xt(t){Be.current===t&&(Jt(Bt),Jt(Be)),se.current===t&&(Jt(se),Pr._currentValue=oe)}var St,ct;function Vt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ct=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ct}var Nt=!1;function Kt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Ut){var k=Ut}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Ut){k=Ut}mt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){k=Ut}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Ut){if(Ut&&k&&typeof Ut.stack=="string")return[Ut.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],b=c[1];if(g&&b){var I=g.split(`
`),W=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===W.length)for(s=I.length-1,l=W.length-1;1<=s&&0<=l&&I[s]!==W[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==W[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==W[l]){var it=`
`+I[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=l);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function yt(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ct=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,re=o.unstable_requestPaint,F=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Dt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,ue=o.log,We=o.unstable_setDisableYieldValue,De=null,$e=null;function cn(t){if(typeof ue=="function"&&We(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(De,t)}catch{}}var Fn=Math.clz32?Math.clz32:ea,Ml=Math.log,bl=Math.LN2;function ea(t){return t>>>=0,t===0?32:31-(Ml(t)/bl|0)|0}var Ua=256,xs=262144,gs=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _s(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?l=di(s):(g&=b,g!==0?l=di(g):a||(a=b&~t,a!==0&&(l=di(a))))):(b=s&~c,b!==0?l=di(b):g!==0?l=di(g):a||(a=s&~t,a!==0&&(l=di(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Bi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ho(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Fn(a),l=1<<s;n|=t[s],a&=~l}return n}function El(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tl(){var t=gs;return gs<<=1,(gs&62914560)===0&&(gs=4194304),t}function po(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ic(t,n,a,s,l,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,W=t.hiddenUpdates;for(a=g&~a;0<a;){var it=31-Fn(a),mt=1<<it;b[it]=0,I[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var tt=k[it];tt!==null&&(tt.lane&=-536870913)}a&=~mt}s!==0&&Al(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function Al(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Fn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Rl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Fn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:j(a),(a&(t.suspendedLanes|n))!==0?0:a}function j(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function lt(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:Zg(t.type))}function K(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Tt=Math.random().toString(36).slice(2),At="__reactFiber$"+Tt,Ot="__reactProps$"+Tt,It="__reactContainer$"+Tt,ne="__reactEvents$"+Tt,ae="__reactListeners$"+Tt,Qt="__reactHandles$"+Tt,ve="__reactResources$"+Tt,Ue="__reactMarker$"+Tt,je="__reactLoad$"+Tt;function Ze(t){delete t[At],delete t[Ot],delete t[ae],delete t[Qt]}function we(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[It]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=wg(t);t!==null;){if(a=t[At])return a;t=wg(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[At]||t[It]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Se(t){var n=t[ve];return n||(n=t[ve]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function na(t){t[je]=void 0}var Pn=new Set,Na={};function Pe(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(Na[t]=n,t=0;t<n.length;t++)Pn.add(n[t])}var qn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Cn={};function mo(t){return Ct.call(Cn,t)?!0:Ct.call(Mn,t)?!1:qn.test(t)?Cn[t]=!0:(Mn[t]=!0,!1)}var ge=!1;function Qp(){var t=ge;return ge=!1,t}function Cl(t,n,a){if(mo(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Jv(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Bc(t){if(!t._valueTracker){var n=Jp(t)?"checked":"value";t._valueTracker=Jv(t,n,""+t[n])}}function $p(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Jp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var $v=/[\n"\\]/g;function pi(t){return t.replace($v,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Fc(t,n,a,s,l,c,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Hc(t,ei(t.value)):Hc(t,ei(n)):a!=null?Hc(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ei(b):t.removeAttribute("name")}function t0(t,n,a,s,l,c,g,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Bc(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Bc(t)}function Hc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $s(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function e0(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function n0(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Rt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Bc(t)}function tr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var tS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function i0(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||tS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function a0(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ge=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(i0(t,l,s),ge=!0)}else for(var c in n)n.hasOwnProperty(c)&&i0(t,c,n[c])}function Gc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),nS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return nS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Vc=null;function Xc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var er=null,nr=null;function s0(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Fc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ot]||null;if(!l)throw Error(r(90));Fc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&$p(s)}break t;case"textarea":e0(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$s(t,!!a.multiple,n,!1)}}}var kc=!1;function r0(t,n,a){if(kc)return t(n,a);kc=!0;try{var s=t(n);return s}finally{if(kc=!1,(er!==null||nr!==null)&&(Du(),er&&(n=er,t=nr,nr=er=null,s0(n),t)))for(n=0;n<t.length;n++)s0(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yc=!1;if(aa)try{var go={};Object.defineProperty(go,"passive",{get:function(){Yc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Yc=!1}var La=null,qc=null,Ul=null;function o0(){if(Ul)return Ul;var t,n=qc,a=n.length,s,l="value"in La?La.value:La.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[c-s];s++);return Ul=l.slice(t,1<s?1-s:void 0)}function Nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function l0(){return!1}function Hn(t){function n(a,s,l,c,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ll:l0,this.isPropagationStopped=l0,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Hn(Oa),_o=z({},Oa,{view:0,detail:0}),iS=Hn(_o),Wc,jc,vo,Pl=z({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(Wc=t.screenX-vo.screenX,jc=t.screenY-vo.screenY):jc=Wc=0,vo=t),Wc)},movementY:function(t){return"movementY"in t?t.movementY:jc}}),u0=Hn(Pl),aS=z({},Pl,{dataTransfer:0}),sS=Hn(aS),rS=z({},_o,{relatedTarget:0}),Zc=Hn(rS),oS=z({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),lS=Hn(oS),uS=z({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),cS=Hn(uS),fS=z({},Oa,{data:0}),c0=Hn(fS),hS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=pS[t])?!!n[t]:!1}function Kc(){return mS}var xS=z({},_o,{key:function(t){if(t.key){var n=hS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?dS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),gS=Hn(xS),_S=z({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),f0=Hn(_S),vS=z({},Oa,{submitter:0}),SS=Hn(vS),yS=z({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),MS=Hn(yS),bS=z({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ES=Hn(bS),TS=z({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),AS=Hn(TS),RS=z({},Oa,{newState:0,oldState:0,source:0}),CS=Hn(RS),wS=[9,13,27,32],Qc=aa&&"CompositionEvent"in window,So=null;aa&&"documentMode"in document&&(So=document.documentMode);var DS=aa&&"TextEvent"in window&&!So,h0=aa&&(!Qc||So&&8<So&&11>=So),d0=" ",p0=!1;function m0(t,n){switch(t){case"keyup":return wS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function x0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ir=!1;function US(t,n){switch(t){case"compositionend":return x0(n);case"keypress":return n.which!==32?null:(p0=!0,d0);case"textInput":return t=n.data,t===d0&&p0?null:t;default:return null}}function NS(t,n){if(ir)return t==="compositionend"||!Qc&&m0(t,n)?(t=o0(),Ul=qc=La=null,ir=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return h0&&n.locale!=="ko"?null:n.data;default:return null}}var LS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function g0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!LS[t.type]:n==="textarea"}function _0(t,n,a,s){er?nr?nr.push(s):nr=[s]:er=s,n=zu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var yo=null,Mo=null;function OS(t){sg(t,0)}function zl(t){var n=Fe(t);if($p(n))return t}function v0(t,n){if(t==="change")return n}var S0=!1;if(aa){var Jc;if(aa){var $c="oninput"in document;if(!$c){var y0=document.createElement("div");y0.setAttribute("oninput","return;"),$c=typeof y0.oninput=="function"}Jc=$c}else Jc=!1;S0=Jc&&(!document.documentMode||9<document.documentMode)}function M0(){yo&&(yo.detachEvent("onpropertychange",b0),Mo=yo=null)}function b0(t){if(t.propertyName==="value"&&zl(Mo)){var n=[];_0(n,Mo,t,Xc(t)),r0(OS,n)}}function PS(t,n,a){t==="focusin"?(M0(),yo=n,Mo=a,yo.attachEvent("onpropertychange",b0)):t==="focusout"&&M0()}function zS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Mo)}function IS(t,n){if(t==="click")return zl(n)}function BS(t,n){if(t==="input"||t==="change")return zl(n)}function FS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:FS;function bo(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Ct.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function E0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function T0(t,n){var a=E0(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=E0(a)}}function A0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?A0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function R0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=tf(t.document)}return n}function ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var HS=aa&&"documentMode"in document&&11>=document.documentMode,ar=null,nf=null,Eo=null,af=!1;function C0(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;af||ar==null||ar!==tf(s)||(s=ar,"selectionStart"in s&&ef(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Eo&&bo(Eo,s)||(Eo=s,s=zu(nf,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ar)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var sr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},sf={},w0={};aa&&(w0=document.createElement("div").style,"AnimationEvent"in window||(delete sr.animationend.animation,delete sr.animationiteration.animation,delete sr.animationstart.animation),"TransitionEvent"in window||delete sr.transitionend.transition);function ys(t){if(sf[t])return sf[t];if(!sr[t])return t;var n=sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in w0)return sf[t]=n[a];return t}var D0=ys("animationend"),U0=ys("animationiteration"),N0=ys("animationstart"),GS=ys("transitionrun"),VS=ys("transitionstart"),XS=ys("transitioncancel"),L0=ys("transitionend"),O0=new Map,rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rf.push("scrollEnd");function Ri(t,n){O0.set(t,n),Pe(n,[t])}var kS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=kS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function P0(t){if(t==null||typeof t=="string")return t;var n=null,a=Tr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ra(t,n){return t=P0(t),n=P0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],rr=0,of=0;function Bl(){for(var t=rr,n=of=rr=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var l=mi[n];mi[n++]=null;var c=mi[n];if(mi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}c!==0&&z0(a,l,c)}}function Fl(t,n,a,s){mi[rr++]=t,mi[rr++]=n,mi[rr++]=a,mi[rr++]=s,of|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function lf(t,n,a,s){return Fl(t,n,a,s),Hl(t)}function Ms(t,n){return Fl(t,null,null,n),Hl(t)}function z0(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Fn(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Hl(t){if(50<qo)throw qo=0,wu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var or={};function YS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,s){return new YS(t,n,a,s)}function uf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function I0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,s,l,c){var g=0;if(s=t,typeof s=="function")uf(s)&&(g=1);else if(typeof s=="string")g=vM(t,a,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Yt:return t=Wn(31,a,n,l),t.elementType=Yt,t.lanes=c,t;case V:return bs(a.children,l,c,n);case Z:g=8,l|=24;break;case st:return t=Wn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case ot:return t=Wn(13,a,n,l),t.elementType=ot,t.lanes=c,t;case Q:return t=Wn(19,a,n,l),t.elementType=Q,t.lanes=c,t;case he:case B:return t=l|32,t=Wn(30,a,n,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:g=10;break t;case ht:g=9;break t;case q:g=11;break t;case _t:g=14;break t;case vt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Wn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function bs(t,n,a,s){return t=Wn(7,t,s,n),t.lanes=a,t}function cf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function B0(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function ff(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var F0=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var a=F0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:yt(n)},F0.set(t,n),n)}return{value:t,source:n,stack:yt(n)}}var lr=[],ur=0,Vl=null,To=0,gi=[],_i=0,Pa=null,Hi=1,Gi="";function la(t,n){lr[ur++]=To,lr[ur++]=Vl,Vl=t,To=n}function H0(t,n,a){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Pa,Pa=t;var s=Hi;t=Gi;var l=32-Fn(s)-1;s&=~(1<<l),a+=1;var c=32-Fn(n)+l;if(30<c){var g=l-l%5;c=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Hi=1<<32-Fn(n)+l|a<<l|s,Gi=c+t}else Hi=1<<c|a<<l|s,Gi=t}function Xl(t){t.return!==null&&(la(t,1),H0(t,1,0))}function hf(t){for(;t===Vl;)Vl=lr[--ur],lr[ur]=null,To=lr[--ur],lr[ur]=null;for(;t===Pa;)Pa=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null,Hi=gi[--_i],gi[_i]=null}function G0(t,n){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Pa,Hi=n.id,Gi=n.overflow,Pa=t}var bn=null,Qe=null,ye=!1,za=null,vi=!1,df=Error(r(519));function Ia(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(xi(n,t)),df}function V0(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[At]=t,n[Ot]=s,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<jo.length;a++)be(jo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),t0(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),n0(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||ug(n.textContent,a)?(s.popover!=null&&(be("beforetoggle",n),be("toggle",n)),s.onScroll!=null&&be("scroll",n),s.onScrollEnd!=null&&be("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Ia(t,!0)}function kl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:bn=bn.return}}function cr(t){if(t!==bn)return!1;if(!ye)return kl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Xh(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ia(t),kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Cg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Cg(t)}else n===27?(n=Qe,$a(t.type)?(t=Jh,Jh=null,Qe=t):Qe=n):Qe=bn?yi(t.stateNode.nextSibling):null;return!0}function Es(){Qe=bn=null,ye=!1}function pf(){var t=za;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),za=null),t}function Ao(t){za===null?za=[t]:za.push(t)}var mf=le(null),Ts=null,ua=null;function Ba(t,n,a){te(mf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=mf.current,Jt(mf)}function Yl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function xf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Yl(c.return,a,t),s||(g=null);break t}c=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Yl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Yl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function As(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var b=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===se.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Pr):t=[Pr])}l=l.return}return t!==null&&xf(n,t,a,s),n.flags|=262144,t!==null}function ql(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){Ts=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return X0(Ts,t)}function Wl(t,n){return Ts===null&&Rs(t),X0(t,n)}function X0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(r(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var qS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},WS=o.unstable_scheduleCallback,jS=o.unstable_NormalPriority,fn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gf(){return{controller:new qS,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&WS(jS,function(){t.controller.abort()})}function k0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Co=null;function ZS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var wo=null,_f=0,Cs=0,fr=null;function KS(t,n){if(wo===null){var a=wo=[];_f=0,Cs=Oh(),fr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return _f++,n.then(Y0,Y0),n}function Y0(){if(--_f===0&&(Co=null,wo!==null)){fr!==null&&(fr.status="fulfilled");var t=wo;wo=null,Cs=0,fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function QS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var q0=bt.S;bt.S=function(t,n){if(Bx=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&KS(t,n),Co!==null)for(var a=wr;a!==null;)k0(a,Co),a=a.next;if(a=t.types,a!==null){for(var s=wr;s!==null;)k0(s,a),s=s.next;if(Cs!==0){s=Co,s===null&&(s=Co=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}q0!==null&&q0(t,n)};var ws=le(null);function vf(){var t=ws.current;return t!==null?t:Ke.pooledCache}function jl(t,n){n===null?te(ws,ws.current):te(ws,n.pool)}function W0(){var t=vf();return t===null?null:{parent:fn._currentValue,pool:t}}var hr=Error(r(460)),Sf=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function j0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Z0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Q0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Q0(t),t}throw Us=n,hr}}function Ds(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Us=a,hr):a}}var Us=null;function K0(){if(Us===null)throw Error(r(459));var t=Us;return Us=null,t}function Q0(t){if(t===hr||t===Zl)throw Error(r(483))}var dr=null,Do=0;function Ql(t){var n=Do;return Do+=1,dr===null&&(dr=[]),Z0(dr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function J0(t){function n(Y,G){if(t){var J=Y.deletions;J===null?(Y.deletions=[G],Y.flags|=16):J.push(G)}}function a(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function s(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function l(Y,G){return Y=oa(Y,G),Y.index=0,Y.sibling=null,Y}function c(Y,G,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<G?(Y.flags|=2,G):J):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function g(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function b(Y,G,J,pt){return G===null||G.tag!==6?(G=cf(J,Y.mode,pt),G.return=Y,G):(G=l(G,J),G.return=Y,G)}function I(Y,G,J,pt){var Ht=J.type;return Ht===V?(Y=it(Y,G,J.props.children,pt,J.key),Fa(Y,J),Y):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Ds(Ht)===G.type)?(G=l(G,J.props),Fa(G,J),G.return=Y,G):(G=Gl(J.type,J.key,J.props,null,Y.mode,pt),Fa(G,J),G.return=Y,G)}function W(Y,G,J,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=ff(J,Y.mode,pt),G.return=Y,G):(G=l(G,J.children||[]),G.return=Y,G)}function it(Y,G,J,pt,Ht){return G===null||G.tag!==7?(G=bs(J,Y.mode,pt,Ht),G.return=Y,G):(G=l(G,J),G.return=Y,G)}function mt(Y,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=cf(""+G,Y.mode,J),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case w:return J=Gl(G.type,G.key,G.props,null,Y.mode,J),Fa(J,G),J.return=Y,J;case R:return G=ff(G,Y.mode,J),G.return=Y,G;case vt:return G=Ds(G),mt(Y,G,J)}if(Rt(G)||nt(G))return G=bs(G,Y.mode,J,null),G.return=Y,G;if(typeof G.then=="function")return mt(Y,Ql(G),J);if(G.$$typeof===ut)return mt(Y,Wl(Y,G),J);Jl(Y,G)}return null}function k(Y,G,J,pt){var Ht=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:b(Y,G,""+J,pt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case w:return J.key===Ht?I(Y,G,J,pt):null;case R:return J.key===Ht?W(Y,G,J,pt):null;case vt:return J=Ds(J),k(Y,G,J,pt)}if(Rt(J)||nt(J))return Ht!==null?null:it(Y,G,J,pt,null);if(typeof J.then=="function")return k(Y,G,Ql(J),pt);if(J.$$typeof===ut)return k(Y,G,Wl(Y,J),pt);Jl(Y,J)}return null}function tt(Y,G,J,pt,Ht){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Y=Y.get(J)||null,b(G,Y,""+pt,Ht);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case w:return Y=Y.get(pt.key===null?J:pt.key)||null,I(G,Y,pt,Ht);case R:return Y=Y.get(pt.key===null?J:pt.key)||null,W(G,Y,pt,Ht);case vt:return pt=Ds(pt),tt(Y,G,J,pt,Ht)}if(Rt(pt)||nt(pt))return Y=Y.get(J)||null,it(G,Y,pt,Ht,null);if(typeof pt.then=="function")return tt(Y,G,J,Ql(pt),Ht);if(pt.$$typeof===ut)return tt(Y,G,J,Wl(G,pt),Ht);Jl(G,pt)}return null}function Ut(Y,G,J,pt){for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null;Zt!==null&&ie<J.length;ie++){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var Ne=k(Y,Zt,J[ie],pt);if(Ne===null){Zt===null&&(Zt=pn);break}t&&Zt&&Ne.alternate===null&&n(Y,Zt),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne,Zt=pn}if(ie===J.length)return a(Y,Zt),ye&&la(Y,ie),Ht;if(Zt===null){for(;ie<J.length;ie++)Zt=mt(Y,J[ie],pt),Zt!==null&&(G=c(Zt,G,ie),Re===null?Ht=Zt:Re.sibling=Zt,Re=Zt);return ye&&la(Y,ie),Ht}for(Zt=s(Zt);ie<J.length;ie++)pn=tt(Zt,Y,ie,J[ie],pt),pn!==null&&(t&&(Ne=pn.alternate,Ne!==null&&Zt.delete(Ne.key===null?ie:Ne.key)),G=c(pn,G,ie),Re===null?Ht=pn:Re.sibling=pn,Re=pn);return t&&Zt.forEach(function(as){return n(Y,as)}),ye&&la(Y,ie),Ht}function kt(Y,G,J,pt){if(J==null)throw Error(r(151));for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null,Ne=J.next();Zt!==null&&!Ne.done;ie++,Ne=J.next()){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var as=k(Y,Zt,Ne.value,pt);if(as===null){Zt===null&&(Zt=pn);break}t&&Zt&&as.alternate===null&&n(Y,Zt),G=c(as,G,ie),Re===null?Ht=as:Re.sibling=as,Re=as,Zt=pn}if(Ne.done)return a(Y,Zt),ye&&la(Y,ie),Ht;if(Zt===null){for(;!Ne.done;ie++,Ne=J.next())Ne=mt(Y,Ne.value,pt),Ne!==null&&(G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return ye&&la(Y,ie),Ht}for(Zt=s(Zt);!Ne.done;ie++,Ne=J.next())Ne=tt(Zt,Y,ie,Ne.value,pt),Ne!==null&&(t&&(pn=Ne.alternate,pn!==null&&Zt.delete(pn.key===null?ie:pn.key)),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return t&&Zt.forEach(function(UM){return n(Y,UM)}),ye&&la(Y,ie),Ht}function me(Y,G,J,pt){if(typeof J=="object"&&J!==null&&J.type===V&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case w:t:{for(var Ht=J.key;G!==null;){if(G.key===Ht){if(Ht=J.type,Ht===V){if(G.tag===7){a(Y,G.sibling),pt=l(G,J.props.children),Fa(pt,J),pt.return=Y,Y=pt;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Ds(Ht)===G.type){a(Y,G.sibling),pt=l(G,J.props),Fa(pt,J),pt.return=Y,Y=pt;break t}a(Y,G);break}else n(Y,G);G=G.sibling}J.type===V?(pt=bs(J.props.children,Y.mode,pt,J.key),Fa(pt,J),pt.return=Y,Y=pt):(pt=Gl(J.type,J.key,J.props,null,Y.mode,pt),Fa(pt,J),pt.return=Y,Y=pt)}return g(Y);case R:t:{for(Ht=J.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Y,G.sibling),pt=l(G,J.children||[]),pt.return=Y,Y=pt;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}pt=ff(J,Y.mode,pt),pt.return=Y,Y=pt}return g(Y);case vt:return J=Ds(J),me(Y,G,J,pt)}if(Rt(J))return Ut(Y,G,J,pt);if(nt(J)){if(Ht=nt(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),kt(Y,G,J,pt)}if(typeof J.then=="function")return me(Y,G,Ql(J),pt);if(J.$$typeof===ut)return me(Y,G,Wl(Y,J),pt);Jl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Y,G.sibling),pt=l(G,J),pt.return=Y,Y=pt):(a(Y,G),pt=cf(J,Y.mode,pt),pt.return=Y,Y=pt),g(Y)):a(Y,G)}return function(Y,G,J,pt){try{Do=0;var Ht=me(Y,G,J,pt);return dr=null,Ht}catch(Zt){if(Zt===hr||Zt===Zl)throw Zt;var Re=Wn(29,Zt,null,Y.mode);return Re.lanes=pt,Re.return=Y,Re}}}var Ns=J0(!0),$0=J0(!1),Ha=!1;function yf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Hl(t),z0(t,null,a),n}return Fl(t,s,n,a),Hl(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}function bf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ef=!1;function No(){if(Ef){var t=fr;if(t!==null)throw t}}function Lo(t,n,a,s){Ef=!1;var l=t.updateQueue;Ha=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,W=I.next;I.next=null,g===null?c=W:g.next=W,g=I;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==g&&(b===null?it.firstBaseUpdate=W:b.next=W,it.lastBaseUpdate=I))}if(c!==null){var mt=l.baseState;g=0,it=W=I=null,b=c;do{var k=b.lane&-536870913,tt=k!==b.lane;if(tt?(Ae&k)===k:(s&k)===k){k!==0&&k===Cs&&(Ef=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ut=t,kt=b;k=n;var me=a;switch(kt.tag){case 1:if(Ut=kt.payload,typeof Ut=="function"){mt=Ut.call(me,mt,k);break t}mt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=kt.payload,k=typeof Ut=="function"?Ut.call(me,mt,k):Ut,k==null)break t;mt=z({},mt,k);break t;case 2:Ha=!0}}k=b.callback,k!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[k]:tt.push(k))}else tt={lane:k,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(W=it=tt,I=mt):it=it.next=tt,g|=k;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);it===null&&(I=mt),l.baseState=I,l.firstBaseUpdate=W,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),Za|=g,t.lanes=g,t.memoizedState=mt}}function tm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function em(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)tm(a[t],n)}var Xa=le(null),$l=le(0);function nm(t,n){t=ma,te($l,t),te(Xa,n),ma=t|n.baseLanes}function Tf(){te($l,ma),te(Xa,Xa.current)}function Af(){ma=$l.current,Jt(Xa),Jt($l)}var Dn=le(null),zn=null;function ka(t){var n=t.alternate;te(Un,Un.current&1),te(Dn,t),zn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(zn=t)}function Rf(t){te(Un,Un.current),te(Dn,t),zn===null&&(zn=t)}function im(t){t.tag===22?(te(Un,Un.current),te(Dn,t),zn===null&&(zn=t)):Ya()}function Ya(){te(Un,Un.current),te(Dn,Dn.current)}function ii(t){Jt(Dn),zn===t&&(zn=null),Jt(Un)}var Un=le(0);function Oo(t,n){te(Dn,Dn.current),te(Un,n)}function Cf(t){Jt(Un),Jt(Dn),zn===t&&(zn=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kh(a)||Qh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,pe=null,ke=null,hn=null,eu=!1,pr=!1,Ls=!1,nu=0,Po=0,mr=null,JS=0;function nn(){throw Error(r(321))}function wf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Df(t,n,a,s,l,c){return fa=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?Hm:Gm,Ls=!1,c=a(s,l),Ls=!1,pr&&(c=sm(n,a,s,l)),am(t),c}function am(t){bt.H=uu;var n=ke!==null&&ke.next!==null;if(fa=0,hn=ke=pe=null,eu=!1,Po=0,mr=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&ql(t)&&(dn=!0))}function sm(t,n,a,s){pe=t;var l=0;do{if(pr&&(mr=null),Po=0,pr=!1,25<=l)throw Error(r(301));if(l+=1,hn=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}bt.H=ry,c=n(a,s)}while(pr);return c}function $S(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?zo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(pe.flags|=1024),n}function Uf(){var t=nu!==0;return nu=0,t}function Nf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Lf(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}fa=0,hn=ke=pe=null,pr=!1,Po=nu=0,mr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(ke===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,ke=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var n=Po;return Po+=1,mr===null&&(mr=[]),t=Z0(mr,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?Hm:Gm),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===dt)return;if(t.$$typeof===ut)return wn(t)}throw Error(r(438,String(t)))}function Of(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=pe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Te;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function su(t){var n=ln();return Pf(n,ke,t)}function Pf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=g=null,I=null,W=n,it=!1;do{var mt=W.lane&-536870913;if(mt!==W.lane?(Ae&mt)===mt:(fa&mt)===mt){var k=W.revertLane;if(k===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),mt===Cs&&(it=!0);else if((fa&k)===k){W=W.next,k===Cs&&(it=!0);continue}else mt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(b=I=mt,g=c):I=I.next=mt,pe.lanes|=k,Za|=k;mt=W.action,Ls&&a(c,mt),c=W.hasEagerState?W.eagerState:a(c,mt)}else k={lane:mt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(b=I=k,g=c):I=I.next=k,pe.lanes|=mt,Za|=mt;W=W.next}while(W!==null&&W!==n);if(I===null?g=c:I.next=b,!ni(c,t.memoizedState)&&(dn=!0,it&&(a=fr,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function zf(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ni(c,n.memoizedState)||(dn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function rm(t,n,a){var s=pe,l=ln(),c=ye;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ni((ke||l).memoizedState,a);if(g&&(l.memoizedState=a,dn=!0),l=l.queue,Ff(um.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||hn!==null&&(hn.memoizedState.tag&1)!==0,xr(t?9:8,{destroy:void 0},lm.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));c||(fa&127)!==0||om(s,n,a)}return a}function om(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=iu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function lm(t,n,a,s){n.value=a,n.getSnapshot=s,cm(n)&&fm(t)}function um(t,n,a){return a(function(){cm(n)&&fm(t)})}function cm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function fm(t){var n=Ms(t,2);n!==null&&Qn(n,t,2)}function If(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Ls){cn(!0);try{a()}finally{cn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function hm(t,n,a,s){return t.baseState=a,Pf(t,ke,typeof s=="function"?s:ha)}function ty(t,n,a,s,l){if(lu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};bt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,dm(n,c)):(c.next=a.next,n.pending=a.next=c)}}function dm(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=bt.T,g={};g.types=c!==null?c.types:null,bt.T=g;try{var b=a(l,s),I=bt.S;I!==null&&I(g,b),pm(t,n,b)}catch(W){Bf(t,n,W)}finally{c!==null&&g.types!==null&&(c.types=g.types),bt.T=c}}else try{c=a(l,s),pm(t,n,c)}catch(W){Bf(t,n,W)}}function pm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){mm(t,n,s)},function(s){return Bf(t,n,s)}):mm(t,n,a)}function mm(t,n,a){n.status="fulfilled",n.value=a,xm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,dm(t,a)))}function Bf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,xm(n),n=n.next;while(n!==s)}t.action=null}function xm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function gm(t,n){return n}function _m(t,n){if(ye){var a=Ke.formState;if(a!==null){t:{var s=pe;if(ye){if(Qe){e:{for(var l=Qe,c=vi;l.nodeType!==8;){if(!c){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Qe=yi(l.nextSibling),s=l.data==="F!";break t}}Ia(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gm,lastRenderedState:n},a.queue=s,a=Im.bind(null,pe,s),s.dispatch=a,s=If(!1),c=kf.bind(null,pe,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=ty.bind(null,pe,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function vm(t){var n=ln();return Sm(n,ke,t)}function Sm(t,n,a){if(n=Pf(t,n,gm)[0],t=su(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=zo(n)}catch(g){throw g===hr?Zl:g}else s=n;n=ln();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,xr(9,{destroy:void 0},ey.bind(null,l,a),null)),[s,c,t]}function ey(t,n){t.action=n}function ym(t){var n=ln(),a=ke;if(a!==null)return Sm(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function xr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=pe.updateQueue,n===null&&(n=iu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Mm(){return ln().memoizedState}function ru(t,n,a,s){var l=Gn();pe.flags|=t,l.memoizedState=xr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ou(t,n,a,s){var l=ln();s=s===void 0?null:s;var c=l.memoizedState.inst;ke!==null&&s!==null&&wf(s,ke.memoizedState.deps)?l.memoizedState=xr(n,c,a,s):(pe.flags|=t,l.memoizedState=xr(1|n,c,a,s))}function bm(t,n){ru(8390656,8,t,n)}function Ff(t,n){ou(2048,8,t,n)}function ny(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=iu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Em(t){var n=ln().memoizedState;return ny({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Tm(t,n){return ou(4,2,t,n)}function Am(t,n){return ou(4,4,t,n)}function Rm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Cm(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,Rm.bind(null,n,t),a)}function Hf(){}function wm(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&wf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Dm(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&wf(n,s[1]))return s[0];if(s=t(),Ls){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s}function Gf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Hx(),pe.lanes|=t,Za|=t,a)}function Um(t,n,a,s){return ni(a,n)?a:Xa.current!==null?(t=Gf(t,a,s),ni(t,n)||(dn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=Hx(),pe.lanes|=t,Za|=t,n)}function Nm(t,n,a,s,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var g=bt.T,b={};b.types=g!==null?g.types:null,bt.T=b,kf(t,!1,n,a);try{var I=l(),W=bt.S;if(W!==null&&W(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var it=QS(I,s);Io(t,n,it,oi(t))}else Io(t,n,s,oi(t))}catch(mt){Io(t,n,{then:function(){},status:"rejected",reason:mt},oi())}finally{Gt.p=c,g!==null&&b.types!==null&&(g.types=b.types),bt.T=g}}function iy(){}function Vf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Lm(t).queue;Nm(t,l,n,oe,a===null?iy:function(){return Om(t),a(s)})}function Lm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Om(t){var n=Lm(t);n.next===null&&(n=t.alternate.memoizedState),Io(t,n.next.queue,{},oi())}function Xf(){return wn(Pr)}function Pm(){return ln().memoizedState}function zm(){return ln().memoizedState}function ay(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Ga(a);var s=Va(n,t,a);s!==null&&(Qn(s,n,a),Uo(s,n,a)),n={cache:gf()},t.payload=n;return}n=n.return}}function sy(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?Bm(n,a):(a=lf(t,n,a,s),a!==null&&(Qn(a,t,s),Fm(a,n,s)))}function Im(t,n,a){var s=oi();Io(t,n,a,s)}function Io(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))Bm(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,b=c(g,a);if(l.hasEagerState=!0,l.eagerState=b,ni(b,g))return Fl(t,n,l,0),Ke===null&&Bl(),!1}catch{}if(a=lf(t,n,l,s),a!==null)return Qn(a,t,s),Fm(a,n,s),!0}return!1}function kf(t,n,a,s){if(s={lane:2,revertLane:Oh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(r(479))}else n=lf(t,a,s,2),n!==null&&Qn(n,t,2)}function lu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Bm(t,n){pr=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Fm(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}var uu={readContext:wn,use:au,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Hm={readContext:wn,use:au,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:bm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ru(4194308,4,Rm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Ls){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(Ls){cn(!0);try{a(n)}finally{cn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=sy.bind(null,pe,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=If(t);var n=t.queue,a=Im.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Hf,useDeferredValue:function(t,n){var a=Gn();return Gf(a,t,n)},useTransition:function(){var t=If(!1);return t=Nm.bind(null,pe,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=pe,l=Gn();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ae&127)!==0||om(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,bm(um.bind(null,s,c,t),[t]),s.flags|=2048,xr(9,{destroy:void 0},lm.bind(null,s,c,a,n),null),a},useId:function(){var t=Gn(),n=Ke.identifierPrefix;if(ye){var a=Gi,s=Hi;a=(s&~(1<<32-Fn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=JS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Xf,useFormState:_m,useActionState:_m,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=kf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Of,useCacheRefresh:function(){return Gn().memoizedState=ay.bind(null,pe)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Gm={readContext:wn,use:au,useCallback:wm,useContext:wn,useEffect:Ff,useImperativeHandle:Cm,useInsertionEffect:Tm,useLayoutEffect:Am,useMemo:Dm,useReducer:su,useRef:Mm,useState:function(){return su(ha)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=ln();return Um(a,ke.memoizedState,t,n)},useTransition:function(){var t=su(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:rm,useId:Pm,useHostTransitionStatus:Xf,useFormState:vm,useActionState:vm,useOptimistic:function(t,n){var a=ln();return hm(a,ke,t,n)},useMemoCache:Of,useCacheRefresh:zm,useEffectEvent:Em},ry={readContext:wn,use:au,useCallback:wm,useContext:wn,useEffect:Ff,useImperativeHandle:Cm,useInsertionEffect:Tm,useLayoutEffect:Am,useMemo:Dm,useReducer:zf,useRef:Mm,useState:function(){return zf(ha)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=ln();return ke===null?Gf(a,t,n):Um(a,ke.memoizedState,t,n)},useTransition:function(){var t=zf(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:rm,useId:Pm,useHostTransitionStatus:Xf,useFormState:ym,useActionState:ym,useOptimistic:function(t,n){var a=ln();return ke!==null?hm(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Of,useCacheRefresh:zm,useEffectEvent:Em};function Yf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ga(s);l.payload=n,a!=null&&(l.callback=a),n=Va(t,l,s),n!==null&&(Qn(n,t,s),Uo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ga(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Va(t,l,s),n!==null&&(Qn(n,t,s),Uo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Ga(a);s.tag=2,n!=null&&(s.callback=n),n=Va(t,s,a),n!==null&&(Qn(n,t,a),Uo(n,t,a))}};function Vm(t,n,a,s,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!bo(a,s)||!bo(l,c):!0}function Xm(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&qf.enqueueReplaceState(n,n.state,null)}function Os(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function km(t){Il(t)}function Ym(t){console.error(t)}function qm(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Wm(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Wf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function jm(t){return t=Ga(t),t.tag=3,t}function Zm(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Wm(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Wm(n,a,s),typeof l!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function oy(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&As(n,a,l,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Uu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Uh(t,s,l)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Uh(t,s,l)),!1}throw Error(r(435,a.tag))}return Uh(t,s,l),Uu(),!1}if(ye)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==df&&(t=Error(r(422),{cause:s}),Ao(xi(t,a)))):(s!==df&&(n=Error(r(423),{cause:s}),Ao(xi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=xi(s,a),l=Wf(t.stateNode,s,l),bf(t,l),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=xi(c,a),Yo===null?Yo=[c]:Yo.push(c),an!==4&&(an=2),n===null)return!0;s=xi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Wf(a.stateNode,s,t),bf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=jm(l),Zm(l,t,a,s),bf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var jf=Error(r(461)),dn=!1;function _n(t,n,a,s){n.child=t===null?$0(n,null,a,s):Ns(n,t.child,a,s)}function Km(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var g={};for(var b in s)b!=="ref"&&(g[b]=s[b])}else g=s;return Rs(n),s=Df(t,n,a,g,c,l),b=Uf(),t!==null&&!dn?(Nf(t,n,l),da(t,n,l)):(ye&&b&&Xl(n),n.flags|=1,_n(t,n,s,l),n.child)}function Qm(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!uf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Jm(t,n,c,s,l)):(t=Gl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!nh(t,l)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:bo,a(g,s)&&t.ref===n.ref)return da(t,n,l)}return n.flags|=1,t=oa(c,s),t.ref=n.ref,t.return=n,n.child=t}function Jm(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(bo(c,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=c,nh(t,l))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,da(t,n,l)}return Zf(t,n,a,s,l)}function $m(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return tx(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,c!==null?c.cachePool:null),c!==null?nm(n,c):Tf(),im(n);else return s=n.lanes=536870912,tx(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(jl(n,c.cachePool),nm(n,c),Ya(),n.memoizedState=null):(t!==null&&jl(n,null),Tf(),Ya());return _n(t,n,l,a),n.child}function Bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function tx(t,n,a,s,l){var c=vf();return c=c===null?null:{parent:fn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&jl(n,null),Tf(),im(n),t!==null&&As(t,n,s,!0),n.childLanes=l,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ex(t,n,a){return Ns(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function ly(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(s.mode==="hidden")return t=fu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Bo(null,t);if(Rf(n),(t=Qe)?(t=Rg(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=B0(t),a.return=n,n.child=a,bn=n,Qe=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return fu(n,s)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Rf(n),l)if(n.flags&256)n.flags&=-257,n=ex(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||As(t,n,a,!1),l=(a&t.childLanes)!==0,dn||l){if(Xa.current===null){if(s=Ke,s!==null&&(g=C(s,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Ms(t,g),Qn(s,t,g),jf;Uu()}n=ex(t,n,a)}else t=c.treeContext,Qe=yi(g.nextSibling),bn=n,ye=!0,za=null,vi=!1,t!==null&&G0(n,t),n=fu(n,s),n.flags|=134221824;return n}return t=oa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Zf(t,n,a,s,l){return Rs(n),a=Df(t,n,a,s,void 0,l),s=Uf(),t!==null&&!dn?(Nf(t,n,l),da(t,n,l)):(ye&&s&&Xl(n),n.flags|=1,_n(t,n,a,l),n.child)}function nx(t,n,a,s,l,c){return Rs(n),n.updateQueue=null,a=sm(n,s,a,l),am(t),s=Uf(),t!==null&&!dn?(Nf(t,n,c),da(t,n,c)):(ye&&s&&Xl(n),n.flags|=1,_n(t,n,a,c),n.child)}function ix(t,n,a,s,l){if(Rs(n),n.stateNode===null){var c=or,g=a.contextType;typeof g=="object"&&g!==null&&(c=wn(g)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=qf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},yf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?wn(g):or,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Yf(n,a,g,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&qf.enqueueReplaceState(c,c.state,null),Lo(n,s,c,l),No(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,I=Os(a,b);c.props=I;var W=c.context,it=a.contextType;g=or,typeof it=="object"&&it!==null&&(g=wn(it));var mt=a.getDerivedStateFromProps;it=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||W!==g)&&Xm(n,c,s,g),Ha=!1;var k=n.memoizedState;c.state=k,Lo(n,s,c,l),No(),W=n.memoizedState,b||k!==W||Ha?(typeof mt=="function"&&(Yf(n,a,mt,s),W=n.memoizedState),(I=Ha||Vm(n,a,I,s,k,W,g))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),c.props=s,c.state=W,c.context=g,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Mf(t,n),g=n.memoizedProps,it=Os(a,g),c.props=it,mt=n.pendingProps,k=c.context,W=a.contextType,I=or,typeof W=="object"&&W!==null&&(I=wn(W)),b=a.getDerivedStateFromProps,(W=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==mt||k!==I)&&Xm(n,c,s,I),Ha=!1,k=n.memoizedState,c.state=k,Lo(n,s,c,l),No();var tt=n.memoizedState;g!==mt||k!==tt||Ha||t!==null&&t.dependencies!==null&&ql(t.dependencies)?(typeof b=="function"&&(Yf(n,a,b,s),tt=n.memoizedState),(it=Ha||Vm(n,a,it,s,k,tt,I)||t!==null&&t.dependencies!==null&&ql(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=I,s=it):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,gr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Ns(n,t.child,null,l),n.child=Ns(n,null,a,l)):_n(t,n,a,l),n.memoizedState=c.state,t=n.child):t=da(t,n,l),t}function ax(t,n,a,s){return Es(),n.flags|=256,_n(t,n,a,s),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(t){return{baseLanes:t,cachePool:W0()}}function Jf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function sx(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(l?ka(n):Ya(),(t=Qe)?(t=Rg(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=B0(t),a.return=n,n.child=a,bn=n,Qe=null)):t=null,t===null)throw Ia(n);return Qh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Ya(),l=n.mode,c=hu({mode:"hidden",children:c},l),s=bs(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Qf(a),s.childLanes=Jf(t,g,a),n.memoizedState=Kf,Bo(null,s)):(ka(n),$f(n,c))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return uy(t,n,c,g,s,I,b,a)}return l?(Ya(),l=s.fallback,c=n.mode,b=t.child,I=b.sibling,s=oa(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=oa(I,l):(l=bs(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Bo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Qf(a):(c=l.cachePool,c!==null?(b=fn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=W0(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=Jf(t,g,a),n.memoizedState=Kf,Bo(t.child,s)):(ka(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function $f(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return Ns(n,t.child,null,a),t=$f(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function uy(t,n,a,s,l,c,g,b){if(a)return n.flags&256?(ka(n),n.flags&=-257,du(t,n,b)):n.memoizedState!==null?(Ya(),n.child=t.child,n.flags|=128,null):(Ya(),c=l.fallback,g=n.mode,l=hu({mode:"visible",children:l.children},g),c=bs(c,g,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Ns(n,t.child,null,b),l=n.child,l.memoizedState=Qf(b),l.childLanes=Jf(t,s,b),n.memoizedState=Kf,Bo(null,l));if(ka(n),Qh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ao({value:l,source:null,stack:null})),du(t,n,b)}if(dn||As(t,n,b,!1),s=(b&t.childLanes)!==0,dn||s){if(Xa.current!==null)return du(t,n,b);if(s=Ke,s!==null&&(l=C(s,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,Ms(t,l),Qn(s,t,l),jf;return Kh(c)||Uu(),du(t,n,b)}return Kh(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Qe=yi(c.nextSibling),bn=n,ye=!0,za=null,vi=!1,t!==null&&G0(n,t),n=$f(n,l.children),n.flags|=134221824,n)}function rx(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Yl(t.return,n,a)}function ox(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,s,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=c)}function th(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function eh(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var g=Un.current;if(n.flags&128)return Oo(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,Oo(n,g),l==="backwards"&&t!==null?(th(t),_n(t,n,s,a),th(t)):_n(t,n,s,a),s=ye?To:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rx(t,a,n);else if(t.tag===19)rx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=ox(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,th(n)),pu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&tu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}pu(n,!0,a,null,c,s);break;case"together":pu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=ox(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),pu(n,!1,l,a,c,s)}return n.child}function lx(t,n,a){var s=n.pendingProps;return Ba(n,n.type,s.value),_n(t,n,s.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(As(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function nh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ql(t)))}function cy(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ba(n,fn,t.memoizedState.cache),Es();break;case 27:case 5:et(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Rf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ka(n),n.flags|=128,null;s=As(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?sx(t,n,a):(ka(n),t=da(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return eh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(As(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return eh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Oo(n,Un.current),s)break;return null;case 22:return n.lanes=0,$m(t,n,a,n.pendingProps);case 24:Ba(n,fn,t.memoizedState.cache)}return da(t,n,a)}function ux(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!nh(t,a)&&(n.flags&128)===0)return dn=!1,cy(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ye&&(n.flags&1048576)!==0&&H0(n,To,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ds(n.elementType),n.type=t,typeof t=="function")uf(t)?(s=Os(t,s),n.tag=1,n=ix(null,n,t,s,a)):(n.tag=0,n=Zf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=Km(null,n,t,s,a);break t}else if(l===_t){n.tag=14,n=Qm(null,n,t,s,a);break t}else if(l===ut){n.tag=10,n.type=t,n=lx(null,n,a);break t}}throw n=Pt(t)||t,Error(r(306,n,""))}}return n;case 0:return Zf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Os(s,n.pendingProps),ix(t,n,s,l,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Mf(t,n),Lo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Ba(n,fn,s),s!==c.cache&&xf(n,[fn],a,!0),No(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=ax(t,n,s,a);break t}else if(s!==l){l=xi(Error(r(424)),n),Ao(l),n=ax(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=yi(t.firstChild),bn=n,ye=!0,za=null,vi=!0,a=$0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Es(),s===l){n=da(t,n,a);break t}_n(t,n,s,a)}n=n.child}return n;case 26:return gr(t,n),t===null?(a=Og(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=dg(n.type,n.pendingProps,qt.current,n)):n.memoizedState=Og(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&ye&&(s=n.stateNode=Dg(n.type,n.pendingProps,qt.current),bn=n,vi=!0,l=Qe,$a(n.type)?(Jh=l,Qe=yi(s.firstChild)):Qe=l),_n(t,n,n.pendingProps.children,a),gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((l=s=Qe)&&(s=aM(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,bn=n,Qe=yi(s.firstChild),vi=!1,l=!0):l=!1),l||Ia(n)),et(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,s=c.children,Xh(l,c)?s=null:g!==null&&Xh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Df(t,n,$S,null,null,a),Pr._currentValue=l),gr(t,n),_n(t,n,s,a),n.child;case 6:return t===null&&ye&&((t=a=Qe)&&(a=sM(a,n.pendingProps,vi),a!==null?(n.stateNode=a,bn=n,Qe=null,t=!0):t=!1),t||Ia(n)),null;case 13:return sx(t,n,a);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ns(n,null,s,a):_n(t,n,s,a),n.child;case 11:return Km(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,gr(t,n),_n(t,n,s,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return lx(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Rs(n),l=wn(l),s=s(l),n.flags|=1,_n(t,n,s,a),n.child;case 14:return Qm(t,n,n.type,n.pendingProps,a);case 15:return Jm(t,n,n.type,n.pendingProps,a);case 19:return eh(t,n,a);case 31:return ly(t,n,a);case 22:return $m(t,n,a,n.pendingProps);case 24:return Rs(n),s=wn(fn),t===null?(l=vf(),l===null&&(l=Ke,c=gf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},yf(n),Ba(n,fn,l)):((t.lanes&a)!==0&&(Mf(t,n),Lo(n,null,null,a),No()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ba(n,fn,s)):(s=c.cache,Ba(n,fn,s),s!==l.cache&&xf(n,[fn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:gr(t,n),_n(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function pa(t){t.flags|=4}function ih(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Bg(n,s):Bg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(kx())t.flags|=8192;else throw Us=Kl,Sf}else t.flags&=-16777217}function cx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Fg(n))if(kx())t.flags|=8192;else throw Us=Kl,Sf}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Tl():536870912,t.lanes|=n,Mr|=n)}function Fo(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function fy(t,n,a){var s=n.pendingProps;switch(hf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ca(fn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(cr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,pf())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(pa(n),c!==null?(Je(n),cx(n,c)):(Je(n),ih(n,l,null,s,a))):c?c!==t.memoizedState?(pa(n),Je(n),cx(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&pa(n),Je(n),ih(n,l,t,s,a)),null;case 27:if(xt(n),a=qt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Bt.current,cr(n)?V0(n):(t=Dg(l,s,a),n.stateNode=t,pa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(xt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=Bt.current,cr(n))V0(n);else{var g=Ko(qt.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}c[At]=n,c[Ot]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Ln(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&pa(n)}}return Je(n),n.subtreeFlags&=-33554433,ih(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=qt.current,cr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=bn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||ug(t.nodeValue,a)),t||Ia(n,!0)}else t=Ko(t).createTextNode(s),t[At]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=cr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[At]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=cr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[At]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&Bh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ca(n.type),Je(n),null;case 19:if(Cf(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Fo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=tu(t),c!==null){for(n.flags|=128,Fo(s,!1),t=c.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)I0(a,t),a=a.sibling;return Oo(n,Un.current&1|2),ye&&la(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Ru&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304)}else{if(!l)if(t=tu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),Fo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ye)return Je(n),null}else 2*F()-s.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,c=Un.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ye?Oo(n,c):(a=c,te(Dn,n),te(Un,a),zn===null&&(zn=n)),ye&&la(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ii(n),Af(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(ws),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function hy(t,n){switch(hf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(fn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Cf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ca(n.type),null;case 22:case 23:return ii(n),Af(),t!==null&&Jt(ws),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(fn),null;case 25:return null;default:return null}}function fx(t,n){switch(hf(n),n.tag){case 3:ca(fn),E();break;case 26:case 27:case 5:xt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Cf(n);break;case 10:ca(n.type);break;case 22:case 23:ii(n),Af(),t!==null&&Jt(ws);break;case 24:ca(fn)}}function Ho(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,g=a.inst;s=c(),g.destroy=s}a=a.next}while(a!==l)}}catch(b){Ge(n,n.return,b)}}function qa(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var g=s.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var I=a,W=b;try{W()}catch(it){Ge(l,I,it)}}}s=s.next}while(s!==c)}}catch(it){Ge(n,n.return,it)}}function hx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{em(n,a)}catch(s){Ge(t,t.return,s)}}}function dx(t,n,a){a.props=Os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Sg(c)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);m(t.child,!1,nM,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ge(t,n,b)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ge(t,n,l)}else a.current=null}function xu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ag(t.stateNode,n[a])}function px(t){for(var n=t.return;n!==null&&(sh(n)&&Ag(t.stateNode,n.stateNode),!ah(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(sh(n)&&iM(t.stateNode,n.stateNode),!ah(n));)n=n.return}function ah(t){return t.tag===5||t.tag===3||t.tag===27}function sh(t){return t&&t.tag===7&&t.stateNode!==null}function rh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ge(t,t.return,l)}}function oh(t,n,a){try{var s=t.stateNode;By(s,t.type,a,n),s[Ot]=n}catch(l){Ge(t,t.return,l)}}function mx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function lh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||mx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),xu(t,s),ge=!0;else if(l!==4&&(l===27&&(xu(t,s),s=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(uh(t,n,a,s),t=t.sibling;t!==null;)uh(t,n,a,s),t=t.sibling}function gu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),xu(t,s),ge=!0;else if(l!==4&&(l===27&&(xu(t,s),s=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(gu(t,n,a,s),t=t.sibling;t!==null;)gu(t,n,a,s),t=t.sibling}function xx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Ln(n,s,a),n[At]=t,n[Ot]=a}catch(c){Ge(t,t.return,c)}}var _u=!1,ai=null;function gx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(_u=!0)}var Xi=null;function _x(){var t=Xi;return Xi=null,t}var jn=0;function _r(t,n,a,s,l){return jn=0,vx(t.child,n,a,s,l)}function vx(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var b=qh(g);s.push(b),b.view&&(c=!0)}else c||qh(g).view&&(c=!0);_u=!0,_g(g,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||vx(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function ki(t,n){for(;t!==null;)t.tag===5?vg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function vu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(_r(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function ch(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=sa(s,a),c=ra(s.default,a.paired?s.share:s.enter);c!=="none"?_r(t,l,c,null,!1)?(vu(t),a.paired||n||Ar(t,s.onEnter)):ki(t.child,!1):vu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ch(t,n),t=t.sibling;else vu(t)}function fh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=ra(a.default,a.share);if(c!=="none"&&(_r(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ar(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}fh(t)}t=t.sibling}}}function hh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=ra(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(_r(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),Ar(t,n.onShare)):Ar(t,n.onExit):ki(t.child,!1)),ai!==null&&fh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t),t=t.sibling;else ai!==null&&fh(t)}function Sx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&_r(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Sx(t);t=t.sibling}}function dh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}dh(t)}t=t.sibling}}function Su(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),dh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Su(t),t=t.sibling;else dh(t)}function yx(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&yx(t),t=t.sibling}function ph(t,n,a,s,l,c,g){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&jn<c.length){var W=c[jn],it=qh(I);(W.view||it.view)&&(b=!0);var mt;if(mt=(t.flags&4)===0)if(it.clip)mt=!0;else{mt=W.rect;var k=it.rect;mt=mt.y!==k.y||mt.x!==k.x||mt.height!==k.height||mt.width!==k.width}mt&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&_g(I,jn===0?a:a+"_"+jn,l),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(I,jn===0?s:s+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:ph(t,n.child,a,s,l,c,g)&&(b=!0));n=n.sibling}return b}function Mx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=sa(a,s),c=ra(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;jn=0,l=ph(s,b,l,l,c,g,!1),(t.flags&4)!==0&&l&&Ar(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Mx(t);t=t.sibling}}var En=!1,Ie=!1,Yi=!1,mh=!1,bx=typeof WeakSet=="function"?WeakSet:Set,Tn=null,qi=!1,Vo=!1,yu=!1,xh=!1;function dy(t,n,a){if(t=t.containerInfo,Gh=zr,t=R0(t),ef(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var b=0,I=-1,W=-1,it=0,mt=0,k=t,tt=null;e:for(;;){for(var Ut;k!==s||c!==0&&k.nodeType!==3||(I=b+c),k!==g||l!==0&&k.nodeType!==3||(W=b+l),k.nodeType===3&&(b+=k.nodeValue.length),(Ut=k.firstChild)!==null;)tt=k,k=Ut;for(;;){if(k===t)break e;if(tt===s&&++it===c&&(I=b),tt===g&&++mt===l&&(W=b),(Ut=k.nextSibling)!==null)break;k=tt,tt=k.parentNode}k=Ut}s=I===-1||W===-1?null:{start:I,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Vh={focusedElem:t,selectionRange:s},zr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&hh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&gx(t),Mu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&hh(s),Mu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&gx(t),Mu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&Sx(t),Mu(a))}}ai=null}function Mu(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Os(n.type,l);a=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Zh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Zh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ra(l.default,l.update),l!=="none"&&_r(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Ex(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),s&4&&Ho(5,a);break;case 1:if(Wi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ge(a,a.return,g)}else{var l=Os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ge(a,a.return,g)}}s&64&&hx(a),s&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{em(t,n)}catch(g){Ge(a,a.return,g)}}break;case 27:n===null&&s&4&&xx(a);case 26:case 5:Wi(t,a),n===null&&s&4&&rh(a),s&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),s&4&&Cx(t,a);break;case 13:Wi(t,a),s&4&&wx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ty.bind(null,a),rM(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var c=n!==null&&n.memoizedState!==null||Ie;n=En,l=Ie,En=s,(Ie=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Wi(t,a),En=n,Ie=l}break;case 30:Wi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Wi(t,a)}}function gh(t,n){for(t=t.child;t!==null;)Tx(t,n),t=t.sibling}function Tx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Ge(t,t.return,I)}_h(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ge=!0}catch(I){Ge(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?gg(b,!0):gg(t.stateNode,!1)}catch(I){Ge(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&gh(t,n);break;default:gh(t,n)}}function _h(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Tx(a,s);break t;case 22:a.memoizedState===null&&_h(a,s);break t;default:_h(a,s)}}t=t.sibling}}function Ax(t){var n=t.alternate;n!==null&&(t.alternate=null,Ax(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Zn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)Rx(t,n,a),a=a.sibling}function Rx(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Ie||Nn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Nn(a,n),Go(a);var s=tn,l=Zn;$a(a.type)&&(tn=a.stateNode,Zn=!1),Ci(t,n,a),Ug(a.stateNode,a.type,a.memoizedProps),tn=s,Zn=l;break;case 5:Ie||Nn(a,n),Go(a);case 6:if(a.tag===6&&Go(a),s=tn,l=Zn,tn=null,Ci(t,n,a),tn=s,Zn=l,tn!==null)if(Zn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(Zn?(t=tn,xg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ir(t)):xg(tn,a.stateNode));break;case 4:s=tn,l=Zn,tn=a.stateNode.containerInfo,Zn=!0,Ci(t,n,a),tn=s,Zn=l;break;case 0:case 11:case 14:case 15:qa(2,a,n),Ie||qa(4,a,n),Ci(t,n,a);break;case 1:Ie||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&dx(a,n,s)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ci(t,n,a),Ie=s;break;case 30:Nn(a,n),Ci(t,n,a);break;case 7:Ie||Nn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function Cx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ir(t)}catch(a){Ge(n,n.return,a)}}}function wx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ir(t)}catch(a){Ge(n,n.return,a)}}function py(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new bx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new bx),n;default:throw Error(r(435,t.tag))}}function bu(t,n){var a=py(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Ay.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],g=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if($a(I.type)){tn=I.stateNode,Zn=!1;break t}break;case 5:tn=I.stateNode,Zn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if(tn===null)throw Error(r(160));Rx(g,b,c),tn=null,Zn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Dx(n,t,a),n=n.sibling}var wi=null;function Dx(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}Vn(n,t,a),Xn(t),l&4&&(qa(3,t,t.return),Ho(3,t),qa(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=wi,Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=dg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ue]||s[At]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Ln(s,n,a),s[At]=t,Le(s),n=s;break t;case"link":if(c=Ig("link","href",l).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;case"meta":if(c=Ig("meta","content",l).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[At]=t,Le(s),n=s}t.stateNode=n}else En||nd(c,t.type,t.stateNode);else t.stateNode=zg(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?En||nd(c,t.type,t.stateNode):zg(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&oh(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),s!==null&&l&4&&oh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Yi,Yi=!1,Vn(n,t,a),Yi=c,Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{tr(n,""),ge=!0}catch(it){Ge(t,t.return,it)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,oh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(mh=!0);break;case 6:if(Vn(n,t,a),Xn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ge=!0}catch(it){Ge(t,t.return,it)}}break;case 3:if(ge=!1,Bu=null,c=wi,wi=Qo(n.containerInfo),Vn(n,t,a),wi=c,Xn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(it){Ge(t,t.return,it)}mh&&(mh=!1,Ux(t)),ge=!1;break;case 4:l=Yi,Yi=En,s=Qp(),c=wi,wi=Qo(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),wi=c,ge&&Vo&&(yu=!0),ge=s,Yi=l;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Au=F()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:c=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var b=En,I=Ie,W=Yi;En=b||c,Yi=W||c,Ie=I||g,Vn(n,t,a),Ie=I,Yi=W,En=b,Xn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||En||Ie||(n=g||Ie,a=En,s=Ie,En=c||En,Ie=n,Wa(t,2),En=a,Ie=s),!c&&Yi||gh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:l&512&&(Ie||s===null||Nn(s,s.return)),l=Qp(),c=Vo,g=(a&335544064)===a,b=t.memoizedProps,Vo=g&&ra(b.default,b.update)!=="none",Vn(n,t,a),Xn(t),g&&s!==null&&ge&&(t.flags|=4),Vo=c,ge=l;break;case 21:break;case 7:l&512&&(Ie||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(mx(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(sh(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(ah(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=lh(t);gu(t,I,b,g);break;case 5:var W=a.stateNode;a.flags&32&&(tr(W,""),a.flags&=-33);var it=lh(t);gu(t,it,W,g);break;case 3:case 4:var mt=a.stateNode.containerInfo,k=lh(t);uh(t,k,mt,g);break;default:throw Error(r(161))}}catch(tt){Ge(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ux(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ux(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,zr=!0,n.reset(),zr=!1),t=t.sibling}}function vr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Nx(n,t),n=n.sibling;else Mx(n)}function Nx(t,n){var a=t.alternate;if(a===null)ch(t,!1);else switch(t.tag){case 3:if(xh=qi=!1,_x(),vr(n,t),!qi&&!yu){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];vg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xh=!0}Xi=null;break;case 5:vr(n,t);break;case 4:s=qi,qi=!1,vr(n,t),qi&&(yu=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ch(t,!1):vr(n,t));break;case 30:s=qi,l=_x(),qi=!1,vr(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=sa(c,g),g=sa(a.memoizedProps,g);var b=ra(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=ph(t,a,n,g,b,c,!0),jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ar(t,t.memoizedProps.onUpdate),Xi=l):l!==null&&(l.push.apply(l,Xi),Xi=l),qi=(t.flags&32)!==0?!0:s;break;default:vr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ex(t,n.alternate,n),n=n.sibling}function Wa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Wa(a,s);break;case 1:Nn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&dx(a,a.return,l),Wa(a,s);break;case 27:(s&2)!==0&&Ug(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Go(a),Wa(a,s);break;case 6:Go(a);break;case 26:Nn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),Wa(a,s);break;case 22:a.memoizedState===null&&Wa(a,s);break;case 30:Nn(a,a.return),Wa(a,s);break;case 7:Nn(a,a.return);default:Wa(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,g=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Di(l,c,a),Ho(4,c);break;case 1:if(Di(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){Ge(s,s.return,it)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)tm(W[l],I)}catch(it){Ge(s,s.return,it)}}b&&g&64&&hx(c),Vi(c,c.return);break;case 27:(a&2)!==0&&xx(c);case 5:c.tag!==5&&c.tag!==27||px(c),Di(l,c,a),b&&s===null&&g&4&&rh(c),Vi(c,c.return);break;case 6:px(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||En||nd(Qo(I.ownerDocument),c.type,I),Di(l,c,a),b&&s===null&&g&4&&rh(c),Vi(c,c.return);break;case 12:Di(l,c,a);break;case 31:Di(l,c,a),b&&g&4&&Cx(l,c);break;case 13:Di(l,c,a),b&&g&4&&wx(l,c);break;case 22:c.memoizedState===null&&Di(l,c,a),Vi(c,c.return);break;case 30:Di(l,c,a),Vi(c,c.return);break;case 7:Vi(c,c.return);default:Di(l,c,a)}n=n.sibling}}function vh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ro(a))}function Sh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function Si(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Lx(t,n,a,s),n=n.sibling;else l&&yx(n)}function Lx(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,s),c&2048&&Ho(9,n);break;case 1:Si(t,n,a,s);break;case 3:Si(t,n,a,s),l&&xh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ro(c)));break;case 12:if(c&2048){Si(t,n,a,s),c=n.stateNode;try{var g=n.memoizedProps,b=g.id,I=g.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){Ge(n,n.return,W)}}else Si(t,n,a,s);break;case 31:Si(t,n,a,s);break;case 13:Si(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Su(b),g._visibility&2?Si(t,n,a,s):Xo(t,n)):(l&&b!==null&&b.memoizedState!==null&&Su(n),g._visibility&2?Si(t,n,a,s):(g._visibility|=2,Sr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&vh(b,n);break;case 24:Si(t,n,a,s),c&2048&&Sh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ki(c.child,!0),ki(n.child,!0))),Si(t,n,a,s);break;default:Si(t,n,a,s)}}function Sr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,b=a,I=s,W=g.flags;switch(g.tag){case 0:case 11:case 15:Sr(c,g,b,I,l),Ho(8,g);break;case 23:break;case 22:var it=g.stateNode;g.memoizedState!==null?it._visibility&2?Sr(c,g,b,I,l):Xo(c,g):(it._visibility|=2,Sr(c,g,b,I,l)),l&&W&2048&&vh(g.alternate,g);break;case 24:Sr(c,g,b,I,l),l&&W&2048&&Sh(g.alternate,g);break;default:Sr(c,g,b,I,l)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Xo(a,s),l&2048&&vh(s.alternate,s);break;case 24:Xo(a,s),l&2048&&Sh(s.alternate,s);break;default:Xo(a,s)}n=n.sibling}}var Ps=8192;function zs(t,n,a){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)Ox(t,n,a),t=t.sibling}function Ox(t,n,a){switch(t.tag){case 26:zs(t,n,a),t.flags&Ps&&(t.memoizedState!==null?SM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Gg(a,t)));break;case 5:zs(t,n,a),t.flags&Ps&&(t=t.stateNode,(n&335544128)===n&&Gg(a,t));break;case 3:case 4:var s=wi;wi=Qo(t.stateNode.containerInfo),zs(t,n,a),wi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ps,Ps=16777216,zs(t,n,a),Ps=s):zs(t,n,a));break;case 30:if((t.flags&Ps)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}zs(t,n,a);break;default:zs(t,n,a)}}function Px(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Ix(s,t)}Px(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zx(t),t=t.sibling}function zx(t){switch(t.tag){case 0:case 11:case 15:ko(t),t.flags&2048&&qa(9,t,t.return);break;case 3:ko(t);break;case 12:ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Eu(t)):ko(t);break;default:ko(t)}}function Eu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Ix(s,t)}Px(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Eu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Eu(n));break;default:Eu(n)}t=t.sibling}}function Ix(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ro(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,c=s.return;if(Ax(s),s===a){Tn=null;break t}if(l!==null){l.return=c,Tn=l;break t}Tn=c}}}var my={getCacheForType:function(t){var n=wn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(fn).controller.signal}},xy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,Me=null,Ae=0,He=0,si=null,ja=!1,yr=!1,yh=!1,ma=0,an=0,Za=0,Is=0,Tu=0,ri=0,Mr=0,Yo=null,Kn=null,Mh=!1,Au=0,Bx=0,Ru=1/0,Cu=null,Ka=null,en=0,Ui=null,Bs=null,ji=0,bh=0,Eh=null,Fx=null,br=null,Er=null,Tr=null,qo=0,wu=null;function oi(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?Oh():lt()}function Hx(){if(ri===0)if((Ae&536870912)===0||ye){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),ri=t}else ri=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ri}function Ar(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Sg(sa(t.memoizedProps,a))),Er===null&&(Er=[]),Er.push(n.bind(null,s))}}function Qn(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Rr(t,0),Qa(t,Ae,ri,!1)),vs(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(Is|=a),an===4&&Qa(t,Ae,ri,!1)),Zi(t))}function Gx(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Bi(t,n),l=s?vy(t,n):Ah(t,n,!0),c=s;do{if(l===0){yr&&!s&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!gy(a)){l=Ah(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=Yo;var I=b.current.memoizedState.isDehydrated;if(I&&(Rr(b,g).flags|=256),g=Ah(b,g,!1),g!==2&&g!==6){if(yh&&!I){b.errorRecoveryDisabledLanes|=c,Is|=c,l=4;break t}c=Kn,Kn=l,c!==null&&(Kn===null?Kn=c:Kn.push.apply(Kn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Rr(t,0),Qa(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(s,n,ri,!ja);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Au+300-F(),10<l)){if(Qa(s,n,ri,!ja),_s(s,0,!0)!==0)break t;ji=n,s.timeoutHandle=Yh(Vx.bind(null,s,a,Kn,Cu,Mh,n,ri,Is,Mr,ja,c,"Throttled",-0,0),l);break t}Vx(s,a,Kn,Cu,Mh,n,ri,Is,Mr,ja,c,null,-0,0)}}break}while(!0);Zi(t)}function Vx(t,n,a,s,l,c,g,b,I,W,it,mt,k,tt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,kt=(c&335544064)===c;if(mt=null,(kt||Ut&8192||(Ut&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ai=null,Ox(n,c,mt),kt&&(Ut=mt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=tl.bind(Ut),kt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?Au-F():(c&4194048)===c?Bx-F():0,Ut=yM(mt,Ut),Ut!==null)){ji=c,t.cancelPendingCommit=Ut(Kx.bind(null,t,n,c,a,s,l,g,b,I,W,it,mt,null,k,tt)),Qa(t,c,g,!W);return}Kx(t,n,c,a,s,l,g,b,I,W,it,mt)}function gy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ni(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,s){n=ho(t,n),n&=~Tu,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-Fn(l),g=1<<c;s[c]=-1,l&=~g}a!==0&&Al(t,a,n)}function Du(){return(ze&6)===0?(Wo(0),!1):!0}function Th(){if(Me!==null){if(He===0)var t=Me.return;else t=Me,ua=Ts=null,Lf(t),dr=null,Do=0,t=Me;for(;t!==null;)fx(t.alternate,t),t=t.return;Me=null}}function Rr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Gy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Th(),Ke=t,Me=a=oa(t.current,null),Ae=n,He=0,si=null,ja=!1,yr=Bi(t,n),yh=!1,Mr=ri=Tu=Is=Za=an=0,Kn=Yo=null,Mh=!1,ma=ho(t,n),Bl(),a}function Xx(t,n){pe=null,bt.H=uu,n===hr||n===Zl?(n=K0(),He=3):n===Sf?(n=K0(),He=4):He=n===jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,Me===null&&(an=1,cu(t,xi(n,t.current)))}function kx(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?zn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===zn:!1}function Yx(){var t=bt.H;return bt.H=uu,t===null?uu:t}function qx(){var t=bt.A;return bt.A=my,t}function Uu(){an=4,ja||(Ae&4194048)!==Ae&&Dn.current!==null||(yr=!0),(Za&134217727)===0&&(Is&134217727)===0||Ke===null||Qa(Ke,Ae,ri,!1)}function Ah(t,n,a){var s=ze;ze|=2;var l=Yx(),c=qx();(Ke!==t||Ae!==n)&&(Cu=null,Rr(t,n)),n=!1;var g=an;t:do try{if(He!==0&&Me!==null){var b=Me,I=si;switch(He){case 8:Th(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var W=He;if(He=0,si=null,Cr(t,b,I,W),a&&yr){g=0;break t}break;default:W=He,He=0,si=null,Cr(t,b,I,W)}}_y(),g=an;break}catch(it){Xx(t,it)}while(!0);return n&&t.shellSuspendCounter++,ua=Ts=null,ze=s,bt.H=l,bt.A=c,Me===null&&(Ke=null,Ae=0,Bl()),g}function _y(){for(;Me!==null;)Wx(Me)}function vy(t,n){var a=ze;ze|=2;var s=Yx(),l=qx();Ke!==t||Ae!==n?(Cu=null,Ru=F()+500,Rr(t,n)):yr=Bi(t,n);t:do try{if(He!==0&&Me!==null){n=Me;var c=si;e:switch(He){case 1:He=0,si=null,Cr(t,n,c,1);break;case 2:case 9:if(j0(c)){He=0,si=null,jx(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),Zi(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:j0(c)?(He=0,si=null,jx(n)):(He=0,si=null,Cr(t,n,c,7));break;case 5:var g=null;switch(Me.tag){case 26:g=Me.memoizedState;case 5:case 27:var b=Me;if(g?Fg(g):b.stateNode.complete){He=0,si=null;var I=b.sibling;if(I!==null)Me=I;else{var W=b.return;W!==null?(Me=W,Nu(W)):Me=null}break e}}He=0,si=null,Cr(t,n,c,5);break;case 6:He=0,si=null,Cr(t,n,c,6);break;case 8:Th(),an=6;break t;default:throw Error(r(462))}}Sy();break}catch(it){Xx(t,it)}while(!0);return ua=Ts=null,bt.H=s,bt.A=l,ze=a,Me!==null?0:(Ke=null,Ae=0,Bl(),an)}function Sy(){for(;Me!==null&&!Ft();)Wx(Me)}function Wx(t){var n=ux(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function jx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=nx(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=nx(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Lf(n);var s=n;s===bn&&(ye?(kl(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(kl(s),ye=!0));default:fx(a,n),n=Me=I0(n,ma),n=ux(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function Cr(t,n,a,s){ua=Ts=null,Lf(n),dr=null,Do=0;var l=n.return;try{if(oy(t,l,n,a,Ae)){an=1,cu(t,xi(a,t.current)),Me=null;return}}catch(c){if(l!==null)throw Me=l,c;an=1,cu(t,xi(a,t.current)),Me=null;return}n.flags&32768?(ye||s===1?t=!0:yr||(Ae&536870912)!==0?t=!1:(ja=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Zx(n,t)):Nu(n)}function Nu(t){var n=t;do{if((n.flags&32768)!==0){Zx(n,ja);return}t=n.return;var a=fy(n.alternate,n,ma);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);an===0&&(an=5)}function Zx(t,n){do{var a=hy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);an=6,Me=null}function Kx(t,n,a,s,l,c,g,b,I,W,it,mt){t.cancelPendingCommit=null;do Lu();while(en!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(Me=Ke=null,Ae=0),Bs=n,Ui=t,ji=a,Eh=l,Fx=s,yy(t,n,a,g,b,I,mt)}}function yy(t,n,a,s,l,c,g){var b=n.lanes|n.childLanes;if(bh=b,b|=of,Ic(t,a,b,s,l,c),Er=null,(a&335544064)===a?(Tr=ZS(t),s=10262):(Tr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Ry(Et,function(){return Dh(),null})):(t.callbackNode=null,t.callbackPriority=0),_u=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null,l=Gt.p,Gt.p=2,c=ze,ze|=4;try{dy(t,n,a)}finally{ze=c,Gt.p=l,bt.T=s}}en=1,_u?br=Wy(g,t.containerInfo,Tr,Rh,Ch,by,wh,Dh,My):(Rh(),Ch(),wh())}function My(t){if(en!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function by(){en===3&&(en=0,Nx(Bs,Ui),en=4)}function Rh(){if(en===1){en=0;var t=Ui,n=Bs,a=ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null;var l=Gt.p;Gt.p=2;var c=ze;ze|=4;try{Vo=yu=!1,Dx(n,t,a),a=Vh;var g=R0(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&A0(b.ownerDocument.documentElement,b)){if(I!==null&&ef(b)){var W=I.start,it=I.end;if(it===void 0&&(it=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(it,b.value.length);else{var mt=b.ownerDocument||document,k=mt&&mt.defaultView||window;if(k.getSelection){var tt=k.getSelection(),Ut=b.textContent.length,kt=Math.min(I.start,Ut),me=I.end===void 0?kt:Math.min(I.end,Ut);!tt.extend&&kt>me&&(g=me,me=kt,kt=g);var Y=T0(b,kt),G=T0(b,me);if(Y&&G&&(tt.rangeCount!==1||tt.anchorNode!==Y.node||tt.anchorOffset!==Y.offset||tt.focusNode!==G.node||tt.focusOffset!==G.offset)){var J=mt.createRange();J.setStart(Y.node,Y.offset),tt.removeAllRanges(),kt>me?(tt.addRange(J),tt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),tt.addRange(J))}}}}for(mt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&mt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<mt.length;b++){var pt=mt[b];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}zr=!!Gh,Vh=Gh=null}finally{ze=c,Gt.p=l,bt.T=s}}t.current=n,en=2}}function Ch(){if(en===2){en=0;var t=Ui,n=Bs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var s=Gt.p;Gt.p=2;var l=ze;ze|=4;try{Ex(t,n.alternate,n)}finally{ze=l,Gt.p=s,bt.T=a}}en=3}}function wh(){if(en===4||en===3){en=0;var t=br;br=null,re();var n=Ui,a=Bs,s=ji,l=Fx,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Bs=Ui=null,Qx(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),rt(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=bt.T,c=Gt.p,Gt.p=2,bt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];g(I.value,{componentStack:I.stack})}}finally{bt.T=a,Gt.p=c}}if(l=Er,g=Tr,Tr=null,l!==null&&(Er=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Lu(),Zi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===wu?qo++:(qo=0,wu=n):(qo=0,wu=null),Wo(0)}}function Qx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Lu(){return br!==null&&(br.skipTransition(),br=null),Rh(),Ch(),wh(),Dh()}function Dh(){if(en!==5)return!1;var t=Ui,n=bh;bh=0;var a=rt(ji),s=bt.T,l=Gt.p;try{Gt.p=32>a?32:a,bt.T=null,a=Eh,Eh=null;var c=Ui,g=ji;if(en=0,Bs=Ui=null,ji=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,zx(c.current),Lx(c,c.current,g,a),ze=b,Wo(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(De,c)}catch{}return!0}finally{Gt.p=l,bt.T=s,Qx(t,n)}}function Jx(t,n,a){n=xi(a,n),n=Wf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(vs(t,2),Zi(t))}function Ge(t,n,a){if(t.tag===3)Jx(t,t,a);else for(;n!==null;){if(n.tag===3){Jx(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ka===null||!Ka.has(s))){t=xi(a,t),a=jm(2),s=Va(n,a,2),s!==null&&(Zm(a,s,n,t),vs(s,2),Zi(s));break}}n=n.return}}function Uh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new xy;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(yh=!0,l.add(a),t=Ey.bind(null,t,n,a),n.then(t,t))}function Ey(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((an===4||an===3&&(Ae&62914560)===Ae&&300>F()-Au)&&(ze&2)===0?Rr(t,0):Tu|=a,Mr===Ae&&(Mr=0)),Zi(t)}function $x(t,n){n===0&&(n=Tl()),t=Ms(t,n),t!==null&&(vs(t,n),Zi(t))}function Ty(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),$x(t,a)}function Ay(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),$x(t,a)}function Ry(t,n){return ee(t,n)}var wr=null,Dr=null,Nh=!1,Ou=!1,Lh=!1,Ja=0;function Zi(t){t!==Dr&&t.next===null&&(Dr===null?wr=Dr=t:Dr=Dr.next=t),Ou=!0,Nh||(Nh=!0,wy())}function Wo(t,n){if(!Lh&&Ou){Lh=!0;do for(var a=!1,s=wr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var g=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-Fn(42|t)+1)-1,c&=l&~(g&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,ig(s,c))}else c=Ae,c=_s(s,s===Ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Bi(s,c)||(a=!0,ig(s,c));s=s.next}while(a);Lh=!1}}function Cy(){tg()}function tg(){Ou=Nh=!1;var t=0;Ja!==0&&Hy()&&(t=Ja);for(var n=F(),a=null,s=wr;s!==null;){var l=s.next,c=eg(s,n);c===0?(s.next=null,a===null?wr=l:a.next=l,l===null&&(Dr=a)):(a=s,(t!==0||(c&3)!==0)&&(Ou=!0)),s=l}en!==0&&en!==5||Wo(t),Ja!==0&&(Ja=0)}function eg(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Fn(c),b=1<<g,I=l[g];I===-1?((b&a)===0||(b&s)!==0)&&(l[g]=El(b,n)):I<=n&&(t.expiredLanes|=b),c&=~b}if(n=Ke,a=Ae,a=_s(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&$t(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Bi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&$t(s),rt(a)){case 2:case 8:a=Dt;break;case 32:a=Et;break;case 268435456:a=Xt;break;default:a=Et}return s=ng.bind(null,t),a=ee(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&$t(s),t.callbackPriority=2,t.callbackNode=null,2}function ng(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var s=Ae;return s=_s(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Gx(t,s,n),eg(t,F()),t.callbackNode!=null&&t.callbackNode===a?ng.bind(null,t):null)}function ig(t,n){if(Lu())return null;Gx(t,n,!0)}function wy(){Vy(function(){(ze&6)!==0?ee(wt,Cy):tg()})}function Oh(){if(Ja===0){var t=Cs;t===0&&(t=Ua,Ua<<=1,(Ua&261888)===0&&(Ua=256)),Ja=t}return Ja}function ag(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function Dy(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=ag((l[Ot]||null).action),g=s.submitter;g&&(n=(n=g[Ot]||null)?ag(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var b=new Ol("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ja!==0){var I=new FormData(l,g);Vf(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(b.preventDefault(),I=new FormData(l,g),Vf(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Ph=0;Ph<rf.length;Ph++){var zh=rf[Ph],Uy=zh.toLowerCase(),Ny=zh[0].toUpperCase()+zh.slice(1);Ri(Uy,"on"+Ny)}Ri(D0,"onAnimationEnd"),Ri(U0,"onAnimationIteration"),Ri(N0,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(GS,"onTransitionRun"),Ri(VS,"onTransitionStart"),Ri(XS,"onTransitionCancel"),Ri(L0,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ly=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function sg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var b=s[g],I=b.instance,W=b.currentTarget;if(b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=W;try{c(l)}catch(it){Il(it)}l.currentTarget=null,c=I}else for(g=0;g<s.length;g++){if(b=s[g],I=b.instance,W=b.currentTarget,b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=W;try{c(l)}catch(it){Il(it)}l.currentTarget=null,c=I}}}}function be(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||(rg(n,t,2,!1),a.add(s))}function Ih(t,n,a){var s=0;n&&(s|=4),rg(a,t,s,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Bh(t){if(!t[Pu]){t[Pu]=!0,Pn.forEach(function(a){a!=="selectionchange"&&(Ly.has(a)||Ih(a,!1,t),Ih(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Ih("selectionchange",!1,n))}}function rg(t,n,a,s){switch(Zg(n)){case 2:var l=TM;break;case 8:l=AM;break;default:l=ad}a=l.bind(null,n,a,t),l=void 0,!Yc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Fh(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var b=s.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=we(b),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=c=g;continue t}b=b.parentNode}}s=s.return}r0(function(){var W=c,it=Xc(a),mt=[];t:{var k=O0.get(t);if(k!==void 0){var tt=Ol,Ut=t;switch(t){case"keypress":if(Nl(a)===0)break t;case"keydown":case"keyup":tt=gS;break;case"focusin":Ut="focus",tt=Zc;break;case"focusout":Ut="blur",tt=Zc;break;case"beforeblur":case"afterblur":tt=Zc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=u0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=sS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=MS;break;case D0:case U0:case N0:tt=lS;break;case L0:tt=ES;break;case"scroll":case"scrollend":tt=iS;break;case"wheel":tt=AS;break;case"copy":case"cut":case"paste":tt=cS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=f0;break;case"submit":tt=SS;break;case"toggle":case"beforetoggle":tt=CS}var kt=(n&4)!==0,me=!kt&&(t==="scroll"||t==="scrollend"),Y=kt?k!==null?k+"Capture":null:k;kt=[];for(var G=W,J;G!==null;){var pt=G;if(J=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||J===null||Y===null||(pt=xo(G,Y),pt!=null&&kt.push(Zo(G,pt,J))),me)break;G=G.return}0<kt.length&&(k=new tt(k,Ut,null,a,it),mt.push({event:k,listeners:kt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",tt&&a!==Vc&&(Ut=a.relatedTarget||a.fromElement)&&(we(Ut)||Ut[It]))break t;(k||tt)&&(Ut=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,k?(tt=a.relatedTarget||a.toElement,k=W,tt=tt?we(tt):null,tt!==null&&(me=f(tt),kt=tt.tag,tt!==me||kt!==5&&kt!==27&&kt!==6)&&(tt=null)):(k=null,tt=W),k!==tt&&(kt=u0,pt="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(kt=f0,pt="onPointerLeave",Y="onPointerEnter",G="pointer"),me=k==null?Ut:Fe(k),J=tt==null?Ut:Fe(tt),Ut=new kt(pt,G+"leave",k,a,it),Ut.target=me,Ut.relatedTarget=J,pt=null,we(it)===W&&(kt=new kt(Y,G+"enter",tt,a,it),kt.target=J,kt.relatedTarget=me,pt=kt),me=pt,kt=k&&tt?N(k,tt,Oy):null,k!==null&&og(mt,Ut,k,kt,!1),tt!==null&&me!==null&&og(mt,me,tt,kt,!0)))}t:{if(k=W?Fe(W):window,tt=k.nodeName&&k.nodeName.toLowerCase(),tt==="select"||tt==="input"&&k.type==="file")var Ht=v0;else if(g0(k))if(S0)Ht=BS;else{Ht=zS;var Re=PS}else tt=k.nodeName,!tt||tt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Gc(W.elementType)&&(Ht=v0):Ht=IS;if(Ht&&(Ht=Ht(t,W))){_0(mt,Ht,a,it);break t}Re&&Re(t,k,W)}switch(Re=W?Fe(W):window,t){case"focusin":(g0(Re)||Re.contentEditable==="true")&&(ar=Re,nf=W,Eo=null);break;case"focusout":Eo=nf=ar=null;break;case"mousedown":af=!0;break;case"contextmenu":case"mouseup":case"dragend":af=!1,C0(mt,a,it);break;case"selectionchange":if(HS)break;case"keydown":case"keyup":C0(mt,a,it)}var Zt;if(Qc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ir?m0(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(h0&&a.locale!=="ko"&&(ir||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ir&&(Zt=o0()):(La=it,qc="value"in La?La.value:La.textContent,ir=!0)),Re=zu(W,ie),0<Re.length&&(ie=new c0(ie,t,null,a,it),mt.push({event:ie,listeners:Re}),Zt?ie.data=Zt:(Zt=x0(a),Zt!==null&&(ie.data=Zt)))),(Zt=DS?US(t,a):NS(t,a))&&(ie=zu(W,"onBeforeInput"),0<ie.length&&(Re=new c0("onBeforeInput","beforeinput",null,a,it),mt.push({event:Re,listeners:ie}),Re.data=Zt)),Dy(mt,t,W,a,it)}sg(mt,n)})}function Zo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=xo(t,a),l!=null&&s.unshift(Zo(t,l,c)),l=xo(t,n),l!=null&&s.push(Zo(t,l,c))),t.tag===3)return s;t=t.return}return[]}function Oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function og(t,n,a,s,l){for(var c=n._reactName,g=[];a!==null&&a!==s;){var b=a,I=b.alternate,W=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||W===null||(I=W,l?(W=xo(a,c),W!=null&&g.unshift(Zo(a,W,I))):l||(W=xo(a,c),W!=null&&g.push(Zo(a,W,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var Py=/\r\n?/g,zy=/\u0000|\uFFFD/g;function lg(t){return(typeof t=="string"?t:""+t).replace(Py,`
`).replace(zy,"")}function ug(t,n){return n=lg(n),lg(t)===n}function Ve(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||tr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&tr(t,""+s);else return;break;case"className":wl(t,"class",s);break;case"tabIndex":wl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,a,s);break;case"style":a0(t,s,c);return;case"data":if(n!=="object"){wl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Dl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":be("beforetoggle",t),be("toggle",t),Cl(t,"popover",s);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Cl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=eS.get(a)||a,Cl(t,a,s);else return}ge=!0}function Hh(t,n,a,s,l,c){switch(a){case"style":a0(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")tr(t,s);else if(typeof s=="number"||typeof s=="bigint")tr(t,""+s);else return;break;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Na.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}ge=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Cl(t,a,s)}return}ge=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,c,g,a,null)}}l&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=c=g=l=null,I=null,W=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":l=it;break;case"type":g=it;break;case"checked":I=it;break;case"defaultChecked":W=it;break;case"value":c=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Ve(t,n,s,it,a,null)}}t0(t,c,b,I,W,g,l,!1);return;case"select":be("invalid",t),s=g=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":g=b;break;case"multiple":s=b;default:Ve(t,n,l,b,a,null)}n=c,a=g,t.multiple=!!s,n!=null?$s(t,!!s,n,!1):a!=null&&$s(t,!!s,a,!0);return;case"textarea":be("invalid",t),c=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":s=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ve(t,n,g,b,a,null)}n0(t,s,l,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ve(t,n,I,s,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(s=0;s<jo.length;s++)be(jo[s],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(s=a[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,W,s,a,null)}return;default:if(Gc(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&Hh(t,n,it,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ve(t,n,b,s,a,null))}var Iy={};function By(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,b=null,I=null,W=null,it=null;for(tt in a){var mt=a[tt];if(a.hasOwnProperty(tt)&&mt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":I=mt;default:s.hasOwnProperty(tt)||Ve(t,n,tt,null,s,mt)}}for(var k in s){var tt=s[k];if(mt=a[k],s.hasOwnProperty(k)&&(tt!=null||mt!=null))switch(k){case"type":tt!==mt&&(ge=!0),c=tt;break;case"name":tt!==mt&&(ge=!0),l=tt;break;case"checked":tt!==mt&&(ge=!0),W=tt;break;case"defaultChecked":tt!==mt&&(ge=!0),it=tt;break;case"value":tt!==mt&&(ge=!0),g=tt;break;case"defaultValue":tt!==mt&&(ge=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==mt&&Ve(t,n,k,tt,s,mt)}}Fc(t,g,b,I,W,it,c,l);return;case"select":tt=g=b=k=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":tt=I;default:s.hasOwnProperty(c)||Ve(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=a[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(ge=!0),k=c;break;case"defaultValue":c!==I&&(ge=!0),b=c;break;case"multiple":c!==I&&(ge=!0),g=c;default:c!==I&&Ve(t,n,l,c,s,I)}n=b,a=g,s=tt,k!=null?$s(t,!!a,k,!1):!!s!=!!a&&(n!=null?$s(t,!!a,n,!0):$s(t,!!a,a?[]:"",!1));return;case"textarea":tt=k=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,s,l)}for(g in s)if(l=s[g],c=a[g],s.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(ge=!0),k=l;break;case"defaultValue":l!==c&&(ge=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ve(t,n,g,l,s,c)}e0(t,k,tt);return;case"option":for(var Ut in a)k=a[Ut],a.hasOwnProperty(Ut)&&k!=null&&!s.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Ve(t,n,Ut,null,s,k));for(I in s)k=s[I],tt=a[I],s.hasOwnProperty(I)&&k!==tt&&(k!=null||tt!=null)&&(I==="selected"?(k!==tt&&(ge=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol"):Ve(t,n,I,k,s,tt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)k=a[kt],a.hasOwnProperty(kt)&&k!=null&&!s.hasOwnProperty(kt)&&Ve(t,n,kt,null,s,k);for(W in s)if(k=s[W],tt=a[W],s.hasOwnProperty(W)&&k!==tt&&(k!=null||tt!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ve(t,n,W,k,s,tt)}return;default:if(Gc(n)){for(var me in a)k=a[me],a.hasOwnProperty(me)&&k!==void 0&&!s.hasOwnProperty(me)&&Hh(t,n,me,void 0,s,k);for(it in s)k=s[it],tt=a[it],!s.hasOwnProperty(it)||k===tt||k===void 0&&tt===void 0||Hh(t,n,it,k,s,tt);return}}for(var Y in a)k=a[Y],a.hasOwnProperty(Y)&&k!=null&&!s.hasOwnProperty(Y)&&Ve(t,n,Y,null,s,k);for(mt in s)k=s[mt],tt=a[mt],!s.hasOwnProperty(mt)||k===tt||k==null&&tt==null||Ve(t,n,mt,k,s,tt)}function cg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,g=l.initiatorType,b=l.duration;if(c&&b&&cg(g)){for(g=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],W=I.startTime;if(W>b)break;var it=I.transferSize,mt=I.initiatorType;it&&cg(mt)&&(I=I.responseEnd,g+=it*(I<b?1:(b-W)/(I-W)))}if(--s,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Gh=null,Vh=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function fg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function dg(t,n,a,s){return a=Ko(a).createElement(t),a[At]=s,a[Ot]=n,Ln(a,t,n),Le(a),a}function Xh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var kh=null;function Hy(){var t=window.event;return t&&t.type==="popstate"?t===kh?!1:(kh=t,!0):(kh=null,!1)}var Yh=typeof setTimeout=="function"?setTimeout:void 0,Gy=typeof clearTimeout=="function"?clearTimeout:void 0,pg=typeof Promise=="function"?Promise:void 0,mg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Yh,Vy=typeof queueMicrotask=="function"?queueMicrotask:typeof pg<"u"?function(t){return pg.resolve(null).then(t).catch(Xy)}:Yh;function Xy(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function xg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Ir(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")$h(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,$h(a);for(var c=a.firstChild;c;){var g=c.nextSibling,b=c.nodeName;c[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&$h(t.ownerDocument.body);a=l}while(a);Ir(n)}function gg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function _g(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function vg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function ky(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function qh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return ky(n,a,t)}function Yy(t){return t.documentElement.clientHeight}function qy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Wy(t,n,a,s,l,c,g,b,I){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,tt=k.navigation&&k.navigation.transition,Ut=W.fonts.status;s();var kt=[];if(Ut==="loaded"&&(Yy(W),W.fonts.status==="loading"&&kt.push(W.fonts.ready)),Ut=kt.length,t!==null)for(var me=t.suspenseyImages,Y=0,G=0;G<me.length;G++){var J=me[G];if(!J.complete){var pt=J.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<k.innerHeight&&pt.left<k.innerWidth){if(Y+=Hg(J),Y>Fu){kt.length=Ut;break}J=new Promise(qy.bind(J)),kt.push(J)}}}if(0<kt.length)return k=Promise.race([Promise.all(kt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,k]):k).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:a});W.__reactViewTransition=it;var mt=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),tt=0;tt<k.length;tt++){var Ut=k[tt],kt=Ut.effect,me=kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){mt.push(Ut),Ut=kt.getKeyframes();for(var Y=me=void 0,G=!0,J=0;J<Ut.length;J++){var pt=Ut[J],Ht=pt.width;if(me===void 0)me=Ht;else if(me!==Ht){G=!1;break}if(Ht=pt.height,Y===void 0)Y=Ht;else if(Y!==Ht){G=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}G&&me!==void 0&&Y!==void 0&&(kt.setKeyframes(Ut),G=getComputedStyle(kt.target,kt.pseudoElement),G.width!==me||G.height!==Y)&&(G=Ut[0],G.width=me,G.height=Y,G=Ut[Ut.length-1],G.width=me,G.height=Y,kt.setKeyframes(Ut))}}g()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&I(k)}finally{s(),l(),g()}}),it.finished.finally(function(){for(var k=0;k<mt.length;k++)mt[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),b()}),it}catch{return s(),l(),g(),null}}function Fs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Fs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Sg(t){return{name:t,group:new Fs("group",t),imagePair:new Fs("image-pair",t),old:new Fs("old",t),new:new Fs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Mg(c,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Ur(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),m(this._fragmentFiber.child,!1,jy,t,b,s)}this._eventListeners=c}};function jy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Mg(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Ur(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Zy,t,a,l),s.splice(n,1),c!==null&&c()}};function Zy(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Ur(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function yg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Mg(t,n,a,s){if(t.length===0)return-1;s=yg(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&yg(c.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){m(this._fragmentFiber.child,!0,bg,t,void 0,void 0)};function bg(t,n){return t.tag===6?!1:(t=y(t),oM(t,n))}li.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Wh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!bg(n[a],t);a--);};function Wh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Ko(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,Ky,t,void 0,void 0))};function Ky(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,Qy,t,void 0,void 0)};function Qy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,Jy,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var s=Ni[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ni[n++]=s}Ni.length=n}};function Jy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],jh=!1;function $y(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),jh||(jh=!0,lM(function(){jh=!1;var s=Ni;Ni=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}li.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,tM,t,void 0,void 0),t};function tM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Wh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||eM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function eM(t,n,a,s,l){var c=we(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=N(a,c,P),n===null?n=!1:(m(n,!0,U,c,a),c=v,v=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=N(s,c,P),n===null?n=!1:(m(n,!0,D,c,s),c=v,L=v=null,n=c!==null)),n):!1}function Eg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Wh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Eg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Eg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function nM(t,n){return t=y(t),Tg(t,n),!1}function Tg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ag(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,b=0;b<Ni.length;b++){var I=Ni[b];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Ni[g++]=I)}Ni.length=g,c.observe(t)}),Tg(t,n))}function iM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?$y(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Zh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zh(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function aM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function sM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Rg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function Kh(t){return t.data==="$?"||t.data==="$~"}function Qh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function rM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Jh=null;function Cg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function wg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function oM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function lM(t){mg(function(){mg(function(n){return t(n)})})}function Dg(t,n,a){switch(n=Ko(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Ug(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ve(t,n,s,null,Iy,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),Ze(t)}function $h(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var Mi=new Map,Ng=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Gt.d;Gt.d={f:uM,r:cM,D:fM,C:hM,L:dM,m:pM,X:xM,S:mM,M:gM};function uM(){var t=xa.f(),n=Du();return t||n}function cM(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?Om(n):xa.r(t)}var Nr=typeof document>"u"?null:document;function Lg(t,n,a){var s=Nr;if(s&&typeof n=="string"&&n){var l=pi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Ng.has(l)||(Ng.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Ln(n,"link",t),Le(n),s.head.appendChild(n)))}}function fM(t){xa.D(t),Lg("dns-prefetch",t,null)}function hM(t,n){xa.C(t,n),Lg("preconnect",t,n)}function dM(t,n,a){xa.L(t,n,a);var s=Nr;if(s&&t&&n){var l='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pi(a.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var c=l;switch(n){case"style":c=Lr(t);break;case"script":c=Or(t)}if(!(Mi.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(Jo(c))||n==="script"&&s.querySelector($o(c))))){var g=s.createElement("link");Ln(g,"link",t),n==="style"&&(g[je]=!0,g.onload=g.onerror=function(){na(g)}),Le(g),s.head.appendChild(g)}}}function pM(t,n){xa.m(t,n);var a=Nr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Or(t)}if(!Mi.has(c)&&(t=z({rel:"modulepreload",href:t},n),Mi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($o(c)))return}s=a.createElement("link"),Ln(s,"link",t),Le(s),a.head.appendChild(s)}}}function mM(t,n,a){xa.S(t,n,a);var s=Nr;if(s&&t){var l=Se(s).hoistableStyles,c=Lr(t);n=n||"default";var g=l.get(c);if(!g){var b={loading:0,preload:null};if(g=s.querySelector(Jo(c)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(c))&&td(t,a);var I=g=s.createElement("link");Le(I),Ln(I,"link",t),I._p=new Promise(function(W,it){I.onload=W,I.onerror=it}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Iu(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(c,g)}}}function xM(t,n){xa.X(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,l=Or(t),c=s.get(l);c||(c=a.querySelector($o(l)),c||(t=z({src:t,async:!0},n),(n=Mi.get(l))&&ed(t,n),c=a.createElement("script"),Le(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function gM(t,n){xa.M(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,l=Or(t),c=s.get(l);c||(c=a.querySelector($o(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=Mi.get(l))&&ed(t,n),c=a.createElement("script"),Le(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Og(t,n,a,s){var l=(l=qt.current)?Qo(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Lr(a.href),n=Se(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Lr(a.href);var c=Se(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Jo(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,c)),_M(l,t,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Or(a),n=Se(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Lr(t){return'href="'+pi(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function Pg(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function _M(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=na.bind(null,n),Ln(n,"link",a),Le(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Or(t){return'[src="'+pi(t)+'"]'}function $o(t){return"script[async]"+t}function zg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Le(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Le(s),Ln(s,"style",l),Iu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Lr(a.href);var c=t.querySelector(Jo(l));if(c)return n.state.loading|=4,n.instance=c,Le(c),c;s=Pg(a),(l=Mi.get(l))&&td(s,l),c=(t.ownerDocument||t).createElement("link"),Le(c);var g=c;return g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(c,"link",s),n.state.loading|=4,Iu(c,a.precedence,t),n.instance=c;case"script":return c=Or(a.src),(l=t.querySelector($o(c)))?(n.instance=l,Le(l),l):(s=a,(l=Mi.get(c))&&(s=z({},a),ed(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Ln(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Iu(s,a.precedence,t));return n.instance}function Iu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,g=0;g<s.length;g++){var b=s[g];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function Ig(t,n,a){if(Bu===null){var s=new Map,l=Bu=new Map;l.set(a,s)}else l=Bu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ue]||c[At]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var b=s.get(g);b?b.push(c):s.set(g,[c])}}return s}function nd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function vM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Bg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Fg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Hg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Hg(n),t.suspenseyImages.push(n)),t=MM.bind(t),n.decode().then(t,t))}function SM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Lr(s.href),c=n.querySelector(Jo(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Le(c);return}c=n.ownerDocument||n,s=Pg(s),(l=Mi.get(l))&&td(s,l),c=c.createElement("link"),Le(c);var g=c;g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function yM(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*Fy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Vg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,Vg(this)}function MM(){this.imgCount--,Vg(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(bM,t),Hu=null,tl.call(t))}function bM(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var s=a.get(null);else{a=new Map,Hu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),c=a.get(g)||s,c===s&&a.set(null,l),a.set(g,l),this.count++,s=tl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Pr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function EM(t,n,a,s,l,c,g,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Xg(t,n,a,s,l,c,g,b,I,W,it,mt){return t=new EM(t,n,a,g,I,W,it,mt,b),n=1,c===!0&&(n|=24),c=Wn(3,null,null,n),t.current=c,c.stateNode=t,n=gf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},yf(c),t}function kg(t){return t?(t=or,t):or}function Yg(t,n,a,s,l,c){l=kg(l),s.context===null?s.context=l:s.pendingContext=l,s=Ga(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Va(t,s,n),a!==null&&(Qn(a,t,n),Uo(a,t,n))}function qg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function id(t,n){qg(t,n),(t=t.alternate)&&qg(t,n)}function Wg(t){if(t.tag===13||t.tag===31){var n=Ms(t,67108864);n!==null&&Qn(n,t,67108864),id(t,67108864)}}function jg(t){if(t.tag===13||t.tag===31){var n=oi();n=j(n);var a=Ms(t,n);a!==null&&Qn(a,t,n),id(t,n)}}var zr=!0;function TM(t,n,a,s){var l=bt.T;bt.T=null;var c=Gt.p;try{Gt.p=2,ad(t,n,a,s)}finally{Gt.p=c,bt.T=l}}function AM(t,n,a,s){var l=bt.T;bt.T=null;var c=Gt.p;try{Gt.p=8,ad(t,n,a,s)}finally{Gt.p=c,bt.T=l}}function ad(t,n,a,s){if(zr){var l=sd(s);if(l===null)Fh(t,n,s,Vu,a),Kg(t,s);else if(CM(l,t,n,a,s))s.stopPropagation();else if(Kg(t,s),n&4&&-1<RM.indexOf(t)){for(;l!==null;){var c=jt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=di(c.pendingLanes);if(g!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var I=1<<31-Fn(g);b.entanglements[1]|=I,g&=~I}Zi(c),(ze&6)===0&&(Ru=F()+500,Wo(0))}}break;case 31:case 13:b=Ms(c,2),b!==null&&Qn(b,c,2),Du(),id(c,2)}if(c=sd(s),c===null&&Fh(t,n,s,Vu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Fh(t,n,s,null,a)}}function sd(t){return t=Xc(t),rd(t)}var Vu=null;function rd(t){if(Vu=null,t=we(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function Zg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case wt:return 2;case Dt:return 8;case Et:case gt:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var od=!1,ts=null,es=null,ns=null,el=new Map,nl=new Map,is=[],RM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kg(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=jt(n),n!==null&&Wg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function CM(t,n,a,s,l){switch(n){case"focusin":return ts=il(ts,t,n,a,s,l),!0;case"dragenter":return es=il(es,t,n,a,s,l),!0;case"mouseover":return ns=il(ns,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return el.set(c,il(el.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,nl.set(c,il(nl.get(c)||null,t,n,a,s,l)),!0}return!1}function Qg(t){var n=we(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,K(t.priority,function(){jg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,K(t.priority,function(){jg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=sd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Vc=s,a.target.dispatchEvent(s),Vc=null}else return n=jt(a),n!==null&&Wg(n),t.blockedOn=a,!1;n.shift()}return!0}function Jg(t,n,a){Xu(t)&&a.delete(n)}function wM(){od=!1,ts!==null&&Xu(ts)&&(ts=null),es!==null&&Xu(es)&&(es=null),ns!==null&&Xu(ns)&&(ns=null),el.forEach(Jg),nl.forEach(Jg)}function ku(t,n){t.blockedOn===n&&(t.blockedOn=null,od||(od=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,wM)))}var Yu=null;function $g(t){Yu!==t&&(Yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(rd(s||a)===null)continue;break}var c=jt(a);c!==null&&(t.splice(n,3),n-=3,Vf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Ir(t){function n(I){return ku(I,t)}ts!==null&&ku(ts,t),es!==null&&ku(es,t),ns!==null&&ku(ns,t),el.forEach(n),nl.forEach(n);for(var a=0;a<is.length;a++){var s=is[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)Qg(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],g=l[Ot]||null;if(typeof c=="function")g||$g(a);else if(g){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Ot]||null)b=g.formAction;else if(rd(l)!==null)continue}else b=g.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),$g(a)}}}function t_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ld(t){this._internalRoot=t}qu.prototype.render=ld.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Yg(a,s,t,n,null,null)},qu.prototype.unmount=ld.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Yg(t.current,2,null,t,null,null),Du(),n[It]=null}};function qu(t){this._internalRoot=t}qu.prototype.unstable_scheduleHydration=function(t){if(t){var n=lt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&Qg(t)}};var e_=e.version;if(e_!=="19.3.1")throw Error(r(527,e_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var DM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{De=Wu.inject(DM),$e=Wu}catch{}}return al.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=km,c=Ym,g=qm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Xg(t,1,!1,null,null,a,s,null,l,c,g,t_),t[It]=n.current,Bh(t),new ld(n)},al.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=km,g=Ym,b=qm,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Xg(t,1,!0,n,a??null,s,l,I,c,g,b,t_),n.context=kg(null),a=n.current,s=oi(),s=j(s),l=Ga(s),l.callback=null,Va(a,l,s),a=s,n.current.lanes=a,vs(n,a),Zi(n),t[It]=n.current,Bh(t),new qu(n)},al.version="19.3.1",al}var u_;function FM(){if(u_)return cd.exports;u_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cd.exports=BM(),cd.exports}var HM=FM();const c_=o=>{let e;const i=new Set,r=(p,_)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=_??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(M=>M(e,S))}},u=()=>e,d={setState:r,getState:u,getInitialState:()=>x,subscribe:p=>(i.add(p),()=>i.delete(p))},x=e=o(r,u,d);return d},GM=(o=>o?c_(o):c_),VM=o=>o;function XM(o,e=VM){const i=ft.useSyncExternalStore(o.subscribe,ft.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return ft.useDebugValue(i),i}const f_=o=>{const e=GM(o),i=r=>XM(e,r);return Object.assign(i,e),i},kM=(o=>o?f_(o):f_),$r=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),YM={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...$r("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...$r("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...$r("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},gv="jkai020.studio.v1";function qM(){try{const o=JSON.parse(localStorage.getItem(gv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(YM)}const WM=kM(o=>({project:qM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(gv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Bp="181",to={ROTATE:0,DOLLY:1,PAN:2},Jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jM=0,h_=1,ZM=2,_v=1,KM=2,ba=3,ms=0,ti=1,Ea=2,Ra=0,eo=1,d_=2,p_=3,m_=4,QM=5,qs=100,JM=101,$M=102,tb=103,eb=104,nb=200,ib=201,ab=202,sb=203,Wd=204,jd=205,rb=206,ob=207,lb=208,ub=209,cb=210,fb=211,hb=212,db=213,pb=214,Zd=0,Kd=1,Qd=2,io=3,Jd=4,$d=5,tp=6,ep=7,vv=0,mb=1,xb=2,ps=0,gb=1,_b=2,vb=3,Sb=4,yb=5,Mb=6,bb=7,Sv=300,ao=301,so=302,np=303,ip=304,Lc=306,ap=1e3,Ta=1001,sp=1002,fi=1003,Eb=1004,ju=1005,Ai=1006,pd=1007,js=1008,$i=1009,yv=1010,Mv=1011,pl=1012,Fp=1013,Zs=1014,Aa=1015,lo=1016,Hp=1017,Gp=1018,ml=1020,bv=35902,Ev=35899,Tv=1021,Av=1022,Ii=1023,xl=1026,gl=1027,Rv=1028,Vp=1029,Xp=1030,kp=1031,Yp=1033,_c=33776,vc=33777,Sc=33778,yc=33779,rp=35840,op=35841,lp=35842,up=35843,cp=36196,fp=37492,hp=37496,dp=37808,pp=37809,mp=37810,xp=37811,gp=37812,_p=37813,vp=37814,Sp=37815,yp=37816,Mp=37817,bp=37818,Ep=37819,Tp=37820,Ap=37821,Rp=36492,Cp=36494,wp=36495,Dp=36283,Up=36284,Np=36285,Lp=36286,Tb=3200,Ab=3201,Cv=0,Rb=1,hs="",Ei="srgb",ro="srgb-linear",Ec="linear",Ye="srgb",Br=7680,x_=519,Cb=512,wb=513,Db=514,wv=515,Ub=516,Nb=517,Lb=518,Ob=519,g_=35044,__="300 es",Qi=2e3,Tc=2001;function Dv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ac(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Pb(){const o=Ac("canvas");return o.style.display="block",o}const v_={};function S_(...o){const e="THREE."+o.shift();console.log(e,...o)}function fe(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function _l(...o){const e=o.join(" ");e in v_||(v_[e]=!0,fe(...o))}function zb(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class Js{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mc=Math.PI/180,Op=180/Math.PI;function vl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function Ib(o,e){return(o%e+e)%e}function md(o,e,i){return(1-i)*o+i*e}function sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Bb={DEG2RAD:Mc};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ks{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let x=r[u+0],p=r[u+1],_=r[u+2],m=r[u+3],S=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=p,e[i+2]=_,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(m!==A||x!==S||p!==M||_!==T){let y=x*S+p*M+_*T+m*A;y<0&&(S=-S,M=-M,T=-T,A=-A,y=-y);let v=1-d;if(y<.9995){const L=Math.acos(y),U=Math.sin(L);v=Math.sin(v*L)/U,d=Math.sin(d*L)/U,x=x*v+S*d,p=p*v+M*d,_=_*v+T*d,m=m*v+A*d}else{x=x*v+S*d,p=p*v+M*d,_=_*v+T*d,m=m*v+A*d;const L=1/Math.sqrt(x*x+p*p+_*_+m*m);x*=L,p*=L,_*=L,m*=L}}e[i]=x,e[i+1]=p,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],x=r[u+1],p=r[u+2],_=r[u+3],m=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+_*m+x*M-p*S,e[i+1]=x*T+_*S+p*m-d*M,e[i+2]=p*T+_*M+d*S-x*m,e[i+3]=_*T-d*m-x*S-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,p=d(r/2),_=d(u/2),m=d(f/2),S=x(r/2),M=x(u/2),T=x(f/2);switch(h){case"XYZ":this._x=S*_*m+p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m-S*M*T;break;case"YXZ":this._x=S*_*m+p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m+S*M*T;break;case"ZXY":this._x=S*_*m-p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m-S*M*T;break;case"ZYX":this._x=S*_*m-p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m+S*M*T;break;case"YZX":this._x=S*_*m+p*M*T,this._y=p*M*m+S*_*T,this._z=p*_*T-S*M*m,this._w=p*_*m-S*M*T;break;case"XZY":this._x=S*_*m-p*M*T,this._y=p*M*m-S*_*T,this._z=p*_*T+S*M*m,this._w=p*_*m+S*M*T;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],x=i[9],p=i[2],_=i[6],m=i[10],S=r+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-x)*M,this._y=(f-p)*M,this._z=(h-u)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(_-x)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+p)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-p)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(x+_)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-u)/M,this._x=(f+p)/M,this._y=(x+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,x=i._y,p=i._z,_=i._w;return this._x=r*_+h*d+u*p-f*x,this._y=u*_+h*x+f*d-r*p,this._z=f*_+h*p+r*x-u*d,this._w=h*_-r*d-u*x-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,u=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,u=-u,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);x=Math.sin(x*p)/_,i=Math.sin(i*p)/_,this._x=this._x*x+r*i,this._y=this._y*x+u*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+u*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(y_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(y_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,x=e.w,p=2*(h*u-d*r),_=2*(d*i-f*u),m=2*(f*r-h*i);return this.x=i+x*p+h*m-d*_,this.y=r+x*_+d*p-f*m,this.z=u+x*m+f*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=u*x-f*d,this.y=f*h-r*x,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return xd.copy(this).projectOnVector(e),this.sub(xd)}reflect(e){return this.sub(xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xd=new at,y_=new Ks;class xe{constructor(e,i,r,u,f,h,d,x,p){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,x,p)}set(e,i,r,u,f,h,d,x,p){const _=this.elements;return _[0]=e,_[1]=u,_[2]=d,_[3]=i,_[4]=f,_[5]=x,_[6]=r,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],p=r[1],_=r[4],m=r[7],S=r[2],M=r[5],T=r[8],A=u[0],y=u[3],v=u[6],L=u[1],U=u[4],D=u[7],P=u[2],N=u[5],z=u[8];return f[0]=h*A+d*L+x*P,f[3]=h*y+d*U+x*N,f[6]=h*v+d*D+x*z,f[1]=p*A+_*L+m*P,f[4]=p*y+_*U+m*N,f[7]=p*v+_*D+m*z,f[2]=S*A+M*L+T*P,f[5]=S*y+M*U+T*N,f[8]=S*v+M*D+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-r*f*_+r*d*x+u*f*p-u*h*x}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8],m=_*h-d*p,S=d*x-_*f,M=p*f-h*x,T=i*m+r*S+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(u*p-_*r)*A,e[2]=(d*r-u*h)*A,e[3]=S*A,e[4]=(_*i-u*x)*A,e[5]=(u*f-d*i)*A,e[6]=M*A,e[7]=(r*x-p*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const x=Math.cos(f),p=Math.sin(f);return this.set(r*x,r*p,-r*(x*h+p*d)+h+e,-u*p,u*x,-u*(-p*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(gd.makeScale(e,i)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,i){return this.premultiply(gd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new xe,M_=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b_=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fb(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(u.r=Ca(u.r),u.g=Ca(u.g),u.b=Ca(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(u.r=no(u.r),u.g=no(u.g),u.b=no(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===hs?Ec:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return _l("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return _l("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ro]:{primaries:e,whitePoint:r,transfer:Ec,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),o}const Oe=Fb();function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fr;class Hb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Fr===void 0&&(Fr=Ac("canvas")),Fr.width=e.width,Fr.height=e.height;const u=Fr.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=Fr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ac("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ca(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ca(i[r]/255)*255):i[r]=Ca(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gb=0;class qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(_d(u[h].image)):f.push(_d(u[h]))}else f=_d(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function _d(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Hb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let Vb=0;const vd=new at;class Yn extends Js{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,r=Ta,u=Ta,f=Ai,h=js,d=Ii,x=$i,p=Yn.DEFAULT_ANISOTROPY,_=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=vl(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=x,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vd).x}get height(){return this.source.getSize(vd).y}get depth(){return this.source.getSize(vd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ap:e.x=e.x-Math.floor(e.x);break;case Ta:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ap:e.y=e.y-Math.floor(e.y);break;case Ta:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Sv;Yn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,u=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const x=e.elements,p=x[0],_=x[4],m=x[8],S=x[1],M=x[5],T=x[9],A=x[2],y=x[6],v=x[10];if(Math.abs(_-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,D=(M+1)/2,P=(v+1)/2,N=(_+S)/4,z=(m+A)/4,X=(T+y)/4;return U>D&&U>P?U<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(U),u=N/r,f=z/r):D>P?D<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),r=N/u,f=X/u):P<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(P),r=z/f,u=X/f),this.set(r,u,f,i),this}let L=Math.sqrt((y-T)*(y-T)+(m-A)*(m-A)+(S-_)*(S-_));return Math.abs(L)<.001&&(L=1),this.x=(y-T)/L,this.y=(m-A)/L,this.z=(S-_)/L,this.w=Math.acos((p+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xb extends Js{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const u={width:e,height:i,depth:r.depth},f=new Yn(u);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new qp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends Xb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Uv extends Yn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kb extends Yn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zu.copy(r.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),Ku.subVectors(this.max,rl),Hr.subVectors(e.a,rl),Gr.subVectors(e.b,rl),Vr.subVectors(e.c,rl),ss.subVectors(Gr,Hr),rs.subVectors(Vr,Gr),Hs.subVectors(Hr,Vr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Hs.z,Hs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Hs.z,0,-Hs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Hs.y,Hs.x,0];return!Sd(i,Hr,Gr,Vr,Ku)||(i=[1,0,0,0,1,0,0,0,1],!Sd(i,Hr,Gr,Vr,Ku))?!1:(Qu.crossVectors(ss,rs),i=[Qu.x,Qu.y,Qu.z],Sd(i,Hr,Gr,Vr,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ga=[new at,new at,new at,new at,new at,new at,new at,new at],Li=new at,Zu=new Sl,Hr=new at,Gr=new at,Vr=new at,ss=new at,rs=new at,Hs=new at,rl=new at,Ku=new at,Qu=new at,Gs=new at;function Sd(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Gs.fromArray(o,f);const d=u.x*Math.abs(Gs.x)+u.y*Math.abs(Gs.y)+u.z*Math.abs(Gs.z),x=e.dot(Gs),p=i.dot(Gs),_=r.dot(Gs);if(Math.max(-Math.max(x,p,_),Math.min(x,p,_))>d)return!1}return!0}const Yb=new Sl,ol=new at,yd=new at;class Oc{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Yb.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ol.subVectors(e,this.center);const i=ol.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(ol,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ol.copy(e.center).add(yd)),this.expandByPoint(ol.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _a=new at,Md=new at,Ju=new at,os=new at,bd=new at,$u=new at,Ed=new at;class Wp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Md.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Md);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=os.dot(this.direction),x=-os.dot(Ju),p=os.lengthSq(),_=Math.abs(1-h*h);let m,S,M,T;if(_>0)if(m=h*x-d,S=h*d-x,T=f*_,m>=0)if(S>=-T)if(S<=T){const A=1/_;m*=A,S*=A,M=m*(m+h*S+2*d)+S*(h*m+S+2*x)+p}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-x),f),M=-m*m+S*(S+2*x)+p):S<=T?(m=0,S=Math.min(Math.max(-f,-x),f),M=S*(S+2*x)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-x),f),M=-m*m+S*(S+2*x)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*x)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(Md).addScaledVector(Ju,S),M}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const r=_a.dot(this.direction),u=_a.dot(_a)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,x;const p=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,u=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,u=(e.min.x-S.x)*p),_>=0?(f=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(f=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(e.min.z-S.z)*m,x=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,x=(e.min.z-S.z)*m),r>x||d>u)||((d>r||r!==r)&&(r=d),(x<u||u!==u)&&(u=x),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,r,u,f){bd.subVectors(i,e),$u.subVectors(r,e),Ed.crossVectors(bd,$u);let h=this.direction.dot(Ed),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const x=d*this.direction.dot($u.crossVectors(os,$u));if(x<0)return null;const p=d*this.direction.dot(bd.cross(os));if(p<0||x+p>h)return null;const _=-d*os.dot(Ed);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,i,r,u,f,h,d,x,p,_,m,S,M,T,A,y){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,x,p,_,m,S,M,T,A,y)}set(e,i,r,u,f,h,d,x,p,_,m,S,M,T,A,y){const v=this.elements;return v[0]=e,v[4]=i,v[8]=r,v[12]=u,v[1]=f,v[5]=h,v[9]=d,v[13]=x,v[2]=p,v[6]=_,v[10]=m,v[14]=S,v[3]=M,v[7]=T,v[11]=A,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/Xr.setFromMatrixColumn(e,0).length(),f=1/Xr.setFromMatrixColumn(e,1).length(),h=1/Xr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(u),p=Math.sin(u),_=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*_,M=h*m,T=d*_,A=d*m;i[0]=x*_,i[4]=-x*m,i[8]=p,i[1]=M+T*p,i[5]=S-A*p,i[9]=-d*x,i[2]=A-S*p,i[6]=T+M*p,i[10]=h*x}else if(e.order==="YXZ"){const S=x*_,M=x*m,T=p*_,A=p*m;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*p,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*_,M=x*m,T=p*_,A=p*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=A-S*d,i[2]=-h*p,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*_,M=h*m,T=d*_,A=d*m;i[0]=x*_,i[4]=T*p-M,i[8]=S*p+A,i[1]=x*m,i[5]=A*p+S,i[9]=M*p-T,i[2]=-p,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,M=h*p,T=d*x,A=d*p;i[0]=x*_,i[4]=A-S*m,i[8]=T*m+M,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=M*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*x,M=h*p,T=d*x,A=d*p;i[0]=x*_,i[4]=-m,i[8]=p*_,i[1]=S*m+A,i[5]=h*_,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*_,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qb,e,Wb)}lookAt(e,i,r){const u=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ls.crossVectors(r,ui),ls.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ls.crossVectors(r,ui)),ls.normalize(),tc.crossVectors(ui,ls),u[0]=ls.x,u[4]=tc.x,u[8]=ui.x,u[1]=ls.y,u[5]=tc.y,u[9]=ui.y,u[2]=ls.z,u[6]=tc.z,u[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],p=r[12],_=r[1],m=r[5],S=r[9],M=r[13],T=r[2],A=r[6],y=r[10],v=r[14],L=r[3],U=r[7],D=r[11],P=r[15],N=u[0],z=u[4],X=u[8],w=u[12],R=u[1],V=u[5],Z=u[9],st=u[13],ht=u[2],ut=u[6],q=u[10],ot=u[14],Q=u[3],_t=u[7],vt=u[11],Yt=u[15];return f[0]=h*N+d*R+x*ht+p*Q,f[4]=h*z+d*V+x*ut+p*_t,f[8]=h*X+d*Z+x*q+p*vt,f[12]=h*w+d*st+x*ot+p*Yt,f[1]=_*N+m*R+S*ht+M*Q,f[5]=_*z+m*V+S*ut+M*_t,f[9]=_*X+m*Z+S*q+M*vt,f[13]=_*w+m*st+S*ot+M*Yt,f[2]=T*N+A*R+y*ht+v*Q,f[6]=T*z+A*V+y*ut+v*_t,f[10]=T*X+A*Z+y*q+v*vt,f[14]=T*w+A*st+y*ot+v*Yt,f[3]=L*N+U*R+D*ht+P*Q,f[7]=L*z+U*V+D*ut+P*_t,f[11]=L*X+U*Z+D*q+P*vt,f[15]=L*w+U*st+D*ot+P*Yt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],x=e[9],p=e[13],_=e[2],m=e[6],S=e[10],M=e[14],T=e[3],A=e[7],y=e[11],v=e[15];return T*(+f*x*m-u*p*m-f*d*S+r*p*S+u*d*M-r*x*M)+A*(+i*x*M-i*p*S+f*h*S-u*h*M+u*p*_-f*x*_)+y*(+i*p*m-i*d*M-f*h*m+r*h*M+f*d*_-r*p*_)+v*(-u*d*_-i*x*m+i*d*S+u*h*m-r*h*S+r*x*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],_=e[8],m=e[9],S=e[10],M=e[11],T=e[12],A=e[13],y=e[14],v=e[15],L=m*y*p-A*S*p+A*x*M-d*y*M-m*x*v+d*S*v,U=T*S*p-_*y*p-T*x*M+h*y*M+_*x*v-h*S*v,D=_*A*p-T*m*p+T*d*M-h*A*M-_*d*v+h*m*v,P=T*m*x-_*A*x-T*d*S+h*A*S+_*d*y-h*m*y,N=i*L+r*U+u*D+f*P;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return e[0]=L*z,e[1]=(A*S*f-m*y*f-A*u*M+r*y*M+m*u*v-r*S*v)*z,e[2]=(d*y*f-A*x*f+A*u*p-r*y*p-d*u*v+r*x*v)*z,e[3]=(m*x*f-d*S*f-m*u*p+r*S*p+d*u*M-r*x*M)*z,e[4]=U*z,e[5]=(_*y*f-T*S*f+T*u*M-i*y*M-_*u*v+i*S*v)*z,e[6]=(T*x*f-h*y*f-T*u*p+i*y*p+h*u*v-i*x*v)*z,e[7]=(h*S*f-_*x*f+_*u*p-i*S*p-h*u*M+i*x*M)*z,e[8]=D*z,e[9]=(T*m*f-_*A*f-T*r*M+i*A*M+_*r*v-i*m*v)*z,e[10]=(h*A*f-T*d*f+T*r*p-i*A*p-h*r*v+i*d*v)*z,e[11]=(_*d*f-h*m*f-_*r*p+i*m*p+h*r*M-i*d*M)*z,e[12]=P*z,e[13]=(_*A*u-T*m*u+T*r*S-i*A*S-_*r*y+i*m*y)*z,e[14]=(T*d*u-h*A*u-T*r*x+i*A*x+h*r*y-i*d*y)*z,e[15]=(h*m*u-_*d*u+_*r*x-i*m*x-h*r*S+i*d*S)*z,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,p=f*h,_=f*d;return this.set(p*h+r,p*d-u*x,p*x+u*d,0,p*d+u*x,_*d+r,_*x-u*h,0,p*x-u*d,_*x+u*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,p=f+f,_=h+h,m=d+d,S=f*p,M=f*_,T=f*m,A=h*_,y=h*m,v=d*m,L=x*p,U=x*_,D=x*m,P=r.x,N=r.y,z=r.z;return u[0]=(1-(A+v))*P,u[1]=(M+D)*P,u[2]=(T-U)*P,u[3]=0,u[4]=(M-D)*N,u[5]=(1-(S+v))*N,u[6]=(y+L)*N,u[7]=0,u[8]=(T+U)*z,u[9]=(y-L)*z,u[10]=(1-(S+A))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=Xr.set(u[0],u[1],u[2]).length();const h=Xr.set(u[4],u[5],u[6]).length(),d=Xr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Oi.copy(this);const p=1/f,_=1/h,m=1/d;return Oi.elements[0]*=p,Oi.elements[1]*=p,Oi.elements[2]*=p,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=m,Oi.elements[9]*=m,Oi.elements[10]*=m,i.setFromRotationMatrix(Oi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=Qi,x=!1){const p=this.elements,_=2*f/(i-e),m=2*f/(r-u),S=(i+e)/(i-e),M=(r+u)/(r-u);let T,A;if(x)T=f/(h-f),A=h*f/(h-f);else if(d===Qi)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Tc)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=Qi,x=!1){const p=this.elements,_=2/(i-e),m=2/(r-u),S=-(i+e)/(i-e),M=-(r+u)/(r-u);let T,A;if(x)T=1/(h-f),A=h/(h-f);else if(d===Qi)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Tc)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Xr=new at,Oi=new rn,qb=new at(0,0,0),Wb=new at(1,1,1),ls=new at,tc=new at,ui=new at,E_=new rn,T_=new Ks;class ta{constructor(e=0,i=0,r=0,u=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],x=u[1],p=u[5],_=u[9],m=u[2],S=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(x,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return E_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return T_.setFromEuler(this),this.setFromQuaternion(T_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Nv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jb=0;const A_=new at,kr=new Ks,va=new rn,ec=new at,ll=new at,Zb=new at,Kb=new Ks,R_=new at(1,0,0),C_=new at(0,1,0),w_=new at(0,0,1),D_={type:"added"},Qb={type:"removed"},Yr={type:"childadded",child:null},Td={type:"childremoved",child:null};class Rn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new at,i=new ta,r=new Ks,u=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new rn},normalMatrix:{value:new xe}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(R_,e)}rotateY(e){return this.rotateOnAxis(C_,e)}rotateZ(e){return this.rotateOnAxis(w_,e)}translateOnAxis(e,i){return A_.copy(e).applyQuaternion(this.quaternion),this.position.add(A_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(R_,e)}translateY(e){return this.translateOnAxis(C_,e)}translateZ(e){return this.translateOnAxis(w_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ec.copy(e):ec.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(ll,ec,this.up):va.lookAt(ec,ll,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),kr.setFromRotationMatrix(va),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Qb),Td.child=e,this.dispatchEvent(Td),Td.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,Zb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,Kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let p=0,_=x.length;p<_;p++){const m=x[p];f(e.shapes,m)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,p=this.material.length;x<p;x++)d.push(f(e.materials,this.material[x]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];u.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),p=h(e.textures),_=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=u,r;function h(d){const x=[];for(const p in d){const _=d[p];delete _.metadata,x.push(_)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}Rn.DEFAULT_UP=new at(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new at,Sa=new at,Ad=new at,ya=new at,qr=new at,Wr=new at,U_=new at,Rd=new at,Cd=new at,wd=new at,Dd=new sn,Ud=new sn,Nd=new sn;class zi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Pi.subVectors(e,i),u.cross(Pi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Pi.subVectors(u,i),Sa.subVectors(r,i),Ad.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(Sa),x=Pi.dot(Ad),p=Sa.dot(Sa),_=Sa.dot(Ad),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(p*x-d*_)*S,T=(h*_-d*x)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,r,u,f,h,d,x){return this.getBarycoord(e,i,r,u,ya)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,ya.x),x.addScaledVector(h,ya.y),x.addScaledVector(d,ya.z),x)}static getInterpolatedAttribute(e,i,r,u,f,h){return Dd.setScalar(0),Ud.setScalar(0),Nd.setScalar(0),Dd.fromBufferAttribute(e,i),Ud.fromBufferAttribute(e,r),Nd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Dd,f.x),h.addScaledVector(Ud,f.y),h.addScaledVector(Nd,f.z),h}static isFrontFacing(e,i,r,u){return Pi.subVectors(r,i),Sa.subVectors(e,i),Pi.cross(Sa).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Pi.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return zi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;qr.subVectors(u,r),Wr.subVectors(f,r),Rd.subVectors(e,r);const x=qr.dot(Rd),p=Wr.dot(Rd);if(x<=0&&p<=0)return i.copy(r);Cd.subVectors(e,u);const _=qr.dot(Cd),m=Wr.dot(Cd);if(_>=0&&m<=_)return i.copy(u);const S=x*m-_*p;if(S<=0&&x>=0&&_<=0)return h=x/(x-_),i.copy(r).addScaledVector(qr,h);wd.subVectors(e,f);const M=qr.dot(wd),T=Wr.dot(wd);if(T>=0&&M<=T)return i.copy(f);const A=M*p-x*T;if(A<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(Wr,d);const y=_*T-M*m;if(y<=0&&m-_>=0&&M-T>=0)return U_.subVectors(f,u),d=(m-_)/(m-_+(M-T)),i.copy(u).addScaledVector(U_,d);const v=1/(y+A+S);return h=A*v,d=S*v,i.copy(r).addScaledVector(qr,h).addScaledVector(Wr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Ld(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Oe.workingColorSpace){if(e=Ib(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Ld(h,f,e+1/3),this.g=Ld(h,f,e),this.b=Ld(h,f,e-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(e,i=Ei){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ei){const r=Lv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return Oe.workingToColorSpace(Bn.copy(this),e),Math.round(Ee(Bn.r*255,0,255))*65536+Math.round(Ee(Bn.g*255,0,255))*256+Math.round(Ee(Bn.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,u=Bn.g,f=Bn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let x,p;const _=(d+h)/2;if(d===h)x=0,p=0;else{const m=h-d;switch(p=_<=.5?m/(h+d):m/(2-h-d),h){case r:x=(u-f)/m+(u<f?6:0);break;case u:x=(f-r)/m+2;break;case f:x=(r-u)/m+4;break}x/=6}return e.h=x,e.s=p,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ei){Oe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,u=Bn.b;return e!==Ei?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(nc);const r=md(us.h,nc.h,i),u=md(us.s,nc.s,i),f=md(us.l,nc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ce;Ce.NAMES=Lv;let Jb=0;class uo extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=eo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=jd,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(r.blending=this.blending),this.side!==ms&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Wd&&(r.blendSrc=this.blendSrc),this.blendDst!==jd&&(r.blendDst=this.blendDst),this.blendEquation!==qs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==x_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ov extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=vv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new at,ic=new de;let $b=0;class Ji{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$b++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=g_,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=sl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),u=Jn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),u=Jn(u,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==g_&&(e.usage=this.usage),e}}class Pv extends Ji{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class zv extends Ji{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends Ji{constructor(e,i,r){super(new Float32Array(e),i,r)}}let tE=0;const bi=new rn,Od=new Rn,jr=new at,ci=new Sl,ul=new Sl,An=new at;class hi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dv(e)?zv:Pv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new xe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];ul.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ci.min,ul.min),ci.expandByPoint(An),An.addVectors(ci.max,ul.max),ci.expandByPoint(An)):(ci.expandByPoint(ul.min),ci.expandByPoint(ul.max))}ci.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)An.fromBufferAttribute(d,p),x&&(jr.fromBufferAttribute(e,p),An.add(jr)),u=Math.max(u,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let X=0;X<r.count;X++)d[X]=new at,x[X]=new at;const p=new at,_=new at,m=new at,S=new de,M=new de,T=new de,A=new at,y=new at;function v(X,w,R){p.fromBufferAttribute(r,X),_.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,X),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,R),_.sub(p),m.sub(p),M.sub(S),T.sub(S);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(V),y.copy(m).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(V),d[X].add(A),d[w].add(A),d[R].add(A),x[X].add(y),x[w].add(y),x[R].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let X=0,w=L.length;X<w;++X){const R=L[X],V=R.start,Z=R.count;for(let st=V,ht=V+Z;st<ht;st+=3)v(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new at,D=new at,P=new at,N=new at;function z(X){P.fromBufferAttribute(u,X),N.copy(P);const w=d[X];U.copy(w),U.sub(P.multiplyScalar(P.dot(w))).normalize(),D.crossVectors(N,w);const V=D.dot(x[X])<0?-1:1;h.setXYZW(X,U.x,U.y,U.z,V)}for(let X=0,w=L.length;X<w;++X){const R=L[X],V=R.start,Z=R.count;for(let st=V,ht=V+Z;st<ht;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const u=new at,f=new at,h=new at,d=new at,x=new at,p=new at,_=new at,m=new at;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),_.subVectors(h,f),m.subVectors(u,f),_.cross(m),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),d.add(_),x.add(_),p.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,x.x,x.y,x.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,M=i.count;S<M;S+=3)u.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,f),m.subVectors(u,f),_.cross(m),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,x){const p=d.array,_=d.itemSize,m=d.normalized,S=new p.constructor(x.length*_);let M=0,T=0;for(let A=0,y=x.length;A<y;A++){d.isInterleavedBufferAttribute?M=x[A]*d.data.stride+d.offset:M=x[A]*_;for(let v=0;v<_;v++)S[T++]=p[M++]}return new Ji(S,_,m)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new hi,r=this.index.array,u=this.attributes;for(const d in u){const x=u[d],p=e(x,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const x=[],p=f[d];for(let _=0,m=p.length;_<m;_++){const S=p[_],M=e(S,r);x.push(M)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const p in x)x[p]!==void 0&&(e[p]=x[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const p=r[x];e.data.attributes[x]=p.toJSON(e.data)}const u={};let f=!1;for(const x in this.morphAttributes){const p=this.morphAttributes[x],_=[];for(let m=0,S=p.length;m<S;m++){const M=p[m];_.push(M.toJSON(e.data))}_.length>0&&(u[x]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const p in u){const _=u[p];this.setAttribute(p,_.clone(i))}const f=e.morphAttributes;for(const p in f){const _=[],m=f[p];for(let S=0,M=m.length;S<M;S++)_.push(m[S].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const N_=new rn,Vs=new Wp,ac=new Oc,L_=new at,sc=new at,rc=new at,oc=new at,Pd=new at,lc=new at,O_=new at,uc=new at;class wa extends Rn{constructor(e=new hi,i=new Ov){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){lc.set(0,0,0);for(let x=0,p=f.length;x<p;x++){const _=d[x],m=f[x];_!==0&&(Pd.fromBufferAttribute(m,e),h?lc.addScaledVector(Pd,_):lc.addScaledVector(Pd.sub(i),_))}i.add(lc)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(f),Vs.copy(e.ray).recast(e.near),!(ac.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ac,L_)===null||Vs.origin.distanceToSquared(L_)>(e.far-e.near)**2))&&(N_.copy(f).invert(),Vs.copy(e.ray).applyMatrix4(N_),!(r.boundingBox!==null&&Vs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Vs)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,p=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,P=U;D<P;D+=3){const N=d.getX(D),z=d.getX(D+1),X=d.getX(D+2);u=cc(this,v,e,r,p,_,m,N,z,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const L=d.getX(y),U=d.getX(y+1),D=d.getX(y+2);u=cc(this,h,e,r,p,_,m,L,U,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(x.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,P=U;D<P;D+=3){const N=D,z=D+1,X=D+2;u=cc(this,v,e,r,p,_,m,N,z,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),A=Math.min(x.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const L=y,U=y+1,D=y+2;u=cc(this,h,e,r,p,_,m,L,U,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function eE(o,e,i,r,u,f,h,d){let x;if(e.side===ti?x=r.intersectTriangle(h,f,u,!0,d):x=r.intersectTriangle(u,f,h,e.side===ms,d),x===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(uc);return p<i.near||p>i.far?null:{distance:p,point:uc.clone(),object:o}}function cc(o,e,i,r,u,f,h,d,x,p){o.getVertexPosition(d,sc),o.getVertexPosition(x,rc),o.getVertexPosition(p,oc);const _=eE(o,e,i,r,sc,rc,oc,O_);if(_){const m=new at;zi.getBarycoord(O_,sc,rc,oc,m),u&&(_.uv=zi.getInterpolatedAttribute(u,d,x,p,m,new de)),f&&(_.uv1=zi.getInterpolatedAttribute(f,d,x,p,m,new de)),h&&(_.normal=zi.getInterpolatedAttribute(h,d,x,p,m,new at),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:x,c:p,normal:new at,materialIndex:0};zi.getNormal(sc,rc,oc,S.normal),_.face=S,_.barycoord=m}return _}class co extends hi{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const x=[],p=[],_=[],m=[];let S=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,u,h,2),T("x","z","y",1,-1,e,r,-i,u,h,3),T("x","y","z",1,-1,e,i,r,u,f,4),T("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(x),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(_,3)),this.setAttribute("uv",new gn(m,2));function T(A,y,v,L,U,D,P,N,z,X,w){const R=D/z,V=P/X,Z=D/2,st=P/2,ht=N/2,ut=z+1,q=X+1;let ot=0,Q=0;const _t=new at;for(let vt=0;vt<q;vt++){const Yt=vt*V-st;for(let he=0;he<ut;he++){const Te=he*R-Z;_t[A]=Te*L,_t[y]=Yt*U,_t[v]=ht,p.push(_t.x,_t.y,_t.z),_t[A]=0,_t[y]=0,_t[v]=N>0?1:-1,_.push(_t.x,_t.y,_t.z),m.push(he/z),m.push(1-vt/X),ot+=1}}for(let vt=0;vt<X;vt++)for(let Yt=0;Yt<z;Yt++){const he=S+Yt+ut*vt,Te=S+Yt+ut*(vt+1),B=S+(Yt+1)+ut*(vt+1),dt=S+(Yt+1)+ut*vt;x.push(he,Te,dt),x.push(Te,B,dt),Q+=6}d.addGroup(M,Q,w),M+=Q,S+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const r=oo(o[i]);for(const u in r)e[u]=r[u]}return e}function nE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Iv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const iE={clone:oo,merge:kn};var aE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Da extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aE,this.fragmentShader=sE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=nE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Bv extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new at,P_=new de,z_=new de;class Ti extends Bv{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,P_,z_),i.subVectors(z_,P_)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Mc*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,p=h.fullHeight;f+=h.offsetX*u/x,i-=h.offsetY*r/p,u*=h.width/x,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Zr=-90,Kr=1;class rE extends Rn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ti(Zr,Kr,e,i);u.layers=this.layers,this.add(u);const f=new Ti(Zr,Kr,e,i);f.layers=this.layers,this.add(f);const h=new Ti(Zr,Kr,e,i);h.layers=this.layers,this.add(h);const d=new Ti(Zr,Kr,e,i);d.layers=this.layers,this.add(d);const x=new Ti(Zr,Kr,e,i);x.layers=this.layers,this.add(x);const p=new Ti(Zr,Kr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,x]=i;for(const p of i)this.remove(p);if(e===Qi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Tc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,p,_]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,x),e.setRenderTarget(r,4,u),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,u),e.render(i,_),e.setRenderTarget(m,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Fv extends Yn{constructor(e=[],i=ao,r,u,f,h,d,x,p,_){super(e,i,r,u,f,h,d,x,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oE extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Fv(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new co(5,5,5),f=new Da({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:Ra});f.uniforms.tEquirect.value=i;const h=new wa(u,f),d=i.minFilter;return i.minFilter===js&&(i.minFilter=Ai),new rE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}class hl extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lE={type:"move"};class zd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,x=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),v=this._getHandJoint(p,A);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const _=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=_.position.distanceTo(m.position),M=.02,T=.005;p.inputState.pinching&&S>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(lE)))}return d!==null&&(d.visible=u!==null),x!==null&&(x.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new hl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class uE extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cE extends Yn{constructor(e=null,i=1,r=1,u,f,h,d,x,p=fi,_=fi,m,S){super(null,h,d,x,p,_,u,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Id=new at,fE=new at,hE=new xe;class fs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Id.subVectors(r,i).cross(fE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Id),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||hE.getNormalMatrix(e),u=this.coplanarPoint(Id).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new Oc,dE=new de(.5,.5),fc=new at;class jp{constructor(e=new fs,i=new fs,r=new fs,u=new fs,f=new fs,h=new fs){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Qi,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],p=f[3],_=f[4],m=f[5],S=f[6],M=f[7],T=f[8],A=f[9],y=f[10],v=f[11],L=f[12],U=f[13],D=f[14],P=f[15];if(u[0].setComponents(p-h,M-_,v-T,P-L).normalize(),u[1].setComponents(p+h,M+_,v+T,P+L).normalize(),u[2].setComponents(p+d,M+m,v+A,P+U).normalize(),u[3].setComponents(p-d,M-m,v-A,P-U).normalize(),r)u[4].setComponents(x,S,y,D).normalize(),u[5].setComponents(p-x,M-S,v-y,P-D).normalize();else if(u[4].setComponents(p-x,M-S,v-y,P-D).normalize(),i===Qi)u[5].setComponents(p+x,M+S,v+y,P+D).normalize();else if(i===Tc)u[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);const i=dE.distanceTo(e.center);return Xs.radius=.7071067811865476+i,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(fc.x=u.normal.x>0?e.max.x:e.min.x,fc.y=u.normal.y>0?e.max.y:e.min.y,fc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hv extends uo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rc=new at,Cc=new at,I_=new rn,cl=new Wp,hc=new Oc,Bd=new at,B_=new at;class pE extends Rn{constructor(e=new hi,i=new Hv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let u=1,f=i.count;u<f;u++)Rc.fromBufferAttribute(i,u-1),Cc.fromBufferAttribute(i,u),r[u]=r[u-1],r[u]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new gn(r,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(u),hc.radius+=f,e.ray.intersectsSphere(hc)===!1)return;I_.copy(u).invert(),cl.copy(e.ray).applyMatrix4(I_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,p=this.isLineSegments?2:1,_=r.index,S=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=p){const v=_.getX(A),L=_.getX(A+1),U=dc(this,e,cl,x,v,L,A);U&&i.push(U)}if(this.isLineLoop){const A=_.getX(T-1),y=_.getX(M),v=dc(this,e,cl,x,A,y,T-1);v&&i.push(v)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=p){const v=dc(this,e,cl,x,A,A+1,A);v&&i.push(v)}if(this.isLineLoop){const A=dc(this,e,cl,x,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function dc(o,e,i,r,u,f,h){const d=o.geometry.attributes.position;if(Rc.fromBufferAttribute(d,u),Cc.fromBufferAttribute(d,f),i.distanceSqToSegment(Rc,Cc,Bd,B_)>r)return;Bd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Bd);if(!(p<e.near||p>e.far))return{distance:p,point:B_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const F_=new at,H_=new at;class mE extends pE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let u=0,f=i.count;u<f;u+=2)F_.fromBufferAttribute(i,u),H_.fromBufferAttribute(i,u+1),r[u]=u===0?0:r[u-1],r[u+1]=r[u]+F_.distanceTo(H_);e.setAttribute("lineDistance",new gn(r,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gv extends Yn{constructor(e,i,r=Zs,u,f,h,d=fi,x=fi,p,_=xl,m=1){if(_!==xl&&_!==gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,u,f,h,d,x,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Vv extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wc extends hi{constructor(e=1,i=1,r=4,u=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:u,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),u=Math.max(3,Math.floor(u)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],p=[],_=i/2,m=Math.PI/2*e,S=i,M=2*m+S,T=r*2+f,A=u+1,y=new at,v=new at;for(let L=0;L<=T;L++){let U=0,D=0,P=0,N=0;if(L<=r){const w=L/r,R=w*Math.PI/2;D=-_-e*Math.cos(R),P=e*Math.sin(R),N=-e*Math.cos(R),U=w*m}else if(L<=r+f){const w=(L-r)/f;D=-_+w*i,P=e,N=0,U=m+w*S}else{const w=(L-r-f)/r,R=w*Math.PI/2;D=_+e*Math.sin(R),P=e*Math.cos(R),N=e*Math.sin(R),U=m+S+w*m}const z=Math.max(0,Math.min(1,U/M));let X=0;L===0?X=.5/u:L===T&&(X=-.5/u);for(let w=0;w<=u;w++){const R=w/u,V=R*Math.PI*2,Z=Math.sin(V),st=Math.cos(V);v.x=-P*st,v.y=D,v.z=P*Z,d.push(v.x,v.y,v.z),y.set(-P*st,N,P*Z),y.normalize(),x.push(y.x,y.y,y.z),p.push(R+X,z)}if(L>0){const w=(L-1)*A;for(let R=0;R<u;R++){const V=w+R,Z=w+R+1,st=L*A+R,ht=L*A+R+1;h.push(V,Z,st),h.push(Z,ht,st)}}}this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Dc extends hi{constructor(e=1,i=1,r=1,u=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:u,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const p=this;u=Math.floor(u),f=Math.floor(f);const _=[],m=[],S=[],M=[];let T=0;const A=[],y=r/2;let v=0;L(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(M,2));function L(){const D=new at,P=new at;let N=0;const z=(i-e)/r;for(let X=0;X<=f;X++){const w=[],R=X/f,V=R*(i-e)+e;for(let Z=0;Z<=u;Z++){const st=Z/u,ht=st*x+d,ut=Math.sin(ht),q=Math.cos(ht);P.x=V*ut,P.y=-R*r+y,P.z=V*q,m.push(P.x,P.y,P.z),D.set(ut,z,q).normalize(),S.push(D.x,D.y,D.z),M.push(st,1-R),w.push(T++)}A.push(w)}for(let X=0;X<u;X++)for(let w=0;w<f;w++){const R=A[w][X],V=A[w+1][X],Z=A[w+1][X+1],st=A[w][X+1];(e>0||w!==0)&&(_.push(R,V,st),N+=3),(i>0||w!==f-1)&&(_.push(V,Z,st),N+=3)}p.addGroup(v,N,0),v+=N}function U(D){const P=T,N=new de,z=new at;let X=0;const w=D===!0?e:i,R=D===!0?1:-1;for(let Z=1;Z<=u;Z++)m.push(0,y*R,0),S.push(0,R,0),M.push(.5,.5),T++;const V=T;for(let Z=0;Z<=u;Z++){const ht=Z/u*x+d,ut=Math.cos(ht),q=Math.sin(ht);z.x=w*q,z.y=y*R,z.z=w*ut,m.push(z.x,z.y,z.z),S.push(0,R,0),N.x=ut*.5+.5,N.y=q*.5*R+.5,M.push(N.x,N.y),T++}for(let Z=0;Z<u;Z++){const st=P+Z,ht=V+Z;D===!0?_.push(ht,ht+1,st):_.push(ht+1,ht,st),X+=3}p.addGroup(v,X,D===!0?1:2),v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yl extends hi{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(u),p=d+1,_=x+1,m=e/d,S=i/x,M=[],T=[],A=[],y=[];for(let v=0;v<_;v++){const L=v*S-h;for(let U=0;U<p;U++){const D=U*m-f;T.push(D,-L,0),A.push(0,0,1),y.push(U/d),y.push(1-v/x)}}for(let v=0;v<x;v++)for(let L=0;L<d;L++){const U=L+p*v,D=L+p*(v+1),P=L+1+p*(v+1),N=L+1+p*v;M.push(U,D,N),M.push(D,P,N)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zp extends hi{constructor(e=1,i=32,r=16,u=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:u,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let p=0;const _=[],m=new at,S=new at,M=[],T=[],A=[],y=[];for(let v=0;v<=r;v++){const L=[],U=v/r;let D=0;v===0&&h===0?D=.5/i:v===r&&x===Math.PI&&(D=-.5/i);for(let P=0;P<=i;P++){const N=P/i;m.x=-e*Math.cos(u+N*f)*Math.sin(h+U*d),m.y=e*Math.cos(h+U*d),m.z=e*Math.sin(u+N*f)*Math.sin(h+U*d),T.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),y.push(N+D,1-U),L.push(p++)}_.push(L)}for(let v=0;v<r;v++)for(let L=0;L<i;L++){const U=_[v][L+1],D=_[v][L],P=_[v+1][L],N=_[v+1][L+1];(v!==0||h>0)&&M.push(U,D,N),(v!==r-1||x<Math.PI)&&M.push(D,P,N)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xE extends uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cv,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gE extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _E extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xv extends Rn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class vE extends Xv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Fd=new rn,G_=new at,V_=new at;class SE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jp,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;G_.setFromMatrixPosition(e.matrixWorld),i.position.copy(G_),V_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(V_),i.updateMatrixWorld(),Fd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kv extends Bv{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,x=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=_*this.view.offsetY,x=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class yE extends SE{constructor(){super(new kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ME extends Xv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new yE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bE extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class X_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class EE extends mE{constructor(e=10,i=10,r=4473924,u=8947848){r=new Ce(r),u=new Ce(u);const f=i/2,h=e/i,d=e/2,x=[],p=[];for(let S=0,M=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const A=S===f?r:u;A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3}const _=new hi;_.setAttribute("position",new gn(x,3)),_.setAttribute("color",new gn(p,3));const m=new Hv({vertexColors:!0,toneMapped:!1});super(_,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class TE extends Js{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){fe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function k_(o,e,i,r){const u=AE(r);switch(i){case Tv:return o*e;case Rv:return o*e/u.components*u.byteLength;case Vp:return o*e/u.components*u.byteLength;case Xp:return o*e*2/u.components*u.byteLength;case kp:return o*e*2/u.components*u.byteLength;case Av:return o*e*3/u.components*u.byteLength;case Ii:return o*e*4/u.components*u.byteLength;case Yp:return o*e*4/u.components*u.byteLength;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sc:case yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:case up:return Math.max(o,16)*Math.max(e,8)/4;case rp:case lp:return Math.max(o,8)*Math.max(e,8)/2;case cp:case fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case _p:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Rp:case Cp:case wp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function AE(o){switch(o){case $i:case yv:return{byteLength:1,components:1};case pl:case Mv:case lo:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Zs:case Fp:case Aa:return{byteLength:4,components:1};case bv:case Ev:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);function Yv(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function RE(o){const e=new WeakMap;function i(d,x){const p=d.array,_=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,p,_),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,x,p){const _=x.array,m=x.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,_);else{m.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<m.length;M++){const T=m[S],A=m[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let M=0,T=m.length;M<T;M++){const A=m[M];o.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,x));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,x),p.version=d.version}}return{get:u,remove:f,update:h}}var CE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wE=`#ifdef USE_ALPHAHASH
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
#endif`,DE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OE=`#ifdef USE_AOMAP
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
#endif`,PE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zE=`#ifdef USE_BATCHING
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
#endif`,IE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GE=`#ifdef USE_IRIDESCENCE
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
#endif`,VE=`#ifdef USE_BUMPMAP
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
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ZE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,QE=`#define PI 3.141592653589793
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
} // validated`,JE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$E=`vec3 transformedNormal = objectNormal;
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
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a3="gl_FragColor = linearToOutputTexel( gl_FragColor );",s3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r3=`#ifdef USE_ENVMAP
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
#endif`,o3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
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
#endif`,c3=`#ifdef USE_ENVMAP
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
#endif`,f3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m3=`#ifdef USE_GRADIENTMAP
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
}`,x3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v3=`uniform bool receiveShadow;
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
#endif`,S3=`#ifdef USE_ENVMAP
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
#endif`,y3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T3=`PhysicalMaterial material;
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
#endif`,A3=`uniform sampler2D dfgLUT;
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
}`,R3=`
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
#endif`,C3=`#if defined( RE_IndirectDiffuse )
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
#endif`,w3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I3=`#if defined( USE_POINTS_UV )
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
#endif`,B3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`#ifdef USE_MORPHTARGETS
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
#endif`,k3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K3=`#ifdef USE_NORMALMAP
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
#endif`,Q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l1=`#ifdef USE_ROUGHNESSMAP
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
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h1=`float getShadowMask() {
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
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,j1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,J1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,tT=`#define TOON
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
}`,eT=`uniform float size;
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
}`,nT=`uniform vec3 diffuse;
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
}`,iT=`#include <common>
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
}`,aT=`uniform vec3 color;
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
}`,sT=`uniform float rotation;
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
}`,rT=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:CE,alphahash_pars_fragment:wE,alphamap_fragment:DE,alphamap_pars_fragment:UE,alphatest_fragment:NE,alphatest_pars_fragment:LE,aomap_fragment:OE,aomap_pars_fragment:PE,batching_pars_vertex:zE,batching_vertex:IE,begin_vertex:BE,beginnormal_vertex:FE,bsdfs:HE,iridescence_fragment:GE,bumpmap_pars_fragment:VE,clipping_planes_fragment:XE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:YE,clipping_planes_vertex:qE,color_fragment:WE,color_pars_fragment:jE,color_pars_vertex:ZE,color_vertex:KE,common:QE,cube_uv_reflection_fragment:JE,defaultnormal_vertex:$E,displacementmap_pars_vertex:t3,displacementmap_vertex:e3,emissivemap_fragment:n3,emissivemap_pars_fragment:i3,colorspace_fragment:a3,colorspace_pars_fragment:s3,envmap_fragment:r3,envmap_common_pars_fragment:o3,envmap_pars_fragment:l3,envmap_pars_vertex:u3,envmap_physical_pars_fragment:S3,envmap_vertex:c3,fog_vertex:f3,fog_pars_vertex:h3,fog_fragment:d3,fog_pars_fragment:p3,gradientmap_pars_fragment:m3,lightmap_pars_fragment:x3,lights_lambert_fragment:g3,lights_lambert_pars_fragment:_3,lights_pars_begin:v3,lights_toon_fragment:y3,lights_toon_pars_fragment:M3,lights_phong_fragment:b3,lights_phong_pars_fragment:E3,lights_physical_fragment:T3,lights_physical_pars_fragment:A3,lights_fragment_begin:R3,lights_fragment_maps:C3,lights_fragment_end:w3,logdepthbuf_fragment:D3,logdepthbuf_pars_fragment:U3,logdepthbuf_pars_vertex:N3,logdepthbuf_vertex:L3,map_fragment:O3,map_pars_fragment:P3,map_particle_fragment:z3,map_particle_pars_fragment:I3,metalnessmap_fragment:B3,metalnessmap_pars_fragment:F3,morphinstance_vertex:H3,morphcolor_vertex:G3,morphnormal_vertex:V3,morphtarget_pars_vertex:X3,morphtarget_vertex:k3,normal_fragment_begin:Y3,normal_fragment_maps:q3,normal_pars_fragment:W3,normal_pars_vertex:j3,normal_vertex:Z3,normalmap_pars_fragment:K3,clearcoat_normal_fragment_begin:Q3,clearcoat_normal_fragment_maps:J3,clearcoat_pars_fragment:$3,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:a1,dithering_fragment:s1,dithering_pars_fragment:r1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:l1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:c1,shadowmap_vertex:f1,shadowmask_pars_fragment:h1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:x1,specularmap_fragment:g1,specularmap_pars_fragment:_1,tonemapping_fragment:v1,tonemapping_pars_fragment:S1,transmission_fragment:y1,transmission_pars_fragment:M1,uv_pars_fragment:b1,uv_pars_vertex:E1,uv_vertex:T1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:w1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:N1,depth_vert:L1,depth_frag:O1,distanceRGBA_vert:P1,distanceRGBA_frag:z1,equirect_vert:I1,equirect_frag:B1,linedashed_vert:F1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:V1,meshlambert_vert:X1,meshlambert_frag:k1,meshmatcap_vert:Y1,meshmatcap_frag:q1,meshnormal_vert:W1,meshnormal_frag:j1,meshphong_vert:Z1,meshphong_frag:K1,meshphysical_vert:Q1,meshphysical_frag:J1,meshtoon_vert:$1,meshtoon_frag:tT,points_vert:eT,points_frag:nT,shadow_vert:iT,shadow_frag:aT,sprite_vert:sT,sprite_frag:rT},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ki={basic:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:kn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:kn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:kn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:kn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:kn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:kn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:kn([zt.common,zt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:kn([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ki.physical={uniforms:kn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const pc={r:0,b:0,g:0},ks=new ta,oT=new rn;function lT(o,e,i,r,u,f,h){const d=new Ce(0);let x=f===!0?0:1,p,_,m=null,S=0,M=null;function T(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?i:e).get(D)),D}function A(U){let D=!1;const P=T(U);P===null?v(d,x):P&&P.isColor&&(v(P,1),D=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?r.buffers.color.setClear(0,0,0,1,h):N==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,D){const P=T(D);P&&(P.isCubeTexture||P.mapping===Lc)?(_===void 0&&(_=new wa(new co(1,1,1),new Da({name:"BackgroundCubeMaterial",uniforms:oo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,z,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),ks.copy(D.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(oT.makeRotationFromEuler(ks)),_.material.toneMapped=Oe.getTransfer(P.colorSpace)!==Ye,(m!==P||S!==P.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=P,S=P.version,M=o.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(p===void 0&&(p=new wa(new yl(2,2),new Da({name:"BackgroundMaterial",uniforms:oo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(p)),p.material.uniforms.t2D.value=P,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(P.colorSpace)!==Ye,P.matrixAutoUpdate===!0&&P.updateMatrix(),p.material.uniforms.uvTransform.value.copy(P.matrix),(m!==P||S!==P.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,m=P,S=P.version,M=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function v(U,D){U.getRGB(pc,Iv(o)),r.buffers.color.setClear(pc.r,pc.g,pc.b,D,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,D=1){d.set(U),x=D,v(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(U){x=U,v(d,x)},render:A,addToRenderList:y,dispose:L}}function uT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=S(null);let f=u,h=!1;function d(R,V,Z,st,ht){let ut=!1;const q=m(st,Z,V);f!==q&&(f=q,p(f.object)),ut=M(R,st,Z,ht),ut&&T(R,st,Z,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,D(R,V,Z,st),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function x(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function m(R,V,Z){const st=Z.wireframe===!0;let ht=r[R.id];ht===void 0&&(ht={},r[R.id]=ht);let ut=ht[V.id];ut===void 0&&(ut={},ht[V.id]=ut);let q=ut[st];return q===void 0&&(q=S(x()),ut[st]=q),q}function S(R){const V=[],Z=[],st=[];for(let ht=0;ht<i;ht++)V[ht]=0,Z[ht]=0,st[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,V,Z,st){const ht=f.attributes,ut=V.attributes;let q=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){const vt=ht[Q];let Yt=ut[Q];if(Yt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Yt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Yt=R.instanceColor)),vt===void 0||vt.attribute!==Yt||Yt&&vt.data!==Yt.data)return!0;q++}return f.attributesNum!==q||f.index!==st}function T(R,V,Z,st){const ht={},ut=V.attributes;let q=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){let vt=ut[Q];vt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor));const Yt={};Yt.attribute=vt,vt&&vt.data&&(Yt.data=vt.data),ht[Q]=Yt,q++}f.attributes=ht,f.attributesNum=q,f.index=st}function A(){const R=f.newAttributes;for(let V=0,Z=R.length;V<Z;V++)R[V]=0}function y(R){v(R,0)}function v(R,V){const Z=f.newAttributes,st=f.enabledAttributes,ht=f.attributeDivisors;Z[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),ht[R]!==V&&(o.vertexAttribDivisor(R,V),ht[R]=V)}function L(){const R=f.newAttributes,V=f.enabledAttributes;for(let Z=0,st=V.length;Z<st;Z++)V[Z]!==R[Z]&&(o.disableVertexAttribArray(Z),V[Z]=0)}function U(R,V,Z,st,ht,ut,q){q===!0?o.vertexAttribIPointer(R,V,Z,ht,ut):o.vertexAttribPointer(R,V,Z,st,ht,ut)}function D(R,V,Z,st){A();const ht=st.attributes,ut=Z.getAttributes(),q=V.defaultAttributeValues;for(const ot in ut){const Q=ut[ot];if(Q.location>=0){let _t=ht[ot];if(_t===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),_t!==void 0){const vt=_t.normalized,Yt=_t.itemSize,he=e.get(_t);if(he===void 0)continue;const Te=he.buffer,B=he.type,dt=he.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||_t.gpuType===Fp;if(_t.isInterleavedBufferAttribute){const nt=_t.data,Mt=nt.stride,Pt=_t.offset;if(nt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Q.locationSize;Rt++)v(Q.location+Rt,nt.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<Q.locationSize;Rt++)y(Q.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let Rt=0;Rt<Q.locationSize;Rt++)U(Q.location+Rt,Yt/Q.locationSize,B,vt,Mt*dt,(Pt+Yt/Q.locationSize*Rt)*dt,$)}else{if(_t.isInstancedBufferAttribute){for(let nt=0;nt<Q.locationSize;nt++)v(Q.location+nt,_t.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let nt=0;nt<Q.locationSize;nt++)y(Q.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let nt=0;nt<Q.locationSize;nt++)U(Q.location+nt,Yt/Q.locationSize,B,vt,Yt*dt,Yt/Q.locationSize*nt*dt,$)}}else if(q!==void 0){const vt=q[ot];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(Q.location,vt);break;case 3:o.vertexAttrib3fv(Q.location,vt);break;case 4:o.vertexAttrib4fv(Q.location,vt);break;default:o.vertexAttrib1fv(Q.location,vt)}}}}L()}function P(){X();for(const R in r){const V=r[R];for(const Z in V){const st=V[Z];for(const ht in st)_(st[ht].object),delete st[ht];delete V[Z]}delete r[R]}}function N(R){if(r[R.id]===void 0)return;const V=r[R.id];for(const Z in V){const st=V[Z];for(const ht in st)_(st[ht].object),delete st[ht];delete V[Z]}delete r[R.id]}function z(R){for(const V in r){const Z=r[V];if(Z[R.id]===void 0)continue;const st=Z[R.id];for(const ht in st)_(st[ht].object),delete st[ht];delete Z[R.id]}}function X(){w(),h=!0,f!==u&&(f=u,p(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:X,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:N,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:y,disableUnusedAttributes:L}}function cT(o,e,i){let r;function u(p){r=p}function f(p,_){o.drawArrays(r,p,_),i.update(_,r,1)}function h(p,_,m){m!==0&&(o.drawArraysInstanced(r,p,_,m),i.update(_,r,m))}function d(p,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,m);let M=0;for(let T=0;T<m;T++)M+=_[T];i.update(M,r,1)}function x(p,_,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<p.length;T++)h(p[T],_[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,_,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=_[A]*S[A];i.update(T,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function fT(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Ii&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const X=z===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==$i&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Aa&&!X)}function x(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=x(p);_!==p&&(fe("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=T>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:D,vertexTextures:P,maxSamples:N}}function hT(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new fs,d=new xe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||r!==0||u;return u=S,r=m.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=_(m,S,0)},this.setState=function(m,S,M){const T=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,v=o.get(m);if(!u||T===null||T.length===0||f&&!y)f?_(null):p();else{const L=f?0:r,U=L*4;let D=v.clippingState||null;x.value=D,D=_(T,S,U,M);for(let P=0;P!==U;++P)D[P]=i[P];v.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function p(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(m,S,M,T){const A=m!==null?m.length:0;let y=null;if(A!==0){if(y=x.value,T!==!0||y===null){const v=M+A*4,L=S.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<v)&&(y=new Float32Array(v));for(let U=0,D=M;U!==A;++U,D+=4)h.copy(m[U]).applyMatrix4(L,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function dT(o){let e=new WeakMap;function i(h,d){return d===np?h.mapping=ao:d===ip&&(h.mapping=so),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===np||d===ip)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new oE(x.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",u),i(p.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const ds=4,Y_=[.125,.215,.35,.446,.526,.582],Ws=20,pT=256,fl=new kv,q_=new Ce;let Hd=null,Gd=0,Vd=0,Xd=!1;const mT=new at;class W_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=mT}=f;Hd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,u,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hd,Gd,Vd),this._renderer.xr.enabled=Xd,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:lo,format:Ii,colorSpace:ro,depthBuffer:!1},u=j_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xT(f)),this._blurMaterial=_T(f,e,i),this._ggxMaterial=gT(f,e,i)}return u}_compileMaterial(e){const i=new wa(new hi,e);this._renderer.compile(i,fl)}_sceneToCubeUV(e,i,r,u,f){const x=new Ti(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(q_),m.toneMapping=ps,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wa(new co,new Ov({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let v=!1;const L=e.background;L?L.isColor&&(y.color.copy(L),e.background=null,v=!0):(y.color.copy(q_),v=!0);for(let U=0;U<6;U++){const D=U%3;D===0?(x.up.set(0,p[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+_[U],f.y,f.z)):D===1?(x.up.set(0,0,p[U]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+_[U],f.z)):(x.up.set(0,p[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+_[U]));const P=this._cubeSize;Qr(u,D*P,U>2?P:0,P,P),m.setRenderTarget(u),v&&m.render(A,x),m.render(e,x)}m.toneMapping=M,m.autoClear=S,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===ao||e.mapping===so;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=K_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;Qr(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,fl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const u=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,p=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-_*_),S=.05+p*.95,M=m*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-ds?r-T+ds:0),v=4*(this._cubeSize-A);x.envMap.value=e.texture,x.roughness.value=M,x.mipInt.value=T-i,Qr(f,y,v,3*A,2*A),u.setRenderTarget(f),u.render(d,fl),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,Qr(e,y,v,3*A,2*A),u.setRenderTarget(e),u.render(d,fl)}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const x=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const _=3,m=this._lodMeshes[u];m.material=p;const S=p.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ws-1),A=f/T,y=isFinite(f)?1+Math.floor(_*A):Ws;y>Ws&&fe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ws}`);const v=[];let L=0;for(let z=0;z<Ws;++z){const X=z/A,w=Math.exp(-X*X/2);v.push(w),z===0?L+=w:z<y&&(L+=2*w)}for(let z=0;z<v.length;z++)v[z]=v[z]/L;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:U}=this;S.dTheta.value=T,S.mipInt.value=U-r;const D=this._sizeLods[u],P=3*D*(u>U-ds?u-U+ds:0),N=4*(this._cubeSize-D);Qr(i,P,N,3*D,2*D),x.setRenderTarget(i),x.render(m,fl)}}function xT(o){const e=[],i=[],r=[];let u=o;const f=o-ds+1+Y_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);e.push(d);let x=1/d;h>o-ds?x=Y_[h-o+ds-1]:h===0&&(x=0),i.push(x);const p=1/(d-2),_=-p,m=1+p,S=[_,_,m,_,m,m,_,_,m,m,_,m],M=6,T=6,A=3,y=2,v=1,L=new Float32Array(A*T*M),U=new Float32Array(y*T*M),D=new Float32Array(v*T*M);for(let N=0;N<M;N++){const z=N%3*2/3-1,X=N>2?0:-1,w=[z,X,0,z+2/3,X,0,z+2/3,X+1,0,z,X,0,z+2/3,X+1,0,z,X+1,0];L.set(w,A*T*N),U.set(S,y*T*N);const R=[N,N,N,N,N,N];D.set(R,v*T*N)}const P=new hi;P.setAttribute("position",new Ji(L,A)),P.setAttribute("uv",new Ji(U,y)),P.setAttribute("faceIndex",new Ji(D,v)),r.push(new wa(P,null)),u>ds&&u--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function j_(o,e,i){const r=new Qs(o,e,i);return r.texture.mapping=Lc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Qr(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function gT(o,e,i){return new Da({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function _T(o,e,i){const r=new Float32Array(Ws),u=new at(0,1,0);return new Da({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function Z_(){return new Da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function K_(){return new Da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function vT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,p=x===np||x===ip,_=x===ao||x===so;if(p||_){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new W_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new W_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let x=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&x++;return x===p}function f(d){const x=d.target;x.removeEventListener("dispose",f);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ST(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&_l("WebGLRenderer: "+r+" extension not supported."),u}}}function yT(o,e,i,r){const u={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,i.memory.geometries++),S}function x(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function p(m){const S=[],M=m.index,T=m.attributes.position;let A=0;if(M!==null){const L=M.array;A=M.version;for(let U=0,D=L.length;U<D;U+=3){const P=L[U+0],N=L[U+1],z=L[U+2];S.push(P,N,N,z,z,P)}}else if(T!==void 0){const L=T.array;A=T.version;for(let U=0,D=L.length/3-1;U<D;U+=3){const P=U+0,N=U+1,z=U+2;S.push(P,N,N,z,z,P)}}else return;const y=new(Dv(S)?zv:Pv)(S,1);y.version=A;const v=f.get(m);v&&e.remove(v),f.set(m,y)}function _(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:x,getWireframeAttribute:_}}function MT(o,e,i){let r;function u(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function p(S,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,S*h,T),i.update(M,r,T))}function _(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,T);let y=0;for(let v=0;v<T;v++)y+=M[v];i.update(y,r,1)}function m(S,M,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)p(S[v]/h,M[v],A[v]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,A,0,T);let v=0;for(let L=0;L<T;L++)v+=M[L]*A[L];i.update(v,r,1)}}this.setMode=u,this.setIndex=d,this.render=x,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function bT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function ET(o,e,i){const r=new WeakMap,u=new sn;function f(h,d,x){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let P=d.attributes.position.count*D,N=1;P>e.maxTextureSize&&(N=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const z=new Float32Array(P*N*4*m),X=new Uv(z,P,N,m);X.type=Aa,X.needsUpdate=!0;const w=D*4;for(let V=0;V<m;V++){const Z=v[V],st=L[V],ht=U[V],ut=P*N*4*V;for(let q=0;q<Z.count;q++){const ot=q*w;T===!0&&(u.fromBufferAttribute(Z,q),z[ut+ot+0]=u.x,z[ut+ot+1]=u.y,z[ut+ot+2]=u.z,z[ut+ot+3]=0),A===!0&&(u.fromBufferAttribute(st,q),z[ut+ot+4]=u.x,z[ut+ot+5]=u.y,z[ut+ot+6]=u.z,z[ut+ot+7]=0),y===!0&&(u.fromBufferAttribute(ht,q),z[ut+ot+8]=u.x,z[ut+ot+9]=u.y,z[ut+ot+10]=u.z,z[ut+ot+11]=ht.itemSize===4?u.w:1)}}S={count:m,texture:X,size:new de(P,N)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",A),x.getUniforms().setValue(o,"morphTargetInfluences",p)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function TT(o,e,i,r){let u=new WeakMap;function f(x){const p=r.render.frame,_=x.geometry,m=e.get(x,_);if(u.get(m)!==p&&(e.update(m),u.set(m,p)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),u.get(x)!==p&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),u.set(x,p))),x.isSkinnedMesh){const S=x.skeleton;u.get(S)!==p&&(S.update(),u.set(S,p))}return m}function h(){u=new WeakMap}function d(x){const p=x.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const qv=new Yn,Q_=new Gv(1,1),Wv=new Uv,jv=new kb,Zv=new Fv,J_=[],$_=[],tv=new Float32Array(16),ev=new Float32Array(9),nv=new Float32Array(4);function fo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=J_[u];if(f===void 0&&(f=new Float32Array(u),J_[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function zc(o,e){let i=$_[e];i===void 0&&(i=new Int32Array(e),$_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function AT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function RT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function CT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function wT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function DT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;nv.set(r),o.uniformMatrix2fv(this.addr,!1,nv),yn(i,r)}}function UT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;ev.set(r),o.uniformMatrix3fv(this.addr,!1,ev),yn(i,r)}}function NT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;tv.set(r),o.uniformMatrix4fv(this.addr,!1,tv),yn(i,r)}}function LT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function OT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function IT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function BT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function FT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function HT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function GT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Q_.compareFunction=wv,f=Q_):f=qv,i.setTexture2D(e||f,u)}function VT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||jv,u)}function XT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||Zv,u)}function kT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||Wv,u)}function YT(o){switch(o){case 5126:return AT;case 35664:return RT;case 35665:return CT;case 35666:return wT;case 35674:return DT;case 35675:return UT;case 35676:return NT;case 5124:case 35670:return LT;case 35667:case 35671:return OT;case 35668:case 35672:return PT;case 35669:case 35673:return zT;case 5125:return IT;case 36294:return BT;case 36295:return FT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return XT;case 36289:case 36303:case 36311:case 36292:return kT}}function qT(o,e){o.uniform1fv(this.addr,e)}function WT(o,e){const i=fo(e,this.size,2);o.uniform2fv(this.addr,i)}function jT(o,e){const i=fo(e,this.size,3);o.uniform3fv(this.addr,i)}function ZT(o,e){const i=fo(e,this.size,4);o.uniform4fv(this.addr,i)}function KT(o,e){const i=fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function QT(o,e){const i=fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function JT(o,e){const i=fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function $T(o,e){o.uniform1iv(this.addr,e)}function tA(o,e){o.uniform2iv(this.addr,e)}function eA(o,e){o.uniform3iv(this.addr,e)}function nA(o,e){o.uniform4iv(this.addr,e)}function iA(o,e){o.uniform1uiv(this.addr,e)}function aA(o,e){o.uniform2uiv(this.addr,e)}function sA(o,e){o.uniform3uiv(this.addr,e)}function rA(o,e){o.uniform4uiv(this.addr,e)}function oA(o,e,i){const r=this.cache,u=e.length,f=zc(i,u);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||qv,f[h])}function lA(o,e,i){const r=this.cache,u=e.length,f=zc(i,u);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||jv,f[h])}function uA(o,e,i){const r=this.cache,u=e.length,f=zc(i,u);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||Zv,f[h])}function cA(o,e,i){const r=this.cache,u=e.length,f=zc(i,u);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Wv,f[h])}function fA(o){switch(o){case 5126:return qT;case 35664:return WT;case 35665:return jT;case 35666:return ZT;case 35674:return KT;case 35675:return QT;case 35676:return JT;case 5124:case 35670:return $T;case 35667:case 35671:return tA;case 35668:case 35672:return eA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return aA;case 36295:return sA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return cA}}class hA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=YT(i.type)}}class dA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=fA(i.type)}}class pA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function iv(o,e){o.seq.push(e),o.map[e.id]=e}function mA(o,e,i){const r=o.name,u=r.length;for(kd.lastIndex=0;;){const f=kd.exec(r),h=kd.lastIndex;let d=f[1];const x=f[2]==="]",p=f[3];if(x&&(d=d|0),p===void 0||p==="["&&h+2===u){iv(i,p===void 0?new hA(d,o,e):new dA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new pA(d),iv(i,m)),i=m}}}class bc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);mA(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function av(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const xA=37297;let gA=0;function _A(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const sv=new xe;function vA(o){Oe._getMatrix(sv,Oe.workingColorSpace,o);const e=`mat3( ${sv.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Ec:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function rv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+_A(o.getShaderSource(e),d)}else return f}function SA(o,e){const i=vA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function yA(o,e){let i;switch(e){case gb:i="Linear";break;case _b:i="Reinhard";break;case vb:i="Cineon";break;case Sb:i="ACESFilmic";break;case Mb:i="AgX";break;case bb:i="Neutral";break;case yb:i="Custom";break;default:fe("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new at;function MA(){Oe.getLuminanceCoefficients(mc);const o=mc.x.toFixed(4),e=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function EA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function TA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function dl(o){return o!==""}function ov(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const AA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(AA,CA)}const RA=new Map;function CA(o,e){let i=_e[e];if(i===void 0){const r=RA.get(e);if(r!==void 0)i=_e[r],fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Pp(i)}const wA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uv(o){return o.replace(wA,DA)}function DA(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function cv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function UA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===_v?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===KM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function NA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case so:e="ENVMAP_TYPE_CUBE";break;case Lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function OA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case vv:e="ENVMAP_BLENDING_MULTIPLY";break;case mb:e="ENVMAP_BLENDING_MIX";break;case xb:e="ENVMAP_BLENDING_ADD";break}return e}function PA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function zA(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=UA(i),p=NA(i),_=LA(i),m=OA(i),S=PA(i),M=bA(i),T=EA(f),A=u.createProgram();let y,v,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),v.length>0&&(v+=`
`)):(y=[cv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),v=[cv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ps?"#define TONE_MAPPING":"",i.toneMapping!==ps?_e.tonemapping_pars_fragment:"",i.toneMapping!==ps?yA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,SA("linearToOutputTexel",i.outputColorSpace),MA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(dl).join(`
`)),h=Pp(h),h=ov(h,i),h=lv(h,i),d=Pp(d),d=ov(d,i),d=lv(d,i),h=uv(h),d=uv(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===__?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===__?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=L+y+h,D=L+v+d,P=av(u,u.VERTEX_SHADER,U),N=av(u,u.FRAGMENT_SHADER,D);u.attachShader(A,P),u.attachShader(A,N),i.index0AttributeName!==void 0?u.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(A,0,"position"),u.linkProgram(A);function z(V){if(o.debug.checkShaderErrors){const Z=u.getProgramInfoLog(A)||"",st=u.getShaderInfoLog(P)||"",ht=u.getShaderInfoLog(N)||"",ut=Z.trim(),q=st.trim(),ot=ht.trim();let Q=!0,_t=!0;if(u.getProgramParameter(A,u.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,A,P,N);else{const vt=rv(u,P,"vertex"),Yt=rv(u,N,"fragment");un("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(A,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ut+`
`+vt+`
`+Yt)}else ut!==""?fe("WebGLProgram: Program Info Log:",ut):(q===""||ot==="")&&(_t=!1);_t&&(V.diagnostics={runnable:Q,programLog:ut,vertexShader:{log:q,prefix:y},fragmentShader:{log:ot,prefix:v}})}u.deleteShader(P),u.deleteShader(N),X=new bc(u,A),w=TA(u,A)}let X;this.getUniforms=function(){return X===void 0&&z(this),X};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(A,xA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=gA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=N,this}let IA=0;class BA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new FA(e),i.set(e,r)),r}}class FA{constructor(e){this.id=IA++,this.code=e,this.usedTimes=0}}function HA(o,e,i,r,u,f,h){const d=new Nv,x=new BA,p=new Set,_=[],m=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,R,V,Z,st){const ht=Z.fog,ut=st.geometry,q=w.isMeshStandardMaterial?Z.environment:null,ot=(w.isMeshStandardMaterial?i:e).get(w.envMap||q),Q=ot&&ot.mapping===Lc?ot.image.height:null,_t=T[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&fe("WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const vt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Yt=vt!==void 0?vt.length:0;let he=0;ut.morphAttributes.position!==void 0&&(he=1),ut.morphAttributes.normal!==void 0&&(he=2),ut.morphAttributes.color!==void 0&&(he=3);let Te,B,dt,$;if(_t){const De=Ki[_t];Te=De.vertexShader,B=De.fragmentShader}else Te=w.vertexShader,B=w.fragmentShader,x.update(w),dt=x.getVertexShaderID(w),$=x.getFragmentShaderID(w);const nt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Pt=st.isInstancedMesh===!0,Rt=st.isBatchedMesh===!0,bt=!!w.map,Gt=!!w.matcap,oe=!!ot,Xe=!!w.aoMap,H=!!w.lightMap,le=!!w.bumpMap,Jt=!!w.normalMap,te=!!w.displacementMap,Bt=!!w.emissiveMap,Be=!!w.metalnessMap,qt=!!w.roughnessMap,se=w.anisotropy>0,O=w.clearcoat>0,E=w.dispersion>0,et=w.iridescence>0,xt=w.sheen>0,St=w.transmission>0,ct=se&&!!w.anisotropyMap,Vt=O&&!!w.clearcoatMap,Nt=O&&!!w.clearcoatNormalMap,Kt=O&&!!w.clearcoatRoughnessMap,Wt=et&&!!w.iridescenceMap,yt=et&&!!w.iridescenceThicknessMap,Ct=xt&&!!w.sheenColorMap,ee=xt&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Ft=!!w.specularColorMap,re=!!w.specularIntensityMap,F=St&&!!w.transmissionMap,Lt=St&&!!w.thicknessMap,wt=!!w.gradientMap,Dt=!!w.alphaMap,Et=w.alphaTest>0,gt=!!w.alphaHash,Xt=!!w.extensions;let ue=ps;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const We={shaderID:_t,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:B,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&st._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&st.instanceColor!==null,instancingMorph:Pt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ro,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:Gt,envMap:oe,envMapMode:oe&&ot.mapping,envMapCubeUVHeight:Q,aoMap:Xe,lightMap:H,bumpMap:le,normalMap:Jt,displacementMap:S&&te,emissiveMap:Bt,normalMapObjectSpace:Jt&&w.normalMapType===Rb,normalMapTangentSpace:Jt&&w.normalMapType===Cv,metalnessMap:Be,roughnessMap:qt,anisotropy:se,anisotropyMap:ct,clearcoat:O,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Kt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:xt,sheenColorMap:Ct,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:Ft,specularIntensityMap:re,transmission:St,transmissionMap:F,thicknessMap:Lt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===eo&&w.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Et,alphaHash:gt,combine:w.combine,mapUv:bt&&A(w.map.channel),aoMapUv:Xe&&A(w.aoMap.channel),lightMapUv:H&&A(w.lightMap.channel),bumpMapUv:le&&A(w.bumpMap.channel),normalMapUv:Jt&&A(w.normalMap.channel),displacementMapUv:te&&A(w.displacementMap.channel),emissiveMapUv:Bt&&A(w.emissiveMap.channel),metalnessMapUv:Be&&A(w.metalnessMap.channel),roughnessMapUv:qt&&A(w.roughnessMap.channel),anisotropyMapUv:ct&&A(w.anisotropyMap.channel),clearcoatMapUv:Vt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:ee&&A(w.sheenRoughnessMap.channel),specularMapUv:$t&&A(w.specularMap.channel),specularColorMapUv:Ft&&A(w.specularColorMap.channel),specularIntensityMapUv:re&&A(w.specularIntensityMap.channel),transmissionMapUv:F&&A(w.transmissionMap.channel),thicknessMapUv:Lt&&A(w.thicknessMap.channel),alphaMapUv:Dt&&A(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Jt||se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ut.attributes.uv&&(bt||Dt),fog:!!ht,useFog:w.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Mt,skinning:st.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:he,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===Ye,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===Ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ea,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return We.vertexUv1s=p.has(1),We.vertexUv2s=p.has(2),We.vertexUv3s=p.has(3),p.clear(),We}function v(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const V in w.defines)R.push(V),R.push(w.defines[V]);return w.isRawShaderMaterial===!1&&(L(R,w),U(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function L(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function U(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const R=T[w.type];let V;if(R){const Z=Ki[R];V=iE.clone(Z.uniforms)}else V=w.uniforms;return V}function P(w,R){let V;for(let Z=0,st=_.length;Z<st;Z++){const ht=_[Z];if(ht.cacheKey===R){V=ht,++V.usedTimes;break}}return V===void 0&&(V=new zA(o,R,w,f),_.push(V)),V}function N(w){if(--w.usedTimes===0){const R=_.indexOf(w);_[R]=_[_.length-1],_.pop(),w.destroy()}}function z(w){x.remove(w)}function X(){x.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:P,releaseProgram:N,releaseShaderCache:z,programs:_,dispose:X}}function GA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function VA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function fv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function hv(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(m,S,M,T,A,y){let v=o[e];return v===void 0?(v={id:m.id,object:m,geometry:S,material:M,groupOrder:T,renderOrder:m.renderOrder,z:A,group:y},o[e]=v):(v.id=m.id,v.object=m,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=m.renderOrder,v.z=A,v.group=y),e++,v}function d(m,S,M,T,A,y){const v=h(m,S,M,T,A,y);M.transmission>0?r.push(v):M.transparent===!0?u.push(v):i.push(v)}function x(m,S,M,T,A,y){const v=h(m,S,M,T,A,y);M.transmission>0?r.unshift(v):M.transparent===!0?u.unshift(v):i.unshift(v)}function p(m,S){i.length>1&&i.sort(m||VA),r.length>1&&r.sort(S||fv),u.length>1&&u.sort(S||fv)}function _(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:x,finish:_,sort:p}}function XA(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new hv,o.set(r,[h])):u>=f.length?(h=new hv,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function kA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ce};break;case"SpotLight":i={position:new at,direction:new at,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function YA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let qA=0;function WA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function jA(o){const e=new kA,i=YA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new at);const u=new at,f=new rn,h=new rn;function d(p){let _=0,m=0,S=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let M=0,T=0,A=0,y=0,v=0,L=0,U=0,D=0,P=0,N=0,z=0;p.sort(WA);for(let w=0,R=p.length;w<R;w++){const V=p[w],Z=V.color,st=V.intensity,ht=V.distance,ut=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=Z.r*st,m+=Z.g*st,S+=Z.b*st;else if(V.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(V.sh.coefficients[q],st);z++}else if(V.isDirectionalLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=ut,r.directionalShadowMatrix[M]=V.shadow.matrix,L++}r.directional[M]=q,M++}else if(V.isSpotLight){const q=e.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(Z).multiplyScalar(st),q.distance=ht,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[A]=q;const ot=V.shadow;if(V.map&&(r.spotLightMap[P]=V.map,P++,ot.updateMatrices(V),V.castShadow&&N++),r.spotLightMatrix[A]=ot.matrix,V.castShadow){const Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ut,D++}A++}else if(V.isRectAreaLight){const q=e.get(V);q.color.copy(Z).multiplyScalar(st),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=q,y++}else if(V.isPointLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,r.pointShadow[T]=Q,r.pointShadowMap[T]=ut,r.pointShadowMatrix[T]=V.shadow.matrix,U++}r.point[T]=q,T++}else if(V.isHemisphereLight){const q=e.get(V);q.skyColor.copy(V.color).multiplyScalar(st),q.groundColor.copy(V.groundColor).multiplyScalar(st),r.hemi[v]=q,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=m,r.ambient[2]=S;const X=r.hash;(X.directionalLength!==M||X.pointLength!==T||X.spotLength!==A||X.rectAreaLength!==y||X.hemiLength!==v||X.numDirectionalShadows!==L||X.numPointShadows!==U||X.numSpotShadows!==D||X.numSpotMaps!==P||X.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=D+P-N,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=z,X.directionalLength=M,X.pointLength=T,X.spotLength=A,X.rectAreaLength=y,X.hemiLength=v,X.numDirectionalShadows=L,X.numPointShadows=U,X.numSpotShadows=D,X.numSpotMaps=P,X.numLightProbes=z,r.version=qA++)}function x(p,_){let m=0,S=0,M=0,T=0,A=0;const y=_.matrixWorldInverse;for(let v=0,L=p.length;v<L;v++){const U=p[v];if(U.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),m++}else if(U.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(U.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),S++}else if(U.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:x,state:r}}function dv(o){const e=new jA(o),i=[],r=[];function u(_){p.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function x(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:p,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function ZA(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new dv(o),e.set(u,[d])):f>=h.length?(d=new dv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const KA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QA=`uniform sampler2D shadow_pass;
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
}`;function JA(o,e,i){let r=new jp;const u=new de,f=new de,h=new sn,d=new gE({depthPacking:Ab}),x=new _E,p={},_=i.maxTextureSize,m={[ms]:ti,[ti]:ms,[Ea]:Ea},S=new Da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:KA,fragmentShader:QA}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new hi;T.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new wa(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_v;let v=this.type;this.render=function(N,z,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Ra),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const st=v!==ba&&this.type===ba,ht=v===ba&&this.type!==ba;for(let ut=0,q=N.length;ut<q;ut++){const ot=N[ut],Q=ot.shadow;if(Q===void 0){fe("WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const _t=Q.getFrameExtents();if(u.multiply(_t),f.copy(Q.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/_t.x),u.x=f.x*_t.x,Q.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/_t.y),u.y=f.y*_t.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||ht===!0){const Yt=this.type!==ba?{minFilter:fi,magFilter:fi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(u.x,u.y,Yt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const vt=Q.getViewportCount();for(let Yt=0;Yt<vt;Yt++){const he=Q.getViewport(Yt);h.set(f.x*he.x,f.y*he.y,f.x*he.z,f.y*he.w),Z.viewport(h),Q.updateMatrices(ot,Yt),r=Q.getFrustum(),D(z,X,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===ba&&L(Q,X),Q.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,V)};function L(N,z){const X=e.update(A);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Qs(u.x,u.y)),S.uniforms.shadow_pass.value=N.map.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(z,null,X,S,A,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(z,null,X,M,A,null)}function U(N,z,X,w){let R=null;const V=X.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)R=V;else if(R=X.isPointLight===!0?x:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=R.uuid,st=z.uuid;let ht=p[Z];ht===void 0&&(ht={},p[Z]=ht);let ut=ht[st];ut===void 0&&(ut=R.clone(),ht[st]=ut,z.addEventListener("dispose",P)),R=ut}if(R.visible=z.visible,R.wireframe=z.wireframe,w===ba?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:m[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,X.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Z=o.properties.get(R);Z.light=X}return R}function D(N,z,X,w,R){if(N.visible===!1)return;if(N.layers.test(z.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&R===ba)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,N.matrixWorld);const st=e.update(N),ht=N.material;if(Array.isArray(ht)){const ut=st.groups;for(let q=0,ot=ut.length;q<ot;q++){const Q=ut[q],_t=ht[Q.materialIndex];if(_t&&_t.visible){const vt=U(N,_t,w,R);N.onBeforeShadow(o,N,z,X,st,vt,Q),o.renderBufferDirect(X,null,st,vt,N,Q),N.onAfterShadow(o,N,z,X,st,vt,Q)}}}else if(ht.visible){const ut=U(N,ht,w,R);N.onBeforeShadow(o,N,z,X,st,ut,null),o.renderBufferDirect(X,null,st,ut,N,null),N.onAfterShadow(o,N,z,X,st,ut,null)}}const Z=N.children;for(let st=0,ht=Z.length;st<ht;st++)D(Z[st],z,X,w,R)}function P(N){N.target.removeEventListener("dispose",P);for(const X in p){const w=p[X],R=N.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const $A={[Zd]:Kd,[Qd]:tp,[Jd]:ep,[io]:$d,[Kd]:Zd,[tp]:Qd,[ep]:Jd,[$d]:io};function t2(o,e){function i(){let F=!1;const Lt=new sn;let wt=null;const Dt=new sn(0,0,0,0);return{setMask:function(Et){wt!==Et&&!F&&(o.colorMask(Et,Et,Et,Et),wt=Et)},setLocked:function(Et){F=Et},setClear:function(Et,gt,Xt,ue,We){We===!0&&(Et*=ue,gt*=ue,Xt*=ue),Lt.set(Et,gt,Xt,ue),Dt.equals(Lt)===!1&&(o.clearColor(Et,gt,Xt,ue),Dt.copy(Lt))},reset:function(){F=!1,wt=null,Dt.set(-1,0,0,0)}}}function r(){let F=!1,Lt=!1,wt=null,Dt=null,Et=null;return{setReversed:function(gt){if(Lt!==gt){const Xt=e.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Lt=gt;const ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(gt){gt?nt(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(gt){wt!==gt&&!F&&(o.depthMask(gt),wt=gt)},setFunc:function(gt){if(Lt&&(gt=$A[gt]),Dt!==gt){switch(gt){case Zd:o.depthFunc(o.NEVER);break;case Kd:o.depthFunc(o.ALWAYS);break;case Qd:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case Jd:o.depthFunc(o.EQUAL);break;case $d:o.depthFunc(o.GEQUAL);break;case tp:o.depthFunc(o.GREATER);break;case ep:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Dt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){Et!==gt&&(Lt&&(gt=1-gt),o.clearDepth(gt),Et=gt)},reset:function(){F=!1,wt=null,Dt=null,Et=null,Lt=!1}}}function u(){let F=!1,Lt=null,wt=null,Dt=null,Et=null,gt=null,Xt=null,ue=null,We=null;return{setTest:function(De){F||(De?nt(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(De){Lt!==De&&!F&&(o.stencilMask(De),Lt=De)},setFunc:function(De,$e,cn){(wt!==De||Dt!==$e||Et!==cn)&&(o.stencilFunc(De,$e,cn),wt=De,Dt=$e,Et=cn)},setOp:function(De,$e,cn){(gt!==De||Xt!==$e||ue!==cn)&&(o.stencilOp(De,$e,cn),gt=De,Xt=$e,ue=cn)},setLocked:function(De){F=De},setClear:function(De){We!==De&&(o.clearStencil(De),We=De)},reset:function(){F=!1,Lt=null,wt=null,Dt=null,Et=null,gt=null,Xt=null,ue=null,We=null}}}const f=new i,h=new r,d=new u,x=new WeakMap,p=new WeakMap;let _={},m={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,L=null,U=null,D=null,P=null,N=null,z=new Ce(0,0,0),X=0,w=!1,R=null,V=null,Z=null,st=null,ht=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=ot>=2);let _t=null,vt={};const Yt=o.getParameter(o.SCISSOR_BOX),he=o.getParameter(o.VIEWPORT),Te=new sn().fromArray(Yt),B=new sn().fromArray(he);function dt(F,Lt,wt,Dt){const Et=new Uint8Array(4),gt=o.createTexture();o.bindTexture(F,gt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<wt;Xt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Dt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Lt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return gt}const $={};$[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(io),le(!1),Jt(h_),nt(o.CULL_FACE),Xe(Ra);function nt(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function Mt(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function Pt(F,Lt){return m[F]!==Lt?(o.bindFramebuffer(F,Lt),m[F]=Lt,F===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Lt),F===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Rt(F,Lt){let wt=M,Dt=!1;if(F){wt=S.get(Lt),wt===void 0&&(wt=[],S.set(Lt,wt));const Et=F.textures;if(wt.length!==Et.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let gt=0,Xt=Et.length;gt<Xt;gt++)wt[gt]=o.COLOR_ATTACHMENT0+gt;wt.length=Et.length,Dt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Dt=!0);Dt&&o.drawBuffers(wt)}function bt(F){return T!==F?(o.useProgram(F),T=F,!0):!1}const Gt={[qs]:o.FUNC_ADD,[JM]:o.FUNC_SUBTRACT,[$M]:o.FUNC_REVERSE_SUBTRACT};Gt[tb]=o.MIN,Gt[eb]=o.MAX;const oe={[nb]:o.ZERO,[ib]:o.ONE,[ab]:o.SRC_COLOR,[Wd]:o.SRC_ALPHA,[cb]:o.SRC_ALPHA_SATURATE,[lb]:o.DST_COLOR,[rb]:o.DST_ALPHA,[sb]:o.ONE_MINUS_SRC_COLOR,[jd]:o.ONE_MINUS_SRC_ALPHA,[ub]:o.ONE_MINUS_DST_COLOR,[ob]:o.ONE_MINUS_DST_ALPHA,[fb]:o.CONSTANT_COLOR,[hb]:o.ONE_MINUS_CONSTANT_COLOR,[db]:o.CONSTANT_ALPHA,[pb]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(F,Lt,wt,Dt,Et,gt,Xt,ue,We,De){if(F===Ra){A===!0&&(Mt(o.BLEND),A=!1);return}if(A===!1&&(nt(o.BLEND),A=!0),F!==QM){if(F!==y||De!==w){if((v!==qs||D!==qs)&&(o.blendEquation(o.FUNC_ADD),v=qs,D=qs),De)switch(F){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case d_:o.blendFunc(o.ONE,o.ONE);break;case p_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case m_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",F);break}else switch(F){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case d_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case p_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case m_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",F);break}L=null,U=null,P=null,N=null,z.set(0,0,0),X=0,y=F,w=De}return}Et=Et||Lt,gt=gt||wt,Xt=Xt||Dt,(Lt!==v||Et!==D)&&(o.blendEquationSeparate(Gt[Lt],Gt[Et]),v=Lt,D=Et),(wt!==L||Dt!==U||gt!==P||Xt!==N)&&(o.blendFuncSeparate(oe[wt],oe[Dt],oe[gt],oe[Xt]),L=wt,U=Dt,P=gt,N=Xt),(ue.equals(z)===!1||We!==X)&&(o.blendColor(ue.r,ue.g,ue.b,We),z.copy(ue),X=We),y=F,w=!1}function H(F,Lt){F.side===Ea?Mt(o.CULL_FACE):nt(o.CULL_FACE);let wt=F.side===ti;Lt&&(wt=!wt),le(wt),F.blending===eo&&F.transparent===!1?Xe(Ra):Xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Dt=F.stencilWrite;d.setTest(Dt),Dt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(F){R!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),R=F)}function Jt(F){F!==jM?(nt(o.CULL_FACE),F!==V&&(F===h_?o.cullFace(o.BACK):F===ZM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),V=F}function te(F){F!==Z&&(q&&o.lineWidth(F),Z=F)}function Bt(F,Lt,wt){F?(nt(o.POLYGON_OFFSET_FILL),(st!==Lt||ht!==wt)&&(o.polygonOffset(Lt,wt),st=Lt,ht=wt)):Mt(o.POLYGON_OFFSET_FILL)}function Be(F){F?nt(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function qt(F){F===void 0&&(F=o.TEXTURE0+ut-1),_t!==F&&(o.activeTexture(F),_t=F)}function se(F,Lt,wt){wt===void 0&&(_t===null?wt=o.TEXTURE0+ut-1:wt=_t);let Dt=vt[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},vt[wt]=Dt),(Dt.type!==F||Dt.texture!==Lt)&&(_t!==wt&&(o.activeTexture(wt),_t=wt),o.bindTexture(F,Lt||$[F]),Dt.type=F,Dt.texture=Lt)}function O(){const F=vt[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function xt(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ct(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Nt(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Kt(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Wt(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function yt(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ct(F){Te.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function ee(F){B.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function $t(F,Lt){let wt=p.get(Lt);wt===void 0&&(wt=new WeakMap,p.set(Lt,wt));let Dt=wt.get(F);Dt===void 0&&(Dt=o.getUniformBlockIndex(Lt,F.name),wt.set(F,Dt))}function Ft(F,Lt){const Dt=p.get(Lt).get(F);x.get(Lt)!==Dt&&(o.uniformBlockBinding(Lt,Dt,F.__bindingPointIndex),x.set(Lt,Dt))}function re(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},_t=null,vt={},m={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,L=null,U=null,D=null,P=null,N=null,z=new Ce(0,0,0),X=0,w=!1,R=null,V=null,Z=null,st=null,ht=null,Te.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:Mt,bindFramebuffer:Pt,drawBuffers:Rt,useProgram:bt,setBlending:Xe,setMaterial:H,setFlipSided:le,setCullFace:Jt,setLineWidth:te,setPolygonOffset:Bt,setScissorTest:Be,activeTexture:qt,bindTexture:se,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:yt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Nt,texStorage3D:Kt,texSubImage2D:xt,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:Vt,scissor:Ct,viewport:ee,reset:re}}function e2(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new de,_=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return M?new OffscreenCanvas(O,E):Ac("canvas")}function A(O,E,et){let xt=1;const St=se(O);if((St.width>et||St.height>et)&&(xt=et/Math.max(St.width,St.height)),xt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ct=Math.floor(xt*St.width),Vt=Math.floor(xt*St.height);m===void 0&&(m=T(ct,Vt));const Nt=E?T(ct,Vt):m;return Nt.width=ct,Nt.height=Vt,Nt.getContext("2d").drawImage(O,0,0,ct,Vt),fe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ct+"x"+Vt+")."),Nt}else return"data"in O&&fe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function y(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,E,et,xt,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=E;if(E===o.RED&&(et===o.FLOAT&&(ct=o.R32F),et===o.HALF_FLOAT&&(ct=o.R16F),et===o.UNSIGNED_BYTE&&(ct=o.R8)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.R8UI),et===o.UNSIGNED_SHORT&&(ct=o.R16UI),et===o.UNSIGNED_INT&&(ct=o.R32UI),et===o.BYTE&&(ct=o.R8I),et===o.SHORT&&(ct=o.R16I),et===o.INT&&(ct=o.R32I)),E===o.RG&&(et===o.FLOAT&&(ct=o.RG32F),et===o.HALF_FLOAT&&(ct=o.RG16F),et===o.UNSIGNED_BYTE&&(ct=o.RG8)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RG8UI),et===o.UNSIGNED_SHORT&&(ct=o.RG16UI),et===o.UNSIGNED_INT&&(ct=o.RG32UI),et===o.BYTE&&(ct=o.RG8I),et===o.SHORT&&(ct=o.RG16I),et===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),et===o.UNSIGNED_INT&&(ct=o.RGB32UI),et===o.BYTE&&(ct=o.RGB8I),et===o.SHORT&&(ct=o.RGB16I),et===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),et===o.UNSIGNED_INT&&(ct=o.RGBA32UI),et===o.BYTE&&(ct=o.RGBA8I),et===o.SHORT&&(ct=o.RGBA16I),et===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ct=o.R11F_G11F_B10F)),E===o.RGBA){const Vt=St?Ec:Oe.getTransfer(xt);et===o.FLOAT&&(ct=o.RGBA32F),et===o.HALF_FLOAT&&(ct=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ct=Vt===Ye?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ct}function D(O,E){let et;return O?E===null||E===Zs||E===ml?et=o.DEPTH24_STENCIL8:E===Aa?et=o.DEPTH32F_STENCIL8:E===pl&&(et=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zs||E===ml?et=o.DEPTH_COMPONENT24:E===Aa?et=o.DEPTH_COMPONENT32F:E===pl&&(et=o.DEPTH_COMPONENT16),et}function P(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==fi&&O.minFilter!==Ai?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function N(O){const E=O.target;E.removeEventListener("dispose",N),X(E),E.isVideoTexture&&_.delete(E)}function z(O){const E=O.target;E.removeEventListener("dispose",z),R(E)}function X(O){const E=r.get(O);if(E.__webglInit===void 0)return;const et=O.source,xt=S.get(et);if(xt){const St=xt[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(O),Object.keys(xt).length===0&&S.delete(et)}r.remove(O)}function w(O){const E=r.get(O);o.deleteTexture(E.__webglTexture);const et=O.source,xt=S.get(et);delete xt[E.__cacheKey],h.memory.textures--}function R(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(E.__webglFramebuffer[xt]))for(let St=0;St<E.__webglFramebuffer[xt].length;St++)o.deleteFramebuffer(E.__webglFramebuffer[xt][St]);else o.deleteFramebuffer(E.__webglFramebuffer[xt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[xt])}else{if(Array.isArray(E.__webglFramebuffer))for(let xt=0;xt<E.__webglFramebuffer.length;xt++)o.deleteFramebuffer(E.__webglFramebuffer[xt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let xt=0;xt<E.__webglColorRenderbuffer.length;xt++)E.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[xt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=O.textures;for(let xt=0,St=et.length;xt<St;xt++){const ct=r.get(et[xt]);ct.__webglTexture&&(o.deleteTexture(ct.__webglTexture),h.memory.textures--),r.remove(et[xt])}r.remove(O)}let V=0;function Z(){V=0}function st(){const O=V;return O>=u.maxTextures&&fe("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),V+=1,O}function ht(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ut(O,E){const et=r.get(O);if(O.isVideoTexture&&Be(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){const xt=O.image;if(xt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,O,E);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function q(O,E){const et=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){$(et,O,E);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function ot(O,E){const et=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){$(et,O,E);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function Q(O,E){const et=r.get(O);if(O.version>0&&et.__version!==O.version){nt(et,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const _t={[ap]:o.REPEAT,[Ta]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},vt={[fi]:o.NEAREST,[Eb]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Ai]:o.LINEAR,[pd]:o.LINEAR_MIPMAP_NEAREST,[js]:o.LINEAR_MIPMAP_LINEAR},Yt={[Cb]:o.NEVER,[Ob]:o.ALWAYS,[wb]:o.LESS,[wv]:o.LEQUAL,[Db]:o.EQUAL,[Lb]:o.GEQUAL,[Ub]:o.GREATER,[Nb]:o.NOTEQUAL};function he(O,E){if(E.type===Aa&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ai||E.magFilter===pd||E.magFilter===ju||E.magFilter===js||E.minFilter===Ai||E.minFilter===pd||E.minFilter===ju||E.minFilter===js)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,_t[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,_t[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,_t[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,vt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==ju&&E.minFilter!==js||E.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Te(O,E){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",N));const xt=E.source;let St=S.get(xt);St===void 0&&(St={},S.set(xt,St));const ct=ht(E);if(ct!==O.__cacheKey){St[ct]===void 0&&(St[ct]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),St[ct].usedTimes++;const Vt=St[O.__cacheKey];Vt!==void 0&&(St[O.__cacheKey].usedTimes--,Vt.usedTimes===0&&w(E)),O.__cacheKey=ct,O.__webglTexture=St[ct].texture}return et}function B(O,E,et){return Math.floor(Math.floor(O/et)/E)}function dt(O,E,et,xt){const ct=O.updateRanges;if(ct.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,xt,E.data);else{ct.sort((yt,Ct)=>yt.start-Ct.start);let Vt=0;for(let yt=1;yt<ct.length;yt++){const Ct=ct[Vt],ee=ct[yt],$t=Ct.start+Ct.count,Ft=B(ee.start,E.width,4),re=B(Ct.start,E.width,4);ee.start<=$t+1&&Ft===re&&B(ee.start+ee.count-1,E.width,4)===Ft?Ct.count=Math.max(Ct.count,ee.start+ee.count-Ct.start):(++Vt,ct[Vt]=ee)}ct.length=Vt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Ct=ct.length;yt<Ct;yt++){const ee=ct[yt],$t=Math.floor(ee.start/4),Ft=Math.ceil(ee.count/4),re=$t%E.width,F=Math.floor($t/E.width),Lt=Ft,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,re),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,re,F,Lt,wt,et,xt,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function $(O,E,et){let xt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=o.TEXTURE_3D);const St=Te(O,E),ct=E.source;i.bindTexture(xt,O.__webglTexture,o.TEXTURE0+et);const Vt=r.get(ct);if(ct.version!==Vt.__version||St===!0){i.activeTexture(o.TEXTURE0+et);const Nt=Oe.getPrimaries(Oe.workingColorSpace),Kt=E.colorSpace===hs?null:Oe.getPrimaries(E.colorSpace),Wt=E.colorSpace===hs||Nt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=A(E.image,!1,u.maxTextureSize);yt=qt(E,yt);const Ct=f.convert(E.format,E.colorSpace),ee=f.convert(E.type);let $t=U(E.internalFormat,Ct,ee,E.colorSpace,E.isVideoTexture);he(xt,E);let Ft;const re=E.mipmaps,F=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||St===!0,wt=ct.dataReady,Dt=P(E,yt);if(E.isDepthTexture)$t=D(E.format===gl,E.type),Lt&&(F?i.texStorage2D(o.TEXTURE_2D,1,$t,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,$t,yt.width,yt.height,0,Ct,ee,null));else if(E.isDataTexture)if(re.length>0){F&&Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,$t,re[0].width,re[0].height);for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data);E.generateMipmaps=!1}else F?(Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,$t,yt.width,yt.height),wt&&dt(E,yt,Ct,ee)):i.texImage2D(o.TEXTURE_2D,0,$t,yt.width,yt.height,0,Ct,ee,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,$t,re[0].width,re[0].height,yt.depth);for(let Et=0,gt=re.length;Et<gt;Et++)if(Ft=re[Et],E.format!==Ii)if(Ct!==null)if(F){if(wt)if(E.layerUpdates.size>0){const Xt=k_(Ft.width,Ft.height,E.format,E.type);for(const ue of E.layerUpdates){const We=Ft.data.subarray(ue*Xt/Ft.data.BYTES_PER_ELEMENT,(ue+1)*Xt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ue,Ft.width,Ft.height,1,Ct,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,yt.depth,Ct,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,$t,Ft.width,Ft.height,yt.depth,0,Ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?wt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,yt.depth,Ct,ee,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,$t,Ft.width,Ft.height,yt.depth,0,Ct,ee,Ft.data)}else{F&&Lt&&i.texStorage2D(o.TEXTURE_2D,Dt,$t,re[0].width,re[0].height);for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],E.format!==Ii?Ct!==null?F?wt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data)}else if(E.isDataArrayTexture)if(F){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,$t,yt.width,yt.height,yt.depth),wt)if(E.layerUpdates.size>0){const Et=k_(yt.width,yt.height,E.format,E.type);for(const gt of E.layerUpdates){const Xt=yt.data.subarray(gt*Et/yt.data.BYTES_PER_ELEMENT,(gt+1)*Et/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,yt.width,yt.height,1,Ct,ee,Xt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ee,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,yt.width,yt.height,yt.depth,0,Ct,ee,yt.data);else if(E.isData3DTexture)F?(Lt&&i.texStorage3D(o.TEXTURE_3D,Dt,$t,yt.width,yt.height,yt.depth),wt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ee,yt.data)):i.texImage3D(o.TEXTURE_3D,0,$t,yt.width,yt.height,yt.depth,0,Ct,ee,yt.data);else if(E.isFramebufferTexture){if(Lt)if(F)i.texStorage2D(o.TEXTURE_2D,Dt,$t,yt.width,yt.height);else{let Et=yt.width,gt=yt.height;for(let Xt=0;Xt<Dt;Xt++)i.texImage2D(o.TEXTURE_2D,Xt,$t,Et,gt,0,Ct,ee,null),Et>>=1,gt>>=1}}else if(re.length>0){if(F&&Lt){const Et=se(re[0]);i.texStorage2D(o.TEXTURE_2D,Dt,$t,Et.width,Et.height)}for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],F?wt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ct,ee,Ft):i.texImage2D(o.TEXTURE_2D,Et,$t,Ct,ee,Ft);E.generateMipmaps=!1}else if(F){if(Lt){const Et=se(yt);i.texStorage2D(o.TEXTURE_2D,Dt,$t,Et.width,Et.height)}wt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,ee,yt)}else i.texImage2D(o.TEXTURE_2D,0,$t,Ct,ee,yt);y(E)&&v(xt),Vt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function nt(O,E,et){if(E.image.length!==6)return;const xt=Te(O,E),St=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+et);const ct=r.get(St);if(St.version!==ct.__version||xt===!0){i.activeTexture(o.TEXTURE0+et);const Vt=Oe.getPrimaries(Oe.workingColorSpace),Nt=E.colorSpace===hs?null:Oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===hs||Vt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let gt=0;gt<6;gt++)!Wt&&!yt?Ct[gt]=A(E.image[gt],!0,u.maxCubemapSize):Ct[gt]=yt?E.image[gt].image:E.image[gt],Ct[gt]=qt(E,Ct[gt]);const ee=Ct[0],$t=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),re=U(E.internalFormat,$t,Ft,E.colorSpace),F=E.isVideoTexture!==!0,Lt=ct.__version===void 0||xt===!0,wt=St.dataReady;let Dt=P(E,ee);he(o.TEXTURE_CUBE_MAP,E);let Et;if(Wt){F&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,re,ee.width,ee.height);for(let gt=0;gt<6;gt++){Et=Ct[gt].mipmaps;for(let Xt=0;Xt<Et.length;Xt++){const ue=Et[Xt];E.format!==Ii?$t!==null?F?wt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,ue.width,ue.height,$t,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,re,ue.width,ue.height,0,ue.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,ue.width,ue.height,$t,Ft,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,re,ue.width,ue.height,0,$t,Ft,ue.data)}}}else{if(Et=E.mipmaps,F&&Lt){Et.length>0&&Dt++;const gt=se(Ct[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,re,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ct[gt].width,Ct[gt].height,$t,Ft,Ct[gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,Ct[gt].width,Ct[gt].height,0,$t,Ft,Ct[gt].data);for(let Xt=0;Xt<Et.length;Xt++){const We=Et[Xt].image[gt].image;F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,We.width,We.height,$t,Ft,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,re,We.width,We.height,0,$t,Ft,We.data)}}else{F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,$t,Ft,Ct[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,$t,Ft,Ct[gt]);for(let Xt=0;Xt<Et.length;Xt++){const ue=Et[Xt];F?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,$t,Ft,ue.image[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,re,$t,Ft,ue.image[gt])}}}y(E)&&v(o.TEXTURE_CUBE_MAP),ct.__version=St.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Mt(O,E,et,xt,St,ct){const Vt=f.convert(et.format,et.colorSpace),Nt=f.convert(et.type),Kt=U(et.internalFormat,Vt,Nt,et.colorSpace),Wt=r.get(E),yt=r.get(et);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){const Ct=Math.max(1,E.width>>ct),ee=Math.max(1,E.height>>ct);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ct,Kt,Ct,ee,E.depth,0,Vt,Nt,null):i.texImage2D(St,ct,Kt,Ct,ee,0,Vt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,St,yt.__webglTexture,0,te(E)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,St,yt.__webglTexture,ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pt(O,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const xt=E.depthTexture,St=xt&&xt.isDepthTexture?xt.type:null,ct=D(E.stencilBuffer,St),Vt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=te(E);Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ct,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ct,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ct,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,O)}else{const xt=E.textures;for(let St=0;St<xt.length;St++){const ct=xt[St],Vt=f.convert(ct.format,ct.colorSpace),Nt=f.convert(ct.type),Kt=U(ct.internalFormat,Vt,Nt,ct.colorSpace),Wt=te(E);et&&Bt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Kt,E.width,E.height):Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=r.get(E.depthTexture);xt.__renderTarget=E,(!xt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);const St=xt.__webglTexture,ct=te(E);if(E.depthTexture.format===xl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(E.depthTexture.format===gl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function bt(O){const E=r.get(O),et=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const xt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){const St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",St)};xt.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=xt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const xt=O.texture.mipmaps;xt&&xt.length>0?Rt(E.__webglFramebuffer[0],O):Rt(E.__webglFramebuffer,O)}else if(et){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=o.createRenderbuffer(),Pt(E.__webglDepthbuffer[xt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ct)}}else{const xt=O.texture.mipmaps;if(xt&&xt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Pt(E.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ct)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(O,E,et){const xt=r.get(O);E!==void 0&&Mt(xt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&bt(O)}function oe(O){const E=O.texture,et=r.get(O),xt=r.get(E);O.addEventListener("dispose",z);const St=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Vt=St.length>1;if(Vt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=E.version,h.memory.textures++),ct){et.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Nt]=[];for(let Kt=0;Kt<E.mipmaps.length;Kt++)et.__webglFramebuffer[Nt][Kt]=o.createFramebuffer()}else et.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)et.__webglFramebuffer[Nt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Nt=0,Kt=St.length;Nt<Kt;Nt++){const Wt=r.get(St[Nt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Bt(O)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Nt=0;Nt<St.length;Nt++){const Kt=St[Nt];et.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt]);const Wt=f.convert(Kt.format,Kt.colorSpace),yt=f.convert(Kt.type),Ct=U(Kt.internalFormat,Wt,yt,Kt.colorSpace,O.isXRRenderTarget===!0),ee=te(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Ct,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Pt(et.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ct){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),he(o.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Mt(et.__webglFramebuffer[Nt][Kt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Kt);else Mt(et.__webglFramebuffer[Nt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(E)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Nt=0,Kt=St.length;Nt<Kt;Nt++){const Wt=St[Nt],yt=r.get(Wt);let Ct=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,yt.__webglTexture),he(Ct,Wt),Mt(et.__webglFramebuffer,O,Wt,o.COLOR_ATTACHMENT0+Nt,Ct,0),y(Wt)&&v(Ct)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,xt.__webglTexture),he(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Mt(et.__webglFramebuffer[Kt],O,E,o.COLOR_ATTACHMENT0,Nt,Kt);else Mt(et.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Nt,0);y(E)&&v(Nt),i.unbindTexture()}O.depthBuffer&&bt(O)}function Xe(O){const E=O.textures;for(let et=0,xt=E.length;et<xt;et++){const St=E[et];if(y(St)){const ct=L(O),Vt=r.get(St).__webglTexture;i.bindTexture(ct,Vt),v(ct),i.unbindTexture()}}}const H=[],le=[];function Jt(O){if(O.samples>0){if(Bt(O)===!1){const E=O.textures,et=O.width,xt=O.height;let St=o.COLOR_BUFFER_BIT;const ct=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=r.get(O),Nt=E.length>1;if(Nt)for(let Wt=0;Wt<E.length;Wt++)i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Kt=O.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,yt,0)}o.blitFramebuffer(0,0,et,xt,0,0,et,xt,St,o.NEAREST),x===!0&&(H.length=0,le.length=0,H.push(o.COLOR_ATTACHMENT0+Wt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(H.push(ct),le.push(ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<E.length;Wt++){i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,yt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&x){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function te(O){return Math.min(u.maxSamples,O.samples)}function Bt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(O){const E=h.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function qt(O,E){const et=O.colorSpace,xt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==ro&&et!==hs&&(Oe.getTransfer(et)===Ye?(xt!==Ii||St!==$i)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",et)),E}function se(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=Z,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Bt}function n2(o,e){function i(r,u=hs){let f;const h=Oe.getTransfer(u);if(r===$i)return o.UNSIGNED_BYTE;if(r===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===bv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Ev)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===yv)return o.BYTE;if(r===Mv)return o.SHORT;if(r===pl)return o.UNSIGNED_SHORT;if(r===Fp)return o.INT;if(r===Zs)return o.UNSIGNED_INT;if(r===Aa)return o.FLOAT;if(r===lo)return o.HALF_FLOAT;if(r===Tv)return o.ALPHA;if(r===Av)return o.RGB;if(r===Ii)return o.RGBA;if(r===xl)return o.DEPTH_COMPONENT;if(r===gl)return o.DEPTH_STENCIL;if(r===Rv)return o.RED;if(r===Vp)return o.RED_INTEGER;if(r===Xp)return o.RG;if(r===kp)return o.RG_INTEGER;if(r===Yp)return o.RGBA_INTEGER;if(r===_c||r===vc||r===Sc||r===yc)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===_c)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===_c)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rp||r===op||r===lp||r===up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===rp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===op)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cp||r===fp||r===hp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===cp||r===fp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===hp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dp||r===pp||r===mp||r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===Mp||r===bp||r===Ep||r===Tp||r===Ap)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rp||r===Cp||r===wp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Rp)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Dp||r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Dp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ml?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`;class s2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Vv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Da({vertexShader:i2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new wa(new yl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r2 extends Js{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",x=1,p=null,_=null,m=null,S=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",y=new s2,v={},L=i.getContextAttributes();let U=null,D=null;const P=[],N=[],z=new de;let X=null;const w=new Ti;w.viewport=new sn;const R=new Ti;R.viewport=new sn;const V=[w,R],Z=new bE;let st=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=P[$];return nt===void 0&&(nt=new zd,P[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=P[$];return nt===void 0&&(nt=new zd,P[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=P[$];return nt===void 0&&(nt=new zd,P[$]=nt),nt.getHandSpace()};function ut($){const nt=N.indexOf($.inputSource);if(nt===-1)return;const Mt=P[nt];Mt!==void 0&&(Mt.update($.inputSource,$.frame,p||h),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){u.removeEventListener("select",ut),u.removeEventListener("selectstart",ut),u.removeEventListener("selectend",ut),u.removeEventListener("squeeze",ut),u.removeEventListener("squeezestart",ut),u.removeEventListener("squeezeend",ut),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",ot);for(let $=0;$<P.length;$++){const nt=N[$];nt!==null&&(N[$]=null,P[$].disconnect(nt))}st=null,ht=null,y.reset();for(const $ in v)delete v[$];e.setRenderTarget(U),M=null,S=null,m=null,u=null,D=null,dt.stop(),r.isPresenting=!1,e.setPixelRatio(X),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(u,i)),m},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(U=e.getRenderTarget(),u.addEventListener("select",ut),u.addEventListener("selectstart",ut),u.addEventListener("selectend",ut),u.addEventListener("squeeze",ut),u.addEventListener("squeezestart",ut),u.addEventListener("squeezeend",ut),u.addEventListener("end",q),u.addEventListener("inputsourceschange",ot),L.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(z),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,Rt=null;L.depth&&(Rt=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=L.stencil?gl:xl,Pt=L.stencil?ml:Zs);const bt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(bt),u.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new Qs(S.textureWidth,S.textureHeight,{format:Ii,type:$i,depthTexture:new Gv(S.textureWidth,S.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,Mt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),p=null,h=await u.requestReferenceSpace(d),dt.setContext(u),dt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot($){for(let nt=0;nt<$.removed.length;nt++){const Mt=$.removed[nt],Pt=N.indexOf(Mt);Pt>=0&&(N[Pt]=null,P[Pt].disconnect(Mt))}for(let nt=0;nt<$.added.length;nt++){const Mt=$.added[nt];let Pt=N.indexOf(Mt);if(Pt===-1){for(let bt=0;bt<P.length;bt++)if(bt>=N.length){N.push(Mt),Pt=bt;break}else if(N[bt]===null){N[bt]=Mt,Pt=bt;break}if(Pt===-1)break}const Rt=P[Pt];Rt&&Rt.connect(Mt)}}const Q=new at,_t=new at;function vt($,nt,Mt){Q.setFromMatrixPosition(nt.matrixWorld),_t.setFromMatrixPosition(Mt.matrixWorld);const Pt=Q.distanceTo(_t),Rt=nt.projectionMatrix.elements,bt=Mt.projectionMatrix.elements,Gt=Rt[14]/(Rt[10]-1),oe=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],H=(Rt[9]-1)/Rt[5],le=(Rt[8]-1)/Rt[0],Jt=(bt[8]+1)/bt[0],te=Gt*le,Bt=Gt*Jt,Be=Pt/(-le+Jt),qt=Be*-le;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(Be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const se=Gt+Be,O=oe+Be,E=te-qt,et=Bt+(Pt-qt),xt=Xe*oe/O*se,St=H*oe/O*se;$.projectionMatrix.makePerspective(E,et,xt,St,se,O),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Yt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let nt=$.near,Mt=$.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),Z.near=R.near=w.near=nt,Z.far=R.far=w.far=Mt,(st!==Z.near||ht!==Z.far)&&(u.updateRenderState({depthNear:Z.near,depthFar:Z.far}),st=Z.near,ht=Z.far),Z.layers.mask=$.layers.mask|6,w.layers.mask=Z.layers.mask&3,R.layers.mask=Z.layers.mask&5;const Pt=$.parent,Rt=Z.cameras;Yt(Z,Pt);for(let bt=0;bt<Rt.length;bt++)Yt(Rt[bt],Pt);Rt.length===2?vt(Z,w,R):Z.projectionMatrix.copy(w.projectionMatrix),he($,Z,Pt)};function he($,nt,Mt){Mt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Op*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&M===null))return x},this.setFoveation=function($){x=$,S!==null&&(S.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function($){return v[$]};let Te=null;function B($,nt){if(_=nt.getViewerPose(p||h),T=nt,_!==null){const Mt=_.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Pt=!1;Mt.length!==Z.cameras.length&&(Z.cameras.length=0,Pt=!0);for(let oe=0;oe<Mt.length;oe++){const Xe=Mt[oe];let H=null;if(M!==null)H=M.getViewport(Xe);else{const Jt=m.getViewSubImage(S,Xe);H=Jt.viewport,oe===0&&(e.setRenderTargetTextures(D,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(D))}let le=V[oe];le===void 0&&(le=new Ti,le.layers.enable(oe),le.viewport=new sn,V[oe]=le),le.matrix.fromArray(Xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(H.x,H.y,H.width,H.height),oe===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Pt===!0&&Z.cameras.push(le)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&A){m=r.getBinding();const oe=m.getDepthInformation(Mt[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,u.renderState)}if(Rt&&Rt.includes("camera-access")&&A){e.state.unbindTexture(),m=r.getBinding();for(let oe=0;oe<Mt.length;oe++){const Xe=Mt[oe].camera;if(Xe){let H=v[Xe];H||(H=new Vv,v[Xe]=H);const le=m.getCameraImage(Xe);H.sourceTexture=le}}}}for(let Mt=0;Mt<P.length;Mt++){const Pt=N[Mt],Rt=P[Mt];Pt!==null&&Rt!==void 0&&Rt.update(Pt,nt,p||h)}Te&&Te($,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),T=null}const dt=new Yv;dt.setAnimationLoop(B),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const Ys=new ta,o2=new rn;function l2(o,e){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,Iv(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function u(y,v,L,U,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),m(y,v)):v.isMeshPhongMaterial?(f(y,v),_(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,D)):v.isMeshMatcapMaterial?(f(y,v),T(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),A(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?x(y,v,L,U):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ti&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ti&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const L=e.get(v),U=L.envMap,D=L.envMapRotation;U&&(y.envMap.value=U,Ys.copy(D),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),y.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(Ys)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function x(y,v,L,U){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*L,y.scale.value=U*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function _(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function m(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,L){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ti&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function A(y,v){const L=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function u2(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(L,U){const D=U.program;r.uniformBlockBinding(L,D)}function p(L,U){let D=u[L.id];D===void 0&&(T(L),D=_(L),u[L.id]=D,L.addEventListener("dispose",y));const P=U.program;r.updateUBOMapping(L,P);const N=e.render.frame;f[L.id]!==N&&(S(L),f[L.id]=N)}function _(L){const U=m();L.__bindingPointIndex=U;const D=o.createBuffer(),P=L.__size,N=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,P,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,D),D}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(L){const U=u[L.id],D=L.uniforms,P=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let N=0,z=D.length;N<z;N++){const X=Array.isArray(D[N])?D[N]:[D[N]];for(let w=0,R=X.length;w<R;w++){const V=X[w];if(M(V,N,w,P)===!0){const Z=V.__offset,st=Array.isArray(V.value)?V.value:[V.value];let ht=0;for(let ut=0;ut<st.length;ut++){const q=st[ut],ot=A(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Z+ht,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,ht),ht+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,U,D,P){const N=L.value,z=U+"_"+D;if(P[z]===void 0)return typeof N=="number"||typeof N=="boolean"?P[z]=N:P[z]=N.clone(),!0;{const X=P[z];if(typeof N=="number"||typeof N=="boolean"){if(X!==N)return P[z]=N,!0}else if(X.equals(N)===!1)return X.copy(N),!0}return!1}function T(L){const U=L.uniforms;let D=0;const P=16;for(let z=0,X=U.length;z<X;z++){const w=Array.isArray(U[z])?U[z]:[U[z]];for(let R=0,V=w.length;R<V;R++){const Z=w[R],st=Array.isArray(Z.value)?Z.value:[Z.value];for(let ht=0,ut=st.length;ht<ut;ht++){const q=st[ht],ot=A(q),Q=D%P,_t=Q%ot.boundary,vt=Q+_t;D+=_t,vt!==0&&P-vt<ot.storage&&(D+=P-vt),Z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=D,D+=ot.storage}}}const N=D%P;return N>0&&(D+=P-N),L.__size=D,L.__cache={},this}function A(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):fe("WebGLRenderer: Unsupported uniform value type.",L),U}function y(L){const U=L.target;U.removeEventListener("dispose",y);const D=h.indexOf(U.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[U.id]),delete u[U.id],delete f[U.id]}function v(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:x,update:p,dispose:v}}const c2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ma=null;function f2(){return Ma===null&&(Ma=new cE(c2,32,32,Xp,lo),Ma.minFilter=Ai,Ma.magFilter=Ai,Ma.wrapS=Ta,Ma.wrapT=Ta,Ma.generateMipmaps=!1,Ma.needsUpdate=!0),Ma}class h2{constructor(e={}){const{canvas:i=Pb(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Set([Yp,kp,Vp]),A=new Set([$i,Zs,pl,ml,Hp,Gp]),y=new Uint32Array(4),v=new Int32Array(4);let L=null,U=null;const D=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let z=!1;this._outputColorSpace=Ei;let X=0,w=0,R=null,V=-1,Z=null;const st=new sn,ht=new sn;let ut=null;const q=new Ce(0);let ot=0,Q=i.width,_t=i.height,vt=1,Yt=null,he=null;const Te=new sn(0,0,Q,_t),B=new sn(0,0,Q,_t);let dt=!1;const $=new jp;let nt=!1,Mt=!1;const Pt=new rn,Rt=new at,bt=new sn,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Xe(){return R===null?vt:1}let H=r;function le(C,j){return i.getContext(C,j)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",gt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),H===null){const j="webgl2";if(H=le(j,C),H===null)throw le(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Jt,te,Bt,Be,qt,se,O,E,et,xt,St,ct,Vt,Nt,Kt,Wt,yt,Ct,ee,$t,Ft,re,F,Lt;function wt(){Jt=new ST(H),Jt.init(),re=new n2(H,Jt),te=new fT(H,Jt,e,re),Bt=new t2(H,Jt),te.reversedDepthBuffer&&S&&Bt.buffers.depth.setReversed(!0),Be=new bT(H),qt=new GA,se=new e2(H,Jt,Bt,qt,te,re,Be),O=new dT(N),E=new vT(N),et=new RE(H),F=new uT(H,et),xt=new yT(H,et,Be,F),St=new TT(H,xt,et,Be),ee=new ET(H,te,se),Wt=new hT(qt),ct=new HA(N,O,E,Jt,te,F,Wt),Vt=new l2(N,qt),Nt=new XA,Kt=new ZA(Jt),Ct=new lT(N,O,E,Bt,St,M,x),yt=new JA(N,St,te),Lt=new u2(H,Be,te,Bt),$t=new cT(H,Jt,Be),Ft=new MT(H,Jt,Be),Be.programs=ct.programs,N.capabilities=te,N.extensions=Jt,N.properties=qt,N.renderLists=Nt,N.shadowMap=yt,N.state=Bt,N.info=Be}wt();const Dt=new r2(N,H);this.xr=Dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(Q,_t,!1))},this.getSize=function(C){return C.set(Q,_t)},this.setSize=function(C,j,rt=!0){if(Dt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,_t=j,i.width=Math.floor(C*vt),i.height=Math.floor(j*vt),rt===!0&&(i.style.width=C+"px",i.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Q*vt,_t*vt).floor()},this.setDrawingBufferSize=function(C,j,rt){Q=C,_t=j,vt=rt,i.width=Math.floor(C*rt),i.height=Math.floor(j*rt),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,j,rt,lt){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,j,rt,lt),Bt.viewport(st.copy(Te).multiplyScalar(vt).round())},this.getScissor=function(C){return C.copy(B)},this.setScissor=function(C,j,rt,lt){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,j,rt,lt),Bt.scissor(ht.copy(B).multiplyScalar(vt).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){Bt.setScissorTest(dt=C)},this.setOpaqueSort=function(C){Yt=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,rt=!0){let lt=0;if(C){let K=!1;if(R!==null){const Tt=R.texture.format;K=T.has(Tt)}if(K){const Tt=R.texture.type,At=A.has(Tt),Ot=Ct.getClearColor(),It=Ct.getClearAlpha(),ne=Ot.r,ae=Ot.g,Qt=Ot.b;At?(y[0]=ne,y[1]=ae,y[2]=Qt,y[3]=It,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=ne,v[1]=ae,v[2]=Qt,v[3]=It,H.clearBufferiv(H.COLOR,0,v))}else lt|=H.COLOR_BUFFER_BIT}j&&(lt|=H.DEPTH_BUFFER_BIT),rt&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",gt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Ct.dispose(),Nt.dispose(),Kt.dispose(),qt.dispose(),O.dispose(),E.dispose(),St.dispose(),F.dispose(),Lt.dispose(),ct.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Ml),Dt.removeEventListener("sessionend",bl),ea.stop()};function Et(C){C.preventDefault(),S_("WebGLRenderer: Context Lost."),z=!0}function gt(){S_("WebGLRenderer: Context Restored."),z=!1;const C=Be.autoReset,j=yt.enabled,rt=yt.autoUpdate,lt=yt.needsUpdate,K=yt.type;wt(),Be.autoReset=C,yt.enabled=j,yt.autoUpdate=rt,yt.needsUpdate=lt,yt.type=K}function Xt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const j=C.target;j.removeEventListener("dispose",ue),We(j)}function We(C){De(C),qt.remove(C)}function De(C){const j=qt.get(C).programs;j!==void 0&&(j.forEach(function(rt){ct.releaseProgram(rt)}),C.isShaderMaterial&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,rt,lt,K,Tt){j===null&&(j=Gt);const At=K.isMesh&&K.matrixWorld.determinant()<0,Ot=Tl(C,j,rt,lt,K);Bt.setMaterial(lt,At);let It=rt.index,ne=1;if(lt.wireframe===!0){if(It=xt.getWireframeAttribute(rt),It===void 0)return;ne=2}const ae=rt.drawRange,Qt=rt.attributes.position;let ve=ae.start*ne,Ue=(ae.start+ae.count)*ne;Tt!==null&&(ve=Math.max(ve,Tt.start*ne),Ue=Math.min(Ue,(Tt.start+Tt.count)*ne)),It!==null?(ve=Math.max(ve,0),Ue=Math.min(Ue,It.count)):Qt!=null&&(ve=Math.max(ve,0),Ue=Math.min(Ue,Qt.count));const je=Ue-ve;if(je<0||je===1/0)return;F.setup(K,lt,Ot,rt,It);let Ze,we=$t;if(It!==null&&(Ze=et.get(It),we=Ft,we.setIndex(Ze)),K.isMesh)lt.wireframe===!0?(Bt.setLineWidth(lt.wireframeLinewidth*Xe()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if(K.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),Bt.setLineWidth(jt*Xe()),K.isLineSegments?we.setMode(H.LINES):K.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else K.isPoints?we.setMode(H.POINTS):K.isSprite&&we.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)_l("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))we.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,Fe=K._multiDrawCounts,Se=K._multiDrawCount,Le=It?et.get(It).bytesPerElement:1,na=qt.get(lt).currentProgram.getUniforms();for(let Pn=0;Pn<Se;Pn++)na.setValue(H,"_gl_DrawID",Pn),we.render(jt[Pn]/Le,Fe[Pn])}else if(K.isInstancedMesh)we.renderInstances(ve,je,K.count);else if(rt.isInstancedBufferGeometry){const jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Fe=Math.min(rt.instanceCount,jt);we.renderInstances(ve,je,Fe)}else we.render(ve,je)};function $e(C,j,rt){C.transparent===!0&&C.side===Ea&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Bi(C,j,rt),C.side=ms,C.needsUpdate=!0,Bi(C,j,rt),C.side=Ea):Bi(C,j,rt)}this.compile=function(C,j,rt=null){rt===null&&(rt=C),U=Kt.get(rt),U.init(j),P.push(U),rt.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),C!==rt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),U.setupLights();const lt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let At=0;At<Tt.length;At++){const Ot=Tt[At];$e(Ot,rt,K),lt.add(Ot)}else $e(Tt,rt,K),lt.add(Tt)}),U=P.pop(),lt},this.compileAsync=function(C,j,rt=null){const lt=this.compile(C,j,rt);return new Promise(K=>{function Tt(){if(lt.forEach(function(At){qt.get(At).currentProgram.isReady()&&lt.delete(At)}),lt.size===0){K(C);return}setTimeout(Tt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let cn=null;function Fn(C){cn&&cn(C)}function Ml(){ea.stop()}function bl(){ea.start()}const ea=new Yv;ea.setAnimationLoop(Fn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(C){cn=C,Dt.setAnimationLoop(C),C===null?ea.stop():ea.start()},Dt.addEventListener("sessionstart",Ml),Dt.addEventListener("sessionend",bl),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(j),j=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,j,R),U=Kt.get(C,P.length),U.init(j),P.push(U),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(Pt,Qi,j.reversedDepth),Mt=this.localClippingEnabled,nt=Wt.init(this.clippingPlanes,Mt),L=Nt.get(C,D.length),L.init(),D.push(L),Dt.enabled===!0&&Dt.isPresenting===!0){const Tt=N.xr.getDepthSensingMesh();Tt!==null&&Ua(Tt,j,-1/0,N.sortObjects)}Ua(C,j,0,N.sortObjects),L.finish(),N.sortObjects===!0&&L.sort(Yt,he),oe=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,oe&&Ct.addToRenderList(L,C),this.info.render.frame++,nt===!0&&Wt.beginShadows();const rt=U.state.shadowsArray;yt.render(rt,C,j),nt===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=L.opaque,K=L.transmissive;if(U.setupLights(),j.isArrayCamera){const Tt=j.cameras;if(K.length>0)for(let At=0,Ot=Tt.length;At<Ot;At++){const It=Tt[At];gs(lt,K,C,It)}oe&&Ct.render(C);for(let At=0,Ot=Tt.length;At<Ot;At++){const It=Tt[At];xs(L,C,It,It.viewport)}}else K.length>0&&gs(lt,K,C,j),oe&&Ct.render(C),xs(L,C,j);R!==null&&w===0&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(N,C,j),F.resetDefaultState(),V=-1,Z=null,P.pop(),P.length>0?(U=P[P.length-1],nt===!0&&Wt.setGlobalState(N.clippingPlanes,U.state.camera)):U=null,D.pop(),D.length>0?L=D[D.length-1]:L=null};function Ua(C,j,rt,lt){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)U.pushLight(C),C.castShadow&&U.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){lt&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const At=St.update(C),Ot=C.material;Ot.visible&&L.push(C,At,Ot,rt,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const At=St.update(C),Ot=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),bt.copy(At.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ot)){const It=At.groups;for(let ne=0,ae=It.length;ne<ae;ne++){const Qt=It[ne],ve=Ot[Qt.materialIndex];ve&&ve.visible&&L.push(C,At,ve,rt,bt.z,Qt)}}else Ot.visible&&L.push(C,At,Ot,rt,bt.z,null)}}const Tt=C.children;for(let At=0,Ot=Tt.length;At<Ot;At++)Ua(Tt[At],j,rt,lt)}function xs(C,j,rt,lt){const{opaque:K,transmissive:Tt,transparent:At}=C;U.setupLightsView(rt),nt===!0&&Wt.setGlobalState(N.clippingPlanes,rt),lt&&Bt.viewport(st.copy(lt)),K.length>0&&di(K,j,rt),Tt.length>0&&di(Tt,j,rt),At.length>0&&di(At,j,rt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function gs(C,j,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[lt.id]===void 0&&(U.state.transmissionRenderTarget[lt.id]=new Qs(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?lo:$i,minFilter:js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Tt=U.state.transmissionRenderTarget[lt.id],At=lt.viewport||st;Tt.setSize(At.z*N.transmissionResolutionScale,At.w*N.transmissionResolutionScale);const Ot=N.getRenderTarget(),It=N.getActiveCubeFace(),ne=N.getActiveMipmapLevel();N.setRenderTarget(Tt),N.getClearColor(q),ot=N.getClearAlpha(),ot<1&&N.setClearColor(16777215,.5),N.clear(),oe&&Ct.render(rt);const ae=N.toneMapping;N.toneMapping=ps;const Qt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),U.setupLightsView(lt),nt===!0&&Wt.setGlobalState(N.clippingPlanes,lt),di(C,rt,lt),se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ue=0,je=j.length;Ue<je;Ue++){const Ze=j[Ue],{object:we,geometry:jt,material:Fe,group:Se}=Ze;if(Fe.side===Ea&&we.layers.test(lt.layers)){const Le=Fe.side;Fe.side=ti,Fe.needsUpdate=!0,_s(we,rt,lt,jt,Fe,Se),Fe.side=Le,Fe.needsUpdate=!0,ve=!0}}ve===!0&&(se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt))}N.setRenderTarget(Ot,It,ne),N.setClearColor(q,ot),Qt!==void 0&&(lt.viewport=Qt),N.toneMapping=ae}function di(C,j,rt){const lt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Tt=C.length;K<Tt;K++){const At=C[K],{object:Ot,geometry:It,group:ne}=At;let ae=At.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Ot.layers.test(rt.layers)&&_s(Ot,j,rt,It,ae,ne)}}function _s(C,j,rt,lt,K,Tt){C.onBeforeRender(N,j,rt,lt,K,Tt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(N,j,rt,lt,C,Tt),K.transparent===!0&&K.side===Ea&&K.forceSinglePass===!1?(K.side=ti,K.needsUpdate=!0,N.renderBufferDirect(rt,j,lt,K,C,Tt),K.side=ms,K.needsUpdate=!0,N.renderBufferDirect(rt,j,lt,K,C,Tt),K.side=Ea):N.renderBufferDirect(rt,j,lt,K,C,Tt),C.onAfterRender(N,j,rt,lt,K,Tt)}function Bi(C,j,rt){j.isScene!==!0&&(j=Gt);const lt=qt.get(C),K=U.state.lights,Tt=U.state.shadowsArray,At=K.state.version,Ot=ct.getParameters(C,K.state,Tt,j,rt),It=ct.getProgramCacheKey(Ot);let ne=lt.programs;lt.environment=C.isMeshStandardMaterial?j.environment:null,lt.fog=j.fog,lt.envMap=(C.isMeshStandardMaterial?E:O).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",ue),ne=new Map,lt.programs=ne);let ae=ne.get(It);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===At)return El(C,Ot),ae}else Ot.uniforms=ct.getUniforms(C),C.onBeforeCompile(Ot,N),ae=ct.acquireProgram(Ot,It),ne.set(It,ae),lt.uniforms=Ot.uniforms;const Qt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=Wt.uniform),El(C,Ot),lt.needsLights=vs(C),lt.lightsStateVersion=At,lt.needsLights&&(Qt.ambientLightColor.value=K.state.ambient,Qt.lightProbe.value=K.state.probe,Qt.directionalLights.value=K.state.directional,Qt.directionalLightShadows.value=K.state.directionalShadow,Qt.spotLights.value=K.state.spot,Qt.spotLightShadows.value=K.state.spotShadow,Qt.rectAreaLights.value=K.state.rectArea,Qt.ltc_1.value=K.state.rectAreaLTC1,Qt.ltc_2.value=K.state.rectAreaLTC2,Qt.pointLights.value=K.state.point,Qt.pointLightShadows.value=K.state.pointShadow,Qt.hemisphereLights.value=K.state.hemi,Qt.directionalShadowMap.value=K.state.directionalShadowMap,Qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qt.spotShadowMap.value=K.state.spotShadowMap,Qt.spotLightMatrix.value=K.state.spotLightMatrix,Qt.spotLightMap.value=K.state.spotLightMap,Qt.pointShadowMap.value=K.state.pointShadowMap,Qt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function ho(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=bc.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function El(C,j){const rt=qt.get(C);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Tl(C,j,rt,lt,K){j.isScene!==!0&&(j=Gt),se.resetTextureUnits();const Tt=j.fog,At=lt.isMeshStandardMaterial?j.environment:null,Ot=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ro,It=(lt.isMeshStandardMaterial?E:O).get(lt.envMap||At),ne=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!rt.morphAttributes.position,ve=!!rt.morphAttributes.normal,Ue=!!rt.morphAttributes.color;let je=ps;lt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(je=N.toneMapping);const Ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,we=Ze!==void 0?Ze.length:0,jt=qt.get(lt),Fe=U.state.lights;if(nt===!0&&(Mt===!0||C!==Z)){const Mn=C===Z&&lt.id===V;Wt.setState(lt,C,Mn)}let Se=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Fe.state.version||jt.outputColorSpace!==Ot||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==It||lt.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Wt.numPlanes||jt.numIntersection!==Wt.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==ve||jt.morphColors!==Ue||jt.toneMapping!==je||jt.morphTargetsCount!==we)&&(Se=!0):(Se=!0,jt.__version=lt.version);let Le=jt.currentProgram;Se===!0&&(Le=Bi(lt,j,K));let na=!1,Pn=!1,Na=!1;const Pe=Le.getUniforms(),on=jt.uniforms;if(Bt.useProgram(Le.program)&&(na=!0,Pn=!0,Na=!0),lt.id!==V&&(V=lt.id,Pn=!0),na||Z!==C){Bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",C.projectionMatrix),Pe.setValue(H,"viewMatrix",C.matrixWorldInverse);const Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,Rt.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,Pn=!0,Na=!0)}if(K.isSkinnedMesh){Pe.setOptional(H,K,"bindMatrix"),Pe.setOptional(H,K,"bindMatrixInverse");const Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pe.setValue(H,"boneTexture",Mn.boneTexture,se))}K.isBatchedMesh&&(Pe.setOptional(H,K,"batchingTexture"),Pe.setValue(H,"batchingTexture",K._matricesTexture,se),Pe.setOptional(H,K,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",K._indirectTexture,se),Pe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",K._colorsTexture,se));const qn=rt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ee.update(K,rt,Le),(Pn||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Pe.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=f2()),Pn&&(Pe.setValue(H,"toneMappingExposure",N.toneMappingExposure),jt.needsLights&&po(on,Na),Tt&&lt.fog===!0&&Vt.refreshFogUniforms(on,Tt),Vt.refreshMaterialUniforms(on,lt,vt,_t,U.state.transmissionRenderTarget[C.id]),bc.upload(H,ho(jt),on,se)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(bc.upload(H,ho(jt),on,se),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(H,"center",K.center),Pe.setValue(H,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(H,"normalMatrix",K.normalMatrix),Pe.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Mn=lt.uniformsGroups;for(let Cn=0,mo=Mn.length;Cn<mo;Cn++){const ge=Mn[Cn];Lt.update(ge,Le),Lt.bind(ge,Le)}}return Le}function po(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function vs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,j,rt){const lt=qt.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=j,qt.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const rt=qt.get(C);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const Ic=H.createFramebuffer();this.setRenderTarget=function(C,j=0,rt=0){R=C,X=j,w=rt;let lt=!0,K=null,Tt=!1,At=!1;if(C){const It=qt.get(C);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(It.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(It.__hasExternalTextures)se.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Qt=C.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(C.width!==Qt.image.width||C.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}const ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(At=!0);const ae=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[j])?K=ae[j][rt]:K=ae[j],Tt=!0):C.samples>0&&se.useMultisampledRTT(C)===!1?K=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?K=ae[rt]:K=ae,st.copy(C.viewport),ht.copy(C.scissor),ut=C.scissorTest}else st.copy(Te).multiplyScalar(vt).floor(),ht.copy(B).multiplyScalar(vt).floor(),ut=dt;if(rt!==0&&(K=Ic),Bt.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Bt.drawBuffers(C,K),Bt.viewport(st),Bt.scissor(ht),Bt.setScissorTest(ut),Tt){const It=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,It.__webglTexture,rt)}else if(At){const It=j;for(let ne=0;ne<C.textures.length;ne++){const ae=qt.get(C.textures[ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ne,ae.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){const It=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,rt)}V=-1},this.readRenderTargetPixels=function(C,j,rt,lt,K,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){Bt.bindFramebuffer(H.FRAMEBUFFER,It);try{const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Qt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),Tt))}finally{const ne=R!==null?qt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,j,rt,lt,K,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K){Bt.bindFramebuffer(H.FRAMEBUFFER,It);const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),0);const Ue=R!==null?qt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,Ue);const je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await zb(H,je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.deleteBuffer(ve),H.deleteSync(je),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,rt=0){const lt=Math.pow(2,-rt),K=Math.floor(C.image.width*lt),Tt=Math.floor(C.image.height*lt),At=j!==null?j.x:0,Ot=j!==null?j.y:0;se.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,rt,0,0,At,Ot,K,Tt),Bt.unbindTexture()};const Al=H.createFramebuffer(),Rl=H.createFramebuffer();this.copyTextureToTexture=function(C,j,rt=null,lt=null,K=0,Tt=null){Tt===null&&(K!==0?(_l("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=K,K=0):Tt=0);let At,Ot,It,ne,ae,Qt,ve,Ue,je;const Ze=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(rt!==null)At=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,It=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,ae=rt.min.y,Qt=rt.isBox3?rt.min.z:0;else{const qn=Math.pow(2,-K);At=Math.floor(Ze.width*qn),Ot=Math.floor(Ze.height*qn),C.isDataArrayTexture?It=Ze.depth:C.isData3DTexture?It=Math.floor(Ze.depth*qn):It=1,ne=0,ae=0,Qt=0}lt!==null?(ve=lt.x,Ue=lt.y,je=lt.z):(ve=0,Ue=0,je=0);const we=re.convert(j.format),jt=re.convert(j.type);let Fe;j.isData3DTexture?(se.setTexture3D(j,0),Fe=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(se.setTexture2DArray(j,0),Fe=H.TEXTURE_2D_ARRAY):(se.setTexture2D(j,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Se=H.getParameter(H.UNPACK_ROW_LENGTH),Le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),na=H.getParameter(H.UNPACK_SKIP_PIXELS),Pn=H.getParameter(H.UNPACK_SKIP_ROWS),Na=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ne),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qt);const Pe=C.isDataArrayTexture||C.isData3DTexture,on=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const qn=qt.get(C),Mn=qt.get(j),Cn=qt.get(qn.__renderTarget),mo=qt.get(Mn.__renderTarget);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let ge=0;ge<It;ge++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,K,Qt+ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,Tt,je+ge)),H.blitFramebuffer(ne,ae,At,Ot,ve,Ue,At,Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||qt.has(C)){const qn=qt.get(C),Mn=qt.get(j);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Al),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rl);for(let Cn=0;Cn<It;Cn++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qn.__webglTexture,K,Qt+Cn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qn.__webglTexture,K),on?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,Tt,je+Cn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,Tt),K!==0?H.blitFramebuffer(ne,ae,At,Ot,ve,Ue,At,Ot,H.COLOR_BUFFER_BIT,H.NEAREST):on?H.copyTexSubImage3D(Fe,Tt,ve,Ue,je+Cn,ne,ae,At,Ot):H.copyTexSubImage2D(Fe,Tt,ve,Ue,ne,ae,At,Ot);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,we,jt,Ze.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,we,Ze.data):H.texSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,we,jt,Ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,At,Ot,we,jt,Ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,Ze.width,Ze.height,we,Ze.data):H.texSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,At,Ot,we,jt,Ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,Se),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,na),H.pixelStorei(H.UNPACK_SKIP_ROWS,Pn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Na),Tt===0&&j.generateMipmaps&&H.generateMipmap(Fe),Bt.unbindTexture()},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),Bt.unbindTexture()},this.resetState=function(){X=0,w=0,R=null,Bt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const pv={type:"change"},Kp={type:"start"},Kv={type:"end"},xc=new Wp,mv=new fs,d2=Math.cos(70*Bb.DEG2RAD),vn=new at,$n=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yd=1e-6;class p2 extends TE{constructor(e,i=null){super(e,i),this.state=qe.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Jr.ROTATE,TWO:Jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new Ks,this._lastTargetPosition=new at,this._quat=new Ks().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new X_,this._sphericalDelta=new X_,this._scale=1,this._panOffset=new at,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new at,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x2.bind(this),this._onPointerDown=m2.bind(this),this._onPointerUp=g2.bind(this),this._onContextMenu=E2.bind(this),this._onMouseWheel=S2.bind(this),this._onKeyDown=y2.bind(this),this._onTouchStart=M2.bind(this),this._onTouchMove=b2.bind(this),this._onMouseDown=_2.bind(this),this._onMouseMove=v2.bind(this),this._interceptControlDown=T2.bind(this),this._interceptControlUp=A2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pv),this.update(),this.state=qe.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),u<-Math.PI?u+=$n:u>Math.PI&&(u-=$n),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const p=new at(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<d2?this.object.lookAt(this.target):(mv.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(mv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Yd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yd||this._lastTargetPosition.distanceToSquared(this.target)>Yd?(this.dispatchEvent(pv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;vn.copy(u).sub(this.target);let f=vn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new de,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function m2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function x2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function g2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kv),this.state=qe.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function _2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=qe.DOLLY;break;case to.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}break;case to.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Kp)}function v2(o){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function S2(o){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(o.preventDefault(),this.dispatchEvent(Kp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Kv))}function y2(o){this.enabled!==!1&&this._handleKeyDown(o)}function M2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=qe.TOUCH_ROTATE;break;case Jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case Jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=qe.TOUCH_DOLLY_PAN;break;case Jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Kp)}function b2(o){switch(this._trackPointer(o),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=qe.NONE}}function E2(o){this.enabled!==!1&&o.preventDefault()}function T2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let zp=()=>{};function Qv(){zp(),zp=()=>{}}function R2(o,e,i){Qv();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},u=new uE;u.background=new Ce(3423568);const f=new Ti(42,9/16,.1,100);let h;try{h=new h2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new p2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,u.add(new vE(16777215,6713472,2.1));const x=new ME(16777215,2);x.position.set(4,7,5),u.add(x);const p=(v,L,U,D,P,N=u)=>{const z=new wa(v,new xE({color:L}));return z.position.set(U,D,P),N.add(z),z};p(new yl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,u.add(new EE(20,20,8884643,6712957));function _(v){const L=new hl;u.add(L),p(new wc(.25,.65,4,8),v,0,1.03,0,L),p(new Zp(.24,16,12),v,0,1.72,0,L);for(const U of[-.14,.14])p(new wc(.095,.48,4,8),v,U,.37,0,L);return p(new co(.12,.09,.1),2435382,0,1.72,.22,L),L}const m=_(8829413),S=_(14984842);p(new Dc(.65,.65,.1,32),9205348,0,.85,0),p(new Dc(.08,.12,.8,16),7234397,0,.4,0);function M(v=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),v){const L=r.angle*Math.PI/180,U=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(L)*U,r.height,Math.cos(L)*U),d.target.set(0,1,0),d.update()}}M();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[v,L,U,D,P]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const N=document.createElement("label");N.textContent=L+" ";const z=document.createElement("span");z.textContent=r[v],N.append(z);const X=document.createElement("input");X.type="range",X.min=U,X.max=D,X.step=P,X.value=r[v],X.addEventListener("input",()=>{r[v]=Number(X.value),z.textContent=X.value,M(!["a","az","b","bz"].includes(v)),i()}),N.append(X),T.append(N)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(u,f)}y(),zp=()=>{cancelAnimationFrame(A),d.dispose(),u.traverse(v=>{v.geometry?.dispose(),v.material&&v.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const C2="https://www.googleapis.com/auth/drive.readonly",Uc="https://www.googleapis.com/drive/v3/files",qd={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function Nc(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function gc(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",u=await(await Nc(o,Uc+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(u.files.length!==1||u.nextPageToken)throw new Error("Expected one "+i+" in folder");return u.files[0].id}function xv({token:o,id:e,video:i=!1}){const[r,u]=xn.useState(""),[f,h]=xn.useState("");return xn.useEffect(()=>{let d=!0,x="";return u(""),h(""),e&&Nc(o,Uc+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(x=URL.createObjectURL(p),u(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?ft.createElement("small",null,f):r?i?ft.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):ft.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):ft.createElement("small",null,"Loading media…"):ft.createElement("small",null,"Drive backup pending")}function w2({onEditor:o}){const[e,i]=xn.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,u]=xn.useState(""),[f,h]=xn.useState(""),[d,x]=xn.useState(null),[p,_]=xn.useState(""),[m,S]=xn.useState(!1),[M,T]=xn.useState(!1),A=xn.useRef(void 0);xn.useEffect(()=>{const U=document.createElement("script");return U.src="https://accounts.google.com/gsi/client",U.async=!0,U.onload=()=>S(!0),U.onerror=()=>_("Google Identity Services failed to load"),document.head.appendChild(U),()=>{U.remove(),window.clearTimeout(A.current)}},[]);function y(){window.clearTimeout(A.current),h(""),x(null)}function v(){_(""),y();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:C2,callback:D=>{if(D.error||!D.access_token){_(D.error||"Authorization failed");return}h(D.access_token),A.current=window.setTimeout(()=>{y(),_("Session expired; reconnect Google Drive")},Math.max(0,(Number(D.expires_in)||3600)-30)*1e3)},error_callback:()=>_("Google authorization cancelled or failed")}).requestAccessToken({prompt:"consent"})}catch(U){_(String(U))}}async function L(){T(!0),x(null),_("");try{const U=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if((await(await Nc(f,Uc+"/"+encodeURIComponent(U)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");const P=await gc(f,U,"SER001"),N=await gc(f,P,"episodes"),z=await gc(f,N,"EP001"),X=await gc(f,z,"episode.json"),w=await(await Nc(f,Uc+"/"+X+"?alt=media")).json();if(!Array.isArray(w.scenes)||!Array.isArray(w.asset_refs)||typeof w.title!="string")throw new Error("Invalid episode manifest");x(w)}catch(U){_(String(U))}finally{T(!1)}}return ft.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},ft.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},ft.createElement("strong",null,"JKAI020 · Animation Studio"),ft.createElement("button",{onClick:o},"Local 3D sandbox")),ft.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},ft.createElement("h1",null,"Google Drive Studio"),ft.createElement("div",{style:qd},f?ft.createElement(ft.Fragment,null,ft.createElement("label",null,"Animation Studio folder URL or ID",ft.createElement("input",{value:r,onChange:U=>{u(U.target.value),x(null)}})),ft.createElement("button",{disabled:M||!r.trim(),onClick:L},M?"Loading…":"Load / refresh production")," ",ft.createElement("button",{onClick:()=>{window.google.accounts.oauth2.revoke(f,()=>{}),y()}},"Disconnect")):ft.createElement(ft.Fragment,null,ft.createElement("label",null,"Google OAuth client ID",ft.createElement("input",{value:e,onChange:U=>i(U.target.value),placeholder:"…apps.googleusercontent.com"})),ft.createElement("button",{disabled:!m||!e.trim(),onClick:v},"Connect Google Drive")),ft.createElement("p",null,"Read-only Drive access. No production data bundled with this website."),p&&ft.createElement("p",{role:"alert"},p)),f&&d&&ft.createElement(ft.Fragment,null,ft.createElement("h1",null,d.title),ft.createElement("p",null,d.series_id," / ",d.episode_id," · ",d.duration_sec,"s · ",d.aspect_ratio," · ",d.status),ft.createElement("h2",null,"Characters"),ft.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},d.asset_refs.map(U=>ft.createElement("article",{key:U.id,style:qd},ft.createElement("h3",null,U.id),ft.createElement(xv,{token:f,id:U.file_id}),ft.createElement("p",null,U.description)))),ft.createElement("h2",null,"Scenes"),ft.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},d.scenes.map(U=>ft.createElement("article",{key:U.scene_id,style:qd},ft.createElement("h3",null,U.scene_id),ft.createElement(xv,{token:f,id:U.generation?.output_file_id||null,video:!0}),ft.createElement("p",null,U.action),ft.createElement("p",null,U.duration_sec,"s · ",U.status),ft.createElement("p",null,U.previz?"Previz registered":"Previz missing")))))))}const D2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function U2({shot:o,onSave:e,identity:i}){const r=xn.useRef(null),u=xn.useRef({shot:o,onSave:e});return u.current={shot:o,onSave:e},xn.useEffect(()=>{const f=structuredClone(u.current.shot);return R2(r.current,f,()=>{f.blocking&&u.current.onSave({...f.blocking})}),Qv},[i,o.camera]),ft.createElement("div",{className:"panel"},ft.createElement("div",{className:"row"},ft.createElement("h2",null,"Previz Monitor"),ft.createElement("small",null,"9:16 · ",o.camera)),ft.createElement("div",{className:"preview"},ft.createElement("div",{ref:r,style:{lineHeight:0}})),ft.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function N2(){const{project:o,ei:e,si:i,hi:r,edit:u,select:f}=WM(),[h,d]=xn.useState(!0),[x,p]=xn.useState("Previz"),[_,m]=xn.useState(!0),[S,M]=xn.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],v=D=>u(P=>Object.assign(P.episodes[e].scenes[i].shots[r],D));function L(D){const P=prompt("Name")?.trim();P&&(u(N=>{const z=N.episodes[e],X=z.scenes[i];D==="episode"&&N.episodes.push({name:P,script:"",scenes:[{name:"SC01",shots:[$r()]}]}),D==="scene"&&z.scenes.push({name:P,shots:[$r()]}),D==="shot"&&X.shots.push($r(P)),D==="asset"&&N.assets.push({name:P,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,A.shots.length))}function U(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),P=document.createElement("a");P.href=D,P.download="jkai020-project.json",P.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?ft.createElement(w2,{onEditor:()=>d(!1)}):ft.createElement(ft.Fragment,null,ft.createElement("header",null,ft.createElement("div",null,ft.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!_)},"☰"),ft.createElement("strong",null,"JKAI020"),ft.createElement("small",null,"AI Animation Studio")),ft.createElement("div",null,ft.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),ft.createElement("span",{className:"status"},"REACT PREVIEW")," ",ft.createElement("button",{onClick:()=>M(!S)},"Inspector"))),ft.createElement("div",{className:"layout "+(_?"":"no-left ")+(S?"":"no-right")},_&&ft.createElement("aside",{className:"left"},ft.createElement("h2",null,"Production"),ft.createElement("label",null,"Series",ft.createElement("input",{value:o.series,onChange:D=>u(P=>{P.series=D.target.value})})),ft.createElement("div",{className:"tree"},ft.createElement("h3",null,"Episodes"),o.episodes.map((D,P)=>ft.createElement("button",{key:P,className:e===P?"active":"",onClick:()=>f(P,0,0)},D.name)),ft.createElement("button",{onClick:()=>L("episode")},"＋ Episode"),ft.createElement("h3",null,"Scenes"),T.scenes.map((D,P)=>ft.createElement("button",{key:P,className:"scene "+(i===P?"active":""),onClick:()=>f(e,P,0)},D.name)),ft.createElement("button",{onClick:()=>L("scene")},"＋ Scene"),ft.createElement("h3",null,"Shots"),A.shots.map((D,P)=>ft.createElement("button",{key:P,className:"shot "+(r===P?"active":""),onClick:()=>f(e,i,P)},D.name)),ft.createElement("button",{onClick:()=>L("shot")},"＋ Shot"))),ft.createElement("main",null,ft.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),ft.createElement("h1",null,y.name),ft.createElement("nav",null,D2.map(D=>ft.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>p(D)},D))),x==="Story"?ft.createElement("div",{className:"panel"},ft.createElement("h2",null,"Episode Script"),ft.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>u(P=>{P.episodes[e].script=D.target.value})})):x==="Assets"?ft.createElement("div",{className:"panel"},ft.createElement("div",{className:"row"},ft.createElement("h2",null,"Asset Library"),ft.createElement("button",{onClick:()=>L("asset")},"＋ Asset")),ft.createElement("div",{className:"cards"},o.assets.map((D,P)=>ft.createElement("div",{className:"card",key:P},ft.createElement("small",null,D.type),ft.createElement("p",null,D.name))))):x==="Previz"?ft.createElement(ft.Fragment,null,ft.createElement(U2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>v({blocking:D})}),ft.createElement("div",{className:"panel"},ft.createElement("div",{className:"row"},ft.createElement("h2",null,"Scene Timeline"),ft.createElement("small",null,A.shots.reduce((D,P)=>D+P.duration,0)," sec")),ft.createElement("div",{className:"timeline"},A.shots.map((D,P)=>ft.createElement("button",{key:P,className:r===P?"active":"",onClick:()=>f(e,i,P)},D.name,ft.createElement("small",null,D.duration," sec")))))):ft.createElement("div",{className:"panel"},ft.createElement("h2",null,x," Studio"),ft.createElement("p",{className:"notice"},"연동 예정"))),S&&ft.createElement("aside",{className:"right"},ft.createElement("h2",null,"Shot Inspector"),ft.createElement("label",null,"Shot name",ft.createElement("input",{value:y.name,onChange:D=>v({name:D.target.value})})),ft.createElement("label",null,"Duration (sec)",ft.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>v({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),ft.createElement("label",null,"Camera",ft.createElement("select",{value:y.camera,onChange:D=>v({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>ft.createElement("option",{key:D},D)))),ft.createElement("label",null,"Direction",ft.createElement("textarea",{value:y.direction,onChange:D=>v({direction:D.target.value})})),ft.createElement("label",null,"Status",ft.createElement("select",{value:y.status,onChange:D=>v({status:D.target.value})},["Draft","Review","Approved"].map(D=>ft.createElement("option",{key:D},D)))),ft.createElement("h3",null,"Storage"),ft.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),ft.createElement("button",{onClick:U},"Export project JSON"))))}HM.createRoot(document.getElementById("root")).render(ft.createElement(N2,null));
