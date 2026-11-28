(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function Fb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},he={};var r_;function Hb(){if(r_)return he;r_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=b&&B[b]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,_={};function P(B,mt,$){this.props=B,this.context=mt,this.refs=_,this.updater=$||A}P.prototype.isReactComponent={},P.prototype.setState=function(B,mt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,mt,"setState")},P.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=P.prototype;function D(B,mt,$){this.props=B,this.context=mt,this.refs=_,this.updater=$||A}var z=D.prototype=new N;z.constructor=D,y(z,P.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function O(){}var k={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function R(B,mt,$){var st=$.ref;return{$$typeof:o,type:B,key:mt,ref:st!==void 0?st:null,props:$}}function G(B,mt){return R(B.type,mt,B.props)}function X(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ct(B){var mt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return mt[$]})}var xt=/\/+/g;function at(B,mt){return typeof B=="object"&&B!==null&&B.key!=null?ct(""+B.key):mt.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(O,O):(B.status="pending",B.then(function(mt){B.status==="pending"&&(B.status="fulfilled",B.value=mt)},function(mt){B.status==="pending"&&(B.status="rejected",B.reason=mt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function rt(B,mt,$,st,Et){var Bt=typeof B;(Bt==="undefined"||Bt==="boolean")&&(B=null);var Dt=!1;if(B===null)Dt=!0;else switch(Bt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(B.$$typeof){case o:case e:Dt=!0;break;case v:return Dt=B._init,rt(Dt(B._payload),mt,$,st,Et)}}if(Dt)return Et=Et(B),Dt=st===""?"."+at(B,0):st,L(Et)?($="",Dt!=null&&($=Dt.replace(xt,"$&/")+"/"),rt(Et,mt,$,"",function(oe){return oe})):Et!=null&&(X(Et)&&(Et=G(Et,$+(Et.key==null||B&&B.key===Et.key?"":(""+Et.key).replace(xt,"$&/")+"/")+Dt)),mt.push(Et)),1;Dt=0;var At=st===""?".":st+":";if(L(B))for(var jt=0;jt<B.length;jt++)st=B[jt],Bt=At+at(st,jt),Dt+=rt(st,mt,$,Bt,Et);else if(jt=T(B),typeof jt=="function")for(B=jt.call(B),jt=0;!(st=B.next()).done;)st=st.value,Bt=At+at(st,jt++),Dt+=rt(st,mt,$,Bt,Et);else if(Bt==="object"){if(typeof B.then=="function")return rt(Y(B),mt,$,st,Et);throw mt=String(B),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function tt(B,mt,$){if(B==null)return B;var st=[],Et=0;return rt(B,st,"","",function(Bt){return mt.call($,Bt,Et++)}),st}function yt(B){if(B._status===-1){var mt=B._result,$=mt();$.then(function(st){(B._status===0||B._status===-1)&&(B._status=1,B._result=st,$.status===void 0&&($.status="fulfilled",$.value=st))},function(st){(B._status===0||B._status===-1)&&(B._status=2,B._result=st,$.status===void 0&&($.status="rejected",$.reason=st))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var St=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Lt(B){var mt=k.T,$={};$.types=mt!==null?mt.types:null,k.T=$;try{var st=B(),Et=k.S;Et!==null&&Et($,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(O,St)}catch(Bt){St(Bt)}finally{mt!==null&&$.types!==null&&(mt.types=$.types),k.T=mt}}function se(B){var mt=k.T;if(mt!==null){var $=mt.types;$===null?mt.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Lt(se.bind(null,B))}var ye={map:tt,forEach:function(B,mt,$){tt(B,function(){mt.apply(this,arguments)},$)},count:function(B){var mt=0;return tt(B,function(){mt++}),mt},toArray:function(B){return tt(B,function(mt){return mt})||[]},only:function(B){if(!X(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return he.Activity=m,he.Children=ye,he.Component=P,he.Fragment=i,he.Profiler=c,he.PureComponent=D,he.StrictMode=r,he.Suspense=x,he.ViewTransition=S,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,he.__COMPILER_RUNTIME={__proto__:null,c:function(B){return k.H.useMemoCache(B)}},he.addTransitionType=se,he.cache=function(B){return function(){return B.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(B,mt,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var st=y({},B.props),Et=B.key;if(mt!=null)for(Bt in mt.key!==void 0&&(Et=""+mt.key),mt)!C.call(mt,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&mt.ref===void 0||(st[Bt]=mt[Bt]);var Bt=arguments.length-2;if(Bt===1)st.children=$;else if(1<Bt){for(var Dt=Array(Bt),At=0;At<Bt;At++)Dt[At]=arguments[At+2];st.children=Dt}return R(B.type,Et,st)},he.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},he.createElement=function(B,mt,$){var st,Et={},Bt=null;if(mt!=null)for(st in mt.key!==void 0&&(Bt=""+mt.key),mt)C.call(mt,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(Et[st]=mt[st]);var Dt=arguments.length-2;if(Dt===1)Et.children=$;else if(1<Dt){for(var At=Array(Dt),jt=0;jt<Dt;jt++)At[jt]=arguments[jt+2];Et.children=At}if(B&&B.defaultProps)for(st in Dt=B.defaultProps,Dt)Et[st]===void 0&&(Et[st]=Dt[st]);return R(B,Bt,Et)},he.createRef=function(){return{current:null}},he.forwardRef=function(B){return{$$typeof:d,render:B}},he.isValidElement=X,he.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:yt}},he.memo=function(B,mt){return{$$typeof:p,type:B,compare:mt===void 0?null:mt}},he.startTransition=Lt,he.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},he.use=function(B){return k.H.use(B)},he.useActionState=function(B,mt,$){return k.H.useActionState(B,mt,$)},he.useCallback=function(B,mt){return k.H.useCallback(B,mt)},he.useContext=function(B){return k.H.useContext(B)},he.useDebugValue=function(){},he.useDeferredValue=function(B,mt){return k.H.useDeferredValue(B,mt)},he.useEffect=function(B,mt){return k.H.useEffect(B,mt)},he.useEffectEvent=function(B){return k.H.useEffectEvent(B)},he.useId=function(){return k.H.useId()},he.useImperativeHandle=function(B,mt,$){return k.H.useImperativeHandle(B,mt,$)},he.useInsertionEffect=function(B,mt){return k.H.useInsertionEffect(B,mt)},he.useLayoutEffect=function(B,mt){return k.H.useLayoutEffect(B,mt)},he.useMemo=function(B,mt){return k.H.useMemo(B,mt)},he.useOptimistic=function(B,mt){return k.H.useOptimistic(B,mt)},he.useReducer=function(B,mt,$){return k.H.useReducer(B,mt,$)},he.useRef=function(B){return k.H.useRef(B)},he.useState=function(B){return k.H.useState(B)},he.useSyncExternalStore=function(B,mt,$){return k.H.useSyncExternalStore(B,mt,$)},he.useTransition=function(){return k.H.useTransition()},he.version="19.3.1",he}var o_;function Gp(){return o_||(o_=1,dd.exports=Hb()),dd.exports}var pe=Gp();const j=Fb(pe);var pd={exports:{}},cl={},md={exports:{}},xd={};var l_;function Gb(){return l_||(l_=1,(function(o){function e(Y,rt){var tt=Y.length;Y.push(rt);t:for(;0<tt;){var yt=tt-1>>>1,St=Y[yt];if(0<c(St,rt))Y[yt]=rt,Y[tt]=St,tt=yt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var rt=Y[0],tt=Y.pop();if(tt!==rt){Y[0]=tt;t:for(var yt=0,St=Y.length,Lt=St>>>1;yt<Lt;){var se=2*(yt+1)-1,ye=Y[se],B=se+1,mt=Y[B];if(0>c(ye,tt))B<St&&0>c(mt,ye)?(Y[yt]=mt,Y[B]=tt,yt=B):(Y[yt]=ye,Y[se]=tt,yt=se);else if(B<St&&0>c(mt,tt))Y[yt]=mt,Y[B]=tt,yt=B;else break t}}return rt}function c(Y,rt){var tt=Y.sortIndex-rt.sortIndex;return tt!==0?tt:Y.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],p=[],v=1,m=null,S=3,b=!1,T=!1,A=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(Y){for(var rt=i(p);rt!==null;){if(rt.callback===null)r(p);else if(rt.startTime<=Y)r(p),rt.sortIndex=rt.expirationTime,e(x,rt);else break;rt=i(p)}}function z(Y){if(A=!1,D(Y),!T)if(i(x)!==null)T=!0,L||(L=!0,X());else{var rt=i(p);rt!==null&&at(z,rt.startTime-Y)}}var L=!1,O=-1,k=5,C=-1;function R(){return y?!0:!(o.unstable_now()-C<k)}function G(){if(y=!1,L){var Y=o.unstable_now();C=Y;var rt=!0;try{t:{T=!1,A&&(A=!1,P(O),O=-1),b=!0;var tt=S;try{e:{for(D(Y),m=i(x);m!==null&&!(m.expirationTime>Y&&R());){var yt=m.callback;if(typeof yt=="function"){m.callback=null,S=m.priorityLevel;var St=yt(m.expirationTime<=Y);if(Y=o.unstable_now(),typeof St=="function"){m.callback=St,D(Y),rt=!0;break e}m===i(x)&&r(x),D(Y)}else r(x);m=i(x)}if(m!==null)rt=!0;else{var Lt=i(p);Lt!==null&&at(z,Lt.startTime-Y),rt=!1}}break t}finally{m=null,S=tt,b=!1}rt=void 0}}finally{rt?X():L=!1}}}var X;if(typeof N=="function")X=function(){N(G)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,xt=ct.port2;ct.port1.onmessage=G,X=function(){xt.postMessage(null)}}else X=function(){_(G,0)};function at(Y,rt){O=_(function(){Y(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var rt=3;break;default:rt=S}var tt=S;S=rt;try{return Y()}finally{S=tt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,rt){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var tt=S;S=Y;try{return rt()}finally{S=tt}},o.unstable_scheduleCallback=function(Y,rt,tt){var yt=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?yt+tt:yt):tt=yt,Y){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=tt+St,Y={id:v++,callback:rt,priorityLevel:Y,startTime:tt,expirationTime:St,sortIndex:-1},tt>yt?(Y.sortIndex=tt,e(p,Y),i(x)===null&&Y===i(p)&&(A?(P(O),O=-1):A=!0,at(z,tt-yt))):(Y.sortIndex=St,e(x,Y),T||b||(T=!0,L||(L=!0,X()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var rt=S;return function(){var tt=S;S=rt;try{return Y.apply(this,arguments)}finally{S=tt}}}})(xd)),xd}var c_;function Vb(){return c_||(c_=1,md.exports=Gb()),md.exports}var gd={exports:{}},Pn={};var u_;function Xb(){if(u_)return Pn;u_=1;var o=Gp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:b==null?null:b===h?h:""+b,children:v,containerInfo:m,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Pn.browser=function(v){return{$$typeof:f,_reason:v}},Pn.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},Pn.flushSync=function(v){var m=x.T,S=r.p;try{if(x.T=null,r.p=2,v)return v()}finally{x.T=m,r.p=S,r.d.f()}},Pn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Pn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Pn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(v,{crossOrigin:b,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Pn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Pn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin);r.d.L(v,S,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Pn.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Pn.requestFormReset=function(v){r.d.r(v)},Pn.unstable_batchedUpdates=function(v,m){return v(m)},Pn.useFormState=function(v,m,S){return x.H.useFormState(v,m,S)},Pn.useFormStatus=function(){return x.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var f_;function kb(){if(f_)return gd.exports;f_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=Xb(),gd.exports}var h_;function qb(){if(h_)return cl;h_=1;var o=Vb(),e=Gp(),i=kb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return x(l),t;if(u===s)return x(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,E=l.child;E;){if(E===a){g=!0,a=l,s=u;break}if(E===s){g=!0,s=l,a=u;break}E=E.sibling}if(!g){for(E=u.child;E;){if(E===a){g=!0,a=u,s=l;break}if(E===s){g=!0,s=u,a=l;break}E=E.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,P=null;function N(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function D(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(_=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,k=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),xt=Symbol.for("react.consumer"),at=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Lt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),$=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ct:return"Profiler";case X:return"StrictMode";case rt:return"Suspense";case tt:return"SuspenseList";case Lt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case at:return t.displayName||"Context";case xt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var Dt=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Fe=[],F=-1;function le(t){return{current:t}}function Jt(t){0>F||(t.current=Fe[F],Fe[F]=null,F--)}function q(t,n){F++,Fe[F]=t.current,t.current=n}var pt=le(null),Ut=le(null),Tt=le(null),Nt=le(null);function U(t,n){switch(q(Tt,n),q(Ut,t),q(pt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?mg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=mg(n),t=xg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(pt),q(pt,t)}function M(){Jt(pt),Jt(Ut),Jt(Tt)}function Z(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,q(Nt,t)),n=pt.current;var a=xg(n,t.type);n!==a&&(q(Ut,t),q(pt,a))}function ht(t){Ut.current===t&&(Jt(pt),Jt(Ut)),Nt.current===t&&(Jt(Nt),Hr._currentValue=oe)}var vt,ut;function Ht(t){if(vt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);vt=n&&n[1]||"",ut=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ut}var Ot=!1;function Qt(t,n){if(!t||Ot)return"";Ot=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ft){var W=Ft}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ft){W=Ft}_t=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ft){W=Ft}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ft){if(Ft&&W&&typeof Ft.stack=="string")return[Ft.stack,W.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],E=u[1];if(g&&E){var I=g.split(`
`),Q=E.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Q.length)for(s=I.length-1,l=Q.length-1;1<=s&&0<=l&&I[s]!==Q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Q[l]){var ot=`
`+I[s].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=s&&0<=l);break}}}finally{Ot=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ht(a):""}function Yt(t,n){switch(t.tag){case 26:case 27:case 5:return Ht(t.type);case 16:return Ht("Lazy");case 13:return t.child!==n&&n!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return Ht("Activity");case 30:return Ht("ViewTransition");default:return""}}function Mt(t){try{var n="",a=null;do n+=Yt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ct=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,ie=o.unstable_cancelCallback,qt=o.unstable_shouldYield,ue=o.unstable_requestPaint,H=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,It=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,bt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,fe=o.log,je=o.unstable_setDisableYieldValue,Ne=null,tn=null;function fn(t){if(typeof fe=="function"&&je(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ne,t)}catch{}}var Gn=Math.clz32?Math.clz32:aa,Cl=Math.log,wl=Math.LN2;function aa(t){return t>>>=0,t===0?32:31-(Cl(t)/wl|0)|0}var Pa=256,Ss=262144,ys=4194304;function mi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function bs(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?l=mi(s):(g&=E,g!==0?l=mi(g):a||(a=E&~t,a!==0&&(l=mi(a))))):(E=s&~u,E!==0?l=mi(E):g!==0?l=mi(g):a||(a=s&~t,a!==0&&(l=mi(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Gi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function _o(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Gn(a),l=1<<s;n|=t[s],a&=~l}return n}function Dl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=ys;return ys<<=1,(ys&62914560)===0&&(ys=4194304),t}function vo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var ot=31-Gn(a),_t=1<<ot;E[ot]=0,I[ot]=-1;var W=Q[ot];if(W!==null)for(Q[ot]=null,ot=0;ot<W.length;ot++){var it=W[ot];it!==null&&(it.lane&=-536870913)}a&=~_t}s!==0&&Nl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Nl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Gn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ll(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Gn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function w(t,n){var a=n&-n;return a=(a&42)!==0?1:J(a),(a&(t.suspendedLanes|n))!==0?0:a}function J(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function dt(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:$g(t.type))}function et(t,n){var a=jt.p;try{return jt.p=t,n()}finally{jt.p=a}}var wt=Math.random().toString(36).slice(2),Pt="__reactFiber$"+wt,Vt="__reactProps$"+wt,kt="__reactContainer$"+wt,ae="__reactEvents$"+wt,ce="__reactListeners$"+wt,ne="__reactHandles$"+wt,be="__reactResources$"+wt,Le="__reactMarker$"+wt,Ze="__reactLoad$"+wt;function Ke(t){delete t[Pt],delete t[Vt],delete t[ce],delete t[ne]}function Ue(t){var n;if(n=t[Pt])return n;for(var a=t.parentNode;a;){if(n=a[kt]||a[Pt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Lg(t);t!==null;){if(a=t[Pt])return a;t=Lg(t)}return n}t=a,a=t.parentNode}return null}function $t(t){if(t=t[Pt]||t[kt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ge(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Me(t){var n=t[be];return n||(n=t[be]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pe(t){t[Le]=!0}function sa(t){t[Ze]=void 0}var In=new Set,za={};function Ie(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(za[t]=n,t=0;t<n.length;t++)In.add(n[t])}var jn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},wn={};function So(t){return Ct.call(wn,t)?!0:Ct.call(bn,t)?!1:jn.test(t)?wn[t]=!0:(bn[t]=!0,!1)}var ve=!1;function em(){var t=ve;return ve=!1,t}function Ol(t,n,a){if(So(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function nm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function sS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=nm(t)?"checked":"value";t._valueTracker=sS(t,n,""+t[n])}}function im(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=nm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var rS=/[\n"\\]/g;function xi(t){return t.replace(rS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,s,l,u,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?ku(t,ii(t.value)):ku(t,ii(n)):a!=null?ku(t,ii(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ii(E):t.removeAttribute("name")}function am(t,n,a,s,l,u,g,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Vu(t)}function ku(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function sm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function rm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Dt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Vu(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var oS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function om(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||oS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function lm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ve=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(om(t,l,s),ve=!0)}else for(var u in n)n.hasOwnProperty(u)&&om(t,u,n[u])}function qu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return cS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Yu=null;function Wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function cm(t){var n=$t(t);if(n&&(t=n.stateNode)){var a=t[Vt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Vt]||null;if(!l)throw Error(r(90));Xu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&im(s)}break t;case"textarea":sm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var ju=!1;function um(t,n,a){if(ju)return t(n,a);ju=!0;try{var s=t(n);return s}finally{if(ju=!1,(rr!==null||or!==null)&&(zc(),rr&&(n=rr,t=or,or=rr=null,cm(n),t)))for(n=0;n<t.length;n++)cm(t[n])}}function yo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Vt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(oa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Zu=!1}var Ia=null,Ku=null,Il=null;function fm(){if(Il)return Il;var t,n=Ku,a=n.length,s,l="value"in Ia?Ia.value:Ia.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Il=l.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function hm(){return!1}function Vn(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:hm,this.isPropagationStopped=hm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=Vn(Ba),Mo=O({},Ba,{view:0,detail:0}),uS=Vn(Mo),Qu,Ju,Eo,Gl=O({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(Qu=t.screenX-Eo.screenX,Ju=t.screenY-Eo.screenY):Ju=Qu=0,Eo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),dm=Vn(Gl),fS=O({},Gl,{dataTransfer:0}),hS=Vn(fS),dS=O({},Mo,{relatedTarget:0}),$u=Vn(dS),pS=O({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),mS=Vn(pS),xS=O({},Ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gS=Vn(xS),_S=O({},Ba,{data:0}),pm=Vn(_S),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=yS[t])?!!n[t]:!1}function tf(){return bS}var MS=O({},Mo,{key:function(t){if(t.key){var n=vS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ES=Vn(MS),TS=O({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),mm=Vn(TS),AS=O({},Ba,{submitter:0}),RS=Vn(AS),CS=O({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),wS=Vn(CS),DS=O({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),US=Vn(DS),NS=O({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),LS=Vn(NS),OS=O({},Ba,{newState:0,oldState:0,source:0}),PS=Vn(OS),zS=[9,13,27,32],ef=oa&&"CompositionEvent"in window,To=null;oa&&"documentMode"in document&&(To=document.documentMode);var IS=oa&&"TextEvent"in window&&!To,xm=oa&&(!ef||To&&8<To&&11>=To),gm=" ",_m=!1;function vm(t,n){switch(t){case"keyup":return zS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function BS(t,n){switch(t){case"compositionend":return Sm(n);case"keypress":return n.which!==32?null:(_m=!0,gm);case"textInput":return t=n.data,t===gm&&_m?null:t;default:return null}}function FS(t,n){if(lr)return t==="compositionend"||!ef&&vm(t,n)?(t=fm(),Il=Ku=Ia=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var HS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ym(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!HS[t.type]:n==="textarea"}function bm(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Vc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function GS(t){cg(t,0)}function Vl(t){var n=Ge(t);if(im(n))return t}function Mm(t,n){if(t==="change")return n}var Em=!1;if(oa){var nf;if(oa){var af="oninput"in document;if(!af){var Tm=document.createElement("div");Tm.setAttribute("oninput","return;"),af=typeof Tm.oninput=="function"}nf=af}else nf=!1;Em=nf&&(!document.documentMode||9<document.documentMode)}function Am(){Ao&&(Ao.detachEvent("onpropertychange",Rm),Ro=Ao=null)}function Rm(t){if(t.propertyName==="value"&&Vl(Ro)){var n=[];bm(n,Ro,t,Wu(t)),um(GS,n)}}function VS(t,n,a){t==="focusin"?(Am(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Rm)):t==="focusout"&&Am()}function XS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vl(Ro)}function kS(t,n){if(t==="click")return Vl(n)}function qS(t,n){if(t==="input"||t==="change")return Vl(n)}function YS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:YS;function Co(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Ct.call(n,l)||!ai(t[l],n[l]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Cm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wm(t,n){var a=Cm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Cm(a)}}function Dm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Dm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Um(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var WS=oa&&"documentMode"in document&&11>=document.documentMode,cr=null,of=null,wo=null,lf=!1;function Nm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||cr==null||cr!==sf(s)||(s=cr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Co(wo,s)||(wo=s,s=Vc(of,"onSelect"),0<s.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function Es(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},cf={},Lm={};oa&&(Lm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ts(t){if(cf[t])return cf[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Lm)return cf[t]=n[a];return t}var Om=Ts("animationend"),Pm=Ts("animationiteration"),zm=Ts("animationstart"),jS=Ts("transitionrun"),ZS=Ts("transitionstart"),KS=Ts("transitioncancel"),Im=Ts("transitionend"),Bm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function wi(t,n){Bm.set(t,n),Ie(n,[t])}var QS=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=QS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Fm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ca(t,n){return t=Fm(t),n=Fm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],fr=0,ff=0;function kl(){for(var t=fr,n=ff=fr=0;n<t;){var a=gi[n];gi[n++]=null;var s=gi[n];gi[n++]=null;var l=gi[n];gi[n++]=null;var u=gi[n];if(gi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&Hm(a,l,u)}}function ql(t,n,a,s){gi[fr++]=t,gi[fr++]=n,gi[fr++]=a,gi[fr++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return ql(t,n,a,s),Yl(t)}function As(t,n){return ql(t,null,null,n),Yl(t)}function Hm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Gn(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<Qo)throw Qo=0,Pc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function JS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new JS(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Gm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")df(s)&&(g=1);else if(typeof s=="string")g=Ab(t,a,pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Lt:return t=Zn(31,a,n,l),t.elementType=Lt,t.lanes=u,t;case G:return Rs(a.children,l,u,n);case X:g=8,l|=24;break;case ct:return t=Zn(12,a,n,l|2),t.elementType=ct,t.lanes=u,t;case rt:return t=Zn(13,a,n,l),t.elementType=rt,t.lanes=u,t;case tt:return t=Zn(19,a,n,l),t.elementType=tt,t.lanes=u,t;case se:case B:return t=l|32,t=Zn(30,a,n,t),t.elementType=B,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case at:g=10;break t;case xt:g=9;break t;case Y:g=11;break t;case yt:g=14;break t;case St:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Rs(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Vm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Xm=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=Xm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Mt(n)},Xm.set(t,n),n)}return{value:t,source:n,stack:Mt(n)}}var dr=[],pr=0,jl=null,Do=0,vi=[],Si=0,Fa=null,Xi=1,ki="";function fa(t,n){dr[pr++]=Do,dr[pr++]=jl,jl=t,Do=n}function km(t,n,a){vi[Si++]=Xi,vi[Si++]=ki,vi[Si++]=Fa,Fa=t;var s=Xi;t=ki;var l=32-Gn(s)-1;s&=~(1<<l),a+=1;var u=32-Gn(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Xi=1<<32-Gn(n)+l|a<<l|s,ki=u+t}else Xi=1<<u|a<<l|s,ki=t}function Zl(t){t.return!==null&&(fa(t,1),km(t,1,0))}function xf(t){for(;t===jl;)jl=dr[--pr],dr[pr]=null,Do=dr[--pr],dr[pr]=null;for(;t===Fa;)Fa=vi[--Si],vi[Si]=null,ki=vi[--Si],vi[Si]=null,Xi=vi[--Si],vi[Si]=null}function qm(t,n){vi[Si++]=Xi,vi[Si++]=ki,vi[Si++]=Fa,Xi=n.id,ki=n.overflow,Fa=t}var Mn=null,Je=null,Ee=!1,Ha=null,yi=!1,gf=Error(r(519));function Ga(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(_i(n,t)),gf}function Ym(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Pt]=t,n[Vt]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Ae($o[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),am(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),rm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||dg(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Ga(t,!0)}function Kl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Mn=Mn.return}}function mr(t){if(t!==Mn)return!1;if(!Ee)return Kl(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Je&&Ga(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Ng(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Ng(t)}else n===27?(n=Je,is(t.type)?(t=nd,nd=null,Je=t):Je=n):Je=Mn?Mi(t.stateNode.nextSibling):null;return!0}function Cs(){Je=Mn=null,Ee=!1}function _f(){var t=Ha;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Ha=null),t}function Uo(t){Ha===null?Ha=[t]:Ha.push(t)}var vf=le(null),ws=null,ha=null;function Va(t,n,a){q(vf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=vf.current,Jt(vf)}function Ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=l;for(var I=0;I<n.length;I++)if(E.context===n[I]){u.lanes|=a,E=u.alternate,E!==null&&(E.lanes|=a),Ql(u.return,a,t),s||(g=null);break t}u=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Ql(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Ql(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ds(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var E=l.type;ai(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===Nt.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}l=l.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Us(t){ws=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return Wm(ws,t)}function $l(t,n){return ws===null&&Us(t),Wm(t,n)}function Wm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(r(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var $S=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ty=o.unstable_scheduleCallback,ey=o.unstable_NormalPriority,hn={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new $S,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&ty(ey,function(){t.controller.abort()})}function jm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Lo=null;function ny(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,bf=0,Ns=0,xr=null;function iy(t,n){if(Oo===null){var a=Oo=[];bf=0,Ns=Bh(),xr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return bf++,n.then(Zm,Zm),n}function Zm(){if(--bf===0&&(Lo=null,Oo!==null)){xr!==null&&(xr.status="fulfilled");var t=Oo;Oo=null,Ns=0,xr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ay(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Km=At.S;At.S=function(t,n){if(Vx=H(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&iy(t,n),Lo!==null)for(var a=Or;a!==null;)jm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)jm(s,a),s=s.next;if(Ns!==0){s=Lo,s===null&&(s=Lo=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}Km!==null&&Km(t,n)};var Ls=le(null);function Mf(){var t=Ls.current;return t!==null?t:Qe.pooledCache}function tc(t,n){n===null?q(Ls,Ls.current):q(Ls,n.pool)}function Qm(){var t=Mf();return t===null?null:{parent:hn._currentValue,pool:t}}var gr=Error(r(460)),Ef=Error(r(474)),ec=Error(r(542)),nc={then:function(){}};function Jm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function $m(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,e0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,e0(t),t}throw Ps=n,gr}}function Os(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,gr):a}}var Ps=null;function t0(){if(Ps===null)throw Error(r(459));var t=Ps;return Ps=null,t}function e0(t){if(t===gr||t===ec)throw Error(r(483))}var _r=null,Po=0;function ic(t){var n=Po;return Po+=1,_r===null&&(_r=[]),$m(_r,t,n)}function Xa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===k?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function n0(t){function n(K,V){if(t){var nt=K.deletions;nt===null?(K.deletions=[V],K.flags|=16):nt.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function s(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function l(K,V){return K=ua(K,V),K.index=0,K.sibling=null,K}function u(K,V,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<V?(K.flags|=2,V):nt):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function E(K,V,nt,gt){return V===null||V.tag!==6?(V=pf(nt,K.mode,gt),V.return=K,V):(V=l(V,nt),V.return=K,V)}function I(K,V,nt,gt){var Wt=nt.type;return Wt===G?(K=ot(K,V,nt.props.children,gt,nt.key),Xa(K,nt),K):V!==null&&(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===St&&Os(Wt)===V.type)?(V=l(V,nt.props),Xa(V,nt),V.return=K,V):(V=Wl(nt.type,nt.key,nt.props,null,K.mode,gt),Xa(V,nt),V.return=K,V)}function Q(K,V,nt,gt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=mf(nt,K.mode,gt),V.return=K,V):(V=l(V,nt.children||[]),V.return=K,V)}function ot(K,V,nt,gt,Wt){return V===null||V.tag!==7?(V=Rs(nt,K.mode,gt,Wt),V.return=K,V):(V=l(V,nt),V.return=K,V)}function _t(K,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,K.mode,nt),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case C:return nt=Wl(V.type,V.key,V.props,null,K.mode,nt),Xa(nt,V),nt.return=K,nt;case R:return V=mf(V,K.mode,nt),V.return=K,V;case St:return V=Os(V),_t(K,V,nt)}if(Dt(V)||st(V))return V=Rs(V,K.mode,nt,null),V.return=K,V;if(typeof V.then=="function")return _t(K,ic(V),nt);if(V.$$typeof===at)return _t(K,$l(K,V),nt);ac(K,V)}return null}function W(K,V,nt,gt){var Wt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Wt!==null?null:E(K,V,""+nt,gt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:return nt.key===Wt?I(K,V,nt,gt):null;case R:return nt.key===Wt?Q(K,V,nt,gt):null;case St:return nt=Os(nt),W(K,V,nt,gt)}if(Dt(nt)||st(nt))return Wt!==null?null:ot(K,V,nt,gt,null);if(typeof nt.then=="function")return W(K,V,ic(nt),gt);if(nt.$$typeof===at)return W(K,V,$l(K,nt),gt);ac(K,nt)}return null}function it(K,V,nt,gt,Wt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(nt)||null,E(V,K,""+gt,Wt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case C:return K=K.get(gt.key===null?nt:gt.key)||null,I(V,K,gt,Wt);case R:return K=K.get(gt.key===null?nt:gt.key)||null,Q(V,K,gt,Wt);case St:return gt=Os(gt),it(K,V,nt,gt,Wt)}if(Dt(gt)||st(gt))return K=K.get(nt)||null,ot(V,K,gt,Wt,null);if(typeof gt.then=="function")return it(K,V,nt,ic(gt),Wt);if(gt.$$typeof===at)return it(K,V,nt,$l(V,gt),Wt);ac(V,gt)}return null}function Ft(K,V,nt,gt){for(var Wt=null,we=null,te=V,re=V=0,mn=null;te!==null&&re<nt.length;re++){te.index>re?(mn=te,te=null):mn=te.sibling;var Oe=W(K,te,nt[re],gt);if(Oe===null){te===null&&(te=mn);break}t&&te&&Oe.alternate===null&&n(K,te),V=u(Oe,V,re),we===null?Wt=Oe:we.sibling=Oe,we=Oe,te=mn}if(re===nt.length)return a(K,te),Ee&&fa(K,re),Wt;if(te===null){for(;re<nt.length;re++)te=_t(K,nt[re],gt),te!==null&&(V=u(te,V,re),we===null?Wt=te:we.sibling=te,we=te);return Ee&&fa(K,re),Wt}for(te=s(te);re<nt.length;re++)mn=it(te,K,re,nt[re],gt),mn!==null&&(t&&(Oe=mn.alternate,Oe!==null&&te.delete(Oe.key===null?re:Oe.key)),V=u(mn,V,re),we===null?Wt=mn:we.sibling=mn,we=mn);return t&&te.forEach(function(ls){return n(K,ls)}),Ee&&fa(K,re),Wt}function Kt(K,V,nt,gt){if(nt==null)throw Error(r(151));for(var Wt=null,we=null,te=V,re=V=0,mn=null,Oe=nt.next();te!==null&&!Oe.done;re++,Oe=nt.next()){te.index>re?(mn=te,te=null):mn=te.sibling;var ls=W(K,te,Oe.value,gt);if(ls===null){te===null&&(te=mn);break}t&&te&&ls.alternate===null&&n(K,te),V=u(ls,V,re),we===null?Wt=ls:we.sibling=ls,we=ls,te=mn}if(Oe.done)return a(K,te),Ee&&fa(K,re),Wt;if(te===null){for(;!Oe.done;re++,Oe=nt.next())Oe=_t(K,Oe.value,gt),Oe!==null&&(V=u(Oe,V,re),we===null?Wt=Oe:we.sibling=Oe,we=Oe);return Ee&&fa(K,re),Wt}for(te=s(te);!Oe.done;re++,Oe=nt.next())Oe=it(te,K,re,Oe.value,gt),Oe!==null&&(t&&(mn=Oe.alternate,mn!==null&&te.delete(mn.key===null?re:mn.key)),V=u(Oe,V,re),we===null?Wt=Oe:we.sibling=Oe,we=Oe);return t&&te.forEach(function(Bb){return n(K,Bb)}),Ee&&fa(K,re),Wt}function ge(K,V,nt,gt){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:t:{for(var Wt=nt.key;V!==null;){if(V.key===Wt){if(Wt=nt.type,Wt===G){if(V.tag===7){a(K,V.sibling),gt=l(V,nt.props.children),Xa(gt,nt),gt.return=K,K=gt;break t}}else if(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===St&&Os(Wt)===V.type){a(K,V.sibling),gt=l(V,nt.props),Xa(gt,nt),gt.return=K,K=gt;break t}a(K,V);break}else n(K,V);V=V.sibling}nt.type===G?(gt=Rs(nt.props.children,K.mode,gt,nt.key),Xa(gt,nt),gt.return=K,K=gt):(gt=Wl(nt.type,nt.key,nt.props,null,K.mode,gt),Xa(gt,nt),gt.return=K,K=gt)}return g(K);case R:t:{for(Wt=nt.key;V!==null;){if(V.key===Wt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(K,V.sibling),gt=l(V,nt.children||[]),gt.return=K,K=gt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}gt=mf(nt,K.mode,gt),gt.return=K,K=gt}return g(K);case St:return nt=Os(nt),ge(K,V,nt,gt)}if(Dt(nt))return Ft(K,V,nt,gt);if(st(nt)){if(Wt=st(nt),typeof Wt!="function")throw Error(r(150));return nt=Wt.call(nt),Kt(K,V,nt,gt)}if(typeof nt.then=="function")return ge(K,V,ic(nt),gt);if(nt.$$typeof===at)return ge(K,V,$l(K,nt),gt);ac(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(K,V.sibling),gt=l(V,nt),gt.return=K,K=gt):(a(K,V),gt=pf(nt,K.mode,gt),gt.return=K,K=gt),g(K)):a(K,V)}return function(K,V,nt,gt){try{Po=0;var Wt=ge(K,V,nt,gt);return _r=null,Wt}catch(te){if(te===gr||te===ec)throw te;var we=Zn(29,te,null,K.mode);return we.lanes=gt,we.return=K,we}}}var zs=n0(!0),i0=n0(!1),ka=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Be&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Yl(t),Hm(t,null,a),n}return ql(t,s,n,a),Yl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Io(){if(Cf){var t=xr;if(t!==null)throw t}}function Bo(t,n,a,s){Cf=!1;var l=t.updateQueue;ka=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,Q=I.next;I.next=null,g===null?u=Q:g.next=Q,g=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=Q:E.next=Q,ot.lastBaseUpdate=I))}if(u!==null){var _t=l.baseState;g=0,ot=Q=I=null,E=u;do{var W=E.lane&-536870913,it=W!==E.lane;if(it?(Ce&W)===W:(s&W)===W){W!==0&&W===Ns&&(Cf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ft=t,Kt=E;W=n;var ge=a;switch(Kt.tag){case 1:if(Ft=Kt.payload,typeof Ft=="function"){_t=Ft.call(ge,_t,W);break t}_t=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Kt.payload,W=typeof Ft=="function"?Ft.call(ge,_t,W):Ft,W==null)break t;_t=O({},_t,W);break t;case 2:ka=!0}}W=E.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[W]:it.push(W))}else it={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(Q=ot=it,I=_t):ot=ot.next=it,g|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);ot===null&&(I=_t),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=ot,u===null&&(l.shared.lanes=0),$a|=g,t.lanes=g,t.memoizedState=_t}}function a0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function s0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)a0(a[t],n)}var Wa=le(null),sc=le(0);function r0(t,n){t=_a,q(sc,t),q(Wa,n),_a=t|n.baseLanes}function wf(){q(sc,_a),q(Wa,Wa.current)}function Df(){_a=sc.current,Jt(Wa),Jt(sc)}var Un=le(null),Bn=null;function ja(t){var n=t.alternate;q(Nn,Nn.current&1),q(Un,t),Bn===null&&(n===null||Wa.current!==null||n.memoizedState!==null)&&(Bn=t)}function Uf(t){q(Nn,Nn.current),q(Un,t),Bn===null&&(Bn=t)}function o0(t){t.tag===22?(q(Nn,Nn.current),q(Un,t),Bn===null&&(Bn=t)):Za()}function Za(){q(Nn,Nn.current),q(Un,Un.current)}function si(t){Jt(Un),Bn===t&&(Bn=null),Jt(Nn)}var Nn=le(0);function Fo(t,n){q(Un,Un.current),q(Nn,n)}function Nf(t){Jt(Nn),Jt(Un),Bn===t&&(Bn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,xe=null,qe=null,dn=null,oc=!1,vr=!1,Is=!1,lc=0,Ho=0,Sr=null,sy=0;function an(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,l,u){return pa=u,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?k0:q0,Is=!1,u=a(s,l),Is=!1,vr&&(u=c0(n,a,s,l)),l0(t),u}function l0(t){At.H=mc;var n=qe!==null&&qe.next!==null;if(pa=0,dn=qe=xe=null,oc=!1,Ho=0,Sr=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Jl(t)&&(pn=!0))}function c0(t,n,a,s){xe=t;var l=0;do{if(vr&&(Sr=null),Ho=0,vr=!1,25<=l)throw Error(r(301));if(l+=1,dn=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}At.H=dy,u=n(a,s)}while(vr);return u}function ry(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(xe.flags|=1024),n}function Pf(){var t=lc!==0;return lc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}pa=0,dn=qe=xe=null,vr=!1,Ho=lc=0,Sr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?xe.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(qe===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=dn===null?xe.memoizedState:dn.next;if(n!==null)dn=n,qe=t;else{if(t===null)throw xe.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},dn===null?xe.memoizedState=dn=t:dn=dn.next=t}return dn}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Sr===null&&(Sr=[]),t=$m(Sr,t,n),n=xe,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?k0:q0),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===mt)return;if(t.$$typeof===at)return Dn(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=xe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ye;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=cn();return Ff(n,qe,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var E=g=null,I=null,Q=n,ot=!1;do{var _t=Q.lane&-536870913;if(_t!==Q.lane?(Ce&_t)===_t:(pa&_t)===_t){var W=Q.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),_t===Ns&&(ot=!0);else if((pa&W)===W){Q=Q.next,W===Ns&&(ot=!0);continue}else _t={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=_t,g=u):I=I.next=_t,xe.lanes|=W,$a|=W;_t=Q.action,Is&&a(u,_t),u=Q.hasEagerState?Q.eagerState:a(u,_t)}else W={lane:_t,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=W,g=u):I=I.next=W,xe.lanes|=_t,$a|=_t;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=u:I.next=E,!ai(u,t.memoizedState)&&(pn=!0,ot&&(a=xr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ai(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function u0(t,n,a){var s=xe,l=cn(),u=Ee;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ai((qe||l).memoizedState,a);if(g&&(l.memoizedState=a,pn=!0),l=l.queue,Xf(d0.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||dn!==null&&(dn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},h0.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));u||(pa&127)!==0||f0(s,n,a)}return a}function f0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=cc(),xe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function h0(t,n,a,s){n.value=a,n.getSnapshot=s,p0(n)&&m0(t)}function d0(t,n,a){return a(function(){p0(n)&&m0(t)})}function p0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function m0(t){var n=As(t,2);n!==null&&$n(n,t,2)}function Gf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Is){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function x0(t,n,a,s){return t.baseState=a,Ff(t,qe,typeof s=="function"?s:ma)}function oy(t,n,a,s,l){if(pc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};At.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,g0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function g0(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=At.T,g={};g.types=u!==null?u.types:null,At.T=g;try{var E=a(l,s),I=At.S;I!==null&&I(g,E),_0(t,n,E)}catch(Q){Vf(t,n,Q)}finally{u!==null&&g.types!==null&&(u.types=g.types),At.T=u}}else try{u=a(l,s),_0(t,n,u)}catch(Q){Vf(t,n,Q)}}function _0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){v0(t,n,s)},function(s){return Vf(t,n,s)}):v0(t,n,a)}function v0(t,n,a){n.status="fulfilled",n.value=a,S0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,g0(t,a)))}function Vf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,S0(n),n=n.next;while(n!==s)}t.action=null}function S0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function y0(t,n){return n}function b0(t,n){if(Ee){var a=Qe.formState;if(a!==null){t:{var s=xe;if(Ee){if(Je){e:{for(var l=Je,u=yi;l.nodeType!==8;){if(!u){l=null;break e}if(l=Mi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Je=Mi(l.nextSibling),s=l.data==="F!";break t}}Ga(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:y0,lastRenderedState:n},a.queue=s,a=G0.bind(null,xe,s),s.dispatch=a,s=Gf(!1),u=jf.bind(null,xe,!1,s.queue),s=Xn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=oy.bind(null,xe,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function M0(t){var n=cn();return E0(n,qe,t)}function E0(t,n,a){if(n=Ff(t,n,y0)[0],t=fc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Go(n)}catch(g){throw g===gr?ec:g}else s=n;n=cn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,yr(9,{destroy:void 0},ly.bind(null,l,a),null)),[s,u,t]}function ly(t,n){t.action=n}function T0(t){var n=cn(),a=qe;if(a!==null)return E0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function yr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=xe.updateQueue,n===null&&(n=cc(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function A0(){return cn().memoizedState}function hc(t,n,a,s){var l=Xn();xe.flags|=t,l.memoizedState=yr(1|n,{destroy:void 0},a,s===void 0?null:s)}function dc(t,n,a,s){var l=cn();s=s===void 0?null:s;var u=l.memoizedState.inst;qe!==null&&s!==null&&Lf(s,qe.memoizedState.deps)?l.memoizedState=yr(n,u,a,s):(xe.flags|=t,l.memoizedState=yr(1|n,u,a,s))}function R0(t,n){hc(8390656,8,t,n)}function Xf(t,n){dc(2048,8,t,n)}function cy(t){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=cc(),xe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function C0(t){var n=cn().memoizedState;return cy({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function w0(t,n){return dc(4,2,t,n)}function D0(t,n){return dc(4,4,t,n)}function U0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function N0(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,U0.bind(null,n,t),a)}function kf(){}function L0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function O0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),Is){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function qf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=kx(),xe.lanes|=t,$a|=t,a)}function P0(t,n,a,s){return ai(a,n)?a:Wa.current!==null?(t=qf(t,a,s),ai(t,n)||(pn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Ce&261930)===0?(pn=!0,t.memoizedState=a):(t=kx(),xe.lanes|=t,$a|=t,n)}function z0(t,n,a,s,l){var u=jt.p;jt.p=u!==0&&8>u?u:8;var g=At.T,E={};E.types=g!==null?g.types:null,At.T=E,jf(t,!1,n,a);try{var I=l(),Q=At.S;if(Q!==null&&Q(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=ay(I,s);Vo(t,n,ot,ci(t))}else Vo(t,n,s,ci(t))}catch(_t){Vo(t,n,{then:function(){},status:"rejected",reason:_t},ci())}finally{jt.p=u,g!==null&&E.types!==null&&(g.types=E.types),At.T=g}}function uy(){}function Yf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=I0(t).queue;z0(t,l,n,oe,a===null?uy:function(){return B0(t),a(s)})}function I0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function B0(t){var n=I0(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},ci())}function Wf(){return Dn(Hr)}function F0(){return cn().memoizedState}function H0(){return cn().memoizedState}function fy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=qa(a);var s=Ya(n,t,a);s!==null&&($n(s,n,a),zo(s,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function hy(t,n,a){var s=ci();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?V0(n,a):(a=hf(t,n,a,s),a!==null&&($n(a,t,s),X0(a,n,s)))}function G0(t,n,a){var s=ci();Vo(t,n,a,s)}function Vo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))V0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,E=u(g,a);if(l.hasEagerState=!0,l.eagerState=E,ai(E,g))return ql(t,n,l,0),Qe===null&&kl(),!1}catch{}if(a=hf(t,n,l,s),a!==null)return $n(a,t,s),X0(a,n,s),!0}return!1}function jf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&$n(n,t,2)}function pc(t){var n=t.alternate;return t===xe||n!==null&&n===xe}function V0(t,n){vr=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function X0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}var mc={readContext:Dn,use:uc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},k0={readContext:Dn,use:uc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:R0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,U0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var s=t();if(Is){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Xn();if(a!==void 0){var l=a(n);if(Is){fn(!0);try{a(n)}finally{fn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=hy.bind(null,xe,t),[s.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=G0.bind(null,xe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Xn();return qf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=z0.bind(null,xe,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=xe,l=Xn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ce&127)!==0||f0(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,R0(d0.bind(null,s,u,t),[t]),s.flags|=2048,yr(9,{destroy:void 0},h0.bind(null,s,u,a,n),null),a},useId:function(){var t=Xn(),n=Qe.identifierPrefix;if(Ee){var a=ki,s=Xi;a=(s&~(1<<32-Gn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=sy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:b0,useActionState:b0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,xe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Xn().memoizedState=fy.bind(null,xe)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},q0={readContext:Dn,use:uc,useCallback:L0,useContext:Dn,useEffect:Xf,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:D0,useMemo:O0,useReducer:fc,useRef:A0,useState:function(){return fc(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return P0(a,qe.memoizedState,t,n)},useTransition:function(){var t=fc(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:u0,useId:F0,useHostTransitionStatus:Wf,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=cn();return x0(a,qe,t,n)},useMemoCache:Bf,useCacheRefresh:H0,useEffectEvent:C0},dy={readContext:Dn,use:uc,useCallback:L0,useContext:Dn,useEffect:Xf,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:D0,useMemo:O0,useReducer:Hf,useRef:A0,useState:function(){return Hf(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return qe===null?qf(a,t,n):P0(a,qe.memoizedState,t,n)},useTransition:function(){var t=Hf(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:u0,useId:F0,useHostTransitionStatus:Wf,useFormState:T0,useActionState:T0,useOptimistic:function(t,n){var a=cn();return qe!==null?x0(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:H0,useEffectEvent:C0};function Zf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ci(),l=qa(s);l.payload=n,a!=null&&(l.callback=a),n=Ya(t,l,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ci(),l=qa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ya(t,l,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Ya(t,s,a),n!==null&&($n(n,t,a),zo(n,t,a))}};function Y0(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,s)||!Co(l,u):!0}function W0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Bs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function j0(t){Xl(t)}function Z0(t){console.error(t)}function K0(t){Xl(t)}function xc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Q0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(t,n)},a}function J0(t){return t=qa(t),t.tag=3,t}function $0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){Q0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Q0(n,a,s),typeof l!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function py(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ds(n,a,l,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,l)),!1;case 22:return a.flags|=65536,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,l)),!1}throw Error(r(435,a.tag))}return Ph(t,s,l),Ic(),!1}if(Ee)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==gf&&(t=Error(r(422),{cause:s}),Uo(_i(t,a)))):(s!==gf&&(n=Error(r(423),{cause:s}),Uo(_i(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=_i(s,a),l=Qf(t.stateNode,s,l),Rf(t,l),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=_i(u,a),Ko===null?Ko=[u]:Ko.push(u),sn!==4&&(sn=2),n===null)return!0;s=_i(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ts===null||!ts.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=J0(l),$0(l,t,a,s),Rf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),pn=!1;function _n(t,n,a,s){n.child=t===null?i0(n,null,a,s):zs(n,t.child,a,s)}function tx(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var E in s)E!=="ref"&&(g[E]=s[E])}else g=s;return Us(n),s=Of(t,n,a,g,u,l),E=Pf(),t!==null&&!pn?(zf(t,n,l),xa(t,n,l)):(Ee&&E&&Zl(n),n.flags|=1,_n(t,n,s,l),n.child)}function ex(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!df(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,nx(t,n,u,s,l)):(t=Wl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!rh(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,s)&&t.ref===n.ref)return xa(t,n,l)}return n.flags|=1,t=ua(u,s),t.ref=n.ref,t.return=n,n.child=t}function nx(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Co(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,rh(t,l))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,xa(t,n,l)}return $f(t,n,a,s,l)}function ix(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return ax(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?r0(n,u):wf(),o0(n);else return s=n.lanes=536870912,ax(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(tc(n,u.cachePool),r0(n,u),Za(),n.memoizedState=null):(t!==null&&tc(n,null),wf(),Za());return _n(t,n,l,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ax(t,n,a,s,l){var u=Mf();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),wf(),o0(n),t!==null&&Ds(t,n,s,!0),n.childLanes=l,null}function gc(t,n){return n=_c({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function sx(t,n,a){return zs(n,t.child,null,a),t=gc(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function my(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=gc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Uf(n),(t=Je)?(t=Ug(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Vm(t),a.return=n,n.child=a,Mn=n,Je=null)):t=null,t===null)throw Ga(n);return n.lanes=536870912,null}return gc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Uf(n),l)if(n.flags&256)n.flags&=-257,n=sx(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Ds(t,n,a,!1),l=(a&t.childLanes)!==0,pn||l){if(Wa.current===null){if(s=Qe,s!==null&&(g=w(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,As(t,g),$n(s,t,g),Jf;Ic()}n=sx(t,n,a)}else t=u.treeContext,Je=Mi(g.nextSibling),Mn=n,Ee=!0,Ha=null,yi=!1,t!==null&&qm(n,t),n=gc(n,s),n.flags|=134221824;return n}return t=ua(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,l){return Us(n),a=Of(t,n,a,s,void 0,l),s=Pf(),t!==null&&!pn?(zf(t,n,l),xa(t,n,l)):(Ee&&s&&Zl(n),n.flags|=1,_n(t,n,a,l),n.child)}function rx(t,n,a,s,l,u){return Us(n),n.updateQueue=null,a=c0(n,s,a,l),l0(t),s=Pf(),t!==null&&!pn?(zf(t,n,u),xa(t,n,u)):(Ee&&s&&Zl(n),n.flags|=1,_n(t,n,a,u),n.child)}function ox(t,n,a,s,l){if(Us(n),n.stateNode===null){var u=hr,g=a.contextType;typeof g=="object"&&g!==null&&(u=Dn(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Tf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Dn(g):hr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Zf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Kf.enqueueReplaceState(u,u.state,null),Bo(n,s,u,l),Io(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,I=Bs(a,E);u.props=I;var Q=u.context,ot=a.contextType;g=hr,typeof ot=="object"&&ot!==null&&(g=Dn(ot));var _t=a.getDerivedStateFromProps;ot=typeof _t=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ot||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||Q!==g)&&W0(n,u,s,g),ka=!1;var W=n.memoizedState;u.state=W,Bo(n,s,u,l),Io(),Q=n.memoizedState,E||W!==Q||ka?(typeof _t=="function"&&(Zf(n,a,_t,s),Q=n.memoizedState),(I=ka||Y0(n,a,I,s,W,Q,g))?(ot||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),u.props=s,u.state=Q,u.context=g,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Af(t,n),g=n.memoizedProps,ot=Bs(a,g),u.props=ot,_t=n.pendingProps,W=u.context,Q=a.contextType,I=hr,typeof Q=="object"&&Q!==null&&(I=Dn(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==_t||W!==I)&&W0(n,u,s,I),ka=!1,W=n.memoizedState,u.state=W,Bo(n,s,u,l),Io();var it=n.memoizedState;g!==_t||W!==it||ka||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof E=="function"&&(Zf(n,a,E,s),it=n.memoizedState),(ot=ka||Y0(n,a,ot,s,W,it,I)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,it,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,it,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),u.props=s,u.state=it,u.context=I,s=ot):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,br(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=zs(n,t.child,null,l),n.child=zs(n,null,a,l)):_n(t,n,a,l),n.memoizedState=u.state,t=n.child):t=xa(t,n,l),t}function lx(t,n,a,s){return Cs(),n.flags|=256,_n(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Qm()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function cx(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(l?ja(n):Za(),(t=Je)?(t=Ug(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Vm(t),a.return=n,n.child=a,Mn=n,Je=null)):t=null,t===null)throw Ga(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Za(),l=n.mode,u=_c({mode:"hidden",children:u},l),s=Rs(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,g,a),n.memoizedState=th,Xo(null,s)):(ja(n),ih(n,u))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return xy(t,n,u,g,s,I,E,a)}return l?(Za(),l=s.fallback,u=n.mode,E=t.child,I=E.sibling,s=ua(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=ua(I,l):(l=Rs(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Xo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=eh(a):(u=l.cachePool,u!==null?(E=hn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Qm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=nh(t,g,a),n.memoizedState=th,Xo(t.child,s)):(ja(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=_c({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function _c(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return zs(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xy(t,n,a,s,l,u,g,E){if(a)return n.flags&256?(ja(n),n.flags&=-257,vc(t,n,E)):n.memoizedState!==null?(Za(),n.child=t.child,n.flags|=128,null):(Za(),u=l.fallback,g=n.mode,l=_c({mode:"visible",children:l.children},g),u=Rs(u,g,E,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,zs(n,t.child,null,E),l=n.child,l.memoizedState=eh(E),l.childLanes=nh(t,s,E),n.memoizedState=th,Xo(null,l));if(ja(n),ed(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Uo({value:l,source:null,stack:null})),vc(t,n,E)}if(pn||Ds(t,n,E,!1),s=(E&t.childLanes)!==0,pn||s){if(Wa.current!==null)return vc(t,n,E);if(s=Qe,s!==null&&(l=w(s,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,As(t,l),$n(s,t,l),Jf;return td(u)||Ic(),vc(t,n,E)}return td(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Je=Mi(u.nextSibling),Mn=n,Ee=!0,Ha=null,yi=!1,t!==null&&qm(n,t),n=ih(n,l.children),n.flags|=134221824,n)}function ux(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ql(t.return,n,a)}function fx(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Nn.current;if(n.flags&128)return Fo(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Fo(n,g),l==="backwards"&&t!==null?(ah(t),_n(t,n,s,a),ah(t)):_n(t,n,s,a),s=Ee?Do:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ux(t,a,n);else if(t.tag===19)ux(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=fx(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ah(n)),Sc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&rc(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=fx(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Sc(n,!1,l,a,u,s)}return n.child}function hx(t,n,a){var s=n.pendingProps;return Va(n,n.type,s.value),_n(t,n,s.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),$a|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ds(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function gy(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Va(n,hn,t.memoizedState.cache),Cs();break;case 27:case 5:Z(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ja(n),n.flags|=128,null;s=Ds(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?cx(t,n,a):(ja(n),t=xa(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ds(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return sh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Fo(n,Nn.current),s)break;return null;case 22:return n.lanes=0,ix(t,n,a,n.pendingProps);case 24:Va(n,hn,t.memoizedState.cache)}return xa(t,n,a)}function dx(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return pn=!1,gy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(n.flags&1048576)!==0&&km(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Os(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Bs(t,s),n.tag=1,n=ox(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=tx(null,n,t,s,a);break t}else if(l===yt){n.tag=14,n=ex(null,n,t,s,a);break t}else if(l===at){n.tag=10,n.type=t,n=hx(null,n,a);break t}}throw n=Bt(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Bs(s,n.pendingProps),ox(t,n,s,l,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Af(t,n),Bo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Va(n,hn,s),s!==u.cache&&Sf(n,[hn],a,!0),Io(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=lx(t,n,s,a);break t}else if(s!==l){l=_i(Error(r(424)),n),Uo(l),n=lx(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=Mi(t.firstChild),Mn=n,Ee=!0,Ha=null,yi=!0,a=i0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Cs(),s===l){n=xa(t,n,a);break t}_n(t,n,s,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=Bg(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=gg(n.type,n.pendingProps,Tt.current,n)):n.memoizedState=Bg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Z(n),t===null&&Ee&&(s=n.stateNode=Og(n.type,n.pendingProps,Tt.current),Mn=n,yi=!0,l=Je,is(n.type)?(nd=l,Je=Mi(s.firstChild)):Je=l),_n(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((l=s=Je)&&(s=fb(s,n.type,n.pendingProps,yi),s!==null?(n.stateNode=s,Mn=n,Je=Mi(s.firstChild),yi=!1,l=!0):l=!1),l||Ga(n)),Z(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,Wh(l,u)?s=null:g!==null&&Wh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Of(t,n,ry,null,null,a),Hr._currentValue=l),br(t,n),_n(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Je)&&(a=hb(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Mn=n,Je=null,t=!0):t=!1),t||Ga(n)),null;case 13:return cx(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=zs(n,null,s,a):_n(t,n,s,a),n.child;case 11:return tx(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,br(t,n),_n(t,n,s,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return hx(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Us(n),l=Dn(l),s=s(l),n.flags|=1,_n(t,n,s,a),n.child;case 14:return ex(t,n,n.type,n.pendingProps,a);case 15:return nx(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return my(t,n,a);case 22:return ix(t,n,a,n.pendingProps);case 24:return Us(n),s=Dn(hn),t===null?(l=Mf(),l===null&&(l=Qe,u=yf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},Tf(n),Va(n,hn,l)):((t.lanes&a)!==0&&(Af(t,n),Bo(n,null,null,a),Io()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Va(n,hn,s)):(s=u.cache,Va(n,hn,s),s!==l.cache&&Sf(n,[hn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&Zl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:br(t,n),_n(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ga(t){t.flags|=4}function oh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Vg(n,s):Vg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(jx())t.flags|=8192;else throw Ps=nc,Ef}else t.flags&=-16777217}function px(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Xg(n))if(jx())t.flags|=8192;else throw Ps=nc,Ef}function yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Rr|=n)}function ko(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function _y(t,n,a){var s=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(hn),M(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),$e(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(ga(n),u!==null?($e(n),px(n,u)):($e(n),oh(n,l,null,s,a))):u?u!==t.memoizedState?(ga(n),$e(n),px(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ga(n),$e(n),oh(n,l,t,s,a)),null;case 27:if(ht(n),a=Tt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=pt.current,mr(n)?Ym(n):(t=Og(l,s,a),n.stateNode=t,ga(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=pt.current,mr(n))Ym(n);else{var g=el(Tt.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[Pt]=n,u[Vt]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(On(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ga(n)}}return $e(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Tt.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Pt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||dg(t.nodeValue,a)),t||Ga(n,!0)}else t=el(t).createTextNode(s),t[Pt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Pt]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Pt]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yc(n,n.updateQueue),$e(n),null);case 4:return M(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return da(n.type),$e(n),null;case 19:if(Nf(n),s=n.memoizedState,s===null)return $e(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)ko(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,ko(s,!1),t=u.updateQueue,n.updateQueue=t,yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Gm(a,t),a=a.sibling;return Fo(n,Nn.current&1|2),Ee&&fa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&H()>Lc&&(n.flags|=128,l=!0,ko(s,!1),n.lanes=4194304)}else{if(!l)if(t=rc(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,yc(n,t),ko(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Ee)return $e(n),null}else 2*H()-s.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,l=!0,ko(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=H(),t.sibling=null,u=Nn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Fo(n,u):(a=u,q(Un,n),q(Nn,a),Bn===null&&(Bn=n)),Ee&&fa(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return si(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(Ls),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function vy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(hn),M(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(r(340));Cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return M(),null;case 10:return da(n.type),null;case 22:case 23:return si(n),Df(),t!==null&&Jt(Ls),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(hn),null;case 25:return null;default:return null}}function mx(t,n){switch(xf(n),n.tag){case 3:da(hn),M();break;case 26:case 27:case 5:ht(n);break;case 4:M();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:Nf(n);break;case 10:da(n.type);break;case 22:case 23:si(n),Df(),t!==null&&Jt(Ls);break;case 24:da(hn)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(E){Xe(n,n.return,E)}}function Ka(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=n;var I=a,Q=E;try{Q()}catch(ot){Xe(l,I,ot)}}}s=s.next}while(s!==u)}}catch(ot){Xe(n,n.return,ot)}}function xx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{s0(n,a)}catch(s){Xe(t,t.return,s)}}}function gx(t,n,a){a.props=Bs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=la(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=Eg(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new ui(t);m(t.child,!1,cb,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Xe(t,n,E)}}function Ln(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function bc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Dg(t.stateNode,n[a])}function _x(t){for(var n=t.return;n!==null&&(ch(n)&&Dg(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(ch(n)&&ub(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function fh(t,n,a){try{var s=t.stateNode;qy(s,t.type,a,n),s[Vt]=n}catch(l){Xe(t,t.return,l)}}function vx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&is(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||vx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&is(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),bc(t,s),ve=!0;else if(l!==4&&(l===27&&(bc(t,s),s=null,is(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function Mc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),bc(t,s),ve=!0;else if(l!==4&&(l===27&&(bc(t,s),s=null,is(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,s),t=t.sibling;t!==null;)Mc(t,n,a,s),t=t.sibling}function Sx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);On(n,s,a),n[Pt]=t,n[Vt]=a}catch(u){Xe(t,t.return,u)}}var Ec=!1,ri=null;function yx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ec=!0)}var Yi=null;function bx(){var t=Yi;return Yi=null,t}var Kn=0;function Mr(t,n,a,s,l){return Kn=0,Mx(t.child,n,a,s,l)}function Mx(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var E=Kh(g);s.push(E),E.view&&(u=!0)}else u||Kh(g).view&&(u=!0);Ec=!0,bg(g,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Mx(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function Wi(t,n){for(;t!==null;)t.tag===5?Mg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Tc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Tc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Mr(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=la(s,a),u=ca(s.default,a.paired?s.share:s.enter);u!=="none"?Mr(t,l,u,null,!1)?(Tc(t),a.paired||n||Ur(t,s.onEnter)):Wi(t.child,!1):Tc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Tc(t)}function mh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=ca(a.default,a.share);if(u!=="none"&&(Mr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Ur(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function xh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),s=ri!==null?ri.get(a):void 0,l=ca(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Mr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ri.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Wi(t.child,!1)),ri!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t),t=t.sibling;else ri!==null&&mh(t)}function Ex(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Mr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ex(t);t=t.sibling}}function gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}gh(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else gh(t)}function Tx(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Tx(t),t=t.sibling}function _h(t,n,a,s,l,u,g){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&Kn<u.length){var Q=u[Kn],ot=Kh(I);(Q.view||ot.view)&&(E=!0);var _t;if(_t=(t.flags&4)===0)if(ot.clip)_t=!0;else{_t=Q.rect;var W=ot.rect;_t=_t.y!==W.y||_t.x!==W.x||_t.height!==W.height||_t.width!==W.width}_t&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&bg(I,Kn===0?a:a+"_"+Kn,l),E&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(I,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:_h(t,n.child,a,s,l,u,g)&&(E=!0));n=n.sibling}return E}function Ax(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=la(a,s),u=ca(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Kn=0,l=_h(s,E,l,l,u,g,!1),(t.flags&4)!==0&&l&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ax(t);t=t.sibling}}var En=!1,He=!1,ji=!1,vh=!1,Rx=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Zi=!1,Wo=!1,Rc=!1,Sh=!1;function Sy(t,n,a){if(t=t.containerInfo,qh=Gr,t=Um(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var E=0,I=-1,Q=-1,ot=0,_t=0,W=t,it=null;e:for(;;){for(var Ft;W!==s||u!==0&&W.nodeType!==3||(I=E+u),W!==g||l!==0&&W.nodeType!==3||(Q=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(Ft=W.firstChild)!==null;)it=W,W=Ft;for(;;){if(W===t)break e;if(it===s&&++ot===u&&(I=E),it===g&&++_t===l&&(Q=E),(Ft=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Ft}s=I===-1||Q===-1?null:{start:I,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yh={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&xh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&yx(t),Cc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&xh(s),Cc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&yx(t),Cc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&Ex(t),Cc(a))}}ri=null}function Cc(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Bs(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(E){Xe(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=la(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ca(l.default,l.update),l!=="none"&&Mr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Cx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&qo(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Xe(a,a.return,g)}else{var l=Bs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Xe(a,a.return,g)}}s&64&&xx(a),s&512&&qi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{s0(t,n)}catch(g){Xe(a,a.return,g)}}break;case 27:n===null&&s&4&&Sx(a);case 26:case 5:Ki(t,a),n===null&&s&4&&uh(a),s&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&Nx(t,a);break;case 13:Ki(t,a),s&4&&Lx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ny.bind(null,a),db(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var u=n!==null&&n.memoizedState!==null||He;n=En,l=He,En=s,(He=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ni(t,a,s)):Ki(t,a),En=n,He=l}break;case 30:Ki(t,a),s&512&&qi(a,a.return);break;case 7:s&512&&qi(a,a.return);default:Ki(t,a)}}function yh(t,n){for(t=t.child;t!==null;)wx(t,n),t=t.sibling}function wx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Xe(t,t.return,I)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ve=!0}catch(I){Xe(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?yg(E,!0):yg(t.stateNode,!1)}catch(I){Xe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:wx(a,s);break t;case 22:a.memoizedState===null&&bh(a,s);break t;default:bh(a,s)}}t=t.sibling}}function Dx(t){var n=t.alternate;n!==null&&(t.alternate=null,Dx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ke(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Di(t,n,a){for(a=a.child;a!==null;)Ux(t,n,a),a=a.sibling}function Ux(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:He||Ln(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||Ln(a,n),Yo(a);var s=en,l=Qn;is(a.type)&&(en=a.stateNode,Qn=!1),Di(t,n,a),Pg(a.stateNode,a.type,a.memoizedProps),en=s,Qn=l;break;case 5:He||Ln(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),s=en,l=Qn,en=null,Di(t,n,a),en=s,Qn=l,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),ve=!0}catch(u){Xe(a,n,u)}else try{en.removeChild(a.stateNode),ve=!0}catch(u){Xe(a,n,u)}break;case 18:en!==null&&(Qn?(t=en,Sg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):Sg(en,a.stateNode));break;case 4:s=en,l=Qn,en=a.stateNode.containerInfo,Qn=!0,Di(t,n,a),en=s,Qn=l;break;case 0:case 11:case 14:case 15:Ka(2,a,n),He||Ka(4,a,n),Di(t,n,a);break;case 1:He||(Ln(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&gx(a,n,s)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Di(t,n,a),He=s;break;case 30:Ln(a,n),Di(t,n,a);break;case 7:He||Ln(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function Nx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){Xe(n,n.return,a)}}}function Lx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){Xe(n,n.return,a)}}function yy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Rx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Rx),n;default:throw Error(r(435,t.tag))}}function wc(t,n){var a=yy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Ly.bind(null,t,s);s.then(l,l)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(is(I.type)){en=I.stateNode,Qn=!1;break t}break;case 5:en=I.stateNode,Qn=!1;break t;case 3:case 4:en=I.stateNode.containerInfo,Qn=!0;break t}I=I.return}if(en===null)throw Error(r(160));Ux(g,E,u),en=null,Qn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ox(n,t,a),n=n.sibling}var Ui=null;function Ox(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}kn(n,t,a),qn(t),l&4&&(Ka(3,t,t.return),qo(3,t),Ka(5,t,t.return));break;case 1:kn(n,t,a),qn(t),l&512&&(He||s===null||Ln(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ui,kn(n,t,a),qn(t),l&512&&(He||s===null||Ln(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=gg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Le]||s[Pt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),On(s,n,a),s[Pt]=t,Pe(s),n=s;break t;case"link":if(u=Gg("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),On(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Gg("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),On(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Pt]=t,Pe(s),n=s}t.stateNode=n}else En||rd(u,t.type,t.stateNode);else t.stateNode=Hg(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):l.count--,a===null?En||rd(u,t.type,t.stateNode):Hg(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),qn(t),l&512&&(He||s===null||Ln(s,s.return)),s!==null&&l&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=ji,ji=!1,kn(n,t,a),ji=u,qn(t),l&512&&(He||s===null||Ln(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),ve=!0}catch(ot){Xe(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(vh=!0);break;case 6:if(kn(n,t,a),qn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ve=!0}catch(ot){Xe(t,t.return,ot)}}break;case 3:if(ve=!1,kc=null,u=Ui,Ui=nl(n.containerInfo),kn(n,t,a),Ui=u,qn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ot){Xe(t,t.return,ot)}vh&&(vh=!1,Px(t)),ve=!1;break;case 4:l=ji,ji=En,s=em(),u=Ui,Ui=nl(t.stateNode.containerInfo),kn(n,t,a),qn(t),Ui=u,ve&&Wo&&(Rc=!0),ve=s,ji=l;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nc=H()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var E=En,I=He,Q=ji;En=E||u,ji=Q||u,He=I||g,kn(n,t,a),He=I,ji=Q,En=E,qn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||En||He||(n=g||He,a=En,s=He,En=u||En,He=n,Qa(t,2),En=a,He=s),!u&&ji||yh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:kn(n,t,a),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:l&512&&(He||s===null||Ln(s,s.return)),l=em(),u=Wo,g=(a&335544064)===a,E=t.memoizedProps,Wo=g&&ca(E.default,E.update)!=="none",kn(n,t,a),qn(t),g&&s!==null&&ve&&(t.flags|=4),Wo=u,ve=l;break;case 21:break;case 7:l&512&&(He||s===null||Ln(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(vx(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(ch(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(lh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,I=hh(t);Mc(t,I,E,g);break;case 5:var Q=a.stateNode;a.flags&32&&(sr(Q,""),a.flags&=-33);var ot=hh(t);Mc(t,ot,Q,g);break;case 3:case 4:var _t=a.stateNode.containerInfo,W=hh(t);dh(t,W,_t,g);break;default:throw Error(r(161))}}catch(it){Xe(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Px(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Px(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Er(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)zx(n,t),n=n.sibling;else Ax(n)}function zx(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(Sh=Zi=!1,bx(),Er(n,t),!Zi&&!Rc){if(t=Yi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];Mg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}Yi=null;break;case 5:Er(n,t);break;case 4:s=Zi,Zi=!1,Er(n,t),Zi&&(Rc=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Er(n,t));break;case 30:s=Zi,l=bx(),Zi=!1,Er(n,t),Zi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=la(u,g),g=la(a.memoizedProps,g);var E=ca(u.default,u.update);E==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=_h(t,a,n,g,E,u,!0),Kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Yi=l):l!==null&&(l.push.apply(l,Yi),Yi=l),Zi=(t.flags&32)!==0?!0:s;break;default:Er(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Cx(t,n.alternate,n),n=n.sibling}function Qa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ka(4,a,a.return),Qa(a,s);break;case 1:Ln(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&gx(a,a.return,l),Qa(a,s);break;case 27:(s&2)!==0&&Pg(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Qa(a,s);break;case 6:Yo(a);break;case 26:Ln(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),Qa(a,s);break;case 22:a.memoizedState===null&&Qa(a,s);break;case 30:Ln(a,a.return),Qa(a,s);break;case 7:Ln(a,a.return);default:Qa(a,s)}t=t.sibling}}function Ni(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,E=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ni(l,u,a),qo(4,u);break;case 1:if(Ni(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Xe(s,s.return,ot)}if(s=u,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)a0(Q[l],I)}catch(ot){Xe(s,s.return,ot)}}E&&g&64&&xx(u),qi(u,u.return);break;case 27:(a&2)!==0&&Sx(u);case 5:u.tag!==5&&u.tag!==27||_x(u),Ni(l,u,a),E&&s===null&&g&4&&uh(u),qi(u,u.return);break;case 6:_x(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||En||rd(nl(I.ownerDocument),u.type,I),Ni(l,u,a),E&&s===null&&g&4&&uh(u),qi(u,u.return);break;case 12:Ni(l,u,a);break;case 31:Ni(l,u,a),E&&g&4&&Nx(l,u);break;case 13:Ni(l,u,a),E&&g&4&&Lx(l,u);break;case 22:u.memoizedState===null&&Ni(l,u,a),qi(u,u.return);break;case 30:Ni(l,u,a),qi(u,u.return);break;case 7:qi(u,u.return);default:Ni(l,u,a)}n=n.sibling}}function Mh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function Eh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function bi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Ix(t,n,a,s),n=n.sibling;else l&&Tx(n)}function Ix(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,a,s),u&2048&&qo(9,n);break;case 1:bi(t,n,a,s);break;case 3:bi(t,n,a,s),l&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&No(u)));break;case 12:if(u&2048){bi(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Xe(n,n.return,Q)}}else bi(t,n,a,s);break;case 31:bi(t,n,a,s);break;case 13:bi(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Ac(E),g._visibility&2?bi(t,n,a,s):jo(t,n)):(l&&E!==null&&E.memoizedState!==null&&Ac(n),g._visibility&2?bi(t,n,a,s):(g._visibility|=2,Tr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Mh(E,n);break;case 24:bi(t,n,a,s),u&2048&&Eh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Wi(u.child,!0),Wi(n.child,!0))),bi(t,n,a,s);break;default:bi(t,n,a,s)}}function Tr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,E=a,I=s,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Tr(u,g,E,I,l),qo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?Tr(u,g,E,I,l):jo(u,g):(ot._visibility|=2,Tr(u,g,E,I,l)),l&&Q&2048&&Mh(g.alternate,g);break;case 24:Tr(u,g,E,I,l),l&&Q&2048&&Eh(g.alternate,g);break;default:Tr(u,g,E,I,l)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:jo(a,s),l&2048&&Mh(s.alternate,s);break;case 24:jo(a,s),l&2048&&Eh(s.alternate,s);break;default:jo(a,s)}n=n.sibling}}var Fs=8192;function Hs(t,n,a){if(t.subtreeFlags&Fs)for(t=t.child;t!==null;)Bx(t,n,a),t=t.sibling}function Bx(t,n,a){switch(t.tag){case 26:Hs(t,n,a),t.flags&Fs&&(t.memoizedState!==null?Rb(a,Ui,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&qg(a,t)));break;case 5:Hs(t,n,a),t.flags&Fs&&(t=t.stateNode,(n&335544128)===n&&qg(a,t));break;case 3:case 4:var s=Ui;Ui=nl(t.stateNode.containerInfo),Hs(t,n,a),Ui=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Fs,Fs=16777216,Hs(t,n,a),Fs=s):Hs(t,n,a));break;case 30:if((t.flags&Fs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ri===null&&(ri=new Map),ri.set(s,l)}Hs(t,n,a);break;default:Hs(t,n,a)}}function Fx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Gx(s,t)}Fx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Hx(t),t=t.sibling}function Hx(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&Ka(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):Zo(t);break;default:Zo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Gx(s,t)}Fx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ka(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function Gx(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:No(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,u=s.return;if(Dx(s),s===a){Tn=null;break t}if(l!==null){l.return=u,Tn=l;break t}Tn=u}}}var by={getCacheForType:function(t){var n=Dn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Dn(hn).controller.signal}},My=typeof WeakMap=="function"?WeakMap:Map,Be=0,Qe=null,Te=null,Ce=0,Ve=0,oi=null,Ja=!1,Ar=!1,Th=!1,_a=0,sn=0,$a=0,Gs=0,Uc=0,li=0,Rr=0,Ko=null,Jn=null,Ah=!1,Nc=0,Vx=0,Lc=1/0,Oc=null,ts=null,nn=0,Li=null,Vs=null,Qi=0,Rh=0,Ch=null,Xx=null,Cr=null,wr=null,Dr=null,Qo=0,Pc=null;function ci(){return(Be&2)!==0&&Ce!==0?Ce&-Ce:At.T!==null?Bh():dt()}function kx(){if(li===0)if((Ce&536870912)===0||Ee){var t=Ss;Ss<<=1,(Ss&3932160)===0&&(Ss=262144),li=t}else li=536870912;return t=Un.current,t!==null&&(t.flags|=32),li}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Eg(la(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function $n(t,n,a){(t===Qe&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),es(t,Ce,li,!1)),Ms(t,a),((Be&2)===0||t!==Qe)&&(t===Qe&&((Be&2)===0&&(Gs|=a),sn===4&&es(t,Ce,li,!1)),Ji(t))}function qx(t,n,a){if((Be&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Gi(t,n),l=s?Ay(t,n):Dh(t,n,!0),u=s;do{if(l===0){Ar&&!s&&es(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!Ey(a)){l=Dh(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;l=Ko;var I=E.current.memoizedState.isDehydrated;if(I&&(Nr(E,g).flags|=256),g=Dh(E,g,!1),g!==2&&g!==6){if(Th&&!I){E.errorRecoveryDisabledLanes|=u,Gs|=u,l=4;break t}u=Jn,Jn=l,u!==null&&(Jn===null?Jn=u:Jn.push.apply(Jn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Nr(t,0),es(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:es(s,n,li,!Ja);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Nc+300-H(),10<l)){if(es(s,n,li,!Ja),bs(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=Zh(Yx.bind(null,s,a,Jn,Oc,Ah,n,li,Gs,Rr,Ja,u,"Throttled",-0,0),l);break t}Yx(s,a,Jn,Oc,Ah,n,li,Gs,Rr,Ja,u,null,-0,0)}}break}while(!0);Ji(t)}function Yx(t,n,a,s,l,u,g,E,I,Q,ot,_t,W,it){t.timeoutHandle=-1;var Ft=n.subtreeFlags,Kt=(u&335544064)===u;if(_t=null,(Kt||Ft&8192||(Ft&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},ri=null,Bx(n,u,_t),Kt&&(Ft=_t,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=sl.bind(Ft),Kt.finished.then(Ft,Ft))),Ft=(u&62914560)===u?Nc-H():(u&4194048)===u?Vx-H():0,Ft=Cb(_t,Ft),Ft!==null)){Qi=u,t.cancelPendingCommit=Ft(tg.bind(null,t,n,u,a,s,l,g,E,I,Q,ot,_t,null,W,it)),es(t,u,g,!Q);return}tg(t,n,u,a,s,l,g,E,I,Q,ot,_t)}function Ey(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ai(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function es(t,n,a,s){n=_o(t,n),n&=~Uc,n&=~Gs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Gn(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&Nl(t,a,n)}function zc(){return(Be&6)===0?(Jo(0),!1):!0}function wh(){if(Te!==null){if(Ve===0)var t=Te.return;else t=Te,ha=ws=null,If(t),_r=null,Po=0,t=Te;for(;t!==null;)mx(t.alternate,t),t=t.return;Te=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,jy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,wh(),Qe=t,Te=a=ua(t.current,null),Ce=n,Ve=0,oi=null,Ja=!1,Ar=Gi(t,n),Th=!1,Rr=li=Uc=Gs=$a=sn=0,Jn=Ko=null,Ah=!1,_a=_o(t,n),kl(),a}function Wx(t,n){xe=null,At.H=mc,n===gr||n===ec?(n=t0(),Ve=3):n===Ef?(n=t0(),Ve=4):Ve=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Te===null&&(sn=1,xc(t,_i(n,t.current)))}function jx(){var t=Un.current;return t===null?!0:(Ce&4194048)===Ce?Bn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Bn:!1}function Zx(){var t=At.H;return At.H=mc,t===null?mc:t}function Kx(){var t=At.A;return At.A=by,t}function Ic(){sn=4,Ja||(Ce&4194048)!==Ce&&Un.current!==null||(Ar=!0),($a&134217727)===0&&(Gs&134217727)===0||Qe===null||es(Qe,Ce,li,!1)}function Dh(t,n,a){var s=Be;Be|=2;var l=Zx(),u=Kx();(Qe!==t||Ce!==n)&&(Oc=null,Nr(t,n)),n=!1;var g=sn;t:do try{if(Ve!==0&&Te!==null){var E=Te,I=oi;switch(Ve){case 8:wh(),g=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var Q=Ve;if(Ve=0,oi=null,Lr(t,E,I,Q),a&&Ar){g=0;break t}break;default:Q=Ve,Ve=0,oi=null,Lr(t,E,I,Q)}}Ty(),g=sn;break}catch(ot){Wx(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ha=ws=null,Be=s,At.H=l,At.A=u,Te===null&&(Qe=null,Ce=0,kl()),g}function Ty(){for(;Te!==null;)Qx(Te)}function Ay(t,n){var a=Be;Be|=2;var s=Zx(),l=Kx();Qe!==t||Ce!==n?(Oc=null,Lc=H()+500,Nr(t,n)):Ar=Gi(t,n);t:do try{if(Ve!==0&&Te!==null){n=Te;var u=oi;e:switch(Ve){case 1:Ve=0,oi=null,Lr(t,n,u,1);break;case 2:case 9:if(Jm(u)){Ve=0,oi=null,Jx(n);break}n=function(){Ve!==2&&Ve!==9||Qe!==t||(Ve=7),Ji(t)},u.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Jm(u)?(Ve=0,oi=null,Jx(n)):(Ve=0,oi=null,Lr(t,n,u,7));break;case 5:var g=null;switch(Te.tag){case 26:g=Te.memoizedState;case 5:case 27:var E=Te;if(g?Xg(g):E.stateNode.complete){Ve=0,oi=null;var I=E.sibling;if(I!==null)Te=I;else{var Q=E.return;Q!==null?(Te=Q,Bc(Q)):Te=null}break e}}Ve=0,oi=null,Lr(t,n,u,5);break;case 6:Ve=0,oi=null,Lr(t,n,u,6);break;case 8:wh(),sn=6;break t;default:throw Error(r(462))}}Ry();break}catch(ot){Wx(t,ot)}while(!0);return ha=ws=null,At.H=s,At.A=l,Be=a,Te!==null?0:(Qe=null,Ce=0,kl(),sn)}function Ry(){for(;Te!==null&&!qt();)Qx(Te)}function Qx(t){var n=dx(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Bc(t):Te=n}function Jx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=rx(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=rx(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:If(n);var s=n;s===Mn&&(Ee?(Kl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Kl(s),Ee=!0));default:mx(a,n),n=Te=Gm(n,_a),n=dx(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Bc(t):Te=n}function Lr(t,n,a,s){ha=ws=null,If(n),_r=null,Po=0;var l=n.return;try{if(py(t,l,n,a,Ce)){sn=1,xc(t,_i(a,t.current)),Te=null;return}}catch(u){if(l!==null)throw Te=l,u;sn=1,xc(t,_i(a,t.current)),Te=null;return}n.flags&32768?(Ee||s===1?t=!0:Ar||(Ce&536870912)!==0?t=!1:(Ja=t=!0,(s===2||s===9||s===3||s===6)&&(s=Un.current,s!==null&&s.tag===13&&(s.flags|=16384))),$x(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){$x(n,Ja);return}t=n.return;var a=_y(n.alternate,n,_a);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);sn===0&&(sn=5)}function $x(t,n){do{var a=vy(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);sn=6,Te=null}function tg(t,n,a,s,l,u,g,E,I,Q,ot,_t){t.cancelPendingCommit=null;do Fc();while(nn!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Te=Qe=null,Ce=0),Vs=n,Li=t,Qi=a,Ch=l,Xx=s,Cy(t,n,a,g,E,I,_t)}}function Cy(t,n,a,s,l,u,g){var E=n.lanes|n.childLanes;if(Rh=E,E|=ff,Gu(t,a,E,s,l,u),wr=null,(a&335544064)===a?(Dr=ny(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Oy(Rt,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ec=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null,l=jt.p,jt.p=2,u=Be,Be|=4;try{Sy(t,n,a)}finally{Be=u,jt.p=l,At.T=s}}nn=1,Ec?Cr=tb(g,t.containerInfo,Dr,Uh,Nh,Dy,Lh,Oh,wy):(Uh(),Nh(),Lh())}function wy(t){if(nn!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function Dy(){nn===3&&(nn=0,zx(Vs,Li),nn=4)}function Uh(){if(nn===1){nn=0;var t=Li,n=Vs,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null;var l=jt.p;jt.p=2;var u=Be;Be|=4;try{Wo=Rc=!1,Ox(n,t,a),a=Yh;var g=Um(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&Dm(E.ownerDocument.documentElement,E)){if(I!==null&&rf(E)){var Q=I.start,ot=I.end;if(ot===void 0&&(ot=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(ot,E.value.length);else{var _t=E.ownerDocument||document,W=_t&&_t.defaultView||window;if(W.getSelection){var it=W.getSelection(),Ft=E.textContent.length,Kt=Math.min(I.start,Ft),ge=I.end===void 0?Kt:Math.min(I.end,Ft);!it.extend&&Kt>ge&&(g=ge,ge=Kt,Kt=g);var K=wm(E,Kt),V=wm(E,ge);if(K&&V&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var nt=_t.createRange();nt.setStart(K.node,K.offset),it.removeAllRanges(),Kt>ge?(it.addRange(nt),it.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),it.addRange(nt))}}}}for(_t=[],it=E;it=it.parentNode;)it.nodeType===1&&_t.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<_t.length;E++){var gt=_t[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Gr=!!qh,Yh=qh=null}finally{Be=u,jt.p=l,At.T=s}}t.current=n,nn=2}}function Nh(){if(nn===2){nn=0;var t=Li,n=Vs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var s=jt.p;jt.p=2;var l=Be;Be|=4;try{Cx(t,n.alternate,n)}finally{Be=l,jt.p=s,At.T=a}}nn=3}}function Lh(){if(nn===4||nn===3){nn=0;var t=Cr;Cr=null,ue();var n=Li,a=Vs,s=Qi,l=Xx,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Vs=Li=null,eg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ts=null),ft(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=At.T,u=jt.p,jt.p=2,At.T=null;try{for(var g=n.onRecoverableError,E=0;E<l.length;E++){var I=l[E];g(I.value,{componentStack:I.stack})}}finally{At.T=a,jt.p=u}}if(l=wr,g=Dr,Dr=null,l!==null&&(wr=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Fc(),Ji(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Pc?Qo++:(Qo=0,Pc=n):(Qo=0,Pc=null),Jo(0)}}function eg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Fc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Uh(),Nh(),Lh(),Oh()}function Oh(){if(nn!==5)return!1;var t=Li,n=Rh;Rh=0;var a=ft(Qi),s=At.T,l=jt.p;try{jt.p=32>a?32:a,At.T=null,a=Ch,Ch=null;var u=Li,g=Qi;if(nn=0,Vs=Li=null,Qi=0,(Be&6)!==0)throw Error(r(331));var E=Be;if(Be|=4,Hx(u.current),Ix(u,u.current,g,a),Be=E,Jo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ne,u)}catch{}return!0}finally{jt.p=l,At.T=s,eg(t,n)}}function ng(t,n,a){n=_i(a,n),n=Qf(t.stateNode,n,2),t=Ya(t,n,2),t!==null&&(Ms(t,2),Ji(t))}function Xe(t,n,a){if(t.tag===3)ng(t,t,a);else for(;n!==null;){if(n.tag===3){ng(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ts===null||!ts.has(s))){t=_i(a,t),a=J0(2),s=Ya(n,a,2),s!==null&&($0(a,s,n,t),Ms(s,2),Ji(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new My;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Th=!0,l.add(a),t=Uy.bind(null,t,n,a),n.then(t,t))}function Uy(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ce&a)===a&&((sn===4||sn===3&&(Ce&62914560)===Ce&&300>H()-Nc)&&(Be&2)===0?Nr(t,0):Uc|=a,Rr===Ce&&(Rr=0)),Ji(t)}function ig(t,n){n===0&&(n=Ul()),t=As(t,n),t!==null&&(Ms(t,n),Ji(t))}function Ny(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ig(t,a)}function Ly(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ig(t,a)}function Oy(t,n){return ee(t,n)}var Or=null,Pr=null,zh=!1,Hc=!1,Ih=!1,ns=0;function Ji(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Hc=!0,zh||(zh=!0,zy())}function Jo(t,n){if(!Ih&&Hc){Ih=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-Gn(42|t)+1)-1,u&=l&~(g&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,og(s,u))}else u=Ce,u=bs(s,s===Qe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Gi(s,u)||(a=!0,og(s,u));s=s.next}while(a);Ih=!1}}function Py(){ag()}function ag(){Hc=zh=!1;var t=0;ns!==0&&Wy()&&(t=ns);for(var n=H(),a=null,s=Or;s!==null;){var l=s.next,u=sg(s,n);u===0?(s.next=null,a===null?Or=l:a.next=l,l===null&&(Pr=a)):(a=s,(t!==0||(u&3)!==0)&&(Hc=!0)),s=l}nn!==0&&nn!==5||Jo(t),ns!==0&&(ns=0)}function sg(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Gn(u),E=1<<g,I=l[g];I===-1?((E&a)===0||(E&s)!==0)&&(l[g]=Dl(E,n)):I<=n&&(t.expiredLanes|=E),u&=~E}if(n=Qe,a=Ce,a=bs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ie(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Gi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ie(s),ft(a)){case 2:case 8:a=It;break;case 32:a=Rt;break;case 268435456:a=Zt;break;default:a=Rt}return s=rg.bind(null,t),a=ee(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ie(s),t.callbackPriority=2,t.callbackNode=null,2}function rg(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var s=Ce;return s=bs(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(qx(t,s,n),sg(t,H()),t.callbackNode!=null&&t.callbackNode===a?rg.bind(null,t):null)}function og(t,n){if(Fc())return null;qx(t,n,!0)}function zy(){Zy(function(){(Be&6)!==0?ee(zt,Py):ag()})}function Bh(){if(ns===0){var t=Ns;t===0&&(t=Pa,Pa<<=1,(Pa&261888)===0&&(Pa=256)),ns=t}return ns}function lg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Iy(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=lg((l[Vt]||null).action),g=s.submitter;g&&(n=(n=g[Vt]||null)?lg(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var E=new Hl("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ns!==0){var I=new FormData(l,g);Yf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(E.preventDefault(),I=new FormData(l,g),Yf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],By=Hh.toLowerCase(),Fy=Hh[0].toUpperCase()+Hh.slice(1);wi(By,"on"+Fy)}wi(Om,"onAnimationEnd"),wi(Pm,"onAnimationIteration"),wi(zm,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(jS,"onTransitionRun"),wi(ZS,"onTransitionStart"),wi(KS,"onTransitionCancel"),wi(Im,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Ie("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ie("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ie("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ie("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function cg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var E=s[g],I=E.instance,Q=E.currentTarget;if(E=E.listener,I!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=Q;try{u(l)}catch(ot){Xl(ot)}l.currentTarget=null,u=I}else for(g=0;g<s.length;g++){if(E=s[g],I=E.instance,Q=E.currentTarget,E=E.listener,I!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=Q;try{u(l)}catch(ot){Xl(ot)}l.currentTarget=null,u=I}}}}function Ae(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(ug(n,t,2,!1),a.add(s))}function Gh(t,n,a){var s=0;n&&(s|=4),ug(a,t,s,n)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Gc]){t[Gc]=!0,In.forEach(function(a){a!=="selectionchange"&&(Hy.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gc]||(n[Gc]=!0,Gh("selectionchange",!1,n))}}function ug(t,n,a,s){switch($g(n)){case 2:var l=Nb;break;case 8:l=Lb;break;default:l=ld}a=l.bind(null,n,a,t),l=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Xh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var E=s.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Ue(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=u=g;continue t}E=E.parentNode}}s=s.return}um(function(){var Q=u,ot=Wu(a),_t=[];t:{var W=Bm.get(t);if(W!==void 0){var it=Hl,Ft=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":it=ES;break;case"focusin":Ft="focus",it=$u;break;case"focusout":Ft="blur",it=$u;break;case"beforeblur":case"afterblur":it=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=hS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=wS;break;case Om:case Pm:case zm:it=mS;break;case Im:it=US;break;case"scroll":case"scrollend":it=uS;break;case"wheel":it=LS;break;case"copy":case"cut":case"paste":it=gS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=mm;break;case"submit":it=RS;break;case"toggle":case"beforetoggle":it=PS}var Kt=(n&4)!==0,ge=!Kt&&(t==="scroll"||t==="scrollend"),K=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var V=Q,nt;V!==null;){var gt=V;if(nt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||nt===null||K===null||(gt=yo(V,K),gt!=null&&Kt.push(tl(V,gt,nt))),ge)break;V=V.return}0<Kt.length&&(W=new it(W,Ft,null,a,ot),_t.push({event:W,listeners:Kt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==Yu&&(Ft=a.relatedTarget||a.fromElement)&&(Ue(Ft)||Ft[kt]))break t;(W||it)&&(Ft=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=Q,it=it?Ue(it):null,it!==null&&(ge=f(it),Kt=it.tag,it!==ge||Kt!==5&&Kt!==27&&Kt!==6)&&(it=null)):(W=null,it=Q),W!==it&&(Kt=dm,gt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=mm,gt="onPointerLeave",K="onPointerEnter",V="pointer"),ge=W==null?Ft:Ge(W),nt=it==null?Ft:Ge(it),Ft=new Kt(gt,V+"leave",W,a,ot),Ft.target=ge,Ft.relatedTarget=nt,gt=null,Ue(ot)===Q&&(Kt=new Kt(K,V+"enter",it,a,ot),Kt.target=nt,Kt.relatedTarget=ge,gt=Kt),ge=gt,Kt=W&&it?L(W,it,Gy):null,W!==null&&fg(_t,Ft,W,Kt,!1),it!==null&&ge!==null&&fg(_t,ge,it,Kt,!0)))}t:{if(W=Q?Ge(Q):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Wt=Mm;else if(ym(W))if(Em)Wt=qS;else{Wt=XS;var we=VS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&qu(Q.elementType)&&(Wt=Mm):Wt=kS;if(Wt&&(Wt=Wt(t,Q))){bm(_t,Wt,a,ot);break t}we&&we(t,W,Q)}switch(we=Q?Ge(Q):window,t){case"focusin":(ym(we)||we.contentEditable==="true")&&(cr=we,of=Q,wo=null);break;case"focusout":wo=of=cr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Nm(_t,a,ot);break;case"selectionchange":if(WS)break;case"keydown":case"keyup":Nm(_t,a,ot)}var te;if(ef)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else lr?vm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(xm&&a.locale!=="ko"&&(lr||re!=="onCompositionStart"?re==="onCompositionEnd"&&lr&&(te=fm()):(Ia=ot,Ku="value"in Ia?Ia.value:Ia.textContent,lr=!0)),we=Vc(Q,re),0<we.length&&(re=new pm(re,t,null,a,ot),_t.push({event:re,listeners:we}),te?re.data=te:(te=Sm(a),te!==null&&(re.data=te)))),(te=IS?BS(t,a):FS(t,a))&&(re=Vc(Q,"onBeforeInput"),0<re.length&&(we=new pm("onBeforeInput","beforeinput",null,a,ot),_t.push({event:we,listeners:re}),we.data=te)),Iy(_t,t,Q,a,ot)}cg(_t,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=yo(t,a),l!=null&&s.unshift(tl(t,l,u)),l=yo(t,n),l!=null&&s.push(tl(t,l,u))),t.tag===3)return s;t=t.return}return[]}function Gy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function fg(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var E=a,I=E.alternate,Q=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||Q===null||(I=Q,l?(Q=yo(a,u),Q!=null&&g.unshift(tl(a,Q,I))):l||(Q=yo(a,u),Q!=null&&g.push(tl(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var Vy=/\r\n?/g,Xy=/\u0000|\uFFFD/g;function hg(t){return(typeof t=="string"?t:""+t).replace(Vy,`
`).replace(Xy,"")}function dg(t,n){return n=hg(n),hg(t)===n}function ke(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Pl(t,"class",s);break;case"tabIndex":Pl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,s);break;case"style":lm(t,s,u);return;case"data":if(n!=="object"){Pl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",l.name,l,null),ke(t,n,"formEncType",l.formEncType,l,null),ke(t,n,"formMethod",l.formMethod,l,null),ke(t,n,"formTarget",l.formTarget,l,null)):(ke(t,n,"encType",l.encType,l,null),ke(t,n,"method",l.method,l,null),ke(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Ol(t,"popover",s);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ol(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=lS.get(a)||a,Ol(t,a,s);else return}ve=!0}function kh(t,n,a,s,l,u){switch(a){case"style":lm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!za.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Vt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}ve=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ol(t,a,s)}return}ve=!0}function On(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,u,g,a,null)}}l&&ke(t,n,"srcSet",a.srcSet,a,null),s&&ke(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var E=u=g=l=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var ot=a[s];if(ot!=null)switch(s){case"name":l=ot;break;case"type":g=ot;break;case"checked":I=ot;break;case"defaultChecked":Q=ot;break;case"value":u=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:ke(t,n,s,ot,a,null)}}am(t,u,E,I,Q,g,l,!1);return;case"select":Ae("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":u=E;break;case"defaultValue":g=E;break;case"multiple":s=E;default:ke(t,n,l,E,a,null)}n=u,a=g,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":s=E;break;case"defaultValue":l=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:ke(t,n,g,E,a,null)}rm(t,s,l,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":ke(t,n,I,s,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<$o.length;s++)Ae($o[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,Q,s,a,null)}return;default:if(qu(n)){for(ot in a)a.hasOwnProperty(ot)&&(s=a[ot],s!==void 0&&kh(t,n,ot,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&ke(t,n,E,s,a,null))}var ky={};function qy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,E=null,I=null,Q=null,ot=null;for(it in a){var _t=a[it];if(a.hasOwnProperty(it)&&_t!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=_t;default:s.hasOwnProperty(it)||ke(t,n,it,null,s,_t)}}for(var W in s){var it=s[W];if(_t=a[W],s.hasOwnProperty(W)&&(it!=null||_t!=null))switch(W){case"type":it!==_t&&(ve=!0),u=it;break;case"name":it!==_t&&(ve=!0),l=it;break;case"checked":it!==_t&&(ve=!0),Q=it;break;case"defaultChecked":it!==_t&&(ve=!0),ot=it;break;case"value":it!==_t&&(ve=!0),g=it;break;case"defaultValue":it!==_t&&(ve=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==_t&&ke(t,n,W,it,s,_t)}}Xu(t,g,E,I,Q,ot,u,l);return;case"select":it=g=E=W=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":it=I;default:s.hasOwnProperty(u)||ke(t,n,u,null,s,I)}for(l in s)if(u=s[l],I=a[l],s.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(ve=!0),W=u;break;case"defaultValue":u!==I&&(ve=!0),E=u;break;case"multiple":u!==I&&(ve=!0),g=u;default:u!==I&&ke(t,n,l,u,s,I)}n=E,a=g,s=it,W!=null?ar(t,!!a,W,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ke(t,n,E,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(ve=!0),W=l;break;case"defaultValue":l!==u&&(ve=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&ke(t,n,g,l,s,u)}sm(t,W,it);return;case"option":for(var Ft in a)W=a[Ft],a.hasOwnProperty(Ft)&&W!=null&&!s.hasOwnProperty(Ft)&&(Ft==="selected"?t.selected=!1:ke(t,n,Ft,null,s,W));for(I in s)W=s[I],it=a[I],s.hasOwnProperty(I)&&W!==it&&(W!=null||it!=null)&&(I==="selected"?(W!==it&&(ve=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):ke(t,n,I,W,s,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)W=a[Kt],a.hasOwnProperty(Kt)&&W!=null&&!s.hasOwnProperty(Kt)&&ke(t,n,Kt,null,s,W);for(Q in s)if(W=s[Q],it=a[Q],s.hasOwnProperty(Q)&&W!==it&&(W!=null||it!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:ke(t,n,Q,W,s,it)}return;default:if(qu(n)){for(var ge in a)W=a[ge],a.hasOwnProperty(ge)&&W!==void 0&&!s.hasOwnProperty(ge)&&kh(t,n,ge,void 0,s,W);for(ot in s)W=s[ot],it=a[ot],!s.hasOwnProperty(ot)||W===it||W===void 0&&it===void 0||kh(t,n,ot,W,s,it);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!s.hasOwnProperty(K)&&ke(t,n,K,null,s,W);for(_t in s)W=s[_t],it=a[_t],!s.hasOwnProperty(_t)||W===it||W==null&&it==null||ke(t,n,_t,W,s,it)}function pg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Yy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,E=l.duration;if(u&&E&&pg(g)){for(g=0,E=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>E)break;var ot=I.transferSize,_t=I.initiatorType;ot&&pg(_t)&&(I=I.responseEnd,g+=ot*(I<E?1:(E-Q)/(I-Q)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function mg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function gg(t,n,a,s){return a=el(a).createElement(t),a[Pt]=s,a[Vt]=n,On(a,t,n),Pe(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function Wy(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,jy=typeof clearTimeout=="function"?clearTimeout:void 0,_g=typeof Promise=="function"?Promise:void 0,vg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,Zy=typeof queueMicrotask=="function"?queueMicrotask:typeof _g<"u"?function(t){return _g.resolve(null).then(t).catch(Ky)}:Zh;function Ky(t){setTimeout(function(){throw t})}function is(t){return t==="head"}function Sg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var u=a.firstChild;u;){var g=u.nextSibling,E=u.nodeName;u[Le]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&id(t.ownerDocument.body);a=l}while(a);Vr(n)}function yg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function bg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Mg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Qy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Qy(n,a,t)}function Jy(t){return t.documentElement.clientHeight}function $y(t){this.addEventListener("load",t),this.addEventListener("error",t)}function tb(t,n,a,s,l,u,g,E,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var W=Q.defaultView,it=W.navigation&&W.navigation.transition,Ft=Q.fonts.status;s();var Kt=[];if(Ft==="loaded"&&(Jy(Q),Q.fonts.status==="loading"&&Kt.push(Q.fonts.ready)),Ft=Kt.length,t!==null)for(var ge=t.suspenseyImages,K=0,V=0;V<ge.length;V++){var nt=ge[V];if(!nt.complete){var gt=nt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<W.innerHeight&&gt.left<W.innerWidth){if(K+=kg(nt),K>qc){Kt.length=Ft;break}nt=new Promise($y.bind(nt)),Kt.push(nt)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,W]):W).then(u,u);if(l(),it)return it.finished.then(u,u);u()},types:a});Q.__reactViewTransition=ot;var _t=[];return ot.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Ft=W[it],Kt=Ft.effect,ge=Kt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){_t.push(Ft),Ft=Kt.getKeyframes();for(var K=ge=void 0,V=!0,nt=0;nt<Ft.length;nt++){var gt=Ft[nt],Wt=gt.width;if(ge===void 0)ge=Wt;else if(ge!==Wt){V=!1;break}if(Wt=gt.height,K===void 0)K=Wt;else if(K!==Wt){V=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}V&&ge!==void 0&&K!==void 0&&(Kt.setKeyframes(Ft),V=getComputedStyle(Kt.target,Kt.pseudoElement),V.width!==ge||V.height!==K)&&(V=Ft[0],V.width=ge,V.height=K,V=Ft[Ft.length-1],V.width=ge,V.height=K,Kt.setKeyframes(Ft))}}g()},function(W){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&I(W)}finally{s(),l(),g()}}),ot.finished.finally(function(){for(var W=0;W<_t.length;W++)_t[W].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),E()}),ot}catch{return s(),l(),g(),null}}function Xs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Eg(t){return{name:t,group:new Xs("group",t),imagePair:new Xs("image-pair",t),old:new Xs("old",t),new:new Xs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Ag(u,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=zr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,eb,t,E,s)}this._eventListeners=u}};function eb(t,n,a,s){return y(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Ag(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=zr(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,nb,t,a,l),s.splice(n,1),u!==null&&u()}};function nb(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Tg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ag(t,n,a,s){if(t.length===0)return-1;s=Tg(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&Tg(u.optionsOrUseCapture)===s)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Rg,t,void 0,void 0)};function Rg(t,n){return t.tag===6?!1:(t=y(t),pb(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Rg(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=el(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ib,t,void 0,void 0))};function ib(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,ab,t,void 0,void 0)};function ab(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,sb,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var s=Oi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Oi[n++]=s}Oi.length=n}};function sb(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Oi=[],Jh=!1;function rb(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,mb(function(){Jh=!1;var s=Oi;Oi=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,ob,t,void 0,void 0),t};function ob(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||lb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function lb(t,n,a,s,l){var u=Ue(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=L(a,u,z),n===null?n=!1:(m(n,!0,N,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=L(s,u,z),n===null?n=!1:(m(n,!0,D,u,s),u=_,P=_=null,n=u!==null)),n):!1}function Cg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Cg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Cg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function cb(t,n){return t=y(t),wg(t,n),!1}function wg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Dg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,E=0;E<Oi.length;E++){var I=Oi[E];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Oi[g++]=I)}Oi.length=g,u.observe(t)}),wg(t,n))}function ub(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?rb(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function fb(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Le])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function hb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function Ug(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function db(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Ng(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Lg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function pb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function mb(t){vg(function(){vg(function(n){return t(n)})})}function Og(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Pg(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&ke(t,n,s,null,ky,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Ke(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ke(t)}var Ei=new Map,zg=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=jt.d;jt.d={f:xb,r:gb,D:_b,C:vb,L:Sb,m:yb,X:Mb,S:bb,M:Eb};function xb(){var t=va.f(),n=zc();return t||n}function gb(t){var n=$t(t);n!==null&&n.tag===5&&n.type==="form"?B0(n):va.r(t)}var Ir=typeof document>"u"?null:document;function Ig(t,n,a){var s=Ir;if(s&&typeof n=="string"&&n){var l=xi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),zg.has(l)||(zg.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),On(n,"link",t),Pe(n),s.head.appendChild(n)))}}function _b(t){va.D(t),Ig("dns-prefetch",t,null)}function vb(t,n){va.C(t,n),Ig("preconnect",t,n)}function Sb(t,n,a){va.L(t,n,a);var s=Ir;if(s&&t&&n){var l='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+xi(a.imageSizes)+'"]')):l+='[href="'+xi(t)+'"]';var u=l;switch(n){case"style":u=Br(t);break;case"script":u=Fr(t)}if(!(Ei.has(u)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(il(u))||n==="script"&&s.querySelector(al(u))))){var g=s.createElement("link");On(g,"link",t),n==="style"&&(g[Ze]=!0,g.onload=g.onerror=function(){sa(g)}),Pe(g),s.head.appendChild(g)}}}function yb(t,n){va.m(t,n);var a=Ir;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+xi(s)+'"][href="'+xi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Fr(t)}if(!Ei.has(u)&&(t=O({rel:"modulepreload",href:t},n),Ei.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(u)))return}s=a.createElement("link"),On(s,"link",t),Pe(s),a.head.appendChild(s)}}}function bb(t,n,a){va.S(t,n,a);var s=Ir;if(s&&t){var l=Me(s).hoistableStyles,u=Br(t);n=n||"default";var g=l.get(u);if(!g){var E={loading:0,preload:null};if(g=s.querySelector(il(u)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(u))&&ad(t,a);var I=g=s.createElement("link");Pe(I),On(I,"link",t),I._p=new Promise(function(Q,ot){I.onload=Q,I.onerror=ot}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Xc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(u,g)}}}function Mb(t,n){va.X(t,n);var a=Ir;if(a&&t){var s=Me(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(al(l)),u||(t=O({src:t,async:!0},n),(n=Ei.get(l))&&sd(t,n),u=a.createElement("script"),Pe(u),On(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Eb(t,n){va.M(t,n);var a=Ir;if(a&&t){var s=Me(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(al(l)),u||(t=O({src:t,async:!0,type:"module"},n),(n=Ei.get(l))&&sd(t,n),u=a.createElement("script"),Pe(u),On(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Bg(t,n,a,s){var l=(l=Tt.current)?nl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=Me(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var u=Me(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(il(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Ei.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,u)),Tb(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=Me(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+xi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function Fg(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Tb(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=sa.bind(null,n),On(n,"link",a),Pe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+xi(t)+'"]'}function al(t){return"script[async]"+t}function Hg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(s)return n.instance=s,Pe(s),s;var l=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Pe(s),On(s,"style",l),Xc(s,a.precedence,t),n.instance=s;case"stylesheet":l=Br(a.href);var u=t.querySelector(il(l));if(u)return n.state.loading|=4,n.instance=u,Pe(u),u;s=Fg(a),(l=Ei.get(l))&&ad(s,l),u=(t.ownerDocument||t).createElement("link"),Pe(u);var g=u;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),On(u,"link",s),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Fr(a.src),(l=t.querySelector(al(u)))?(n.instance=l,Pe(l),l):(s=a,(l=Ei.get(u))&&(s=O({},a),sd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Pe(l),On(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Xc(s,a.precedence,t));return n.instance}function Xc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var E=s[g];if(E.dataset.precedence===n)u=E;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var kc=null;function Gg(t,n,a){if(kc===null){var s=new Map,l=kc=new Map;l.set(a,s)}else l=kc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[Le]||u[Pt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var E=s.get(g);E?E.push(u):s.set(g,[u])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ab(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Vg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Xg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function kg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function qg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=kg(n),t.suspenseyImages.push(n)),t=wb.bind(t),n.decode().then(t,t))}function Rb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Br(s.href),u=n.querySelector(il(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Pe(u);return}u=n.ownerDocument||n,s=Fg(s),(l=Ei.get(l))&&ad(s,l),u=u.createElement("link"),Pe(u);var g=u;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),On(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function Cb(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*Yy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Yg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Yg(this)}function wb(){this.imgCount--,Yg(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(Db,t),Yc=null,sl.call(t))}function Db(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var s=a.get(null);else{a=new Map,Yc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=sl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:at,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Ub(t,n,a,s,l,u,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wg(t,n,a,s,l,u,g,E,I,Q,ot,_t){return t=new Ub(t,n,a,g,I,Q,ot,_t,E),n=1,u===!0&&(n|=24),u=Zn(3,null,null,n),t.current=u,u.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Tf(u),t}function jg(t){return t?(t=hr,t):hr}function Zg(t,n,a,s,l,u){l=jg(l),s.context===null?s.context=l:s.pendingContext=l,s=qa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ya(t,s,n),a!==null&&($n(a,t,n),zo(a,t,n))}function Kg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Kg(t,n),(t=t.alternate)&&Kg(t,n)}function Qg(t){if(t.tag===13||t.tag===31){var n=As(t,67108864);n!==null&&$n(n,t,67108864),od(t,67108864)}}function Jg(t){if(t.tag===13||t.tag===31){var n=ci();n=J(n);var a=As(t,n);a!==null&&$n(a,t,n),od(t,n)}}var Gr=!0;function Nb(t,n,a,s){var l=At.T;At.T=null;var u=jt.p;try{jt.p=2,ld(t,n,a,s)}finally{jt.p=u,At.T=l}}function Lb(t,n,a,s){var l=At.T;At.T=null;var u=jt.p;try{jt.p=8,ld(t,n,a,s)}finally{jt.p=u,At.T=l}}function ld(t,n,a,s){if(Gr){var l=cd(s);if(l===null)Xh(t,n,s,jc,a),t_(t,s);else if(Pb(l,t,n,a,s))s.stopPropagation();else if(t_(t,s),n&4&&-1<Ob.indexOf(t)){for(;l!==null;){var u=$t(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=mi(u.pendingLanes);if(g!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-Gn(g);E.entanglements[1]|=I,g&=~I}Ji(u),(Be&6)===0&&(Lc=H()+500,Jo(0))}}break;case 31:case 13:E=As(u,2),E!==null&&$n(E,u,2),zc(),od(u,2)}if(u=cd(s),u===null&&Xh(t,n,s,jc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Xh(t,n,s,null,a)}}function cd(t){return t=Wu(t),ud(t)}var jc=null;function ud(t){if(jc=null,t=Ue(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function $g(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case zt:return 2;case It:return 8;case Rt:case bt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var fd=!1,as=null,ss=null,rs=null,rl=new Map,ol=new Map,os=[],Ob="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function t_(t,n){switch(t){case"focusin":case"focusout":as=null;break;case"dragenter":case"dragleave":ss=null;break;case"mouseover":case"mouseout":rs=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=$t(n),n!==null&&Qg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function Pb(t,n,a,s,l){switch(n){case"focusin":return as=ll(as,t,n,a,s,l),!0;case"dragenter":return ss=ll(ss,t,n,a,s,l),!0;case"mouseover":return rs=ll(rs,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return rl.set(u,ll(rl.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,ol.set(u,ll(ol.get(u)||null,t,n,a,s,l)),!0}return!1}function e_(t){var n=Ue(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,et(t.priority,function(){Jg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,et(t.priority,function(){Jg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yu=s,a.target.dispatchEvent(s),Yu=null}else return n=$t(a),n!==null&&Qg(n),t.blockedOn=a,!1;n.shift()}return!0}function n_(t,n,a){Zc(t)&&a.delete(n)}function zb(){fd=!1,as!==null&&Zc(as)&&(as=null),ss!==null&&Zc(ss)&&(ss=null),rs!==null&&Zc(rs)&&(rs=null),rl.forEach(n_),ol.forEach(n_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,zb)))}var Qc=null;function i_(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var u=$t(a);u!==null&&(t.splice(n,3),n-=3,Yf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Vr(t){function n(I){return Kc(I,t)}as!==null&&Kc(as,t),ss!==null&&Kc(ss,t),rs!==null&&Kc(rs,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<os.length;a++){var s=os[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<os.length&&(a=os[0],a.blockedOn===null);)e_(a),a.blockedOn===null&&os.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[Vt]||null;if(typeof u=="function")g||i_(a);else if(g){var E=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Vt]||null)E=g.formAction;else if(ud(l)!==null)continue}else E=g.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),i_(a)}}}function a_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function hd(t){this._internalRoot=t}Jc.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ci();Zg(a,s,t,n,null,null)},Jc.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Zg(t.current,2,null,t,null,null),zc(),n[kt]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=dt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<os.length&&n!==0&&n<os[a].priority;a++);os.splice(a,0,t),a===0&&e_(t)}};var s_=e.version;if(s_!=="19.3.1")throw Error(r(527,s_,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Ib={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{Ne=$c.inject(Ib),tn=$c}catch{}}return cl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=j0,u=Z0,g=K0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Wg(t,1,!1,null,null,a,s,null,l,u,g,a_),t[kt]=n.current,Vh(t),new hd(n)},cl.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=j0,g=Z0,E=K0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Wg(t,1,!0,n,a??null,s,l,I,u,g,E,a_),n.context=jg(null),a=n.current,s=ci(),s=J(s),l=qa(s),l.callback=null,Ya(a,l,s),a=s,n.current.lanes=a,Ms(n,a),Ji(n),t[kt]=n.current,Vh(t),new Jc(n)},cl.version="19.3.1",cl}var d_;function Yb(){if(d_)return pd.exports;d_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=qb(),pd.exports}var Wb=Yb();const p_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(b=>b(e,S))}},c=()=>e,d={setState:r,getState:c,getInitialState:()=>x,subscribe:p=>(i.add(p),()=>i.delete(p))},x=e=o(r,c,d);return d},jb=(o=>o?p_(o):p_),Zb=o=>o;function Kb(o,e=Zb){const i=j.useSyncExternalStore(o.subscribe,j.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return j.useDebugValue(i),i}const m_=o=>{const e=jb(o),i=r=>Kb(e,r);return Object.assign(i,e),i},Qb=(o=>o?m_(o):m_),ao=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),Jb={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...ao("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...ao("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...ao("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Mv="jkai020.studio.v1";function $b(){try{const o=JSON.parse(localStorage.getItem(Mv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(Jb)}const tM=Qb(o=>({project:$b(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Mv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Vp="181",so={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},eM=0,x_=1,nM=2,Ev=1,iM=2,Ra=3,vs=0,ni=1,Ca=2,Ua=0,ro=1,g_=2,__=3,v_=4,aM=5,Qs=100,sM=101,rM=102,oM=103,lM=104,cM=200,uM=201,fM=202,hM=203,Qd=204,Jd=205,dM=206,pM=207,mM=208,xM=209,gM=210,_M=211,vM=212,SM=213,yM=214,$d=0,tp=1,ep=2,lo=3,np=4,ip=5,ap=6,sp=7,Tv=0,bM=1,MM=2,_s=0,EM=1,TM=2,AM=3,RM=4,CM=5,wM=6,DM=7,Av=300,co=301,uo=302,rp=303,op=304,Iu=306,lp=1e3,wa=1001,cp=1002,di=1003,UM=1004,tu=1005,Ci=1006,_d=1007,$s=1008,na=1009,Rv=1010,Cv=1011,Sl=1012,Xp=1013,tr=1014,Da=1015,po=1016,kp=1017,qp=1018,yl=1020,wv=35902,Dv=35899,Uv=1021,Nv=1022,Hi=1023,bl=1026,Ml=1027,Lv=1028,Yp=1029,Wp=1030,jp=1031,Zp=1033,Mu=33776,Eu=33777,Tu=33778,Au=33779,up=35840,fp=35841,hp=35842,dp=35843,pp=36196,mp=37492,xp=37496,gp=37808,_p=37809,vp=37810,Sp=37811,yp=37812,bp=37813,Mp=37814,Ep=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,Pp=36284,zp=36285,Ip=36286,NM=3200,LM=3201,Ov=0,OM=1,xs="",Ai="srgb",fo="srgb-linear",Du="linear",Ye="srgb",Xr=7680,S_=519,PM=512,zM=513,IM=514,Pv=515,BM=516,FM=517,HM=518,GM=519,y_=35044,b_="300 es",ta=2e3,Uu=2001;function zv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function VM(){const o=Nu("canvas");return o.style.display="block",o}const M_={};function E_(...o){const e="THREE."+o.shift();console.log(e,...o)}function de(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function El(...o){const e=o.join(" ");e in M_||(M_[e]=!0,de(...o))}function XM(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class ir{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=Math.PI/180,Bp=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function kM(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function ul(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const qM={DEG2RAD:Ru};class me{constructor(e=0,i=0){me.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class er{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let x=r[c+0],p=r[c+1],v=r[c+2],m=r[c+3],S=f[h+0],b=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=b,e[i+2]=T,e[i+3]=A;return}if(m!==A||x!==S||p!==b||v!==T){let y=x*S+p*b+v*T+m*A;y<0&&(S=-S,b=-b,T=-T,A=-A,y=-y);let _=1-d;if(y<.9995){const P=Math.acos(y),N=Math.sin(P);_=Math.sin(_*P)/N,d=Math.sin(d*P)/N,x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d}else{x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d;const P=1/Math.sqrt(x*x+p*p+v*v+m*m);x*=P,p*=P,v*=P,m*=P}}e[i]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],x=r[c+1],p=r[c+2],v=r[c+3],m=f[h],S=f[h+1],b=f[h+2],T=f[h+3];return e[i]=d*T+v*m+x*b-p*S,e[i+1]=x*T+v*S+p*m-d*b,e[i+2]=p*T+v*b+d*S-x*m,e[i+3]=v*T-d*m-x*S-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,p=d(r/2),v=d(c/2),m=d(f/2),S=x(r/2),b=x(c/2),T=x(f/2);switch(h){case"XYZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"YXZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"ZXY":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"ZYX":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"YZX":this._x=S*v*m+p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m-S*b*T;break;case"XZY":this._x=S*v*m-p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m+S*b*T;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],x=i[9],p=i[2],v=i[6],m=i[10],S=r+d+m;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(v-x)*b,this._y=(f-p)*b,this._z=(h-c)*b}else if(r>d&&r>m){const b=2*Math.sqrt(1+r-d-m);this._w=(v-x)/b,this._x=.25*b,this._y=(c+h)/b,this._z=(f+p)/b}else if(d>m){const b=2*Math.sqrt(1+d-r-m);this._w=(f-p)/b,this._x=(c+h)/b,this._y=.25*b,this._z=(x+v)/b}else{const b=2*Math.sqrt(1+m-r-d);this._w=(h-c)/b,this._x=(f+p)/b,this._y=(x+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,x=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+c*p-f*x,this._y=c*v+h*x+f*d-r*p,this._z=f*v+h*p+r*x-c*d,this._w=h*v-r*d-c*x-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,c=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,c=-c,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);x=Math.sin(x*p)/v,i=Math.sin(i*p)/v,this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,r=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(T_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(T_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,x=e.w,p=2*(h*c-d*r),v=2*(d*i-f*c),m=2*(f*r-h*i);return this.x=i+x*p+h*m-d*v,this.y=r+x*v+d*p-f*m,this.z=c+x*m+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=c*x-f*d,this.y=f*h-r*x,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new lt,T_=new er;class _e{constructor(e,i,r,c,f,h,d,x,p){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p)}set(e,i,r,c,f,h,d,x,p){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=i,v[4]=f,v[5]=x,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],p=r[1],v=r[4],m=r[7],S=r[2],b=r[5],T=r[8],A=c[0],y=c[3],_=c[6],P=c[1],N=c[4],D=c[7],z=c[2],L=c[5],O=c[8];return f[0]=h*A+d*P+x*z,f[3]=h*y+d*N+x*L,f[6]=h*_+d*D+x*O,f[1]=p*A+v*P+m*z,f[4]=p*y+v*N+m*L,f[7]=p*_+v*D+m*O,f[2]=S*A+b*P+T*z,f[5]=S*y+b*N+T*L,f[8]=S*_+b*D+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*x+c*f*p-c*h*x}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=v*h-d*p,S=d*x-v*f,b=p*f-h*x,T=i*m+r*S+c*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(c*p-v*r)*A,e[2]=(d*r-c*h)*A,e[3]=S*A,e[4]=(v*i-c*x)*A,e[5]=(c*f-d*i)*A,e[6]=b*A,e[7]=(r*x-p*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const x=Math.cos(f),p=Math.sin(f);return this.set(r*x,r*p,-r*(x*h+p*d)+h+e,-c*p,c*x,-c*(-p*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new _e,A_=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R_=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YM(){const o={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(c.r=Na(c.r),c.g=Na(c.g),c.b=Na(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(c.r=oo(c.r),c.g=oo(c.g),c.b=oo(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===xs?Du:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return El("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return El("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[fo]:{primaries:e,whitePoint:r,transfer:Du,toXYZ:A_,fromXYZ:R_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:A_,fromXYZ:R_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),o}const ze=YM();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class WM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{kr===void 0&&(kr=Nu("canvas")),kr.width=e.width,kr.height=e.height;const c=kr.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),r=kr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Na(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Na(i[r]/255)*255):i[r]=Na(i[r]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jM=0;class Kp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(bd(c[h].image)):f.push(bd(c[h]))}else f=bd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?WM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let ZM=0;const Md=new lt;class Wn extends ir{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=wa,c=wa,f=Ci,h=$s,d=Hi,x=na,p=Wn.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=Tl(),this.name="",this.source=new Kp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=x,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case wa:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case wa:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Av;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,c=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const x=e.elements,p=x[0],v=x[4],m=x[8],S=x[1],b=x[5],T=x[9],A=x[2],y=x[6],_=x[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(b+1)/2,z=(_+1)/2,L=(v+S)/4,O=(m+A)/4,k=(T+y)/4;return N>D&&N>z?N<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(N),c=L/r,f=O/r):D>z?D<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),r=L/c,f=k/c):z<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(z),r=O/f,c=k/f),this.set(r,c,f,i),this}let P=Math.sqrt((y-T)*(y-T)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(y-T)/P,this.y=(m-A)/P,this.z=(S-v)/P,this.w=Math.acos((p+b+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class KM extends ir{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const c={width:e,height:i,depth:r.depth},f=new Wn(c);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Kp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends KM{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Iv extends Wn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=di,this.minFilter=di,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class QM extends Wn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=di,this.minFilter=di,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Pi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Pi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Pi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Pi):Pi.fromBufferAttribute(f,h),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),eu.copy(r.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),nu.subVectors(this.max,fl),qr.subVectors(e.a,fl),Yr.subVectors(e.b,fl),Wr.subVectors(e.c,fl),cs.subVectors(Yr,qr),us.subVectors(Wr,Yr),ks.subVectors(qr,Wr);let i=[0,-cs.z,cs.y,0,-us.z,us.y,0,-ks.z,ks.y,cs.z,0,-cs.x,us.z,0,-us.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return!Ed(i,qr,Yr,Wr,nu)||(i=[1,0,0,0,1,0,0,0,1],!Ed(i,qr,Yr,Wr,nu))?!1:(iu.crossVectors(cs,us),i=[iu.x,iu.y,iu.z],Ed(i,qr,Yr,Wr,nu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sa=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Pi=new lt,eu=new Al,qr=new lt,Yr=new lt,Wr=new lt,cs=new lt,us=new lt,ks=new lt,fl=new lt,nu=new lt,iu=new lt,qs=new lt;function Ed(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){qs.fromArray(o,f);const d=c.x*Math.abs(qs.x)+c.y*Math.abs(qs.y)+c.z*Math.abs(qs.z),x=e.dot(qs),p=i.dot(qs),v=r.dot(qs);if(Math.max(-Math.max(x,p,v),Math.min(x,p,v))>d)return!1}return!0}const JM=new Al,hl=new lt,Td=new lt;class Bu{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):JM.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(hl,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Td)),this.expandByPoint(hl.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ya=new lt,Ad=new lt,au=new lt,fs=new lt,Rd=new lt,su=new lt,Cd=new lt;class Qp{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Ad.copy(e).add(i).multiplyScalar(.5),au.copy(i).sub(e).normalize(),fs.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(au),d=fs.dot(this.direction),x=-fs.dot(au),p=fs.lengthSq(),v=Math.abs(1-h*h);let m,S,b,T;if(v>0)if(m=h*x-d,S=h*d-x,T=f*v,m>=0)if(S>=-T)if(S<=T){const A=1/v;m*=A,S*=A,b=m*(m+h*S+2*d)+S*(h*m+S+2*x)+p}else S=f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S=-f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p):S<=T?(m=0,S=Math.min(Math.max(-f,-x),f),b=S*(S+2*x)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(Ad).addScaledVector(au,S),b}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),c=ya.dot(ya)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,x;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,c=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,c=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(e.min.z-S.z)*m,x=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,x=(e.min.z-S.z)*m),r>x||d>c)||((d>r||r!==r)&&(r=d),(x<c||c!==c)&&(c=x),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,c,f){Rd.subVectors(i,e),su.subVectors(r,e),Cd.crossVectors(Rd,su);let h=this.direction.dot(Cd),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;fs.subVectors(this.origin,e);const x=d*this.direction.dot(su.crossVectors(fs,su));if(x<0)return null;const p=d*this.direction.dot(Rd.cross(fs));if(p<0||x+p>h)return null;const v=-d*fs.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y)}set(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=c,_[1]=f,_[5]=h,_[9]=d,_[13]=x,_[2]=p,_[6]=v,_[10]=m,_[14]=S,_[3]=b,_[7]=T,_[11]=A,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(c),p=Math.sin(c),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=-x*m,i[8]=p,i[1]=b+T*p,i[5]=S-A*p,i[9]=-d*x,i[2]=A-S*p,i[6]=T+b*p,i[10]=h*x}else if(e.order==="YXZ"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S+A*d,i[4]=T*d-b,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=b*d-T,i[6]=A+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+b*d,i[1]=b+T*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*p,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=T*p-b,i[8]=S*p+A,i[1]=x*m,i[5]=A*p+S,i[9]=b*p-T,i[2]=-p,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=A-S*m,i[8]=T*m+b,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=b*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=-m,i[8]=p*v,i[1]=S*m+A,i[5]=h*v,i[9]=b*m-T,i[2]=T*m-b,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose($M,e,tE)}lookAt(e,i,r){const c=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),hs.crossVectors(r,fi),hs.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),hs.crossVectors(r,fi)),hs.normalize(),ru.crossVectors(fi,hs),c[0]=hs.x,c[4]=ru.x,c[8]=fi.x,c[1]=hs.y,c[5]=ru.y,c[9]=fi.y,c[2]=hs.z,c[6]=ru.z,c[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],p=r[12],v=r[1],m=r[5],S=r[9],b=r[13],T=r[2],A=r[6],y=r[10],_=r[14],P=r[3],N=r[7],D=r[11],z=r[15],L=c[0],O=c[4],k=c[8],C=c[12],R=c[1],G=c[5],X=c[9],ct=c[13],xt=c[2],at=c[6],Y=c[10],rt=c[14],tt=c[3],yt=c[7],St=c[11],Lt=c[15];return f[0]=h*L+d*R+x*xt+p*tt,f[4]=h*O+d*G+x*at+p*yt,f[8]=h*k+d*X+x*Y+p*St,f[12]=h*C+d*ct+x*rt+p*Lt,f[1]=v*L+m*R+S*xt+b*tt,f[5]=v*O+m*G+S*at+b*yt,f[9]=v*k+m*X+S*Y+b*St,f[13]=v*C+m*ct+S*rt+b*Lt,f[2]=T*L+A*R+y*xt+_*tt,f[6]=T*O+A*G+y*at+_*yt,f[10]=T*k+A*X+y*Y+_*St,f[14]=T*C+A*ct+y*rt+_*Lt,f[3]=P*L+N*R+D*xt+z*tt,f[7]=P*O+N*G+D*at+z*yt,f[11]=P*k+N*X+D*Y+z*St,f[15]=P*C+N*ct+D*rt+z*Lt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],x=e[9],p=e[13],v=e[2],m=e[6],S=e[10],b=e[14],T=e[3],A=e[7],y=e[11],_=e[15];return T*(+f*x*m-c*p*m-f*d*S+r*p*S+c*d*b-r*x*b)+A*(+i*x*b-i*p*S+f*h*S-c*h*b+c*p*v-f*x*v)+y*(+i*p*m-i*d*b-f*h*m+r*h*b+f*d*v-r*p*v)+_*(-c*d*v-i*x*m+i*d*S+c*h*m-r*h*S+r*x*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=e[9],S=e[10],b=e[11],T=e[12],A=e[13],y=e[14],_=e[15],P=m*y*p-A*S*p+A*x*b-d*y*b-m*x*_+d*S*_,N=T*S*p-v*y*p-T*x*b+h*y*b+v*x*_-h*S*_,D=v*A*p-T*m*p+T*d*b-h*A*b-v*d*_+h*m*_,z=T*m*x-v*A*x-T*d*S+h*A*S+v*d*y-h*m*y,L=i*P+r*N+c*D+f*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=P*O,e[1]=(A*S*f-m*y*f-A*c*b+r*y*b+m*c*_-r*S*_)*O,e[2]=(d*y*f-A*x*f+A*c*p-r*y*p-d*c*_+r*x*_)*O,e[3]=(m*x*f-d*S*f-m*c*p+r*S*p+d*c*b-r*x*b)*O,e[4]=N*O,e[5]=(v*y*f-T*S*f+T*c*b-i*y*b-v*c*_+i*S*_)*O,e[6]=(T*x*f-h*y*f-T*c*p+i*y*p+h*c*_-i*x*_)*O,e[7]=(h*S*f-v*x*f+v*c*p-i*S*p-h*c*b+i*x*b)*O,e[8]=D*O,e[9]=(T*m*f-v*A*f-T*r*b+i*A*b+v*r*_-i*m*_)*O,e[10]=(h*A*f-T*d*f+T*r*p-i*A*p-h*r*_+i*d*_)*O,e[11]=(v*d*f-h*m*f-v*r*p+i*m*p+h*r*b-i*d*b)*O,e[12]=z*O,e[13]=(v*A*c-T*m*c+T*r*S-i*A*S-v*r*y+i*m*y)*O,e[14]=(T*d*c-h*A*c-T*r*x+i*A*x+h*r*y-i*d*y)*O,e[15]=(h*m*c-v*d*c+v*r*x-i*m*x-h*r*S+i*d*S)*O,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-c*x,p*x+c*d,0,p*d+c*x,v*d+r,v*x-c*h,0,p*x-c*d,v*x+c*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,p=f+f,v=h+h,m=d+d,S=f*p,b=f*v,T=f*m,A=h*v,y=h*m,_=d*m,P=x*p,N=x*v,D=x*m,z=r.x,L=r.y,O=r.z;return c[0]=(1-(A+_))*z,c[1]=(b+D)*z,c[2]=(T-N)*z,c[3]=0,c[4]=(b-D)*L,c[5]=(1-(S+_))*L,c[6]=(y+P)*L,c[7]=0,c[8]=(T+N)*O,c[9]=(y-P)*O,c[10]=(1-(S+A))*O,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=jr.set(c[0],c[1],c[2]).length();const h=jr.set(c[4],c[5],c[6]).length(),d=jr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],zi.copy(this);const p=1/f,v=1/h,m=1/d;return zi.elements[0]*=p,zi.elements[1]*=p,zi.elements[2]*=p,zi.elements[4]*=v,zi.elements[5]*=v,zi.elements[6]*=v,zi.elements[8]*=m,zi.elements[9]*=m,zi.elements[10]*=m,i.setFromRotationMatrix(zi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=ta,x=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-c),S=(i+e)/(i-e),b=(r+c)/(r-c);let T,A;if(x)T=f/(h-f),A=h*f/(h-f);else if(d===ta)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Uu)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=ta,x=!1){const p=this.elements,v=2/(i-e),m=2/(r-c),S=-(i+e)/(i-e),b=-(r+c)/(r-c);let T,A;if(x)T=1/(h-f),A=h/(h-f);else if(d===ta)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Uu)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const jr=new lt,zi=new on,$M=new lt(0,0,0),tE=new lt(1,1,1),hs=new lt,ru=new lt,fi=new lt,C_=new on,w_=new er;class ia{constructor(e=0,i=0,r=0,c=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],x=c[1],p=c[5],v=c[9],m=c[2],S=c[6],b=c[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(x,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return C_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return w_.setFromEuler(this),this.setFromQuaternion(w_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eE=0;const D_=new lt,Zr=new er,ba=new on,ou=new lt,dl=new lt,nE=new lt,iE=new er,U_=new lt(1,0,0),N_=new lt(0,1,0),L_=new lt(0,0,1),O_={type:"added"},aE={type:"removed"},Kr={type:"childadded",child:null},wd={type:"childremoved",child:null};class Cn extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new lt,i=new ia,r=new er,c=new lt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new on},normalMatrix:{value:new _e}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(U_,e)}rotateY(e){return this.rotateOnAxis(N_,e)}rotateZ(e){return this.rotateOnAxis(L_,e)}translateOnAxis(e,i){return D_.copy(e).applyQuaternion(this.quaternion),this.position.add(D_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(U_,e)}translateY(e){return this.translateOnAxis(N_,e)}translateZ(e){return this.translateOnAxis(L_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ou.copy(e):ou.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(dl,ou,this.up):ba.lookAt(ou,dl,this.up),this.quaternion.setFromRotationMatrix(ba),c&&(ba.extractRotation(c.matrixWorld),Zr.setFromRotationMatrix(ba),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(aE),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,nE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,iE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let p=0,v=x.length;p<v;p++){const m=x[p];f(e.shapes,m)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,p=this.material.length;x<p;x++)d.push(f(e.materials,this.material[x]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];c.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),b=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),T.length>0&&(r.nodes=T)}return r.object=c,r;function h(d){const x=[];for(const p in d){const v=d[p];delete v.metadata,x.push(v)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Cn.DEFAULT_UP=new lt(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new lt,Ma=new lt,Dd=new lt,Ea=new lt,Qr=new lt,Jr=new lt,P_=new lt,Ud=new lt,Nd=new lt,Ld=new lt,Od=new rn,Pd=new rn,zd=new rn;class Fi{constructor(e=new lt,i=new lt,r=new lt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Ii.subVectors(e,i),c.cross(Ii);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Ii.subVectors(c,i),Ma.subVectors(r,i),Dd.subVectors(e,i);const h=Ii.dot(Ii),d=Ii.dot(Ma),x=Ii.dot(Dd),p=Ma.dot(Ma),v=Ma.dot(Dd),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,b=(p*x-d*v)*S,T=(h*v-d*x)*S;return f.set(1-b-T,T,b)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,r,c,f,h,d,x){return this.getBarycoord(e,i,r,c,Ea)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,Ea.x),x.addScaledVector(h,Ea.y),x.addScaledVector(d,Ea.z),x)}static getInterpolatedAttribute(e,i,r,c,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,c){return Ii.subVectors(r,i),Ma.subVectors(e,i),Ii.cross(Ma).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Ii.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Fi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Fi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Qr.subVectors(c,r),Jr.subVectors(f,r),Ud.subVectors(e,r);const x=Qr.dot(Ud),p=Jr.dot(Ud);if(x<=0&&p<=0)return i.copy(r);Nd.subVectors(e,c);const v=Qr.dot(Nd),m=Jr.dot(Nd);if(v>=0&&m<=v)return i.copy(c);const S=x*m-v*p;if(S<=0&&x>=0&&v<=0)return h=x/(x-v),i.copy(r).addScaledVector(Qr,h);Ld.subVectors(e,f);const b=Qr.dot(Ld),T=Jr.dot(Ld);if(T>=0&&b<=T)return i.copy(f);const A=b*p-x*T;if(A<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(Jr,d);const y=v*T-b*m;if(y<=0&&m-v>=0&&b-T>=0)return P_.subVectors(f,c),d=(m-v)/(m-v+(b-T)),i.copy(c).addScaledVector(P_,d);const _=1/(y+A+S);return h=A*_,d=S*_,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class De{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,r,c=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.colorSpaceToWorking(this,c),this}setHSL(e,i,r,c=ze.workingColorSpace){if(e=kM(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return ze.colorSpaceToWorking(this,c),this}setStyle(e,i=Ai){function r(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ai){const r=Fv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ai){return ze.workingToColorSpace(Hn.copy(this),e),Math.round(Re(Hn.r*255,0,255))*65536+Math.round(Re(Hn.g*255,0,255))*256+Math.round(Re(Hn.b*255,0,255))}getHexString(e=Ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,c=Hn.g,f=Hn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let x,p;const v=(d+h)/2;if(d===h)x=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:x=(c-f)/m+(c<f?6:0);break;case c:x=(f-r)/m+2;break;case f:x=(r-c)/m+4;break}x/=6}return e.h=x,e.s=p,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ai){ze.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,c=Hn.b;return e!==Ai?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+i,ds.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ds),e.getHSL(lu);const r=vd(ds.h,lu.h,i),c=vd(ds.s,lu.s,i),f=vd(ds.l,lu.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new De;De.NAMES=Fv;let sE=0;class mo extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=ro,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(r.blending=this.blending),this.side!==vs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qd&&(r.blendSrc=this.blendSrc),this.blendDst!==Jd&&(r.blendDst=this.blendDst),this.blendEquation!==Qs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hv extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Tv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new lt,cu=new me;let rE=0;class ea{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=y_,this.updateRanges=[],this.gpuType=Da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ul(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ti(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ul(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ul(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ul(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ul(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),c=ti(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),c=ti(c,this.array),f=ti(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==y_&&(e.usage=this.usage),e}}class Gv extends ea{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Vv extends ea{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends ea{constructor(e,i,r){super(new Float32Array(e),i,r)}}let oE=0;const Ti=new on,Bd=new Cn,$r=new lt,hi=new Al,pl=new Al,An=new lt;class pi extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new _e().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,i,r){return Ti.makeTranslation(e,i,r),this.applyMatrix4(Ti),this}scale(e,i,r){return Ti.makeScale(e,i,r),this.applyMatrix4(Ti),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(hi.min,pl.min),hi.expandByPoint(An),An.addVectors(hi.max,pl.max),hi.expandByPoint(An)):(hi.expandByPoint(pl.min),hi.expandByPoint(pl.max))}hi.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)An.fromBufferAttribute(d,p),x&&($r.fromBufferAttribute(e,p),An.add($r)),c=Math.max(c,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let k=0;k<r.count;k++)d[k]=new lt,x[k]=new lt;const p=new lt,v=new lt,m=new lt,S=new me,b=new me,T=new me,A=new lt,y=new lt;function _(k,C,R){p.fromBufferAttribute(r,k),v.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,k),b.fromBufferAttribute(f,C),T.fromBufferAttribute(f,R),v.sub(p),m.sub(p),b.sub(S),T.sub(S);const G=1/(b.x*T.y-T.x*b.y);isFinite(G)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(G),y.copy(m).multiplyScalar(b.x).addScaledVector(v,-T.x).multiplyScalar(G),d[k].add(A),d[C].add(A),d[R].add(A),x[k].add(y),x[C].add(y),x[R].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let k=0,C=P.length;k<C;++k){const R=P[k],G=R.start,X=R.count;for(let ct=G,xt=G+X;ct<xt;ct+=3)_(e.getX(ct+0),e.getX(ct+1),e.getX(ct+2))}const N=new lt,D=new lt,z=new lt,L=new lt;function O(k){z.fromBufferAttribute(c,k),L.copy(z);const C=d[k];N.copy(C),N.sub(z.multiplyScalar(z.dot(C))).normalize(),D.crossVectors(L,C);const G=D.dot(x[k])<0?-1:1;h.setXYZW(k,N.x,N.y,N.z,G)}for(let k=0,C=P.length;k<C;++k){const R=P[k],G=R.start,X=R.count;for(let ct=G,xt=G+X;ct<xt;ct+=3)O(e.getX(ct+0)),O(e.getX(ct+1)),O(e.getX(ct+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const c=new lt,f=new lt,h=new lt,d=new lt,x=new lt,p=new lt,v=new lt,m=new lt;if(e)for(let S=0,b=e.count;S<b;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),d.add(v),x.add(v),p.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,x.x,x.y,x.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,b=i.count;S<b;S+=3)c.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,x){const p=d.array,v=d.itemSize,m=d.normalized,S=new p.constructor(x.length*v);let b=0,T=0;for(let A=0,y=x.length;A<y;A++){d.isInterleavedBufferAttribute?b=x[A]*d.data.stride+d.offset:b=x[A]*v;for(let _=0;_<v;_++)S[T++]=p[b++]}return new ea(S,v,m)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,r=this.index.array,c=this.attributes;for(const d in c){const x=c[d],p=e(x,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const x=[],p=f[d];for(let v=0,m=p.length;v<m;v++){const S=p[v],b=e(S,r);x.push(b)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const p in x)x[p]!==void 0&&(e[p]=x[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const p=r[x];e.data.attributes[x]=p.toJSON(e.data)}const c={};let f=!1;for(const x in this.morphAttributes){const p=this.morphAttributes[x],v=[];for(let m=0,S=p.length;m<S;m++){const b=p[m];v.push(b.toJSON(e.data))}v.length>0&&(c[x]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const c=e.attributes;for(const p in c){const v=c[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let S=0,b=m.length;S<b;S++)v.push(m[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const z_=new on,Ys=new Qp,uu=new Bu,I_=new lt,fu=new lt,hu=new lt,du=new lt,Fd=new lt,pu=new lt,B_=new lt,mu=new lt;class La extends Cn{constructor(e=new pi,i=new Hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){pu.set(0,0,0);for(let x=0,p=f.length;x<p;x++){const v=d[x],m=f[x];v!==0&&(Fd.fromBufferAttribute(m,e),h?pu.addScaledVector(Fd,v):pu.addScaledVector(Fd.sub(i),v))}i.add(pu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uu.copy(r.boundingSphere),uu.applyMatrix4(f),Ys.copy(e.ray).recast(e.near),!(uu.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(uu,I_)===null||Ys.origin.distanceToSquared(I_)>(e.far-e.near)**2))&&(z_.copy(f).invert(),Ys.copy(e.ray).applyMatrix4(z_),!(r.boundingBox!==null&&Ys.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ys)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,b=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],P=Math.max(y.start,b.start),N=Math.min(d.count,Math.min(y.start+y.count,b.start+b.count));for(let D=P,z=N;D<z;D+=3){const L=d.getX(D),O=d.getX(D+1),k=d.getX(D+2);c=xu(this,_,e,r,p,v,m,L,O,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,b.start),A=Math.min(d.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const P=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);c=xu(this,h,e,r,p,v,m,P,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],P=Math.max(y.start,b.start),N=Math.min(x.count,Math.min(y.start+y.count,b.start+b.count));for(let D=P,z=N;D<z;D+=3){const L=D,O=D+1,k=D+2;c=xu(this,_,e,r,p,v,m,L,O,k),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,b.start),A=Math.min(x.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const P=y,N=y+1,D=y+2;c=xu(this,h,e,r,p,v,m,P,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}}}function lE(o,e,i,r,c,f,h,d){let x;if(e.side===ni?x=r.intersectTriangle(h,f,c,!0,d):x=r.intersectTriangle(c,f,h,e.side===vs,d),x===null)return null;mu.copy(d),mu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(mu);return p<i.near||p>i.far?null:{distance:p,point:mu.clone(),object:o}}function xu(o,e,i,r,c,f,h,d,x,p){o.getVertexPosition(d,fu),o.getVertexPosition(x,hu),o.getVertexPosition(p,du);const v=lE(o,e,i,r,fu,hu,du,B_);if(v){const m=new lt;Fi.getBarycoord(B_,fu,hu,du,m),c&&(v.uv=Fi.getInterpolatedAttribute(c,d,x,p,m,new me)),f&&(v.uv1=Fi.getInterpolatedAttribute(f,d,x,p,m,new me)),h&&(v.normal=Fi.getInterpolatedAttribute(h,d,x,p,m,new lt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:x,c:p,normal:new lt,materialIndex:0};Fi.getNormal(fu,hu,du,S.normal),v.face=S,v.barycoord=m}return v}class xo extends pi{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const x=[],p=[],v=[],m=[];let S=0,b=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,c,h,2),T("x","z","y",1,-1,e,r,-i,c,h,3),T("x","y","z",1,-1,e,i,r,c,f,4),T("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(x),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(v,3)),this.setAttribute("uv",new gn(m,2));function T(A,y,_,P,N,D,z,L,O,k,C){const R=D/O,G=z/k,X=D/2,ct=z/2,xt=L/2,at=O+1,Y=k+1;let rt=0,tt=0;const yt=new lt;for(let St=0;St<Y;St++){const Lt=St*G-ct;for(let se=0;se<at;se++){const ye=se*R-X;yt[A]=ye*P,yt[y]=Lt*N,yt[_]=xt,p.push(yt.x,yt.y,yt.z),yt[A]=0,yt[y]=0,yt[_]=L>0?1:-1,v.push(yt.x,yt.y,yt.z),m.push(se/O),m.push(1-St/k),rt+=1}}for(let St=0;St<k;St++)for(let Lt=0;Lt<O;Lt++){const se=S+Lt+at*St,ye=S+Lt+at*(St+1),B=S+(Lt+1)+at*(St+1),mt=S+(Lt+1)+at*St;x.push(se,ye,mt),x.push(ye,B,mt),tt+=6}d.addGroup(b,tt,C),b+=tt,S+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const r=ho(o[i]);for(const c in r)e[c]=r[c]}return e}function cE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const uE={clone:ho,merge:Yn};var fE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oa extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fE,this.fragmentShader=hE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=cE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class kv extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new lt,F_=new me,H_=new me;class Ri extends kv{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,i){return this.getViewBounds(e,F_,H_),i.subVectors(H_,F_)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ru*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,p=h.fullHeight;f+=h.offsetX*c/x,i-=h.offsetY*r/p,c*=h.width/x,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class dE extends Cn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ri(to,eo,e,i);c.layers=this.layers,this.add(c);const f=new Ri(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ri(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ri(to,eo,e,i);d.layers=this.layers,this.add(d);const x=new Ri(to,eo,e,i);x.layers=this.layers,this.add(x);const p=new Ri(to,eo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,x]=i;for(const p of i)this.remove(p);if(e===ta)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Uu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,p,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,x),e.setRenderTarget(r,4,c),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,c),e.render(i,v),e.setRenderTarget(m,S,b),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class qv extends Wn{constructor(e=[],i=co,r,c,f,h,d,x,p,v){super(e,i,r,c,f,h,d,x,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pE extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new qv(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new xo(5,5,5),f=new Oa({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:Ua});f.uniforms.tEquirect.value=i;const h=new La(c,f),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=Ci),new dE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class _l extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mE={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,x=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),_=this._getHandJoint(p,A);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=v.position.distanceTo(m.position),b=.02,T=.005;p.inputState.pinching&&S>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(mE)))}return d!==null&&(d.visible=c!==null),x!==null&&(x.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new _l;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class xE extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class gE extends Wn{constructor(e=null,i=1,r=1,c,f,h,d,x,p=di,v=di,m,S){super(null,h,d,x,p,v,c,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gd=new lt,_E=new lt,vE=new _e;class ms{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Gd.subVectors(r,i).cross(_E.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||vE.getNormalMatrix(e),c=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ws=new Bu,SE=new me(.5,.5),gu=new lt;class Jp{constructor(e=new ms,i=new ms,r=new ms,c=new ms,f=new ms,h=new ms){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ta,r=!1){const c=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],p=f[3],v=f[4],m=f[5],S=f[6],b=f[7],T=f[8],A=f[9],y=f[10],_=f[11],P=f[12],N=f[13],D=f[14],z=f[15];if(c[0].setComponents(p-h,b-v,_-T,z-P).normalize(),c[1].setComponents(p+h,b+v,_+T,z+P).normalize(),c[2].setComponents(p+d,b+m,_+A,z+N).normalize(),c[3].setComponents(p-d,b-m,_-A,z-N).normalize(),r)c[4].setComponents(x,S,y,D).normalize(),c[5].setComponents(p-x,b-S,_-y,z-D).normalize();else if(c[4].setComponents(p-x,b-S,_-y,z-D).normalize(),i===ta)c[5].setComponents(p+x,b+S,_+y,z+D).normalize();else if(i===Uu)c[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);const i=SE.distanceTo(e.center);return Ws.radius=.7071067811865476+i,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(gu.x=c.normal.x>0?e.max.x:e.min.x,gu.y=c.normal.y>0?e.max.y:e.min.y,gu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yv extends mo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new lt,Ou=new lt,G_=new on,ml=new Qp,_u=new Bu,Vd=new lt,V_=new lt;class yE extends Cn{constructor(e=new pi,i=new Yv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Lu.fromBufferAttribute(i,c-1),Ou.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new gn(r,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_u.copy(r.boundingSphere),_u.applyMatrix4(c),_u.radius+=f,e.ray.intersectsSphere(_u)===!1)return;G_.copy(c).invert(),ml.copy(e.ray).applyMatrix4(G_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,p=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const b=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=v.getX(A),P=v.getX(A+1),N=vu(this,e,ml,x,_,P,A);N&&i.push(N)}if(this.isLineLoop){const A=v.getX(T-1),y=v.getX(b),_=vu(this,e,ml,x,A,y,T-1);_&&i.push(_)}}else{const b=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=vu(this,e,ml,x,A,A+1,A);_&&i.push(_)}if(this.isLineLoop){const A=vu(this,e,ml,x,T-1,b,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function vu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,c),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Vd,V_)>r)return;Vd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Vd);if(!(p<e.near||p>e.far))return{distance:p,point:V_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const X_=new lt,k_=new lt;class bE extends yE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)X_.fromBufferAttribute(i,c),k_.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+X_.distanceTo(k_);e.setAttribute("lineDistance",new gn(r,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wv extends Wn{constructor(e,i,r=tr,c,f,h,d=di,x=di,p,v=bl,m=1){if(v!==bl&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,c,f,h,d,x,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jv extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pu extends pi{constructor(e=1,i=1,r=4,c=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:c,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),c=Math.max(3,Math.floor(c)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],p=[],v=i/2,m=Math.PI/2*e,S=i,b=2*m+S,T=r*2+f,A=c+1,y=new lt,_=new lt;for(let P=0;P<=T;P++){let N=0,D=0,z=0,L=0;if(P<=r){const C=P/r,R=C*Math.PI/2;D=-v-e*Math.cos(R),z=e*Math.sin(R),L=-e*Math.cos(R),N=C*m}else if(P<=r+f){const C=(P-r)/f;D=-v+C*i,z=e,L=0,N=m+C*S}else{const C=(P-r-f)/r,R=C*Math.PI/2;D=v+e*Math.sin(R),z=e*Math.cos(R),L=e*Math.sin(R),N=m+S+C*m}const O=Math.max(0,Math.min(1,N/b));let k=0;P===0?k=.5/c:P===T&&(k=-.5/c);for(let C=0;C<=c;C++){const R=C/c,G=R*Math.PI*2,X=Math.sin(G),ct=Math.cos(G);_.x=-z*ct,_.y=D,_.z=z*X,d.push(_.x,_.y,_.z),y.set(-z*ct,L,z*X),y.normalize(),x.push(y.x,y.y,y.z),p.push(R+k,O)}if(P>0){const C=(P-1)*A;for(let R=0;R<c;R++){const G=C+R,X=C+R+1,ct=P*A+R,xt=P*A+R+1;h.push(G,X,ct),h.push(X,xt,ct)}}}this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zu extends pi{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const p=this;c=Math.floor(c),f=Math.floor(f);const v=[],m=[],S=[],b=[];let T=0;const A=[],y=r/2;let _=0;P(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(b,2));function P(){const D=new lt,z=new lt;let L=0;const O=(i-e)/r;for(let k=0;k<=f;k++){const C=[],R=k/f,G=R*(i-e)+e;for(let X=0;X<=c;X++){const ct=X/c,xt=ct*x+d,at=Math.sin(xt),Y=Math.cos(xt);z.x=G*at,z.y=-R*r+y,z.z=G*Y,m.push(z.x,z.y,z.z),D.set(at,O,Y).normalize(),S.push(D.x,D.y,D.z),b.push(ct,1-R),C.push(T++)}A.push(C)}for(let k=0;k<c;k++)for(let C=0;C<f;C++){const R=A[C][k],G=A[C+1][k],X=A[C+1][k+1],ct=A[C][k+1];(e>0||C!==0)&&(v.push(R,G,ct),L+=3),(i>0||C!==f-1)&&(v.push(G,X,ct),L+=3)}p.addGroup(_,L,0),_+=L}function N(D){const z=T,L=new me,O=new lt;let k=0;const C=D===!0?e:i,R=D===!0?1:-1;for(let X=1;X<=c;X++)m.push(0,y*R,0),S.push(0,R,0),b.push(.5,.5),T++;const G=T;for(let X=0;X<=c;X++){const xt=X/c*x+d,at=Math.cos(xt),Y=Math.sin(xt);O.x=C*Y,O.y=y*R,O.z=C*at,m.push(O.x,O.y,O.z),S.push(0,R,0),L.x=at*.5+.5,L.y=Y*.5*R+.5,b.push(L.x,L.y),T++}for(let X=0;X<c;X++){const ct=z+X,xt=G+X;D===!0?v.push(xt,xt+1,ct):v.push(xt+1,xt,ct),k+=3}p.addGroup(_,k,D===!0?1:2),_+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends pi{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(c),p=d+1,v=x+1,m=e/d,S=i/x,b=[],T=[],A=[],y=[];for(let _=0;_<v;_++){const P=_*S-h;for(let N=0;N<p;N++){const D=N*m-f;T.push(D,-P,0),A.push(0,0,1),y.push(N/d),y.push(1-_/x)}}for(let _=0;_<x;_++)for(let P=0;P<d;P++){const N=P+p*_,D=P+p*(_+1),z=P+1+p*(_+1),L=P+1+p*_;b.push(N,D,L),b.push(D,z,L)}this.setIndex(b),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.widthSegments,e.heightSegments)}}class $p extends pi{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let p=0;const v=[],m=new lt,S=new lt,b=[],T=[],A=[],y=[];for(let _=0;_<=r;_++){const P=[],N=_/r;let D=0;_===0&&h===0?D=.5/i:_===r&&x===Math.PI&&(D=-.5/i);for(let z=0;z<=i;z++){const L=z/i;m.x=-e*Math.cos(c+L*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(c+L*f)*Math.sin(h+N*d),T.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),y.push(L+D,1-N),P.push(p++)}v.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const N=v[_][P+1],D=v[_][P],z=v[_+1][P],L=v[_+1][P+1];(_!==0||h>0)&&b.push(N,D,L),(_!==r-1||x<Math.PI)&&b.push(D,z,L)}this.setIndex(b),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ME extends mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ov,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class EE extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=NM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TE extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zv extends Cn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class AE extends Zv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Xd=new on,q_=new lt,Y_=new lt;class RE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=na,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jp,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;q_.setFromMatrixPosition(e.matrixWorld),i.position.copy(q_),Y_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Y_),i.updateMatrixWorld(),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kv extends kv{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,x=c-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,x=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class CE extends RE{constructor(){super(new Kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wE extends Zv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new CE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class DE extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class W_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Re(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class UE extends bE{constructor(e=10,i=10,r=4473924,c=8947848){r=new De(r),c=new De(c);const f=i/2,h=e/i,d=e/2,x=[],p=[];for(let S=0,b=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const A=S===f?r:c;A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3}const v=new pi;v.setAttribute("position",new gn(x,3)),v.setAttribute("color",new gn(p,3));const m=new Yv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class NE extends ir{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){de("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function j_(o,e,i,r){const c=LE(r);switch(i){case Uv:return o*e;case Lv:return o*e/c.components*c.byteLength;case Yp:return o*e/c.components*c.byteLength;case Wp:return o*e*2/c.components*c.byteLength;case jp:return o*e*2/c.components*c.byteLength;case Nv:return o*e*3/c.components*c.byteLength;case Hi:return o*e*4/c.components*c.byteLength;case Zp:return o*e*4/c.components*c.byteLength;case Mu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case up:case hp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LE(o){switch(o){case na:case Rv:return{byteLength:1,components:1};case Sl:case Cv:case po:return{byteLength:2,components:1};case kp:case qp:return{byteLength:2,components:4};case tr:case Xp:case Da:return{byteLength:4,components:1};case wv:case Dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);function Qv(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OE(o){const e=new WeakMap;function i(d,x){const p=d.array,v=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,p,v),d.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,x,p){const v=x.array,m=x.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((b,T)=>b.start-T.start);let S=0;for(let b=1;b<m.length;b++){const T=m[S],A=m[b];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let b=0,T=m.length;b<T;b++){const A=m[b];o.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,x));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,x),p.version=d.version}}return{get:c,remove:f,update:h}}var PE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zE=`#ifdef USE_ALPHAHASH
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
#endif`,IE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GE=`#ifdef USE_AOMAP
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
#endif`,VE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XE=`#ifdef USE_BATCHING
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
#endif`,kE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jE=`#ifdef USE_IRIDESCENCE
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
#endif`,ZE=`#ifdef USE_BUMPMAP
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
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a3=`#define PI 3.141592653589793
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
} // validated`,s3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r3=`vec3 transformedNormal = objectNormal;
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
#endif`,o3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f3="gl_FragColor = linearToOutputTexel( gl_FragColor );",h3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d3=`#ifdef USE_ENVMAP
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
#endif`,p3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,m3=`#ifdef USE_ENVMAP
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
#endif`,x3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,_3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b3=`#ifdef USE_GRADIENTMAP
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
}`,M3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A3=`uniform bool receiveShadow;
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
#endif`,R3=`#ifdef USE_ENVMAP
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
#endif`,C3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N3=`PhysicalMaterial material;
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
#endif`,L3=`uniform sampler2D dfgLUT;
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
}`,O3=`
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
#endif`,P3=`#if defined( RE_IndirectDiffuse )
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
#endif`,z3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k3=`#if defined( USE_POINTS_UV )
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
#endif`,q3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K3=`#ifdef USE_MORPHTARGETS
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
#endif`,Q3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,tT=`#define NORMAL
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
}`,eT=`#define NORMAL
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
}`,nT=`#define PHONG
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
}`,iT=`#define PHONG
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
}`,aT=`#define STANDARD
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
}`,sT=`#define STANDARD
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
}`,rT=`#define TOON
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
}`,oT=`#define TOON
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
}`,lT=`uniform float size;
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
}`,cT=`uniform vec3 diffuse;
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
}`,uT=`#include <common>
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
}`,fT=`uniform vec3 color;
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
}`,hT=`uniform float rotation;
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
}`,dT=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:PE,alphahash_pars_fragment:zE,alphamap_fragment:IE,alphamap_pars_fragment:BE,alphatest_fragment:FE,alphatest_pars_fragment:HE,aomap_fragment:GE,aomap_pars_fragment:VE,batching_pars_vertex:XE,batching_vertex:kE,begin_vertex:qE,beginnormal_vertex:YE,bsdfs:WE,iridescence_fragment:jE,bumpmap_pars_fragment:ZE,clipping_planes_fragment:KE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:JE,clipping_planes_vertex:$E,color_fragment:t3,color_pars_fragment:e3,color_pars_vertex:n3,color_vertex:i3,common:a3,cube_uv_reflection_fragment:s3,defaultnormal_vertex:r3,displacementmap_pars_vertex:o3,displacementmap_vertex:l3,emissivemap_fragment:c3,emissivemap_pars_fragment:u3,colorspace_fragment:f3,colorspace_pars_fragment:h3,envmap_fragment:d3,envmap_common_pars_fragment:p3,envmap_pars_fragment:m3,envmap_pars_vertex:x3,envmap_physical_pars_fragment:R3,envmap_vertex:g3,fog_vertex:_3,fog_pars_vertex:v3,fog_fragment:S3,fog_pars_fragment:y3,gradientmap_pars_fragment:b3,lightmap_pars_fragment:M3,lights_lambert_fragment:E3,lights_lambert_pars_fragment:T3,lights_pars_begin:A3,lights_toon_fragment:C3,lights_toon_pars_fragment:w3,lights_phong_fragment:D3,lights_phong_pars_fragment:U3,lights_physical_fragment:N3,lights_physical_pars_fragment:L3,lights_fragment_begin:O3,lights_fragment_maps:P3,lights_fragment_end:z3,logdepthbuf_fragment:I3,logdepthbuf_pars_fragment:B3,logdepthbuf_pars_vertex:F3,logdepthbuf_vertex:H3,map_fragment:G3,map_pars_fragment:V3,map_particle_fragment:X3,map_particle_pars_fragment:k3,metalnessmap_fragment:q3,metalnessmap_pars_fragment:Y3,morphinstance_vertex:W3,morphcolor_vertex:j3,morphnormal_vertex:Z3,morphtarget_pars_vertex:K3,morphtarget_vertex:Q3,normal_fragment_begin:J3,normal_fragment_maps:$3,normal_pars_fragment:t1,normal_pars_vertex:e1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:h1,dithering_pars_fragment:d1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:g1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:S1,skinning_pars_vertex:y1,skinning_vertex:b1,skinnormal_vertex:M1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:w1,uv_pars_fragment:D1,uv_pars_vertex:U1,uv_vertex:N1,worldpos_vertex:L1,background_vert:O1,background_frag:P1,backgroundCube_vert:z1,backgroundCube_frag:I1,cube_vert:B1,cube_frag:F1,depth_vert:H1,depth_frag:G1,distanceRGBA_vert:V1,distanceRGBA_frag:X1,equirect_vert:k1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:W1,meshbasic_vert:j1,meshbasic_frag:Z1,meshlambert_vert:K1,meshlambert_frag:Q1,meshmatcap_vert:J1,meshmatcap_frag:$1,meshnormal_vert:tT,meshnormal_frag:eT,meshphong_vert:nT,meshphong_frag:iT,meshphysical_vert:aT,meshphysical_frag:sT,meshtoon_vert:rT,meshtoon_frag:oT,points_vert:lT,points_frag:cT,shadow_vert:uT,shadow_frag:fT,sprite_vert:hT,sprite_frag:dT},Xt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Yn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Yn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Yn([Xt.points,Xt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Yn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Yn([Xt.common,Xt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Yn([Xt.sprite,Xt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Yn([Xt.common,Xt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Yn([Xt.lights,Xt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Su={r:0,b:0,g:0},js=new ia,pT=new on;function mT(o,e,i,r,c,f,h){const d=new De(0);let x=f===!0?0:1,p,v,m=null,S=0,b=null;function T(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const z=T(N);z===null?_(d,x):z&&z.isColor&&(_(z,1),D=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const z=T(D);z&&(z.isCubeTexture||z.mapping===Iu)?(v===void 0&&(v=new La(new xo(1,1,1),new Oa({name:"BackgroundCubeMaterial",uniforms:ho($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(L,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),js.copy(D.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(pT.makeRotationFromEuler(js)),v.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,(m!==z||S!==z.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=z,S=z.version,b=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new La(new Rl(2,2),new Oa({name:"BackgroundMaterial",uniforms:ho($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||S!==z.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,m=z,S=z.version,b=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function _(N,D){N.getRGB(Su,Xv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,D,h)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),x=D,_(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(N){x=N,_(d,x)},render:A,addToRenderList:y,dispose:P}}function xT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=S(null);let f=c,h=!1;function d(R,G,X,ct,xt){let at=!1;const Y=m(ct,X,G);f!==Y&&(f=Y,p(f.object)),at=b(R,ct,X,xt),at&&T(R,ct,X,xt),xt!==null&&e.update(xt,o.ELEMENT_ARRAY_BUFFER),(at||h)&&(h=!1,D(R,G,X,ct),xt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(xt).buffer))}function x(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,G,X){const ct=X.wireframe===!0;let xt=r[R.id];xt===void 0&&(xt={},r[R.id]=xt);let at=xt[G.id];at===void 0&&(at={},xt[G.id]=at);let Y=at[ct];return Y===void 0&&(Y=S(x()),at[ct]=Y),Y}function S(R){const G=[],X=[],ct=[];for(let xt=0;xt<i;xt++)G[xt]=0,X[xt]=0,ct[xt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:ct,object:R,attributes:{},index:null}}function b(R,G,X,ct){const xt=f.attributes,at=G.attributes;let Y=0;const rt=X.getAttributes();for(const tt in rt)if(rt[tt].location>=0){const St=xt[tt];let Lt=at[tt];if(Lt===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(Lt=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(Lt=R.instanceColor)),St===void 0||St.attribute!==Lt||Lt&&St.data!==Lt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==ct}function T(R,G,X,ct){const xt={},at=G.attributes;let Y=0;const rt=X.getAttributes();for(const tt in rt)if(rt[tt].location>=0){let St=at[tt];St===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(St=R.instanceColor));const Lt={};Lt.attribute=St,St&&St.data&&(Lt.data=St.data),xt[tt]=Lt,Y++}f.attributes=xt,f.attributesNum=Y,f.index=ct}function A(){const R=f.newAttributes;for(let G=0,X=R.length;G<X;G++)R[G]=0}function y(R){_(R,0)}function _(R,G){const X=f.newAttributes,ct=f.enabledAttributes,xt=f.attributeDivisors;X[R]=1,ct[R]===0&&(o.enableVertexAttribArray(R),ct[R]=1),xt[R]!==G&&(o.vertexAttribDivisor(R,G),xt[R]=G)}function P(){const R=f.newAttributes,G=f.enabledAttributes;for(let X=0,ct=G.length;X<ct;X++)G[X]!==R[X]&&(o.disableVertexAttribArray(X),G[X]=0)}function N(R,G,X,ct,xt,at,Y){Y===!0?o.vertexAttribIPointer(R,G,X,xt,at):o.vertexAttribPointer(R,G,X,ct,xt,at)}function D(R,G,X,ct){A();const xt=ct.attributes,at=X.getAttributes(),Y=G.defaultAttributeValues;for(const rt in at){const tt=at[rt];if(tt.location>=0){let yt=xt[rt];if(yt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),yt!==void 0){const St=yt.normalized,Lt=yt.itemSize,se=e.get(yt);if(se===void 0)continue;const ye=se.buffer,B=se.type,mt=se.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||yt.gpuType===Xp;if(yt.isInterleavedBufferAttribute){const st=yt.data,Et=st.stride,Bt=yt.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<tt.locationSize;Dt++)_(tt.location+Dt,st.meshPerAttribute);R.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<tt.locationSize;Dt++)y(tt.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Dt=0;Dt<tt.locationSize;Dt++)N(tt.location+Dt,Lt/tt.locationSize,B,St,Et*mt,(Bt+Lt/tt.locationSize*Dt)*mt,$)}else{if(yt.isInstancedBufferAttribute){for(let st=0;st<tt.locationSize;st++)_(tt.location+st,yt.meshPerAttribute);R.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let st=0;st<tt.locationSize;st++)y(tt.location+st);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let st=0;st<tt.locationSize;st++)N(tt.location+st,Lt/tt.locationSize,B,St,Lt*mt,Lt/tt.locationSize*st*mt,$)}}else if(Y!==void 0){const St=Y[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(tt.location,St);break;case 3:o.vertexAttrib3fv(tt.location,St);break;case 4:o.vertexAttrib4fv(tt.location,St);break;default:o.vertexAttrib1fv(tt.location,St)}}}}P()}function z(){k();for(const R in r){const G=r[R];for(const X in G){const ct=G[X];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete G[X]}delete r[R]}}function L(R){if(r[R.id]===void 0)return;const G=r[R.id];for(const X in G){const ct=G[X];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete G[X]}delete r[R.id]}function O(R){for(const G in r){const X=r[G];if(X[R.id]===void 0)continue;const ct=X[R.id];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete X[R.id]}}function k(){C(),h=!0,f!==c&&(f=c,p(f.object))}function C(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:k,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:y,disableUnusedAttributes:P}}function gT(o,e,i){let r;function c(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T];i.update(b,r,1)}function x(p,v,m,S){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<p.length;T++)h(p[T],v[T],S[T]);else{b.multiDrawArraysInstancedWEBGL(r,p,0,v,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=v[A]*S[A];i.update(T,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function _T(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(O){return!(O!==Hi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const k=O===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==na&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Da&&!k)}function x(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=x(p);v!==p&&(de("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:b,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:z,maxSamples:L}}function vT(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new ms,d=new _e,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const b=m.length!==0||S||r!==0||c;return c=S,r=m.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,b){const T=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,_=o.get(m);if(!c||T===null||T.length===0||f&&!y)f?v(null):p();else{const P=f?0:r,N=P*4;let D=_.clippingState||null;x.value=D,D=v(T,S,N,b);for(let z=0;z!==N;++z)D[z]=i[z];_.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function p(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,S,b,T){const A=m!==null?m.length:0;let y=null;if(A!==0){if(y=x.value,T!==!0||y===null){const _=b+A*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<_)&&(y=new Float32Array(_));for(let N=0,D=b;N!==A;++N,D+=4)h.copy(m[N]).applyMatrix4(P,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function ST(o){let e=new WeakMap;function i(h,d){return d===rp?h.mapping=co:d===op&&(h.mapping=uo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===rp||d===op)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new pE(x.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",c),i(p.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const gs=4,Z_=[.125,.215,.35,.446,.526,.582],Js=20,yT=256,xl=new Kv,K_=new De;let kd=null,qd=0,Yd=0,Wd=!1;const bT=new lt;class Q_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=bT}=f;kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,c,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,qd,Yd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:po,format:Hi,colorSpace:fo,depthBuffer:!1},c=J_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=MT(f)),this._blurMaterial=TT(f,e,i),this._ggxMaterial=ET(f,e,i)}return c}_compileMaterial(e){const i=new La(new pi,e);this._renderer.compile(i,xl)}_sceneToCubeUV(e,i,r,c,f){const x=new Ri(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,b=m.toneMapping;m.getClearColor(K_),m.toneMapping=_s,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(c),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new La(new xo,new Hv({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let _=!1;const P=e.background;P?P.isColor&&(y.color.copy(P),e.background=null,_=!0):(y.color.copy(K_),_=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+v[N],f.y,f.z)):D===1?(x.up.set(0,0,p[N]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+v[N],f.z)):(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+v[N]));const z=this._cubeSize;no(c,D*z,N>2?z:0,z,z),m.setRenderTarget(c),_&&m.render(A,x),m.render(e,x)}m.toneMapping=b,m.autoClear=S,e.background=P}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===co||e.mapping===uo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$_());const f=c?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;no(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,xl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const c=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),S=.05+p*.95,b=m*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-gs?r-T+gs:0),_=4*(this._cubeSize-A);x.envMap.value=e.texture,x.roughness.value=b,x.mipInt.value=T-i,no(f,y,_,3*A,2*A),c.setRenderTarget(f),c.render(d,xl),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,no(e,y,_,3*A,2*A),c.setRenderTarget(e),c.render(d,xl)}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const x=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[c];m.material=p;const S=p.uniforms,b=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*Js-1),A=f/T,y=isFinite(f)?1+Math.floor(v*A):Js;y>Js&&de(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Js}`);const _=[];let P=0;for(let O=0;O<Js;++O){const k=O/A,C=Math.exp(-k*k/2);_.push(C),O===0?P+=C:O<y&&(P+=2*C)}for(let O=0;O<_.length;O++)_[O]=_[O]/P;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=_,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=T,S.mipInt.value=N-r;const D=this._sizeLods[c],z=3*D*(c>N-gs?c-N+gs:0),L=4*(this._cubeSize-D);no(i,z,L,3*D,2*D),x.setRenderTarget(i),x.render(m,xl)}}function MT(o){const e=[],i=[],r=[];let c=o;const f=o-gs+1+Z_.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);e.push(d);let x=1/d;h>o-gs?x=Z_[h-o+gs-1]:h===0&&(x=0),i.push(x);const p=1/(d-2),v=-p,m=1+p,S=[v,v,m,v,m,m,v,v,m,m,v,m],b=6,T=6,A=3,y=2,_=1,P=new Float32Array(A*T*b),N=new Float32Array(y*T*b),D=new Float32Array(_*T*b);for(let L=0;L<b;L++){const O=L%3*2/3-1,k=L>2?0:-1,C=[O,k,0,O+2/3,k,0,O+2/3,k+1,0,O,k,0,O+2/3,k+1,0,O,k+1,0];P.set(C,A*T*L),N.set(S,y*T*L);const R=[L,L,L,L,L,L];D.set(R,_*T*L)}const z=new pi;z.setAttribute("position",new ea(P,A)),z.setAttribute("uv",new ea(N,y)),z.setAttribute("faceIndex",new ea(D,_)),r.push(new La(z,null)),c>gs&&c--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function J_(o,e,i){const r=new nr(o,e,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function no(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function ET(o,e,i){return new Oa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function TT(o,e,i){const r=new Float32Array(Js),c=new lt(0,1,0);return new Oa({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function $_(){return new Oa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function tv(){return new Oa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function AT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,p=x===rp||x===op,v=x===co||x===uo;if(p||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new Q_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return p&&b&&b.height>0||v&&b&&c(b)?(i===null&&(i=new Q_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let x=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&x++;return x===p}function f(d){const x=d.target;x.removeEventListener("dispose",f);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function RT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const c=o.getExtension(r);return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&El("WebGLRenderer: "+r+" extension not supported."),c}}}function CT(o,e,i,r){const c={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete c[S.id];const b=f.get(S);b&&(e.remove(b),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return c[S.id]===!0||(S.addEventListener("dispose",h),c[S.id]=!0,i.memory.geometries++),S}function x(m){const S=m.attributes;for(const b in S)e.update(S[b],o.ARRAY_BUFFER)}function p(m){const S=[],b=m.index,T=m.attributes.position;let A=0;if(b!==null){const P=b.array;A=b.version;for(let N=0,D=P.length;N<D;N+=3){const z=P[N+0],L=P[N+1],O=P[N+2];S.push(z,L,L,O,O,z)}}else if(T!==void 0){const P=T.array;A=T.version;for(let N=0,D=P.length/3-1;N<D;N+=3){const z=N+0,L=N+1,O=N+2;S.push(z,L,L,O,O,z)}}else return;const y=new(zv(S)?Vv:Gv)(S,1);y.version=A;const _=f.get(m);_&&e.remove(_),f.set(m,y)}function v(m){const S=f.get(m);if(S){const b=m.index;b!==null&&S.version<b.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:x,getWireframeAttribute:v}}function wT(o,e,i){let r;function c(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,b){o.drawElements(r,b,f,S*h),i.update(b,r,1)}function p(S,b,T){T!==0&&(o.drawElementsInstanced(r,b,f,S*h,T),i.update(b,r,T))}function v(S,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,f,S,0,T);let y=0;for(let _=0;_<T;_++)y+=b[_];i.update(y,r,1)}function m(S,b,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<S.length;_++)p(S[_]/h,b[_],A[_]);else{y.multiDrawElementsInstancedWEBGL(r,b,0,f,S,0,A,0,T);let _=0;for(let P=0;P<T;P++)_+=b[P]*A[P];i.update(_,r,1)}}this.setMode=c,this.setIndex=d,this.render=x,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function DT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function UT(o,e,i){const r=new WeakMap,c=new rn;function f(h,d,x){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var b=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let z=d.attributes.position.count*D,L=1;z>e.maxTextureSize&&(L=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const O=new Float32Array(z*L*4*m),k=new Iv(O,z,L,m);k.type=Da,k.needsUpdate=!0;const C=D*4;for(let G=0;G<m;G++){const X=_[G],ct=P[G],xt=N[G],at=z*L*4*G;for(let Y=0;Y<X.count;Y++){const rt=Y*C;T===!0&&(c.fromBufferAttribute(X,Y),O[at+rt+0]=c.x,O[at+rt+1]=c.y,O[at+rt+2]=c.z,O[at+rt+3]=0),A===!0&&(c.fromBufferAttribute(ct,Y),O[at+rt+4]=c.x,O[at+rt+5]=c.y,O[at+rt+6]=c.z,O[at+rt+7]=0),y===!0&&(c.fromBufferAttribute(xt,Y),O[at+rt+8]=c.x,O[at+rt+9]=c.y,O[at+rt+10]=c.z,O[at+rt+11]=xt.itemSize===4?c.w:1)}}S={count:m,texture:k,size:new me(z,L)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",A),x.getUniforms().setValue(o,"morphTargetInfluences",p)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function NT(o,e,i,r){let c=new WeakMap;function f(x){const p=r.render.frame,v=x.geometry,m=e.get(x,v);if(c.get(m)!==p&&(e.update(m),c.set(m,p)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),c.get(x)!==p&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),c.set(x,p))),x.isSkinnedMesh){const S=x.skeleton;c.get(S)!==p&&(S.update(),c.set(S,p))}return m}function h(){c=new WeakMap}function d(x){const p=x.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const Jv=new Wn,ev=new Wv(1,1),$v=new Iv,tS=new QM,eS=new qv,nv=[],iv=[],av=new Float32Array(16),sv=new Float32Array(9),rv=new Float32Array(4);function go(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=nv[c];if(f===void 0&&(f=new Float32Array(c),nv[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Hu(o,e){let i=iv[e];i===void 0&&(i=new Int32Array(e),iv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function LT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function OT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function IT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;rv.set(r),o.uniformMatrix2fv(this.addr,!1,rv),yn(i,r)}}function BT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;sv.set(r),o.uniformMatrix3fv(this.addr,!1,sv),yn(i,r)}}function FT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;av.set(r),o.uniformMatrix4fv(this.addr,!1,av),yn(i,r)}}function HT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function GT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function kT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function qT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function jT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(ev.compareFunction=Pv,f=ev):f=Jv,i.setTexture2D(e||f,c)}function ZT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||tS,c)}function KT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||eS,c)}function QT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||$v,c)}function JT(o){switch(o){case 5126:return LT;case 35664:return OT;case 35665:return PT;case 35666:return zT;case 35674:return IT;case 35675:return BT;case 35676:return FT;case 5124:case 35670:return HT;case 35667:case 35671:return GT;case 35668:case 35672:return VT;case 35669:case 35673:return XT;case 5125:return kT;case 36294:return qT;case 36295:return YT;case 36296:return WT;case 35678:case 36198:case 36298:case 36306:case 35682:return jT;case 35679:case 36299:case 36307:return ZT;case 35680:case 36300:case 36308:case 36293:return KT;case 36289:case 36303:case 36311:case 36292:return QT}}function $T(o,e){o.uniform1fv(this.addr,e)}function tA(o,e){const i=go(e,this.size,2);o.uniform2fv(this.addr,i)}function eA(o,e){const i=go(e,this.size,3);o.uniform3fv(this.addr,i)}function nA(o,e){const i=go(e,this.size,4);o.uniform4fv(this.addr,i)}function iA(o,e){const i=go(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function aA(o,e){const i=go(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function sA(o,e){const i=go(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function rA(o,e){o.uniform1iv(this.addr,e)}function oA(o,e){o.uniform2iv(this.addr,e)}function lA(o,e){o.uniform3iv(this.addr,e)}function cA(o,e){o.uniform4iv(this.addr,e)}function uA(o,e){o.uniform1uiv(this.addr,e)}function fA(o,e){o.uniform2uiv(this.addr,e)}function hA(o,e){o.uniform3uiv(this.addr,e)}function dA(o,e){o.uniform4uiv(this.addr,e)}function pA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||Jv,f[h])}function mA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||tS,f[h])}function xA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||eS,f[h])}function gA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||$v,f[h])}function _A(o){switch(o){case 5126:return $T;case 35664:return tA;case 35665:return eA;case 35666:return nA;case 35674:return iA;case 35675:return aA;case 35676:return sA;case 5124:case 35670:return rA;case 35667:case 35671:return oA;case 35668:case 35672:return lA;case 35669:case 35673:return cA;case 5125:return uA;case 36294:return fA;case 36295:return hA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return pA;case 35679:case 36299:case 36307:return mA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return gA}}class vA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=JT(i.type)}}class SA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_A(i.type)}}class yA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function ov(o,e){o.seq.push(e),o.map[e.id]=e}function bA(o,e,i){const r=o.name,c=r.length;for(jd.lastIndex=0;;){const f=jd.exec(r),h=jd.lastIndex;let d=f[1];const x=f[2]==="]",p=f[3];if(x&&(d=d|0),p===void 0||p==="["&&h+2===c){ov(i,p===void 0?new vA(d,o,e):new SA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new yA(d),ov(i,m)),i=m}}}class Cu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);bA(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function lv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const MA=37297;let EA=0;function TA(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const cv=new _e;function AA(o){ze._getMatrix(cv,ze.workingColorSpace,o);const e=`mat3( ${cv.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Du:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function uv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+TA(o.getShaderSource(e),d)}else return f}function RA(o,e){const i=AA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function CA(o,e){let i;switch(e){case EM:i="Linear";break;case TM:i="Reinhard";break;case AM:i="Cineon";break;case RM:i="ACESFilmic";break;case wM:i="AgX";break;case DM:i="Neutral";break;case CM:i="Custom";break;default:de("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yu=new lt;function wA(){ze.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),i=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function UA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function NA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function fv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(LA,PA)}const OA=new Map;function PA(o,e){let i=Se[e];if(i===void 0){const r=OA.get(e);if(r!==void 0)i=Se[r],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const zA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(o){return o.replace(zA,IA)}function IA(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function pv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function BA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ev?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===iM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function FA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function HA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function GA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tv:e="ENVMAP_BLENDING_MULTIPLY";break;case bM:e="ENVMAP_BLENDING_MIX";break;case MM:e="ENVMAP_BLENDING_ADD";break}return e}function VA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function XA(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=BA(i),p=FA(i),v=HA(i),m=GA(i),S=VA(i),b=DA(i),T=UA(f),A=c.createProgram();let y,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),_.length>0&&(_+=`
`)):(y=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),_=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_s?"#define TONE_MAPPING":"",i.toneMapping!==_s?Se.tonemapping_pars_fragment:"",i.toneMapping!==_s?CA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,RA("linearToOutputTexel",i.outputColorSpace),wA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=Fp(h),h=fv(h,i),h=hv(h,i),d=Fp(d),d=fv(d,i),d=hv(d,i),h=dv(h),d=dv(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",i.glslVersion===b_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===b_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=P+y+h,D=P+_+d,z=lv(c,c.VERTEX_SHADER,N),L=lv(c,c.FRAGMENT_SHADER,D);c.attachShader(A,z),c.attachShader(A,L),i.index0AttributeName!==void 0?c.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function O(G){if(o.debug.checkShaderErrors){const X=c.getProgramInfoLog(A)||"",ct=c.getShaderInfoLog(z)||"",xt=c.getShaderInfoLog(L)||"",at=X.trim(),Y=ct.trim(),rt=xt.trim();let tt=!0,yt=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(tt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,z,L);else{const St=uv(c,z,"vertex"),Lt=uv(c,L,"fragment");un("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+St+`
`+Lt)}else at!==""?de("WebGLProgram: Program Info Log:",at):(Y===""||rt==="")&&(yt=!1);yt&&(G.diagnostics={runnable:tt,programLog:at,vertexShader:{log:Y,prefix:y},fragmentShader:{log:rt,prefix:_}})}c.deleteShader(z),c.deleteShader(L),k=new Cu(c,A),C=NA(c,A)}let k;this.getUniforms=function(){return k===void 0&&O(this),k};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=c.getProgramParameter(A,MA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=EA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=z,this.fragmentShader=L,this}let kA=0;class qA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new YA(e),i.set(e,r)),r}}class YA{constructor(e){this.id=kA++,this.code=e,this.usedTimes=0}}function WA(o,e,i,r,c,f,h){const d=new Bv,x=new qA,p=new Set,v=[],m=c.logarithmicDepthBuffer,S=c.vertexTextures;let b=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function y(C,R,G,X,ct){const xt=X.fog,at=ct.geometry,Y=C.isMeshStandardMaterial?X.environment:null,rt=(C.isMeshStandardMaterial?i:e).get(C.envMap||Y),tt=rt&&rt.mapping===Iu?rt.image.height:null,yt=T[C.type];C.precision!==null&&(b=c.getMaxPrecision(C.precision),b!==C.precision&&de("WebGLProgram.getParameters:",C.precision,"not supported, using",b,"instead."));const St=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Lt=St!==void 0?St.length:0;let se=0;at.morphAttributes.position!==void 0&&(se=1),at.morphAttributes.normal!==void 0&&(se=2),at.morphAttributes.color!==void 0&&(se=3);let ye,B,mt,$;if(yt){const Ne=$i[yt];ye=Ne.vertexShader,B=Ne.fragmentShader}else ye=C.vertexShader,B=C.fragmentShader,x.update(C),mt=x.getVertexShaderID(C),$=x.getFragmentShaderID(C);const st=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Bt=ct.isInstancedMesh===!0,Dt=ct.isBatchedMesh===!0,At=!!C.map,jt=!!C.matcap,oe=!!rt,Fe=!!C.aoMap,F=!!C.lightMap,le=!!C.bumpMap,Jt=!!C.normalMap,q=!!C.displacementMap,pt=!!C.emissiveMap,Ut=!!C.metalnessMap,Tt=!!C.roughnessMap,Nt=C.anisotropy>0,U=C.clearcoat>0,M=C.dispersion>0,Z=C.iridescence>0,ht=C.sheen>0,vt=C.transmission>0,ut=Nt&&!!C.anisotropyMap,Ht=U&&!!C.clearcoatMap,Ot=U&&!!C.clearcoatNormalMap,Qt=U&&!!C.clearcoatRoughnessMap,Yt=Z&&!!C.iridescenceMap,Mt=Z&&!!C.iridescenceThicknessMap,Ct=ht&&!!C.sheenColorMap,ee=ht&&!!C.sheenRoughnessMap,ie=!!C.specularMap,qt=!!C.specularColorMap,ue=!!C.specularIntensityMap,H=vt&&!!C.transmissionMap,Gt=vt&&!!C.thicknessMap,zt=!!C.gradientMap,It=!!C.alphaMap,Rt=C.alphaTest>0,bt=!!C.alphaHash,Zt=!!C.extensions;let fe=_s;C.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=o.toneMapping);const je={shaderID:yt,shaderType:C.type,shaderName:C.name,vertexShader:ye,fragmentShader:B,defines:C.defines,customVertexShaderID:mt,customFragmentShaderID:$,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:b,batching:Dt,batchingColor:Dt&&ct._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&ct.instanceColor!==null,instancingMorph:Bt&&ct.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fo,alphaToCoverage:!!C.alphaToCoverage,map:At,matcap:jt,envMap:oe,envMapMode:oe&&rt.mapping,envMapCubeUVHeight:tt,aoMap:Fe,lightMap:F,bumpMap:le,normalMap:Jt,displacementMap:S&&q,emissiveMap:pt,normalMapObjectSpace:Jt&&C.normalMapType===OM,normalMapTangentSpace:Jt&&C.normalMapType===Ov,metalnessMap:Ut,roughnessMap:Tt,anisotropy:Nt,anisotropyMap:ut,clearcoat:U,clearcoatMap:Ht,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Qt,dispersion:M,iridescence:Z,iridescenceMap:Yt,iridescenceThicknessMap:Mt,sheen:ht,sheenColorMap:Ct,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:qt,specularIntensityMap:ue,transmission:vt,transmissionMap:H,thicknessMap:Gt,gradientMap:zt,opaque:C.transparent===!1&&C.blending===ro&&C.alphaToCoverage===!1,alphaMap:It,alphaTest:Rt,alphaHash:bt,combine:C.combine,mapUv:At&&A(C.map.channel),aoMapUv:Fe&&A(C.aoMap.channel),lightMapUv:F&&A(C.lightMap.channel),bumpMapUv:le&&A(C.bumpMap.channel),normalMapUv:Jt&&A(C.normalMap.channel),displacementMapUv:q&&A(C.displacementMap.channel),emissiveMapUv:pt&&A(C.emissiveMap.channel),metalnessMapUv:Ut&&A(C.metalnessMap.channel),roughnessMapUv:Tt&&A(C.roughnessMap.channel),anisotropyMapUv:ut&&A(C.anisotropyMap.channel),clearcoatMapUv:Ht&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:ee&&A(C.sheenRoughnessMap.channel),specularMapUv:ie&&A(C.specularMap.channel),specularColorMapUv:qt&&A(C.specularColorMap.channel),specularIntensityMapUv:ue&&A(C.specularIntensityMap.channel),transmissionMapUv:H&&A(C.transmissionMap.channel),thicknessMapUv:Gt&&A(C.thicknessMap.channel),alphaMapUv:It&&A(C.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Jt||Nt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!at.attributes.uv&&(At||It),fog:!!xt,useFog:C.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Et,skinning:ct.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:se,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:At&&C.map.isVideoTexture===!0&&ze.getTransfer(C.map.colorSpace)===Ye,decodeVideoTextureEmissive:pt&&C.emissiveMap.isVideoTexture===!0&&ze.getTransfer(C.emissiveMap.colorSpace)===Ye,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ca,flipSided:C.side===ni,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Zt&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&C.extensions.multiDraw===!0||Dt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return je.vertexUv1s=p.has(1),je.vertexUv2s=p.has(2),je.vertexUv3s=p.has(3),p.clear(),je}function _(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const G in C.defines)R.push(G),R.push(C.defines[G]);return C.isRawShaderMaterial===!1&&(P(R,C),N(R,C),R.push(o.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function P(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function N(C,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),C.push(d.mask)}function D(C){const R=T[C.type];let G;if(R){const X=$i[R];G=uE.clone(X.uniforms)}else G=C.uniforms;return G}function z(C,R){let G;for(let X=0,ct=v.length;X<ct;X++){const xt=v[X];if(xt.cacheKey===R){G=xt,++G.usedTimes;break}}return G===void 0&&(G=new XA(o,R,C,f),v.push(G)),G}function L(C){if(--C.usedTimes===0){const R=v.indexOf(C);v[R]=v[v.length-1],v.pop(),C.destroy()}}function O(C){x.remove(C)}function k(){x.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:v,dispose:k}}function jA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function ZA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function mv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xv(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(m,S,b,T,A,y){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:S,material:b,groupOrder:T,renderOrder:m.renderOrder,z:A,group:y},o[e]=_):(_.id=m.id,_.object=m,_.geometry=S,_.material=b,_.groupOrder=T,_.renderOrder=m.renderOrder,_.z=A,_.group=y),e++,_}function d(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.push(_):b.transparent===!0?c.push(_):i.push(_)}function x(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.unshift(_):b.transparent===!0?c.unshift(_):i.unshift(_)}function p(m,S){i.length>1&&i.sort(m||ZA),r.length>1&&r.sort(S||mv),c.length>1&&c.sort(S||mv)}function v(){for(let m=e,S=o.length;m<S;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:x,finish:v,sort:p}}function KA(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new xv,o.set(r,[h])):c>=f.length?(h=new xv,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function QA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new De};break;case"SpotLight":i={position:new lt,direction:new lt,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function JA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let $A=0;function t2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function e2(o){const e=new QA,i=JA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new lt);const c=new lt,f=new on,h=new on;function d(p){let v=0,m=0,S=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let b=0,T=0,A=0,y=0,_=0,P=0,N=0,D=0,z=0,L=0,O=0;p.sort(t2);for(let C=0,R=p.length;C<R;C++){const G=p[C],X=G.color,ct=G.intensity,xt=G.distance,at=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=X.r*ct,m+=X.g*ct,S+=X.b*ct;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(G.sh.coefficients[Y],ct);O++}else if(G.isDirectionalLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const rt=G.shadow,tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,r.directionalShadow[b]=tt,r.directionalShadowMap[b]=at,r.directionalShadowMatrix[b]=G.shadow.matrix,P++}r.directional[b]=Y,b++}else if(G.isSpotLight){const Y=e.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(X).multiplyScalar(ct),Y.distance=xt,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,r.spot[A]=Y;const rt=G.shadow;if(G.map&&(r.spotLightMap[z]=G.map,z++,rt.updateMatrices(G),G.castShadow&&L++),r.spotLightMatrix[A]=rt.matrix,G.castShadow){const tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,r.spotShadow[A]=tt,r.spotShadowMap[A]=at,D++}A++}else if(G.isRectAreaLight){const Y=e.get(G);Y.color.copy(X).multiplyScalar(ct),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=Y,y++}else if(G.isPointLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const rt=G.shadow,tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,tt.shadowCameraNear=rt.camera.near,tt.shadowCameraFar=rt.camera.far,r.pointShadow[T]=tt,r.pointShadowMap[T]=at,r.pointShadowMatrix[T]=G.shadow.matrix,N++}r.point[T]=Y,T++}else if(G.isHemisphereLight){const Y=e.get(G);Y.skyColor.copy(G.color).multiplyScalar(ct),Y.groundColor.copy(G.groundColor).multiplyScalar(ct),r.hemi[_]=Y,_++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=S;const k=r.hash;(k.directionalLength!==b||k.pointLength!==T||k.spotLength!==A||k.rectAreaLength!==y||k.hemiLength!==_||k.numDirectionalShadows!==P||k.numPointShadows!==N||k.numSpotShadows!==D||k.numSpotMaps!==z||k.numLightProbes!==O)&&(r.directional.length=b,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+z-L,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=O,k.directionalLength=b,k.pointLength=T,k.spotLength=A,k.rectAreaLength=y,k.hemiLength=_,k.numDirectionalShadows=P,k.numPointShadows=N,k.numSpotShadows=D,k.numSpotMaps=z,k.numLightProbes=O,r.version=$A++)}function x(p,v){let m=0,S=0,b=0,T=0,A=0;const y=v.matrixWorldInverse;for(let _=0,P=p.length;_<P;_++){const N=p[_];if(N.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),m++}else if(N.isSpotLight){const D=r.spot[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),b++}else if(N.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),S++}else if(N.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:x,state:r}}function gv(o){const e=new e2(o),i=[],r=[];function c(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function x(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:p,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function n2(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new gv(o),e.set(c,[d])):f>=h.length?(d=new gv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
}`;function s2(o,e,i){let r=new Jp;const c=new me,f=new me,h=new rn,d=new EE({depthPacking:LM}),x=new TE,p={},v=i.maxTextureSize,m={[vs]:ni,[ni]:vs,[Ca]:Ca},S=new Oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:i2,fragmentShader:a2}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const T=new pi;T.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new La(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ev;let _=this.type;this.render=function(L,O,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;const C=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),X=o.state;X.setBlending(Ua),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const ct=_!==Ra&&this.type===Ra,xt=_===Ra&&this.type!==Ra;for(let at=0,Y=L.length;at<Y;at++){const rt=L[at],tt=rt.shadow;if(tt===void 0){de("WebGLShadowMap:",rt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;c.copy(tt.mapSize);const yt=tt.getFrameExtents();if(c.multiply(yt),f.copy(tt.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/yt.x),c.x=f.x*yt.x,tt.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/yt.y),c.y=f.y*yt.y,tt.mapSize.y=f.y)),tt.map===null||ct===!0||xt===!0){const Lt=this.type!==Ra?{minFilter:di,magFilter:di}:{};tt.map!==null&&tt.map.dispose(),tt.map=new nr(c.x,c.y,Lt),tt.map.texture.name=rt.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const St=tt.getViewportCount();for(let Lt=0;Lt<St;Lt++){const se=tt.getViewport(Lt);h.set(f.x*se.x,f.y*se.y,f.x*se.z,f.y*se.w),X.viewport(h),tt.updateMatrices(rt,Lt),r=tt.getFrustum(),D(O,k,tt.camera,rt,this.type)}tt.isPointLightShadow!==!0&&this.type===Ra&&P(tt,k),tt.needsUpdate=!1}_=this.type,y.needsUpdate=!1,o.setRenderTarget(C,R,G)};function P(L,O){const k=e.update(A);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,b.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new nr(c.x,c.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(O,null,k,S,A,null),b.uniforms.shadow_pass.value=L.mapPass.texture,b.uniforms.resolution.value=L.mapSize,b.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(O,null,k,b,A,null)}function N(L,O,k,C){let R=null;const G=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(G!==void 0)R=G;else if(R=k.isPointLight===!0?x:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const X=R.uuid,ct=O.uuid;let xt=p[X];xt===void 0&&(xt={},p[X]=xt);let at=xt[ct];at===void 0&&(at=R.clone(),xt[ct]=at,O.addEventListener("dispose",z)),R=at}if(R.visible=O.visible,R.wireframe=O.wireframe,C===Ra?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:m[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,k.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const X=o.properties.get(R);X.light=k}return R}function D(L,O,k,C,R){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===Ra)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const ct=e.update(L),xt=L.material;if(Array.isArray(xt)){const at=ct.groups;for(let Y=0,rt=at.length;Y<rt;Y++){const tt=at[Y],yt=xt[tt.materialIndex];if(yt&&yt.visible){const St=N(L,yt,C,R);L.onBeforeShadow(o,L,O,k,ct,St,tt),o.renderBufferDirect(k,null,ct,St,L,tt),L.onAfterShadow(o,L,O,k,ct,St,tt)}}}else if(xt.visible){const at=N(L,xt,C,R);L.onBeforeShadow(o,L,O,k,ct,at,null),o.renderBufferDirect(k,null,ct,at,L,null),L.onAfterShadow(o,L,O,k,ct,at,null)}}const X=L.children;for(let ct=0,xt=X.length;ct<xt;ct++)D(X[ct],O,k,C,R)}function z(L){L.target.removeEventListener("dispose",z);for(const k in p){const C=p[k],R=L.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const r2={[$d]:tp,[ep]:ap,[np]:sp,[lo]:ip,[tp]:$d,[ap]:ep,[sp]:np,[ip]:lo};function o2(o,e){function i(){let H=!1;const Gt=new rn;let zt=null;const It=new rn(0,0,0,0);return{setMask:function(Rt){zt!==Rt&&!H&&(o.colorMask(Rt,Rt,Rt,Rt),zt=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,bt,Zt,fe,je){je===!0&&(Rt*=fe,bt*=fe,Zt*=fe),Gt.set(Rt,bt,Zt,fe),It.equals(Gt)===!1&&(o.clearColor(Rt,bt,Zt,fe),It.copy(Gt))},reset:function(){H=!1,zt=null,It.set(-1,0,0,0)}}}function r(){let H=!1,Gt=!1,zt=null,It=null,Rt=null;return{setReversed:function(bt){if(Gt!==bt){const Zt=e.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Gt=bt;const fe=Rt;Rt=null,this.setClear(fe)}},getReversed:function(){return Gt},setTest:function(bt){bt?st(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(bt){zt!==bt&&!H&&(o.depthMask(bt),zt=bt)},setFunc:function(bt){if(Gt&&(bt=r2[bt]),It!==bt){switch(bt){case $d:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case lo:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}It=bt}},setLocked:function(bt){H=bt},setClear:function(bt){Rt!==bt&&(Gt&&(bt=1-bt),o.clearDepth(bt),Rt=bt)},reset:function(){H=!1,zt=null,It=null,Rt=null,Gt=!1}}}function c(){let H=!1,Gt=null,zt=null,It=null,Rt=null,bt=null,Zt=null,fe=null,je=null;return{setTest:function(Ne){H||(Ne?st(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Ne){Gt!==Ne&&!H&&(o.stencilMask(Ne),Gt=Ne)},setFunc:function(Ne,tn,fn){(zt!==Ne||It!==tn||Rt!==fn)&&(o.stencilFunc(Ne,tn,fn),zt=Ne,It=tn,Rt=fn)},setOp:function(Ne,tn,fn){(bt!==Ne||Zt!==tn||fe!==fn)&&(o.stencilOp(Ne,tn,fn),bt=Ne,Zt=tn,fe=fn)},setLocked:function(Ne){H=Ne},setClear:function(Ne){je!==Ne&&(o.clearStencil(Ne),je=Ne)},reset:function(){H=!1,Gt=null,zt=null,It=null,Rt=null,bt=null,Zt=null,fe=null,je=null}}}const f=new i,h=new r,d=new c,x=new WeakMap,p=new WeakMap;let v={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,P=null,N=null,D=null,z=null,L=null,O=new De(0,0,0),k=0,C=!1,R=null,G=null,X=null,ct=null,xt=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,rt=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Y=rt>=1):tt.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Y=rt>=2);let yt=null,St={};const Lt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),ye=new rn().fromArray(Lt),B=new rn().fromArray(se);function mt(H,Gt,zt,It){const Rt=new Uint8Array(4),bt=o.createTexture();o.bindTexture(H,bt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<zt;Zt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,It,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(Gt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return bt}const $={};$[o.TEXTURE_2D]=mt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(lo),le(!1),Jt(x_),st(o.CULL_FACE),Fe(Ua);function st(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Et(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Bt(H,Gt){return m[H]!==Gt?(o.bindFramebuffer(H,Gt),m[H]=Gt,H===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),H===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Dt(H,Gt){let zt=b,It=!1;if(H){zt=S.get(Gt),zt===void 0&&(zt=[],S.set(Gt,zt));const Rt=H.textures;if(zt.length!==Rt.length||zt[0]!==o.COLOR_ATTACHMENT0){for(let bt=0,Zt=Rt.length;bt<Zt;bt++)zt[bt]=o.COLOR_ATTACHMENT0+bt;zt.length=Rt.length,It=!0}}else zt[0]!==o.BACK&&(zt[0]=o.BACK,It=!0);It&&o.drawBuffers(zt)}function At(H){return T!==H?(o.useProgram(H),T=H,!0):!1}const jt={[Qs]:o.FUNC_ADD,[sM]:o.FUNC_SUBTRACT,[rM]:o.FUNC_REVERSE_SUBTRACT};jt[oM]=o.MIN,jt[lM]=o.MAX;const oe={[cM]:o.ZERO,[uM]:o.ONE,[fM]:o.SRC_COLOR,[Qd]:o.SRC_ALPHA,[gM]:o.SRC_ALPHA_SATURATE,[mM]:o.DST_COLOR,[dM]:o.DST_ALPHA,[hM]:o.ONE_MINUS_SRC_COLOR,[Jd]:o.ONE_MINUS_SRC_ALPHA,[xM]:o.ONE_MINUS_DST_COLOR,[pM]:o.ONE_MINUS_DST_ALPHA,[_M]:o.CONSTANT_COLOR,[vM]:o.ONE_MINUS_CONSTANT_COLOR,[SM]:o.CONSTANT_ALPHA,[yM]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(H,Gt,zt,It,Rt,bt,Zt,fe,je,Ne){if(H===Ua){A===!0&&(Et(o.BLEND),A=!1);return}if(A===!1&&(st(o.BLEND),A=!0),H!==aM){if(H!==y||Ne!==C){if((_!==Qs||D!==Qs)&&(o.blendEquation(o.FUNC_ADD),_=Qs,D=Qs),Ne)switch(H){case ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case g_:o.blendFunc(o.ONE,o.ONE);break;case __:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case v_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",H);break}else switch(H){case ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case g_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case __:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",H);break}P=null,N=null,z=null,L=null,O.set(0,0,0),k=0,y=H,C=Ne}return}Rt=Rt||Gt,bt=bt||zt,Zt=Zt||It,(Gt!==_||Rt!==D)&&(o.blendEquationSeparate(jt[Gt],jt[Rt]),_=Gt,D=Rt),(zt!==P||It!==N||bt!==z||Zt!==L)&&(o.blendFuncSeparate(oe[zt],oe[It],oe[bt],oe[Zt]),P=zt,N=It,z=bt,L=Zt),(fe.equals(O)===!1||je!==k)&&(o.blendColor(fe.r,fe.g,fe.b,je),O.copy(fe),k=je),y=H,C=!1}function F(H,Gt){H.side===Ca?Et(o.CULL_FACE):st(o.CULL_FACE);let zt=H.side===ni;Gt&&(zt=!zt),le(zt),H.blending===ro&&H.transparent===!1?Fe(Ua):Fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),f.setMask(H.colorWrite);const It=H.stencilWrite;d.setTest(It),It&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function Jt(H){H!==eM?(st(o.CULL_FACE),H!==G&&(H===x_?o.cullFace(o.BACK):H===nM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),G=H}function q(H){H!==X&&(Y&&o.lineWidth(H),X=H)}function pt(H,Gt,zt){H?(st(o.POLYGON_OFFSET_FILL),(ct!==Gt||xt!==zt)&&(o.polygonOffset(Gt,zt),ct=Gt,xt=zt)):Et(o.POLYGON_OFFSET_FILL)}function Ut(H){H?st(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function Tt(H){H===void 0&&(H=o.TEXTURE0+at-1),yt!==H&&(o.activeTexture(H),yt=H)}function Nt(H,Gt,zt){zt===void 0&&(yt===null?zt=o.TEXTURE0+at-1:zt=yt);let It=St[zt];It===void 0&&(It={type:void 0,texture:void 0},St[zt]=It),(It.type!==H||It.texture!==Gt)&&(yt!==zt&&(o.activeTexture(zt),yt=zt),o.bindTexture(H,Gt||$[H]),It.type=H,It.texture=Gt)}function U(){const H=St[yt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{o.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Z(){try{o.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ht(){try{o.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function vt(){try{o.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ut(){try{o.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Ht(){try{o.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ot(){try{o.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Qt(){try{o.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Yt(){try{o.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Mt(){try{o.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ct(H){ye.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function ee(H){B.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function ie(H,Gt){let zt=p.get(Gt);zt===void 0&&(zt=new WeakMap,p.set(Gt,zt));let It=zt.get(H);It===void 0&&(It=o.getUniformBlockIndex(Gt,H.name),zt.set(H,It))}function qt(H,Gt){const It=p.get(Gt).get(H);x.get(Gt)!==It&&(o.uniformBlockBinding(Gt,It,H.__bindingPointIndex),x.set(Gt,It))}function ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,P=null,N=null,D=null,z=null,L=null,O=new De(0,0,0),k=0,C=!1,R=null,G=null,X=null,ct=null,xt=null,ye.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:st,disable:Et,bindFramebuffer:Bt,drawBuffers:Dt,useProgram:At,setBlending:Fe,setMaterial:F,setFlipSided:le,setCullFace:Jt,setLineWidth:q,setPolygonOffset:pt,setScissorTest:Ut,activeTexture:Tt,bindTexture:Nt,unbindTexture:U,compressedTexImage2D:M,compressedTexImage3D:Z,texImage2D:Yt,texImage3D:Mt,updateUBOMapping:ie,uniformBlockBinding:qt,texStorage2D:Ot,texStorage3D:Qt,texSubImage2D:ht,texSubImage3D:vt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ht,scissor:Ct,viewport:ee,reset:ue}}function l2(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new me,v=new WeakMap;let m;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(U,M){return b?new OffscreenCanvas(U,M):Nu("canvas")}function A(U,M,Z){let ht=1;const vt=Nt(U);if((vt.width>Z||vt.height>Z)&&(ht=Z/Math.max(vt.width,vt.height)),ht<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ut=Math.floor(ht*vt.width),Ht=Math.floor(ht*vt.height);m===void 0&&(m=T(ut,Ht));const Ot=M?T(ut,Ht):m;return Ot.width=ut,Ot.height=Ht,Ot.getContext("2d").drawImage(U,0,0,ut,Ht),de("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ut+"x"+Ht+")."),Ot}else return"data"in U&&de("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),U;return U}function y(U){return U.generateMipmaps}function _(U){o.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,M,Z,ht,vt=!1){if(U!==null){if(o[U]!==void 0)return o[U];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ut=M;if(M===o.RED&&(Z===o.FLOAT&&(ut=o.R32F),Z===o.HALF_FLOAT&&(ut=o.R16F),Z===o.UNSIGNED_BYTE&&(ut=o.R8)),M===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ut=o.R8UI),Z===o.UNSIGNED_SHORT&&(ut=o.R16UI),Z===o.UNSIGNED_INT&&(ut=o.R32UI),Z===o.BYTE&&(ut=o.R8I),Z===o.SHORT&&(ut=o.R16I),Z===o.INT&&(ut=o.R32I)),M===o.RG&&(Z===o.FLOAT&&(ut=o.RG32F),Z===o.HALF_FLOAT&&(ut=o.RG16F),Z===o.UNSIGNED_BYTE&&(ut=o.RG8)),M===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ut=o.RG8UI),Z===o.UNSIGNED_SHORT&&(ut=o.RG16UI),Z===o.UNSIGNED_INT&&(ut=o.RG32UI),Z===o.BYTE&&(ut=o.RG8I),Z===o.SHORT&&(ut=o.RG16I),Z===o.INT&&(ut=o.RG32I)),M===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ut=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(ut=o.RGB16UI),Z===o.UNSIGNED_INT&&(ut=o.RGB32UI),Z===o.BYTE&&(ut=o.RGB8I),Z===o.SHORT&&(ut=o.RGB16I),Z===o.INT&&(ut=o.RGB32I)),M===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ut=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(ut=o.RGBA16UI),Z===o.UNSIGNED_INT&&(ut=o.RGBA32UI),Z===o.BYTE&&(ut=o.RGBA8I),Z===o.SHORT&&(ut=o.RGBA16I),Z===o.INT&&(ut=o.RGBA32I)),M===o.RGB&&(Z===o.UNSIGNED_INT_5_9_9_9_REV&&(ut=o.RGB9_E5),Z===o.UNSIGNED_INT_10F_11F_11F_REV&&(ut=o.R11F_G11F_B10F)),M===o.RGBA){const Ht=vt?Du:ze.getTransfer(ht);Z===o.FLOAT&&(ut=o.RGBA32F),Z===o.HALF_FLOAT&&(ut=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(ut=Ht===Ye?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT_4_4_4_4&&(ut=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(ut=o.RGB5_A1)}return(ut===o.R16F||ut===o.R32F||ut===o.RG16F||ut===o.RG32F||ut===o.RGBA16F||ut===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ut}function D(U,M){let Z;return U?M===null||M===tr||M===yl?Z=o.DEPTH24_STENCIL8:M===Da?Z=o.DEPTH32F_STENCIL8:M===Sl&&(Z=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===tr||M===yl?Z=o.DEPTH_COMPONENT24:M===Da?Z=o.DEPTH_COMPONENT32F:M===Sl&&(Z=o.DEPTH_COMPONENT16),Z}function z(U,M){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==di&&U.minFilter!==Ci?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function L(U){const M=U.target;M.removeEventListener("dispose",L),k(M),M.isVideoTexture&&v.delete(M)}function O(U){const M=U.target;M.removeEventListener("dispose",O),R(M)}function k(U){const M=r.get(U);if(M.__webglInit===void 0)return;const Z=U.source,ht=S.get(Z);if(ht){const vt=ht[M.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&C(U),Object.keys(ht).length===0&&S.delete(Z)}r.remove(U)}function C(U){const M=r.get(U);o.deleteTexture(M.__webglTexture);const Z=U.source,ht=S.get(Z);delete ht[M.__cacheKey],h.memory.textures--}function R(U){const M=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(M.__webglFramebuffer[ht]))for(let vt=0;vt<M.__webglFramebuffer[ht].length;vt++)o.deleteFramebuffer(M.__webglFramebuffer[ht][vt]);else o.deleteFramebuffer(M.__webglFramebuffer[ht]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[ht])}else{if(Array.isArray(M.__webglFramebuffer))for(let ht=0;ht<M.__webglFramebuffer.length;ht++)o.deleteFramebuffer(M.__webglFramebuffer[ht]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ht=0;ht<M.__webglColorRenderbuffer.length;ht++)M.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[ht]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Z=U.textures;for(let ht=0,vt=Z.length;ht<vt;ht++){const ut=r.get(Z[ht]);ut.__webglTexture&&(o.deleteTexture(ut.__webglTexture),h.memory.textures--),r.remove(Z[ht])}r.remove(U)}let G=0;function X(){G=0}function ct(){const U=G;return U>=c.maxTextures&&de("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+c.maxTextures),G+=1,U}function xt(U){const M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function at(U,M){const Z=r.get(U);if(U.isVideoTexture&&Ut(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){const ht=U.image;if(ht===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,U,M);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+M)}function Y(U,M){const Z=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){$(Z,U,M);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+M)}function rt(U,M){const Z=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){$(Z,U,M);return}i.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+M)}function tt(U,M){const Z=r.get(U);if(U.version>0&&Z.__version!==U.version){st(Z,U,M);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+M)}const yt={[lp]:o.REPEAT,[wa]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},St={[di]:o.NEAREST,[UM]:o.NEAREST_MIPMAP_NEAREST,[tu]:o.NEAREST_MIPMAP_LINEAR,[Ci]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},Lt={[PM]:o.NEVER,[GM]:o.ALWAYS,[zM]:o.LESS,[Pv]:o.LEQUAL,[IM]:o.EQUAL,[HM]:o.GEQUAL,[BM]:o.GREATER,[FM]:o.NOTEQUAL};function se(U,M){if(M.type===Da&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ci||M.magFilter===_d||M.magFilter===tu||M.magFilter===$s||M.minFilter===Ci||M.minFilter===_d||M.minFilter===tu||M.minFilter===$s)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,yt[M.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,yt[M.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,yt[M.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[M.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[M.minFilter]),M.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===di||M.minFilter!==tu&&M.minFilter!==$s||M.type===Da&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,c.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function ye(U,M){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",L));const ht=M.source;let vt=S.get(ht);vt===void 0&&(vt={},S.set(ht,vt));const ut=xt(M);if(ut!==U.__cacheKey){vt[ut]===void 0&&(vt[ut]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Z=!0),vt[ut].usedTimes++;const Ht=vt[U.__cacheKey];Ht!==void 0&&(vt[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&C(M)),U.__cacheKey=ut,U.__webglTexture=vt[ut].texture}return Z}function B(U,M,Z){return Math.floor(Math.floor(U/Z)/M)}function mt(U,M,Z,ht){const ut=U.updateRanges;if(ut.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,Z,ht,M.data);else{ut.sort((Mt,Ct)=>Mt.start-Ct.start);let Ht=0;for(let Mt=1;Mt<ut.length;Mt++){const Ct=ut[Ht],ee=ut[Mt],ie=Ct.start+Ct.count,qt=B(ee.start,M.width,4),ue=B(Ct.start,M.width,4);ee.start<=ie+1&&qt===ue&&B(ee.start+ee.count-1,M.width,4)===qt?Ct.count=Math.max(Ct.count,ee.start+ee.count-Ct.start):(++Ht,ut[Ht]=ee)}ut.length=Ht+1;const Ot=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),Yt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,Ct=ut.length;Mt<Ct;Mt++){const ee=ut[Mt],ie=Math.floor(ee.start/4),qt=Math.ceil(ee.count/4),ue=ie%M.width,H=Math.floor(ie/M.width),Gt=qt,zt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ue),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),i.texSubImage2D(o.TEXTURE_2D,0,ue,H,Gt,zt,Z,ht,M.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ot),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Yt)}}function $(U,M,Z){let ht=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=o.TEXTURE_3D);const vt=ye(U,M),ut=M.source;i.bindTexture(ht,U.__webglTexture,o.TEXTURE0+Z);const Ht=r.get(ut);if(ut.version!==Ht.__version||vt===!0){i.activeTexture(o.TEXTURE0+Z);const Ot=ze.getPrimaries(ze.workingColorSpace),Qt=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),Yt=M.colorSpace===xs||Ot===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Mt=A(M.image,!1,c.maxTextureSize);Mt=Tt(M,Mt);const Ct=f.convert(M.format,M.colorSpace),ee=f.convert(M.type);let ie=N(M.internalFormat,Ct,ee,M.colorSpace,M.isVideoTexture);se(ht,M);let qt;const ue=M.mipmaps,H=M.isVideoTexture!==!0,Gt=Ht.__version===void 0||vt===!0,zt=ut.dataReady,It=z(M,Mt);if(M.isDepthTexture)ie=D(M.format===Ml,M.type),Gt&&(H?i.texStorage2D(o.TEXTURE_2D,1,ie,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Ct,ee,null));else if(M.isDataTexture)if(ue.length>0){H&&Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,ue[0].width,ue[0].height);for(let Rt=0,bt=ue.length;Rt<bt;Rt++)qt=ue[Rt],H?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,qt.width,qt.height,Ct,ee,qt.data):i.texImage2D(o.TEXTURE_2D,Rt,ie,qt.width,qt.height,0,Ct,ee,qt.data);M.generateMipmaps=!1}else H?(Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,Mt.width,Mt.height),zt&&mt(M,Mt,Ct,ee)):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Ct,ee,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&Gt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ie,ue[0].width,ue[0].height,Mt.depth);for(let Rt=0,bt=ue.length;Rt<bt;Rt++)if(qt=ue[Rt],M.format!==Hi)if(Ct!==null)if(H){if(zt)if(M.layerUpdates.size>0){const Zt=j_(qt.width,qt.height,M.format,M.type);for(const fe of M.layerUpdates){const je=qt.data.subarray(fe*Zt/qt.data.BYTES_PER_ELEMENT,(fe+1)*Zt/qt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,fe,qt.width,qt.height,1,Ct,je)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,qt.width,qt.height,Mt.depth,Ct,qt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,ie,qt.width,qt.height,Mt.depth,0,qt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?zt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,qt.width,qt.height,Mt.depth,Ct,ee,qt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,ie,qt.width,qt.height,Mt.depth,0,Ct,ee,qt.data)}else{H&&Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,ue[0].width,ue[0].height);for(let Rt=0,bt=ue.length;Rt<bt;Rt++)qt=ue[Rt],M.format!==Hi?Ct!==null?H?zt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,qt.width,qt.height,Ct,qt.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,ie,qt.width,qt.height,0,qt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,qt.width,qt.height,Ct,ee,qt.data):i.texImage2D(o.TEXTURE_2D,Rt,ie,qt.width,qt.height,0,Ct,ee,qt.data)}else if(M.isDataArrayTexture)if(H){if(Gt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ie,Mt.width,Mt.height,Mt.depth),zt)if(M.layerUpdates.size>0){const Rt=j_(Mt.width,Mt.height,M.format,M.type);for(const bt of M.layerUpdates){const Zt=Mt.data.subarray(bt*Rt/Mt.data.BYTES_PER_ELEMENT,(bt+1)*Rt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,bt,Mt.width,Mt.height,1,Ct,ee,Zt)}M.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,ee,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,Ct,ee,Mt.data);else if(M.isData3DTexture)H?(Gt&&i.texStorage3D(o.TEXTURE_3D,It,ie,Mt.width,Mt.height,Mt.depth),zt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,ee,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,Ct,ee,Mt.data);else if(M.isFramebufferTexture){if(Gt)if(H)i.texStorage2D(o.TEXTURE_2D,It,ie,Mt.width,Mt.height);else{let Rt=Mt.width,bt=Mt.height;for(let Zt=0;Zt<It;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,ie,Rt,bt,0,Ct,ee,null),Rt>>=1,bt>>=1}}else if(ue.length>0){if(H&&Gt){const Rt=Nt(ue[0]);i.texStorage2D(o.TEXTURE_2D,It,ie,Rt.width,Rt.height)}for(let Rt=0,bt=ue.length;Rt<bt;Rt++)qt=ue[Rt],H?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Ct,ee,qt):i.texImage2D(o.TEXTURE_2D,Rt,ie,Ct,ee,qt);M.generateMipmaps=!1}else if(H){if(Gt){const Rt=Nt(Mt);i.texStorage2D(o.TEXTURE_2D,It,ie,Rt.width,Rt.height)}zt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,ee,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ie,Ct,ee,Mt);y(M)&&_(ht),Ht.__version=ut.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function st(U,M,Z){if(M.image.length!==6)return;const ht=ye(U,M),vt=M.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+Z);const ut=r.get(vt);if(vt.version!==ut.__version||ht===!0){i.activeTexture(o.TEXTURE0+Z);const Ht=ze.getPrimaries(ze.workingColorSpace),Ot=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),Qt=M.colorSpace===xs||Ht===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let bt=0;bt<6;bt++)!Yt&&!Mt?Ct[bt]=A(M.image[bt],!0,c.maxCubemapSize):Ct[bt]=Mt?M.image[bt].image:M.image[bt],Ct[bt]=Tt(M,Ct[bt]);const ee=Ct[0],ie=f.convert(M.format,M.colorSpace),qt=f.convert(M.type),ue=N(M.internalFormat,ie,qt,M.colorSpace),H=M.isVideoTexture!==!0,Gt=ut.__version===void 0||ht===!0,zt=vt.dataReady;let It=z(M,ee);se(o.TEXTURE_CUBE_MAP,M);let Rt;if(Yt){H&&Gt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ue,ee.width,ee.height);for(let bt=0;bt<6;bt++){Rt=Ct[bt].mipmaps;for(let Zt=0;Zt<Rt.length;Zt++){const fe=Rt[Zt];M.format!==Hi?ie!==null?H?zt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,fe.width,fe.height,ie,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,ue,fe.width,fe.height,0,fe.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,fe.width,fe.height,ie,qt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,ue,fe.width,fe.height,0,ie,qt,fe.data)}}}else{if(Rt=M.mipmaps,H&&Gt){Rt.length>0&&It++;const bt=Nt(Ct[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ue,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Mt){H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ct[bt].width,Ct[bt].height,ie,qt,Ct[bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,Ct[bt].width,Ct[bt].height,0,ie,qt,Ct[bt].data);for(let Zt=0;Zt<Rt.length;Zt++){const je=Rt[Zt].image[bt].image;H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,je.width,je.height,ie,qt,je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,ue,je.width,je.height,0,ie,qt,je.data)}}else{H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ie,qt,Ct[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,ie,qt,Ct[bt]);for(let Zt=0;Zt<Rt.length;Zt++){const fe=Rt[Zt];H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,ie,qt,fe.image[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,ue,ie,qt,fe.image[bt])}}}y(M)&&_(o.TEXTURE_CUBE_MAP),ut.__version=vt.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Et(U,M,Z,ht,vt,ut){const Ht=f.convert(Z.format,Z.colorSpace),Ot=f.convert(Z.type),Qt=N(Z.internalFormat,Ht,Ot,Z.colorSpace),Yt=r.get(M),Mt=r.get(Z);if(Mt.__renderTarget=M,!Yt.__hasExternalTextures){const Ct=Math.max(1,M.width>>ut),ee=Math.max(1,M.height>>ut);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,ut,Qt,Ct,ee,M.depth,0,Ht,Ot,null):i.texImage2D(vt,ut,Qt,Ct,ee,0,Ht,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,vt,Mt.__webglTexture,0,q(M)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,vt,Mt.__webglTexture,ut),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Bt(U,M,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,U),M.depthBuffer){const ht=M.depthTexture,vt=ht&&ht.isDepthTexture?ht.type:null,ut=D(M.stencilBuffer,vt),Ht=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=q(M);pt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,ut,M.width,M.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,ut,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,ut,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ht,o.RENDERBUFFER,U)}else{const ht=M.textures;for(let vt=0;vt<ht.length;vt++){const ut=ht[vt],Ht=f.convert(ut.format,ut.colorSpace),Ot=f.convert(ut.type),Qt=N(ut.internalFormat,Ht,Ot,ut.colorSpace),Yt=q(M);Z&&pt(M)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Qt,M.width,M.height):pt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,Qt,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(U,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=r.get(M.depthTexture);ht.__renderTarget=M,(!ht.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),at(M.depthTexture,0);const vt=ht.__webglTexture,ut=q(M);if(M.depthTexture.format===bl)pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(M.depthTexture.format===Ml)pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function At(U){const M=r.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){const ht=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){const vt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",vt)};ht.addEventListener("dispose",vt),M.__depthDisposeCallback=vt}M.__boundDepthTexture=ht}if(U.depthTexture&&!M.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const ht=U.texture.mipmaps;ht&&ht.length>0?Dt(M.__webglFramebuffer[0],U):Dt(M.__webglFramebuffer,U)}else if(Z){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=o.createRenderbuffer(),Bt(M.__webglDepthbuffer[ht],U,!1);else{const vt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ut)}}else{const ht=U.texture.mipmaps;if(ht&&ht.length>0?i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),Bt(M.__webglDepthbuffer,U,!1);else{const vt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ut)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(U,M,Z){const ht=r.get(U);M!==void 0&&Et(ht.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&At(U)}function oe(U){const M=U.texture,Z=r.get(U),ht=r.get(M);U.addEventListener("dispose",O);const vt=U.textures,ut=U.isWebGLCubeRenderTarget===!0,Ht=vt.length>1;if(Ht||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=M.version,h.memory.textures++),ut){Z.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[Ot]=[];for(let Qt=0;Qt<M.mipmaps.length;Qt++)Z.__webglFramebuffer[Ot][Qt]=o.createFramebuffer()}else Z.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ot=0;Ot<M.mipmaps.length;Ot++)Z.__webglFramebuffer[Ot]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(Ht)for(let Ot=0,Qt=vt.length;Ot<Qt;Ot++){const Yt=r.get(vt[Ot]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&pt(U)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ot=0;Ot<vt.length;Ot++){const Qt=vt[Ot];Z.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[Ot]);const Yt=f.convert(Qt.format,Qt.colorSpace),Mt=f.convert(Qt.type),Ct=N(Qt.internalFormat,Yt,Mt,Qt.colorSpace,U.isXRRenderTarget===!0),ee=q(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Ct,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Z.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),Bt(Z.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ut){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),se(o.TEXTURE_CUBE_MAP,M);for(let Ot=0;Ot<6;Ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let Qt=0;Qt<M.mipmaps.length;Qt++)Et(Z.__webglFramebuffer[Ot][Qt],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Qt);else Et(Z.__webglFramebuffer[Ot],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);y(M)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ht){for(let Ot=0,Qt=vt.length;Ot<Qt;Ot++){const Yt=vt[Ot],Mt=r.get(Yt);let Ct=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ct=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,Mt.__webglTexture),se(Ct,Yt),Et(Z.__webglFramebuffer,U,Yt,o.COLOR_ATTACHMENT0+Ot,Ct,0),y(Yt)&&_(Ct)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,ht.__webglTexture),se(Ot,M),M.mipmaps&&M.mipmaps.length>0)for(let Qt=0;Qt<M.mipmaps.length;Qt++)Et(Z.__webglFramebuffer[Qt],U,M,o.COLOR_ATTACHMENT0,Ot,Qt);else Et(Z.__webglFramebuffer,U,M,o.COLOR_ATTACHMENT0,Ot,0);y(M)&&_(Ot),i.unbindTexture()}U.depthBuffer&&At(U)}function Fe(U){const M=U.textures;for(let Z=0,ht=M.length;Z<ht;Z++){const vt=M[Z];if(y(vt)){const ut=P(U),Ht=r.get(vt).__webglTexture;i.bindTexture(ut,Ht),_(ut),i.unbindTexture()}}}const F=[],le=[];function Jt(U){if(U.samples>0){if(pt(U)===!1){const M=U.textures,Z=U.width,ht=U.height;let vt=o.COLOR_BUFFER_BIT;const ut=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=r.get(U),Ot=M.length>1;if(Ot)for(let Yt=0;Yt<M.length;Yt++)i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Qt=U.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Yt=0;Yt<M.length;Yt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Yt]);const Mt=r.get(M[Yt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,vt,o.NEAREST),x===!0&&(F.length=0,le.length=0,F.push(o.COLOR_ATTACHMENT0+Yt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(F.push(ut),le.push(ut),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,F))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let Yt=0;Yt<M.length;Yt++){i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Yt]);const Mt=r.get(M[Yt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,Mt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&x){const M=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function q(U){return Math.min(c.maxSamples,U.samples)}function pt(U){const M=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ut(U){const M=h.render.frame;v.get(U)!==M&&(v.set(U,M),U.update())}function Tt(U,M){const Z=U.colorSpace,ht=U.format,vt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==fo&&Z!==xs&&(ze.getTransfer(Z)===Ye?(ht!==Hi||vt!==na)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",Z)),M}function Nt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=ct,this.resetTextureUnits=X,this.setTexture2D=at,this.setTexture2DArray=Y,this.setTexture3D=rt,this.setTextureCube=tt,this.rebindTextures=jt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pt}function c2(o,e){function i(r,c=xs){let f;const h=ze.getTransfer(c);if(r===na)return o.UNSIGNED_BYTE;if(r===kp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===qp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rv)return o.BYTE;if(r===Cv)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===Xp)return o.INT;if(r===tr)return o.UNSIGNED_INT;if(r===Da)return o.FLOAT;if(r===po)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Nv)return o.RGB;if(r===Hi)return o.RGBA;if(r===bl)return o.DEPTH_COMPONENT;if(r===Ml)return o.DEPTH_STENCIL;if(r===Lv)return o.RED;if(r===Yp)return o.RED_INTEGER;if(r===Wp)return o.RG;if(r===jp)return o.RG_INTEGER;if(r===Zp)return o.RGBA_INTEGER;if(r===Mu||r===Eu||r===Tu||r===Au)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===hp||r===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===xp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gp||r===_p||r===vp||r===Sp||r===yp||r===bp||r===Mp||r===Ep||r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new jv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Oa({vertexShader:u2,fragmentShader:f2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new La(new Rl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d2 extends ir{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",x=1,p=null,v=null,m=null,S=null,b=null,T=null;const A=typeof XRWebGLBinding<"u",y=new h2,_={},P=i.getContextAttributes();let N=null,D=null;const z=[],L=[],O=new me;let k=null;const C=new Ri;C.viewport=new rn;const R=new Ri;R.viewport=new rn;const G=[C,R],X=new DE;let ct=null,xt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getGripSpace()},this.getHand=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getHandSpace()};function at($){const st=L.indexOf($.inputSource);if(st===-1)return;const Et=z[st];Et!==void 0&&(Et.update($.inputSource,$.frame,p||h),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){c.removeEventListener("select",at),c.removeEventListener("selectstart",at),c.removeEventListener("selectend",at),c.removeEventListener("squeeze",at),c.removeEventListener("squeezestart",at),c.removeEventListener("squeezeend",at),c.removeEventListener("end",Y),c.removeEventListener("inputsourceschange",rt);for(let $=0;$<z.length;$++){const st=L[$];st!==null&&(L[$]=null,z[$].disconnect(st))}ct=null,xt=null,y.reset();for(const $ in _)delete _[$];e.setRenderTarget(N),b=null,S=null,m=null,c=null,D=null,mt.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(c,i)),m},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function($){if(c=$,c!==null){if(N=e.getRenderTarget(),c.addEventListener("select",at),c.addEventListener("selectstart",at),c.addEventListener("selectend",at),c.addEventListener("squeeze",at),c.addEventListener("squeezestart",at),c.addEventListener("squeezeend",at),c.addEventListener("end",Y),c.addEventListener("inputsourceschange",rt),P.xrCompatible!==!0&&await i.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,Dt=null;P.depth&&(Dt=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=P.stencil?Ml:bl,Bt=P.stencil?yl:tr);const At={colorFormat:i.RGBA8,depthFormat:Dt,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(At),c.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new nr(S.textureWidth,S.textureHeight,{format:Hi,type:na,depthTexture:new Wv(S.textureWidth,S.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Et={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(c,i,Et),c.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),D=new nr(b.framebufferWidth,b.framebufferHeight,{format:Hi,type:na,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),p=null,h=await c.requestReferenceSpace(d),mt.setContext(c),mt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function rt($){for(let st=0;st<$.removed.length;st++){const Et=$.removed[st],Bt=L.indexOf(Et);Bt>=0&&(L[Bt]=null,z[Bt].disconnect(Et))}for(let st=0;st<$.added.length;st++){const Et=$.added[st];let Bt=L.indexOf(Et);if(Bt===-1){for(let At=0;At<z.length;At++)if(At>=L.length){L.push(Et),Bt=At;break}else if(L[At]===null){L[At]=Et,Bt=At;break}if(Bt===-1)break}const Dt=z[Bt];Dt&&Dt.connect(Et)}}const tt=new lt,yt=new lt;function St($,st,Et){tt.setFromMatrixPosition(st.matrixWorld),yt.setFromMatrixPosition(Et.matrixWorld);const Bt=tt.distanceTo(yt),Dt=st.projectionMatrix.elements,At=Et.projectionMatrix.elements,jt=Dt[14]/(Dt[10]-1),oe=Dt[14]/(Dt[10]+1),Fe=(Dt[9]+1)/Dt[5],F=(Dt[9]-1)/Dt[5],le=(Dt[8]-1)/Dt[0],Jt=(At[8]+1)/At[0],q=jt*le,pt=jt*Jt,Ut=Bt/(-le+Jt),Tt=Ut*-le;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(Ut),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Nt=jt+Ut,U=oe+Ut,M=q-Tt,Z=pt+(Bt-Tt),ht=Fe*oe/U*Nt,vt=F*oe/U*Nt;$.projectionMatrix.makePerspective(M,Z,ht,vt,Nt,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Lt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(c===null)return;let st=$.near,Et=$.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(Et=y.depthFar)),X.near=R.near=C.near=st,X.far=R.far=C.far=Et,(ct!==X.near||xt!==X.far)&&(c.updateRenderState({depthNear:X.near,depthFar:X.far}),ct=X.near,xt=X.far),X.layers.mask=$.layers.mask|6,C.layers.mask=X.layers.mask&3,R.layers.mask=X.layers.mask&5;const Bt=$.parent,Dt=X.cameras;Lt(X,Bt);for(let At=0;At<Dt.length;At++)Lt(Dt[At],Bt);Dt.length===2?St(X,C,R):X.projectionMatrix.copy(C.projectionMatrix),se($,X,Bt)};function se($,st,Et){Et===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(S===null&&b===null))return x},this.setFoveation=function($){x=$,S!==null&&(S.fixedFoveation=$),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(X)},this.getCameraTexture=function($){return _[$]};let ye=null;function B($,st){if(v=st.getViewerPose(p||h),T=st,v!==null){const Et=v.views;b!==null&&(e.setRenderTargetFramebuffer(D,b.framebuffer),e.setRenderTarget(D));let Bt=!1;Et.length!==X.cameras.length&&(X.cameras.length=0,Bt=!0);for(let oe=0;oe<Et.length;oe++){const Fe=Et[oe];let F=null;if(b!==null)F=b.getViewport(Fe);else{const Jt=m.getViewSubImage(S,Fe);F=Jt.viewport,oe===0&&(e.setRenderTargetTextures(D,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(D))}let le=G[oe];le===void 0&&(le=new Ri,le.layers.enable(oe),le.viewport=new rn,G[oe]=le),le.matrix.fromArray(Fe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Fe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(F.x,F.y,F.width,F.height),oe===0&&(X.matrix.copy(le.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Bt===!0&&X.cameras.push(le)}const Dt=c.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&A){m=r.getBinding();const oe=m.getDepthInformation(Et[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,c.renderState)}if(Dt&&Dt.includes("camera-access")&&A){e.state.unbindTexture(),m=r.getBinding();for(let oe=0;oe<Et.length;oe++){const Fe=Et[oe].camera;if(Fe){let F=_[Fe];F||(F=new jv,_[Fe]=F);const le=m.getCameraImage(Fe);F.sourceTexture=le}}}}for(let Et=0;Et<z.length;Et++){const Bt=L[Et],Dt=z[Et];Bt!==null&&Dt!==void 0&&Dt.update(Bt,st,p||h)}ye&&ye($,st),st.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:st}),T=null}const mt=new Qv;mt.setAnimationLoop(B),this.setAnimationLoop=function($){ye=$},this.dispose=function(){}}}const Zs=new ia,p2=new on;function m2(o,e){function i(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,Xv(o)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function c(y,_,P,N,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(y,_):_.isMeshToonMaterial?(f(y,_),m(y,_)):_.isMeshPhongMaterial?(f(y,_),v(y,_)):_.isMeshStandardMaterial?(f(y,_),S(y,_),_.isMeshPhysicalMaterial&&b(y,_,D)):_.isMeshMatcapMaterial?(f(y,_),T(y,_)):_.isMeshDepthMaterial?f(y,_):_.isMeshDistanceMaterial?(f(y,_),A(y,_)):_.isMeshNormalMaterial?f(y,_):_.isLineBasicMaterial?(h(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?x(y,_,P,N):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,i(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===ni&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,i(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===ni&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,i(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,i(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const P=e.get(_),N=P.envMap,D=P.envMapRotation;N&&(y.envMap.value=N,Zs.copy(D),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),y.envMapRotation.value.setFromMatrix4(p2.makeRotationFromEuler(Zs)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,y.aoMapTransform))}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function x(y,_,P,N){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*P,y.scale.value=N*.5,_.map&&(y.map.value=_.map,i(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function v(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function m(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function S(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function b(y,_,P){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ni&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,_){_.matcap&&(y.matcap.value=_.matcap)}function A(y,_){const P=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function x2(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(P,N){const D=N.program;r.uniformBlockBinding(P,D)}function p(P,N){let D=c[P.id];D===void 0&&(T(P),D=v(P),c[P.id]=D,P.addEventListener("dispose",y));const z=N.program;r.updateUBOMapping(P,z);const L=e.render.frame;f[P.id]!==L&&(S(P),f[P.id]=L)}function v(P){const N=m();P.__bindingPointIndex=N;const D=o.createBuffer(),z=P.__size,L=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,z,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const N=c[P.id],D=P.uniforms,z=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,O=D.length;L<O;L++){const k=Array.isArray(D[L])?D[L]:[D[L]];for(let C=0,R=k.length;C<R;C++){const G=k[C];if(b(G,L,C,z)===!0){const X=G.__offset,ct=Array.isArray(G.value)?G.value:[G.value];let xt=0;for(let at=0;at<ct.length;at++){const Y=ct[at],rt=A(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,X+xt,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,xt),xt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,X,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(P,N,D,z){const L=P.value,O=N+"_"+D;if(z[O]===void 0)return typeof L=="number"||typeof L=="boolean"?z[O]=L:z[O]=L.clone(),!0;{const k=z[O];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return z[O]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function T(P){const N=P.uniforms;let D=0;const z=16;for(let O=0,k=N.length;O<k;O++){const C=Array.isArray(N[O])?N[O]:[N[O]];for(let R=0,G=C.length;R<G;R++){const X=C[R],ct=Array.isArray(X.value)?X.value:[X.value];for(let xt=0,at=ct.length;xt<at;xt++){const Y=ct[xt],rt=A(Y),tt=D%z,yt=tt%rt.boundary,St=tt+yt;D+=yt,St!==0&&z-St<rt.storage&&(D+=z-St),X.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=D,D+=rt.storage}}}const L=D%z;return L>0&&(D+=z-L),P.__size=D,P.__cache={},this}function A(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):de("WebGLRenderer: Unsupported uniform value type.",P),N}function y(P){const N=P.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(c[N.id]),delete c[N.id],delete f[N.id]}function _(){for(const P in c)o.deleteBuffer(c[P]);h=[],c={},f={}}return{bind:x,update:p,dispose:_}}const g2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ta=null;function _2(){return Ta===null&&(Ta=new gE(g2,32,32,Wp,po),Ta.minFilter=Ci,Ta.magFilter=Ci,Ta.wrapS=wa,Ta.wrapT=wa,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}class v2{constructor(e={}){const{canvas:i=VM(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=h;const T=new Set([Zp,jp,Yp]),A=new Set([na,tr,Sl,yl,kp,qp]),y=new Uint32Array(4),_=new Int32Array(4);let P=null,N=null;const D=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1;this._outputColorSpace=Ai;let k=0,C=0,R=null,G=-1,X=null;const ct=new rn,xt=new rn;let at=null;const Y=new De(0);let rt=0,tt=i.width,yt=i.height,St=1,Lt=null,se=null;const ye=new rn(0,0,tt,yt),B=new rn(0,0,tt,yt);let mt=!1;const $=new Jp;let st=!1,Et=!1;const Bt=new on,Dt=new lt,At=new rn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Fe(){return R===null?St:1}let F=r;function le(w,J){return i.getContext(w,J)}try{const w={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Vp}`),i.addEventListener("webglcontextlost",Rt,!1),i.addEventListener("webglcontextrestored",bt,!1),i.addEventListener("webglcontextcreationerror",Zt,!1),F===null){const J="webgl2";if(F=le(J,w),F===null)throw le(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let Jt,q,pt,Ut,Tt,Nt,U,M,Z,ht,vt,ut,Ht,Ot,Qt,Yt,Mt,Ct,ee,ie,qt,ue,H,Gt;function zt(){Jt=new RT(F),Jt.init(),ue=new c2(F,Jt),q=new _T(F,Jt,e,ue),pt=new o2(F,Jt),q.reversedDepthBuffer&&S&&pt.buffers.depth.setReversed(!0),Ut=new DT(F),Tt=new jA,Nt=new l2(F,Jt,pt,Tt,q,ue,Ut),U=new ST(L),M=new AT(L),Z=new OE(F),H=new xT(F,Z),ht=new CT(F,Z,Ut,H),vt=new NT(F,ht,Z,Ut),ee=new UT(F,q,Nt),Yt=new vT(Tt),ut=new WA(L,U,M,Jt,q,H,Yt),Ht=new m2(L,Tt),Ot=new KA,Qt=new n2(Jt),Ct=new mT(L,U,M,pt,vt,b,x),Mt=new s2(L,vt,q),Gt=new x2(F,Ut,q,pt),ie=new gT(F,Jt,Ut),qt=new wT(F,Jt,Ut),Ut.programs=ut.programs,L.capabilities=q,L.extensions=Jt,L.properties=Tt,L.renderLists=Ot,L.shadowMap=Mt,L.state=pt,L.info=Ut}zt();const It=new d2(L,F);this.xr=It,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(w){w!==void 0&&(St=w,this.setSize(tt,yt,!1))},this.getSize=function(w){return w.set(tt,yt)},this.setSize=function(w,J,ft=!0){if(It.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,yt=J,i.width=Math.floor(w*St),i.height=Math.floor(J*St),ft===!0&&(i.style.width=w+"px",i.style.height=J+"px"),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(tt*St,yt*St).floor()},this.setDrawingBufferSize=function(w,J,ft){tt=w,yt=J,St=ft,i.width=Math.floor(w*ft),i.height=Math.floor(J*ft),this.setViewport(0,0,w,J)},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,J,ft,dt){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,J,ft,dt),pt.viewport(ct.copy(ye).multiplyScalar(St).round())},this.getScissor=function(w){return w.copy(B)},this.setScissor=function(w,J,ft,dt){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,J,ft,dt),pt.scissor(xt.copy(B).multiplyScalar(St).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){pt.setScissorTest(mt=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,ft=!0){let dt=0;if(w){let et=!1;if(R!==null){const wt=R.texture.format;et=T.has(wt)}if(et){const wt=R.texture.type,Pt=A.has(wt),Vt=Ct.getClearColor(),kt=Ct.getClearAlpha(),ae=Vt.r,ce=Vt.g,ne=Vt.b;Pt?(y[0]=ae,y[1]=ce,y[2]=ne,y[3]=kt,F.clearBufferuiv(F.COLOR,0,y)):(_[0]=ae,_[1]=ce,_[2]=ne,_[3]=kt,F.clearBufferiv(F.COLOR,0,_))}else dt|=F.COLOR_BUFFER_BIT}J&&(dt|=F.DEPTH_BUFFER_BIT),ft&&(dt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Rt,!1),i.removeEventListener("webglcontextrestored",bt,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),Ct.dispose(),Ot.dispose(),Qt.dispose(),Tt.dispose(),U.dispose(),M.dispose(),vt.dispose(),H.dispose(),Gt.dispose(),ut.dispose(),It.dispose(),It.removeEventListener("sessionstart",Cl),It.removeEventListener("sessionend",wl),aa.stop()};function Rt(w){w.preventDefault(),E_("WebGLRenderer: Context Lost."),O=!0}function bt(){E_("WebGLRenderer: Context Restored."),O=!1;const w=Ut.autoReset,J=Mt.enabled,ft=Mt.autoUpdate,dt=Mt.needsUpdate,et=Mt.type;zt(),Ut.autoReset=w,Mt.enabled=J,Mt.autoUpdate=ft,Mt.needsUpdate=dt,Mt.type=et}function Zt(w){un("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){const J=w.target;J.removeEventListener("dispose",fe),je(J)}function je(w){Ne(w),Tt.remove(w)}function Ne(w){const J=Tt.get(w).programs;J!==void 0&&(J.forEach(function(ft){ut.releaseProgram(ft)}),w.isShaderMaterial&&ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,ft,dt,et,wt){J===null&&(J=jt);const Pt=et.isMesh&&et.matrixWorld.determinant()<0,Vt=Ul(w,J,ft,dt,et);pt.setMaterial(dt,Pt);let kt=ft.index,ae=1;if(dt.wireframe===!0){if(kt=ht.getWireframeAttribute(ft),kt===void 0)return;ae=2}const ce=ft.drawRange,ne=ft.attributes.position;let be=ce.start*ae,Le=(ce.start+ce.count)*ae;wt!==null&&(be=Math.max(be,wt.start*ae),Le=Math.min(Le,(wt.start+wt.count)*ae)),kt!==null?(be=Math.max(be,0),Le=Math.min(Le,kt.count)):ne!=null&&(be=Math.max(be,0),Le=Math.min(Le,ne.count));const Ze=Le-be;if(Ze<0||Ze===1/0)return;H.setup(et,dt,Vt,ft,kt);let Ke,Ue=ie;if(kt!==null&&(Ke=Z.get(kt),Ue=qt,Ue.setIndex(Ke)),et.isMesh)dt.wireframe===!0?(pt.setLineWidth(dt.wireframeLinewidth*Fe()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(et.isLine){let $t=dt.linewidth;$t===void 0&&($t=1),pt.setLineWidth($t*Fe()),et.isLineSegments?Ue.setMode(F.LINES):et.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else et.isPoints?Ue.setMode(F.POINTS):et.isSprite&&Ue.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)El("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const $t=et._multiDrawStarts,Ge=et._multiDrawCounts,Me=et._multiDrawCount,Pe=kt?Z.get(kt).bytesPerElement:1,sa=Tt.get(dt).currentProgram.getUniforms();for(let In=0;In<Me;In++)sa.setValue(F,"_gl_DrawID",In),Ue.render($t[In]/Pe,Ge[In])}else if(et.isInstancedMesh)Ue.renderInstances(be,Ze,et.count);else if(ft.isInstancedBufferGeometry){const $t=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Ge=Math.min(ft.instanceCount,$t);Ue.renderInstances(be,Ze,Ge)}else Ue.render(be,Ze)};function tn(w,J,ft){w.transparent===!0&&w.side===Ca&&w.forceSinglePass===!1?(w.side=ni,w.needsUpdate=!0,Gi(w,J,ft),w.side=vs,w.needsUpdate=!0,Gi(w,J,ft),w.side=Ca):Gi(w,J,ft)}this.compile=function(w,J,ft=null){ft===null&&(ft=w),N=Qt.get(ft),N.init(J),z.push(N),ft.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),w!==ft&&w.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),N.setupLights();const dt=new Set;return w.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const wt=et.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){const Vt=wt[Pt];tn(Vt,ft,et),dt.add(Vt)}else tn(wt,ft,et),dt.add(wt)}),N=z.pop(),dt},this.compileAsync=function(w,J,ft=null){const dt=this.compile(w,J,ft);return new Promise(et=>{function wt(){if(dt.forEach(function(Pt){Tt.get(Pt).currentProgram.isReady()&&dt.delete(Pt)}),dt.size===0){et(w);return}setTimeout(wt,10)}Jt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let fn=null;function Gn(w){fn&&fn(w)}function Cl(){aa.stop()}function wl(){aa.start()}const aa=new Qv;aa.setAnimationLoop(Gn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(w){fn=w,It.setAnimationLoop(w),w===null?aa.stop():aa.start()},It.addEventListener("sessionstart",Cl),It.addEventListener("sessionend",wl),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(J),J=It.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,J,R),N=Qt.get(w,z.length),N.init(J),z.push(N),Bt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(Bt,ta,J.reversedDepth),Et=this.localClippingEnabled,st=Yt.init(this.clippingPlanes,Et),P=Ot.get(w,D.length),P.init(),D.push(P),It.enabled===!0&&It.isPresenting===!0){const wt=L.xr.getDepthSensingMesh();wt!==null&&Pa(wt,J,-1/0,L.sortObjects)}Pa(w,J,0,L.sortObjects),P.finish(),L.sortObjects===!0&&P.sort(Lt,se),oe=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,oe&&Ct.addToRenderList(P,w),this.info.render.frame++,st===!0&&Yt.beginShadows();const ft=N.state.shadowsArray;Mt.render(ft,w,J),st===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=P.opaque,et=P.transmissive;if(N.setupLights(),J.isArrayCamera){const wt=J.cameras;if(et.length>0)for(let Pt=0,Vt=wt.length;Pt<Vt;Pt++){const kt=wt[Pt];ys(dt,et,w,kt)}oe&&Ct.render(w);for(let Pt=0,Vt=wt.length;Pt<Vt;Pt++){const kt=wt[Pt];Ss(P,w,kt,kt.viewport)}}else et.length>0&&ys(dt,et,w,J),oe&&Ct.render(w),Ss(P,w,J);R!==null&&C===0&&(Nt.updateMultisampleRenderTarget(R),Nt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(L,w,J),H.resetDefaultState(),G=-1,X=null,z.pop(),z.length>0?(N=z[z.length-1],st===!0&&Yt.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?P=D[D.length-1]:P=null};function Pa(w,J,ft,dt){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)ft=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){dt&&At.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);const Pt=vt.update(w),Vt=w.material;Vt.visible&&P.push(w,Pt,Vt,ft,At.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const Pt=vt.update(w),Vt=w.material;if(dt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),At.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),At.copy(Pt.boundingSphere.center)),At.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(Vt)){const kt=Pt.groups;for(let ae=0,ce=kt.length;ae<ce;ae++){const ne=kt[ae],be=Vt[ne.materialIndex];be&&be.visible&&P.push(w,Pt,be,ft,At.z,ne)}}else Vt.visible&&P.push(w,Pt,Vt,ft,At.z,null)}}const wt=w.children;for(let Pt=0,Vt=wt.length;Pt<Vt;Pt++)Pa(wt[Pt],J,ft,dt)}function Ss(w,J,ft,dt){const{opaque:et,transmissive:wt,transparent:Pt}=w;N.setupLightsView(ft),st===!0&&Yt.setGlobalState(L.clippingPlanes,ft),dt&&pt.viewport(ct.copy(dt)),et.length>0&&mi(et,J,ft),wt.length>0&&mi(wt,J,ft),Pt.length>0&&mi(Pt,J,ft),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ys(w,J,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[dt.id]===void 0&&(N.state.transmissionRenderTarget[dt.id]=new nr(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?po:na,minFilter:$s,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const wt=N.state.transmissionRenderTarget[dt.id],Pt=dt.viewport||ct;wt.setSize(Pt.z*L.transmissionResolutionScale,Pt.w*L.transmissionResolutionScale);const Vt=L.getRenderTarget(),kt=L.getActiveCubeFace(),ae=L.getActiveMipmapLevel();L.setRenderTarget(wt),L.getClearColor(Y),rt=L.getClearAlpha(),rt<1&&L.setClearColor(16777215,.5),L.clear(),oe&&Ct.render(ft);const ce=L.toneMapping;L.toneMapping=_s;const ne=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),N.setupLightsView(dt),st===!0&&Yt.setGlobalState(L.clippingPlanes,dt),mi(w,ft,dt),Nt.updateMultisampleRenderTarget(wt),Nt.updateRenderTargetMipmap(wt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Le=0,Ze=J.length;Le<Ze;Le++){const Ke=J[Le],{object:Ue,geometry:$t,material:Ge,group:Me}=Ke;if(Ge.side===Ca&&Ue.layers.test(dt.layers)){const Pe=Ge.side;Ge.side=ni,Ge.needsUpdate=!0,bs(Ue,ft,dt,$t,Ge,Me),Ge.side=Pe,Ge.needsUpdate=!0,be=!0}}be===!0&&(Nt.updateMultisampleRenderTarget(wt),Nt.updateRenderTargetMipmap(wt))}L.setRenderTarget(Vt,kt,ae),L.setClearColor(Y,rt),ne!==void 0&&(dt.viewport=ne),L.toneMapping=ce}function mi(w,J,ft){const dt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,wt=w.length;et<wt;et++){const Pt=w[et],{object:Vt,geometry:kt,group:ae}=Pt;let ce=Pt.material;ce.allowOverride===!0&&dt!==null&&(ce=dt),Vt.layers.test(ft.layers)&&bs(Vt,J,ft,kt,ce,ae)}}function bs(w,J,ft,dt,et,wt){w.onBeforeRender(L,J,ft,dt,et,wt),w.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),et.onBeforeRender(L,J,ft,dt,w,wt),et.transparent===!0&&et.side===Ca&&et.forceSinglePass===!1?(et.side=ni,et.needsUpdate=!0,L.renderBufferDirect(ft,J,dt,et,w,wt),et.side=vs,et.needsUpdate=!0,L.renderBufferDirect(ft,J,dt,et,w,wt),et.side=Ca):L.renderBufferDirect(ft,J,dt,et,w,wt),w.onAfterRender(L,J,ft,dt,et,wt)}function Gi(w,J,ft){J.isScene!==!0&&(J=jt);const dt=Tt.get(w),et=N.state.lights,wt=N.state.shadowsArray,Pt=et.state.version,Vt=ut.getParameters(w,et.state,wt,J,ft),kt=ut.getProgramCacheKey(Vt);let ae=dt.programs;dt.environment=w.isMeshStandardMaterial?J.environment:null,dt.fog=J.fog,dt.envMap=(w.isMeshStandardMaterial?M:U).get(w.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",fe),ae=new Map,dt.programs=ae);let ce=ae.get(kt);if(ce!==void 0){if(dt.currentProgram===ce&&dt.lightsStateVersion===Pt)return Dl(w,Vt),ce}else Vt.uniforms=ut.getUniforms(w),w.onBeforeCompile(Vt,L),ce=ut.acquireProgram(Vt,kt),ae.set(kt,ce),dt.uniforms=Vt.uniforms;const ne=dt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ne.clippingPlanes=Yt.uniform),Dl(w,Vt),dt.needsLights=Ms(w),dt.lightsStateVersion=Pt,dt.needsLights&&(ne.ambientLightColor.value=et.state.ambient,ne.lightProbe.value=et.state.probe,ne.directionalLights.value=et.state.directional,ne.directionalLightShadows.value=et.state.directionalShadow,ne.spotLights.value=et.state.spot,ne.spotLightShadows.value=et.state.spotShadow,ne.rectAreaLights.value=et.state.rectArea,ne.ltc_1.value=et.state.rectAreaLTC1,ne.ltc_2.value=et.state.rectAreaLTC2,ne.pointLights.value=et.state.point,ne.pointLightShadows.value=et.state.pointShadow,ne.hemisphereLights.value=et.state.hemi,ne.directionalShadowMap.value=et.state.directionalShadowMap,ne.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ne.spotShadowMap.value=et.state.spotShadowMap,ne.spotLightMatrix.value=et.state.spotLightMatrix,ne.spotLightMap.value=et.state.spotLightMap,ne.pointShadowMap.value=et.state.pointShadowMap,ne.pointShadowMatrix.value=et.state.pointShadowMatrix),dt.currentProgram=ce,dt.uniformsList=null,ce}function _o(w){if(w.uniformsList===null){const J=w.currentProgram.getUniforms();w.uniformsList=Cu.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Dl(w,J){const ft=Tt.get(w);ft.outputColorSpace=J.outputColorSpace,ft.batching=J.batching,ft.batchingColor=J.batchingColor,ft.instancing=J.instancing,ft.instancingColor=J.instancingColor,ft.instancingMorph=J.instancingMorph,ft.skinning=J.skinning,ft.morphTargets=J.morphTargets,ft.morphNormals=J.morphNormals,ft.morphColors=J.morphColors,ft.morphTargetsCount=J.morphTargetsCount,ft.numClippingPlanes=J.numClippingPlanes,ft.numIntersection=J.numClipIntersection,ft.vertexAlphas=J.vertexAlphas,ft.vertexTangents=J.vertexTangents,ft.toneMapping=J.toneMapping}function Ul(w,J,ft,dt,et){J.isScene!==!0&&(J=jt),Nt.resetTextureUnits();const wt=J.fog,Pt=dt.isMeshStandardMaterial?J.environment:null,Vt=R===null?L.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fo,kt=(dt.isMeshStandardMaterial?M:U).get(dt.envMap||Pt),ae=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ce=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ne=!!ft.morphAttributes.position,be=!!ft.morphAttributes.normal,Le=!!ft.morphAttributes.color;let Ze=_s;dt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=L.toneMapping);const Ke=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ue=Ke!==void 0?Ke.length:0,$t=Tt.get(dt),Ge=N.state.lights;if(st===!0&&(Et===!0||w!==X)){const bn=w===X&&dt.id===G;Yt.setState(dt,w,bn)}let Me=!1;dt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ge.state.version||$t.outputColorSpace!==Vt||et.isBatchedMesh&&$t.batching===!1||!et.isBatchedMesh&&$t.batching===!0||et.isBatchedMesh&&$t.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&$t.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&$t.instancing===!1||!et.isInstancedMesh&&$t.instancing===!0||et.isSkinnedMesh&&$t.skinning===!1||!et.isSkinnedMesh&&$t.skinning===!0||et.isInstancedMesh&&$t.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&$t.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&$t.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&$t.instancingMorph===!1&&et.morphTexture!==null||$t.envMap!==kt||dt.fog===!0&&$t.fog!==wt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Yt.numPlanes||$t.numIntersection!==Yt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ce||$t.morphTargets!==ne||$t.morphNormals!==be||$t.morphColors!==Le||$t.toneMapping!==Ze||$t.morphTargetsCount!==Ue)&&(Me=!0):(Me=!0,$t.__version=dt.version);let Pe=$t.currentProgram;Me===!0&&(Pe=Gi(dt,J,et));let sa=!1,In=!1,za=!1;const Ie=Pe.getUniforms(),ln=$t.uniforms;if(pt.useProgram(Pe.program)&&(sa=!0,In=!0,za=!0),dt.id!==G&&(G=dt.id,In=!0),sa||X!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ie.setValue(F,"projectionMatrix",w.projectionMatrix),Ie.setValue(F,"viewMatrix",w.matrixWorldInverse);const wn=Ie.map.cameraPosition;wn!==void 0&&wn.setValue(F,Dt.setFromMatrixPosition(w.matrixWorld)),q.logarithmicDepthBuffer&&Ie.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ie.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,In=!0,za=!0)}if(et.isSkinnedMesh){Ie.setOptional(F,et,"bindMatrix"),Ie.setOptional(F,et,"bindMatrixInverse");const bn=et.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ie.setValue(F,"boneTexture",bn.boneTexture,Nt))}et.isBatchedMesh&&(Ie.setOptional(F,et,"batchingTexture"),Ie.setValue(F,"batchingTexture",et._matricesTexture,Nt),Ie.setOptional(F,et,"batchingIdTexture"),Ie.setValue(F,"batchingIdTexture",et._indirectTexture,Nt),Ie.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&Ie.setValue(F,"batchingColorTexture",et._colorsTexture,Nt));const jn=ft.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ee.update(et,ft,Pe),(In||$t.receiveShadow!==et.receiveShadow)&&($t.receiveShadow=et.receiveShadow,Ie.setValue(F,"receiveShadow",et.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(ln.envMap.value=kt,ln.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&J.environment!==null&&(ln.envMapIntensity.value=J.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=_2()),In&&(Ie.setValue(F,"toneMappingExposure",L.toneMappingExposure),$t.needsLights&&vo(ln,za),wt&&dt.fog===!0&&Ht.refreshFogUniforms(ln,wt),Ht.refreshMaterialUniforms(ln,dt,St,yt,N.state.transmissionRenderTarget[w.id]),Cu.upload(F,_o($t),ln,Nt)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Cu.upload(F,_o($t),ln,Nt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ie.setValue(F,"center",et.center),Ie.setValue(F,"modelViewMatrix",et.modelViewMatrix),Ie.setValue(F,"normalMatrix",et.normalMatrix),Ie.setValue(F,"modelMatrix",et.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const bn=dt.uniformsGroups;for(let wn=0,So=bn.length;wn<So;wn++){const ve=bn[wn];Gt.update(ve,Pe),Gt.bind(ve,Pe)}}return Pe}function vo(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Ms(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,J,ft){const dt=Tt.get(w);dt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Tt.get(w.texture).__webglTexture=J,Tt.get(w.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){const ft=Tt.get(w);ft.__webglFramebuffer=J,ft.__useDefaultFramebuffer=J===void 0};const Gu=F.createFramebuffer();this.setRenderTarget=function(w,J=0,ft=0){R=w,k=J,C=ft;let dt=!0,et=null,wt=!1,Pt=!1;if(w){const kt=Tt.get(w);if(kt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(F.FRAMEBUFFER,null),dt=!1;else if(kt.__webglFramebuffer===void 0)Nt.setupRenderTarget(w);else if(kt.__hasExternalTextures)Nt.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ne=w.depthTexture;if(kt.__boundDepthTexture!==ne){if(ne!==null&&Tt.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Pt=!0);const ce=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?et=ce[J][ft]:et=ce[J],wt=!0):w.samples>0&&Nt.useMultisampledRTT(w)===!1?et=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(ce)?et=ce[ft]:et=ce,ct.copy(w.viewport),xt.copy(w.scissor),at=w.scissorTest}else ct.copy(ye).multiplyScalar(St).floor(),xt.copy(B).multiplyScalar(St).floor(),at=mt;if(ft!==0&&(et=Gu),pt.bindFramebuffer(F.FRAMEBUFFER,et)&&dt&&pt.drawBuffers(w,et),pt.viewport(ct),pt.scissor(xt),pt.setScissorTest(at),wt){const kt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,kt.__webglTexture,ft)}else if(Pt){const kt=J;for(let ae=0;ae<w.textures.length;ae++){const ce=Tt.get(w.textures[ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ae,ce.__webglTexture,ft,kt)}}else if(w!==null&&ft!==0){const kt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,ft)}G=-1},this.readRenderTargetPixels=function(w,J,ft,dt,et,wt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){pt.bindFramebuffer(F.FRAMEBUFFER,kt);try{const ae=w.textures[Vt],ce=ae.format,ne=ae.type;if(!q.textureFormatReadable(ce)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ne)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-dt&&ft>=0&&ft<=w.height-et&&(w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels(J,ft,dt,et,ue.convert(ce),ue.convert(ne),wt))}finally{const ae=R!==null?Tt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(w,J,ft,dt,et,wt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt)if(J>=0&&J<=w.width-dt&&ft>=0&&ft<=w.height-et){pt.bindFramebuffer(F.FRAMEBUFFER,kt);const ae=w.textures[Vt],ce=ae.format,ne=ae.type;if(!q.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels(J,ft,dt,et,ue.convert(ce),ue.convert(ne),0);const Le=R!==null?Tt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Le);const Ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await XM(F,Ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.deleteBuffer(be),F.deleteSync(Ze),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,ft=0){const dt=Math.pow(2,-ft),et=Math.floor(w.image.width*dt),wt=Math.floor(w.image.height*dt),Pt=J!==null?J.x:0,Vt=J!==null?J.y:0;Nt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,ft,0,0,Pt,Vt,et,wt),pt.unbindTexture()};const Nl=F.createFramebuffer(),Ll=F.createFramebuffer();this.copyTextureToTexture=function(w,J,ft=null,dt=null,et=0,wt=null){wt===null&&(et!==0?(El("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=et,et=0):wt=0);let Pt,Vt,kt,ae,ce,ne,be,Le,Ze;const Ke=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(ft!==null)Pt=ft.max.x-ft.min.x,Vt=ft.max.y-ft.min.y,kt=ft.isBox3?ft.max.z-ft.min.z:1,ae=ft.min.x,ce=ft.min.y,ne=ft.isBox3?ft.min.z:0;else{const jn=Math.pow(2,-et);Pt=Math.floor(Ke.width*jn),Vt=Math.floor(Ke.height*jn),w.isDataArrayTexture?kt=Ke.depth:w.isData3DTexture?kt=Math.floor(Ke.depth*jn):kt=1,ae=0,ce=0,ne=0}dt!==null?(be=dt.x,Le=dt.y,Ze=dt.z):(be=0,Le=0,Ze=0);const Ue=ue.convert(J.format),$t=ue.convert(J.type);let Ge;J.isData3DTexture?(Nt.setTexture3D(J,0),Ge=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Nt.setTexture2DArray(J,0),Ge=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(J,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);const Me=F.getParameter(F.UNPACK_ROW_LENGTH),Pe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sa=F.getParameter(F.UNPACK_SKIP_PIXELS),In=F.getParameter(F.UNPACK_SKIP_ROWS),za=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,ce),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);const Ie=w.isDataArrayTexture||w.isData3DTexture,ln=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){const jn=Tt.get(w),bn=Tt.get(J),wn=Tt.get(jn.__renderTarget),So=Tt.get(bn.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let ve=0;ve<kt;ve++)Ie&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,et,ne+ve),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(J).__webglTexture,wt,Ze+ve)),F.blitFramebuffer(ae,ce,Pt,Vt,be,Le,Pt,Vt,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||w.isRenderTargetTexture||Tt.has(w)){const jn=Tt.get(w),bn=Tt.get(J);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Nl),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ll);for(let wn=0;wn<kt;wn++)Ie?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jn.__webglTexture,et,ne+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jn.__webglTexture,et),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,wt,Ze+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,wt),et!==0?F.blitFramebuffer(ae,ce,Pt,Vt,be,Le,Pt,Vt,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(Ge,wt,be,Le,Ze+wn,ae,ce,Pt,Vt):F.copyTexSubImage2D(Ge,wt,be,Le,ae,ce,Pt,Vt);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ge,wt,be,Le,Ze,Pt,Vt,kt,Ue,$t,Ke.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,wt,be,Le,Ze,Pt,Vt,kt,Ue,Ke.data):F.texSubImage3D(Ge,wt,be,Le,Ze,Pt,Vt,kt,Ue,$t,Ke):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,be,Le,Pt,Vt,Ue,$t,Ke.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,be,Le,Ke.width,Ke.height,Ue,Ke.data):F.texSubImage2D(F.TEXTURE_2D,wt,be,Le,Pt,Vt,Ue,$t,Ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sa),F.pixelStorei(F.UNPACK_SKIP_ROWS,In),F.pixelStorei(F.UNPACK_SKIP_IMAGES,za),wt===0&&J.generateMipmaps&&F.generateMipmap(Ge),pt.unbindTexture()},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&Nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Nt.setTextureCube(w,0):w.isData3DTexture?Nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Nt.setTexture2DArray(w,0):Nt.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){k=0,C=0,R=null,pt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const _v={type:"change"},tm={type:"start"},nS={type:"end"},bu=new Qp,vv=new ms,S2=Math.cos(70*qM.DEG2RAD),vn=new lt,ei=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class y2 extends NE{constructor(e,i=null){super(e,i),this.state=We.NONE,this.target=new lt,this.cursor=new lt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:so.ROTATE,MIDDLE:so.DOLLY,RIGHT:so.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new lt,this._lastQuaternion=new er,this._lastTargetPosition=new lt,this._quat=new er().setFromUnitVectors(e.up,new lt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new W_,this._sphericalDelta=new W_,this._scale=1,this._panOffset=new lt,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new lt,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M2.bind(this),this._onPointerDown=b2.bind(this),this._onPointerUp=E2.bind(this),this._onContextMenu=U2.bind(this),this._onMouseWheel=R2.bind(this),this._onKeyDown=C2.bind(this),this._onTouchStart=w2.bind(this),this._onTouchMove=D2.bind(this),this._onMouseDown=T2.bind(this),this._onMouseMove=A2.bind(this),this._interceptControlDown=N2.bind(this),this._interceptControlUp=L2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_v),this.update(),this.state=We.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=ei:r>Math.PI&&(r-=ei),c<-Math.PI?c+=ei:c>Math.PI&&(c-=ei),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new lt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const p=new lt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(bu.origin.copy(this.object.position),bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bu.direction))<S2?this.object.lookAt(this.target):(vv.setFromNormalAndCoplanarPoint(this.object.up,this.target),bu.intersectPlane(vv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(_v),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;vn.copy(c).sub(this.target);let f=vn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new me,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function b2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function M2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function E2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nS),this.state=We.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function T2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=We.DOLLY;break;case so.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}break;case so.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(tm)}function A2(o){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function R2(o){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(o.preventDefault(),this.dispatchEvent(tm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(nS))}function C2(o){this.enabled!==!1&&this._handleKeyDown(o)}function w2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=We.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=We.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(tm)}function D2(o){switch(this._trackPointer(o),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=We.NONE}}function U2(o){this.enabled!==!1&&o.preventDefault()}function N2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function L2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Hp=()=>{};function iS(){Hp(),Hp=()=>{}}function O2(o,e,i){iS();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},c=new xE;c.background=new De(3423568);const f=new Ri(42,9/16,.1,100);let h;try{h=new v2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new y2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,c.add(new AE(16777215,6713472,2.1));const x=new wE(16777215,2);x.position.set(4,7,5),c.add(x);const p=(_,P,N,D,z,L=c)=>{const O=new La(_,new ME({color:P}));return O.position.set(N,D,z),L.add(O),O};p(new Rl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,c.add(new UE(20,20,8884643,6712957));function v(_){const P=new _l;c.add(P),p(new Pu(.25,.65,4,8),_,0,1.03,0,P),p(new $p(.24,16,12),_,0,1.72,0,P);for(const N of[-.14,.14])p(new Pu(.095,.48,4,8),_,N,.37,0,P);return p(new xo(.12,.09,.1),2435382,0,1.72,.22,P),P}const m=v(8829413),S=v(14984842);p(new zu(.65,.65,.1,32),9205348,0,.85,0),p(new zu(.08,.12,.8,16),7234397,0,.4,0);function b(_=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),_){const P=r.angle*Math.PI/180,N=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(P)*N,r.height,Math.cos(P)*N),d.target.set(0,1,0),d.update()}}b();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,P,N,D,z]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const L=document.createElement("label");L.textContent=P+" ";const O=document.createElement("span");O.textContent=r[_],L.append(O);const k=document.createElement("input");k.type="range",k.min=N,k.max=D,k.step=z,k.value=r[_],k.addEventListener("input",()=>{r[_]=Number(k.value),O.textContent=k.value,b(!["a","az","b","bz"].includes(_)),i()}),L.append(k),T.append(L)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(c,f)}y(),Hp=()=>{cancelAnimationFrame(A),d.dispose(),c.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const P2="https://www.googleapis.com/auth/drive.readonly",gl="https://www.googleapis.com/auth/drive",Rn="https://www.googleapis.com/drive/v3/files",Aa="jkai020.drive.session.v1",aS="jkai020.drive.workspace.v1";function wu(){try{return JSON.parse(localStorage.getItem(aS)||"{}")}catch{return{}}}function z2(o){try{localStorage.setItem(aS,JSON.stringify({...wu(),...o}))}catch{}}const Ks={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function zn(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function Bi(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",c=await(await zn(o,Rn+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(c.files.length!==1||c.nextPageToken)throw new Error("Expected one "+i+" in folder");return c.files[0].id}function Kd({token:o,id:e,video:i=!1}){const[r,c]=pe.useState(""),[f,h]=pe.useState("");return pe.useEffect(()=>{let d=!0,x="";return c(""),h(""),e&&zn(o,Rn+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(x=URL.createObjectURL(p),c(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?j.createElement("small",null,f):r?i?j.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):j.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):j.createElement("small",null,"Loading media…"):j.createElement("small",null,"Drive backup pending")}const Sv=["characters","environments","props"];function yv(o){return o.startsWith("ENV")?"environments":o.startsWith("PRP")?"props":"characters"}async function bv(o,e,i){if(!/^[\w-]+$/.test(e))throw new Error("Invalid folder ID");const r=[];let c="";do{const f="'"+e+"' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'",h=new URLSearchParams({q:f,fields:"files(id,name),nextPageToken",pageSize:"100",orderBy:"name_natural"});c&&h.set("pageToken",c);const d=await(await zn(o,Rn+"?"+h)).json();r.push(...(d.files||[]).filter(x=>i.test(x.name))),c=d.nextPageToken||""}while(c);if(new Set(r.map(f=>f.name)).size!==r.length)throw new Error("Duplicate production folder names");return r}function I2({token:o,onSelect:e,onClose:i}){const[r,c]=pe.useState([{id:"root",name:"My Drive"}]),[f,h]=pe.useState([]),[d,x]=pe.useState(!0),[p,v]=pe.useState(""),[m,S]=pe.useState(""),[b,T]=pe.useState(""),[A,y]=pe.useState(0),_=r[r.length-1];pe.useEffect(()=>{let N=!0;x(!0),v(""),h([]),T(""),S("");async function D(){try{const z="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),L=await(await zn(o,Rn+"?"+new URLSearchParams({q:z,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();N&&(h(L.files||[]),T(L.nextPageToken||""))}catch(z){N&&v(String(z))}finally{N&&x(!1)}}return D(),()=>{N=!1}},[o,_.id,A]);async function P(){x(!0);try{const N="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),D=await(await zn(o,Rn+"?"+new URLSearchParams({q:N,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:b,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();h(z=>[...z,...D.files]),T(D.nextPageToken||"")}catch(N){v(String(N))}finally{x(!1)}}return j.createElement("section",{style:{...Ks,marginTop:16},"aria-label":"Drive folder explorer"},j.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},j.createElement("h2",null,"Select workspace folder"),j.createElement("button",{disabled:d,onClick:i},"Close")),j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},j.createElement("button",{disabled:d,onClick:()=>c([{id:"root",name:"My Drive"}])},"My Drive"),j.createElement("button",{disabled:d,onClick:()=>c([{id:"shared",name:"Shared with me"}])},"Shared with me"),j.createElement("button",{disabled:d||r.length===1,onClick:()=>c(N=>N.slice(0,-1))},"↑ Up")),j.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(N=>N.name).join(" / ")),j.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:N=>S(N.target.value)}),j.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(N=>N.name.toLowerCase().includes(m.toLowerCase())).map(N=>j.createElement("button",{key:N.id,disabled:d,style:{textAlign:"left",padding:12},onClick:()=>c(D=>[...D,N])},"📁 ",N.name," ›")),d&&j.createElement("p",null,"Loading folders…"),!d&&!f.length&&!p&&j.createElement("p",null,"No subfolders")),p&&j.createElement("p",{role:"alert"},p," ",j.createElement("button",{disabled:d,onClick:()=>y(N=>N+1)},"Retry")),b&&j.createElement("button",{disabled:d,onClick:P},"Load more"),j.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),j.createElement("button",{disabled:d||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function B2({onEditor:o}){const[e,i]=pe.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,c]=pe.useState(()=>wu().folder||""),[f,h]=pe.useState(()=>wu().series||"SER001"),[d,x]=pe.useState(()=>wu().episode||"EP001"),[p,v]=pe.useState([]),[m,S]=pe.useState([]),[b,T]=pe.useState([]),[A,y]=pe.useState(""),[_,P]=pe.useState("characters"),[N,D]=pe.useState(!1),[z,L]=pe.useState(!1),[O,k]=pe.useState(""),[C,R]=pe.useState(null),[G,X]=pe.useState(""),[ct,xt]=pe.useState(!1),[at,Y]=pe.useState(!1),[rt,tt]=pe.useState(!1),[yt,St]=pe.useState(""),[Lt,se]=pe.useState(null),[ye,B]=pe.useState(""),mt=pe.useRef(void 0);pe.useEffect(()=>{const q=document.createElement("script");return q.src="https://accounts.google.com/gsi/client",q.async=!0,q.onload=()=>xt(!0),q.onerror=()=>X("Google Identity Services failed to load"),document.head.appendChild(q),()=>{q.remove(),window.clearTimeout(mt.current)}},[]),pe.useEffect(()=>{try{const q=JSON.parse(sessionStorage.getItem(Aa)||localStorage.getItem(Aa)||"null");if(!q||q.clientId!==e.trim()||typeof q.token!="string"||q.expires<=Date.now()){sessionStorage.removeItem(Aa),localStorage.removeItem(Aa);return}k(q.token),tt(q.writable===!0),mt.current=window.setTimeout(()=>{$(),X("Session expired; reconnect Google Drive")},q.expires-Date.now()),r.trim()?Et(q.token):L(!0)}catch{try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}}},[]);function $(){try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}L(!1),window.clearTimeout(mt.current),k(""),R(null),tt(!1),se(null),St("")}function st(q=!1){X(""),D(!0),q||$();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:q?gl:P2,include_granted_scopes:q,callback:Ut=>{if(D(!1),Ut.error||!Ut.access_token){X(Ut.error||"Authorization failed");return}try{!q&&String(Ut.scope||"").split(" ").includes(gl)&&B("Google returned write access; session is tab-only. Reconnect with read-only access."),(String(Ut.scope||"").split(" ").includes(gl)?sessionStorage:localStorage).setItem(Aa,JSON.stringify({token:Ut.access_token,expires:Date.now()+Math.max(0,(Number(Ut.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String(Ut.scope||"").split(" ").includes(gl)}))}catch{}k(Ut.access_token),q||(r.trim()?Et(Ut.access_token):L(!0)),tt(String(Ut.scope||"").split(" ").includes(gl)),window.clearTimeout(mt.current),mt.current=window.setTimeout(()=>{$(),X("Session expired; reconnect Google Drive")},Math.max(0,(Number(Ut.expires_in)||3600)-30)*1e3)},error_callback:()=>{D(!1),X("Google authorization cancelled or failed")}}).requestAccessToken({prompt:q?"consent":""})}catch(pt){D(!1),X(String(pt))}}async function Et(q=O,pt=r,Ut=f,Tt=d){Y(!0),R(null),se(null),St(""),X(""),v([]),S([]);let Nt=!1;try{let U=pt.trim().match(/\/folders\/([\w-]+)/)?.[1]||pt.trim();if(!U){L(!0);return}if(!/^[\w-]+$/.test(U))throw new Error("Invalid workspace or episode ID");if((await(await zn(q,Rn+"/"+encodeURIComponent(U)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");Nt=!0,c(U),L(!1);const Z=await bv(q,U,/^SER\d+$/);v(Z);const ht=Z.find(ee=>ee.name===Ut)||Z[0];if(!ht)throw h(""),x(""),new Error("No series folders found");h(ht.name);const vt=ht.id,ut=await Bi(q,vt,"episodes"),Ht=await bv(q,ut,/^EP\d+$/);S(Ht);const Ot=Ht.find(ee=>ee.name===Tt)||Ht[0];if(!Ot)throw x(""),new Error("No episode folders found");x(Ot.name);const Qt=Ot.id,Yt=await Bi(q,Qt,"episode.json"),Mt=await(await zn(q,Rn+"/"+Yt+"?alt=media")).text(),Ct=JSON.parse(Mt);if(!Array.isArray(Ct.scenes)||!Array.isArray(Ct.asset_refs)||typeof Ct.title!="string")throw new Error("Invalid episode manifest");if(Ct.series_id!==ht.name||Ct.episode_id!==Ot.name)throw new Error("Episode identity mismatch");L(!1),c(U),z2({folder:U,series:ht.name,episode:Ot.name}),R(Ct),se({id:Yt,ep:Qt,series:vt,original:Mt}),St(JSON.stringify(Ct,null,2))}catch(U){String(U).includes("Drive access failed: 401")?($(),X("Session expired; reconnect Google Drive")):(X(String(U)),Nt||L(!0))}finally{Y(!1)}}function Bt(q){const pt=JSON.parse(q);if(!C||pt.series_id!==C.series_id||pt.episode_id!==C.episode_id||typeof pt.title!="string"||!Array.isArray(pt.asset_refs)||!Array.isArray(pt.scenes)||pt.asset_refs.some(Ut=>!Ut||typeof Ut.id!="string")||pt.scenes.some(Ut=>!Ut||typeof Ut.scene_id!="string"||!Ut.generation))throw new Error("Invalid manifest or episode identity mismatch");return pt}async function Dt(q,pt,Ut,Tt){const Nt="'"+q+"' in parents and trashed = false and name = '"+pt+"'",U=await(await zn(O,Rn+"?"+new URLSearchParams({q:Nt,fields:"files(id),nextPageToken"}))).json();if(U.files.length||U.nextPageToken)throw new Error("File already exists: "+pt);const M="jkai_"+crypto.randomUUID(),Z=new Blob(["--"+M+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:pt,parents:[q],description:Tt}),`\r
--`+M+`\r
Content-Type: `+(Ut.type||"application/octet-stream")+`\r
\r
`,Ut,`\r
--`+M+`--\r
`]),ht=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+O,"Content-Type":"multipart/related; boundary="+M},body:Z});if(!ht.ok)throw new Error("Upload failed: "+ht.status);return await ht.json()}async function At(q,pt){const Ut=await Bi(q,pt,"assets"),Tt=[];for(const Nt of Sv){const U=await Bi(q,Ut,Nt);let M="";do{const Z="'"+U+"' in parents and trashed = false",ht=new URLSearchParams({q:Z,fields:"files(id,name,description,mimeType),nextPageToken",pageSize:"100"});M&&ht.set("pageToken",M);const vt=await(await zn(q,Rn+"?"+ht)).json();for(const ut of vt.files||[]){const Ht=ut.name.match(/^((?:CHR|ENV|PRP)\d+)_asset_v(\d+)\.(png|jpe?g|webp)$/i);Ht&&yv(Ht[1])===Nt&&Tt.push({id:ut.id,name:ut.name,kind:Nt,assetId:Ht[1],version:Number(Ht[2]),description:ut.description||""})}M=vt.nextPageToken||""}while(M)}return Tt}pe.useEffect(()=>{let q=!0;return T([]),y(""),O&&Lt?.series&&At(O,Lt.series).then(pt=>{q&&T(pt)}).catch(pt=>{q&&y(String(pt))}),()=>{q=!1}},[O,Lt?.series]);function jt(q){try{if(!rt||C?.status==="approved")return;const pt=Bt(yt),Ut=pt.asset_refs.find(Nt=>Nt.id===q.assetId);if(Ut&&!window.confirm("Replace episode reference "+q.assetId+"?"))return;const Tt={id:q.assetId,version:q.version,description:q.description,file_id:q.id,kind:q.kind};pt.asset_refs=Ut?pt.asset_refs.map(Nt=>Nt.id===q.assetId?Tt:Nt):[...pt.asset_refs,Tt],St(JSON.stringify(pt,null,2)),B("Reference staged. Save manifest to apply.")}catch(pt){X(String(pt))}}async function oe(q){if(!Lt||!rt||at)return;const pt=_==="characters"?"CHR":_==="environments"?"ENV":"PRP",Ut=window.prompt("Asset ID",pt+"001");if(!Ut)return;if(!new RegExp("^"+pt+"[0-9]{3,}$").test(Ut)){X("Invalid asset ID");return}const Tt=window.prompt("Version","1");if(!Tt)return;const Nt=Number(Tt);if(!Number.isSafeInteger(Nt)||Nt<1){X("Invalid version");return}const U=window.prompt("Asset description");if(U===null)return;const M=q.name.split(".").pop()?.toLowerCase()||"";if(!["png","jpg","jpeg","webp"].includes(M)||q.size>50*1024*1024){X("Image required, maximum 50 MB");return}if(window.confirm("Register "+Ut+" v"+Nt+" in series library?")){Y(!0),X(""),B("");try{const Z=await Bi(O,await Bi(O,Lt.series,"assets"),_),ht=Ut+"_asset_v"+String(Nt).padStart(3,"0")+"."+M;if((await At(O,Lt.series)).some(Ot=>Ot.assetId===Ut&&Ot.version===Nt))throw new Error("Asset version already exists");const ut=await Dt(Z,ht,q,U),Ht=await(await zn(O,Rn+"/"+ut.id+"?fields=id,size,parents")).json();if(Number(Ht.size)!==q.size||!Ht.parents?.includes(Z))throw new Error("Asset verification failed");T(await At(O,Lt.series)),B("Asset registered in series library. Attach it to the episode if needed.")}catch(Z){X(String(Z))}finally{Y(!1)}}}async function Fe(q,pt){const Ut="'"+q+"' in parents and trashed = false and name = '"+pt+"'",Tt=await(await zn(O,Rn+"?"+new URLSearchParams({q:Ut,fields:"files(id,mimeType),nextPageToken"}))).json();if(Tt.files.length||Tt.nextPageToken)throw new Error("Already exists: "+pt);const Nt=await fetch(Rn+"?fields=id,name,parents",{method:"POST",headers:{Authorization:"Bearer "+O,"Content-Type":"application/json"},body:JSON.stringify({name:pt,parents:[q],mimeType:"application/vnd.google-apps.folder"})});if(!Nt.ok)throw new Error("Folder creation failed: "+Nt.status);const U=await Nt.json();if(!U.id||!U.parents?.includes(q))throw new Error("Folder verification failed: "+pt);return U.id}async function F(q){if(!rt||at||!O)return;const pt=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!/^[\w-]+$/.test(pt)){X("Select a workspace first");return}if(Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?"))return;const Ut=q?window.prompt("New series ID (e.g. SER002)","SER002"):f;if(!Ut)return;if(!/^SER\d{3,}$/.test(Ut)){X("Use SER followed by at least three digits");return}const Tt=window.prompt("New episode ID (e.g. EP001)",q?"EP001":"EP002");if(!Tt)return;if(!/^EP\d{3,}$/.test(Tt)){X("Use EP followed by at least three digits");return}const Nt=window.prompt("Episode title");if(!Nt?.trim()||!window.confirm("Create "+Ut+"/"+Tt+" in Google Drive?"))return;Y(!0),X(""),B("");const U=[];try{if((await(await zn(O,Rn+"/"+pt+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Invalid workspace");const Z=async(Yt,Mt)=>{const Ct=await Fe(Yt,Mt);return U.push(Mt),Ct};let ht,vt;if(q){ht=await Z(pt,Ut);const Yt=await Z(ht,"assets");for(const Mt of["characters","environments","props","voices"])await Z(Yt,Mt);vt=await Z(ht,"episodes"),await Dt(ht,"world-bible.md",new Blob([`# World bible
`],{type:"text/markdown"})),U.push("world-bible.md")}else ht=await Bi(O,pt,Ut),vt=await Bi(O,ht,"episodes");const ut=await Z(vt,Tt);for(const Yt of["previz","shots","audio","final"])await Z(ut,Yt);await Dt(ut,"script.md",new Blob(["# "+Nt.trim()+`
`],{type:"text/markdown"})),U.push("script.md");const Ht=JSON.stringify({series_id:Ut,episode_id:Tt,title:Nt.trim(),version:1,status:"draft",duration_sec:null,aspect_ratio:"9:16",fps:24,updated_at:new Date().toISOString(),drive_folder_id:ut,asset_refs:[],scenes:[],review_notes:null},null,2),Ot=await Dt(ut,"episode.json",new Blob([Ht],{type:"application/json"}));if(U.push("episode.json"),await(await zn(O,Rn+"/"+Ot.id+"?alt=media")).text()!==Ht)throw new Error("Manifest readback mismatch");await Et(O,pt,Ut,Tt),B("Created and verified "+Ut+"/"+Tt)}catch(M){X(String(M)+(U.length?" — Partial creation retained: "+U.join(", ")+". Inspect Drive before retrying.":""))}finally{Y(!1)}}async function le(){if(!(!Lt||!rt||at)){Y(!0),X(""),B("");try{const q=Bt(yt),pt=await(await zn(O,Rn+"/"+Lt.id+"?alt=media")).text();if(pt!==Lt.original)throw new Error("Manifest changed remotely; reload before saving");if(C?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const Ut=new Date().toISOString().replace(/[^0-9]/g,"");if(await Dt(Lt.ep,"episode.backup."+Ut+".json",new Blob([pt],{type:"application/json"})),await(await zn(O,Rn+"/"+Lt.id+"?alt=media")).text()!==pt)throw new Error("Concurrent change detected; backup retained");q.version=Math.max(Number(q.version)||0,Number(JSON.parse(pt).version)||0)+1,q.updated_at=new Date().toISOString();const Nt=JSON.stringify(q,null,2),U=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+Lt.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+O,"Content-Type":"application/json"},body:Nt});if(!U.ok)throw new Error("Save failed: "+U.status);const M=await(await zn(O,Rn+"/"+Lt.id+"?alt=media")).text();if(M!==Nt)throw new Error("Save readback mismatch");se({...Lt,original:M}),R(q),St(Nt),B("Manifest saved and verified")}catch(q){X(String(q))}finally{Y(!1)}}}async function Jt(q,pt,Ut){if(!(!Lt||!rt||at)){Y(!0),X(""),B("");try{const Tt=Bt(yt),Nt=q==="asset"?Tt.asset_refs[pt]:Tt.scenes[pt];if(!Nt)throw new Error("Invalid target");if(q==="previz"&&!Nt.previz)throw new Error("No previz record");const U=Ut.name.split(".").pop()?.toLowerCase()||"";if(q==="asset"?!["png","jpg","jpeg","webp"].includes(U):U!=="mp4")throw new Error("Unsupported file extension");const M=q==="asset"?Nt.id:Nt.scene_id+"_"+Nt.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(M))throw new Error("Invalid asset ID");if(Ut.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const Z=q==="asset"?await Bi(O,await Bi(O,Lt.series,"assets"),yv(Nt.id)):await Bi(O,Lt.ep,q==="shot"?"shots":"previz"),ht=M+"_"+q+"_v"+String(Nt.version||1).padStart(3,"0")+"."+U;if(!window.confirm("Upload "+ht+" to Drive?"))return;const vt=await Dt(Z,ht,Ut),ut=await(await zn(O,Rn+"/"+vt.id+"?fields=id,size,parents")).json();if(Number(ut.size)!==Ut.size||!ut.parents?.includes(Z))throw new Error("Upload verification failed");q==="asset"?Nt.file_id=vt.id:q==="shot"?Nt.generation.output_file_id=vt.id:Nt.previz.file_id=vt.id,St(JSON.stringify(Tt,null,2)),B("Media uploaded. Save manifest to register the file ID.")}catch(Tt){X(String(Tt))}finally{Y(!1)}}}return j.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},j.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},j.createElement("strong",null,"JKAI020 · Animation Studio"),j.createElement("button",{disabled:at,onClick:o},"Local 3D sandbox")),j.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},j.createElement("h1",null,"Google Drive Studio"),j.createElement("small",null,"Workspace asset library · v0.10"),j.createElement("div",{style:Ks},O?j.createElement(j.Fragment,null,j.createElement("label",null,"Animation Studio folder URL or ID",j.createElement("input",{disabled:at,value:r,onChange:q=>{c(q.target.value),R(null),se(null),St("")}})),j.createElement("button",{disabled:at||N,onClick:()=>L(!0)},"Browse Drive folders"),j.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},j.createElement("label",null,"Series",j.createElement("select",{disabled:at||!p.length,value:f,onChange:q=>{Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(O,r,q.target.value,"")}},j.createElement("option",{value:"",disabled:!0},"Select series"),p.map(q=>j.createElement("option",{key:q.id,value:q.name},q.name)))),j.createElement("label",null,"Episode",j.createElement("select",{disabled:at||!m.length,value:d,onChange:q=>{Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(O,r,f,q.target.value)}},j.createElement("option",{value:"",disabled:!0},"Select episode"),m.map(q=>j.createElement("option",{key:q.id,value:q.name},q.name))))),j.createElement("button",{disabled:at||N,onClick:()=>Et()},at?"Loading…":"Load / refresh production")," ",j.createElement("button",{disabled:at,onClick:()=>{window.google.accounts.oauth2.revoke(O,()=>{}),$()}},"Disconnect")):j.createElement(j.Fragment,null,j.createElement("label",null,"Google OAuth client ID",j.createElement("input",{value:e,onChange:q=>i(q.target.value),placeholder:"…apps.googleusercontent.com"})),j.createElement("button",{disabled:N||!ct||!e.trim(),onClick:()=>st(!1)},N?"Connecting…":"Connect Google Drive")),O&&rt&&j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},j.createElement("button",{disabled:at||!r.trim(),onClick:()=>F(!0)},"New series + episode"),j.createElement("button",{disabled:at||!p.some(q=>q.name===f),onClick:()=>F(!1)},"New episode")),O&&!rt&&j.createElement("button",{disabled:at,onClick:()=>st(!0)},"Enable Drive editing"),j.createElement("p",null,rt?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),ye&&j.createElement("p",{role:"status"},ye),G&&j.createElement("p",{role:"alert"},G)),O&&z&&j.createElement(I2,{token:O,onClose:()=>L(!1),onSelect:q=>{c(q),L(!1),Et(O,q)}}),O&&C&&j.createElement(j.Fragment,null,j.createElement("h1",null,C.title),j.createElement("p",null,C.series_id," / ",C.episode_id," · ",C.duration_sec===null?"Duration TBD":C.duration_sec+"s"," · ",C.aspect_ratio," · ",C.status),rt&&j.createElement("section",{style:Ks},j.createElement("h2",null,"Manifest Import / Save"),j.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:at,onChange:async q=>{try{const pt=q.target.files?.[0];if(pt){const Ut=await pt.text();Bt(Ut),St(Ut),X("")}}catch(pt){X(String(pt))}}}),j.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:at,value:yt,onChange:q=>St(q.target.value)}),j.createElement("button",{disabled:at||!Lt,onClick:le},"Save manifest to Drive")),j.createElement("section",{style:Ks},j.createElement("h2",null,"Series asset library"),j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},Sv.map(q=>j.createElement("button",{key:q,disabled:at,"aria-pressed":_===q,onClick:()=>P(q)},q))),A&&j.createElement("p",{role:"alert"},A),rt&&j.createElement("label",null,"Register reference image",j.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:at,onChange:q=>{const pt=q.target.files?.[0];q.target.value="",pt&&oe(pt)}})),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}},b.filter(q=>q.kind===_).map(q=>j.createElement("article",{key:q.id,style:Ks},j.createElement("strong",null,q.assetId," · v",q.version),j.createElement(Kd,{token:O,id:q.id}),j.createElement("p",null,q.description),rt&&j.createElement("button",{disabled:at||C.status==="approved",onClick:()=>jt(q)},"Use in episode")))),!b.some(q=>q.kind===_)&&j.createElement("p",null,"No registered reference images in this category.")),j.createElement("h2",null,"Episode asset references"),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},C.asset_refs.map((q,pt)=>j.createElement("article",{key:q.id,style:Ks},j.createElement("h3",null,q.id),j.createElement(Kd,{token:O,id:q.file_id}),j.createElement("p",null,q.description),rt&&j.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:at,onChange:Ut=>{const Tt=Ut.target.files?.[0];Tt&&Jt("asset",pt,Tt)}})))),j.createElement("h2",null,"Scenes"),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},C.scenes.map((q,pt)=>j.createElement("article",{key:q.scene_id,style:Ks},j.createElement("h3",null,q.scene_id),j.createElement(Kd,{token:O,id:q.generation?.output_file_id||null,video:!0}),j.createElement("p",null,q.action),j.createElement("p",null,q.duration_sec,"s · ",q.status),j.createElement("p",null,q.previz?"Previz registered":"Previz missing"),rt&&j.createElement(j.Fragment,null,j.createElement("label",null,"Shot MP4",j.createElement("input",{type:"file",accept:"video/mp4",disabled:at,onChange:Ut=>{const Tt=Ut.target.files?.[0];Tt&&Jt("shot",pt,Tt)}})),q.previz&&j.createElement("label",null,"Previz MP4",j.createElement("input",{type:"file",accept:"video/mp4",disabled:at,onChange:Ut=>{const Tt=Ut.target.files?.[0];Tt&&Jt("previz",pt,Tt)}})))))))))}const F2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function H2({shot:o,onSave:e,identity:i}){const r=pe.useRef(null),c=pe.useRef({shot:o,onSave:e});return c.current={shot:o,onSave:e},pe.useEffect(()=>{const f=structuredClone(c.current.shot);return O2(r.current,f,()=>{f.blocking&&c.current.onSave({...f.blocking})}),iS},[i,o.camera]),j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Previz Monitor"),j.createElement("small",null,"9:16 · ",o.camera)),j.createElement("div",{className:"preview"},j.createElement("div",{ref:r,style:{lineHeight:0}})),j.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function G2(){const{project:o,ei:e,si:i,hi:r,edit:c,select:f}=tM(),[h,d]=pe.useState(!0),[x,p]=pe.useState("Previz"),[v,m]=pe.useState(!0),[S,b]=pe.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],_=D=>c(z=>Object.assign(z.episodes[e].scenes[i].shots[r],D));function P(D){const z=prompt("Name")?.trim();z&&(c(L=>{const O=L.episodes[e],k=O.scenes[i];D==="episode"&&L.episodes.push({name:z,script:"",scenes:[{name:"SC01",shots:[ao()]}]}),D==="scene"&&O.scenes.push({name:z,shots:[ao()]}),D==="shot"&&k.shots.push(ao(z)),D==="asset"&&L.assets.push({name:z,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,A.shots.length))}function N(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),z=document.createElement("a");z.href=D,z.download="jkai020-project.json",z.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?j.createElement(B2,{onEditor:()=>d(!1)}):j.createElement(j.Fragment,null,j.createElement("header",null,j.createElement("div",null,j.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),j.createElement("strong",null,"JKAI020"),j.createElement("small",null,"AI Animation Studio")),j.createElement("div",null,j.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),j.createElement("span",{className:"status"},"REACT PREVIEW")," ",j.createElement("button",{onClick:()=>b(!S)},"Inspector"))),j.createElement("div",{className:"layout "+(v?"":"no-left ")+(S?"":"no-right")},v&&j.createElement("aside",{className:"left"},j.createElement("h2",null,"Production"),j.createElement("label",null,"Series",j.createElement("input",{value:o.series,onChange:D=>c(z=>{z.series=D.target.value})})),j.createElement("div",{className:"tree"},j.createElement("h3",null,"Episodes"),o.episodes.map((D,z)=>j.createElement("button",{key:z,className:e===z?"active":"",onClick:()=>f(z,0,0)},D.name)),j.createElement("button",{onClick:()=>P("episode")},"＋ Episode"),j.createElement("h3",null,"Scenes"),T.scenes.map((D,z)=>j.createElement("button",{key:z,className:"scene "+(i===z?"active":""),onClick:()=>f(e,z,0)},D.name)),j.createElement("button",{onClick:()=>P("scene")},"＋ Scene"),j.createElement("h3",null,"Shots"),A.shots.map((D,z)=>j.createElement("button",{key:z,className:"shot "+(r===z?"active":""),onClick:()=>f(e,i,z)},D.name)),j.createElement("button",{onClick:()=>P("shot")},"＋ Shot"))),j.createElement("main",null,j.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),j.createElement("h1",null,y.name),j.createElement("nav",null,F2.map(D=>j.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>p(D)},D))),x==="Story"?j.createElement("div",{className:"panel"},j.createElement("h2",null,"Episode Script"),j.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>c(z=>{z.episodes[e].script=D.target.value})})):x==="Assets"?j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Asset Library"),j.createElement("button",{onClick:()=>P("asset")},"＋ Asset")),j.createElement("div",{className:"cards"},o.assets.map((D,z)=>j.createElement("div",{className:"card",key:z},j.createElement("small",null,D.type),j.createElement("p",null,D.name))))):x==="Previz"?j.createElement(j.Fragment,null,j.createElement(H2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>_({blocking:D})}),j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Scene Timeline"),j.createElement("small",null,A.shots.reduce((D,z)=>D+z.duration,0)," sec")),j.createElement("div",{className:"timeline"},A.shots.map((D,z)=>j.createElement("button",{key:z,className:r===z?"active":"",onClick:()=>f(e,i,z)},D.name,j.createElement("small",null,D.duration," sec")))))):j.createElement("div",{className:"panel"},j.createElement("h2",null,x," Studio"),j.createElement("p",{className:"notice"},"연동 예정"))),S&&j.createElement("aside",{className:"right"},j.createElement("h2",null,"Shot Inspector"),j.createElement("label",null,"Shot name",j.createElement("input",{value:y.name,onChange:D=>_({name:D.target.value})})),j.createElement("label",null,"Duration (sec)",j.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>_({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),j.createElement("label",null,"Camera",j.createElement("select",{value:y.camera,onChange:D=>_({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>j.createElement("option",{key:D},D)))),j.createElement("label",null,"Direction",j.createElement("textarea",{value:y.direction,onChange:D=>_({direction:D.target.value})})),j.createElement("label",null,"Status",j.createElement("select",{value:y.status,onChange:D=>_({status:D.target.value})},["Draft","Review","Approved"].map(D=>j.createElement("option",{key:D},D)))),j.createElement("h3",null,"Storage"),j.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),j.createElement("button",{onClick:N},"Export project JSON"))))}Wb.createRoot(document.getElementById("root")).render(j.createElement(G2,null));
