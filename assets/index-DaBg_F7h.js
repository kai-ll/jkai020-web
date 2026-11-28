(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Hb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},he={};var o_;function Gb(){if(o_)return he;o_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=b&&B[b]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,_={};function P(B,mt,$){this.props=B,this.context=mt,this.refs=_,this.updater=$||A}P.prototype.isReactComponent={},P.prototype.setState=function(B,mt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,mt,"setState")},P.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=P.prototype;function D(B,mt,$){this.props=B,this.context=mt,this.refs=_,this.updater=$||A}var z=D.prototype=new N;z.constructor=D,y(z,P.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function O(){}var q={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function R(B,mt,$){var st=$.ref;return{$$typeof:o,type:B,key:mt,ref:st!==void 0?st:null,props:$}}function G(B,mt){return R(B.type,mt,B.props)}function k(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ct(B){var mt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return mt[$]})}var xt=/\/+/g;function at(B,mt){return typeof B=="object"&&B!==null&&B.key!=null?ct(""+B.key):mt.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(O,O):(B.status="pending",B.then(function(mt){B.status==="pending"&&(B.status="fulfilled",B.value=mt)},function(mt){B.status==="pending"&&(B.status="rejected",B.reason=mt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function rt(B,mt,$,st,Et){var Ft=typeof B;(Ft==="undefined"||Ft==="boolean")&&(B=null);var Ut=!1;if(B===null)Ut=!0;else switch(Ft){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(B.$$typeof){case o:case e:Ut=!0;break;case v:return Ut=B._init,rt(Ut(B._payload),mt,$,st,Et)}}if(Ut)return Et=Et(B),Ut=st===""?"."+at(B,0):st,L(Et)?($="",Ut!=null&&($=Ut.replace(xt,"$&/")+"/"),rt(Et,mt,$,"",function(oe){return oe})):Et!=null&&(k(Et)&&(Et=G(Et,$+(Et.key==null||B&&B.key===Et.key?"":(""+Et.key).replace(xt,"$&/")+"/")+Ut)),mt.push(Et)),1;Ut=0;var Tt=st===""?".":st+":";if(L(B))for(var Wt=0;Wt<B.length;Wt++)st=B[Wt],Ft=Tt+at(st,Wt),Ut+=rt(st,mt,$,Ft,Et);else if(Wt=T(B),typeof Wt=="function")for(B=Wt.call(B),Wt=0;!(st=B.next()).done;)st=st.value,Ft=Tt+at(st,Wt++),Ut+=rt(st,mt,$,Ft,Et);else if(Ft==="object"){if(typeof B.then=="function")return rt(Y(B),mt,$,st,Et);throw mt=String(B),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function tt(B,mt,$){if(B==null)return B;var st=[],Et=0;return rt(B,st,"","",function(Ft){return mt.call($,Ft,Et++)}),st}function yt(B){if(B._status===-1){var mt=B._result,$=mt();$.then(function(st){(B._status===0||B._status===-1)&&(B._status=1,B._result=st,$.status===void 0&&($.status="fulfilled",$.value=st))},function(st){(B._status===0||B._status===-1)&&(B._status=2,B._result=st,$.status===void 0&&($.status="rejected",$.reason=st))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var St=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Lt(B){var mt=q.T,$={};$.types=mt!==null?mt.types:null,q.T=$;try{var st=B(),Et=q.S;Et!==null&&Et($,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(O,St)}catch(Ft){St(Ft)}finally{mt!==null&&$.types!==null&&(mt.types=$.types),q.T=mt}}function se(B){var mt=q.T;if(mt!==null){var $=mt.types;$===null?mt.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Lt(se.bind(null,B))}var ye={map:tt,forEach:function(B,mt,$){tt(B,function(){mt.apply(this,arguments)},$)},count:function(B){var mt=0;return tt(B,function(){mt++}),mt},toArray:function(B){return tt(B,function(mt){return mt})||[]},only:function(B){if(!k(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return he.Activity=m,he.Children=ye,he.Component=P,he.Fragment=i,he.Profiler=l,he.PureComponent=D,he.StrictMode=r,he.Suspense=x,he.ViewTransition=S,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,he.__COMPILER_RUNTIME={__proto__:null,c:function(B){return q.H.useMemoCache(B)}},he.addTransitionType=se,he.cache=function(B){return function(){return B.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(B,mt,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var st=y({},B.props),Et=B.key;if(mt!=null)for(Ft in mt.key!==void 0&&(Et=""+mt.key),mt)!C.call(mt,Ft)||Ft==="key"||Ft==="__self"||Ft==="__source"||Ft==="ref"&&mt.ref===void 0||(st[Ft]=mt[Ft]);var Ft=arguments.length-2;if(Ft===1)st.children=$;else if(1<Ft){for(var Ut=Array(Ft),Tt=0;Tt<Ft;Tt++)Ut[Tt]=arguments[Tt+2];st.children=Ut}return R(B.type,Et,st)},he.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},he.createElement=function(B,mt,$){var st,Et={},Ft=null;if(mt!=null)for(st in mt.key!==void 0&&(Ft=""+mt.key),mt)C.call(mt,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(Et[st]=mt[st]);var Ut=arguments.length-2;if(Ut===1)Et.children=$;else if(1<Ut){for(var Tt=Array(Ut),Wt=0;Wt<Ut;Wt++)Tt[Wt]=arguments[Wt+2];Et.children=Tt}if(B&&B.defaultProps)for(st in Ut=B.defaultProps,Ut)Et[st]===void 0&&(Et[st]=Ut[st]);return R(B,Ft,Et)},he.createRef=function(){return{current:null}},he.forwardRef=function(B){return{$$typeof:d,render:B}},he.isValidElement=k,he.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:yt}},he.memo=function(B,mt){return{$$typeof:p,type:B,compare:mt===void 0?null:mt}},he.startTransition=Lt,he.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},he.use=function(B){return q.H.use(B)},he.useActionState=function(B,mt,$){return q.H.useActionState(B,mt,$)},he.useCallback=function(B,mt){return q.H.useCallback(B,mt)},he.useContext=function(B){return q.H.useContext(B)},he.useDebugValue=function(){},he.useDeferredValue=function(B,mt){return q.H.useDeferredValue(B,mt)},he.useEffect=function(B,mt){return q.H.useEffect(B,mt)},he.useEffectEvent=function(B){return q.H.useEffectEvent(B)},he.useId=function(){return q.H.useId()},he.useImperativeHandle=function(B,mt,$){return q.H.useImperativeHandle(B,mt,$)},he.useInsertionEffect=function(B,mt){return q.H.useInsertionEffect(B,mt)},he.useLayoutEffect=function(B,mt){return q.H.useLayoutEffect(B,mt)},he.useMemo=function(B,mt){return q.H.useMemo(B,mt)},he.useOptimistic=function(B,mt){return q.H.useOptimistic(B,mt)},he.useReducer=function(B,mt,$){return q.H.useReducer(B,mt,$)},he.useRef=function(B){return q.H.useRef(B)},he.useState=function(B){return q.H.useState(B)},he.useSyncExternalStore=function(B,mt,$){return q.H.useSyncExternalStore(B,mt,$)},he.useTransition=function(){return q.H.useTransition()},he.version="19.3.1",he}var l_;function Vp(){return l_||(l_=1,dd.exports=Gb()),dd.exports}var pe=Vp();const j=Hb(pe);var pd={exports:{}},cl={},md={exports:{}},xd={};var c_;function Vb(){return c_||(c_=1,(function(o){function e(Y,rt){var tt=Y.length;Y.push(rt);t:for(;0<tt;){var yt=tt-1>>>1,St=Y[yt];if(0<l(St,rt))Y[yt]=rt,Y[tt]=St,tt=yt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var rt=Y[0],tt=Y.pop();if(tt!==rt){Y[0]=tt;t:for(var yt=0,St=Y.length,Lt=St>>>1;yt<Lt;){var se=2*(yt+1)-1,ye=Y[se],B=se+1,mt=Y[B];if(0>l(ye,tt))B<St&&0>l(mt,ye)?(Y[yt]=mt,Y[B]=tt,yt=B):(Y[yt]=ye,Y[se]=tt,yt=se);else if(B<St&&0>l(mt,tt))Y[yt]=mt,Y[B]=tt,yt=B;else break t}}return rt}function l(Y,rt){var tt=Y.sortIndex-rt.sortIndex;return tt!==0?tt:Y.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],p=[],v=1,m=null,S=3,b=!1,T=!1,A=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(Y){for(var rt=i(p);rt!==null;){if(rt.callback===null)r(p);else if(rt.startTime<=Y)r(p),rt.sortIndex=rt.expirationTime,e(x,rt);else break;rt=i(p)}}function z(Y){if(A=!1,D(Y),!T)if(i(x)!==null)T=!0,L||(L=!0,k());else{var rt=i(p);rt!==null&&at(z,rt.startTime-Y)}}var L=!1,O=-1,q=5,C=-1;function R(){return y?!0:!(o.unstable_now()-C<q)}function G(){if(y=!1,L){var Y=o.unstable_now();C=Y;var rt=!0;try{t:{T=!1,A&&(A=!1,P(O),O=-1),b=!0;var tt=S;try{e:{for(D(Y),m=i(x);m!==null&&!(m.expirationTime>Y&&R());){var yt=m.callback;if(typeof yt=="function"){m.callback=null,S=m.priorityLevel;var St=yt(m.expirationTime<=Y);if(Y=o.unstable_now(),typeof St=="function"){m.callback=St,D(Y),rt=!0;break e}m===i(x)&&r(x),D(Y)}else r(x);m=i(x)}if(m!==null)rt=!0;else{var Lt=i(p);Lt!==null&&at(z,Lt.startTime-Y),rt=!1}}break t}finally{m=null,S=tt,b=!1}rt=void 0}}finally{rt?k():L=!1}}}var k;if(typeof N=="function")k=function(){N(G)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,xt=ct.port2;ct.port1.onmessage=G,k=function(){xt.postMessage(null)}}else k=function(){_(G,0)};function at(Y,rt){O=_(function(){Y(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var rt=3;break;default:rt=S}var tt=S;S=rt;try{return Y()}finally{S=tt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,rt){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var tt=S;S=Y;try{return rt()}finally{S=tt}},o.unstable_scheduleCallback=function(Y,rt,tt){var yt=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?yt+tt:yt):tt=yt,Y){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=tt+St,Y={id:v++,callback:rt,priorityLevel:Y,startTime:tt,expirationTime:St,sortIndex:-1},tt>yt?(Y.sortIndex=tt,e(p,Y),i(x)===null&&Y===i(p)&&(A?(P(O),O=-1):A=!0,at(z,tt-yt))):(Y.sortIndex=St,e(x,Y),T||b||(T=!0,L||(L=!0,k()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var rt=S;return function(){var tt=S;S=rt;try{return Y.apply(this,arguments)}finally{S=tt}}}})(xd)),xd}var u_;function Xb(){return u_||(u_=1,md.exports=Vb()),md.exports}var gd={exports:{}},zn={};var f_;function kb(){if(f_)return zn;f_=1;var o=Vp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===h?h:""+b,children:v,containerInfo:m,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zn.browser=function(v){return{$$typeof:f,_reason:v}},zn.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},zn.flushSync=function(v){var m=x.T,S=r.p;try{if(x.T=null,r.p=2,v)return v()}finally{x.T=m,r.p=S,r.d.f()}},zn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},zn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},zn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(v,{crossOrigin:b,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},zn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin);r.d.L(v,S,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zn.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},zn.requestFormReset=function(v){r.d.r(v)},zn.unstable_batchedUpdates=function(v,m){return v(m)},zn.useFormState=function(v,m,S){return x.H.useFormState(v,m,S)},zn.useFormStatus=function(){return x.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var h_;function qb(){if(h_)return gd.exports;h_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=kb(),gd.exports}var d_;function Yb(){if(d_)return cl;d_=1;var o=Xb(),e=Vp(),i=qb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return x(c),t;if(u===s)return x(c),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=u;else{for(var g=!1,E=c.child;E;){if(E===a){g=!0,a=c,s=u;break}if(E===s){g=!0,s=c,a=u;break}E=E.sibling}if(!g){for(E=u.child;E;){if(E===a){g=!0,a=u,s=c;break}if(E===s){g=!0,s=u,a=c;break}E=E.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,c,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,P=null;function N(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function D(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(_=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var u=n;u;u=a(u))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,q=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),xt=Symbol.for("react.consumer"),at=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Lt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),$=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Ft(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ct:return"Profiler";case k:return"StrictMode";case rt:return"Suspense";case tt:return"SuspenseList";case Lt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case at:return t.displayName||"Context";case xt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Ft(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Ft(t(n))}catch{}}return null}var Ut=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Ie=[],F=-1;function le(t){return{current:t}}function Jt(t){0>F||(t.current=Ie[F],Ie[F]=null,F--)}function X(t,n){F++,Ie[F]=t.current,t.current=n}var pt=le(null),wt=le(null),At=le(null),Ot=le(null);function U(t,n){switch(X(At,n),X(wt,t),X(pt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?xg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=xg(n),t=gg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(pt),X(pt,t)}function M(){Jt(pt),Jt(wt),Jt(At)}function Q(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,X(Ot,t)),n=pt.current;var a=gg(n,t.type);n!==a&&(X(wt,t),X(pt,a))}function ht(t){wt.current===t&&(Jt(pt),Jt(wt)),Ot.current===t&&(Jt(Ot),Hr._currentValue=oe)}var gt,ut;function Bt(t){if(gt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);gt=n&&n[1]||"",ut=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gt+t+ut}var Nt=!1;function Qt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ht){var W=Ht}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ht){W=Ht}vt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ht){W=Ht}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ht){if(Ht&&W&&typeof Ht.stack=="string")return[Ht.stack,W.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],E=u[1];if(g&&E){var I=g.split(`
`),K=E.split(`
`);for(c=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;if(s===I.length||c===K.length)for(s=I.length-1,c=K.length-1;1<=s&&0<=c&&I[s]!==K[c];)c--;for(;1<=s&&0<=c;s--,c--)if(I[s]!==K[c]){if(s!==1||c!==1)do if(s--,c--,0>c||I[s]!==K[c]){var ot=`
`+I[s].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=s&&0<=c);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function Mt(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Rt=Object.prototype.hasOwnProperty,$t=o.unstable_scheduleCallback,ie=o.unstable_cancelCallback,qt=o.unstable_shouldYield,ue=o.unstable_requestPaint,H=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,It=o.unstable_UserBlockingPriority,Ct=o.unstable_NormalPriority,bt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,fe=o.log,je=o.unstable_setDisableYieldValue,Ne=null,tn=null;function fn(t){if(typeof fe=="function"&&je(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ne,t)}catch{}}var Gn=Math.clz32?Math.clz32:aa,Cl=Math.log,wl=Math.LN2;function aa(t){return t>>>=0,t===0?32:31-(Cl(t)/wl|0)|0}var Pa=256,Ss=262144,ys=4194304;function xi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function bs(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?c=xi(s):(g&=E,g!==0?c=xi(g):a||(a=E&~t,a!==0&&(c=xi(a))))):(E=s&~u,E!==0?c=xi(E):g!==0?c=xi(g):a||(a=s&~t,a!==0&&(c=xi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Gi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function _o(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Gn(a),c=1<<s;n|=t[s],a&=~c}return n}function Dl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=ys;return ys<<=1,(ys&62914560)===0&&(ys=4194304),t}function vo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,s,c,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,K=t.hiddenUpdates;for(a=g&~a;0<a;){var ot=31-Gn(a),vt=1<<ot;E[ot]=0,I[ot]=-1;var W=K[ot];if(W!==null)for(K[ot]=null,ot=0;ot<W.length;ot++){var it=W[ot];it!==null&&(it.lane&=-536870913)}a&=~vt}s!==0&&Nl(t,s,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Nl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Gn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ll(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Gn(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function w(t,n){var a=n&-n;return a=(a&42)!==0?1:J(a),(a&(t.suspendedLanes|n))!==0?0:a}function J(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function dt(){var t=Wt.p;return t!==0?t:(t=window.event,t===void 0?32:t_(t.type))}function et(t,n){var a=Wt.p;try{return Wt.p=t,n()}finally{Wt.p=a}}var Dt=Math.random().toString(36).slice(2),Pt="__reactFiber$"+Dt,Vt="__reactProps$"+Dt,kt="__reactContainer$"+Dt,ae="__reactEvents$"+Dt,ce="__reactListeners$"+Dt,ne="__reactHandles$"+Dt,be="__reactResources$"+Dt,Le="__reactMarker$"+Dt,Ze="__reactLoad$"+Dt;function Ke(t){delete t[Pt],delete t[Vt],delete t[ce],delete t[ne]}function Ue(t){var n;if(n=t[Pt])return n;for(var a=t.parentNode;a;){if(n=a[kt]||a[Pt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Og(t);t!==null;){if(a=t[Pt])return a;t=Og(t)}return n}t=a,a=t.parentNode}return null}function te(t){if(t=t[Pt]||t[kt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ge(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Me(t){var n=t[be];return n||(n=t[be]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pe(t){t[Le]=!0}function sa(t){t[Ze]=void 0}var In=new Set,za={};function Be(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(za[t]=n,t=0;t<n.length;t++)In.add(n[t])}var jn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},Dn={};function So(t){return Rt.call(Dn,t)?!0:Rt.call(En,t)?!1:jn.test(t)?Dn[t]=!0:(En[t]=!0,!1)}var ve=!1;function nm(){var t=ve;return ve=!1,t}function Ol(t,n,a){if(So(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function rS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=im(t)?"checked":"value";t._valueTracker=rS(t,n,""+t[n])}}function am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=im(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var oS=/[\n"\\]/g;function gi(t){return t.replace(oS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,s,c,u,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?ku(t,ii(t.value)):ku(t,ii(n)):a!=null?ku(t,ii(a)):s!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ii(E):t.removeAttribute("name")}function sm(t,n,a,s,c,u,g,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Vu(t)}function ku(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function rm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function om(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ut(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Vu(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var lS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||lS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function cm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ve=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(lm(t,c,s),ve=!0)}else for(var u in n)n.hasOwnProperty(u)&&lm(t,u,n[u])}function qu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return uS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Yu=null;function Wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function um(t){var n=te(t);if(n&&(t=n.stateNode)){var a=t[Vt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Vt]||null;if(!c)throw Error(r(90));Xu(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&am(s)}break t;case"textarea":rm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var ju=!1;function fm(t,n,a){if(ju)return t(n,a);ju=!0;try{var s=t(n);return s}finally{if(ju=!1,(rr!==null||or!==null)&&(zc(),rr&&(n=rr,t=or,or=rr=null,um(n),t)))for(n=0;n<t.length;n++)um(t[n])}}function yo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Vt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(oa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Zu=!1}var Ia=null,Ku=null,Il=null;function hm(){if(Il)return Il;var t,n=Ku,a=n.length,s,c="value"in Ia?Ia.value:Ia.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===c[u-s];s++);return Il=c.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function dm(){return!1}function Vn(t){function n(a,s,c,u,g){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:dm,this.isPropagationStopped=dm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=Vn(Ba),Mo=O({},Ba,{view:0,detail:0}),fS=Vn(Mo),Qu,Ju,Eo,Gl=O({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(Qu=t.screenX-Eo.screenX,Ju=t.screenY-Eo.screenY):Ju=Qu=0,Eo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),pm=Vn(Gl),hS=O({},Gl,{dataTransfer:0}),dS=Vn(hS),pS=O({},Mo,{relatedTarget:0}),$u=Vn(pS),mS=O({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),xS=Vn(mS),gS=O({},Ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_S=Vn(gS),vS=O({},Ba,{data:0}),mm=Vn(vS),SS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=bS[t])?!!n[t]:!1}function tf(){return MS}var ES=O({},Mo,{key:function(t){if(t.key){var n=SS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),TS=Vn(ES),AS=O({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xm=Vn(AS),RS=O({},Ba,{submitter:0}),CS=Vn(RS),wS=O({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),DS=Vn(wS),US=O({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),NS=Vn(US),LS=O({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),OS=Vn(LS),PS=O({},Ba,{newState:0,oldState:0,source:0}),zS=Vn(PS),IS=[9,13,27,32],ef=oa&&"CompositionEvent"in window,To=null;oa&&"documentMode"in document&&(To=document.documentMode);var BS=oa&&"TextEvent"in window&&!To,gm=oa&&(!ef||To&&8<To&&11>=To),_m=" ",vm=!1;function Sm(t,n){switch(t){case"keyup":return IS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ym(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function FS(t,n){switch(t){case"compositionend":return ym(n);case"keypress":return n.which!==32?null:(vm=!0,_m);case"textInput":return t=n.data,t===_m&&vm?null:t;default:return null}}function HS(t,n){if(lr)return t==="compositionend"||!ef&&Sm(t,n)?(t=hm(),Il=Ku=Ia=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return gm&&n.locale!=="ko"?null:n.data;default:return null}}var GS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!GS[t.type]:n==="textarea"}function Mm(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Vc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function VS(t){ug(t,0)}function Vl(t){var n=Ge(t);if(am(n))return t}function Em(t,n){if(t==="change")return n}var Tm=!1;if(oa){var nf;if(oa){var af="oninput"in document;if(!af){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),af=typeof Am.oninput=="function"}nf=af}else nf=!1;Tm=nf&&(!document.documentMode||9<document.documentMode)}function Rm(){Ao&&(Ao.detachEvent("onpropertychange",Cm),Ro=Ao=null)}function Cm(t){if(t.propertyName==="value"&&Vl(Ro)){var n=[];Mm(n,Ro,t,Wu(t)),fm(VS,n)}}function XS(t,n,a){t==="focusin"?(Rm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Cm)):t==="focusout"&&Rm()}function kS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vl(Ro)}function qS(t,n){if(t==="click")return Vl(n)}function YS(t,n){if(t==="input"||t==="change")return Vl(n)}function WS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:WS;function Co(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!Rt.call(n,c)||!ai(t[c],n[c]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,n){var a=wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wm(a)}}function Um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jS=oa&&"documentMode"in document&&11>=document.documentMode,cr=null,of=null,wo=null,lf=!1;function Lm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||cr==null||cr!==sf(s)||(s=cr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Co(wo,s)||(wo=s,s=Vc(of,"onSelect"),0<s.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function Es(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},cf={},Om={};oa&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ts(t){if(cf[t])return cf[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Om)return cf[t]=n[a];return t}var Pm=Ts("animationend"),zm=Ts("animationiteration"),Im=Ts("animationstart"),ZS=Ts("transitionrun"),KS=Ts("transitionstart"),QS=Ts("transitioncancel"),Bm=Ts("transitionend"),Fm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Di(t,n){Fm.set(t,n),Be(n,[t])}var JS=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Oi.identifierPrefix;var a=JS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Hm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ca(t,n){return t=Hm(t),n=Hm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],fr=0,ff=0;function kl(){for(var t=fr,n=ff=fr=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var c=_i[n];_i[n++]=null;var u=_i[n];if(_i[n++]=null,s!==null&&c!==null){var g=s.pending;g===null?c.next=c:(c.next=g.next,g.next=c),s.pending=c}u!==0&&Gm(a,c,u)}}function ql(t,n,a,s){_i[fr++]=t,_i[fr++]=n,_i[fr++]=a,_i[fr++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return ql(t,n,a,s),Yl(t)}function As(t,n){return ql(t,null,null,n),Yl(t)}function Gm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Gn(a),t=u.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<Qo)throw Qo=0,Pc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function $S(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new $S(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Vm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,s,c,u){var g=0;if(s=t,typeof s=="function")df(s)&&(g=1);else if(typeof s=="string")g=Rb(t,a,pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Lt:return t=Zn(31,a,n,c),t.elementType=Lt,t.lanes=u,t;case G:return Rs(a.children,c,u,n);case k:g=8,c|=24;break;case ct:return t=Zn(12,a,n,c|2),t.elementType=ct,t.lanes=u,t;case rt:return t=Zn(13,a,n,c),t.elementType=rt,t.lanes=u,t;case tt:return t=Zn(19,a,n,c),t.elementType=tt,t.lanes=u,t;case se:case B:return t=c|32,t=Zn(30,a,n,t),t.elementType=B,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case at:g=10;break t;case xt:g=9;break t;case Y:g=11;break t;case yt:g=14;break t;case St:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(g,a,n,c),n.elementType=t,n.type=s,n.lanes=u,n}function Rs(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Xm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var km=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Mt(n)},km.set(t,n),n)}return{value:t,source:n,stack:Mt(n)}}var dr=[],pr=0,jl=null,Do=0,Si=[],yi=0,Fa=null,Xi=1,ki="";function fa(t,n){dr[pr++]=Do,dr[pr++]=jl,jl=t,Do=n}function qm(t,n,a){Si[yi++]=Xi,Si[yi++]=ki,Si[yi++]=Fa,Fa=t;var s=Xi;t=ki;var c=32-Gn(s)-1;s&=~(1<<c),a+=1;var u=32-Gn(n)+c;if(30<u){var g=c-c%5;u=(s&(1<<g)-1).toString(32),s>>=g,c-=g,Xi=1<<32-Gn(n)+c|a<<c|s,ki=u+t}else Xi=1<<u|a<<c|s,ki=t}function Zl(t){t.return!==null&&(fa(t,1),qm(t,1,0))}function xf(t){for(;t===jl;)jl=dr[--pr],dr[pr]=null,Do=dr[--pr],dr[pr]=null;for(;t===Fa;)Fa=Si[--yi],Si[yi]=null,ki=Si[--yi],Si[yi]=null,Xi=Si[--yi],Si[yi]=null}function Ym(t,n){Si[yi++]=Xi,Si[yi++]=ki,Si[yi++]=Fa,Xi=n.id,ki=n.overflow,Fa=t}var Tn=null,Je=null,Ee=!1,Ha=null,bi=!1,gf=Error(r(519));function Ga(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(vi(n,t)),gf}function Wm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Pt]=t,n[Vt]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Ae($o[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),sm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),om(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||pg(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Ga(t,!0)}function Kl(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Tn=Tn.return}}function mr(t){if(t!==Tn)return!1;if(!Ee)return Kl(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Je&&Ga(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lg(t)}else n===27?(n=Je,is(t.type)?(t=nd,nd=null,Je=t):Je=n):Je=Tn?Ei(t.stateNode.nextSibling):null;return!0}function Cs(){Je=Tn=null,Ee=!1}function _f(){var t=Ha;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Ha=null),t}function Uo(t){Ha===null?Ha=[t]:Ha.push(t)}var vf=le(null),ws=null,ha=null;function Va(t,n,a){X(vf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=vf.current,Jt(vf)}function Ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var g=c.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=c;for(var I=0;I<n.length;I++)if(E.context===n[I]){u.lanes|=a,E=u.alternate,E!==null&&(E.lanes|=a),Ql(u.return,a,t),s||(g=null);break t}u=E.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Ql(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),Ql(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function Ds(t,n,a,s){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var E=c.type;ai(c.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(c===Ot.current){if(g=c.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}c=c.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Us(t){ws=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return jm(ws,t)}function $l(t,n){return ws===null&&Us(t),jm(t,n)}function jm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(r(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var ty=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ey=o.unstable_scheduleCallback,ny=o.unstable_NormalPriority,hn={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new ty,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&ey(ny,function(){t.controller.abort()})}function Zm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Lo=null;function iy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,bf=0,Ns=0,xr=null;function ay(t,n){if(Oo===null){var a=Oo=[];bf=0,Ns=Bh(),xr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return bf++,n.then(Km,Km),n}function Km(){if(--bf===0&&(Lo=null,Oo!==null)){xr!==null&&(xr.status="fulfilled");var t=Oo;Oo=null,Ns=0,xr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Qm=Tt.S;Tt.S=function(t,n){if(Xx=H(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ay(t,n),Lo!==null)for(var a=Or;a!==null;)Zm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)Zm(s,a),s=s.next;if(Ns!==0){s=Lo,s===null&&(s=Lo=[]);for(var c=0;c<a.length;c++){var u=a[c];s.indexOf(u)===-1&&s.push(u)}}}Qm!==null&&Qm(t,n)};var Ls=le(null);function Mf(){var t=Ls.current;return t!==null?t:Qe.pooledCache}function tc(t,n){n===null?X(Ls,Ls.current):X(Ls,n.pool)}function Jm(){var t=Mf();return t===null?null:{parent:hn._currentValue,pool:t}}var gr=Error(r(460)),Ef=Error(r(474)),ec=Error(r(542)),nc={then:function(){}};function $m(t){return t=t.status,t==="fulfilled"||t==="rejected"}function t0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t}throw Ps=n,gr}}function Os(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,gr):a}}var Ps=null;function e0(){if(Ps===null)throw Error(r(459));var t=Ps;return Ps=null,t}function n0(t){if(t===gr||t===ec)throw Error(r(483))}var _r=null,Po=0;function ic(t){var n=Po;return Po+=1,_r===null&&(_r=[]),t0(_r,t,n)}function Xa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===q?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function i0(t){function n(Z,V){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[V],Z.flags|=16):nt.push(V)}}function a(Z,V){if(!t)return null;for(;V!==null;)n(Z,V),V=V.sibling;return null}function s(Z){for(var V=new Map;Z!==null;)Z.key===null?V.set(Z.index,Z):V.set(Z.key,Z),Z=Z.sibling;return V}function c(Z,V){return Z=ua(Z,V),Z.index=0,Z.sibling=null,Z}function u(Z,V,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<V?(Z.flags|=2,V):nt):(Z.flags|=134217730,V)):(Z.flags|=1048576,V)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,V,nt,_t){return V===null||V.tag!==6?(V=pf(nt,Z.mode,_t),V.return=Z,V):(V=c(V,nt),V.return=Z,V)}function I(Z,V,nt,_t){var Yt=nt.type;return Yt===G?(Z=ot(Z,V,nt.props.children,_t,nt.key),Xa(Z,nt),Z):V!==null&&(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&Os(Yt)===V.type)?(V=c(V,nt.props),Xa(V,nt),V.return=Z,V):(V=Wl(nt.type,nt.key,nt.props,null,Z.mode,_t),Xa(V,nt),V.return=Z,V)}function K(Z,V,nt,_t){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=mf(nt,Z.mode,_t),V.return=Z,V):(V=c(V,nt.children||[]),V.return=Z,V)}function ot(Z,V,nt,_t,Yt){return V===null||V.tag!==7?(V=Rs(nt,Z.mode,_t,Yt),V.return=Z,V):(V=c(V,nt),V.return=Z,V)}function vt(Z,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,Z.mode,nt),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case C:return nt=Wl(V.type,V.key,V.props,null,Z.mode,nt),Xa(nt,V),nt.return=Z,nt;case R:return V=mf(V,Z.mode,nt),V.return=Z,V;case St:return V=Os(V),vt(Z,V,nt)}if(Ut(V)||st(V))return V=Rs(V,Z.mode,nt,null),V.return=Z,V;if(typeof V.then=="function")return vt(Z,ic(V),nt);if(V.$$typeof===at)return vt(Z,$l(Z,V),nt);ac(Z,V)}return null}function W(Z,V,nt,_t){var Yt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Yt!==null?null:E(Z,V,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:return nt.key===Yt?I(Z,V,nt,_t):null;case R:return nt.key===Yt?K(Z,V,nt,_t):null;case St:return nt=Os(nt),W(Z,V,nt,_t)}if(Ut(nt)||st(nt))return Yt!==null?null:ot(Z,V,nt,_t,null);if(typeof nt.then=="function")return W(Z,V,ic(nt),_t);if(nt.$$typeof===at)return W(Z,V,$l(Z,nt),_t);ac(Z,nt)}return null}function it(Z,V,nt,_t,Yt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return Z=Z.get(nt)||null,E(V,Z,""+_t,Yt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case C:return Z=Z.get(_t.key===null?nt:_t.key)||null,I(V,Z,_t,Yt);case R:return Z=Z.get(_t.key===null?nt:_t.key)||null,K(V,Z,_t,Yt);case St:return _t=Os(_t),it(Z,V,nt,_t,Yt)}if(Ut(_t)||st(_t))return Z=Z.get(nt)||null,ot(V,Z,_t,Yt,null);if(typeof _t.then=="function")return it(Z,V,nt,ic(_t),Yt);if(_t.$$typeof===at)return it(Z,V,nt,$l(V,_t),Yt);ac(V,_t)}return null}function Ht(Z,V,nt,_t){for(var Yt=null,we=null,ee=V,re=V=0,mn=null;ee!==null&&re<nt.length;re++){ee.index>re?(mn=ee,ee=null):mn=ee.sibling;var Oe=W(Z,ee,nt[re],_t);if(Oe===null){ee===null&&(ee=mn);break}t&&ee&&Oe.alternate===null&&n(Z,ee),V=u(Oe,V,re),we===null?Yt=Oe:we.sibling=Oe,we=Oe,ee=mn}if(re===nt.length)return a(Z,ee),Ee&&fa(Z,re),Yt;if(ee===null){for(;re<nt.length;re++)ee=vt(Z,nt[re],_t),ee!==null&&(V=u(ee,V,re),we===null?Yt=ee:we.sibling=ee,we=ee);return Ee&&fa(Z,re),Yt}for(ee=s(ee);re<nt.length;re++)mn=it(ee,Z,re,nt[re],_t),mn!==null&&(t&&(Oe=mn.alternate,Oe!==null&&ee.delete(Oe.key===null?re:Oe.key)),V=u(mn,V,re),we===null?Yt=mn:we.sibling=mn,we=mn);return t&&ee.forEach(function(ls){return n(Z,ls)}),Ee&&fa(Z,re),Yt}function Zt(Z,V,nt,_t){if(nt==null)throw Error(r(151));for(var Yt=null,we=null,ee=V,re=V=0,mn=null,Oe=nt.next();ee!==null&&!Oe.done;re++,Oe=nt.next()){ee.index>re?(mn=ee,ee=null):mn=ee.sibling;var ls=W(Z,ee,Oe.value,_t);if(ls===null){ee===null&&(ee=mn);break}t&&ee&&ls.alternate===null&&n(Z,ee),V=u(ls,V,re),we===null?Yt=ls:we.sibling=ls,we=ls,ee=mn}if(Oe.done)return a(Z,ee),Ee&&fa(Z,re),Yt;if(ee===null){for(;!Oe.done;re++,Oe=nt.next())Oe=vt(Z,Oe.value,_t),Oe!==null&&(V=u(Oe,V,re),we===null?Yt=Oe:we.sibling=Oe,we=Oe);return Ee&&fa(Z,re),Yt}for(ee=s(ee);!Oe.done;re++,Oe=nt.next())Oe=it(ee,Z,re,Oe.value,_t),Oe!==null&&(t&&(mn=Oe.alternate,mn!==null&&ee.delete(mn.key===null?re:mn.key)),V=u(Oe,V,re),we===null?Yt=Oe:we.sibling=Oe,we=Oe);return t&&ee.forEach(function(Fb){return n(Z,Fb)}),Ee&&fa(Z,re),Yt}function ge(Z,V,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:t:{for(var Yt=nt.key;V!==null;){if(V.key===Yt){if(Yt=nt.type,Yt===G){if(V.tag===7){a(Z,V.sibling),_t=c(V,nt.props.children),Xa(_t,nt),_t.return=Z,Z=_t;break t}}else if(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&Os(Yt)===V.type){a(Z,V.sibling),_t=c(V,nt.props),Xa(_t,nt),_t.return=Z,Z=_t;break t}a(Z,V);break}else n(Z,V);V=V.sibling}nt.type===G?(_t=Rs(nt.props.children,Z.mode,_t,nt.key),Xa(_t,nt),_t.return=Z,Z=_t):(_t=Wl(nt.type,nt.key,nt.props,null,Z.mode,_t),Xa(_t,nt),_t.return=Z,Z=_t)}return g(Z);case R:t:{for(Yt=nt.key;V!==null;){if(V.key===Yt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(Z,V.sibling),_t=c(V,nt.children||[]),_t.return=Z,Z=_t;break t}else{a(Z,V);break}else n(Z,V);V=V.sibling}_t=mf(nt,Z.mode,_t),_t.return=Z,Z=_t}return g(Z);case St:return nt=Os(nt),ge(Z,V,nt,_t)}if(Ut(nt))return Ht(Z,V,nt,_t);if(st(nt)){if(Yt=st(nt),typeof Yt!="function")throw Error(r(150));return nt=Yt.call(nt),Zt(Z,V,nt,_t)}if(typeof nt.then=="function")return ge(Z,V,ic(nt),_t);if(nt.$$typeof===at)return ge(Z,V,$l(Z,nt),_t);ac(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(Z,V.sibling),_t=c(V,nt),_t.return=Z,Z=_t):(a(Z,V),_t=pf(nt,Z.mode,_t),_t.return=Z,Z=_t),g(Z)):a(Z,V)}return function(Z,V,nt,_t){try{Po=0;var Yt=ge(Z,V,nt,_t);return _r=null,Yt}catch(ee){if(ee===gr||ee===ec)throw ee;var we=Zn(29,ee,null,Z.mode);return we.lanes=_t,we.return=Z,we}}}var zs=i0(!0),a0=i0(!1),ka=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Fe&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Yl(t),Gm(t,null,a),n}return ql(t,s,n,a),Yl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Io(){if(Cf){var t=xr;if(t!==null)throw t}}function Bo(t,n,a,s){Cf=!1;var c=t.updateQueue;ka=!1;var u=c.firstBaseUpdate,g=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var I=E,K=I.next;I.next=null,g===null?u=K:g.next=K,g=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=K:E.next=K,ot.lastBaseUpdate=I))}if(u!==null){var vt=c.baseState;g=0,ot=K=I=null,E=u;do{var W=E.lane&-536870913,it=W!==E.lane;if(it?(Ce&W)===W:(s&W)===W){W!==0&&W===Ns&&(Cf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ht=t,Zt=E;W=n;var ge=a;switch(Zt.tag){case 1:if(Ht=Zt.payload,typeof Ht=="function"){vt=Ht.call(ge,vt,W);break t}vt=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=Zt.payload,W=typeof Ht=="function"?Ht.call(ge,vt,W):Ht,W==null)break t;vt=O({},vt,W);break t;case 2:ka=!0}}W=E.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[W]:it.push(W))}else it={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(K=ot=it,I=vt):ot=ot.next=it,g|=W;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;it=E,E=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);ot===null&&(I=vt),c.baseState=I,c.firstBaseUpdate=K,c.lastBaseUpdate=ot,u===null&&(c.shared.lanes=0),$a|=g,t.lanes=g,t.memoizedState=vt}}function s0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function r0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)s0(a[t],n)}var Wa=le(null),sc=le(0);function o0(t,n){t=_a,X(sc,t),X(Wa,n),_a=t|n.baseLanes}function wf(){X(sc,_a),X(Wa,Wa.current)}function Df(){_a=sc.current,Jt(Wa),Jt(sc)}var Nn=le(null),Bn=null;function ja(t){var n=t.alternate;X(Ln,Ln.current&1),X(Nn,t),Bn===null&&(n===null||Wa.current!==null||n.memoizedState!==null)&&(Bn=t)}function Uf(t){X(Ln,Ln.current),X(Nn,t),Bn===null&&(Bn=t)}function l0(t){t.tag===22?(X(Ln,Ln.current),X(Nn,t),Bn===null&&(Bn=t)):Za()}function Za(){X(Ln,Ln.current),X(Nn,Nn.current)}function si(t){Jt(Nn),Bn===t&&(Bn=null),Jt(Ln)}var Ln=le(0);function Fo(t,n){X(Nn,Nn.current),X(Ln,n)}function Nf(t){Jt(Ln),Jt(Nn),Bn===t&&(Bn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,xe=null,qe=null,dn=null,oc=!1,vr=!1,Is=!1,lc=0,Ho=0,Sr=null,ry=0;function an(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,c,u){return pa=u,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?q0:Y0,Is=!1,u=a(s,c),Is=!1,vr&&(u=u0(n,a,s,c)),c0(t),u}function c0(t){Tt.H=mc;var n=qe!==null&&qe.next!==null;if(pa=0,dn=qe=xe=null,oc=!1,Ho=0,Sr=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Jl(t)&&(pn=!0))}function u0(t,n,a,s){xe=t;var c=0;do{if(vr&&(Sr=null),Ho=0,vr=!1,25<=c)throw Error(r(301));if(c+=1,dn=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Tt.H=py,u=n(a,s)}while(vr);return u}function oy(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(xe.flags|=1024),n}function Pf(){var t=lc!==0;return lc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}pa=0,dn=qe=xe=null,vr=!1,Ho=lc=0,Sr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?xe.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(qe===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=dn===null?xe.memoizedState:dn.next;if(n!==null)dn=n,qe=t;else{if(t===null)throw xe.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},dn===null?xe.memoizedState=dn=t:dn=dn.next=t}return dn}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Sr===null&&(Sr=[]),t=t0(Sr,t,n),n=xe,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?q0:Y0),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===mt)return;if(t.$$typeof===at)return Un(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=xe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ye;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=cn();return Ff(n,qe,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,u=s.pending;if(u!==null){if(c!==null){var g=c.next;c.next=u.next,u.next=g}n.baseQueue=c=u,s.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var E=g=null,I=null,K=n,ot=!1;do{var vt=K.lane&-536870913;if(vt!==K.lane?(Ce&vt)===vt:(pa&vt)===vt){var W=K.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),vt===Ns&&(ot=!0);else if((pa&W)===W){K=K.next,W===Ns&&(ot=!0);continue}else vt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=vt,g=u):I=I.next=vt,xe.lanes|=W,$a|=W;vt=K.action,Is&&a(u,vt),u=K.hasEagerState?K.eagerState:a(u,vt)}else W={lane:vt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=W,g=u):I=I.next=W,xe.lanes|=vt,$a|=vt;K=K.next}while(K!==null&&K!==n);if(I===null?g=u:I.next=E,!ai(u,t.memoizedState)&&(pn=!0,ot&&(a=xr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,s.lastRenderedState=u}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do u=t(u,g.action),g=g.next;while(g!==c);ai(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function f0(t,n,a){var s=xe,c=cn(),u=Ee;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ai((qe||c).memoizedState,a);if(g&&(c.memoizedState=a,pn=!0),c=c.queue,Xf(p0.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||g||dn!==null&&(dn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},d0.bind(null,s,c,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));u||(pa&127)!==0||h0(s,n,a)}return a}function h0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=cc(),xe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function d0(t,n,a,s){n.value=a,n.getSnapshot=s,m0(n)&&x0(t)}function p0(t,n,a){return a(function(){m0(n)&&x0(t)})}function m0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function x0(t){var n=As(t,2);n!==null&&$n(n,t,2)}function Gf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Is){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function g0(t,n,a,s){return t.baseState=a,Ff(t,qe,typeof s=="function"?s:ma)}function ly(t,n,a,s,c){if(pc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Tt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,_0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function _0(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var u=Tt.T,g={};g.types=u!==null?u.types:null,Tt.T=g;try{var E=a(c,s),I=Tt.S;I!==null&&I(g,E),v0(t,n,E)}catch(K){Vf(t,n,K)}finally{u!==null&&g.types!==null&&(u.types=g.types),Tt.T=u}}else try{u=a(c,s),v0(t,n,u)}catch(K){Vf(t,n,K)}}function v0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){S0(t,n,s)},function(s){return Vf(t,n,s)}):S0(t,n,a)}function S0(t,n,a){n.status="fulfilled",n.value=a,y0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_0(t,a)))}function Vf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,y0(n),n=n.next;while(n!==s)}t.action=null}function y0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function b0(t,n){return n}function M0(t,n){if(Ee){var a=Qe.formState;if(a!==null){t:{var s=xe;if(Ee){if(Je){e:{for(var c=Je,u=bi;c.nodeType!==8;){if(!u){c=null;break e}if(c=Ei(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Je=Ei(c.nextSibling),s=c.data==="F!";break t}}Ga(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b0,lastRenderedState:n},a.queue=s,a=V0.bind(null,xe,s),s.dispatch=a,s=Gf(!1),u=jf.bind(null,xe,!1,s.queue),s=Xn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=ly.bind(null,xe,c,u,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function E0(t){var n=cn();return T0(n,qe,t)}function T0(t,n,a){if(n=Ff(t,n,b0)[0],t=fc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Go(n)}catch(g){throw g===gr?ec:g}else s=n;n=cn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,yr(9,{destroy:void 0},cy.bind(null,c,a),null)),[s,u,t]}function cy(t,n){t.action=n}function A0(t){var n=cn(),a=qe;if(a!==null)return T0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function yr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=xe.updateQueue,n===null&&(n=cc(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function R0(){return cn().memoizedState}function hc(t,n,a,s){var c=Xn();xe.flags|=t,c.memoizedState=yr(1|n,{destroy:void 0},a,s===void 0?null:s)}function dc(t,n,a,s){var c=cn();s=s===void 0?null:s;var u=c.memoizedState.inst;qe!==null&&s!==null&&Lf(s,qe.memoizedState.deps)?c.memoizedState=yr(n,u,a,s):(xe.flags|=t,c.memoizedState=yr(1|n,u,a,s))}function C0(t,n){hc(8390656,8,t,n)}function Xf(t,n){dc(2048,8,t,n)}function uy(t){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=cc(),xe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function w0(t){var n=cn().memoizedState;return uy({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function D0(t,n){return dc(4,2,t,n)}function U0(t,n){return dc(4,4,t,n)}function N0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function L0(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,N0.bind(null,n,t),a)}function kf(){}function O0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function P0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),Is){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function qf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=qx(),xe.lanes|=t,$a|=t,a)}function z0(t,n,a,s){return ai(a,n)?a:Wa.current!==null?(t=qf(t,a,s),ai(t,n)||(pn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Ce&261930)===0?(pn=!0,t.memoizedState=a):(t=qx(),xe.lanes|=t,$a|=t,n)}function I0(t,n,a,s,c){var u=Wt.p;Wt.p=u!==0&&8>u?u:8;var g=Tt.T,E={};E.types=g!==null?g.types:null,Tt.T=E,jf(t,!1,n,a);try{var I=c(),K=Tt.S;if(K!==null&&K(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=sy(I,s);Vo(t,n,ot,ci(t))}else Vo(t,n,s,ci(t))}catch(vt){Vo(t,n,{then:function(){},status:"rejected",reason:vt},ci())}finally{Wt.p=u,g!==null&&E.types!==null&&(g.types=E.types),Tt.T=g}}function fy(){}function Yf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=B0(t).queue;I0(t,c,n,oe,a===null?fy:function(){return F0(t),a(s)})}function B0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function F0(t){var n=B0(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},ci())}function Wf(){return Un(Hr)}function H0(){return cn().memoizedState}function G0(){return cn().memoizedState}function hy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=qa(a);var s=Ya(n,t,a);s!==null&&($n(s,n,a),zo(s,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function dy(t,n,a){var s=ci();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?X0(n,a):(a=hf(t,n,a,s),a!==null&&($n(a,t,s),k0(a,n,s)))}function V0(t,n,a){var s=ci();Vo(t,n,a,s)}function Vo(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))X0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,E=u(g,a);if(c.hasEagerState=!0,c.eagerState=E,ai(E,g))return ql(t,n,c,0),Qe===null&&kl(),!1}catch{}if(a=hf(t,n,c,s),a!==null)return $n(a,t,s),k0(a,n,s),!0}return!1}function jf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&$n(n,t,2)}function pc(t){var n=t.alternate;return t===xe||n!==null&&n===xe}function X0(t,n){vr=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function k0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}var mc={readContext:Un,use:uc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},q0={readContext:Un,use:uc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:C0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,N0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var s=t();if(Is){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Xn();if(a!==void 0){var c=a(n);if(Is){fn(!0);try{a(n)}finally{fn(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=dy.bind(null,xe,t),[s.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=V0.bind(null,xe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Xn();return qf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=I0.bind(null,xe,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=xe,c=Xn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ce&127)!==0||h0(s,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,C0(p0.bind(null,s,u,t),[t]),s.flags|=2048,yr(9,{destroy:void 0},d0.bind(null,s,u,a,n),null),a},useId:function(){var t=Xn(),n=Qe.identifierPrefix;if(Ee){var a=ki,s=Xi;a=(s&~(1<<32-Gn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ry++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:M0,useActionState:M0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,xe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Xn().memoizedState=hy.bind(null,xe)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Y0={readContext:Un,use:uc,useCallback:O0,useContext:Un,useEffect:Xf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:fc,useRef:R0,useState:function(){return fc(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return z0(a,qe.memoizedState,t,n)},useTransition:function(){var t=fc(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:Wf,useFormState:E0,useActionState:E0,useOptimistic:function(t,n){var a=cn();return g0(a,qe,t,n)},useMemoCache:Bf,useCacheRefresh:G0,useEffectEvent:w0},py={readContext:Un,use:uc,useCallback:O0,useContext:Un,useEffect:Xf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:Hf,useRef:R0,useState:function(){return Hf(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return qe===null?qf(a,t,n):z0(a,qe.memoizedState,t,n)},useTransition:function(){var t=Hf(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:Wf,useFormState:A0,useActionState:A0,useOptimistic:function(t,n){var a=cn();return qe!==null?g0(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:G0,useEffectEvent:w0};function Zf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ci(),c=qa(s);c.payload=n,a!=null&&(c.callback=a),n=Ya(t,c,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ci(),c=qa(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ya(t,c,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Ya(t,s,a),n!==null&&($n(n,t,a),zo(n,t,a))}};function W0(t,n,a,s,c,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,s)||!Co(c,u):!0}function j0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Bs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Z0(t){Xl(t)}function K0(t){console.error(t)}function Q0(t){Xl(t)}function xc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function J0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Qf(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(t,n)},a}function $0(t){return t=qa(t),t.tag=3,t}function tx(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=s.value;t.payload=function(){return c(u)},t.callback=function(){J0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){J0(n,a,s),typeof c!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function my(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ds(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,c)),!1;case 22:return a.flags|=65536,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,c)),!1}throw Error(r(435,a.tag))}return Ph(t,s,c),Ic(),!1}if(Ee)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==gf&&(t=Error(r(422),{cause:s}),Uo(vi(t,a)))):(s!==gf&&(n=Error(r(423),{cause:s}),Uo(vi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=vi(s,a),c=Qf(t.stateNode,s,c),Rf(t,c),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=vi(u,a),Ko===null?Ko=[u]:Ko.push(u),sn!==4&&(sn=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ts===null||!ts.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=$0(c),tx(c,t,a,s),Rf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),pn=!1;function vn(t,n,a,s){n.child=t===null?a0(n,null,a,s):zs(n,t.child,a,s)}function ex(t,n,a,s,c){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var E in s)E!=="ref"&&(g[E]=s[E])}else g=s;return Us(n),s=Of(t,n,a,g,u,c),E=Pf(),t!==null&&!pn?(zf(t,n,c),xa(t,n,c)):(Ee&&E&&Zl(n),n.flags|=1,vn(t,n,s,c),n.child)}function nx(t,n,a,s,c){if(t===null){var u=a.type;return typeof u=="function"&&!df(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,ix(t,n,u,s,c)):(t=Wl(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!rh(t,c)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,s)&&t.ref===n.ref)return xa(t,n,c)}return n.flags|=1,t=ua(u,s),t.ref=n.ref,t.return=n,n.child=t}function ix(t,n,a,s,c){if(t!==null){var u=t.memoizedProps;if(Co(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,rh(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,xa(t,n,c)}return $f(t,n,a,s,c)}function ax(t,n,a,s){var c=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~u}else s=0,n.child=null;return sx(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?o0(n,u):wf(),l0(n);else return s=n.lanes=536870912,sx(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(tc(n,u.cachePool),o0(n,u),Za(),n.memoizedState=null):(t!==null&&tc(n,null),wf(),Za());return vn(t,n,c,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sx(t,n,a,s,c){var u=Mf();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),wf(),l0(n),t!==null&&Ds(t,n,s,!0),n.childLanes=c,null}function gc(t,n){return n=_c({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function rx(t,n,a){return zs(n,t.child,null,a),t=gc(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function xy(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=gc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Uf(n),(t=Je)?(t=Ng(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Ga(n);return n.lanes=536870912,null}return gc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Uf(n),c)if(n.flags&256)n.flags&=-257,n=rx(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Ds(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(Wa.current===null){if(s=Qe,s!==null&&(g=w(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,As(t,g),$n(s,t,g),Jf;Ic()}n=rx(t,n,a)}else t=u.treeContext,Je=Ei(g.nextSibling),Tn=n,Ee=!0,Ha=null,bi=!1,t!==null&&Ym(n,t),n=gc(n,s),n.flags|=134221824;return n}return t=ua(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,c){return Us(n),a=Of(t,n,a,s,void 0,c),s=Pf(),t!==null&&!pn?(zf(t,n,c),xa(t,n,c)):(Ee&&s&&Zl(n),n.flags|=1,vn(t,n,a,c),n.child)}function ox(t,n,a,s,c,u){return Us(n),n.updateQueue=null,a=u0(n,s,a,c),c0(t),s=Pf(),t!==null&&!pn?(zf(t,n,u),xa(t,n,u)):(Ee&&s&&Zl(n),n.flags|=1,vn(t,n,a,u),n.child)}function lx(t,n,a,s,c){if(Us(n),n.stateNode===null){var u=hr,g=a.contextType;typeof g=="object"&&g!==null&&(u=Un(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Tf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Un(g):hr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Zf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Kf.enqueueReplaceState(u,u.state,null),Bo(n,s,u,c),Io(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,I=Bs(a,E);u.props=I;var K=u.context,ot=a.contextType;g=hr,typeof ot=="object"&&ot!==null&&(g=Un(ot));var vt=a.getDerivedStateFromProps;ot=typeof vt=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ot||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||K!==g)&&j0(n,u,s,g),ka=!1;var W=n.memoizedState;u.state=W,Bo(n,s,u,c),Io(),K=n.memoizedState,E||W!==K||ka?(typeof vt=="function"&&(Zf(n,a,vt,s),K=n.memoizedState),(I=ka||W0(n,a,I,s,W,K,g))?(ot||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=K),u.props=s,u.state=K,u.context=g,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Af(t,n),g=n.memoizedProps,ot=Bs(a,g),u.props=ot,vt=n.pendingProps,W=u.context,K=a.contextType,I=hr,typeof K=="object"&&K!==null&&(I=Un(K)),E=a.getDerivedStateFromProps,(K=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==vt||W!==I)&&j0(n,u,s,I),ka=!1,W=n.memoizedState,u.state=W,Bo(n,s,u,c),Io();var it=n.memoizedState;g!==vt||W!==it||ka||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof E=="function"&&(Zf(n,a,E,s),it=n.memoizedState),(ot=ka||W0(n,a,ot,s,W,it,I)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,it,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,it,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),u.props=s,u.state=it,u.context=I,s=ot):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,br(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=zs(n,t.child,null,c),n.child=zs(n,null,a,c)):vn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=xa(t,n,c),t}function cx(t,n,a,s){return Cs(),n.flags|=256,vn(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Jm()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function ux(t,n,a){var s=n.pendingProps,c=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(c?ja(n):Za(),(t=Je)?(t=Ng(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Ga(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,c?(Za(),c=n.mode,u=_c({mode:"hidden",children:u},c),s=Rs(s,c,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,g,a),n.memoizedState=th,Xo(null,s)):(ja(n),ih(n,u))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return gy(t,n,u,g,s,I,E,a)}return c?(Za(),c=s.fallback,u=n.mode,E=t.child,I=E.sibling,s=ua(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,I!==null?c=ua(I,c):(c=Rs(c,u,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,Xo(null,s),s=n.child,c=t.child.memoizedState,c===null?c=eh(a):(u=c.cachePool,u!==null?(E=hn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Jm(),c={baseLanes:c.baseLanes|a,cachePool:u}),s.memoizedState=c,s.childLanes=nh(t,g,a),n.memoizedState=th,Xo(t.child,s)):(ja(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=_c({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function _c(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return zs(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function gy(t,n,a,s,c,u,g,E){if(a)return n.flags&256?(ja(n),n.flags&=-257,vc(t,n,E)):n.memoizedState!==null?(Za(),n.child=t.child,n.flags|=128,null):(Za(),u=c.fallback,g=n.mode,c=_c({mode:"visible",children:c.children},g),u=Rs(u,g,E,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,zs(n,t.child,null,E),c=n.child,c.memoizedState=eh(E),c.childLanes=nh(t,s,E),n.memoizedState=th,Xo(null,c));if(ja(n),ed(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Uo({value:c,source:null,stack:null})),vc(t,n,E)}if(pn||Ds(t,n,E,!1),s=(E&t.childLanes)!==0,pn||s){if(Wa.current!==null)return vc(t,n,E);if(s=Qe,s!==null&&(c=w(s,E),c!==0&&c!==g.retryLane))throw g.retryLane=c,As(t,c),$n(s,t,c),Jf;return td(u)||Ic(),vc(t,n,E)}return td(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Je=Ei(u.nextSibling),Tn=n,Ee=!0,Ha=null,bi=!1,t!==null&&Ym(n,t),n=ih(n,c.children),n.flags|=134221824,n)}function fx(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ql(t.return,n,a)}function hx(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,c,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=c,g.treeForkCount=u)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,c=s.revealOrder,u=s.tail;s=s.children;var g=Ln.current;if(n.flags&128)return Fo(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Fo(n,g),c==="backwards"&&t!==null?(ah(t),vn(t,n,s,a),ah(t)):vn(t,n,s,a),s=Ee?Do:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fx(t,a,n);else if(t.tag===19)fx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=hx(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ah(n)),Sc(n,!0,c,null,u,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&rc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=hx(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,s)}return n.child}function dx(t,n,a){var s=n.pendingProps;return Va(n,n.type,s.value),vn(t,n,s.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),$a|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ds(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function _y(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Va(n,hn,t.memoizedState.cache),Cs();break;case 27:case 5:Q(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ja(n),n.flags|=128,null;s=Ds(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?ux(t,n,a):(ja(n),t=xa(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ds(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return sh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Fo(n,Ln.current),s)break;return null;case 22:return n.lanes=0,ax(t,n,a,n.pendingProps);case 24:Va(n,hn,t.memoizedState.cache)}return xa(t,n,a)}function px(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return pn=!1,_y(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(n.flags&1048576)!==0&&qm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Os(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Bs(t,s),n.tag=1,n=lx(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===Y){n.tag=11,n=ex(null,n,t,s,a);break t}else if(c===yt){n.tag=14,n=nx(null,n,t,s,a);break t}else if(c===at){n.tag=10,n.type=t,n=dx(null,n,a);break t}}throw n=Ft(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Bs(s,n.pendingProps),lx(t,n,s,c,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;c=u.element,Af(t,n),Bo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Va(n,hn,s),s!==u.cache&&Sf(n,[hn],a,!0),Io(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=cx(t,n,s,a);break t}else if(s!==c){c=vi(Error(r(424)),n),Uo(c),n=cx(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=Ei(t.firstChild),Tn=n,Ee=!0,Ha=null,bi=!0,a=a0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Cs(),s===c){n=xa(t,n,a);break t}vn(t,n,s,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=Fg(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=_g(n.type,n.pendingProps,At.current,n)):n.memoizedState=Fg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Q(n),t===null&&Ee&&(s=n.stateNode=Pg(n.type,n.pendingProps,At.current),Tn=n,bi=!0,c=Je,is(n.type)?(nd=c,Je=Ei(s.firstChild)):Je=c),vn(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((c=s=Je)&&(s=hb(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,Tn=n,Je=Ei(s.firstChild),bi=!1,c=!0):c=!1),c||Ga(n)),Q(n),c=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,Wh(c,u)?s=null:g!==null&&Wh(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=Of(t,n,oy,null,null,a),Hr._currentValue=c),br(t,n),vn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Je)&&(a=db(a,n.pendingProps,bi),a!==null?(n.stateNode=a,Tn=n,Je=null,t=!0):t=!1),t||Ga(n)),null;case 13:return ux(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=zs(n,null,s,a):vn(t,n,s,a),n.child;case 11:return ex(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,br(t,n),vn(t,n,s,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return dx(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Us(n),c=Un(c),s=s(c),n.flags|=1,vn(t,n,s,a),n.child;case 14:return nx(t,n,n.type,n.pendingProps,a);case 15:return ix(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return xy(t,n,a);case 22:return ax(t,n,a,n.pendingProps);case 24:return Us(n),s=Un(hn),t===null?(c=Mf(),c===null&&(c=Qe,u=yf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:s,cache:c},Tf(n),Va(n,hn,c)):((t.lanes&a)!==0&&(Af(t,n),Bo(n,null,null,a),Io()),c=t.memoizedState,u=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Va(n,hn,s)):(s=u.cache,Va(n,hn,s),s!==c.cache&&Sf(n,[hn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&Zl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:br(t,n),vn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ga(t){t.flags|=4}function oh(t,n,a,s,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Xg(n,s):Xg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Zx())t.flags|=8192;else throw Ps=nc,Ef}else t.flags&=-16777217}function mx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!kg(n))if(Zx())t.flags|=8192;else throw Ps=nc,Ef}function yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Rr|=n)}function ko(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function vy(t,n,a){var s=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(hn),M(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),$e(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(ga(n),u!==null?($e(n),mx(n,u)):($e(n),oh(n,c,null,s,a))):u?u!==t.memoizedState?(ga(n),$e(n),mx(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ga(n),$e(n),oh(n,c,t,s,a)),null;case 27:if(ht(n),a=At.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=pt.current,mr(n)?Wm(n):(t=Pg(c,s,a),n.stateNode=t,ga(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=pt.current,mr(n))Wm(n);else{var g=el(At.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(c,{is:s.is}):g.createElement(c)}}u[Pt]=n,u[Vt]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Pn(u,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ga(n)}}return $e(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=At.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=Tn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[Pt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||pg(t.nodeValue,a)),t||Ga(n,!0)}else t=el(t).createTextNode(s),t[Pt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Pt]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Pt]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),c=!1}else c=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yc(n,n.updateQueue),$e(n),null);case 4:return M(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return da(n.type),$e(n),null;case 19:if(Nf(n),s=n.memoizedState,s===null)return $e(n),null;if(c=(n.flags&128)!==0,u=s.rendering,u===null)if(c)ko(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,ko(s,!1),t=u.updateQueue,n.updateQueue=t,yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Vm(a,t),a=a.sibling;return Fo(n,Ln.current&1|2),Ee&&fa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&H()>Lc&&(n.flags|=128,c=!0,ko(s,!1),n.lanes=4194304)}else{if(!c)if(t=rc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,yc(n,t),ko(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Ee)return $e(n),null}else 2*H()-s.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,c=!0,ko(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=H(),t.sibling=null,u=Ln.current,u=c?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Fo(n,u):(a=u,X(Nn,n),X(Ln,a),Bn===null&&(Bn=n)),Ee&&fa(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return si(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(Ls),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function Sy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(hn),M(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(r(340));Cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return M(),null;case 10:return da(n.type),null;case 22:case 23:return si(n),Df(),t!==null&&Jt(Ls),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(hn),null;case 25:return null;default:return null}}function xx(t,n){switch(xf(n),n.tag){case 3:da(hn),M();break;case 26:case 27:case 5:ht(n);break;case 4:M();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:Nf(n);break;case 10:da(n.type);break;case 22:case 23:si(n),Df(),t!==null&&Jt(Ls);break;case 24:da(hn)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==c)}}catch(E){Xe(n,n.return,E)}}function Ka(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var u=c.next;s=u;do{if((s.tag&t)===t){var g=s.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,c=n;var I=a,K=E;try{K()}catch(ot){Xe(c,I,ot)}}}s=s.next}while(s!==u)}}catch(ot){Xe(n,n.return,ot)}}function gx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{r0(n,a)}catch(s){Xe(t,t.return,s)}}}function _x(t,n,a){a.props=Bs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,u=la(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Tg(u)),s=c.ref;break;case 7:if(t.stateNode===null){var g=new ui(t);m(t.child,!1,ub,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Xe(t,n,E)}}function On(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){Xe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xe(t,n,c)}else a.current=null}function bc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ug(t.stateNode,n[a])}function vx(t){for(var n=t.return;n!==null&&(ch(n)&&Ug(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(ch(n)&&fb(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){Xe(t,t.return,c)}}function fh(t,n,a){try{var s=t.stateNode;Yy(s,t.type,a,n),s[Vt]=n}catch(c){Xe(t,t.return,c)}}function Sx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&is(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Sx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&is(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),bc(t,s),ve=!0;else if(c!==4&&(c===27&&(bc(t,s),s=null,is(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function Mc(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),bc(t,s),ve=!0;else if(c!==4&&(c===27&&(bc(t,s),s=null,is(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,s),t=t.sibling;t!==null;)Mc(t,n,a,s),t=t.sibling}function yx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Pn(n,s,a),n[Pt]=t,n[Vt]=a}catch(u){Xe(t,t.return,u)}}var Ec=!1,ri=null;function bx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ec=!0)}var Yi=null;function Mx(){var t=Yi;return Yi=null,t}var Kn=0;function Mr(t,n,a,s,c){return Kn=0,Ex(t.child,n,a,s,c)}function Ex(t,n,a,s,c){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var E=Kh(g);s.push(E),E.view&&(u=!0)}else u||Kh(g).view&&(u=!0);Ec=!0,Mg(g,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Ex(t.child,n,a,s,c)&&(u=!0));t=t.sibling}return u}function Wi(t,n){for(;t!==null;)t.tag===5?Eg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Tc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Tc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Mr(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=la(s,a),u=ca(s.default,a.paired?s.share:s.enter);u!=="none"?Mr(t,c,u,null,!1)?(Tc(t),a.paired||n||Ur(t,s.onEnter)):Wi(t.child,!1):Tc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Tc(t)}function mh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var u=ca(a.default,a.share);if(u!=="none"&&(Mr(t,s,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Ur(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function xh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),s=ri!==null?ri.get(a):void 0,c=ca(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Mr(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,ri.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Wi(t.child,!1)),ri!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t),t=t.sibling;else ri!==null&&mh(t)}function Tx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Mr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Tx(t);t=t.sibling}}function gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}gh(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else gh(t)}function Ax(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ax(t),t=t.sibling}function _h(t,n,a,s,c,u,g){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&Kn<u.length){var K=u[Kn],ot=Kh(I);(K.view||ot.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(ot.clip)vt=!0;else{vt=K.rect;var W=ot.rect;vt=vt.y!==W.y||vt.x!==W.x||vt.height!==W.height||vt.width!==W.width}vt&&(t.flags|=4),ot.abs?ot=!K.abs:(K=K.rect,ot=ot.rect,ot=K.height!==ot.height||K.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Mg(I,Kn===0?a:a+"_"+Kn,c),E&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(I,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:_h(t,n.child,a,s,c,u,g)&&(E=!0));n=n.sibling}return E}function Rx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=la(a,s),u=ca(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Kn=0,c=_h(s,E,c,c,u,g,!1),(t.flags&4)!==0&&c&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Rx(t);t=t.sibling}}var An=!1,He=!1,ji=!1,vh=!1,Cx=typeof WeakSet=="function"?WeakSet:Set,Rn=null,Zi=!1,Wo=!1,Rc=!1,Sh=!1;function yy(t,n,a){if(t=t.containerInfo,qh=Gr,t=Nm(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var u=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var E=0,I=-1,K=-1,ot=0,vt=0,W=t,it=null;e:for(;;){for(var Ht;W!==s||u!==0&&W.nodeType!==3||(I=E+u),W!==g||c!==0&&W.nodeType!==3||(K=E+c),W.nodeType===3&&(E+=W.nodeValue.length),(Ht=W.firstChild)!==null;)it=W,W=Ht;for(;;){if(W===t)break e;if(it===s&&++ot===u&&(I=E),it===g&&++vt===c&&(K=E),(Ht=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Ht}s=I===-1||K===-1?null:{start:I,end:K}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yh={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&xh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&bx(t),Cc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&xh(s),Cc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&bx(t),Cc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Rn=s):(a&&Tx(t),Cc(a))}}ri=null}function Cc(t){for(;Rn!==null;){var n=Rn,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Bs(n.type,c);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(E){Xe(n,n.return,E)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=la(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=ca(c.default,c.update),c!=="none"&&Mr(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Rn=s;break}Rn=n.return}}function wx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&qo(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Xe(a,a.return,g)}else{var c=Bs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Xe(a,a.return,g)}}s&64&&gx(a),s&512&&qi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{r0(t,n)}catch(g){Xe(a,a.return,g)}}break;case 27:n===null&&s&4&&yx(a);case 26:case 5:Ki(t,a),n===null&&s&4&&uh(a),s&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&Lx(t,a);break;case 13:Ki(t,a),s&4&&Ox(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ly.bind(null,a),pb(t,a))));break;case 22:if(s=a.memoizedState!==null||An,!s){var u=n!==null&&n.memoizedState!==null||He;n=An,c=He,An=s,(He=u)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Li(t,a,s)):Ki(t,a),An=n,He=c}break;case 30:Ki(t,a),s&512&&qi(a,a.return);break;case 7:s&512&&qi(a,a.return);default:Ki(t,a)}}function yh(t,n){for(t=t.child;t!==null;)Dx(t,n),t=t.sibling}function Dx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Xe(t,t.return,I)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ve=!0}catch(I){Xe(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?bg(E,!0):bg(t.stateNode,!1)}catch(I){Xe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Dx(a,s);break t;case 22:a.memoizedState===null&&bh(a,s);break t;default:bh(a,s)}}t=t.sibling}}function Ux(t){var n=t.alternate;n!==null&&(t.alternate=null,Ux(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ke(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Ui(t,n,a){for(a=a.child;a!==null;)Nx(t,n,a),a=a.sibling}function Nx(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:He||On(a,n),Ui(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||On(a,n),Yo(a);var s=en,c=Qn;is(a.type)&&(en=a.stateNode,Qn=!1),Ui(t,n,a),zg(a.stateNode,a.type,a.memoizedProps),en=s,Qn=c;break;case 5:He||On(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),s=en,c=Qn,en=null,Ui(t,n,a),en=s,Qn=c,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),ve=!0}catch(u){Xe(a,n,u)}else try{en.removeChild(a.stateNode),ve=!0}catch(u){Xe(a,n,u)}break;case 18:en!==null&&(Qn?(t=en,yg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):yg(en,a.stateNode));break;case 4:s=en,c=Qn,en=a.stateNode.containerInfo,Qn=!0,Ui(t,n,a),en=s,Qn=c;break;case 0:case 11:case 14:case 15:Ka(2,a,n),He||Ka(4,a,n),Ui(t,n,a);break;case 1:He||(On(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&_x(a,n,s)),Ui(t,n,a);break;case 21:Ui(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Ui(t,n,a),He=s;break;case 30:On(a,n),Ui(t,n,a);break;case 7:He||On(a,n),Ui(t,n,a);break;default:Ui(t,n,a)}}function Lx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){Xe(n,n.return,a)}}}function Ox(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){Xe(n,n.return,a)}}function by(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Cx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Cx),n;default:throw Error(r(435,t.tag))}}function wc(t,n){var a=by(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=Oy.bind(null,t,s);s.then(c,c)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var u=s[c],g=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(is(I.type)){en=I.stateNode,Qn=!1;break t}break;case 5:en=I.stateNode,Qn=!1;break t;case 3:case 4:en=I.stateNode.containerInfo,Qn=!0;break t}I=I.return}if(en===null)throw Error(r(160));Nx(g,E,u),en=null,Qn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Px(n,t,a),n=n.sibling}var Ni=null;function Px(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}kn(n,t,a),qn(t),c&4&&(Ka(3,t,t.return),qo(3,t),Ka(5,t,t.return));break;case 1:kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),c&64&&An&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ni,kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(An)t.stateNode=_g(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Le]||s[Pt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Pn(s,n,a),s[Pt]=t,Pe(s),n=s;break t;case"link":if(u=Vg("link","href",c).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;case"meta":if(u=Vg("meta","content",c).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Pt]=t,Pe(s),n=s}t.stateNode=n}else An||rd(u,t.type,t.stateNode);else t.stateNode=Gg(u,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):c.count--,a===null?An||rd(u,t.type,t.stateNode):Gg(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),s!==null&&c&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=ji,ji=!1,kn(n,t,a),ji=u,qn(t),c&512&&(He||s===null||On(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),ve=!0}catch(ot){Xe(t,t.return,ot)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),c&1024&&(vh=!0);break;case 6:if(kn(n,t,a),qn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ve=!0}catch(ot){Xe(t,t.return,ot)}}break;case 3:if(ve=!1,kc=null,u=Ni,Ni=nl(n.containerInfo),kn(n,t,a),Ni=u,qn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ot){Xe(t,t.return,ot)}vh&&(vh=!1,zx(t)),ve=!1;break;case 4:c=ji,ji=An,s=nm(),u=Ni,Ni=nl(t.stateNode.containerInfo),kn(n,t,a),qn(t),Ni=u,ve&&Wo&&(Rc=!0),ve=s,ji=c;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nc=H()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var E=An,I=He,K=ji;An=E||u,ji=K||u,He=I||g,kn(n,t,a),He=I,ji=K,An=E,qn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||An||He||(n=g||He,a=An,s=He,An=u||An,He=n,Qa(t,2),An=a,He=s),!u&&ji||yh(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:c&512&&(He||s===null||On(s,s.return)),c=nm(),u=Wo,g=(a&335544064)===a,E=t.memoizedProps,Wo=g&&ca(E.default,E.update)!=="none",kn(n,t,a),qn(t),g&&s!==null&&ve&&(t.flags|=4),Wo=u,ve=c;break;case 21:break;case 7:c&512&&(He||s===null||On(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Sx(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(ch(c)){var u=c.stateNode;s===null?s=[u]:s.push(u)}if(lh(c))break;c=c.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,I=hh(t);Mc(t,I,E,g);break;case 5:var K=a.stateNode;a.flags&32&&(sr(K,""),a.flags&=-33);var ot=hh(t);Mc(t,ot,K,g);break;case 3:case 4:var vt=a.stateNode.containerInfo,W=hh(t);dh(t,W,vt,g);break;default:throw Error(r(161))}}catch(it){Xe(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function zx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;zx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Er(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ix(n,t),n=n.sibling;else Rx(n)}function Ix(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(Sh=Zi=!1,Mx(),Er(n,t),!Zi&&!Rc){if(t=Yi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];Eg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}Yi=null;break;case 5:Er(n,t);break;case 4:s=Zi,Zi=!1,Er(n,t),Zi&&(Rc=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Er(n,t));break;case 30:s=Zi,c=Mx(),Zi=!1,Er(n,t),Zi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=la(u,g),g=la(a.memoizedProps,g);var E=ca(u.default,u.update);E==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=_h(t,a,n,g,E,u,!0),Kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Yi=c):c!==null&&(c.push.apply(c,Yi),Yi=c),Zi=(t.flags&32)!==0?!0:s;break;default:Er(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)wx(t,n.alternate,n),n=n.sibling}function Qa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ka(4,a,a.return),Qa(a,s);break;case 1:On(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&_x(a,a.return,c),Qa(a,s);break;case 27:(s&2)!==0&&zg(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Qa(a,s);break;case 6:Yo(a);break;case 26:On(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||He||c.parentNode.removeChild(c),Qa(a,s);break;case 22:a.memoizedState===null&&Qa(a,s);break;case 30:On(a,a.return),Qa(a,s);break;case 7:On(a,a.return);default:Qa(a,s)}t=t.sibling}}function Li(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,u=n,g=u.flags,E=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Li(c,u,a),qo(4,u);break;case 1:if(Li(c,u,a),s=u,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ot){Xe(s,s.return,ot)}if(s=u,c=s.updateQueue,c!==null){var I=s.stateNode;try{var K=c.shared.hiddenCallbacks;if(K!==null)for(c.shared.hiddenCallbacks=null,c=0;c<K.length;c++)s0(K[c],I)}catch(ot){Xe(s,s.return,ot)}}E&&g&64&&gx(u),qi(u,u.return);break;case 27:(a&2)!==0&&yx(u);case 5:u.tag!==5&&u.tag!==27||vx(u),Li(c,u,a),E&&s===null&&g&4&&uh(u),qi(u,u.return);break;case 6:vx(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||An||rd(nl(I.ownerDocument),u.type,I),Li(c,u,a),E&&s===null&&g&4&&uh(u),qi(u,u.return);break;case 12:Li(c,u,a);break;case 31:Li(c,u,a),E&&g&4&&Lx(c,u);break;case 13:Li(c,u,a),E&&g&4&&Ox(c,u);break;case 22:u.memoizedState===null&&Li(c,u,a),qi(u,u.return);break;case 30:Li(c,u,a),qi(u,u.return);break;case 7:qi(u,u.return);default:Li(c,u,a)}n=n.sibling}}function Mh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function Eh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function Mi(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Bx(t,n,a,s),n=n.sibling;else c&&Ax(n)}function Bx(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,s),u&2048&&qo(9,n);break;case 1:Mi(t,n,a,s);break;case 3:Mi(t,n,a,s),c&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&No(u)));break;case 12:if(u&2048){Mi(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){Xe(n,n.return,K)}}else Mi(t,n,a,s);break;case 31:Mi(t,n,a,s);break;case 13:Mi(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(c&&E!==null&&E.memoizedState===null&&Ac(E),g._visibility&2?Mi(t,n,a,s):jo(t,n)):(c&&E!==null&&E.memoizedState!==null&&Ac(n),g._visibility&2?Mi(t,n,a,s):(g._visibility|=2,Tr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Mh(E,n);break;case 24:Mi(t,n,a,s),u&2048&&Eh(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Wi(u.child,!0),Wi(n.child,!0))),Mi(t,n,a,s);break;default:Mi(t,n,a,s)}}function Tr(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,E=a,I=s,K=g.flags;switch(g.tag){case 0:case 11:case 15:Tr(u,g,E,I,c),qo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?Tr(u,g,E,I,c):jo(u,g):(ot._visibility|=2,Tr(u,g,E,I,c)),c&&K&2048&&Mh(g.alternate,g);break;case 24:Tr(u,g,E,I,c),c&&K&2048&&Eh(g.alternate,g);break;default:Tr(u,g,E,I,c)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:jo(a,s),c&2048&&Mh(s.alternate,s);break;case 24:jo(a,s),c&2048&&Eh(s.alternate,s);break;default:jo(a,s)}n=n.sibling}}var Fs=8192;function Hs(t,n,a){if(t.subtreeFlags&Fs)for(t=t.child;t!==null;)Fx(t,n,a),t=t.sibling}function Fx(t,n,a){switch(t.tag){case 26:Hs(t,n,a),t.flags&Fs&&(t.memoizedState!==null?Cb(a,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Yg(a,t)));break;case 5:Hs(t,n,a),t.flags&Fs&&(t=t.stateNode,(n&335544128)===n&&Yg(a,t));break;case 3:case 4:var s=Ni;Ni=nl(t.stateNode.containerInfo),Hs(t,n,a),Ni=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Fs,Fs=16777216,Hs(t,n,a),Fs=s):Hs(t,n,a));break;case 30:if((t.flags&Fs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,ri===null&&(ri=new Map),ri.set(s,c)}Hs(t,n,a);break;default:Hs(t,n,a)}}function Hx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vx(s,t)}Hx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gx(t),t=t.sibling}function Gx(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&Ka(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):Zo(t);break;default:Zo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vx(s,t)}Hx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ka(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function Vx(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:Ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:No(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Rn=s;else t:for(a=t;Rn!==null;){s=Rn;var c=s.sibling,u=s.return;if(Ux(s),s===a){Rn=null;break t}if(c!==null){c.return=u,Rn=c;break t}Rn=u}}}var My={getCacheForType:function(t){var n=Un(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(hn).controller.signal}},Ey=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Qe=null,Te=null,Ce=0,Ve=0,oi=null,Ja=!1,Ar=!1,Th=!1,_a=0,sn=0,$a=0,Gs=0,Uc=0,li=0,Rr=0,Ko=null,Jn=null,Ah=!1,Nc=0,Xx=0,Lc=1/0,Oc=null,ts=null,nn=0,Oi=null,Vs=null,Qi=0,Rh=0,Ch=null,kx=null,Cr=null,wr=null,Dr=null,Qo=0,Pc=null;function ci(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:Tt.T!==null?Bh():dt()}function qx(){if(li===0)if((Ce&536870912)===0||Ee){var t=Ss;Ss<<=1,(Ss&3932160)===0&&(Ss=262144),li=t}else li=536870912;return t=Nn.current,t!==null&&(t.flags|=32),li}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Tg(la(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function $n(t,n,a){(t===Qe&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),es(t,Ce,li,!1)),Ms(t,a),((Fe&2)===0||t!==Qe)&&(t===Qe&&((Fe&2)===0&&(Gs|=a),sn===4&&es(t,Ce,li,!1)),Ji(t))}function Yx(t,n,a){if((Fe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Gi(t,n),c=s?Ry(t,n):Dh(t,n,!0),u=s;do{if(c===0){Ar&&!s&&es(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!Ty(a)){c=Dh(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;c=Ko;var I=E.current.memoizedState.isDehydrated;if(I&&(Nr(E,g).flags|=256),g=Dh(E,g,!1),g!==2&&g!==6){if(Th&&!I){E.errorRecoveryDisabledLanes|=u,Gs|=u,c=4;break t}u=Jn,Jn=c,u!==null&&(Jn===null?Jn=u:Jn.push.apply(Jn,u))}c=g}if(u=!1,c!==2)continue}}if(c===1){Nr(t,0),es(t,n,0,!0);break}t:{switch(s=t,u=c,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:es(s,n,li,!Ja);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Nc+300-H(),10<c)){if(es(s,n,li,!Ja),bs(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=Zh(Wx.bind(null,s,a,Jn,Oc,Ah,n,li,Gs,Rr,Ja,u,"Throttled",-0,0),c);break t}Wx(s,a,Jn,Oc,Ah,n,li,Gs,Rr,Ja,u,null,-0,0)}}break}while(!0);Ji(t)}function Wx(t,n,a,s,c,u,g,E,I,K,ot,vt,W,it){t.timeoutHandle=-1;var Ht=n.subtreeFlags,Zt=(u&335544064)===u;if(vt=null,(Zt||Ht&8192||(Ht&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},ri=null,Fx(n,u,vt),Zt&&(Ht=vt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=sl.bind(Ht),Zt.finished.then(Ht,Ht))),Ht=(u&62914560)===u?Nc-H():(u&4194048)===u?Xx-H():0,Ht=wb(vt,Ht),Ht!==null)){Qi=u,t.cancelPendingCommit=Ht(eg.bind(null,t,n,u,a,s,c,g,E,I,K,ot,vt,null,W,it)),es(t,u,g,!K);return}eg(t,n,u,a,s,c,g,E,I,K,ot,vt)}function Ty(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],u=c.getSnapshot;c=c.value;try{if(!ai(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function es(t,n,a,s){n=_o(t,n),n&=~Uc,n&=~Gs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var u=31-Gn(c),g=1<<u;s[u]=-1,c&=~g}a!==0&&Nl(t,a,n)}function zc(){return(Fe&6)===0?(Jo(0),!1):!0}function wh(){if(Te!==null){if(Ve===0)var t=Te.return;else t=Te,ha=ws=null,If(t),_r=null,Po=0,t=Te;for(;t!==null;)xx(t.alternate,t),t=t.return;Te=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Zy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,wh(),Qe=t,Te=a=ua(t.current,null),Ce=n,Ve=0,oi=null,Ja=!1,Ar=Gi(t,n),Th=!1,Rr=li=Uc=Gs=$a=sn=0,Jn=Ko=null,Ah=!1,_a=_o(t,n),kl(),a}function jx(t,n){xe=null,Tt.H=mc,n===gr||n===ec?(n=e0(),Ve=3):n===Ef?(n=e0(),Ve=4):Ve=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Te===null&&(sn=1,xc(t,vi(n,t.current)))}function Zx(){var t=Nn.current;return t===null?!0:(Ce&4194048)===Ce?Bn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Bn:!1}function Kx(){var t=Tt.H;return Tt.H=mc,t===null?mc:t}function Qx(){var t=Tt.A;return Tt.A=My,t}function Ic(){sn=4,Ja||(Ce&4194048)!==Ce&&Nn.current!==null||(Ar=!0),($a&134217727)===0&&(Gs&134217727)===0||Qe===null||es(Qe,Ce,li,!1)}function Dh(t,n,a){var s=Fe;Fe|=2;var c=Kx(),u=Qx();(Qe!==t||Ce!==n)&&(Oc=null,Nr(t,n)),n=!1;var g=sn;t:do try{if(Ve!==0&&Te!==null){var E=Te,I=oi;switch(Ve){case 8:wh(),g=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var K=Ve;if(Ve=0,oi=null,Lr(t,E,I,K),a&&Ar){g=0;break t}break;default:K=Ve,Ve=0,oi=null,Lr(t,E,I,K)}}Ay(),g=sn;break}catch(ot){jx(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ha=ws=null,Fe=s,Tt.H=c,Tt.A=u,Te===null&&(Qe=null,Ce=0,kl()),g}function Ay(){for(;Te!==null;)Jx(Te)}function Ry(t,n){var a=Fe;Fe|=2;var s=Kx(),c=Qx();Qe!==t||Ce!==n?(Oc=null,Lc=H()+500,Nr(t,n)):Ar=Gi(t,n);t:do try{if(Ve!==0&&Te!==null){n=Te;var u=oi;e:switch(Ve){case 1:Ve=0,oi=null,Lr(t,n,u,1);break;case 2:case 9:if($m(u)){Ve=0,oi=null,$x(n);break}n=function(){Ve!==2&&Ve!==9||Qe!==t||(Ve=7),Ji(t)},u.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:$m(u)?(Ve=0,oi=null,$x(n)):(Ve=0,oi=null,Lr(t,n,u,7));break;case 5:var g=null;switch(Te.tag){case 26:g=Te.memoizedState;case 5:case 27:var E=Te;if(g?kg(g):E.stateNode.complete){Ve=0,oi=null;var I=E.sibling;if(I!==null)Te=I;else{var K=E.return;K!==null?(Te=K,Bc(K)):Te=null}break e}}Ve=0,oi=null,Lr(t,n,u,5);break;case 6:Ve=0,oi=null,Lr(t,n,u,6);break;case 8:wh(),sn=6;break t;default:throw Error(r(462))}}Cy();break}catch(ot){jx(t,ot)}while(!0);return ha=ws=null,Tt.H=s,Tt.A=c,Fe=a,Te!==null?0:(Qe=null,Ce=0,kl(),sn)}function Cy(){for(;Te!==null&&!qt();)Jx(Te)}function Jx(t){var n=px(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Bc(t):Te=n}function $x(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ox(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=ox(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:If(n);var s=n;s===Tn&&(Ee?(Kl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Kl(s),Ee=!0));default:xx(a,n),n=Te=Vm(n,_a),n=px(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Bc(t):Te=n}function Lr(t,n,a,s){ha=ws=null,If(n),_r=null,Po=0;var c=n.return;try{if(my(t,c,n,a,Ce)){sn=1,xc(t,vi(a,t.current)),Te=null;return}}catch(u){if(c!==null)throw Te=c,u;sn=1,xc(t,vi(a,t.current)),Te=null;return}n.flags&32768?(Ee||s===1?t=!0:Ar||(Ce&536870912)!==0?t=!1:(Ja=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),tg(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){tg(n,Ja);return}t=n.return;var a=vy(n.alternate,n,_a);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);sn===0&&(sn=5)}function tg(t,n){do{var a=Sy(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);sn=6,Te=null}function eg(t,n,a,s,c,u,g,E,I,K,ot,vt){t.cancelPendingCommit=null;do Fc();while(nn!==0);if((Fe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Te=Qe=null,Ce=0),Vs=n,Oi=t,Qi=a,Ch=c,kx=s,wy(t,n,a,g,E,I,vt)}}function wy(t,n,a,s,c,u,g){var E=n.lanes|n.childLanes;if(Rh=E,E|=ff,Gu(t,a,E,s,c,u),wr=null,(a&335544064)===a?(Dr=iy(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Py(Ct,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ec=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,c=Wt.p,Wt.p=2,u=Fe,Fe|=4;try{yy(t,n,a)}finally{Fe=u,Wt.p=c,Tt.T=s}}nn=1,Ec?Cr=eb(g,t.containerInfo,Dr,Uh,Nh,Uy,Lh,Oh,Dy):(Uh(),Nh(),Lh())}function Dy(t){if(nn!==0){var n=Oi.onRecoverableError;n(t,{componentStack:null})}}function Uy(){nn===3&&(nn=0,Ix(Vs,Oi),nn=4)}function Uh(){if(nn===1){nn=0;var t=Oi,n=Vs,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var c=Wt.p;Wt.p=2;var u=Fe;Fe|=4;try{Wo=Rc=!1,Px(n,t,a),a=Yh;var g=Nm(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&Um(E.ownerDocument.documentElement,E)){if(I!==null&&rf(E)){var K=I.start,ot=I.end;if(ot===void 0&&(ot=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(ot,E.value.length);else{var vt=E.ownerDocument||document,W=vt&&vt.defaultView||window;if(W.getSelection){var it=W.getSelection(),Ht=E.textContent.length,Zt=Math.min(I.start,Ht),ge=I.end===void 0?Zt:Math.min(I.end,Ht);!it.extend&&Zt>ge&&(g=ge,ge=Zt,Zt=g);var Z=Dm(E,Zt),V=Dm(E,ge);if(Z&&V&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var nt=vt.createRange();nt.setStart(Z.node,Z.offset),it.removeAllRanges(),Zt>ge?(it.addRange(nt),it.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),it.addRange(nt))}}}}for(vt=[],it=E;it=it.parentNode;)it.nodeType===1&&vt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var _t=vt[E];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Gr=!!qh,Yh=qh=null}finally{Fe=u,Wt.p=c,Tt.T=s}}t.current=n,nn=2}}function Nh(){if(nn===2){nn=0;var t=Oi,n=Vs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var s=Wt.p;Wt.p=2;var c=Fe;Fe|=4;try{wx(t,n.alternate,n)}finally{Fe=c,Wt.p=s,Tt.T=a}}nn=3}}function Lh(){if(nn===4||nn===3){nn=0;var t=Cr;Cr=null,ue();var n=Oi,a=Vs,s=Qi,c=kx,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Vs=Oi=null,ng(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ts=null),ft(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,u=Wt.p,Wt.p=2,Tt.T=null;try{for(var g=n.onRecoverableError,E=0;E<c.length;E++){var I=c[E];g(I.value,{componentStack:I.stack})}}finally{Tt.T=a,Wt.p=u}}if(c=wr,g=Dr,Dr=null,c!==null&&(wr=null,g===null&&(g=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(g),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Fc(),Ji(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Pc?Qo++:(Qo=0,Pc=n):(Qo=0,Pc=null),Jo(0)}}function ng(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Fc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Uh(),Nh(),Lh(),Oh()}function Oh(){if(nn!==5)return!1;var t=Oi,n=Rh;Rh=0;var a=ft(Qi),s=Tt.T,c=Wt.p;try{Wt.p=32>a?32:a,Tt.T=null,a=Ch,Ch=null;var u=Oi,g=Qi;if(nn=0,Vs=Oi=null,Qi=0,(Fe&6)!==0)throw Error(r(331));var E=Fe;if(Fe|=4,Gx(u.current),Bx(u,u.current,g,a),Fe=E,Jo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ne,u)}catch{}return!0}finally{Wt.p=c,Tt.T=s,ng(t,n)}}function ig(t,n,a){n=vi(a,n),n=Qf(t.stateNode,n,2),t=Ya(t,n,2),t!==null&&(Ms(t,2),Ji(t))}function Xe(t,n,a){if(t.tag===3)ig(t,t,a);else for(;n!==null;){if(n.tag===3){ig(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ts===null||!ts.has(s))){t=vi(a,t),a=$0(2),s=Ya(n,a,2),s!==null&&(tx(a,s,n,t),Ms(s,2),Ji(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Ey;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Th=!0,c.add(a),t=Ny.bind(null,t,n,a),n.then(t,t))}function Ny(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ce&a)===a&&((sn===4||sn===3&&(Ce&62914560)===Ce&&300>H()-Nc)&&(Fe&2)===0?Nr(t,0):Uc|=a,Rr===Ce&&(Rr=0)),Ji(t)}function ag(t,n){n===0&&(n=Ul()),t=As(t,n),t!==null&&(Ms(t,n),Ji(t))}function Ly(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ag(t,a)}function Oy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ag(t,a)}function Py(t,n){return $t(t,n)}var Or=null,Pr=null,zh=!1,Hc=!1,Ih=!1,ns=0;function Ji(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Hc=!0,zh||(zh=!0,Iy())}function Jo(t,n){if(!Ih&&Hc){Ih=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var u=0;else{var g=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-Gn(42|t)+1)-1,u&=c&~(g&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,lg(s,u))}else u=Ce,u=bs(s,s===Qe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Gi(s,u)||(a=!0,lg(s,u));s=s.next}while(a);Ih=!1}}function zy(){sg()}function sg(){Hc=zh=!1;var t=0;ns!==0&&jy()&&(t=ns);for(var n=H(),a=null,s=Or;s!==null;){var c=s.next,u=rg(s,n);u===0?(s.next=null,a===null?Or=c:a.next=c,c===null&&(Pr=a)):(a=s,(t!==0||(u&3)!==0)&&(Hc=!0)),s=c}nn!==0&&nn!==5||Jo(t),ns!==0&&(ns=0)}function rg(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Gn(u),E=1<<g,I=c[g];I===-1?((E&a)===0||(E&s)!==0)&&(c[g]=Dl(E,n)):I<=n&&(t.expiredLanes|=E),u&=~E}if(n=Qe,a=Ce,a=bs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ie(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Gi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ie(s),ft(a)){case 2:case 8:a=It;break;case 32:a=Ct;break;case 268435456:a=jt;break;default:a=Ct}return s=og.bind(null,t),a=$t(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ie(s),t.callbackPriority=2,t.callbackNode=null,2}function og(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var s=Ce;return s=bs(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Yx(t,s,n),rg(t,H()),t.callbackNode!=null&&t.callbackNode===a?og.bind(null,t):null)}function lg(t,n){if(Fc())return null;Yx(t,n,!0)}function Iy(){Ky(function(){(Fe&6)!==0?$t(zt,zy):sg()})}function Bh(){if(ns===0){var t=Ns;t===0&&(t=Pa,Pa<<=1,(Pa&261888)===0&&(Pa=256)),ns=t}return ns}function cg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function By(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var u=cg((c[Vt]||null).action),g=s.submitter;g&&(n=(n=g[Vt]||null)?cg(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var E=new Hl("action","action",null,s,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ns!==0){var I=new FormData(c,g);Yf(a,{pending:!0,data:I,method:c.method,action:u},null,I)}}else typeof u=="function"&&(E.preventDefault(),I=new FormData(c,g),Yf(a,{pending:!0,data:I,method:c.method,action:u},u,I))},currentTarget:c}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],Fy=Hh.toLowerCase(),Hy=Hh[0].toUpperCase()+Hh.slice(1);Di(Fy,"on"+Hy)}Di(Pm,"onAnimationEnd"),Di(zm,"onAnimationIteration"),Di(Im,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(ZS,"onTransitionRun"),Di(KS,"onTransitionStart"),Di(QS,"onTransitionCancel"),Di(Bm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Be("onBeforeInput",["compositionend","keypress","textInput","paste"]),Be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function ug(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var E=s[g],I=E.instance,K=E.currentTarget;if(E=E.listener,I!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=K;try{u(c)}catch(ot){Xl(ot)}c.currentTarget=null,u=I}else for(g=0;g<s.length;g++){if(E=s[g],I=E.instance,K=E.currentTarget,E=E.listener,I!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=K;try{u(c)}catch(ot){Xl(ot)}c.currentTarget=null,u=I}}}}function Ae(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(fg(n,t,2,!1),a.add(s))}function Gh(t,n,a){var s=0;n&&(s|=4),fg(a,t,s,n)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Gc]){t[Gc]=!0,In.forEach(function(a){a!=="selectionchange"&&(Gy.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gc]||(n[Gc]=!0,Gh("selectionchange",!1,n))}}function fg(t,n,a,s){switch(t_(n)){case 2:var c=Lb;break;case 8:c=Ob;break;default:c=ld}a=c.bind(null,n,a,t),c=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Xh(t,n,a,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var E=s.stateNode.containerInfo;if(E===c)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;E!==null;){if(g=Ue(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=u=g;continue t}E=E.parentNode}}s=s.return}fm(function(){var K=u,ot=Wu(a),vt=[];t:{var W=Fm.get(t);if(W!==void 0){var it=Hl,Ht=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":it=TS;break;case"focusin":Ht="focus",it=$u;break;case"focusout":Ht="blur",it=$u;break;case"beforeblur":case"afterblur":it=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=dS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=DS;break;case Pm:case zm:case Im:it=xS;break;case Bm:it=NS;break;case"scroll":case"scrollend":it=fS;break;case"wheel":it=OS;break;case"copy":case"cut":case"paste":it=_S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=xm;break;case"submit":it=CS;break;case"toggle":case"beforetoggle":it=zS}var Zt=(n&4)!==0,ge=!Zt&&(t==="scroll"||t==="scrollend"),Z=Zt?W!==null?W+"Capture":null:W;Zt=[];for(var V=K,nt;V!==null;){var _t=V;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||Z===null||(_t=yo(V,Z),_t!=null&&Zt.push(tl(V,_t,nt))),ge)break;V=V.return}0<Zt.length&&(W=new it(W,Ht,null,a,ot),vt.push({event:W,listeners:Zt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==Yu&&(Ht=a.relatedTarget||a.fromElement)&&(Ue(Ht)||Ht[kt]))break t;(W||it)&&(Ht=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=K,it=it?Ue(it):null,it!==null&&(ge=f(it),Zt=it.tag,it!==ge||Zt!==5&&Zt!==27&&Zt!==6)&&(it=null)):(W=null,it=K),W!==it&&(Zt=pm,_t="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=xm,_t="onPointerLeave",Z="onPointerEnter",V="pointer"),ge=W==null?Ht:Ge(W),nt=it==null?Ht:Ge(it),Ht=new Zt(_t,V+"leave",W,a,ot),Ht.target=ge,Ht.relatedTarget=nt,_t=null,Ue(ot)===K&&(Zt=new Zt(Z,V+"enter",it,a,ot),Zt.target=nt,Zt.relatedTarget=ge,_t=Zt),ge=_t,Zt=W&&it?L(W,it,Vy):null,W!==null&&hg(vt,Ht,W,Zt,!1),it!==null&&ge!==null&&hg(vt,ge,it,Zt,!0)))}t:{if(W=K?Ge(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Yt=Em;else if(bm(W))if(Tm)Yt=YS;else{Yt=kS;var we=XS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&qu(K.elementType)&&(Yt=Em):Yt=qS;if(Yt&&(Yt=Yt(t,K))){Mm(vt,Yt,a,ot);break t}we&&we(t,W,K)}switch(we=K?Ge(K):window,t){case"focusin":(bm(we)||we.contentEditable==="true")&&(cr=we,of=K,wo=null);break;case"focusout":wo=of=cr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Lm(vt,a,ot);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":Lm(vt,a,ot)}var ee;if(ef)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else lr?Sm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(gm&&a.locale!=="ko"&&(lr||re!=="onCompositionStart"?re==="onCompositionEnd"&&lr&&(ee=hm()):(Ia=ot,Ku="value"in Ia?Ia.value:Ia.textContent,lr=!0)),we=Vc(K,re),0<we.length&&(re=new mm(re,t,null,a,ot),vt.push({event:re,listeners:we}),ee?re.data=ee:(ee=ym(a),ee!==null&&(re.data=ee)))),(ee=BS?FS(t,a):HS(t,a))&&(re=Vc(K,"onBeforeInput"),0<re.length&&(we=new mm("onBeforeInput","beforeinput",null,a,ot),vt.push({event:we,listeners:re}),we.data=ee)),By(vt,t,K,a,ot)}ug(vt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vc(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=yo(t,a),c!=null&&s.unshift(tl(t,c,u)),c=yo(t,n),c!=null&&s.push(tl(t,c,u))),t.tag===3)return s;t=t.return}return[]}function Vy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function hg(t,n,a,s,c){for(var u=n._reactName,g=[];a!==null&&a!==s;){var E=a,I=E.alternate,K=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||K===null||(I=K,c?(K=yo(a,u),K!=null&&g.unshift(tl(a,K,I))):c||(K=yo(a,u),K!=null&&g.push(tl(a,K,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var Xy=/\r\n?/g,ky=/\u0000|\uFFFD/g;function dg(t){return(typeof t=="string"?t:""+t).replace(Xy,`
`).replace(ky,"")}function pg(t,n){return n=dg(n),dg(t)===n}function ke(t,n,a,s,c,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Pl(t,"class",s);break;case"tabIndex":Pl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,s);break;case"style":cm(t,s,u);return;case"data":if(n!=="object"){Pl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Ol(t,"popover",s);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ol(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,Ol(t,a,s);else return}ve=!0}function kh(t,n,a,s,c,u){switch(a){case"style":cm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!za.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Vt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,c);break t}ve=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ol(t,a,s)}return}ve=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,u,g,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),s&&ke(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var E=u=g=c=null,I=null,K=null;for(s in a)if(a.hasOwnProperty(s)){var ot=a[s];if(ot!=null)switch(s){case"name":c=ot;break;case"type":g=ot;break;case"checked":I=ot;break;case"defaultChecked":K=ot;break;case"value":u=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:ke(t,n,s,ot,a,null)}}sm(t,u,E,I,K,g,c,!1);return;case"select":Ae("invalid",t),s=g=u=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":u=E;break;case"defaultValue":g=E;break;case"multiple":s=E;default:ke(t,n,c,E,a,null)}n=u,a=g,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),u=c=s=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":s=E;break;case"defaultValue":c=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:ke(t,n,g,E,a,null)}om(t,s,c,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":ke(t,n,I,s,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<$o.length;s++)Ae($o[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(s=a[K],s!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,K,s,a,null)}return;default:if(qu(n)){for(ot in a)a.hasOwnProperty(ot)&&(s=a[ot],s!==void 0&&kh(t,n,ot,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&ke(t,n,E,s,a,null))}var qy={};function Yy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,g=null,E=null,I=null,K=null,ot=null;for(it in a){var vt=a[it];if(a.hasOwnProperty(it)&&vt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=vt;default:s.hasOwnProperty(it)||ke(t,n,it,null,s,vt)}}for(var W in s){var it=s[W];if(vt=a[W],s.hasOwnProperty(W)&&(it!=null||vt!=null))switch(W){case"type":it!==vt&&(ve=!0),u=it;break;case"name":it!==vt&&(ve=!0),c=it;break;case"checked":it!==vt&&(ve=!0),K=it;break;case"defaultChecked":it!==vt&&(ve=!0),ot=it;break;case"value":it!==vt&&(ve=!0),g=it;break;case"defaultValue":it!==vt&&(ve=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==vt&&ke(t,n,W,it,s,vt)}}Xu(t,g,E,I,K,ot,u,c);return;case"select":it=g=E=W=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":it=I;default:s.hasOwnProperty(u)||ke(t,n,u,null,s,I)}for(c in s)if(u=s[c],I=a[c],s.hasOwnProperty(c)&&(u!=null||I!=null))switch(c){case"value":u!==I&&(ve=!0),W=u;break;case"defaultValue":u!==I&&(ve=!0),E=u;break;case"multiple":u!==I&&(ve=!0),g=u;default:u!==I&&ke(t,n,c,u,s,I)}n=E,a=g,s=it,W!=null?ar(t,!!a,W,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ke(t,n,E,null,s,c)}for(g in s)if(c=s[g],u=a[g],s.hasOwnProperty(g)&&(c!=null||u!=null))switch(g){case"value":c!==u&&(ve=!0),W=c;break;case"defaultValue":c!==u&&(ve=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==u&&ke(t,n,g,c,s,u)}rm(t,W,it);return;case"option":for(var Ht in a)W=a[Ht],a.hasOwnProperty(Ht)&&W!=null&&!s.hasOwnProperty(Ht)&&(Ht==="selected"?t.selected=!1:ke(t,n,Ht,null,s,W));for(I in s)W=s[I],it=a[I],s.hasOwnProperty(I)&&W!==it&&(W!=null||it!=null)&&(I==="selected"?(W!==it&&(ve=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):ke(t,n,I,W,s,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)W=a[Zt],a.hasOwnProperty(Zt)&&W!=null&&!s.hasOwnProperty(Zt)&&ke(t,n,Zt,null,s,W);for(K in s)if(W=s[K],it=a[K],s.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:ke(t,n,K,W,s,it)}return;default:if(qu(n)){for(var ge in a)W=a[ge],a.hasOwnProperty(ge)&&W!==void 0&&!s.hasOwnProperty(ge)&&kh(t,n,ge,void 0,s,W);for(ot in s)W=s[ot],it=a[ot],!s.hasOwnProperty(ot)||W===it||W===void 0&&it===void 0||kh(t,n,ot,W,s,it);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!s.hasOwnProperty(Z)&&ke(t,n,Z,null,s,W);for(vt in s)W=s[vt],it=a[vt],!s.hasOwnProperty(vt)||W===it||W==null&&it==null||ke(t,n,vt,W,s,it)}function mg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],u=c.transferSize,g=c.initiatorType,E=c.duration;if(u&&E&&mg(g)){for(g=0,E=c.responseEnd,s+=1;s<a.length;s++){var I=a[s],K=I.startTime;if(K>E)break;var ot=I.transferSize,vt=I.initiatorType;ot&&mg(vt)&&(I=I.responseEnd,g+=ot*(I<E?1:(E-K)/(I-K)))}if(--s,n+=8*(u+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function xg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function _g(t,n,a,s){return a=el(a).createElement(t),a[Pt]=s,a[Vt]=n,Pn(a,t,n),Pe(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function jy(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,Zy=typeof clearTimeout=="function"?clearTimeout:void 0,vg=typeof Promise=="function"?Promise:void 0,Sg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,Ky=typeof queueMicrotask=="function"?queueMicrotask:typeof vg<"u"?function(t){return vg.resolve(null).then(t).catch(Qy)}:Zh;function Qy(t){setTimeout(function(){throw t})}function is(t){return t==="head"}function yg(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var u=a.firstChild;u;){var g=u.nextSibling,E=u.nodeName;u[Le]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&id(t.ownerDocument.body);a=c}while(a);Vr(n)}function bg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Mg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Eg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Jy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Jy(n,a,t)}function $y(t){return t.documentElement.clientHeight}function tb(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eb(t,n,a,s,c,u,g,E,I){var K=n.nodeType===9?n:n.ownerDocument;try{var ot=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,Ht=K.fonts.status;s();var Zt=[];if(Ht==="loaded"&&($y(K),K.fonts.status==="loading"&&Zt.push(K.fonts.ready)),Ht=Zt.length,t!==null)for(var ge=t.suspenseyImages,Z=0,V=0;V<ge.length;V++){var nt=ge[V];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<W.innerHeight&&_t.left<W.innerWidth){if(Z+=qg(nt),Z>qc){Zt.length=Ht;break}nt=new Promise(tb.bind(nt)),Zt.push(nt)}}}if(0<Zt.length)return W=Promise.race([Promise.all(Zt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(c,c),(it?Promise.allSettled([it.finished,W]):W).then(u,u);if(c(),it)return it.finished.then(u,u);u()},types:a});K.__reactViewTransition=ot;var vt=[];return ot.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Ht=W[it],Zt=Ht.effect,ge=Zt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){vt.push(Ht),Ht=Zt.getKeyframes();for(var Z=ge=void 0,V=!0,nt=0;nt<Ht.length;nt++){var _t=Ht[nt],Yt=_t.width;if(ge===void 0)ge=Yt;else if(ge!==Yt){V=!1;break}if(Yt=_t.height,Z===void 0)Z=Yt;else if(Z!==Yt){V=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}V&&ge!==void 0&&Z!==void 0&&(Zt.setKeyframes(Ht),V=getComputedStyle(Zt.target,Zt.pseudoElement),V.width!==ge||V.height!==Z)&&(V=Ht[0],V.width=ge,V.height=Z,V=Ht[Ht.length-1],V.width=ge,V.height=Z,Zt.setKeyframes(Ht))}}g()},function(W){K.__reactViewTransition===ot&&(K.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&I(W)}finally{s(),c(),g()}}),ot.finished.finally(function(){for(var W=0;W<vt.length;W++)vt[W].cancel();K.__reactViewTransition===ot&&(K.__reactViewTransition=null),E()}),ot}catch{return s(),c(),g(),null}}function Xs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[c])}return s},Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tg(t){return{name:t,group:new Xs("group",t),imagePair:new Xs("image-pair",t),old:new Xs("old",t),new:new Xs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Rg(u,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(c=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=zr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:c}),m(this._fragmentFiber.child,!1,nb,t,E,s)}this._eventListeners=u}};function nb(t,n,a,s){return y(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Rg(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var u=c.cleanup;c=zr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,ib,t,a,c),s.splice(n,1),u!==null&&u()}};function ib(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ag(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Rg(t,n,a,s){if(t.length===0)return-1;s=Ag(s);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Ag(u.optionsOrUseCapture)===s)return c}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Cg,t,void 0,void 0)};function Cg(t,n){return t.tag===6?!1:(t=y(t),mb(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Cg(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=el(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ab,t,void 0,void 0))};function ab(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,sb,t,void 0,void 0)};function sb(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,rb,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function rb(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Pi=[],Jh=!1;function ob(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,xb(function(){Jh=!1;var s=Pi;Pi=[];for(var c=0;c<s.length;c++){var u=s[c];u.observer.unobserve(u.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,lb,t,void 0,void 0),t};function lb(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=c.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&c===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cb(t,n,a,s,c){var u=Ue(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=L(a,u,z),n===null?n=!1:(m(n,!0,N,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=L(s,u,z),n===null?n=!1:(m(n,!0,D,u,s),u=_,P=_=null,n=u!==null)),n):!1}function wg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),wg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=y(c),wg(c,a)):y(c).scrollIntoView(t),s+=a?-1:1}};function ub(t,n){return t=y(t),Dg(t,n),!1}function Dg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ug(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,E=0;E<Pi.length;E++){var I=Pi[E];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Pi[g++]=I)}Pi.length=g,u.observe(t)}),Dg(t,n))}function fb(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ob(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function hb(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Le])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function db(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function Ng(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pb(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Lg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Og(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function mb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function xb(t){Sg(function(){Sg(function(n){return t(n)})})}function Pg(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zg(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&ke(t,n,s,null,qy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Ke(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ke(t)}var Ti=new Map,Ig=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Wt.d;Wt.d={f:gb,r:_b,D:vb,C:Sb,L:yb,m:bb,X:Eb,S:Mb,M:Tb};function gb(){var t=va.f(),n=zc();return t||n}function _b(t){var n=te(t);n!==null&&n.tag===5&&n.type==="form"?F0(n):va.r(t)}var Ir=typeof document>"u"?null:document;function Bg(t,n,a){var s=Ir;if(s&&typeof n=="string"&&n){var c=gi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Ig.has(c)||(Ig.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Pn(n,"link",t),Pe(n),s.head.appendChild(n)))}}function vb(t){va.D(t),Bg("dns-prefetch",t,null)}function Sb(t,n){va.C(t,n),Bg("preconnect",t,n)}function yb(t,n,a){va.L(t,n,a);var s=Ir;if(s&&t&&n){var c='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+gi(a.imageSizes)+'"]')):c+='[href="'+gi(t)+'"]';var u=c;switch(n){case"style":u=Br(t);break;case"script":u=Fr(t)}if(!(Ti.has(u)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(u,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(il(u))||n==="script"&&s.querySelector(al(u))))){var g=s.createElement("link");Pn(g,"link",t),n==="style"&&(g[Ze]=!0,g.onload=g.onerror=function(){sa(g)}),Pe(g),s.head.appendChild(g)}}}function bb(t,n){va.m(t,n);var a=Ir;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+gi(s)+'"][href="'+gi(t)+'"]',u=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Fr(t)}if(!Ti.has(u)&&(t=O({rel:"modulepreload",href:t},n),Ti.set(u,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(u)))return}s=a.createElement("link"),Pn(s,"link",t),Pe(s),a.head.appendChild(s)}}}function Mb(t,n,a){va.S(t,n,a);var s=Ir;if(s&&t){var c=Me(s).hoistableStyles,u=Br(t);n=n||"default";var g=c.get(u);if(!g){var E={loading:0,preload:null};if(g=s.querySelector(il(u)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(u))&&ad(t,a);var I=g=s.createElement("link");Pe(I),Pn(I,"link",t),I._p=new Promise(function(K,ot){I.onload=K,I.onerror=ot}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Xc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:E},c.set(u,g)}}}function Eb(t,n){va.X(t,n);var a=Ir;if(a&&t){var s=Me(a).hoistableScripts,c=Fr(t),u=s.get(c);u||(u=a.querySelector(al(c)),u||(t=O({src:t,async:!0},n),(n=Ti.get(c))&&sd(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Tb(t,n){va.M(t,n);var a=Ir;if(a&&t){var s=Me(a).hoistableScripts,c=Fr(t),u=s.get(c);u||(u=a.querySelector(al(c)),u||(t=O({src:t,async:!0,type:"module"},n),(n=Ti.get(c))&&sd(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Fg(t,n,a,s){var c=(c=At.current)?nl(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=Me(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var u=Me(c).hoistableStyles,g=u.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=c.querySelector(il(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Ti.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,u)),Ab(c,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=Me(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+gi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function Hg(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Ab(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=sa.bind(null,n),Pn(n,"link",a),Pe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+gi(t)+'"]'}function al(t){return"script[async]"+t}function Gg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(s)return n.instance=s,Pe(s),s;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Pe(s),Pn(s,"style",c),Xc(s,a.precedence,t),n.instance=s;case"stylesheet":c=Br(a.href);var u=t.querySelector(il(c));if(u)return n.state.loading|=4,n.instance=u,Pe(u),u;s=Hg(a),(c=Ti.get(c))&&ad(s,c),u=(t.ownerDocument||t).createElement("link"),Pe(u);var g=u;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Pn(u,"link",s),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Fr(a.src),(c=t.querySelector(al(u)))?(n.instance=c,Pe(c),c):(s=a,(c=Ti.get(u))&&(s=O({},a),sd(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Pe(c),Pn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Xc(s,a.precedence,t));return n.instance}function Xc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,u=c,g=0;g<s.length;g++){var E=s[g];if(E.dataset.precedence===n)u=E;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var kc=null;function Vg(t,n,a){if(kc===null){var s=new Map,c=kc=new Map;c.set(a,s)}else c=kc,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Le]||u[Pt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var E=s.get(g);E?E.push(u):s.set(g,[u])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Rb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function kg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function qg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Yg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=qg(n),t.suspenseyImages.push(n)),t=Db.bind(t),n.decode().then(t,t))}function Cb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Br(s.href),u=n.querySelector(il(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Pe(u);return}u=n.ownerDocument||n,s=Hg(s),(c=Ti.get(c))&&ad(s,c),u=u.createElement("link"),Pe(u);var g=u;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Pn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function wb(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*Wy());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Wg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Wg(this)}function Db(){this.imgCount--,Wg(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(Ub,t),Yc=null,sl.call(t))}function Ub(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var s=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var g=c[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}c=n.instance,g=c.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,c),a.set(g,c),this.count++,s=sl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:at,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Nb(t,n,a,s,c,u,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function jg(t,n,a,s,c,u,g,E,I,K,ot,vt){return t=new Nb(t,n,a,g,I,K,ot,vt,E),n=1,u===!0&&(n|=24),u=Zn(3,null,null,n),t.current=u,u.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Tf(u),t}function Zg(t){return t?(t=hr,t):hr}function Kg(t,n,a,s,c,u){c=Zg(c),s.context===null?s.context=c:s.pendingContext=c,s=qa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ya(t,s,n),a!==null&&($n(a,t,n),zo(a,t,n))}function Qg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Qg(t,n),(t=t.alternate)&&Qg(t,n)}function Jg(t){if(t.tag===13||t.tag===31){var n=As(t,67108864);n!==null&&$n(n,t,67108864),od(t,67108864)}}function $g(t){if(t.tag===13||t.tag===31){var n=ci();n=J(n);var a=As(t,n);a!==null&&$n(a,t,n),od(t,n)}}var Gr=!0;function Lb(t,n,a,s){var c=Tt.T;Tt.T=null;var u=Wt.p;try{Wt.p=2,ld(t,n,a,s)}finally{Wt.p=u,Tt.T=c}}function Ob(t,n,a,s){var c=Tt.T;Tt.T=null;var u=Wt.p;try{Wt.p=8,ld(t,n,a,s)}finally{Wt.p=u,Tt.T=c}}function ld(t,n,a,s){if(Gr){var c=cd(s);if(c===null)Xh(t,n,s,jc,a),e_(t,s);else if(zb(c,t,n,a,s))s.stopPropagation();else if(e_(t,s),n&4&&-1<Pb.indexOf(t)){for(;c!==null;){var u=te(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=xi(u.pendingLanes);if(g!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-Gn(g);E.entanglements[1]|=I,g&=~I}Ji(u),(Fe&6)===0&&(Lc=H()+500,Jo(0))}}break;case 31:case 13:E=As(u,2),E!==null&&$n(E,u,2),zc(),od(u,2)}if(u=cd(s),u===null&&Xh(t,n,s,jc,a),u===c)break;c=u}c!==null&&s.stopPropagation()}else Xh(t,n,s,null,a)}}function cd(t){return t=Wu(t),ud(t)}var jc=null;function ud(t){if(jc=null,t=Ue(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function t_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case zt:return 2;case It:return 8;case Ct:case bt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var fd=!1,as=null,ss=null,rs=null,rl=new Map,ol=new Map,os=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function e_(t,n){switch(t){case"focusin":case"focusout":as=null;break;case"dragenter":case"dragleave":ss=null;break;case"mouseover":case"mouseout":rs=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,s,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=te(n),n!==null&&Jg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function zb(t,n,a,s,c){switch(n){case"focusin":return as=ll(as,t,n,a,s,c),!0;case"dragenter":return ss=ll(ss,t,n,a,s,c),!0;case"mouseover":return rs=ll(rs,t,n,a,s,c),!0;case"pointerover":var u=c.pointerId;return rl.set(u,ll(rl.get(u)||null,t,n,a,s,c)),!0;case"gotpointercapture":return u=c.pointerId,ol.set(u,ll(ol.get(u)||null,t,n,a,s,c)),!0}return!1}function n_(t){var n=Ue(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,et(t.priority,function(){$g(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,et(t.priority,function(){$g(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yu=s,a.target.dispatchEvent(s),Yu=null}else return n=te(a),n!==null&&Jg(n),t.blockedOn=a,!1;n.shift()}return!0}function i_(t,n,a){Zc(t)&&a.delete(n)}function Ib(){fd=!1,as!==null&&Zc(as)&&(as=null),ss!==null&&Zc(ss)&&(ss=null),rs!==null&&Zc(rs)&&(rs=null),rl.forEach(i_),ol.forEach(i_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ib)))}var Qc=null;function a_(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var u=te(a);u!==null&&(t.splice(n,3),n-=3,Yf(u,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Vr(t){function n(I){return Kc(I,t)}as!==null&&Kc(as,t),ss!==null&&Kc(ss,t),rs!==null&&Kc(rs,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<os.length;a++){var s=os[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<os.length&&(a=os[0],a.blockedOn===null);)n_(a),a.blockedOn===null&&os.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],u=a[s+1],g=c[Vt]||null;if(typeof u=="function")g||a_(a);else if(g){var E=null;if(u&&u.hasAttribute("formAction")){if(c=u,g=u[Vt]||null)E=g.formAction;else if(ud(c)!==null)continue}else E=g.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),a_(a)}}}function s_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hd(t){this._internalRoot=t}Jc.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ci();Kg(a,s,t,n,null,null)},Jc.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Kg(t.current,2,null,t,null,null),zc(),n[kt]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=dt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<os.length&&n!==0&&n<os[a].priority;a++);os.splice(a,0,t),a===0&&n_(t)}};var r_=e.version;if(r_!=="19.3.1")throw Error(r(527,r_,"19.3.1"));Wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Bb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{Ne=$c.inject(Bb),tn=$c}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=Z0,u=K0,g=Q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=jg(t,1,!1,null,null,a,s,null,c,u,g,s_),t[kt]=n.current,Vh(t),new hd(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",u=Z0,g=K0,E=Q0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=jg(t,1,!0,n,a??null,s,c,I,u,g,E,s_),n.context=Zg(null),a=n.current,s=ci(),s=J(s),c=qa(s),c.callback=null,Ya(a,c,s),a=s,n.current.lanes=a,Ms(n,a),Ji(n),t[kt]=n.current,Vh(t),new Jc(n)},cl.version="19.3.1",cl}var p_;function Wb(){if(p_)return pd.exports;p_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=Yb(),pd.exports}var jb=Wb();const m_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(b=>b(e,S))}},l=()=>e,d={setState:r,getState:l,getInitialState:()=>x,subscribe:p=>(i.add(p),()=>i.delete(p))},x=e=o(r,l,d);return d},Zb=(o=>o?m_(o):m_),Kb=o=>o;function Qb(o,e=Kb){const i=j.useSyncExternalStore(o.subscribe,j.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return j.useDebugValue(i),i}const x_=o=>{const e=Zb(o),i=r=>Qb(e,r);return Object.assign(i,e),i},Jb=(o=>o?x_(o):x_),ao=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),$b={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...ao("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...ao("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...ao("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Mv="jkai020.studio.v1";function tM(){try{const o=JSON.parse(localStorage.getItem(Mv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone($b)}const eM=Jb(o=>({project:tM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Mv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Xp="181",so={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nM=0,g_=1,iM=2,Ev=1,aM=2,Ra=3,vs=0,ni=1,Ca=2,Ua=0,ro=1,__=2,v_=3,S_=4,sM=5,Qs=100,rM=101,oM=102,lM=103,cM=104,uM=200,fM=201,hM=202,dM=203,Qd=204,Jd=205,pM=206,mM=207,xM=208,gM=209,_M=210,vM=211,SM=212,yM=213,bM=214,$d=0,tp=1,ep=2,lo=3,np=4,ip=5,ap=6,sp=7,Tv=0,MM=1,EM=2,_s=0,TM=1,AM=2,RM=3,CM=4,wM=5,DM=6,UM=7,Av=300,co=301,uo=302,rp=303,op=304,Iu=306,lp=1e3,wa=1001,cp=1002,pi=1003,NM=1004,tu=1005,wi=1006,_d=1007,$s=1008,na=1009,Rv=1010,Cv=1011,Sl=1012,kp=1013,tr=1014,Da=1015,po=1016,qp=1017,Yp=1018,yl=1020,wv=35902,Dv=35899,Uv=1021,Nv=1022,Hi=1023,bl=1026,Ml=1027,Lv=1028,Wp=1029,jp=1030,Zp=1031,Kp=1033,Mu=33776,Eu=33777,Tu=33778,Au=33779,up=35840,fp=35841,hp=35842,dp=35843,pp=36196,mp=37492,xp=37496,gp=37808,_p=37809,vp=37810,Sp=37811,yp=37812,bp=37813,Mp=37814,Ep=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,Pp=36284,zp=36285,Ip=36286,LM=3200,OM=3201,Ov=0,PM=1,xs="",Ri="srgb",fo="srgb-linear",Du="linear",Ye="srgb",Xr=7680,y_=519,zM=512,IM=513,BM=514,Pv=515,FM=516,HM=517,GM=518,VM=519,b_=35044,M_="300 es",ta=2e3,Uu=2001;function zv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function XM(){const o=Nu("canvas");return o.style.display="block",o}const E_={};function T_(...o){const e="THREE."+o.shift();console.log(e,...o)}function de(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function El(...o){const e=o.join(" ");e in E_||(E_[e]=!0,de(...o))}function kM(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class ir{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=Math.PI/180,Bp=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function qM(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function ul(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const YM={DEG2RAD:Ru};class me{constructor(e=0,i=0){me.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class er{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let x=r[l+0],p=r[l+1],v=r[l+2],m=r[l+3],S=f[h+0],b=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=b,e[i+2]=T,e[i+3]=A;return}if(m!==A||x!==S||p!==b||v!==T){let y=x*S+p*b+v*T+m*A;y<0&&(S=-S,b=-b,T=-T,A=-A,y=-y);let _=1-d;if(y<.9995){const P=Math.acos(y),N=Math.sin(P);_=Math.sin(_*P)/N,d=Math.sin(d*P)/N,x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d}else{x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d;const P=1/Math.sqrt(x*x+p*p+v*v+m*m);x*=P,p*=P,v*=P,m*=P}}e[i]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],x=r[l+1],p=r[l+2],v=r[l+3],m=f[h],S=f[h+1],b=f[h+2],T=f[h+3];return e[i]=d*T+v*m+x*b-p*S,e[i+1]=x*T+v*S+p*m-d*b,e[i+2]=p*T+v*b+d*S-x*m,e[i+3]=v*T-d*m-x*S-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,p=d(r/2),v=d(l/2),m=d(f/2),S=x(r/2),b=x(l/2),T=x(f/2);switch(h){case"XYZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"YXZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"ZXY":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"ZYX":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"YZX":this._x=S*v*m+p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m-S*b*T;break;case"XZY":this._x=S*v*m-p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m+S*b*T;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],x=i[9],p=i[2],v=i[6],m=i[10],S=r+d+m;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(v-x)*b,this._y=(f-p)*b,this._z=(h-l)*b}else if(r>d&&r>m){const b=2*Math.sqrt(1+r-d-m);this._w=(v-x)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(f+p)/b}else if(d>m){const b=2*Math.sqrt(1+d-r-m);this._w=(f-p)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(x+v)/b}else{const b=2*Math.sqrt(1+m-r-d);this._w=(h-l)/b,this._x=(f+p)/b,this._y=(x+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,x=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+l*p-f*x,this._y=l*v+h*x+f*d-r*p,this._z=f*v+h*p+r*x-l*d,this._w=h*v-r*d-l*x-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,l=-l,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);x=Math.sin(x*p)/v,i=Math.sin(i*p)/v,this._x=this._x*x+r*i,this._y=this._y*x+l*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+l*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,r=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(A_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(A_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,x=e.w,p=2*(h*l-d*r),v=2*(d*i-f*l),m=2*(f*r-h*i);return this.x=i+x*p+h*m-d*v,this.y=r+x*v+d*p-f*m,this.z=l+x*m+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=l*x-f*d,this.y=f*h-r*x,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new lt,A_=new er;class _e{constructor(e,i,r,l,f,h,d,x,p){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,x,p)}set(e,i,r,l,f,h,d,x,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=x,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],p=r[1],v=r[4],m=r[7],S=r[2],b=r[5],T=r[8],A=l[0],y=l[3],_=l[6],P=l[1],N=l[4],D=l[7],z=l[2],L=l[5],O=l[8];return f[0]=h*A+d*P+x*z,f[3]=h*y+d*N+x*L,f[6]=h*_+d*D+x*O,f[1]=p*A+v*P+m*z,f[4]=p*y+v*N+m*L,f[7]=p*_+v*D+m*O,f[2]=S*A+b*P+T*z,f[5]=S*y+b*N+T*L,f[8]=S*_+b*D+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*x+l*f*p-l*h*x}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=v*h-d*p,S=d*x-v*f,b=p*f-h*x,T=i*m+r*S+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(l*p-v*r)*A,e[2]=(d*r-l*h)*A,e[3]=S*A,e[4]=(v*i-l*x)*A,e[5]=(l*f-d*i)*A,e[6]=b*A,e[7]=(r*x-p*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const x=Math.cos(f),p=Math.sin(f);return this.set(r*x,r*p,-r*(x*h+p*d)+h+e,-l*p,l*x,-l*(-p*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new _e,R_=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C_=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WM(){const o={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(l.r=Na(l.r),l.g=Na(l.g),l.b=Na(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xs?Du:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return El("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return El("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[fo]:{primaries:e,whitePoint:r,transfer:Du,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),o}const ze=WM();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class jM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{kr===void 0&&(kr=Nu("canvas")),kr.width=e.width,kr.height=e.height;const l=kr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=kr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Na(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Na(i[r]/255)*255):i[r]=Na(i[r]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZM=0;class Qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(bd(l[h].image)):f.push(bd(l[h]))}else f=bd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let KM=0;const Md=new lt;class Wn extends ir{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=wa,l=wa,f=wi,h=$s,d=Hi,x=na,p=Wn.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KM++}),this.uuid=Tl(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=x,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case wa:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case wa:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Av;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const x=e.elements,p=x[0],v=x[4],m=x[8],S=x[1],b=x[5],T=x[9],A=x[2],y=x[6],_=x[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(b+1)/2,z=(_+1)/2,L=(v+S)/4,O=(m+A)/4,q=(T+y)/4;return N>D&&N>z?N<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(N),l=L/r,f=O/r):D>z?D<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),r=L/l,f=q/l):z<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),r=O/f,l=q/f),this.set(r,l,f,i),this}let P=Math.sqrt((y-T)*(y-T)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(y-T)/P,this.y=(m-A)/P,this.z=(S-v)/P,this.w=Math.acos((p+b+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QM extends ir{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const l={width:e,height:i,depth:r.depth},f=new Wn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends QM{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Iv extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JM extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,zi):zi.fromBufferAttribute(f,h),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),eu.copy(r.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),nu.subVectors(this.max,fl),qr.subVectors(e.a,fl),Yr.subVectors(e.b,fl),Wr.subVectors(e.c,fl),cs.subVectors(Yr,qr),us.subVectors(Wr,Yr),ks.subVectors(qr,Wr);let i=[0,-cs.z,cs.y,0,-us.z,us.y,0,-ks.z,ks.y,cs.z,0,-cs.x,us.z,0,-us.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return!Ed(i,qr,Yr,Wr,nu)||(i=[1,0,0,0,1,0,0,0,1],!Ed(i,qr,Yr,Wr,nu))?!1:(iu.crossVectors(cs,us),i=[iu.x,iu.y,iu.z],Ed(i,qr,Yr,Wr,nu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sa=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],zi=new lt,eu=new Al,qr=new lt,Yr=new lt,Wr=new lt,cs=new lt,us=new lt,ks=new lt,fl=new lt,nu=new lt,iu=new lt,qs=new lt;function Ed(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){qs.fromArray(o,f);const d=l.x*Math.abs(qs.x)+l.y*Math.abs(qs.y)+l.z*Math.abs(qs.z),x=e.dot(qs),p=i.dot(qs),v=r.dot(qs);if(Math.max(-Math.max(x,p,v),Math.min(x,p,v))>d)return!1}return!0}const $M=new Al,hl=new lt,Td=new lt;class Bu{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):$M.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(hl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Td)),this.expandByPoint(hl.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ya=new lt,Ad=new lt,au=new lt,fs=new lt,Rd=new lt,su=new lt,Cd=new lt;class Jp{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Ad.copy(e).add(i).multiplyScalar(.5),au.copy(i).sub(e).normalize(),fs.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(au),d=fs.dot(this.direction),x=-fs.dot(au),p=fs.lengthSq(),v=Math.abs(1-h*h);let m,S,b,T;if(v>0)if(m=h*x-d,S=h*d-x,T=f*v,m>=0)if(S>=-T)if(S<=T){const A=1/v;m*=A,S*=A,b=m*(m+h*S+2*d)+S*(h*m+S+2*x)+p}else S=f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S=-f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p):S<=T?(m=0,S=Math.min(Math.max(-f,-x),f),b=S*(S+2*x)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Ad).addScaledVector(au,S),b}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),l=ya.dot(ya)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,x;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,l=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,l=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,x=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,x=(e.min.z-S.z)*m),r>x||d>l)||((d>r||r!==r)&&(r=d),(x<l||l!==l)&&(l=x),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,l,f){Rd.subVectors(i,e),su.subVectors(r,e),Cd.crossVectors(Rd,su);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;fs.subVectors(this.origin,e);const x=d*this.direction.dot(su.crossVectors(fs,su));if(x<0)return null;const p=d*this.direction.dot(Rd.cross(fs));if(p<0||x+p>h)return null;const v=-d*fs.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,l,f,h,d,x,p,v,m,S,b,T,A,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,x,p,v,m,S,b,T,A,y)}set(e,i,r,l,f,h,d,x,p,v,m,S,b,T,A,y){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=f,_[5]=h,_[9]=d,_[13]=x,_[2]=p,_[6]=v,_[10]=m,_[14]=S,_[3]=b,_[7]=T,_[11]=A,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(l),p=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=-x*m,i[8]=p,i[1]=b+T*p,i[5]=S-A*p,i[9]=-d*x,i[2]=A-S*p,i[6]=T+b*p,i[10]=h*x}else if(e.order==="YXZ"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S+A*d,i[4]=T*d-b,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=b*d-T,i[6]=A+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+b*d,i[1]=b+T*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*p,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=T*p-b,i[8]=S*p+A,i[1]=x*m,i[5]=A*p+S,i[9]=b*p-T,i[2]=-p,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=A-S*m,i[8]=T*m+b,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=b*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=-m,i[8]=p*v,i[1]=S*m+A,i[5]=h*v,i[9]=b*m-T,i[2]=T*m-b,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tE,e,eE)}lookAt(e,i,r){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),hs.crossVectors(r,fi),hs.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),hs.crossVectors(r,fi)),hs.normalize(),ru.crossVectors(fi,hs),l[0]=hs.x,l[4]=ru.x,l[8]=fi.x,l[1]=hs.y,l[5]=ru.y,l[9]=fi.y,l[2]=hs.z,l[6]=ru.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],p=r[12],v=r[1],m=r[5],S=r[9],b=r[13],T=r[2],A=r[6],y=r[10],_=r[14],P=r[3],N=r[7],D=r[11],z=r[15],L=l[0],O=l[4],q=l[8],C=l[12],R=l[1],G=l[5],k=l[9],ct=l[13],xt=l[2],at=l[6],Y=l[10],rt=l[14],tt=l[3],yt=l[7],St=l[11],Lt=l[15];return f[0]=h*L+d*R+x*xt+p*tt,f[4]=h*O+d*G+x*at+p*yt,f[8]=h*q+d*k+x*Y+p*St,f[12]=h*C+d*ct+x*rt+p*Lt,f[1]=v*L+m*R+S*xt+b*tt,f[5]=v*O+m*G+S*at+b*yt,f[9]=v*q+m*k+S*Y+b*St,f[13]=v*C+m*ct+S*rt+b*Lt,f[2]=T*L+A*R+y*xt+_*tt,f[6]=T*O+A*G+y*at+_*yt,f[10]=T*q+A*k+y*Y+_*St,f[14]=T*C+A*ct+y*rt+_*Lt,f[3]=P*L+N*R+D*xt+z*tt,f[7]=P*O+N*G+D*at+z*yt,f[11]=P*q+N*k+D*Y+z*St,f[15]=P*C+N*ct+D*rt+z*Lt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],x=e[9],p=e[13],v=e[2],m=e[6],S=e[10],b=e[14],T=e[3],A=e[7],y=e[11],_=e[15];return T*(+f*x*m-l*p*m-f*d*S+r*p*S+l*d*b-r*x*b)+A*(+i*x*b-i*p*S+f*h*S-l*h*b+l*p*v-f*x*v)+y*(+i*p*m-i*d*b-f*h*m+r*h*b+f*d*v-r*p*v)+_*(-l*d*v-i*x*m+i*d*S+l*h*m-r*h*S+r*x*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=e[9],S=e[10],b=e[11],T=e[12],A=e[13],y=e[14],_=e[15],P=m*y*p-A*S*p+A*x*b-d*y*b-m*x*_+d*S*_,N=T*S*p-v*y*p-T*x*b+h*y*b+v*x*_-h*S*_,D=v*A*p-T*m*p+T*d*b-h*A*b-v*d*_+h*m*_,z=T*m*x-v*A*x-T*d*S+h*A*S+v*d*y-h*m*y,L=i*P+r*N+l*D+f*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=P*O,e[1]=(A*S*f-m*y*f-A*l*b+r*y*b+m*l*_-r*S*_)*O,e[2]=(d*y*f-A*x*f+A*l*p-r*y*p-d*l*_+r*x*_)*O,e[3]=(m*x*f-d*S*f-m*l*p+r*S*p+d*l*b-r*x*b)*O,e[4]=N*O,e[5]=(v*y*f-T*S*f+T*l*b-i*y*b-v*l*_+i*S*_)*O,e[6]=(T*x*f-h*y*f-T*l*p+i*y*p+h*l*_-i*x*_)*O,e[7]=(h*S*f-v*x*f+v*l*p-i*S*p-h*l*b+i*x*b)*O,e[8]=D*O,e[9]=(T*m*f-v*A*f-T*r*b+i*A*b+v*r*_-i*m*_)*O,e[10]=(h*A*f-T*d*f+T*r*p-i*A*p-h*r*_+i*d*_)*O,e[11]=(v*d*f-h*m*f-v*r*p+i*m*p+h*r*b-i*d*b)*O,e[12]=z*O,e[13]=(v*A*l-T*m*l+T*r*S-i*A*S-v*r*y+i*m*y)*O,e[14]=(T*d*l-h*A*l-T*r*x+i*A*x+h*r*y-i*d*y)*O,e[15]=(h*m*l-v*d*l+v*r*x-i*m*x-h*r*S+i*d*S)*O,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-l*x,p*x+l*d,0,p*d+l*x,v*d+r,v*x-l*h,0,p*x-l*d,v*x+l*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,p=f+f,v=h+h,m=d+d,S=f*p,b=f*v,T=f*m,A=h*v,y=h*m,_=d*m,P=x*p,N=x*v,D=x*m,z=r.x,L=r.y,O=r.z;return l[0]=(1-(A+_))*z,l[1]=(b+D)*z,l[2]=(T-N)*z,l[3]=0,l[4]=(b-D)*L,l[5]=(1-(S+_))*L,l[6]=(y+P)*L,l[7]=0,l[8]=(T+N)*O,l[9]=(y-P)*O,l[10]=(1-(S+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=jr.set(l[0],l[1],l[2]).length();const h=jr.set(l[4],l[5],l[6]).length(),d=jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ii.copy(this);const p=1/f,v=1/h,m=1/d;return Ii.elements[0]*=p,Ii.elements[1]*=p,Ii.elements[2]*=p,Ii.elements[4]*=v,Ii.elements[5]*=v,Ii.elements[6]*=v,Ii.elements[8]*=m,Ii.elements[9]*=m,Ii.elements[10]*=m,i.setFromRotationMatrix(Ii),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=ta,x=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-l),S=(i+e)/(i-e),b=(r+l)/(r-l);let T,A;if(x)T=f/(h-f),A=h*f/(h-f);else if(d===ta)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Uu)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=ta,x=!1){const p=this.elements,v=2/(i-e),m=2/(r-l),S=-(i+e)/(i-e),b=-(r+l)/(r-l);let T,A;if(x)T=1/(h-f),A=h/(h-f);else if(d===ta)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Uu)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const jr=new lt,Ii=new on,tE=new lt(0,0,0),eE=new lt(1,1,1),hs=new lt,ru=new lt,fi=new lt,w_=new on,D_=new er;class ia{constructor(e=0,i=0,r=0,l=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],x=l[1],p=l[5],v=l[9],m=l[2],S=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(x,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return w_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return D_.setFromEuler(this),this.setFromQuaternion(D_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nE=0;const U_=new lt,Zr=new er,ba=new on,ou=new lt,dl=new lt,iE=new lt,aE=new er,N_=new lt(1,0,0),L_=new lt(0,1,0),O_=new lt(0,0,1),P_={type:"added"},sE={type:"removed"},Kr={type:"childadded",child:null},wd={type:"childremoved",child:null};class wn extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new lt,i=new ia,r=new er,l=new lt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new _e}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(N_,e)}rotateY(e){return this.rotateOnAxis(L_,e)}rotateZ(e){return this.rotateOnAxis(O_,e)}translateOnAxis(e,i){return U_.copy(e).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(N_,e)}translateY(e){return this.translateOnAxis(L_,e)}translateZ(e){return this.translateOnAxis(O_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ou.copy(e):ou.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(dl,ou,this.up):ba.lookAt(ou,dl,this.up),this.quaternion.setFromRotationMatrix(ba),l&&(ba.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(ba),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sE),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,iE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,aE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let p=0,v=x.length;p<v;p++){const m=x[p];f(e.shapes,m)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,p=this.material.length;x<p;x++)d.push(f(e.materials,this.material[x]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];l.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),b=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const x=[];for(const p in d){const v=d[p];delete v.metadata,x.push(v)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}wn.DEFAULT_UP=new lt(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new lt,Ma=new lt,Dd=new lt,Ea=new lt,Qr=new lt,Jr=new lt,z_=new lt,Ud=new lt,Nd=new lt,Ld=new lt,Od=new rn,Pd=new rn,zd=new rn;class Fi{constructor(e=new lt,i=new lt,r=new lt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Bi.subVectors(e,i),l.cross(Bi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Bi.subVectors(l,i),Ma.subVectors(r,i),Dd.subVectors(e,i);const h=Bi.dot(Bi),d=Bi.dot(Ma),x=Bi.dot(Dd),p=Ma.dot(Ma),v=Ma.dot(Dd),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,b=(p*x-d*v)*S,T=(h*v-d*x)*S;return f.set(1-b-T,T,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,r,l,f,h,d,x){return this.getBarycoord(e,i,r,l,Ea)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,Ea.x),x.addScaledVector(h,Ea.y),x.addScaledVector(d,Ea.z),x)}static getInterpolatedAttribute(e,i,r,l,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,l){return Bi.subVectors(r,i),Ma.subVectors(e,i),Bi.cross(Ma).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Bi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Fi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Fi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Qr.subVectors(l,r),Jr.subVectors(f,r),Ud.subVectors(e,r);const x=Qr.dot(Ud),p=Jr.dot(Ud);if(x<=0&&p<=0)return i.copy(r);Nd.subVectors(e,l);const v=Qr.dot(Nd),m=Jr.dot(Nd);if(v>=0&&m<=v)return i.copy(l);const S=x*m-v*p;if(S<=0&&x>=0&&v<=0)return h=x/(x-v),i.copy(r).addScaledVector(Qr,h);Ld.subVectors(e,f);const b=Qr.dot(Ld),T=Jr.dot(Ld);if(T>=0&&b<=T)return i.copy(f);const A=b*p-x*T;if(A<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(Jr,d);const y=v*T-b*m;if(y<=0&&m-v>=0&&b-T>=0)return z_.subVectors(f,l),d=(m-v)/(m-v+(b-T)),i.copy(l).addScaledVector(z_,d);const _=1/(y+A+S);return h=A*_,d=S*_,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class De{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=qM(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(e,i=Ri){function r(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ri){const r=Fv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return ze.workingToColorSpace(Hn.copy(this),e),Math.round(Re(Hn.r*255,0,255))*65536+Math.round(Re(Hn.g*255,0,255))*256+Math.round(Re(Hn.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let x,p;const v=(d+h)/2;if(d===h)x=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:x=(l-f)/m+(l<f?6:0);break;case l:x=(f-r)/m+2;break;case f:x=(r-l)/m+4;break}x/=6}return e.h=x,e.s=p,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ri){ze.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==Ri?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+i,ds.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ds),e.getHSL(lu);const r=vd(ds.h,lu.h,i),l=vd(ds.s,lu.s,i),f=vd(ds.l,lu.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new De;De.NAMES=Fv;let rE=0;class mo extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=ro,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(r.blending=this.blending),this.side!==vs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qd&&(r.blendSrc=this.blendSrc),this.blendDst!==Jd&&(r.blendDst=this.blendDst),this.blendEquation!==Qs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==y_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hv extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Tv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new lt,cu=new me;let oE=0;class ea{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=b_,this.updateRanges=[],this.gpuType=Da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ul(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ti(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ul(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ul(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ul(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ul(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array),f=ti(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==b_&&(e.usage=this.usage),e}}class Gv extends ea{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Vv extends ea{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class _n extends ea{constructor(e,i,r){super(new Float32Array(e),i,r)}}let lE=0;const Ai=new on,Bd=new wn,$r=new lt,hi=new Al,pl=new Al,Cn=new lt;class mi extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new _e().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,r){return Ai.makeTranslation(e,i,r),this.applyMatrix4(Ai),this}scale(e,i,r){return Ai.makeScale(e,i,r),this.applyMatrix4(Ai),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new _n(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(hi.min,pl.min),hi.expandByPoint(Cn),Cn.addVectors(hi.max,pl.max),hi.expandByPoint(Cn)):(hi.expandByPoint(pl.min),hi.expandByPoint(pl.max))}hi.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)Cn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Cn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Cn.fromBufferAttribute(d,p),x&&($r.fromBufferAttribute(e,p),Cn.add($r)),l=Math.max(l,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let q=0;q<r.count;q++)d[q]=new lt,x[q]=new lt;const p=new lt,v=new lt,m=new lt,S=new me,b=new me,T=new me,A=new lt,y=new lt;function _(q,C,R){p.fromBufferAttribute(r,q),v.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,q),b.fromBufferAttribute(f,C),T.fromBufferAttribute(f,R),v.sub(p),m.sub(p),b.sub(S),T.sub(S);const G=1/(b.x*T.y-T.x*b.y);isFinite(G)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(G),y.copy(m).multiplyScalar(b.x).addScaledVector(v,-T.x).multiplyScalar(G),d[q].add(A),d[C].add(A),d[R].add(A),x[q].add(y),x[C].add(y),x[R].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let q=0,C=P.length;q<C;++q){const R=P[q],G=R.start,k=R.count;for(let ct=G,xt=G+k;ct<xt;ct+=3)_(e.getX(ct+0),e.getX(ct+1),e.getX(ct+2))}const N=new lt,D=new lt,z=new lt,L=new lt;function O(q){z.fromBufferAttribute(l,q),L.copy(z);const C=d[q];N.copy(C),N.sub(z.multiplyScalar(z.dot(C))).normalize(),D.crossVectors(L,C);const G=D.dot(x[q])<0?-1:1;h.setXYZW(q,N.x,N.y,N.z,G)}for(let q=0,C=P.length;q<C;++q){const R=P[q],G=R.start,k=R.count;for(let ct=G,xt=G+k;ct<xt;ct+=3)O(e.getX(ct+0)),O(e.getX(ct+1)),O(e.getX(ct+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const l=new lt,f=new lt,h=new lt,d=new lt,x=new lt,p=new lt,v=new lt,m=new lt;if(e)for(let S=0,b=e.count;S<b;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),d.add(v),x.add(v),p.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,x.x,x.y,x.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,b=i.count;S<b;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Cn.fromBufferAttribute(e,i),Cn.normalize(),e.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(d,x){const p=d.array,v=d.itemSize,m=d.normalized,S=new p.constructor(x.length*v);let b=0,T=0;for(let A=0,y=x.length;A<y;A++){d.isInterleavedBufferAttribute?b=x[A]*d.data.stride+d.offset:b=x[A]*v;for(let _=0;_<v;_++)S[T++]=p[b++]}return new ea(S,v,m)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new mi,r=this.index.array,l=this.attributes;for(const d in l){const x=l[d],p=e(x,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const x=[],p=f[d];for(let v=0,m=p.length;v<m;v++){const S=p[v],b=e(S,r);x.push(b)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const p in x)x[p]!==void 0&&(e[p]=x[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const p=r[x];e.data.attributes[x]=p.toJSON(e.data)}const l={};let f=!1;for(const x in this.morphAttributes){const p=this.morphAttributes[x],v=[];for(let m=0,S=p.length;m<S;m++){const b=p[m];v.push(b.toJSON(e.data))}v.length>0&&(l[x]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let S=0,b=m.length;S<b;S++)v.push(m[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I_=new on,Ys=new Jp,uu=new Bu,B_=new lt,fu=new lt,hu=new lt,du=new lt,Fd=new lt,pu=new lt,F_=new lt,mu=new lt;class La extends wn{constructor(e=new mi,i=new Hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){pu.set(0,0,0);for(let x=0,p=f.length;x<p;x++){const v=d[x],m=f[x];v!==0&&(Fd.fromBufferAttribute(m,e),h?pu.addScaledVector(Fd,v):pu.addScaledVector(Fd.sub(i),v))}i.add(pu)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uu.copy(r.boundingSphere),uu.applyMatrix4(f),Ys.copy(e.ray).recast(e.near),!(uu.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(uu,B_)===null||Ys.origin.distanceToSquared(B_)>(e.far-e.near)**2))&&(I_.copy(f).invert(),Ys.copy(e.ray).applyMatrix4(I_),!(r.boundingBox!==null&&Ys.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ys)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,b=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],P=Math.max(y.start,b.start),N=Math.min(d.count,Math.min(y.start+y.count,b.start+b.count));for(let D=P,z=N;D<z;D+=3){const L=d.getX(D),O=d.getX(D+1),q=d.getX(D+2);l=xu(this,_,e,r,p,v,m,L,O,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),A=Math.min(d.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const P=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);l=xu(this,h,e,r,p,v,m,P,N,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],P=Math.max(y.start,b.start),N=Math.min(x.count,Math.min(y.start+y.count,b.start+b.count));for(let D=P,z=N;D<z;D+=3){const L=D,O=D+1,q=D+2;l=xu(this,_,e,r,p,v,m,L,O,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),A=Math.min(x.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const P=y,N=y+1,D=y+2;l=xu(this,h,e,r,p,v,m,P,N,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function cE(o,e,i,r,l,f,h,d){let x;if(e.side===ni?x=r.intersectTriangle(h,f,l,!0,d):x=r.intersectTriangle(l,f,h,e.side===vs,d),x===null)return null;mu.copy(d),mu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(mu);return p<i.near||p>i.far?null:{distance:p,point:mu.clone(),object:o}}function xu(o,e,i,r,l,f,h,d,x,p){o.getVertexPosition(d,fu),o.getVertexPosition(x,hu),o.getVertexPosition(p,du);const v=cE(o,e,i,r,fu,hu,du,F_);if(v){const m=new lt;Fi.getBarycoord(F_,fu,hu,du,m),l&&(v.uv=Fi.getInterpolatedAttribute(l,d,x,p,m,new me)),f&&(v.uv1=Fi.getInterpolatedAttribute(f,d,x,p,m,new me)),h&&(v.normal=Fi.getInterpolatedAttribute(h,d,x,p,m,new lt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:x,c:p,normal:new lt,materialIndex:0};Fi.getNormal(fu,hu,du,S.normal),v.face=S,v.barycoord=m}return v}class xo extends mi{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const x=[],p=[],v=[],m=[];let S=0,b=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(x),this.setAttribute("position",new _n(p,3)),this.setAttribute("normal",new _n(v,3)),this.setAttribute("uv",new _n(m,2));function T(A,y,_,P,N,D,z,L,O,q,C){const R=D/O,G=z/q,k=D/2,ct=z/2,xt=L/2,at=O+1,Y=q+1;let rt=0,tt=0;const yt=new lt;for(let St=0;St<Y;St++){const Lt=St*G-ct;for(let se=0;se<at;se++){const ye=se*R-k;yt[A]=ye*P,yt[y]=Lt*N,yt[_]=xt,p.push(yt.x,yt.y,yt.z),yt[A]=0,yt[y]=0,yt[_]=L>0?1:-1,v.push(yt.x,yt.y,yt.z),m.push(se/O),m.push(1-St/q),rt+=1}}for(let St=0;St<q;St++)for(let Lt=0;Lt<O;Lt++){const se=S+Lt+at*St,ye=S+Lt+at*(St+1),B=S+(Lt+1)+at*(St+1),mt=S+(Lt+1)+at*St;x.push(se,ye,mt),x.push(ye,B,mt),tt+=6}d.addGroup(b,tt,C),b+=tt,S+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const r=ho(o[i]);for(const l in r)e[l]=r[l]}return e}function uE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const fE={clone:ho,merge:Yn};var hE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oa extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hE,this.fragmentShader=dE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=uE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class kv extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new lt,H_=new me,G_=new me;class Ci extends kv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,i){return this.getViewBounds(e,H_,G_),i.subVectors(G_,H_)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ru*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,p=h.fullHeight;f+=h.offsetX*l/x,i-=h.offsetY*r/p,l*=h.width/x,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class pE extends wn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ci(to,eo,e,i);l.layers=this.layers,this.add(l);const f=new Ci(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ci(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ci(to,eo,e,i);d.layers=this.layers,this.add(d);const x=new Ci(to,eo,e,i);x.layers=this.layers,this.add(x);const p=new Ci(to,eo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,x]=i;for(const p of i)this.remove(p);if(e===ta)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Uu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,p,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,x),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,S,b),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class qv extends Wn{constructor(e=[],i=co,r,l,f,h,d,x,p,v){super(e,i,r,l,f,h,d,x,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mE extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new qv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new xo(5,5,5),f=new Oa({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:Ua});f.uniforms.tEquirect.value=i;const h=new La(l,f),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=wi),new pE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class _l extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,x=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),_=this._getHandJoint(p,A);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=v.position.distanceTo(m.position),b=.02,T=.005;p.inputState.pinching&&S>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return d!==null&&(d.visible=l!==null),x!==null&&(x.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new _l;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class gE extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _E extends Wn{constructor(e=null,i=1,r=1,l,f,h,d,x,p=pi,v=pi,m,S){super(null,h,d,x,p,v,l,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gd=new lt,vE=new lt,SE=new _e;class ms{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Gd.subVectors(r,i).cross(vE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||SE.getNormalMatrix(e),l=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ws=new Bu,yE=new me(.5,.5),gu=new lt;class $p{constructor(e=new ms,i=new ms,r=new ms,l=new ms,f=new ms,h=new ms){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ta,r=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],p=f[3],v=f[4],m=f[5],S=f[6],b=f[7],T=f[8],A=f[9],y=f[10],_=f[11],P=f[12],N=f[13],D=f[14],z=f[15];if(l[0].setComponents(p-h,b-v,_-T,z-P).normalize(),l[1].setComponents(p+h,b+v,_+T,z+P).normalize(),l[2].setComponents(p+d,b+m,_+A,z+N).normalize(),l[3].setComponents(p-d,b-m,_-A,z-N).normalize(),r)l[4].setComponents(x,S,y,D).normalize(),l[5].setComponents(p-x,b-S,_-y,z-D).normalize();else if(l[4].setComponents(p-x,b-S,_-y,z-D).normalize(),i===ta)l[5].setComponents(p+x,b+S,_+y,z+D).normalize();else if(i===Uu)l[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);const i=yE.distanceTo(e.center);return Ws.radius=.7071067811865476+i,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(gu.x=l.normal.x>0?e.max.x:e.min.x,gu.y=l.normal.y>0?e.max.y:e.min.y,gu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yv extends mo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new lt,Ou=new lt,V_=new on,ml=new Jp,_u=new Bu,Vd=new lt,X_=new lt;class bE extends wn{constructor(e=new mi,i=new Yv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Lu.fromBufferAttribute(i,l-1),Ou.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new _n(r,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_u.copy(r.boundingSphere),_u.applyMatrix4(l),_u.radius+=f,e.ray.intersectsSphere(_u)===!1)return;V_.copy(l).invert(),ml.copy(e.ray).applyMatrix4(V_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,p=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const b=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=v.getX(A),P=v.getX(A+1),N=vu(this,e,ml,x,_,P,A);N&&i.push(N)}if(this.isLineLoop){const A=v.getX(T-1),y=v.getX(b),_=vu(this,e,ml,x,A,y,T-1);_&&i.push(_)}}else{const b=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=vu(this,e,ml,x,A,A+1,A);_&&i.push(_)}if(this.isLineLoop){const A=vu(this,e,ml,x,T-1,b,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function vu(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,l),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Vd,X_)>r)return;Vd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Vd);if(!(p<e.near||p>e.far))return{distance:p,point:X_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const k_=new lt,q_=new lt;class ME extends bE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)k_.fromBufferAttribute(i,l),q_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+k_.distanceTo(q_);e.setAttribute("lineDistance",new _n(r,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wv extends Wn{constructor(e,i,r=tr,l,f,h,d=pi,x=pi,p,v=bl,m=1){if(v!==bl&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,l,f,h,d,x,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jv extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pu extends mi{constructor(e=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],p=[],v=i/2,m=Math.PI/2*e,S=i,b=2*m+S,T=r*2+f,A=l+1,y=new lt,_=new lt;for(let P=0;P<=T;P++){let N=0,D=0,z=0,L=0;if(P<=r){const C=P/r,R=C*Math.PI/2;D=-v-e*Math.cos(R),z=e*Math.sin(R),L=-e*Math.cos(R),N=C*m}else if(P<=r+f){const C=(P-r)/f;D=-v+C*i,z=e,L=0,N=m+C*S}else{const C=(P-r-f)/r,R=C*Math.PI/2;D=v+e*Math.sin(R),z=e*Math.cos(R),L=e*Math.sin(R),N=m+S+C*m}const O=Math.max(0,Math.min(1,N/b));let q=0;P===0?q=.5/l:P===T&&(q=-.5/l);for(let C=0;C<=l;C++){const R=C/l,G=R*Math.PI*2,k=Math.sin(G),ct=Math.cos(G);_.x=-z*ct,_.y=D,_.z=z*k,d.push(_.x,_.y,_.z),y.set(-z*ct,L,z*k),y.normalize(),x.push(y.x,y.y,y.z),p.push(R+q,O)}if(P>0){const C=(P-1)*A;for(let R=0;R<l;R++){const G=C+R,k=C+R+1,ct=P*A+R,xt=P*A+R+1;h.push(G,k,ct),h.push(k,xt,ct)}}}this.setIndex(h),this.setAttribute("position",new _n(d,3)),this.setAttribute("normal",new _n(x,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zu extends mi{constructor(e=1,i=1,r=1,l=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const p=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],S=[],b=[];let T=0;const A=[],y=r/2;let _=0;P(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(S,3)),this.setAttribute("uv",new _n(b,2));function P(){const D=new lt,z=new lt;let L=0;const O=(i-e)/r;for(let q=0;q<=f;q++){const C=[],R=q/f,G=R*(i-e)+e;for(let k=0;k<=l;k++){const ct=k/l,xt=ct*x+d,at=Math.sin(xt),Y=Math.cos(xt);z.x=G*at,z.y=-R*r+y,z.z=G*Y,m.push(z.x,z.y,z.z),D.set(at,O,Y).normalize(),S.push(D.x,D.y,D.z),b.push(ct,1-R),C.push(T++)}A.push(C)}for(let q=0;q<l;q++)for(let C=0;C<f;C++){const R=A[C][q],G=A[C+1][q],k=A[C+1][q+1],ct=A[C][q+1];(e>0||C!==0)&&(v.push(R,G,ct),L+=3),(i>0||C!==f-1)&&(v.push(G,k,ct),L+=3)}p.addGroup(_,L,0),_+=L}function N(D){const z=T,L=new me,O=new lt;let q=0;const C=D===!0?e:i,R=D===!0?1:-1;for(let k=1;k<=l;k++)m.push(0,y*R,0),S.push(0,R,0),b.push(.5,.5),T++;const G=T;for(let k=0;k<=l;k++){const xt=k/l*x+d,at=Math.cos(xt),Y=Math.sin(xt);O.x=C*Y,O.y=y*R,O.z=C*at,m.push(O.x,O.y,O.z),S.push(0,R,0),L.x=at*.5+.5,L.y=Y*.5*R+.5,b.push(L.x,L.y),T++}for(let k=0;k<l;k++){const ct=z+k,xt=G+k;D===!0?v.push(xt,xt+1,ct):v.push(xt+1,xt,ct),q+=3}p.addGroup(_,q,D===!0?1:2),_+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends mi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(l),p=d+1,v=x+1,m=e/d,S=i/x,b=[],T=[],A=[],y=[];for(let _=0;_<v;_++){const P=_*S-h;for(let N=0;N<p;N++){const D=N*m-f;T.push(D,-P,0),A.push(0,0,1),y.push(N/d),y.push(1-_/x)}}for(let _=0;_<x;_++)for(let P=0;P<d;P++){const N=P+p*_,D=P+p*(_+1),z=P+1+p*(_+1),L=P+1+p*_;b.push(N,D,L),b.push(D,z,L)}this.setIndex(b),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(A,3)),this.setAttribute("uv",new _n(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends mi{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let p=0;const v=[],m=new lt,S=new lt,b=[],T=[],A=[],y=[];for(let _=0;_<=r;_++){const P=[],N=_/r;let D=0;_===0&&h===0?D=.5/i:_===r&&x===Math.PI&&(D=-.5/i);for(let z=0;z<=i;z++){const L=z/i;m.x=-e*Math.cos(l+L*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(l+L*f)*Math.sin(h+N*d),T.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),y.push(L+D,1-N),P.push(p++)}v.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const N=v[_][P+1],D=v[_][P],z=v[_+1][P],L=v[_+1][P+1];(_!==0||h>0)&&b.push(N,D,L),(_!==r-1||x<Math.PI)&&b.push(D,z,L)}this.setIndex(b),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(A,3)),this.setAttribute("uv",new _n(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class EE extends mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ov,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TE extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AE extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zv extends wn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class RE extends Zv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Xd=new on,Y_=new lt,W_=new lt;class CE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=na,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $p,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Y_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Y_),W_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(W_),i.updateMatrixWorld(),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kv extends kv{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,x=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,x=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class wE extends CE{constructor(){super(new Kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class DE extends Zv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new wE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class UE extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class j_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Re(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NE extends ME{constructor(e=10,i=10,r=4473924,l=8947848){r=new De(r),l=new De(l);const f=i/2,h=e/i,d=e/2,x=[],p=[];for(let S=0,b=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const A=S===f?r:l;A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3}const v=new mi;v.setAttribute("position",new _n(x,3)),v.setAttribute("color",new _n(p,3));const m=new Yv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class LE extends ir{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){de("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Z_(o,e,i,r){const l=OE(r);switch(i){case Uv:return o*e;case Lv:return o*e/l.components*l.byteLength;case Wp:return o*e/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case Zp:return o*e*2/l.components*l.byteLength;case Nv:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case Kp:return o*e*4/l.components*l.byteLength;case Mu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case up:case hp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OE(o){switch(o){case na:case Rv:return{byteLength:1,components:1};case Sl:case Cv:case po:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case tr:case kp:case Da:return{byteLength:4,components:1};case wv:case Dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);function Qv(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function PE(o){const e=new WeakMap;function i(d,x){const p=d.array,v=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,p,v),d.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,x,p){const v=x.array,m=x.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((b,T)=>b.start-T.start);let S=0;for(let b=1;b<m.length;b++){const T=m[S],A=m[b];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let b=0,T=m.length;b<T;b++){const A=m[b];o.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,x));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,x),p.version=d.version}}return{get:l,remove:f,update:h}}var zE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IE=`#ifdef USE_ALPHAHASH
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
#endif`,BE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VE=`#ifdef USE_AOMAP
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
#endif`,XE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kE=`#ifdef USE_BATCHING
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
#endif`,qE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZE=`#ifdef USE_IRIDESCENCE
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
#endif`,KE=`#ifdef USE_BUMPMAP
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s3=`#define PI 3.141592653589793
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
} // validated`,r3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o3=`vec3 transformedNormal = objectNormal;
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
#endif`,l3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h3="gl_FragColor = linearToOutputTexel( gl_FragColor );",d3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p3=`#ifdef USE_ENVMAP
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
#endif`,m3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,x3=`#ifdef USE_ENVMAP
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
#endif`,g3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_3=`#ifdef USE_ENVMAP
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
#endif`,v3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M3=`#ifdef USE_GRADIENTMAP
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
}`,E3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R3=`uniform bool receiveShadow;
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
#endif`,C3=`#ifdef USE_ENVMAP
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
#endif`,w3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L3=`PhysicalMaterial material;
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
#endif`,O3=`uniform sampler2D dfgLUT;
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
}`,P3=`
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
#endif`,z3=`#if defined( RE_IndirectDiffuse )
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
#endif`,I3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q3=`#if defined( USE_POINTS_UV )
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
#endif`,Y3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q3=`#ifdef USE_MORPHTARGETS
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
#endif`,J3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,tT=`#define MATCAP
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
}`,eT=`#define NORMAL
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
}`,nT=`#define NORMAL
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
}`,iT=`#define PHONG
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
}`,aT=`#define PHONG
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
}`,sT=`#define STANDARD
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
}`,rT=`#define STANDARD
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
}`,oT=`#define TOON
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
}`,lT=`#define TOON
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
}`,cT=`uniform float size;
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
}`,uT=`uniform vec3 diffuse;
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
}`,fT=`#include <common>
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
}`,hT=`uniform vec3 color;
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
}`,dT=`uniform float rotation;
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
}`,pT=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:zE,alphahash_pars_fragment:IE,alphamap_fragment:BE,alphamap_pars_fragment:FE,alphatest_fragment:HE,alphatest_pars_fragment:GE,aomap_fragment:VE,aomap_pars_fragment:XE,batching_pars_vertex:kE,batching_vertex:qE,begin_vertex:YE,beginnormal_vertex:WE,bsdfs:jE,iridescence_fragment:ZE,bumpmap_pars_fragment:KE,clipping_planes_fragment:QE,clipping_planes_pars_fragment:JE,clipping_planes_pars_vertex:$E,clipping_planes_vertex:t3,color_fragment:e3,color_pars_fragment:n3,color_pars_vertex:i3,color_vertex:a3,common:s3,cube_uv_reflection_fragment:r3,defaultnormal_vertex:o3,displacementmap_pars_vertex:l3,displacementmap_vertex:c3,emissivemap_fragment:u3,emissivemap_pars_fragment:f3,colorspace_fragment:h3,colorspace_pars_fragment:d3,envmap_fragment:p3,envmap_common_pars_fragment:m3,envmap_pars_fragment:x3,envmap_pars_vertex:g3,envmap_physical_pars_fragment:C3,envmap_vertex:_3,fog_vertex:v3,fog_pars_vertex:S3,fog_fragment:y3,fog_pars_fragment:b3,gradientmap_pars_fragment:M3,lightmap_pars_fragment:E3,lights_lambert_fragment:T3,lights_lambert_pars_fragment:A3,lights_pars_begin:R3,lights_toon_fragment:w3,lights_toon_pars_fragment:D3,lights_phong_fragment:U3,lights_phong_pars_fragment:N3,lights_physical_fragment:L3,lights_physical_pars_fragment:O3,lights_fragment_begin:P3,lights_fragment_maps:z3,lights_fragment_end:I3,logdepthbuf_fragment:B3,logdepthbuf_pars_fragment:F3,logdepthbuf_pars_vertex:H3,logdepthbuf_vertex:G3,map_fragment:V3,map_pars_fragment:X3,map_particle_fragment:k3,map_particle_pars_fragment:q3,metalnessmap_fragment:Y3,metalnessmap_pars_fragment:W3,morphinstance_vertex:j3,morphcolor_vertex:Z3,morphnormal_vertex:K3,morphtarget_pars_vertex:Q3,morphtarget_vertex:J3,normal_fragment_begin:$3,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:S1,skinbase_vertex:y1,skinning_pars_vertex:b1,skinning_vertex:M1,skinnormal_vertex:E1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:w1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:N1,uv_vertex:L1,worldpos_vertex:O1,background_vert:P1,background_frag:z1,backgroundCube_vert:I1,backgroundCube_frag:B1,cube_vert:F1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distanceRGBA_vert:X1,distanceRGBA_frag:k1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:W1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:Q1,meshlambert_frag:J1,meshmatcap_vert:$1,meshmatcap_frag:tT,meshnormal_vert:eT,meshnormal_frag:nT,meshphong_vert:iT,meshphong_frag:aT,meshphysical_vert:sT,meshphysical_frag:rT,meshtoon_vert:oT,meshtoon_frag:lT,points_vert:cT,points_frag:uT,shadow_vert:fT,shadow_frag:hT,sprite_vert:dT,sprite_frag:pT},Xt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Yn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Yn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Yn([Xt.points,Xt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Yn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Yn([Xt.common,Xt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Yn([Xt.sprite,Xt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Yn([Xt.common,Xt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Yn([Xt.lights,Xt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Su={r:0,b:0,g:0},js=new ia,mT=new on;function xT(o,e,i,r,l,f,h){const d=new De(0);let x=f===!0?0:1,p,v,m=null,S=0,b=null;function T(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const z=T(N);z===null?_(d,x):z&&z.isColor&&(_(z,1),D=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const z=T(D);z&&(z.isCubeTexture||z.mapping===Iu)?(v===void 0&&(v=new La(new xo(1,1,1),new Oa({name:"BackgroundCubeMaterial",uniforms:ho($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(L,O,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),js.copy(D.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(js)),v.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,(m!==z||S!==z.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=z,S=z.version,b=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new La(new Rl(2,2),new Oa({name:"BackgroundMaterial",uniforms:ho($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||S!==z.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,m=z,S=z.version,b=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function _(N,D){N.getRGB(Su,Xv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,D,h)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),x=D,_(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(N){x=N,_(d,x)},render:A,addToRenderList:y,dispose:P}}function gT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let f=l,h=!1;function d(R,G,k,ct,xt){let at=!1;const Y=m(ct,k,G);f!==Y&&(f=Y,p(f.object)),at=b(R,ct,k,xt),at&&T(R,ct,k,xt),xt!==null&&e.update(xt,o.ELEMENT_ARRAY_BUFFER),(at||h)&&(h=!1,D(R,G,k,ct),xt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(xt).buffer))}function x(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,G,k){const ct=k.wireframe===!0;let xt=r[R.id];xt===void 0&&(xt={},r[R.id]=xt);let at=xt[G.id];at===void 0&&(at={},xt[G.id]=at);let Y=at[ct];return Y===void 0&&(Y=S(x()),at[ct]=Y),Y}function S(R){const G=[],k=[],ct=[];for(let xt=0;xt<i;xt++)G[xt]=0,k[xt]=0,ct[xt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:ct,object:R,attributes:{},index:null}}function b(R,G,k,ct){const xt=f.attributes,at=G.attributes;let Y=0;const rt=k.getAttributes();for(const tt in rt)if(rt[tt].location>=0){const St=xt[tt];let Lt=at[tt];if(Lt===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(Lt=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(Lt=R.instanceColor)),St===void 0||St.attribute!==Lt||Lt&&St.data!==Lt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==ct}function T(R,G,k,ct){const xt={},at=G.attributes;let Y=0;const rt=k.getAttributes();for(const tt in rt)if(rt[tt].location>=0){let St=at[tt];St===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(St=R.instanceColor));const Lt={};Lt.attribute=St,St&&St.data&&(Lt.data=St.data),xt[tt]=Lt,Y++}f.attributes=xt,f.attributesNum=Y,f.index=ct}function A(){const R=f.newAttributes;for(let G=0,k=R.length;G<k;G++)R[G]=0}function y(R){_(R,0)}function _(R,G){const k=f.newAttributes,ct=f.enabledAttributes,xt=f.attributeDivisors;k[R]=1,ct[R]===0&&(o.enableVertexAttribArray(R),ct[R]=1),xt[R]!==G&&(o.vertexAttribDivisor(R,G),xt[R]=G)}function P(){const R=f.newAttributes,G=f.enabledAttributes;for(let k=0,ct=G.length;k<ct;k++)G[k]!==R[k]&&(o.disableVertexAttribArray(k),G[k]=0)}function N(R,G,k,ct,xt,at,Y){Y===!0?o.vertexAttribIPointer(R,G,k,xt,at):o.vertexAttribPointer(R,G,k,ct,xt,at)}function D(R,G,k,ct){A();const xt=ct.attributes,at=k.getAttributes(),Y=G.defaultAttributeValues;for(const rt in at){const tt=at[rt];if(tt.location>=0){let yt=xt[rt];if(yt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),yt!==void 0){const St=yt.normalized,Lt=yt.itemSize,se=e.get(yt);if(se===void 0)continue;const ye=se.buffer,B=se.type,mt=se.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||yt.gpuType===kp;if(yt.isInterleavedBufferAttribute){const st=yt.data,Et=st.stride,Ft=yt.offset;if(st.isInstancedInterleavedBuffer){for(let Ut=0;Ut<tt.locationSize;Ut++)_(tt.location+Ut,st.meshPerAttribute);R.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<tt.locationSize;Ut++)y(tt.location+Ut);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Ut=0;Ut<tt.locationSize;Ut++)N(tt.location+Ut,Lt/tt.locationSize,B,St,Et*mt,(Ft+Lt/tt.locationSize*Ut)*mt,$)}else{if(yt.isInstancedBufferAttribute){for(let st=0;st<tt.locationSize;st++)_(tt.location+st,yt.meshPerAttribute);R.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let st=0;st<tt.locationSize;st++)y(tt.location+st);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let st=0;st<tt.locationSize;st++)N(tt.location+st,Lt/tt.locationSize,B,St,Lt*mt,Lt/tt.locationSize*st*mt,$)}}else if(Y!==void 0){const St=Y[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(tt.location,St);break;case 3:o.vertexAttrib3fv(tt.location,St);break;case 4:o.vertexAttrib4fv(tt.location,St);break;default:o.vertexAttrib1fv(tt.location,St)}}}}P()}function z(){q();for(const R in r){const G=r[R];for(const k in G){const ct=G[k];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete G[k]}delete r[R]}}function L(R){if(r[R.id]===void 0)return;const G=r[R.id];for(const k in G){const ct=G[k];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete G[k]}delete r[R.id]}function O(R){for(const G in r){const k=r[G];if(k[R.id]===void 0)continue;const ct=k[R.id];for(const xt in ct)v(ct[xt].object),delete ct[xt];delete k[R.id]}}function q(){C(),h=!0,f!==l&&(f=l,p(f.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:q,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:y,disableUnusedAttributes:P}}function _T(o,e,i){let r;function l(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T];i.update(b,r,1)}function x(p,v,m,S){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<p.length;T++)h(p[T],v[T],S[T]);else{b.multiDrawArraysInstancedWEBGL(r,p,0,v,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=v[A]*S[A];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function vT(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Hi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const q=O===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==na&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Da&&!q)}function x(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=x(p);v!==p&&(de("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:b,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:z,maxSamples:L}}function ST(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new ms,d=new _e,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const b=m.length!==0||S||r!==0||l;return l=S,r=m.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,b){const T=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,_=o.get(m);if(!l||T===null||T.length===0||f&&!y)f?v(null):p();else{const P=f?0:r,N=P*4;let D=_.clippingState||null;x.value=D,D=v(T,S,N,b);for(let z=0;z!==N;++z)D[z]=i[z];_.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function p(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,S,b,T){const A=m!==null?m.length:0;let y=null;if(A!==0){if(y=x.value,T!==!0||y===null){const _=b+A*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<_)&&(y=new Float32Array(_));for(let N=0,D=b;N!==A;++N,D+=4)h.copy(m[N]).applyMatrix4(P,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function yT(o){let e=new WeakMap;function i(h,d){return d===rp?h.mapping=co:d===op&&(h.mapping=uo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===rp||d===op)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new mE(x.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const gs=4,K_=[.125,.215,.35,.446,.526,.582],Js=20,bT=256,xl=new Kv,Q_=new De;let kd=null,qd=0,Yd=0,Wd=!1;const MT=new lt;class J_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=MT}=f;kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,l,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,qd,Yd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:po,format:Hi,colorSpace:fo,depthBuffer:!1},l=$_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ET(f)),this._blurMaterial=AT(f,e,i),this._ggxMaterial=TT(f,e,i)}return l}_compileMaterial(e){const i=new La(new mi,e);this._renderer.compile(i,xl)}_sceneToCubeUV(e,i,r,l,f){const x=new Ci(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,b=m.toneMapping;m.getClearColor(Q_),m.toneMapping=_s,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new La(new xo,new Hv({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let _=!1;const P=e.background;P?P.isColor&&(y.color.copy(P),e.background=null,_=!0):(y.color.copy(Q_),_=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+v[N],f.y,f.z)):D===1?(x.up.set(0,0,p[N]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+v[N],f.z)):(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+v[N]));const z=this._cubeSize;no(l,D*z,N>2?z:0,z,z),m.setRenderTarget(l),_&&m.render(A,x),m.render(e,x)}m.toneMapping=b,m.autoClear=S,e.background=P}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===co||e.mapping===uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());const f=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;no(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,xl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let f=1;f<l;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),S=.05+p*.95,b=m*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-gs?r-T+gs:0),_=4*(this._cubeSize-A);x.envMap.value=e.texture,x.roughness.value=b,x.mipInt.value=T-i,no(f,y,_,3*A,2*A),l.setRenderTarget(f),l.render(d,xl),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,no(e,y,_,3*A,2*A),l.setRenderTarget(e),l.render(d,xl)}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const x=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[l];m.material=p;const S=p.uniforms,b=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*Js-1),A=f/T,y=isFinite(f)?1+Math.floor(v*A):Js;y>Js&&de(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Js}`);const _=[];let P=0;for(let O=0;O<Js;++O){const q=O/A,C=Math.exp(-q*q/2);_.push(C),O===0?P+=C:O<y&&(P+=2*C)}for(let O=0;O<_.length;O++)_[O]=_[O]/P;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=_,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=T,S.mipInt.value=N-r;const D=this._sizeLods[l],z=3*D*(l>N-gs?l-N+gs:0),L=4*(this._cubeSize-D);no(i,z,L,3*D,2*D),x.setRenderTarget(i),x.render(m,xl)}}function ET(o){const e=[],i=[],r=[];let l=o;const f=o-gs+1+K_.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);e.push(d);let x=1/d;h>o-gs?x=K_[h-o+gs-1]:h===0&&(x=0),i.push(x);const p=1/(d-2),v=-p,m=1+p,S=[v,v,m,v,m,m,v,v,m,m,v,m],b=6,T=6,A=3,y=2,_=1,P=new Float32Array(A*T*b),N=new Float32Array(y*T*b),D=new Float32Array(_*T*b);for(let L=0;L<b;L++){const O=L%3*2/3-1,q=L>2?0:-1,C=[O,q,0,O+2/3,q,0,O+2/3,q+1,0,O,q,0,O+2/3,q+1,0,O,q+1,0];P.set(C,A*T*L),N.set(S,y*T*L);const R=[L,L,L,L,L,L];D.set(R,_*T*L)}const z=new mi;z.setAttribute("position",new ea(P,A)),z.setAttribute("uv",new ea(N,y)),z.setAttribute("faceIndex",new ea(D,_)),r.push(new La(z,null)),l>gs&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function $_(o,e,i){const r=new nr(o,e,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function no(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function TT(o,e,i){return new Oa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function AT(o,e,i){const r=new Float32Array(Js),l=new lt(0,1,0);return new Oa({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function tv(){return new Oa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function ev(){return new Oa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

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
	`}function RT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,p=x===rp||x===op,v=x===co||x===uo;if(p||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let x=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&x++;return x===p}function f(d){const x=d.target;x.removeEventListener("dispose",f);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function CT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&El("WebGLRenderer: "+r+" extension not supported."),l}}}function wT(o,e,i,r){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const b=f.get(S);b&&(e.remove(b),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function x(m){const S=m.attributes;for(const b in S)e.update(S[b],o.ARRAY_BUFFER)}function p(m){const S=[],b=m.index,T=m.attributes.position;let A=0;if(b!==null){const P=b.array;A=b.version;for(let N=0,D=P.length;N<D;N+=3){const z=P[N+0],L=P[N+1],O=P[N+2];S.push(z,L,L,O,O,z)}}else if(T!==void 0){const P=T.array;A=T.version;for(let N=0,D=P.length/3-1;N<D;N+=3){const z=N+0,L=N+1,O=N+2;S.push(z,L,L,O,O,z)}}else return;const y=new(zv(S)?Vv:Gv)(S,1);y.version=A;const _=f.get(m);_&&e.remove(_),f.set(m,y)}function v(m){const S=f.get(m);if(S){const b=m.index;b!==null&&S.version<b.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:x,getWireframeAttribute:v}}function DT(o,e,i){let r;function l(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,b){o.drawElements(r,b,f,S*h),i.update(b,r,1)}function p(S,b,T){T!==0&&(o.drawElementsInstanced(r,b,f,S*h,T),i.update(b,r,T))}function v(S,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,f,S,0,T);let y=0;for(let _=0;_<T;_++)y+=b[_];i.update(y,r,1)}function m(S,b,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<S.length;_++)p(S[_]/h,b[_],A[_]);else{y.multiDrawElementsInstancedWEBGL(r,b,0,f,S,0,A,0,T);let _=0;for(let P=0;P<T;P++)_+=b[P]*A[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=d,this.render=x,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function UT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function NT(o,e,i){const r=new WeakMap,l=new rn;function f(h,d,x){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){q.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var b=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let z=d.attributes.position.count*D,L=1;z>e.maxTextureSize&&(L=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const O=new Float32Array(z*L*4*m),q=new Iv(O,z,L,m);q.type=Da,q.needsUpdate=!0;const C=D*4;for(let G=0;G<m;G++){const k=_[G],ct=P[G],xt=N[G],at=z*L*4*G;for(let Y=0;Y<k.count;Y++){const rt=Y*C;T===!0&&(l.fromBufferAttribute(k,Y),O[at+rt+0]=l.x,O[at+rt+1]=l.y,O[at+rt+2]=l.z,O[at+rt+3]=0),A===!0&&(l.fromBufferAttribute(ct,Y),O[at+rt+4]=l.x,O[at+rt+5]=l.y,O[at+rt+6]=l.z,O[at+rt+7]=0),y===!0&&(l.fromBufferAttribute(xt,Y),O[at+rt+8]=l.x,O[at+rt+9]=l.y,O[at+rt+10]=l.z,O[at+rt+11]=xt.itemSize===4?l.w:1)}}S={count:m,texture:q,size:new me(z,L)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",A),x.getUniforms().setValue(o,"morphTargetInfluences",p)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function LT(o,e,i,r){let l=new WeakMap;function f(x){const p=r.render.frame,v=x.geometry,m=e.get(x,v);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),l.get(x)!==p&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),l.set(x,p))),x.isSkinnedMesh){const S=x.skeleton;l.get(S)!==p&&(S.update(),l.set(S,p))}return m}function h(){l=new WeakMap}function d(x){const p=x.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const Jv=new Wn,nv=new Wv(1,1),$v=new Iv,tS=new JM,eS=new qv,iv=[],av=[],sv=new Float32Array(16),rv=new Float32Array(9),ov=new Float32Array(4);function go(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=iv[l];if(f===void 0&&(f=new Float32Array(l),iv[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Mn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Hu(o,e){let i=av[e];i===void 0&&(i=new Int32Array(e),av[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),Mn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),Mn(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),Mn(i,e)}}function BT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Mn(i,e)}else{if(bn(i,r))return;ov.set(r),o.uniformMatrix2fv(this.addr,!1,ov),Mn(i,r)}}function FT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Mn(i,e)}else{if(bn(i,r))return;rv.set(r),o.uniformMatrix3fv(this.addr,!1,rv),Mn(i,r)}}function HT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Mn(i,e)}else{if(bn(i,r))return;sv.set(r),o.uniformMatrix4fv(this.addr,!1,sv),Mn(i,r)}}function GT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),Mn(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),Mn(i,e)}}function kT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),Mn(i,e)}}function qT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),Mn(i,e)}}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),Mn(i,e)}}function jT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),Mn(i,e)}}function ZT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(nv.compareFunction=Pv,f=nv):f=Jv,i.setTexture2D(e||f,l)}function KT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||tS,l)}function QT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||eS,l)}function JT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||$v,l)}function $T(o){switch(o){case 5126:return OT;case 35664:return PT;case 35665:return zT;case 35666:return IT;case 35674:return BT;case 35675:return FT;case 35676:return HT;case 5124:case 35670:return GT;case 35667:case 35671:return VT;case 35668:case 35672:return XT;case 35669:case 35673:return kT;case 5125:return qT;case 36294:return YT;case 36295:return WT;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return JT}}function tA(o,e){o.uniform1fv(this.addr,e)}function eA(o,e){const i=go(e,this.size,2);o.uniform2fv(this.addr,i)}function nA(o,e){const i=go(e,this.size,3);o.uniform3fv(this.addr,i)}function iA(o,e){const i=go(e,this.size,4);o.uniform4fv(this.addr,i)}function aA(o,e){const i=go(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function sA(o,e){const i=go(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function rA(o,e){const i=go(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function oA(o,e){o.uniform1iv(this.addr,e)}function lA(o,e){o.uniform2iv(this.addr,e)}function cA(o,e){o.uniform3iv(this.addr,e)}function uA(o,e){o.uniform4iv(this.addr,e)}function fA(o,e){o.uniform1uiv(this.addr,e)}function hA(o,e){o.uniform2uiv(this.addr,e)}function dA(o,e){o.uniform3uiv(this.addr,e)}function pA(o,e){o.uniform4uiv(this.addr,e)}function mA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),Mn(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Jv,f[h])}function xA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),Mn(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||tS,f[h])}function gA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),Mn(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||eS,f[h])}function _A(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),Mn(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||$v,f[h])}function vA(o){switch(o){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return _A}}class SA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$T(i.type)}}class yA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=vA(i.type)}}class bA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function lv(o,e){o.seq.push(e),o.map[e.id]=e}function MA(o,e,i){const r=o.name,l=r.length;for(jd.lastIndex=0;;){const f=jd.exec(r),h=jd.lastIndex;let d=f[1];const x=f[2]==="]",p=f[3];if(x&&(d=d|0),p===void 0||p==="["&&h+2===l){lv(i,p===void 0?new SA(d,o,e):new yA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new bA(d),lv(i,m)),i=m}}}class Cu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);MA(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function cv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const EA=37297;let TA=0;function AA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const uv=new _e;function RA(o){ze._getMatrix(uv,ze.workingColorSpace,o);const e=`mat3( ${uv.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Du:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function fv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+AA(o.getShaderSource(e),d)}else return f}function CA(o,e){const i=RA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function wA(o,e){let i;switch(e){case TM:i="Linear";break;case AM:i="Reinhard";break;case RM:i="Cineon";break;case CM:i="ACESFilmic";break;case DM:i="AgX";break;case UM:i="Neutral";break;case wM:i="Custom";break;default:de("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yu=new lt;function DA(){ze.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),i=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function NA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function LA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function hv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(OA,zA)}const PA=new Map;function zA(o,e){let i=Se[e];if(i===void 0){const r=PA.get(e);if(r!==void 0)i=Se[r],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(o){return o.replace(IA,BA)}function BA(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function mv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function FA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ev?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===aM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function HA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function VA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tv:e="ENVMAP_BLENDING_MULTIPLY";break;case MM:e="ENVMAP_BLENDING_MIX";break;case EM:e="ENVMAP_BLENDING_ADD";break}return e}function XA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kA(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=FA(i),p=HA(i),v=GA(i),m=VA(i),S=XA(i),b=UA(i),T=NA(f),A=l.createProgram();let y,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),_.length>0&&(_+=`
`)):(y=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),_=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_s?"#define TONE_MAPPING":"",i.toneMapping!==_s?Se.tonemapping_pars_fragment:"",i.toneMapping!==_s?wA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,CA("linearToOutputTexel",i.outputColorSpace),DA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=Fp(h),h=hv(h,i),h=dv(h,i),d=Fp(d),d=hv(d,i),d=dv(d,i),h=pv(h),d=pv(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",i.glslVersion===M_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===M_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=P+y+h,D=P+_+d,z=cv(l,l.VERTEX_SHADER,N),L=cv(l,l.FRAGMENT_SHADER,D);l.attachShader(A,z),l.attachShader(A,L),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(G){if(o.debug.checkShaderErrors){const k=l.getProgramInfoLog(A)||"",ct=l.getShaderInfoLog(z)||"",xt=l.getShaderInfoLog(L)||"",at=k.trim(),Y=ct.trim(),rt=xt.trim();let tt=!0,yt=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(tt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,z,L);else{const St=fv(l,z,"vertex"),Lt=fv(l,L,"fragment");un("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+St+`
`+Lt)}else at!==""?de("WebGLProgram: Program Info Log:",at):(Y===""||rt==="")&&(yt=!1);yt&&(G.diagnostics={runnable:tt,programLog:at,vertexShader:{log:Y,prefix:y},fragmentShader:{log:rt,prefix:_}})}l.deleteShader(z),l.deleteShader(L),q=new Cu(l,A),C=LA(l,A)}let q;this.getUniforms=function(){return q===void 0&&O(this),q};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,EA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=z,this.fragmentShader=L,this}let qA=0;class YA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new WA(e),i.set(e,r)),r}}class WA{constructor(e){this.id=qA++,this.code=e,this.usedTimes=0}}function jA(o,e,i,r,l,f,h){const d=new Bv,x=new YA,p=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let b=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function y(C,R,G,k,ct){const xt=k.fog,at=ct.geometry,Y=C.isMeshStandardMaterial?k.environment:null,rt=(C.isMeshStandardMaterial?i:e).get(C.envMap||Y),tt=rt&&rt.mapping===Iu?rt.image.height:null,yt=T[C.type];C.precision!==null&&(b=l.getMaxPrecision(C.precision),b!==C.precision&&de("WebGLProgram.getParameters:",C.precision,"not supported, using",b,"instead."));const St=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Lt=St!==void 0?St.length:0;let se=0;at.morphAttributes.position!==void 0&&(se=1),at.morphAttributes.normal!==void 0&&(se=2),at.morphAttributes.color!==void 0&&(se=3);let ye,B,mt,$;if(yt){const Ne=$i[yt];ye=Ne.vertexShader,B=Ne.fragmentShader}else ye=C.vertexShader,B=C.fragmentShader,x.update(C),mt=x.getVertexShaderID(C),$=x.getFragmentShaderID(C);const st=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Ft=ct.isInstancedMesh===!0,Ut=ct.isBatchedMesh===!0,Tt=!!C.map,Wt=!!C.matcap,oe=!!rt,Ie=!!C.aoMap,F=!!C.lightMap,le=!!C.bumpMap,Jt=!!C.normalMap,X=!!C.displacementMap,pt=!!C.emissiveMap,wt=!!C.metalnessMap,At=!!C.roughnessMap,Ot=C.anisotropy>0,U=C.clearcoat>0,M=C.dispersion>0,Q=C.iridescence>0,ht=C.sheen>0,gt=C.transmission>0,ut=Ot&&!!C.anisotropyMap,Bt=U&&!!C.clearcoatMap,Nt=U&&!!C.clearcoatNormalMap,Qt=U&&!!C.clearcoatRoughnessMap,Kt=Q&&!!C.iridescenceMap,Mt=Q&&!!C.iridescenceThicknessMap,Rt=ht&&!!C.sheenColorMap,$t=ht&&!!C.sheenRoughnessMap,ie=!!C.specularMap,qt=!!C.specularColorMap,ue=!!C.specularIntensityMap,H=gt&&!!C.transmissionMap,Gt=gt&&!!C.thicknessMap,zt=!!C.gradientMap,It=!!C.alphaMap,Ct=C.alphaTest>0,bt=!!C.alphaHash,jt=!!C.extensions;let fe=_s;C.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=o.toneMapping);const je={shaderID:yt,shaderType:C.type,shaderName:C.name,vertexShader:ye,fragmentShader:B,defines:C.defines,customVertexShaderID:mt,customFragmentShaderID:$,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:b,batching:Ut,batchingColor:Ut&&ct._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&ct.instanceColor!==null,instancingMorph:Ft&&ct.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fo,alphaToCoverage:!!C.alphaToCoverage,map:Tt,matcap:Wt,envMap:oe,envMapMode:oe&&rt.mapping,envMapCubeUVHeight:tt,aoMap:Ie,lightMap:F,bumpMap:le,normalMap:Jt,displacementMap:S&&X,emissiveMap:pt,normalMapObjectSpace:Jt&&C.normalMapType===PM,normalMapTangentSpace:Jt&&C.normalMapType===Ov,metalnessMap:wt,roughnessMap:At,anisotropy:Ot,anisotropyMap:ut,clearcoat:U,clearcoatMap:Bt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Qt,dispersion:M,iridescence:Q,iridescenceMap:Kt,iridescenceThicknessMap:Mt,sheen:ht,sheenColorMap:Rt,sheenRoughnessMap:$t,specularMap:ie,specularColorMap:qt,specularIntensityMap:ue,transmission:gt,transmissionMap:H,thicknessMap:Gt,gradientMap:zt,opaque:C.transparent===!1&&C.blending===ro&&C.alphaToCoverage===!1,alphaMap:It,alphaTest:Ct,alphaHash:bt,combine:C.combine,mapUv:Tt&&A(C.map.channel),aoMapUv:Ie&&A(C.aoMap.channel),lightMapUv:F&&A(C.lightMap.channel),bumpMapUv:le&&A(C.bumpMap.channel),normalMapUv:Jt&&A(C.normalMap.channel),displacementMapUv:X&&A(C.displacementMap.channel),emissiveMapUv:pt&&A(C.emissiveMap.channel),metalnessMapUv:wt&&A(C.metalnessMap.channel),roughnessMapUv:At&&A(C.roughnessMap.channel),anisotropyMapUv:ut&&A(C.anisotropyMap.channel),clearcoatMapUv:Bt&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:$t&&A(C.sheenRoughnessMap.channel),specularMapUv:ie&&A(C.specularMap.channel),specularColorMapUv:qt&&A(C.specularColorMap.channel),specularIntensityMapUv:ue&&A(C.specularIntensityMap.channel),transmissionMapUv:H&&A(C.transmissionMap.channel),thicknessMapUv:Gt&&A(C.thicknessMap.channel),alphaMapUv:It&&A(C.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Jt||Ot),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!at.attributes.uv&&(Tt||It),fog:!!xt,useFog:C.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Et,skinning:ct.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:se,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Tt&&C.map.isVideoTexture===!0&&ze.getTransfer(C.map.colorSpace)===Ye,decodeVideoTextureEmissive:pt&&C.emissiveMap.isVideoTexture===!0&&ze.getTransfer(C.emissiveMap.colorSpace)===Ye,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ca,flipSided:C.side===ni,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:jt&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&C.extensions.multiDraw===!0||Ut)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return je.vertexUv1s=p.has(1),je.vertexUv2s=p.has(2),je.vertexUv3s=p.has(3),p.clear(),je}function _(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const G in C.defines)R.push(G),R.push(C.defines[G]);return C.isRawShaderMaterial===!1&&(P(R,C),N(R,C),R.push(o.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function P(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function N(C,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),C.push(d.mask)}function D(C){const R=T[C.type];let G;if(R){const k=$i[R];G=fE.clone(k.uniforms)}else G=C.uniforms;return G}function z(C,R){let G;for(let k=0,ct=v.length;k<ct;k++){const xt=v[k];if(xt.cacheKey===R){G=xt,++G.usedTimes;break}}return G===void 0&&(G=new kA(o,R,C,f),v.push(G)),G}function L(C){if(--C.usedTimes===0){const R=v.indexOf(C);v[R]=v[v.length-1],v.pop(),C.destroy()}}function O(C){x.remove(C)}function q(){x.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:v,dispose:q}}function ZA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function KA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function xv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function gv(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(m,S,b,T,A,y){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:S,material:b,groupOrder:T,renderOrder:m.renderOrder,z:A,group:y},o[e]=_):(_.id=m.id,_.object=m,_.geometry=S,_.material=b,_.groupOrder=T,_.renderOrder=m.renderOrder,_.z=A,_.group=y),e++,_}function d(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.push(_):b.transparent===!0?l.push(_):i.push(_)}function x(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.unshift(_):b.transparent===!0?l.unshift(_):i.unshift(_)}function p(m,S){i.length>1&&i.sort(m||KA),r.length>1&&r.sort(S||xv),l.length>1&&l.sort(S||xv)}function v(){for(let m=e,S=o.length;m<S;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:x,finish:v,sort:p}}function QA(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new gv,o.set(r,[h])):l>=f.length?(h=new gv,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function JA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new De};break;case"SpotLight":i={position:new lt,direction:new lt,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function $A(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let t2=0;function e2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function n2(o){const e=new JA,i=$A(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new lt);const l=new lt,f=new on,h=new on;function d(p){let v=0,m=0,S=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let b=0,T=0,A=0,y=0,_=0,P=0,N=0,D=0,z=0,L=0,O=0;p.sort(e2);for(let C=0,R=p.length;C<R;C++){const G=p[C],k=G.color,ct=G.intensity,xt=G.distance,at=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=k.r*ct,m+=k.g*ct,S+=k.b*ct;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(G.sh.coefficients[Y],ct);O++}else if(G.isDirectionalLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const rt=G.shadow,tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,r.directionalShadow[b]=tt,r.directionalShadowMap[b]=at,r.directionalShadowMatrix[b]=G.shadow.matrix,P++}r.directional[b]=Y,b++}else if(G.isSpotLight){const Y=e.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(k).multiplyScalar(ct),Y.distance=xt,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,r.spot[A]=Y;const rt=G.shadow;if(G.map&&(r.spotLightMap[z]=G.map,z++,rt.updateMatrices(G),G.castShadow&&L++),r.spotLightMatrix[A]=rt.matrix,G.castShadow){const tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,r.spotShadow[A]=tt,r.spotShadowMap[A]=at,D++}A++}else if(G.isRectAreaLight){const Y=e.get(G);Y.color.copy(k).multiplyScalar(ct),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=Y,y++}else if(G.isPointLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const rt=G.shadow,tt=i.get(G);tt.shadowIntensity=rt.intensity,tt.shadowBias=rt.bias,tt.shadowNormalBias=rt.normalBias,tt.shadowRadius=rt.radius,tt.shadowMapSize=rt.mapSize,tt.shadowCameraNear=rt.camera.near,tt.shadowCameraFar=rt.camera.far,r.pointShadow[T]=tt,r.pointShadowMap[T]=at,r.pointShadowMatrix[T]=G.shadow.matrix,N++}r.point[T]=Y,T++}else if(G.isHemisphereLight){const Y=e.get(G);Y.skyColor.copy(G.color).multiplyScalar(ct),Y.groundColor.copy(G.groundColor).multiplyScalar(ct),r.hemi[_]=Y,_++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=S;const q=r.hash;(q.directionalLength!==b||q.pointLength!==T||q.spotLength!==A||q.rectAreaLength!==y||q.hemiLength!==_||q.numDirectionalShadows!==P||q.numPointShadows!==N||q.numSpotShadows!==D||q.numSpotMaps!==z||q.numLightProbes!==O)&&(r.directional.length=b,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+z-L,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=O,q.directionalLength=b,q.pointLength=T,q.spotLength=A,q.rectAreaLength=y,q.hemiLength=_,q.numDirectionalShadows=P,q.numPointShadows=N,q.numSpotShadows=D,q.numSpotMaps=z,q.numLightProbes=O,r.version=t2++)}function x(p,v){let m=0,S=0,b=0,T=0,A=0;const y=v.matrixWorldInverse;for(let _=0,P=p.length;_<P;_++){const N=p[_];if(N.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),m++}else if(N.isSpotLight){const D=r.spot[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),b++}else if(N.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),S++}else if(N.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:x,state:r}}function _v(o){const e=new n2(o),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function x(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function i2(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new _v(o),e.set(l,[d])):f>=h.length?(d=new _v(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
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
}`;function r2(o,e,i){let r=new $p;const l=new me,f=new me,h=new rn,d=new TE({depthPacking:OM}),x=new AE,p={},v=i.maxTextureSize,m={[vs]:ni,[ni]:vs,[Ca]:Ca},S=new Oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:a2,fragmentShader:s2}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const T=new mi;T.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new La(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ev;let _=this.type;this.render=function(L,O,q){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;const C=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),k=o.state;k.setBlending(Ua),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const ct=_!==Ra&&this.type===Ra,xt=_===Ra&&this.type!==Ra;for(let at=0,Y=L.length;at<Y;at++){const rt=L[at],tt=rt.shadow;if(tt===void 0){de("WebGLShadowMap:",rt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;l.copy(tt.mapSize);const yt=tt.getFrameExtents();if(l.multiply(yt),f.copy(tt.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/yt.x),l.x=f.x*yt.x,tt.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/yt.y),l.y=f.y*yt.y,tt.mapSize.y=f.y)),tt.map===null||ct===!0||xt===!0){const Lt=this.type!==Ra?{minFilter:pi,magFilter:pi}:{};tt.map!==null&&tt.map.dispose(),tt.map=new nr(l.x,l.y,Lt),tt.map.texture.name=rt.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const St=tt.getViewportCount();for(let Lt=0;Lt<St;Lt++){const se=tt.getViewport(Lt);h.set(f.x*se.x,f.y*se.y,f.x*se.z,f.y*se.w),k.viewport(h),tt.updateMatrices(rt,Lt),r=tt.getFrustum(),D(O,q,tt.camera,rt,this.type)}tt.isPointLightShadow!==!0&&this.type===Ra&&P(tt,q),tt.needsUpdate=!1}_=this.type,y.needsUpdate=!1,o.setRenderTarget(C,R,G)};function P(L,O){const q=e.update(A);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,b.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new nr(l.x,l.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(O,null,q,S,A,null),b.uniforms.shadow_pass.value=L.mapPass.texture,b.uniforms.resolution.value=L.mapSize,b.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(O,null,q,b,A,null)}function N(L,O,q,C){let R=null;const G=q.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(G!==void 0)R=G;else if(R=q.isPointLight===!0?x:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const k=R.uuid,ct=O.uuid;let xt=p[k];xt===void 0&&(xt={},p[k]=xt);let at=xt[ct];at===void 0&&(at=R.clone(),xt[ct]=at,O.addEventListener("dispose",z)),R=at}if(R.visible=O.visible,R.wireframe=O.wireframe,C===Ra?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:m[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,q.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=o.properties.get(R);k.light=q}return R}function D(L,O,q,C,R){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===Ra)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,L.matrixWorld);const ct=e.update(L),xt=L.material;if(Array.isArray(xt)){const at=ct.groups;for(let Y=0,rt=at.length;Y<rt;Y++){const tt=at[Y],yt=xt[tt.materialIndex];if(yt&&yt.visible){const St=N(L,yt,C,R);L.onBeforeShadow(o,L,O,q,ct,St,tt),o.renderBufferDirect(q,null,ct,St,L,tt),L.onAfterShadow(o,L,O,q,ct,St,tt)}}}else if(xt.visible){const at=N(L,xt,C,R);L.onBeforeShadow(o,L,O,q,ct,at,null),o.renderBufferDirect(q,null,ct,at,L,null),L.onAfterShadow(o,L,O,q,ct,at,null)}}const k=L.children;for(let ct=0,xt=k.length;ct<xt;ct++)D(k[ct],O,q,C,R)}function z(L){L.target.removeEventListener("dispose",z);for(const q in p){const C=p[q],R=L.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const o2={[$d]:tp,[ep]:ap,[np]:sp,[lo]:ip,[tp]:$d,[ap]:ep,[sp]:np,[ip]:lo};function l2(o,e){function i(){let H=!1;const Gt=new rn;let zt=null;const It=new rn(0,0,0,0);return{setMask:function(Ct){zt!==Ct&&!H&&(o.colorMask(Ct,Ct,Ct,Ct),zt=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,bt,jt,fe,je){je===!0&&(Ct*=fe,bt*=fe,jt*=fe),Gt.set(Ct,bt,jt,fe),It.equals(Gt)===!1&&(o.clearColor(Ct,bt,jt,fe),It.copy(Gt))},reset:function(){H=!1,zt=null,It.set(-1,0,0,0)}}}function r(){let H=!1,Gt=!1,zt=null,It=null,Ct=null;return{setReversed:function(bt){if(Gt!==bt){const jt=e.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Gt=bt;const fe=Ct;Ct=null,this.setClear(fe)}},getReversed:function(){return Gt},setTest:function(bt){bt?st(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(bt){zt!==bt&&!H&&(o.depthMask(bt),zt=bt)},setFunc:function(bt){if(Gt&&(bt=o2[bt]),It!==bt){switch(bt){case $d:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case lo:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}It=bt}},setLocked:function(bt){H=bt},setClear:function(bt){Ct!==bt&&(Gt&&(bt=1-bt),o.clearDepth(bt),Ct=bt)},reset:function(){H=!1,zt=null,It=null,Ct=null,Gt=!1}}}function l(){let H=!1,Gt=null,zt=null,It=null,Ct=null,bt=null,jt=null,fe=null,je=null;return{setTest:function(Ne){H||(Ne?st(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Ne){Gt!==Ne&&!H&&(o.stencilMask(Ne),Gt=Ne)},setFunc:function(Ne,tn,fn){(zt!==Ne||It!==tn||Ct!==fn)&&(o.stencilFunc(Ne,tn,fn),zt=Ne,It=tn,Ct=fn)},setOp:function(Ne,tn,fn){(bt!==Ne||jt!==tn||fe!==fn)&&(o.stencilOp(Ne,tn,fn),bt=Ne,jt=tn,fe=fn)},setLocked:function(Ne){H=Ne},setClear:function(Ne){je!==Ne&&(o.clearStencil(Ne),je=Ne)},reset:function(){H=!1,Gt=null,zt=null,It=null,Ct=null,bt=null,jt=null,fe=null,je=null}}}const f=new i,h=new r,d=new l,x=new WeakMap,p=new WeakMap;let v={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,P=null,N=null,D=null,z=null,L=null,O=new De(0,0,0),q=0,C=!1,R=null,G=null,k=null,ct=null,xt=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,rt=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Y=rt>=1):tt.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Y=rt>=2);let yt=null,St={};const Lt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),ye=new rn().fromArray(Lt),B=new rn().fromArray(se);function mt(H,Gt,zt,It){const Ct=new Uint8Array(4),bt=o.createTexture();o.bindTexture(H,bt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<zt;jt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,It,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Gt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return bt}const $={};$[o.TEXTURE_2D]=mt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(lo),le(!1),Jt(g_),st(o.CULL_FACE),Ie(Ua);function st(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Et(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Ft(H,Gt){return m[H]!==Gt?(o.bindFramebuffer(H,Gt),m[H]=Gt,H===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),H===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Ut(H,Gt){let zt=b,It=!1;if(H){zt=S.get(Gt),zt===void 0&&(zt=[],S.set(Gt,zt));const Ct=H.textures;if(zt.length!==Ct.length||zt[0]!==o.COLOR_ATTACHMENT0){for(let bt=0,jt=Ct.length;bt<jt;bt++)zt[bt]=o.COLOR_ATTACHMENT0+bt;zt.length=Ct.length,It=!0}}else zt[0]!==o.BACK&&(zt[0]=o.BACK,It=!0);It&&o.drawBuffers(zt)}function Tt(H){return T!==H?(o.useProgram(H),T=H,!0):!1}const Wt={[Qs]:o.FUNC_ADD,[rM]:o.FUNC_SUBTRACT,[oM]:o.FUNC_REVERSE_SUBTRACT};Wt[lM]=o.MIN,Wt[cM]=o.MAX;const oe={[uM]:o.ZERO,[fM]:o.ONE,[hM]:o.SRC_COLOR,[Qd]:o.SRC_ALPHA,[_M]:o.SRC_ALPHA_SATURATE,[xM]:o.DST_COLOR,[pM]:o.DST_ALPHA,[dM]:o.ONE_MINUS_SRC_COLOR,[Jd]:o.ONE_MINUS_SRC_ALPHA,[gM]:o.ONE_MINUS_DST_COLOR,[mM]:o.ONE_MINUS_DST_ALPHA,[vM]:o.CONSTANT_COLOR,[SM]:o.ONE_MINUS_CONSTANT_COLOR,[yM]:o.CONSTANT_ALPHA,[bM]:o.ONE_MINUS_CONSTANT_ALPHA};function Ie(H,Gt,zt,It,Ct,bt,jt,fe,je,Ne){if(H===Ua){A===!0&&(Et(o.BLEND),A=!1);return}if(A===!1&&(st(o.BLEND),A=!0),H!==sM){if(H!==y||Ne!==C){if((_!==Qs||D!==Qs)&&(o.blendEquation(o.FUNC_ADD),_=Qs,D=Qs),Ne)switch(H){case ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFunc(o.ONE,o.ONE);break;case v_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case S_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",H);break}else switch(H){case ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case v_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case S_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",H);break}P=null,N=null,z=null,L=null,O.set(0,0,0),q=0,y=H,C=Ne}return}Ct=Ct||Gt,bt=bt||zt,jt=jt||It,(Gt!==_||Ct!==D)&&(o.blendEquationSeparate(Wt[Gt],Wt[Ct]),_=Gt,D=Ct),(zt!==P||It!==N||bt!==z||jt!==L)&&(o.blendFuncSeparate(oe[zt],oe[It],oe[bt],oe[jt]),P=zt,N=It,z=bt,L=jt),(fe.equals(O)===!1||je!==q)&&(o.blendColor(fe.r,fe.g,fe.b,je),O.copy(fe),q=je),y=H,C=!1}function F(H,Gt){H.side===Ca?Et(o.CULL_FACE):st(o.CULL_FACE);let zt=H.side===ni;Gt&&(zt=!zt),le(zt),H.blending===ro&&H.transparent===!1?Ie(Ua):Ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),f.setMask(H.colorWrite);const It=H.stencilWrite;d.setTest(It),It&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function Jt(H){H!==nM?(st(o.CULL_FACE),H!==G&&(H===g_?o.cullFace(o.BACK):H===iM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),G=H}function X(H){H!==k&&(Y&&o.lineWidth(H),k=H)}function pt(H,Gt,zt){H?(st(o.POLYGON_OFFSET_FILL),(ct!==Gt||xt!==zt)&&(o.polygonOffset(Gt,zt),ct=Gt,xt=zt)):Et(o.POLYGON_OFFSET_FILL)}function wt(H){H?st(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function At(H){H===void 0&&(H=o.TEXTURE0+at-1),yt!==H&&(o.activeTexture(H),yt=H)}function Ot(H,Gt,zt){zt===void 0&&(yt===null?zt=o.TEXTURE0+at-1:zt=yt);let It=St[zt];It===void 0&&(It={type:void 0,texture:void 0},St[zt]=It),(It.type!==H||It.texture!==Gt)&&(yt!==zt&&(o.activeTexture(zt),yt=zt),o.bindTexture(H,Gt||$[H]),It.type=H,It.texture=Gt)}function U(){const H=St[yt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{o.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Q(){try{o.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ht(){try{o.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function gt(){try{o.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ut(){try{o.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Bt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Nt(){try{o.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Qt(){try{o.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Kt(){try{o.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Mt(){try{o.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Rt(H){ye.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function $t(H){B.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function ie(H,Gt){let zt=p.get(Gt);zt===void 0&&(zt=new WeakMap,p.set(Gt,zt));let It=zt.get(H);It===void 0&&(It=o.getUniformBlockIndex(Gt,H.name),zt.set(H,It))}function qt(H,Gt){const It=p.get(Gt).get(H);x.get(Gt)!==It&&(o.uniformBlockBinding(Gt,It,H.__bindingPointIndex),x.set(Gt,It))}function ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,P=null,N=null,D=null,z=null,L=null,O=new De(0,0,0),q=0,C=!1,R=null,G=null,k=null,ct=null,xt=null,ye.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:st,disable:Et,bindFramebuffer:Ft,drawBuffers:Ut,useProgram:Tt,setBlending:Ie,setMaterial:F,setFlipSided:le,setCullFace:Jt,setLineWidth:X,setPolygonOffset:pt,setScissorTest:wt,activeTexture:At,bindTexture:Ot,unbindTexture:U,compressedTexImage2D:M,compressedTexImage3D:Q,texImage2D:Kt,texImage3D:Mt,updateUBOMapping:ie,uniformBlockBinding:qt,texStorage2D:Nt,texStorage3D:Qt,texSubImage2D:ht,texSubImage3D:gt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Bt,scissor:Rt,viewport:$t,reset:ue}}function c2(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new me,v=new WeakMap;let m;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(U,M){return b?new OffscreenCanvas(U,M):Nu("canvas")}function A(U,M,Q){let ht=1;const gt=Ot(U);if((gt.width>Q||gt.height>Q)&&(ht=Q/Math.max(gt.width,gt.height)),ht<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ut=Math.floor(ht*gt.width),Bt=Math.floor(ht*gt.height);m===void 0&&(m=T(ut,Bt));const Nt=M?T(ut,Bt):m;return Nt.width=ut,Nt.height=Bt,Nt.getContext("2d").drawImage(U,0,0,ut,Bt),de("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ut+"x"+Bt+")."),Nt}else return"data"in U&&de("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),U;return U}function y(U){return U.generateMipmaps}function _(U){o.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,M,Q,ht,gt=!1){if(U!==null){if(o[U]!==void 0)return o[U];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ut=M;if(M===o.RED&&(Q===o.FLOAT&&(ut=o.R32F),Q===o.HALF_FLOAT&&(ut=o.R16F),Q===o.UNSIGNED_BYTE&&(ut=o.R8)),M===o.RED_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.R8UI),Q===o.UNSIGNED_SHORT&&(ut=o.R16UI),Q===o.UNSIGNED_INT&&(ut=o.R32UI),Q===o.BYTE&&(ut=o.R8I),Q===o.SHORT&&(ut=o.R16I),Q===o.INT&&(ut=o.R32I)),M===o.RG&&(Q===o.FLOAT&&(ut=o.RG32F),Q===o.HALF_FLOAT&&(ut=o.RG16F),Q===o.UNSIGNED_BYTE&&(ut=o.RG8)),M===o.RG_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RG8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RG16UI),Q===o.UNSIGNED_INT&&(ut=o.RG32UI),Q===o.BYTE&&(ut=o.RG8I),Q===o.SHORT&&(ut=o.RG16I),Q===o.INT&&(ut=o.RG32I)),M===o.RGB_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RGB8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RGB16UI),Q===o.UNSIGNED_INT&&(ut=o.RGB32UI),Q===o.BYTE&&(ut=o.RGB8I),Q===o.SHORT&&(ut=o.RGB16I),Q===o.INT&&(ut=o.RGB32I)),M===o.RGBA_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RGBA8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RGBA16UI),Q===o.UNSIGNED_INT&&(ut=o.RGBA32UI),Q===o.BYTE&&(ut=o.RGBA8I),Q===o.SHORT&&(ut=o.RGBA16I),Q===o.INT&&(ut=o.RGBA32I)),M===o.RGB&&(Q===o.UNSIGNED_INT_5_9_9_9_REV&&(ut=o.RGB9_E5),Q===o.UNSIGNED_INT_10F_11F_11F_REV&&(ut=o.R11F_G11F_B10F)),M===o.RGBA){const Bt=gt?Du:ze.getTransfer(ht);Q===o.FLOAT&&(ut=o.RGBA32F),Q===o.HALF_FLOAT&&(ut=o.RGBA16F),Q===o.UNSIGNED_BYTE&&(ut=Bt===Ye?o.SRGB8_ALPHA8:o.RGBA8),Q===o.UNSIGNED_SHORT_4_4_4_4&&(ut=o.RGBA4),Q===o.UNSIGNED_SHORT_5_5_5_1&&(ut=o.RGB5_A1)}return(ut===o.R16F||ut===o.R32F||ut===o.RG16F||ut===o.RG32F||ut===o.RGBA16F||ut===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ut}function D(U,M){let Q;return U?M===null||M===tr||M===yl?Q=o.DEPTH24_STENCIL8:M===Da?Q=o.DEPTH32F_STENCIL8:M===Sl&&(Q=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===tr||M===yl?Q=o.DEPTH_COMPONENT24:M===Da?Q=o.DEPTH_COMPONENT32F:M===Sl&&(Q=o.DEPTH_COMPONENT16),Q}function z(U,M){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==pi&&U.minFilter!==wi?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function L(U){const M=U.target;M.removeEventListener("dispose",L),q(M),M.isVideoTexture&&v.delete(M)}function O(U){const M=U.target;M.removeEventListener("dispose",O),R(M)}function q(U){const M=r.get(U);if(M.__webglInit===void 0)return;const Q=U.source,ht=S.get(Q);if(ht){const gt=ht[M.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&C(U),Object.keys(ht).length===0&&S.delete(Q)}r.remove(U)}function C(U){const M=r.get(U);o.deleteTexture(M.__webglTexture);const Q=U.source,ht=S.get(Q);delete ht[M.__cacheKey],h.memory.textures--}function R(U){const M=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(M.__webglFramebuffer[ht]))for(let gt=0;gt<M.__webglFramebuffer[ht].length;gt++)o.deleteFramebuffer(M.__webglFramebuffer[ht][gt]);else o.deleteFramebuffer(M.__webglFramebuffer[ht]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[ht])}else{if(Array.isArray(M.__webglFramebuffer))for(let ht=0;ht<M.__webglFramebuffer.length;ht++)o.deleteFramebuffer(M.__webglFramebuffer[ht]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ht=0;ht<M.__webglColorRenderbuffer.length;ht++)M.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[ht]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Q=U.textures;for(let ht=0,gt=Q.length;ht<gt;ht++){const ut=r.get(Q[ht]);ut.__webglTexture&&(o.deleteTexture(ut.__webglTexture),h.memory.textures--),r.remove(Q[ht])}r.remove(U)}let G=0;function k(){G=0}function ct(){const U=G;return U>=l.maxTextures&&de("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),G+=1,U}function xt(U){const M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function at(U,M){const Q=r.get(U);if(U.isVideoTexture&&wt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){const ht=U.image;if(ht===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{$(Q,U,M);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,Q.__webglTexture,o.TEXTURE0+M)}function Y(U,M){const Q=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){$(Q,U,M);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,Q.__webglTexture,o.TEXTURE0+M)}function rt(U,M){const Q=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){$(Q,U,M);return}i.bindTexture(o.TEXTURE_3D,Q.__webglTexture,o.TEXTURE0+M)}function tt(U,M){const Q=r.get(U);if(U.version>0&&Q.__version!==U.version){st(Q,U,M);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture,o.TEXTURE0+M)}const yt={[lp]:o.REPEAT,[wa]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},St={[pi]:o.NEAREST,[NM]:o.NEAREST_MIPMAP_NEAREST,[tu]:o.NEAREST_MIPMAP_LINEAR,[wi]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},Lt={[zM]:o.NEVER,[VM]:o.ALWAYS,[IM]:o.LESS,[Pv]:o.LEQUAL,[BM]:o.EQUAL,[GM]:o.GEQUAL,[FM]:o.GREATER,[HM]:o.NOTEQUAL};function se(U,M){if(M.type===Da&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wi||M.magFilter===_d||M.magFilter===tu||M.magFilter===$s||M.minFilter===wi||M.minFilter===_d||M.minFilter===tu||M.minFilter===$s)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,yt[M.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,yt[M.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,yt[M.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[M.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[M.minFilter]),M.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pi||M.minFilter!==tu&&M.minFilter!==$s||M.type===Da&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function ye(U,M){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",L));const ht=M.source;let gt=S.get(ht);gt===void 0&&(gt={},S.set(ht,gt));const ut=xt(M);if(ut!==U.__cacheKey){gt[ut]===void 0&&(gt[ut]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Q=!0),gt[ut].usedTimes++;const Bt=gt[U.__cacheKey];Bt!==void 0&&(gt[U.__cacheKey].usedTimes--,Bt.usedTimes===0&&C(M)),U.__cacheKey=ut,U.__webglTexture=gt[ut].texture}return Q}function B(U,M,Q){return Math.floor(Math.floor(U/Q)/M)}function mt(U,M,Q,ht){const ut=U.updateRanges;if(ut.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,Q,ht,M.data);else{ut.sort((Mt,Rt)=>Mt.start-Rt.start);let Bt=0;for(let Mt=1;Mt<ut.length;Mt++){const Rt=ut[Bt],$t=ut[Mt],ie=Rt.start+Rt.count,qt=B($t.start,M.width,4),ue=B(Rt.start,M.width,4);$t.start<=ie+1&&qt===ue&&B($t.start+$t.count-1,M.width,4)===qt?Rt.count=Math.max(Rt.count,$t.start+$t.count-Rt.start):(++Bt,ut[Bt]=$t)}ut.length=Bt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,Rt=ut.length;Mt<Rt;Mt++){const $t=ut[Mt],ie=Math.floor($t.start/4),qt=Math.ceil($t.count/4),ue=ie%M.width,H=Math.floor(ie/M.width),Gt=qt,zt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ue),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),i.texSubImage2D(o.TEXTURE_2D,0,ue,H,Gt,zt,Q,ht,M.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function $(U,M,Q){let ht=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=o.TEXTURE_3D);const gt=ye(U,M),ut=M.source;i.bindTexture(ht,U.__webglTexture,o.TEXTURE0+Q);const Bt=r.get(ut);if(ut.version!==Bt.__version||gt===!0){i.activeTexture(o.TEXTURE0+Q);const Nt=ze.getPrimaries(ze.workingColorSpace),Qt=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),Kt=M.colorSpace===xs||Nt===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Mt=A(M.image,!1,l.maxTextureSize);Mt=At(M,Mt);const Rt=f.convert(M.format,M.colorSpace),$t=f.convert(M.type);let ie=N(M.internalFormat,Rt,$t,M.colorSpace,M.isVideoTexture);se(ht,M);let qt;const ue=M.mipmaps,H=M.isVideoTexture!==!0,Gt=Bt.__version===void 0||gt===!0,zt=ut.dataReady,It=z(M,Mt);if(M.isDepthTexture)ie=D(M.format===Ml,M.type),Gt&&(H?i.texStorage2D(o.TEXTURE_2D,1,ie,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Rt,$t,null));else if(M.isDataTexture)if(ue.length>0){H&&Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,ue[0].width,ue[0].height);for(let Ct=0,bt=ue.length;Ct<bt;Ct++)qt=ue[Ct],H?zt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,qt.width,qt.height,Rt,$t,qt.data):i.texImage2D(o.TEXTURE_2D,Ct,ie,qt.width,qt.height,0,Rt,$t,qt.data);M.generateMipmaps=!1}else H?(Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,Mt.width,Mt.height),zt&&mt(M,Mt,Rt,$t)):i.texImage2D(o.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,Rt,$t,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&Gt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ie,ue[0].width,ue[0].height,Mt.depth);for(let Ct=0,bt=ue.length;Ct<bt;Ct++)if(qt=ue[Ct],M.format!==Hi)if(Rt!==null)if(H){if(zt)if(M.layerUpdates.size>0){const jt=Z_(qt.width,qt.height,M.format,M.type);for(const fe of M.layerUpdates){const je=qt.data.subarray(fe*jt/qt.data.BYTES_PER_ELEMENT,(fe+1)*jt/qt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,fe,qt.width,qt.height,1,Rt,je)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,qt.width,qt.height,Mt.depth,Rt,qt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,ie,qt.width,qt.height,Mt.depth,0,qt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?zt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,qt.width,qt.height,Mt.depth,Rt,$t,qt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,ie,qt.width,qt.height,Mt.depth,0,Rt,$t,qt.data)}else{H&&Gt&&i.texStorage2D(o.TEXTURE_2D,It,ie,ue[0].width,ue[0].height);for(let Ct=0,bt=ue.length;Ct<bt;Ct++)qt=ue[Ct],M.format!==Hi?Rt!==null?H?zt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,qt.width,qt.height,Rt,qt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,ie,qt.width,qt.height,0,qt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?zt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,qt.width,qt.height,Rt,$t,qt.data):i.texImage2D(o.TEXTURE_2D,Ct,ie,qt.width,qt.height,0,Rt,$t,qt.data)}else if(M.isDataArrayTexture)if(H){if(Gt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ie,Mt.width,Mt.height,Mt.depth),zt)if(M.layerUpdates.size>0){const Ct=Z_(Mt.width,Mt.height,M.format,M.type);for(const bt of M.layerUpdates){const jt=Mt.data.subarray(bt*Ct/Mt.data.BYTES_PER_ELEMENT,(bt+1)*Ct/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,bt,Mt.width,Mt.height,1,Rt,$t,jt)}M.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,Rt,$t,Mt.data);else if(M.isData3DTexture)H?(Gt&&i.texStorage3D(o.TEXTURE_3D,It,ie,Mt.width,Mt.height,Mt.depth),zt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,Rt,$t,Mt.data);else if(M.isFramebufferTexture){if(Gt)if(H)i.texStorage2D(o.TEXTURE_2D,It,ie,Mt.width,Mt.height);else{let Ct=Mt.width,bt=Mt.height;for(let jt=0;jt<It;jt++)i.texImage2D(o.TEXTURE_2D,jt,ie,Ct,bt,0,Rt,$t,null),Ct>>=1,bt>>=1}}else if(ue.length>0){if(H&&Gt){const Ct=Ot(ue[0]);i.texStorage2D(o.TEXTURE_2D,It,ie,Ct.width,Ct.height)}for(let Ct=0,bt=ue.length;Ct<bt;Ct++)qt=ue[Ct],H?zt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,Rt,$t,qt):i.texImage2D(o.TEXTURE_2D,Ct,ie,Rt,$t,qt);M.generateMipmaps=!1}else if(H){if(Gt){const Ct=Ot(Mt);i.texStorage2D(o.TEXTURE_2D,It,ie,Ct.width,Ct.height)}zt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Rt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ie,Rt,$t,Mt);y(M)&&_(ht),Bt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function st(U,M,Q){if(M.image.length!==6)return;const ht=ye(U,M),gt=M.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+Q);const ut=r.get(gt);if(gt.version!==ut.__version||ht===!0){i.activeTexture(o.TEXTURE0+Q);const Bt=ze.getPrimaries(ze.workingColorSpace),Nt=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),Qt=M.colorSpace===xs||Bt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let bt=0;bt<6;bt++)!Kt&&!Mt?Rt[bt]=A(M.image[bt],!0,l.maxCubemapSize):Rt[bt]=Mt?M.image[bt].image:M.image[bt],Rt[bt]=At(M,Rt[bt]);const $t=Rt[0],ie=f.convert(M.format,M.colorSpace),qt=f.convert(M.type),ue=N(M.internalFormat,ie,qt,M.colorSpace),H=M.isVideoTexture!==!0,Gt=ut.__version===void 0||ht===!0,zt=gt.dataReady;let It=z(M,$t);se(o.TEXTURE_CUBE_MAP,M);let Ct;if(Kt){H&&Gt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ue,$t.width,$t.height);for(let bt=0;bt<6;bt++){Ct=Rt[bt].mipmaps;for(let jt=0;jt<Ct.length;jt++){const fe=Ct[jt];M.format!==Hi?ie!==null?H?zt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,fe.width,fe.height,ie,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,ue,fe.width,fe.height,0,fe.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,fe.width,fe.height,ie,qt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,ue,fe.width,fe.height,0,ie,qt,fe.data)}}}else{if(Ct=M.mipmaps,H&&Gt){Ct.length>0&&It++;const bt=Ot(Rt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ue,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Mt){H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Rt[bt].width,Rt[bt].height,ie,qt,Rt[bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,Rt[bt].width,Rt[bt].height,0,ie,qt,Rt[bt].data);for(let jt=0;jt<Ct.length;jt++){const je=Ct[jt].image[bt].image;H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,je.width,je.height,ie,qt,je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,ue,je.width,je.height,0,ie,qt,je.data)}}else{H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ie,qt,Rt[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,ie,qt,Rt[bt]);for(let jt=0;jt<Ct.length;jt++){const fe=Ct[jt];H?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,ie,qt,fe.image[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,ue,ie,qt,fe.image[bt])}}}y(M)&&_(o.TEXTURE_CUBE_MAP),ut.__version=gt.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Et(U,M,Q,ht,gt,ut){const Bt=f.convert(Q.format,Q.colorSpace),Nt=f.convert(Q.type),Qt=N(Q.internalFormat,Bt,Nt,Q.colorSpace),Kt=r.get(M),Mt=r.get(Q);if(Mt.__renderTarget=M,!Kt.__hasExternalTextures){const Rt=Math.max(1,M.width>>ut),$t=Math.max(1,M.height>>ut);gt===o.TEXTURE_3D||gt===o.TEXTURE_2D_ARRAY?i.texImage3D(gt,ut,Qt,Rt,$t,M.depth,0,Bt,Nt,null):i.texImage2D(gt,ut,Qt,Rt,$t,0,Bt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,gt,Mt.__webglTexture,0,X(M)):(gt===o.TEXTURE_2D||gt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,gt,Mt.__webglTexture,ut),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(U,M,Q){if(o.bindRenderbuffer(o.RENDERBUFFER,U),M.depthBuffer){const ht=M.depthTexture,gt=ht&&ht.isDepthTexture?ht.type:null,ut=D(M.stencilBuffer,gt),Bt=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=X(M);pt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ut,M.width,M.height):Q?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ut,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,ut,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,U)}else{const ht=M.textures;for(let gt=0;gt<ht.length;gt++){const ut=ht[gt],Bt=f.convert(ut.format,ut.colorSpace),Nt=f.convert(ut.type),Qt=N(ut.internalFormat,Bt,Nt,ut.colorSpace),Kt=X(M);Q&&pt(M)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,Qt,M.width,M.height):pt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,Qt,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ut(U,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=r.get(M.depthTexture);ht.__renderTarget=M,(!ht.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),at(M.depthTexture,0);const gt=ht.__webglTexture,ut=X(M);if(M.depthTexture.format===bl)pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,gt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,gt,0);else if(M.depthTexture.format===Ml)pt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,gt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Tt(U){const M=r.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){const ht=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){const gt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",gt)};ht.addEventListener("dispose",gt),M.__depthDisposeCallback=gt}M.__boundDepthTexture=ht}if(U.depthTexture&&!M.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const ht=U.texture.mipmaps;ht&&ht.length>0?Ut(M.__webglFramebuffer[0],U):Ut(M.__webglFramebuffer,U)}else if(Q){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=o.createRenderbuffer(),Ft(M.__webglDepthbuffer[ht],U,!1);else{const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,ut)}}else{const ht=U.texture.mipmaps;if(ht&&ht.length>0?i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),Ft(M.__webglDepthbuffer,U,!1);else{const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,ut)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Wt(U,M,Q){const ht=r.get(U);M!==void 0&&Et(ht.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Q!==void 0&&Tt(U)}function oe(U){const M=U.texture,Q=r.get(U),ht=r.get(M);U.addEventListener("dispose",O);const gt=U.textures,ut=U.isWebGLCubeRenderTarget===!0,Bt=gt.length>1;if(Bt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=M.version,h.memory.textures++),ut){Q.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[Nt]=[];for(let Qt=0;Qt<M.mipmaps.length;Qt++)Q.__webglFramebuffer[Nt][Qt]=o.createFramebuffer()}else Q.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Nt=0;Nt<M.mipmaps.length;Nt++)Q.__webglFramebuffer[Nt]=o.createFramebuffer()}else Q.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let Nt=0,Qt=gt.length;Nt<Qt;Nt++){const Kt=r.get(gt[Nt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&pt(U)===!1){Q.__webglMultisampledFramebuffer=o.createFramebuffer(),Q.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Nt=0;Nt<gt.length;Nt++){const Qt=gt[Nt];Q.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Q.__webglColorRenderbuffer[Nt]);const Kt=f.convert(Qt.format,Qt.colorSpace),Mt=f.convert(Qt.type),Rt=N(Qt.internalFormat,Kt,Mt,Qt.colorSpace,U.isXRRenderTarget===!0),$t=X(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Rt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Q.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=o.createRenderbuffer(),Ft(Q.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ut){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),se(o.TEXTURE_CUBE_MAP,M);for(let Nt=0;Nt<6;Nt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Qt=0;Qt<M.mipmaps.length;Qt++)Et(Q.__webglFramebuffer[Nt][Qt],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Qt);else Et(Q.__webglFramebuffer[Nt],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(M)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Bt){for(let Nt=0,Qt=gt.length;Nt<Qt;Nt++){const Kt=gt[Nt],Mt=r.get(Kt);let Rt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Rt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,Mt.__webglTexture),se(Rt,Kt),Et(Q.__webglFramebuffer,U,Kt,o.COLOR_ATTACHMENT0+Nt,Rt,0),y(Kt)&&_(Rt)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Nt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,ht.__webglTexture),se(Nt,M),M.mipmaps&&M.mipmaps.length>0)for(let Qt=0;Qt<M.mipmaps.length;Qt++)Et(Q.__webglFramebuffer[Qt],U,M,o.COLOR_ATTACHMENT0,Nt,Qt);else Et(Q.__webglFramebuffer,U,M,o.COLOR_ATTACHMENT0,Nt,0);y(M)&&_(Nt),i.unbindTexture()}U.depthBuffer&&Tt(U)}function Ie(U){const M=U.textures;for(let Q=0,ht=M.length;Q<ht;Q++){const gt=M[Q];if(y(gt)){const ut=P(U),Bt=r.get(gt).__webglTexture;i.bindTexture(ut,Bt),_(ut),i.unbindTexture()}}}const F=[],le=[];function Jt(U){if(U.samples>0){if(pt(U)===!1){const M=U.textures,Q=U.width,ht=U.height;let gt=o.COLOR_BUFFER_BIT;const ut=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=r.get(U),Nt=M.length>1;if(Nt)for(let Kt=0;Kt<M.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Qt=U.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Kt=0;Kt<M.length;Kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(gt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(gt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Kt]);const Mt=r.get(M[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,Q,ht,0,0,Q,ht,gt,o.NEAREST),x===!0&&(F.length=0,le.length=0,F.push(o.COLOR_ATTACHMENT0+Kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(F.push(ut),le.push(ut),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,F))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Kt=0;Kt<M.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Kt]);const Mt=r.get(M[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,Mt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&x){const M=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function X(U){return Math.min(l.maxSamples,U.samples)}function pt(U){const M=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(U){const M=h.render.frame;v.get(U)!==M&&(v.set(U,M),U.update())}function At(U,M){const Q=U.colorSpace,ht=U.format,gt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==fo&&Q!==xs&&(ze.getTransfer(Q)===Ye?(ht!==Hi||gt!==na)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",Q)),M}function Ot(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=ct,this.resetTextureUnits=k,this.setTexture2D=at,this.setTexture2DArray=Y,this.setTexture3D=rt,this.setTextureCube=tt,this.rebindTextures=Wt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pt}function u2(o,e){function i(r,l=xs){let f;const h=ze.getTransfer(l);if(r===na)return o.UNSIGNED_BYTE;if(r===qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Yp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rv)return o.BYTE;if(r===Cv)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===kp)return o.INT;if(r===tr)return o.UNSIGNED_INT;if(r===Da)return o.FLOAT;if(r===po)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Nv)return o.RGB;if(r===Hi)return o.RGBA;if(r===bl)return o.DEPTH_COMPONENT;if(r===Ml)return o.DEPTH_STENCIL;if(r===Lv)return o.RED;if(r===Wp)return o.RED_INTEGER;if(r===jp)return o.RG;if(r===Zp)return o.RG_INTEGER;if(r===Kp)return o.RGBA_INTEGER;if(r===Mu||r===Eu||r===Tu||r===Au)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===hp||r===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===xp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gp||r===_p||r===vp||r===Sp||r===yp||r===bp||r===Mp||r===Ep||r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`;class d2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new jv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Oa({vertexShader:f2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new La(new Rl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p2 extends ir{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",x=1,p=null,v=null,m=null,S=null,b=null,T=null;const A=typeof XRWebGLBinding<"u",y=new d2,_={},P=i.getContextAttributes();let N=null,D=null;const z=[],L=[],O=new me;let q=null;const C=new Ci;C.viewport=new rn;const R=new Ci;R.viewport=new rn;const G=[C,R],k=new UE;let ct=null,xt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getGripSpace()},this.getHand=function($){let st=z[$];return st===void 0&&(st=new Hd,z[$]=st),st.getHandSpace()};function at($){const st=L.indexOf($.inputSource);if(st===-1)return;const Et=z[st];Et!==void 0&&(Et.update($.inputSource,$.frame,p||h),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",rt);for(let $=0;$<z.length;$++){const st=L[$];st!==null&&(L[$]=null,z[$].disconnect(st))}ct=null,xt=null,y.reset();for(const $ in _)delete _[$];e.setRenderTarget(N),b=null,S=null,m=null,l=null,D=null,mt.stop(),r.isPresenting=!1,e.setPixelRatio(q),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",rt),P.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,Ut=null;P.depth&&(Ut=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=P.stencil?Ml:bl,Ft=P.stencil?yl:tr);const Tt={colorFormat:i.RGBA8,depthFormat:Ut,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(Tt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new nr(S.textureWidth,S.textureHeight,{format:Hi,type:na,depthTexture:new Wv(S.textureWidth,S.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Et={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(l,i,Et),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),D=new nr(b.framebufferWidth,b.framebufferHeight,{format:Hi,type:na,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),p=null,h=await l.requestReferenceSpace(d),mt.setContext(l),mt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function rt($){for(let st=0;st<$.removed.length;st++){const Et=$.removed[st],Ft=L.indexOf(Et);Ft>=0&&(L[Ft]=null,z[Ft].disconnect(Et))}for(let st=0;st<$.added.length;st++){const Et=$.added[st];let Ft=L.indexOf(Et);if(Ft===-1){for(let Tt=0;Tt<z.length;Tt++)if(Tt>=L.length){L.push(Et),Ft=Tt;break}else if(L[Tt]===null){L[Tt]=Et,Ft=Tt;break}if(Ft===-1)break}const Ut=z[Ft];Ut&&Ut.connect(Et)}}const tt=new lt,yt=new lt;function St($,st,Et){tt.setFromMatrixPosition(st.matrixWorld),yt.setFromMatrixPosition(Et.matrixWorld);const Ft=tt.distanceTo(yt),Ut=st.projectionMatrix.elements,Tt=Et.projectionMatrix.elements,Wt=Ut[14]/(Ut[10]-1),oe=Ut[14]/(Ut[10]+1),Ie=(Ut[9]+1)/Ut[5],F=(Ut[9]-1)/Ut[5],le=(Ut[8]-1)/Ut[0],Jt=(Tt[8]+1)/Tt[0],X=Wt*le,pt=Wt*Jt,wt=Ft/(-le+Jt),At=wt*-le;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(At),$.translateZ(wt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ut[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ot=Wt+wt,U=oe+wt,M=X-At,Q=pt+(Ft-At),ht=Ie*oe/U*Ot,gt=F*oe/U*Ot;$.projectionMatrix.makePerspective(M,Q,ht,gt,Ot,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Lt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let st=$.near,Et=$.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(Et=y.depthFar)),k.near=R.near=C.near=st,k.far=R.far=C.far=Et,(ct!==k.near||xt!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),ct=k.near,xt=k.far),k.layers.mask=$.layers.mask|6,C.layers.mask=k.layers.mask&3,R.layers.mask=k.layers.mask&5;const Ft=$.parent,Ut=k.cameras;Lt(k,Ft);for(let Tt=0;Tt<Ut.length;Tt++)Lt(Ut[Tt],Ft);Ut.length===2?St(k,C,R):k.projectionMatrix.copy(C.projectionMatrix),se($,k,Ft)};function se($,st,Et){Et===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(S===null&&b===null))return x},this.setFoveation=function($){x=$,S!==null&&(S.fixedFoveation=$),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function($){return _[$]};let ye=null;function B($,st){if(v=st.getViewerPose(p||h),T=st,v!==null){const Et=v.views;b!==null&&(e.setRenderTargetFramebuffer(D,b.framebuffer),e.setRenderTarget(D));let Ft=!1;Et.length!==k.cameras.length&&(k.cameras.length=0,Ft=!0);for(let oe=0;oe<Et.length;oe++){const Ie=Et[oe];let F=null;if(b!==null)F=b.getViewport(Ie);else{const Jt=m.getViewSubImage(S,Ie);F=Jt.viewport,oe===0&&(e.setRenderTargetTextures(D,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(D))}let le=G[oe];le===void 0&&(le=new Ci,le.layers.enable(oe),le.viewport=new rn,G[oe]=le),le.matrix.fromArray(Ie.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ie.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(F.x,F.y,F.width,F.height),oe===0&&(k.matrix.copy(le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ft===!0&&k.cameras.push(le)}const Ut=l.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){m=r.getBinding();const oe=m.getDepthInformation(Et[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,l.renderState)}if(Ut&&Ut.includes("camera-access")&&A){e.state.unbindTexture(),m=r.getBinding();for(let oe=0;oe<Et.length;oe++){const Ie=Et[oe].camera;if(Ie){let F=_[Ie];F||(F=new jv,_[Ie]=F);const le=m.getCameraImage(Ie);F.sourceTexture=le}}}}for(let Et=0;Et<z.length;Et++){const Ft=L[Et],Ut=z[Et];Ft!==null&&Ut!==void 0&&Ut.update(Ft,st,p||h)}ye&&ye($,st),st.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:st}),T=null}const mt=new Qv;mt.setAnimationLoop(B),this.setAnimationLoop=function($){ye=$},this.dispose=function(){}}}const Zs=new ia,m2=new on;function x2(o,e){function i(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,Xv(o)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function l(y,_,P,N,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(y,_):_.isMeshToonMaterial?(f(y,_),m(y,_)):_.isMeshPhongMaterial?(f(y,_),v(y,_)):_.isMeshStandardMaterial?(f(y,_),S(y,_),_.isMeshPhysicalMaterial&&b(y,_,D)):_.isMeshMatcapMaterial?(f(y,_),T(y,_)):_.isMeshDepthMaterial?f(y,_):_.isMeshDistanceMaterial?(f(y,_),A(y,_)):_.isMeshNormalMaterial?f(y,_):_.isLineBasicMaterial?(h(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?x(y,_,P,N):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,i(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===ni&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,i(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===ni&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,i(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,i(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const P=e.get(_),N=P.envMap,D=P.envMapRotation;N&&(y.envMap.value=N,Zs.copy(D),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),y.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(Zs)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,y.aoMapTransform))}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function x(y,_,P,N){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*P,y.scale.value=N*.5,_.map&&(y.map.value=_.map,i(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function v(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function m(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function S(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function b(y,_,P){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ni&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,_){_.matcap&&(y.matcap.value=_.matcap)}function A(y,_){const P=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function g2(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(P,N){const D=N.program;r.uniformBlockBinding(P,D)}function p(P,N){let D=l[P.id];D===void 0&&(T(P),D=v(P),l[P.id]=D,P.addEventListener("dispose",y));const z=N.program;r.updateUBOMapping(P,z);const L=e.render.frame;f[P.id]!==L&&(S(P),f[P.id]=L)}function v(P){const N=m();P.__bindingPointIndex=N;const D=o.createBuffer(),z=P.__size,L=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,z,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const N=l[P.id],D=P.uniforms,z=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,O=D.length;L<O;L++){const q=Array.isArray(D[L])?D[L]:[D[L]];for(let C=0,R=q.length;C<R;C++){const G=q[C];if(b(G,L,C,z)===!0){const k=G.__offset,ct=Array.isArray(G.value)?G.value:[G.value];let xt=0;for(let at=0;at<ct.length;at++){const Y=ct[at],rt=A(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,k+xt,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,xt),xt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(P,N,D,z){const L=P.value,O=N+"_"+D;if(z[O]===void 0)return typeof L=="number"||typeof L=="boolean"?z[O]=L:z[O]=L.clone(),!0;{const q=z[O];if(typeof L=="number"||typeof L=="boolean"){if(q!==L)return z[O]=L,!0}else if(q.equals(L)===!1)return q.copy(L),!0}return!1}function T(P){const N=P.uniforms;let D=0;const z=16;for(let O=0,q=N.length;O<q;O++){const C=Array.isArray(N[O])?N[O]:[N[O]];for(let R=0,G=C.length;R<G;R++){const k=C[R],ct=Array.isArray(k.value)?k.value:[k.value];for(let xt=0,at=ct.length;xt<at;xt++){const Y=ct[xt],rt=A(Y),tt=D%z,yt=tt%rt.boundary,St=tt+yt;D+=yt,St!==0&&z-St<rt.storage&&(D+=z-St),k.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=D,D+=rt.storage}}}const L=D%z;return L>0&&(D+=z-L),P.__size=D,P.__cache={},this}function A(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):de("WebGLRenderer: Unsupported uniform value type.",P),N}function y(P){const N=P.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete f[N.id]}function _(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},f={}}return{bind:x,update:p,dispose:_}}const _2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ta=null;function v2(){return Ta===null&&(Ta=new _E(_2,32,32,jp,po),Ta.minFilter=wi,Ta.magFilter=wi,Ta.wrapS=wa,Ta.wrapT=wa,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}class S2{constructor(e={}){const{canvas:i=XM(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=h;const T=new Set([Kp,Zp,Wp]),A=new Set([na,tr,Sl,yl,qp,Yp]),y=new Uint32Array(4),_=new Int32Array(4);let P=null,N=null;const D=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1;this._outputColorSpace=Ri;let q=0,C=0,R=null,G=-1,k=null;const ct=new rn,xt=new rn;let at=null;const Y=new De(0);let rt=0,tt=i.width,yt=i.height,St=1,Lt=null,se=null;const ye=new rn(0,0,tt,yt),B=new rn(0,0,tt,yt);let mt=!1;const $=new $p;let st=!1,Et=!1;const Ft=new on,Ut=new lt,Tt=new rn,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ie(){return R===null?St:1}let F=r;function le(w,J){return i.getContext(w,J)}try{const w={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Xp}`),i.addEventListener("webglcontextlost",Ct,!1),i.addEventListener("webglcontextrestored",bt,!1),i.addEventListener("webglcontextcreationerror",jt,!1),F===null){const J="webgl2";if(F=le(J,w),F===null)throw le(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let Jt,X,pt,wt,At,Ot,U,M,Q,ht,gt,ut,Bt,Nt,Qt,Kt,Mt,Rt,$t,ie,qt,ue,H,Gt;function zt(){Jt=new CT(F),Jt.init(),ue=new u2(F,Jt),X=new vT(F,Jt,e,ue),pt=new l2(F,Jt),X.reversedDepthBuffer&&S&&pt.buffers.depth.setReversed(!0),wt=new UT(F),At=new ZA,Ot=new c2(F,Jt,pt,At,X,ue,wt),U=new yT(L),M=new RT(L),Q=new PE(F),H=new gT(F,Q),ht=new wT(F,Q,wt,H),gt=new LT(F,ht,Q,wt),$t=new NT(F,X,Ot),Kt=new ST(At),ut=new jA(L,U,M,Jt,X,H,Kt),Bt=new x2(L,At),Nt=new QA,Qt=new i2(Jt),Rt=new xT(L,U,M,pt,gt,b,x),Mt=new r2(L,gt,X),Gt=new g2(F,wt,X,pt),ie=new _T(F,Jt,wt),qt=new DT(F,Jt,wt),wt.programs=ut.programs,L.capabilities=X,L.extensions=Jt,L.properties=At,L.renderLists=Nt,L.shadowMap=Mt,L.state=pt,L.info=wt}zt();const It=new p2(L,F);this.xr=It,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(w){w!==void 0&&(St=w,this.setSize(tt,yt,!1))},this.getSize=function(w){return w.set(tt,yt)},this.setSize=function(w,J,ft=!0){if(It.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,yt=J,i.width=Math.floor(w*St),i.height=Math.floor(J*St),ft===!0&&(i.style.width=w+"px",i.style.height=J+"px"),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(tt*St,yt*St).floor()},this.setDrawingBufferSize=function(w,J,ft){tt=w,yt=J,St=ft,i.width=Math.floor(w*ft),i.height=Math.floor(J*ft),this.setViewport(0,0,w,J)},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,J,ft,dt){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,J,ft,dt),pt.viewport(ct.copy(ye).multiplyScalar(St).round())},this.getScissor=function(w){return w.copy(B)},this.setScissor=function(w,J,ft,dt){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,J,ft,dt),pt.scissor(xt.copy(B).multiplyScalar(St).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){pt.setScissorTest(mt=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,ft=!0){let dt=0;if(w){let et=!1;if(R!==null){const Dt=R.texture.format;et=T.has(Dt)}if(et){const Dt=R.texture.type,Pt=A.has(Dt),Vt=Rt.getClearColor(),kt=Rt.getClearAlpha(),ae=Vt.r,ce=Vt.g,ne=Vt.b;Pt?(y[0]=ae,y[1]=ce,y[2]=ne,y[3]=kt,F.clearBufferuiv(F.COLOR,0,y)):(_[0]=ae,_[1]=ce,_[2]=ne,_[3]=kt,F.clearBufferiv(F.COLOR,0,_))}else dt|=F.COLOR_BUFFER_BIT}J&&(dt|=F.DEPTH_BUFFER_BIT),ft&&(dt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ct,!1),i.removeEventListener("webglcontextrestored",bt,!1),i.removeEventListener("webglcontextcreationerror",jt,!1),Rt.dispose(),Nt.dispose(),Qt.dispose(),At.dispose(),U.dispose(),M.dispose(),gt.dispose(),H.dispose(),Gt.dispose(),ut.dispose(),It.dispose(),It.removeEventListener("sessionstart",Cl),It.removeEventListener("sessionend",wl),aa.stop()};function Ct(w){w.preventDefault(),T_("WebGLRenderer: Context Lost."),O=!0}function bt(){T_("WebGLRenderer: Context Restored."),O=!1;const w=wt.autoReset,J=Mt.enabled,ft=Mt.autoUpdate,dt=Mt.needsUpdate,et=Mt.type;zt(),wt.autoReset=w,Mt.enabled=J,Mt.autoUpdate=ft,Mt.needsUpdate=dt,Mt.type=et}function jt(w){un("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){const J=w.target;J.removeEventListener("dispose",fe),je(J)}function je(w){Ne(w),At.remove(w)}function Ne(w){const J=At.get(w).programs;J!==void 0&&(J.forEach(function(ft){ut.releaseProgram(ft)}),w.isShaderMaterial&&ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,ft,dt,et,Dt){J===null&&(J=Wt);const Pt=et.isMesh&&et.matrixWorld.determinant()<0,Vt=Ul(w,J,ft,dt,et);pt.setMaterial(dt,Pt);let kt=ft.index,ae=1;if(dt.wireframe===!0){if(kt=ht.getWireframeAttribute(ft),kt===void 0)return;ae=2}const ce=ft.drawRange,ne=ft.attributes.position;let be=ce.start*ae,Le=(ce.start+ce.count)*ae;Dt!==null&&(be=Math.max(be,Dt.start*ae),Le=Math.min(Le,(Dt.start+Dt.count)*ae)),kt!==null?(be=Math.max(be,0),Le=Math.min(Le,kt.count)):ne!=null&&(be=Math.max(be,0),Le=Math.min(Le,ne.count));const Ze=Le-be;if(Ze<0||Ze===1/0)return;H.setup(et,dt,Vt,ft,kt);let Ke,Ue=ie;if(kt!==null&&(Ke=Q.get(kt),Ue=qt,Ue.setIndex(Ke)),et.isMesh)dt.wireframe===!0?(pt.setLineWidth(dt.wireframeLinewidth*Ie()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(et.isLine){let te=dt.linewidth;te===void 0&&(te=1),pt.setLineWidth(te*Ie()),et.isLineSegments?Ue.setMode(F.LINES):et.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else et.isPoints?Ue.setMode(F.POINTS):et.isSprite&&Ue.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)El("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const te=et._multiDrawStarts,Ge=et._multiDrawCounts,Me=et._multiDrawCount,Pe=kt?Q.get(kt).bytesPerElement:1,sa=At.get(dt).currentProgram.getUniforms();for(let In=0;In<Me;In++)sa.setValue(F,"_gl_DrawID",In),Ue.render(te[In]/Pe,Ge[In])}else if(et.isInstancedMesh)Ue.renderInstances(be,Ze,et.count);else if(ft.isInstancedBufferGeometry){const te=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Ge=Math.min(ft.instanceCount,te);Ue.renderInstances(be,Ze,Ge)}else Ue.render(be,Ze)};function tn(w,J,ft){w.transparent===!0&&w.side===Ca&&w.forceSinglePass===!1?(w.side=ni,w.needsUpdate=!0,Gi(w,J,ft),w.side=vs,w.needsUpdate=!0,Gi(w,J,ft),w.side=Ca):Gi(w,J,ft)}this.compile=function(w,J,ft=null){ft===null&&(ft=w),N=Qt.get(ft),N.init(J),z.push(N),ft.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),w!==ft&&w.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),N.setupLights();const dt=new Set;return w.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let Pt=0;Pt<Dt.length;Pt++){const Vt=Dt[Pt];tn(Vt,ft,et),dt.add(Vt)}else tn(Dt,ft,et),dt.add(Dt)}),N=z.pop(),dt},this.compileAsync=function(w,J,ft=null){const dt=this.compile(w,J,ft);return new Promise(et=>{function Dt(){if(dt.forEach(function(Pt){At.get(Pt).currentProgram.isReady()&&dt.delete(Pt)}),dt.size===0){et(w);return}setTimeout(Dt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let fn=null;function Gn(w){fn&&fn(w)}function Cl(){aa.stop()}function wl(){aa.start()}const aa=new Qv;aa.setAnimationLoop(Gn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(w){fn=w,It.setAnimationLoop(w),w===null?aa.stop():aa.start()},It.addEventListener("sessionstart",Cl),It.addEventListener("sessionend",wl),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(J),J=It.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,J,R),N=Qt.get(w,z.length),N.init(J),z.push(N),Ft.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(Ft,ta,J.reversedDepth),Et=this.localClippingEnabled,st=Kt.init(this.clippingPlanes,Et),P=Nt.get(w,D.length),P.init(),D.push(P),It.enabled===!0&&It.isPresenting===!0){const Dt=L.xr.getDepthSensingMesh();Dt!==null&&Pa(Dt,J,-1/0,L.sortObjects)}Pa(w,J,0,L.sortObjects),P.finish(),L.sortObjects===!0&&P.sort(Lt,se),oe=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,oe&&Rt.addToRenderList(P,w),this.info.render.frame++,st===!0&&Kt.beginShadows();const ft=N.state.shadowsArray;Mt.render(ft,w,J),st===!0&&Kt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=P.opaque,et=P.transmissive;if(N.setupLights(),J.isArrayCamera){const Dt=J.cameras;if(et.length>0)for(let Pt=0,Vt=Dt.length;Pt<Vt;Pt++){const kt=Dt[Pt];ys(dt,et,w,kt)}oe&&Rt.render(w);for(let Pt=0,Vt=Dt.length;Pt<Vt;Pt++){const kt=Dt[Pt];Ss(P,w,kt,kt.viewport)}}else et.length>0&&ys(dt,et,w,J),oe&&Rt.render(w),Ss(P,w,J);R!==null&&C===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(L,w,J),H.resetDefaultState(),G=-1,k=null,z.pop(),z.length>0?(N=z[z.length-1],st===!0&&Kt.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?P=D[D.length-1]:P=null};function Pa(w,J,ft,dt){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)ft=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){dt&&Tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ft);const Pt=gt.update(w),Vt=w.material;Vt.visible&&P.push(w,Pt,Vt,ft,Tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const Pt=gt.update(w),Vt=w.material;if(dt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Tt.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Tt.copy(Pt.boundingSphere.center)),Tt.applyMatrix4(w.matrixWorld).applyMatrix4(Ft)),Array.isArray(Vt)){const kt=Pt.groups;for(let ae=0,ce=kt.length;ae<ce;ae++){const ne=kt[ae],be=Vt[ne.materialIndex];be&&be.visible&&P.push(w,Pt,be,ft,Tt.z,ne)}}else Vt.visible&&P.push(w,Pt,Vt,ft,Tt.z,null)}}const Dt=w.children;for(let Pt=0,Vt=Dt.length;Pt<Vt;Pt++)Pa(Dt[Pt],J,ft,dt)}function Ss(w,J,ft,dt){const{opaque:et,transmissive:Dt,transparent:Pt}=w;N.setupLightsView(ft),st===!0&&Kt.setGlobalState(L.clippingPlanes,ft),dt&&pt.viewport(ct.copy(dt)),et.length>0&&xi(et,J,ft),Dt.length>0&&xi(Dt,J,ft),Pt.length>0&&xi(Pt,J,ft),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ys(w,J,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[dt.id]===void 0&&(N.state.transmissionRenderTarget[dt.id]=new nr(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?po:na,minFilter:$s,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Dt=N.state.transmissionRenderTarget[dt.id],Pt=dt.viewport||ct;Dt.setSize(Pt.z*L.transmissionResolutionScale,Pt.w*L.transmissionResolutionScale);const Vt=L.getRenderTarget(),kt=L.getActiveCubeFace(),ae=L.getActiveMipmapLevel();L.setRenderTarget(Dt),L.getClearColor(Y),rt=L.getClearAlpha(),rt<1&&L.setClearColor(16777215,.5),L.clear(),oe&&Rt.render(ft);const ce=L.toneMapping;L.toneMapping=_s;const ne=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),N.setupLightsView(dt),st===!0&&Kt.setGlobalState(L.clippingPlanes,dt),xi(w,ft,dt),Ot.updateMultisampleRenderTarget(Dt),Ot.updateRenderTargetMipmap(Dt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Le=0,Ze=J.length;Le<Ze;Le++){const Ke=J[Le],{object:Ue,geometry:te,material:Ge,group:Me}=Ke;if(Ge.side===Ca&&Ue.layers.test(dt.layers)){const Pe=Ge.side;Ge.side=ni,Ge.needsUpdate=!0,bs(Ue,ft,dt,te,Ge,Me),Ge.side=Pe,Ge.needsUpdate=!0,be=!0}}be===!0&&(Ot.updateMultisampleRenderTarget(Dt),Ot.updateRenderTargetMipmap(Dt))}L.setRenderTarget(Vt,kt,ae),L.setClearColor(Y,rt),ne!==void 0&&(dt.viewport=ne),L.toneMapping=ce}function xi(w,J,ft){const dt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,Dt=w.length;et<Dt;et++){const Pt=w[et],{object:Vt,geometry:kt,group:ae}=Pt;let ce=Pt.material;ce.allowOverride===!0&&dt!==null&&(ce=dt),Vt.layers.test(ft.layers)&&bs(Vt,J,ft,kt,ce,ae)}}function bs(w,J,ft,dt,et,Dt){w.onBeforeRender(L,J,ft,dt,et,Dt),w.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),et.onBeforeRender(L,J,ft,dt,w,Dt),et.transparent===!0&&et.side===Ca&&et.forceSinglePass===!1?(et.side=ni,et.needsUpdate=!0,L.renderBufferDirect(ft,J,dt,et,w,Dt),et.side=vs,et.needsUpdate=!0,L.renderBufferDirect(ft,J,dt,et,w,Dt),et.side=Ca):L.renderBufferDirect(ft,J,dt,et,w,Dt),w.onAfterRender(L,J,ft,dt,et,Dt)}function Gi(w,J,ft){J.isScene!==!0&&(J=Wt);const dt=At.get(w),et=N.state.lights,Dt=N.state.shadowsArray,Pt=et.state.version,Vt=ut.getParameters(w,et.state,Dt,J,ft),kt=ut.getProgramCacheKey(Vt);let ae=dt.programs;dt.environment=w.isMeshStandardMaterial?J.environment:null,dt.fog=J.fog,dt.envMap=(w.isMeshStandardMaterial?M:U).get(w.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",fe),ae=new Map,dt.programs=ae);let ce=ae.get(kt);if(ce!==void 0){if(dt.currentProgram===ce&&dt.lightsStateVersion===Pt)return Dl(w,Vt),ce}else Vt.uniforms=ut.getUniforms(w),w.onBeforeCompile(Vt,L),ce=ut.acquireProgram(Vt,kt),ae.set(kt,ce),dt.uniforms=Vt.uniforms;const ne=dt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ne.clippingPlanes=Kt.uniform),Dl(w,Vt),dt.needsLights=Ms(w),dt.lightsStateVersion=Pt,dt.needsLights&&(ne.ambientLightColor.value=et.state.ambient,ne.lightProbe.value=et.state.probe,ne.directionalLights.value=et.state.directional,ne.directionalLightShadows.value=et.state.directionalShadow,ne.spotLights.value=et.state.spot,ne.spotLightShadows.value=et.state.spotShadow,ne.rectAreaLights.value=et.state.rectArea,ne.ltc_1.value=et.state.rectAreaLTC1,ne.ltc_2.value=et.state.rectAreaLTC2,ne.pointLights.value=et.state.point,ne.pointLightShadows.value=et.state.pointShadow,ne.hemisphereLights.value=et.state.hemi,ne.directionalShadowMap.value=et.state.directionalShadowMap,ne.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ne.spotShadowMap.value=et.state.spotShadowMap,ne.spotLightMatrix.value=et.state.spotLightMatrix,ne.spotLightMap.value=et.state.spotLightMap,ne.pointShadowMap.value=et.state.pointShadowMap,ne.pointShadowMatrix.value=et.state.pointShadowMatrix),dt.currentProgram=ce,dt.uniformsList=null,ce}function _o(w){if(w.uniformsList===null){const J=w.currentProgram.getUniforms();w.uniformsList=Cu.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Dl(w,J){const ft=At.get(w);ft.outputColorSpace=J.outputColorSpace,ft.batching=J.batching,ft.batchingColor=J.batchingColor,ft.instancing=J.instancing,ft.instancingColor=J.instancingColor,ft.instancingMorph=J.instancingMorph,ft.skinning=J.skinning,ft.morphTargets=J.morphTargets,ft.morphNormals=J.morphNormals,ft.morphColors=J.morphColors,ft.morphTargetsCount=J.morphTargetsCount,ft.numClippingPlanes=J.numClippingPlanes,ft.numIntersection=J.numClipIntersection,ft.vertexAlphas=J.vertexAlphas,ft.vertexTangents=J.vertexTangents,ft.toneMapping=J.toneMapping}function Ul(w,J,ft,dt,et){J.isScene!==!0&&(J=Wt),Ot.resetTextureUnits();const Dt=J.fog,Pt=dt.isMeshStandardMaterial?J.environment:null,Vt=R===null?L.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fo,kt=(dt.isMeshStandardMaterial?M:U).get(dt.envMap||Pt),ae=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ce=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ne=!!ft.morphAttributes.position,be=!!ft.morphAttributes.normal,Le=!!ft.morphAttributes.color;let Ze=_s;dt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=L.toneMapping);const Ke=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ue=Ke!==void 0?Ke.length:0,te=At.get(dt),Ge=N.state.lights;if(st===!0&&(Et===!0||w!==k)){const En=w===k&&dt.id===G;Kt.setState(dt,w,En)}let Me=!1;dt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ge.state.version||te.outputColorSpace!==Vt||et.isBatchedMesh&&te.batching===!1||!et.isBatchedMesh&&te.batching===!0||et.isBatchedMesh&&te.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&te.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&te.instancing===!1||!et.isInstancedMesh&&te.instancing===!0||et.isSkinnedMesh&&te.skinning===!1||!et.isSkinnedMesh&&te.skinning===!0||et.isInstancedMesh&&te.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&te.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&te.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&te.instancingMorph===!1&&et.morphTexture!==null||te.envMap!==kt||dt.fog===!0&&te.fog!==Dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Kt.numPlanes||te.numIntersection!==Kt.numIntersection)||te.vertexAlphas!==ae||te.vertexTangents!==ce||te.morphTargets!==ne||te.morphNormals!==be||te.morphColors!==Le||te.toneMapping!==Ze||te.morphTargetsCount!==Ue)&&(Me=!0):(Me=!0,te.__version=dt.version);let Pe=te.currentProgram;Me===!0&&(Pe=Gi(dt,J,et));let sa=!1,In=!1,za=!1;const Be=Pe.getUniforms(),ln=te.uniforms;if(pt.useProgram(Pe.program)&&(sa=!0,In=!0,za=!0),dt.id!==G&&(G=dt.id,In=!0),sa||k!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Be.setValue(F,"projectionMatrix",w.projectionMatrix),Be.setValue(F,"viewMatrix",w.matrixWorldInverse);const Dn=Be.map.cameraPosition;Dn!==void 0&&Dn.setValue(F,Ut.setFromMatrixPosition(w.matrixWorld)),X.logarithmicDepthBuffer&&Be.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Be.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,In=!0,za=!0)}if(et.isSkinnedMesh){Be.setOptional(F,et,"bindMatrix"),Be.setOptional(F,et,"bindMatrixInverse");const En=et.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Be.setValue(F,"boneTexture",En.boneTexture,Ot))}et.isBatchedMesh&&(Be.setOptional(F,et,"batchingTexture"),Be.setValue(F,"batchingTexture",et._matricesTexture,Ot),Be.setOptional(F,et,"batchingIdTexture"),Be.setValue(F,"batchingIdTexture",et._indirectTexture,Ot),Be.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&Be.setValue(F,"batchingColorTexture",et._colorsTexture,Ot));const jn=ft.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&$t.update(et,ft,Pe),(In||te.receiveShadow!==et.receiveShadow)&&(te.receiveShadow=et.receiveShadow,Be.setValue(F,"receiveShadow",et.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(ln.envMap.value=kt,ln.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&J.environment!==null&&(ln.envMapIntensity.value=J.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=v2()),In&&(Be.setValue(F,"toneMappingExposure",L.toneMappingExposure),te.needsLights&&vo(ln,za),Dt&&dt.fog===!0&&Bt.refreshFogUniforms(ln,Dt),Bt.refreshMaterialUniforms(ln,dt,St,yt,N.state.transmissionRenderTarget[w.id]),Cu.upload(F,_o(te),ln,Ot)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Cu.upload(F,_o(te),ln,Ot),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Be.setValue(F,"center",et.center),Be.setValue(F,"modelViewMatrix",et.modelViewMatrix),Be.setValue(F,"normalMatrix",et.normalMatrix),Be.setValue(F,"modelMatrix",et.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const En=dt.uniformsGroups;for(let Dn=0,So=En.length;Dn<So;Dn++){const ve=En[Dn];Gt.update(ve,Pe),Gt.bind(ve,Pe)}}return Pe}function vo(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Ms(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,J,ft){const dt=At.get(w);dt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),At.get(w.texture).__webglTexture=J,At.get(w.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){const ft=At.get(w);ft.__webglFramebuffer=J,ft.__useDefaultFramebuffer=J===void 0};const Gu=F.createFramebuffer();this.setRenderTarget=function(w,J=0,ft=0){R=w,q=J,C=ft;let dt=!0,et=null,Dt=!1,Pt=!1;if(w){const kt=At.get(w);if(kt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(F.FRAMEBUFFER,null),dt=!1;else if(kt.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(kt.__hasExternalTextures)Ot.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ne=w.depthTexture;if(kt.__boundDepthTexture!==ne){if(ne!==null&&At.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Pt=!0);const ce=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?et=ce[J][ft]:et=ce[J],Dt=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?et=At.get(w).__webglMultisampledFramebuffer:Array.isArray(ce)?et=ce[ft]:et=ce,ct.copy(w.viewport),xt.copy(w.scissor),at=w.scissorTest}else ct.copy(ye).multiplyScalar(St).floor(),xt.copy(B).multiplyScalar(St).floor(),at=mt;if(ft!==0&&(et=Gu),pt.bindFramebuffer(F.FRAMEBUFFER,et)&&dt&&pt.drawBuffers(w,et),pt.viewport(ct),pt.scissor(xt),pt.setScissorTest(at),Dt){const kt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,kt.__webglTexture,ft)}else if(Pt){const kt=J;for(let ae=0;ae<w.textures.length;ae++){const ce=At.get(w.textures[ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ae,ce.__webglTexture,ft,kt)}}else if(w!==null&&ft!==0){const kt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,ft)}G=-1},this.readRenderTargetPixels=function(w,J,ft,dt,et,Dt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){pt.bindFramebuffer(F.FRAMEBUFFER,kt);try{const ae=w.textures[Vt],ce=ae.format,ne=ae.type;if(!X.textureFormatReadable(ce)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(ne)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-dt&&ft>=0&&ft<=w.height-et&&(w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels(J,ft,dt,et,ue.convert(ce),ue.convert(ne),Dt))}finally{const ae=R!==null?At.get(R).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(w,J,ft,dt,et,Dt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt)if(J>=0&&J<=w.width-dt&&ft>=0&&ft<=w.height-et){pt.bindFramebuffer(F.FRAMEBUFFER,kt);const ae=w.textures[Vt],ce=ae.format,ne=ae.type;if(!X.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,Dt.byteLength,F.STREAM_READ),w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels(J,ft,dt,et,ue.convert(ce),ue.convert(ne),0);const Le=R!==null?At.get(R).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Le);const Ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await kM(F,Ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Dt),F.deleteBuffer(be),F.deleteSync(Ze),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,ft=0){const dt=Math.pow(2,-ft),et=Math.floor(w.image.width*dt),Dt=Math.floor(w.image.height*dt),Pt=J!==null?J.x:0,Vt=J!==null?J.y:0;Ot.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,ft,0,0,Pt,Vt,et,Dt),pt.unbindTexture()};const Nl=F.createFramebuffer(),Ll=F.createFramebuffer();this.copyTextureToTexture=function(w,J,ft=null,dt=null,et=0,Dt=null){Dt===null&&(et!==0?(El("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=et,et=0):Dt=0);let Pt,Vt,kt,ae,ce,ne,be,Le,Ze;const Ke=w.isCompressedTexture?w.mipmaps[Dt]:w.image;if(ft!==null)Pt=ft.max.x-ft.min.x,Vt=ft.max.y-ft.min.y,kt=ft.isBox3?ft.max.z-ft.min.z:1,ae=ft.min.x,ce=ft.min.y,ne=ft.isBox3?ft.min.z:0;else{const jn=Math.pow(2,-et);Pt=Math.floor(Ke.width*jn),Vt=Math.floor(Ke.height*jn),w.isDataArrayTexture?kt=Ke.depth:w.isData3DTexture?kt=Math.floor(Ke.depth*jn):kt=1,ae=0,ce=0,ne=0}dt!==null?(be=dt.x,Le=dt.y,Ze=dt.z):(be=0,Le=0,Ze=0);const Ue=ue.convert(J.format),te=ue.convert(J.type);let Ge;J.isData3DTexture?(Ot.setTexture3D(J,0),Ge=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ot.setTexture2DArray(J,0),Ge=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(J,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);const Me=F.getParameter(F.UNPACK_ROW_LENGTH),Pe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sa=F.getParameter(F.UNPACK_SKIP_PIXELS),In=F.getParameter(F.UNPACK_SKIP_ROWS),za=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,ce),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);const Be=w.isDataArrayTexture||w.isData3DTexture,ln=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){const jn=At.get(w),En=At.get(J),Dn=At.get(jn.__renderTarget),So=At.get(En.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let ve=0;ve<kt;ve++)Be&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(w).__webglTexture,et,ne+ve),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(J).__webglTexture,Dt,Ze+ve)),F.blitFramebuffer(ae,ce,Pt,Vt,be,Le,Pt,Vt,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||w.isRenderTargetTexture||At.has(w)){const jn=At.get(w),En=At.get(J);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Nl),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ll);for(let Dn=0;Dn<kt;Dn++)Be?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jn.__webglTexture,et,ne+Dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jn.__webglTexture,et),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,Dt,Ze+Dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,Dt),et!==0?F.blitFramebuffer(ae,ce,Pt,Vt,be,Le,Pt,Vt,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(Ge,Dt,be,Le,Ze+Dn,ae,ce,Pt,Vt):F.copyTexSubImage2D(Ge,Dt,be,Le,ae,ce,Pt,Vt);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ge,Dt,be,Le,Ze,Pt,Vt,kt,Ue,te,Ke.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,Dt,be,Le,Ze,Pt,Vt,kt,Ue,Ke.data):F.texSubImage3D(Ge,Dt,be,Le,Ze,Pt,Vt,kt,Ue,te,Ke):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Dt,be,Le,Pt,Vt,Ue,te,Ke.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Dt,be,Le,Ke.width,Ke.height,Ue,Ke.data):F.texSubImage2D(F.TEXTURE_2D,Dt,be,Le,Pt,Vt,Ue,te,Ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sa),F.pixelStorei(F.UNPACK_SKIP_ROWS,In),F.pixelStorei(F.UNPACK_SKIP_IMAGES,za),Dt===0&&J.generateMipmaps&&F.generateMipmap(Ge),pt.unbindTexture()},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){q=0,C=0,R=null,pt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const vv={type:"change"},em={type:"start"},nS={type:"end"},bu=new Jp,Sv=new ms,y2=Math.cos(70*YM.DEG2RAD),Sn=new lt,ei=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class b2 extends LE{constructor(e,i=null){super(e,i),this.state=We.NONE,this.target=new lt,this.cursor=new lt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:so.ROTATE,MIDDLE:so.DOLLY,RIGHT:so.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new lt,this._lastQuaternion=new er,this._lastTargetPosition=new lt,this._quat=new er().setFromUnitVectors(e.up,new lt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j_,this._sphericalDelta=new j_,this._scale=1,this._panOffset=new lt,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new lt,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E2.bind(this),this._onPointerDown=M2.bind(this),this._onPointerUp=T2.bind(this),this._onContextMenu=N2.bind(this),this._onMouseWheel=C2.bind(this),this._onKeyDown=w2.bind(this),this._onTouchStart=D2.bind(this),this._onTouchMove=U2.bind(this),this._onMouseDown=A2.bind(this),this._onMouseMove=R2.bind(this),this._interceptControlDown=L2.bind(this),this._interceptControlUp=O2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vv),this.update(),this.state=We.NONE}update(e=null){const i=this.object.position;Sn.copy(i).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ei:r>Math.PI&&(r-=ei),l<-Math.PI?l+=ei:l>Math.PI&&(l-=ei),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Sn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new lt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const p=new lt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(bu.origin.copy(this.object.position),bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bu.direction))<y2?this.object.lookAt(this.target):(Sv.setFromNormalAndCoplanarPoint(this.object.up,this.target),bu.intersectPlane(Sv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(vv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Sn.setFromMatrixColumn(i,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,i){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(i,1):(Sn.setFromMatrixColumn(i,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Sn.copy(l).sub(this.target);let f=Sn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new me,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function M2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function E2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function T2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nS),this.state=We.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function A2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=We.DOLLY;break;case so.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}break;case so.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(em)}function R2(o){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function C2(o){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(o.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(nS))}function w2(o){this.enabled!==!1&&this._handleKeyDown(o)}function D2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=We.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=We.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(em)}function U2(o){switch(this._trackPointer(o),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=We.NONE}}function N2(o){this.enabled!==!1&&o.preventDefault()}function L2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Hp=()=>{};function iS(){Hp(),Hp=()=>{}}function P2(o,e,i){iS();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},l=new gE;l.background=new De(3423568);const f=new Ci(42,9/16,.1,100);let h;try{h=new S2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new b2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,l.add(new RE(16777215,6713472,2.1));const x=new DE(16777215,2);x.position.set(4,7,5),l.add(x);const p=(_,P,N,D,z,L=l)=>{const O=new La(_,new EE({color:P}));return O.position.set(N,D,z),L.add(O),O};p(new Rl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,l.add(new NE(20,20,8884643,6712957));function v(_){const P=new _l;l.add(P),p(new Pu(.25,.65,4,8),_,0,1.03,0,P),p(new tm(.24,16,12),_,0,1.72,0,P);for(const N of[-.14,.14])p(new Pu(.095,.48,4,8),_,N,.37,0,P);return p(new xo(.12,.09,.1),2435382,0,1.72,.22,P),P}const m=v(8829413),S=v(14984842);p(new zu(.65,.65,.1,32),9205348,0,.85,0),p(new zu(.08,.12,.8,16),7234397,0,.4,0);function b(_=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),_){const P=r.angle*Math.PI/180,N=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(P)*N,r.height,Math.cos(P)*N),d.target.set(0,1,0),d.update()}}b();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,P,N,D,z]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const L=document.createElement("label");L.textContent=P+" ";const O=document.createElement("span");O.textContent=r[_],L.append(O);const q=document.createElement("input");q.type="range",q.min=N,q.max=D,q.step=z,q.value=r[_],q.addEventListener("input",()=>{r[_]=Number(q.value),O.textContent=q.value,b(!["a","az","b","bz"].includes(_)),i()}),L.append(q),T.append(L)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(l,f)}y(),Hp=()=>{cancelAnimationFrame(A),d.dispose(),l.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const z2="https://www.googleapis.com/auth/drive.readonly",gl="https://www.googleapis.com/auth/drive",gn="https://www.googleapis.com/drive/v3/files",Aa="jkai020.drive.session.v1",aS="jkai020.drive.workspace.v1";function wu(){try{return JSON.parse(localStorage.getItem(aS)||"{}")}catch{return{}}}function I2(o){try{localStorage.setItem(aS,JSON.stringify({...wu(),...o}))}catch{}}const Ks={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function yn(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function di(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",l=await(await yn(o,gn+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(l.files.length!==1||l.nextPageToken)throw new Error("Expected one "+i+" in folder");return l.files[0].id}function Kd({token:o,id:e,video:i=!1}){const[r,l]=pe.useState(""),[f,h]=pe.useState("");return pe.useEffect(()=>{let d=!0,x="";return l(""),h(""),e&&yn(o,gn+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(x=URL.createObjectURL(p),l(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?j.createElement("small",null,f):r?i?j.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):j.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):j.createElement("small",null,"Loading media…"):j.createElement("small",null,"Drive backup pending")}const yv=["characters","environments","props"];function bv(o){return o.startsWith("ENV")?"environments":o.startsWith("PRP")?"props":"characters"}async function Gp(o,e,i){if(!/^[\w-]+$/.test(e))throw new Error("Invalid folder ID");const r=[];let l="";do{const f="'"+e+"' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'",h=new URLSearchParams({q:f,fields:"files(id,name),nextPageToken",pageSize:"100",orderBy:"name_natural"});l&&h.set("pageToken",l);const d=await(await yn(o,gn+"?"+h)).json();r.push(...(d.files||[]).filter(x=>i.test(x.name))),l=d.nextPageToken||""}while(l);if(new Set(r.map(f=>f.name)).size!==r.length)throw new Error("Duplicate production folder names");return r}async function sS(o,e){return Promise.all(e.map(async i=>{try{const r=await di(o,i.id,"episode.json"),l=await(await yn(o,gn+"/"+r+"?alt=media")).json();return{...i,title:l.episode_id===i.name&&typeof l.title=="string"?l.title:void 0}}catch{return i}}))}async function B2(o,e){return Promise.all(e.map(async i=>{try{const r=await(await yn(o,gn+"/"+i.id+"?fields=description")).json();if(typeof r.description=="string"&&r.description.trim())return{...i,title:r.description.trim()};const l=await di(o,i.id,"episodes"),h=(await Gp(o,l,/^EP\d+$/))[0];if(!h)return i;const[d]=await sS(o,[h]);return{...i,title:d.title}}catch{return i}}))}function F2({token:o,onSelect:e,onClose:i}){const[r,l]=pe.useState([{id:"root",name:"My Drive"}]),[f,h]=pe.useState([]),[d,x]=pe.useState(!0),[p,v]=pe.useState(""),[m,S]=pe.useState(""),[b,T]=pe.useState(""),[A,y]=pe.useState(0),_=r[r.length-1];pe.useEffect(()=>{let N=!0;x(!0),v(""),h([]),T(""),S("");async function D(){try{const z="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),L=await(await yn(o,gn+"?"+new URLSearchParams({q:z,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();N&&(h(L.files||[]),T(L.nextPageToken||""))}catch(z){N&&v(String(z))}finally{N&&x(!1)}}return D(),()=>{N=!1}},[o,_.id,A]);async function P(){x(!0);try{const N="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),D=await(await yn(o,gn+"?"+new URLSearchParams({q:N,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:b,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();h(z=>[...z,...D.files]),T(D.nextPageToken||"")}catch(N){v(String(N))}finally{x(!1)}}return j.createElement("section",{style:{...Ks,marginTop:16},"aria-label":"Drive folder explorer"},j.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},j.createElement("h2",null,"Select workspace folder"),j.createElement("button",{disabled:d,onClick:i},"Close")),j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},j.createElement("button",{disabled:d,onClick:()=>l([{id:"root",name:"My Drive"}])},"My Drive"),j.createElement("button",{disabled:d,onClick:()=>l([{id:"shared",name:"Shared with me"}])},"Shared with me"),j.createElement("button",{disabled:d||r.length===1,onClick:()=>l(N=>N.slice(0,-1))},"↑ Up")),j.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(N=>N.name).join(" / ")),j.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:N=>S(N.target.value)}),j.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(N=>N.name.toLowerCase().includes(m.toLowerCase())).map(N=>j.createElement("button",{key:N.id,disabled:d,style:{textAlign:"left",padding:12},onClick:()=>l(D=>[...D,N])},"📁 ",N.name," ›")),d&&j.createElement("p",null,"Loading folders…"),!d&&!f.length&&!p&&j.createElement("p",null,"No subfolders")),p&&j.createElement("p",{role:"alert"},p," ",j.createElement("button",{disabled:d,onClick:()=>y(N=>N+1)},"Retry")),b&&j.createElement("button",{disabled:d,onClick:P},"Load more"),j.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),j.createElement("button",{disabled:d||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function H2({onEditor:o}){const[e,i]=pe.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,l]=pe.useState(()=>wu().folder||""),[f,h]=pe.useState(()=>wu().series||"SER001"),[d,x]=pe.useState(()=>wu().episode||"EP001"),[p,v]=pe.useState([]),[m,S]=pe.useState([]),[b,T]=pe.useState([]),[A,y]=pe.useState(""),[_,P]=pe.useState("characters"),[N,D]=pe.useState(!1),[z,L]=pe.useState(!1),[O,q]=pe.useState(""),[C,R]=pe.useState(null),[G,k]=pe.useState(""),[ct,xt]=pe.useState(!1),[at,Y]=pe.useState(!1),[rt,tt]=pe.useState(!1),[yt,St]=pe.useState(""),[Lt,se]=pe.useState(null),[ye,B]=pe.useState(""),mt=pe.useRef(void 0);pe.useEffect(()=>{const X=document.createElement("script");return X.src="https://accounts.google.com/gsi/client",X.async=!0,X.onload=()=>xt(!0),X.onerror=()=>k("Google Identity Services failed to load"),document.head.appendChild(X),()=>{X.remove(),window.clearTimeout(mt.current)}},[]),pe.useEffect(()=>{try{const X=JSON.parse(sessionStorage.getItem(Aa)||localStorage.getItem(Aa)||"null");if(!X||X.clientId!==e.trim()||typeof X.token!="string"||X.expires<=Date.now()){sessionStorage.removeItem(Aa),localStorage.removeItem(Aa);return}q(X.token),tt(X.writable===!0),mt.current=window.setTimeout(()=>{$(),k("Session expired; reconnect Google Drive")},X.expires-Date.now()),r.trim()?Et(X.token):L(!0)}catch{try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}}},[]);function $(){try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}L(!1),window.clearTimeout(mt.current),q(""),R(null),tt(!1),se(null),St("")}function st(X=!1){k(""),D(!0),X||$();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:X?gl:z2,include_granted_scopes:X,callback:wt=>{if(D(!1),wt.error||!wt.access_token){k(wt.error||"Authorization failed");return}try{!X&&String(wt.scope||"").split(" ").includes(gl)&&B("Google returned write access; session is tab-only. Reconnect with read-only access."),(String(wt.scope||"").split(" ").includes(gl)?sessionStorage:localStorage).setItem(Aa,JSON.stringify({token:wt.access_token,expires:Date.now()+Math.max(0,(Number(wt.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String(wt.scope||"").split(" ").includes(gl)}))}catch{}q(wt.access_token),X||(r.trim()?Et(wt.access_token):L(!0)),tt(String(wt.scope||"").split(" ").includes(gl)),window.clearTimeout(mt.current),mt.current=window.setTimeout(()=>{$(),k("Session expired; reconnect Google Drive")},Math.max(0,(Number(wt.expires_in)||3600)-30)*1e3)},error_callback:()=>{D(!1),k("Google authorization cancelled or failed")}}).requestAccessToken({prompt:X?"consent":""})}catch(pt){D(!1),k(String(pt))}}async function Et(X=O,pt=r,wt=f,At=d){Y(!0),R(null),se(null),St(""),k(""),v([]),S([]);let Ot=!1;try{let U=pt.trim().match(/\/folders\/([\w-]+)/)?.[1]||pt.trim();if(!U){L(!0);return}if(!/^[\w-]+$/.test(U))throw new Error("Invalid workspace or episode ID");if((await(await yn(X,gn+"/"+encodeURIComponent(U)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");Ot=!0,l(U),L(!1);const Q=await Gp(X,U,/^SER\d+$/);v(await B2(X,Q));const ht=Q.find($t=>$t.name===wt)||Q[0];if(!ht)throw h(""),x(""),new Error("No series folders found");h(ht.name);const gt=ht.id,ut=await di(X,gt,"episodes"),Bt=await Gp(X,ut,/^EP\d+$/);S(await sS(X,Bt));const Nt=Bt.find($t=>$t.name===At)||Bt[0];if(!Nt)throw x(""),new Error("No episode folders found");x(Nt.name);const Qt=Nt.id,Kt=await di(X,Qt,"episode.json"),Mt=await(await yn(X,gn+"/"+Kt+"?alt=media")).text(),Rt=JSON.parse(Mt);if(!Array.isArray(Rt.scenes)||!Array.isArray(Rt.asset_refs)||typeof Rt.title!="string")throw new Error("Invalid episode manifest");if(Rt.series_id!==ht.name||Rt.episode_id!==Nt.name)throw new Error("Episode identity mismatch");L(!1),l(U),I2({folder:U,series:ht.name,episode:Nt.name}),R(Rt),se({id:Kt,ep:Qt,series:gt,original:Mt}),St(JSON.stringify(Rt,null,2))}catch(U){String(U).includes("Drive access failed: 401")?($(),k("Session expired; reconnect Google Drive")):(k(String(U)),Ot||L(!0))}finally{Y(!1)}}function Ft(X){const pt=JSON.parse(X);if(!C||pt.series_id!==C.series_id||pt.episode_id!==C.episode_id||typeof pt.title!="string"||!Array.isArray(pt.asset_refs)||!Array.isArray(pt.scenes)||pt.asset_refs.some(wt=>!wt||typeof wt.id!="string")||pt.scenes.some(wt=>!wt||typeof wt.scene_id!="string"||!wt.generation))throw new Error("Invalid manifest or episode identity mismatch");return pt}async function Ut(X,pt,wt,At){const Ot="'"+X+"' in parents and trashed = false and name = '"+pt+"'",U=await(await yn(O,gn+"?"+new URLSearchParams({q:Ot,fields:"files(id),nextPageToken"}))).json();if(U.files.length||U.nextPageToken)throw new Error("File already exists: "+pt);const M="jkai_"+crypto.randomUUID(),Q=new Blob(["--"+M+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:pt,parents:[X],description:At}),`\r
--`+M+`\r
Content-Type: `+(wt.type||"application/octet-stream")+`\r
\r
`,wt,`\r
--`+M+`--\r
`]),ht=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+O,"Content-Type":"multipart/related; boundary="+M},body:Q});if(!ht.ok)throw new Error("Upload failed: "+ht.status);return await ht.json()}async function Tt(X,pt){const wt=await di(X,pt,"assets"),At=[];for(const Ot of yv){const U=await di(X,wt,Ot);let M="";do{const Q="'"+U+"' in parents and trashed = false",ht=new URLSearchParams({q:Q,fields:"files(id,name,description,mimeType),nextPageToken",pageSize:"100"});M&&ht.set("pageToken",M);const gt=await(await yn(X,gn+"?"+ht)).json();for(const ut of gt.files||[]){const Bt=ut.name.match(/^((?:CHR|ENV|PRP)\d+)_asset_v(\d+)\.(png|jpe?g|webp)$/i);Bt&&bv(Bt[1])===Ot&&At.push({id:ut.id,name:ut.name,kind:Ot,assetId:Bt[1],version:Number(Bt[2]),description:ut.description||""})}M=gt.nextPageToken||""}while(M)}return At}pe.useEffect(()=>{let X=!0;return T([]),y(""),O&&Lt?.series&&Tt(O,Lt.series).then(pt=>{X&&T(pt)}).catch(pt=>{X&&y(String(pt))}),()=>{X=!1}},[O,Lt?.series]);function Wt(X){try{if(!rt||C?.status==="approved")return;const pt=Ft(yt),wt=pt.asset_refs.find(Ot=>Ot.id===X.assetId);if(wt&&!window.confirm("Replace episode reference "+X.assetId+"?"))return;const At={id:X.assetId,version:X.version,description:X.description,file_id:X.id,kind:X.kind};pt.asset_refs=wt?pt.asset_refs.map(Ot=>Ot.id===X.assetId?At:Ot):[...pt.asset_refs,At],St(JSON.stringify(pt,null,2)),B("Reference staged. Save manifest to apply.")}catch(pt){k(String(pt))}}async function oe(X){if(!Lt||!rt||at)return;const pt=_==="characters"?"CHR":_==="environments"?"ENV":"PRP",wt=window.prompt("Asset ID",pt+"001");if(!wt)return;if(!new RegExp("^"+pt+"[0-9]{3,}$").test(wt)){k("Invalid asset ID");return}const At=window.prompt("Version","1");if(!At)return;const Ot=Number(At);if(!Number.isSafeInteger(Ot)||Ot<1){k("Invalid version");return}const U=window.prompt("Asset description");if(U===null)return;const M=X.name.split(".").pop()?.toLowerCase()||"";if(!["png","jpg","jpeg","webp"].includes(M)||X.size>50*1024*1024){k("Image required, maximum 50 MB");return}if(window.confirm("Register "+wt+" v"+Ot+" in series library?")){Y(!0),k(""),B("");try{const Q=await di(O,await di(O,Lt.series,"assets"),_),ht=wt+"_asset_v"+String(Ot).padStart(3,"0")+"."+M;if((await Tt(O,Lt.series)).some(Nt=>Nt.assetId===wt&&Nt.version===Ot))throw new Error("Asset version already exists");const ut=await Ut(Q,ht,X,U),Bt=await(await yn(O,gn+"/"+ut.id+"?fields=id,size,parents")).json();if(Number(Bt.size)!==X.size||!Bt.parents?.includes(Q))throw new Error("Asset verification failed");T(await Tt(O,Lt.series)),B("Asset registered in series library. Attach it to the episode if needed.")}catch(Q){k(String(Q))}finally{Y(!1)}}}async function Ie(X,pt,wt){const At="'"+X+"' in parents and trashed = false and name = '"+pt+"'",Ot=await(await yn(O,gn+"?"+new URLSearchParams({q:At,fields:"files(id,mimeType),nextPageToken"}))).json();if(Ot.files.length||Ot.nextPageToken)throw new Error("Already exists: "+pt);const U=await fetch(gn+"?fields=id,name,parents",{method:"POST",headers:{Authorization:"Bearer "+O,"Content-Type":"application/json"},body:JSON.stringify({name:pt,parents:[X],description:wt,mimeType:"application/vnd.google-apps.folder"})});if(!U.ok)throw new Error("Folder creation failed: "+U.status);const M=await U.json();if(!M.id||!M.parents?.includes(X))throw new Error("Folder verification failed: "+pt);return M.id}async function F(X){if(!rt||at||!O)return;const pt=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!/^[\w-]+$/.test(pt)){k("Select a workspace first");return}if(Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?"))return;const wt=X?window.prompt("New series ID (e.g. SER002)","SER002"):f;if(!wt)return;if(!/^SER\d{3,}$/.test(wt)){k("Use SER followed by at least three digits");return}const At=window.prompt("New episode ID (e.g. EP001)",X?"EP001":"EP002");if(!At)return;if(!/^EP\d{3,}$/.test(At)){k("Use EP followed by at least three digits");return}const Ot=X?window.prompt("Series title"):null;if(X&&!Ot?.trim())return;const U=window.prompt("Episode title");if(!U?.trim()||!window.confirm("Create "+wt+"/"+At+" in Google Drive?"))return;Y(!0),k(""),B("");const M=[];try{if((await(await yn(O,gn+"/"+pt+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Invalid workspace");const ht=async(Mt,Rt)=>{const $t=await Ie(Mt,Rt);return M.push(Rt),$t};let gt,ut;if(X){gt=await Ie(pt,wt,Ot?.trim()),M.push(wt);const Mt=await ht(gt,"assets");for(const Rt of["characters","environments","props","voices"])await ht(Mt,Rt);ut=await ht(gt,"episodes"),await Ut(gt,"world-bible.md",new Blob([`# World bible
`],{type:"text/markdown"})),M.push("world-bible.md")}else gt=await di(O,pt,wt),ut=await di(O,gt,"episodes");const Bt=await ht(ut,At);for(const Mt of["previz","shots","audio","final"])await ht(Bt,Mt);await Ut(Bt,"script.md",new Blob(["# "+U.trim()+`
`],{type:"text/markdown"})),M.push("script.md");const Nt=JSON.stringify({series_id:wt,episode_id:At,title:U.trim(),version:1,status:"draft",duration_sec:null,aspect_ratio:"9:16",fps:24,updated_at:new Date().toISOString(),drive_folder_id:Bt,asset_refs:[],scenes:[],review_notes:null},null,2),Qt=await Ut(Bt,"episode.json",new Blob([Nt],{type:"application/json"}));if(M.push("episode.json"),await(await yn(O,gn+"/"+Qt.id+"?alt=media")).text()!==Nt)throw new Error("Manifest readback mismatch");await Et(O,pt,wt,At),B("Created and verified "+wt+"/"+At)}catch(Q){k(String(Q)+(M.length?" — Partial creation retained: "+M.join(", ")+". Inspect Drive before retrying.":""))}finally{Y(!1)}}async function le(){if(!(!Lt||!rt||at)){Y(!0),k(""),B("");try{const X=Ft(yt),pt=await(await yn(O,gn+"/"+Lt.id+"?alt=media")).text();if(pt!==Lt.original)throw new Error("Manifest changed remotely; reload before saving");if(C?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const wt=new Date().toISOString().replace(/[^0-9]/g,"");if(await Ut(Lt.ep,"episode.backup."+wt+".json",new Blob([pt],{type:"application/json"})),await(await yn(O,gn+"/"+Lt.id+"?alt=media")).text()!==pt)throw new Error("Concurrent change detected; backup retained");X.version=Math.max(Number(X.version)||0,Number(JSON.parse(pt).version)||0)+1,X.updated_at=new Date().toISOString();const Ot=JSON.stringify(X,null,2),U=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+Lt.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+O,"Content-Type":"application/json"},body:Ot});if(!U.ok)throw new Error("Save failed: "+U.status);const M=await(await yn(O,gn+"/"+Lt.id+"?alt=media")).text();if(M!==Ot)throw new Error("Save readback mismatch");se({...Lt,original:M}),R(X),St(Ot),B("Manifest saved and verified")}catch(X){k(String(X))}finally{Y(!1)}}}async function Jt(X,pt,wt){if(!(!Lt||!rt||at)){Y(!0),k(""),B("");try{const At=Ft(yt),Ot=X==="asset"?At.asset_refs[pt]:At.scenes[pt];if(!Ot)throw new Error("Invalid target");if(X==="previz"&&!Ot.previz)throw new Error("No previz record");const U=wt.name.split(".").pop()?.toLowerCase()||"";if(X==="asset"?!["png","jpg","jpeg","webp"].includes(U):U!=="mp4")throw new Error("Unsupported file extension");const M=X==="asset"?Ot.id:Ot.scene_id+"_"+Ot.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(M))throw new Error("Invalid asset ID");if(wt.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const Q=X==="asset"?await di(O,await di(O,Lt.series,"assets"),bv(Ot.id)):await di(O,Lt.ep,X==="shot"?"shots":"previz"),ht=M+"_"+X+"_v"+String(Ot.version||1).padStart(3,"0")+"."+U;if(!window.confirm("Upload "+ht+" to Drive?"))return;const gt=await Ut(Q,ht,wt),ut=await(await yn(O,gn+"/"+gt.id+"?fields=id,size,parents")).json();if(Number(ut.size)!==wt.size||!ut.parents?.includes(Q))throw new Error("Upload verification failed");X==="asset"?Ot.file_id=gt.id:X==="shot"?Ot.generation.output_file_id=gt.id:Ot.previz.file_id=gt.id,St(JSON.stringify(At,null,2)),B("Media uploaded. Save manifest to register the file ID.")}catch(At){k(String(At))}finally{Y(!1)}}}return j.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},j.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},j.createElement("strong",null,"JKAI020 · Animation Studio"),j.createElement("button",{disabled:at,onClick:o},"Local 3D sandbox")),j.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},j.createElement("h1",null,"Google Drive Studio"),j.createElement("small",null,"Workspace named productions · v0.10.1"),j.createElement("div",{style:Ks},O?j.createElement(j.Fragment,null,j.createElement("label",null,"Animation Studio folder URL or ID",j.createElement("input",{disabled:at,value:r,onChange:X=>{l(X.target.value),R(null),se(null),St("")}})),j.createElement("button",{disabled:at||N,onClick:()=>L(!0)},"Browse Drive folders"),j.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},j.createElement("label",null,"Series",j.createElement("select",{disabled:at||!p.length,value:f,onChange:X=>{Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(O,r,X.target.value,"")}},j.createElement("option",{value:"",disabled:!0},"Select series"),p.map(X=>j.createElement("option",{key:X.id,value:X.name},X.name,X.title?" · "+X.title:"")))),j.createElement("label",null,"Episode",j.createElement("select",{disabled:at||!m.length,value:d,onChange:X=>{Lt&&yt!==JSON.stringify(JSON.parse(Lt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(O,r,f,X.target.value)}},j.createElement("option",{value:"",disabled:!0},"Select episode"),m.map(X=>j.createElement("option",{key:X.id,value:X.name},X.name,X.title?" · "+X.title:""))))),j.createElement("button",{disabled:at||N,onClick:()=>Et()},at?"Loading…":"Load / refresh production")," ",j.createElement("button",{disabled:at,onClick:()=>{window.google.accounts.oauth2.revoke(O,()=>{}),$()}},"Disconnect")):j.createElement(j.Fragment,null,j.createElement("label",null,"Google OAuth client ID",j.createElement("input",{value:e,onChange:X=>i(X.target.value),placeholder:"…apps.googleusercontent.com"})),j.createElement("button",{disabled:N||!ct||!e.trim(),onClick:()=>st(!1)},N?"Connecting…":"Connect Google Drive")),O&&rt&&j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},j.createElement("button",{disabled:at||!r.trim(),onClick:()=>F(!0)},"New series + episode"),j.createElement("button",{disabled:at||!p.some(X=>X.name===f),onClick:()=>F(!1)},"New episode")),O&&!rt&&j.createElement("button",{disabled:at,onClick:()=>st(!0)},"Enable Drive editing"),j.createElement("p",null,rt?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),ye&&j.createElement("p",{role:"status"},ye),G&&j.createElement("p",{role:"alert"},G)),O&&z&&j.createElement(F2,{token:O,onClose:()=>L(!1),onSelect:X=>{l(X),L(!1),Et(O,X)}}),O&&C&&j.createElement(j.Fragment,null,j.createElement("h1",null,C.title),j.createElement("p",null,C.series_id," / ",C.episode_id," · ",C.duration_sec===null?"Duration TBD":C.duration_sec+"s"," · ",C.aspect_ratio," · ",C.status),rt&&j.createElement("section",{style:Ks},j.createElement("h2",null,"Manifest Import / Save"),j.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:at,onChange:async X=>{try{const pt=X.target.files?.[0];if(pt){const wt=await pt.text();Ft(wt),St(wt),k("")}}catch(pt){k(String(pt))}}}),j.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:at,value:yt,onChange:X=>St(X.target.value)}),j.createElement("button",{disabled:at||!Lt,onClick:le},"Save manifest to Drive")),j.createElement("section",{style:Ks},j.createElement("h2",null,"Series asset library"),j.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},yv.map(X=>j.createElement("button",{key:X,disabled:at,"aria-pressed":_===X,onClick:()=>P(X)},X))),A&&j.createElement("p",{role:"alert"},A),rt&&j.createElement("label",null,"Register reference image",j.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:at,onChange:X=>{const pt=X.target.files?.[0];X.target.value="",pt&&oe(pt)}})),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}},b.filter(X=>X.kind===_).map(X=>j.createElement("article",{key:X.id,style:Ks},j.createElement("strong",null,X.assetId," · v",X.version),j.createElement(Kd,{token:O,id:X.id}),j.createElement("p",null,X.description),rt&&j.createElement("button",{disabled:at||C.status==="approved",onClick:()=>Wt(X)},"Use in episode")))),!b.some(X=>X.kind===_)&&j.createElement("p",null,"No registered reference images in this category.")),j.createElement("h2",null,"Episode asset references"),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},C.asset_refs.map((X,pt)=>j.createElement("article",{key:X.id,style:Ks},j.createElement("h3",null,X.id),j.createElement(Kd,{token:O,id:X.file_id}),j.createElement("p",null,X.description),rt&&j.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:at,onChange:wt=>{const At=wt.target.files?.[0];At&&Jt("asset",pt,At)}})))),j.createElement("h2",null,"Scenes"),j.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},C.scenes.map((X,pt)=>j.createElement("article",{key:X.scene_id,style:Ks},j.createElement("h3",null,X.scene_id),j.createElement(Kd,{token:O,id:X.generation?.output_file_id||null,video:!0}),j.createElement("p",null,X.action),j.createElement("p",null,X.duration_sec,"s · ",X.status),j.createElement("p",null,X.previz?"Previz registered":"Previz missing"),rt&&j.createElement(j.Fragment,null,j.createElement("label",null,"Shot MP4",j.createElement("input",{type:"file",accept:"video/mp4",disabled:at,onChange:wt=>{const At=wt.target.files?.[0];At&&Jt("shot",pt,At)}})),X.previz&&j.createElement("label",null,"Previz MP4",j.createElement("input",{type:"file",accept:"video/mp4",disabled:at,onChange:wt=>{const At=wt.target.files?.[0];At&&Jt("previz",pt,At)}})))))))))}const G2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function V2({shot:o,onSave:e,identity:i}){const r=pe.useRef(null),l=pe.useRef({shot:o,onSave:e});return l.current={shot:o,onSave:e},pe.useEffect(()=>{const f=structuredClone(l.current.shot);return P2(r.current,f,()=>{f.blocking&&l.current.onSave({...f.blocking})}),iS},[i,o.camera]),j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Previz Monitor"),j.createElement("small",null,"9:16 · ",o.camera)),j.createElement("div",{className:"preview"},j.createElement("div",{ref:r,style:{lineHeight:0}})),j.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function X2(){const{project:o,ei:e,si:i,hi:r,edit:l,select:f}=eM(),[h,d]=pe.useState(!0),[x,p]=pe.useState("Previz"),[v,m]=pe.useState(!0),[S,b]=pe.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],_=D=>l(z=>Object.assign(z.episodes[e].scenes[i].shots[r],D));function P(D){const z=prompt("Name")?.trim();z&&(l(L=>{const O=L.episodes[e],q=O.scenes[i];D==="episode"&&L.episodes.push({name:z,script:"",scenes:[{name:"SC01",shots:[ao()]}]}),D==="scene"&&O.scenes.push({name:z,shots:[ao()]}),D==="shot"&&q.shots.push(ao(z)),D==="asset"&&L.assets.push({name:z,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,A.shots.length))}function N(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),z=document.createElement("a");z.href=D,z.download="jkai020-project.json",z.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?j.createElement(H2,{onEditor:()=>d(!1)}):j.createElement(j.Fragment,null,j.createElement("header",null,j.createElement("div",null,j.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),j.createElement("strong",null,"JKAI020"),j.createElement("small",null,"AI Animation Studio")),j.createElement("div",null,j.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),j.createElement("span",{className:"status"},"REACT PREVIEW")," ",j.createElement("button",{onClick:()=>b(!S)},"Inspector"))),j.createElement("div",{className:"layout "+(v?"":"no-left ")+(S?"":"no-right")},v&&j.createElement("aside",{className:"left"},j.createElement("h2",null,"Production"),j.createElement("label",null,"Series",j.createElement("input",{value:o.series,onChange:D=>l(z=>{z.series=D.target.value})})),j.createElement("div",{className:"tree"},j.createElement("h3",null,"Episodes"),o.episodes.map((D,z)=>j.createElement("button",{key:z,className:e===z?"active":"",onClick:()=>f(z,0,0)},D.name)),j.createElement("button",{onClick:()=>P("episode")},"＋ Episode"),j.createElement("h3",null,"Scenes"),T.scenes.map((D,z)=>j.createElement("button",{key:z,className:"scene "+(i===z?"active":""),onClick:()=>f(e,z,0)},D.name)),j.createElement("button",{onClick:()=>P("scene")},"＋ Scene"),j.createElement("h3",null,"Shots"),A.shots.map((D,z)=>j.createElement("button",{key:z,className:"shot "+(r===z?"active":""),onClick:()=>f(e,i,z)},D.name)),j.createElement("button",{onClick:()=>P("shot")},"＋ Shot"))),j.createElement("main",null,j.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),j.createElement("h1",null,y.name),j.createElement("nav",null,G2.map(D=>j.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>p(D)},D))),x==="Story"?j.createElement("div",{className:"panel"},j.createElement("h2",null,"Episode Script"),j.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>l(z=>{z.episodes[e].script=D.target.value})})):x==="Assets"?j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Asset Library"),j.createElement("button",{onClick:()=>P("asset")},"＋ Asset")),j.createElement("div",{className:"cards"},o.assets.map((D,z)=>j.createElement("div",{className:"card",key:z},j.createElement("small",null,D.type),j.createElement("p",null,D.name))))):x==="Previz"?j.createElement(j.Fragment,null,j.createElement(V2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>_({blocking:D})}),j.createElement("div",{className:"panel"},j.createElement("div",{className:"row"},j.createElement("h2",null,"Scene Timeline"),j.createElement("small",null,A.shots.reduce((D,z)=>D+z.duration,0)," sec")),j.createElement("div",{className:"timeline"},A.shots.map((D,z)=>j.createElement("button",{key:z,className:r===z?"active":"",onClick:()=>f(e,i,z)},D.name,j.createElement("small",null,D.duration," sec")))))):j.createElement("div",{className:"panel"},j.createElement("h2",null,x," Studio"),j.createElement("p",{className:"notice"},"연동 예정"))),S&&j.createElement("aside",{className:"right"},j.createElement("h2",null,"Shot Inspector"),j.createElement("label",null,"Shot name",j.createElement("input",{value:y.name,onChange:D=>_({name:D.target.value})})),j.createElement("label",null,"Duration (sec)",j.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>_({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),j.createElement("label",null,"Camera",j.createElement("select",{value:y.camera,onChange:D=>_({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>j.createElement("option",{key:D},D)))),j.createElement("label",null,"Direction",j.createElement("textarea",{value:y.direction,onChange:D=>_({direction:D.target.value})})),j.createElement("label",null,"Status",j.createElement("select",{value:y.status,onChange:D=>_({status:D.target.value})},["Draft","Review","Approved"].map(D=>j.createElement("option",{key:D},D)))),j.createElement("h3",null,"Storage"),j.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),j.createElement("button",{onClick:N},"Export project JSON"))))}jb.createRoot(document.getElementById("root")).render(j.createElement(X2,null));
