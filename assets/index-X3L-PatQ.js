(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function DM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var od={exports:{}},ce={};var t_;function wM(){if(t_)return ce;t_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,_={};function N(B,ht,$){this.props=B,this.context=ht,this.refs=_,this.updater=$||A}N.prototype.isReactComponent={},N.prototype.setState=function(B,ht){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ht,"setState")},N.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function L(){}L.prototype=N.prototype;function w(B,ht,$){this.props=B,this.context=ht,this.refs=_,this.updater=$||A}var P=w.prototype=new L;P.constructor=w,y(P,N.prototype),P.isPureReactComponent=!0;var U=Array.isArray;function I(){}var X={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(B,ht,$){var nt=$.ref;return{$$typeof:o,type:B,key:ht,ref:nt!==void 0?nt:null,props:$}}function V(B,ht){return R(B.type,ht,B.props)}function Z(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function st(B){var ht={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return ht[$]})}var ft=/\/+/g;function ut(B,ht){return typeof B=="object"&&B!==null&&B.key!=null?st(""+B.key):ht.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(ht){B.status==="pending"&&(B.status="fulfilled",B.value=ht)},function(ht){B.status==="pending"&&(B.status="rejected",B.reason=ht)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ot(B,ht,$,nt,Mt){var Pt=typeof B;(Pt==="undefined"||Pt==="boolean")&&(B=null);var Rt=!1;if(B===null)Rt=!0;else switch(Pt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(B.$$typeof){case o:case e:Rt=!0;break;case v:return Rt=B._init,ot(Rt(B._payload),ht,$,nt,Mt)}}if(Rt)return Mt=Mt(B),Rt=nt===""?"."+ut(B,0):nt,U(Mt)?($="",Rt!=null&&($=Rt.replace(ft,"$&/")+"/"),ot(Mt,ht,$,"",function(oe){return oe})):Mt!=null&&(Z(Mt)&&(Mt=V(Mt,$+(Mt.key==null||B&&B.key===Mt.key?"":(""+Mt.key).replace(ft,"$&/")+"/")+Rt)),ht.push(Mt)),1;Rt=0;var bt=nt===""?".":nt+":";if(U(B))for(var Gt=0;Gt<B.length;Gt++)nt=B[Gt],Pt=bt+ut(nt,Gt),Rt+=ot(nt,ht,$,Pt,Mt);else if(Gt=T(B),typeof Gt=="function")for(B=Gt.call(B),Gt=0;!(nt=B.next()).done;)nt=nt.value,Pt=bt+ut(nt,Gt++),Rt+=ot(nt,ht,$,Pt,Mt);else if(Pt==="object"){if(typeof B.then=="function")return ot(Y(B),ht,$,nt,Mt);throw ht=String(B),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function Q(B,ht,$){if(B==null)return B;var nt=[],Mt=0;return ot(B,nt,"","",function(Pt){return ht.call($,Pt,Mt++)}),nt}function _t(B){if(B._status===-1){var ht=B._result,$=ht();$.then(function(nt){(B._status===0||B._status===-1)&&(B._status=1,B._result=nt,$.status===void 0&&($.status="fulfilled",$.value=nt))},function(nt){(B._status===0||B._status===-1)&&(B._status=2,B._result=nt,$.status===void 0&&($.status="rejected",$.reason=nt))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var vt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function qt(B){var ht=X.T,$={};$.types=ht!==null?ht.types:null,X.T=$;try{var nt=B(),Mt=X.S;Mt!==null&&Mt($,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(I,vt)}catch(Pt){vt(Pt)}finally{ht!==null&&$.types!==null&&(ht.types=$.types),X.T=ht}}function he(B){var ht=X.T;if(ht!==null){var $=ht.types;$===null?ht.types=[B]:$.indexOf(B)===-1&&$.push(B)}else qt(he.bind(null,B))}var Te={map:Q,forEach:function(B,ht,$){Q(B,function(){ht.apply(this,arguments)},$)},count:function(B){var ht=0;return Q(B,function(){ht++}),ht},toArray:function(B){return Q(B,function(ht){return ht})||[]},only:function(B){if(!Z(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ce.Activity=p,ce.Children=Te,ce.Component=N,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=w,ce.StrictMode=r,ce.Suspense=g,ce.ViewTransition=S,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(B){return X.H.useMemoCache(B)}},ce.addTransitionType=he,ce.cache=function(B){return function(){return B.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(B,ht,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var nt=y({},B.props),Mt=B.key;if(ht!=null)for(Pt in ht.key!==void 0&&(Mt=""+ht.key),ht)!D.call(ht,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&ht.ref===void 0||(nt[Pt]=ht[Pt]);var Pt=arguments.length-2;if(Pt===1)nt.children=$;else if(1<Pt){for(var Rt=Array(Pt),bt=0;bt<Pt;bt++)Rt[bt]=arguments[bt+2];nt.children=Rt}return R(B.type,Mt,nt)},ce.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},ce.createElement=function(B,ht,$){var nt,Mt={},Pt=null;if(ht!=null)for(nt in ht.key!==void 0&&(Pt=""+ht.key),ht)D.call(ht,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(Mt[nt]=ht[nt]);var Rt=arguments.length-2;if(Rt===1)Mt.children=$;else if(1<Rt){for(var bt=Array(Rt),Gt=0;Gt<Rt;Gt++)bt[Gt]=arguments[Gt+2];Mt.children=bt}if(B&&B.defaultProps)for(nt in Rt=B.defaultProps,Rt)Mt[nt]===void 0&&(Mt[nt]=Rt[nt]);return R(B,Pt,Mt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(B){return{$$typeof:d,render:B}},ce.isValidElement=Z,ce.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:_t}},ce.memo=function(B,ht){return{$$typeof:m,type:B,compare:ht===void 0?null:ht}},ce.startTransition=qt,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(B){return X.H.use(B)},ce.useActionState=function(B,ht,$){return X.H.useActionState(B,ht,$)},ce.useCallback=function(B,ht){return X.H.useCallback(B,ht)},ce.useContext=function(B){return X.H.useContext(B)},ce.useDebugValue=function(){},ce.useDeferredValue=function(B,ht){return X.H.useDeferredValue(B,ht)},ce.useEffect=function(B,ht){return X.H.useEffect(B,ht)},ce.useEffectEvent=function(B){return X.H.useEffectEvent(B)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(B,ht,$){return X.H.useImperativeHandle(B,ht,$)},ce.useInsertionEffect=function(B,ht){return X.H.useInsertionEffect(B,ht)},ce.useLayoutEffect=function(B,ht){return X.H.useLayoutEffect(B,ht)},ce.useMemo=function(B,ht){return X.H.useMemo(B,ht)},ce.useOptimistic=function(B,ht){return X.H.useOptimistic(B,ht)},ce.useReducer=function(B,ht,$){return X.H.useReducer(B,ht,$)},ce.useRef=function(B){return X.H.useRef(B)},ce.useState=function(B){return X.H.useState(B)},ce.useSyncExternalStore=function(B,ht,$){return X.H.useSyncExternalStore(B,ht,$)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var e_;function Pp(){return e_||(e_=1,od.exports=wM()),od.exports}var hs=Pp();const mt=DM(hs);var ld={exports:{}},al={},ud={exports:{}},cd={};var n_;function UM(){return n_||(n_=1,(function(o){function e(Y,ot){var Q=Y.length;Y.push(ot);t:for(;0<Q;){var _t=Q-1>>>1,vt=Y[_t];if(0<l(vt,ot))Y[_t]=ot,Y[Q]=vt,Q=_t;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var ot=Y[0],Q=Y.pop();if(Q!==ot){Y[0]=Q;t:for(var _t=0,vt=Y.length,qt=vt>>>1;_t<qt;){var he=2*(_t+1)-1,Te=Y[he],B=he+1,ht=Y[B];if(0>l(Te,Q))B<vt&&0>l(ht,Te)?(Y[_t]=ht,Y[B]=Q,_t=B):(Y[_t]=Te,Y[he]=Q,_t=he);else if(B<vt&&0>l(ht,Q))Y[_t]=ht,Y[B]=Q,_t=B;else break t}}return ot}function l(Y,ot){var Q=Y.sortIndex-ot.sortIndex;return Q!==0?Q:Y.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],m=[],v=1,p=null,S=3,M=!1,T=!1,A=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(Y){for(var ot=i(m);ot!==null;){if(ot.callback===null)r(m);else if(ot.startTime<=Y)r(m),ot.sortIndex=ot.expirationTime,e(g,ot);else break;ot=i(m)}}function P(Y){if(A=!1,w(Y),!T)if(i(g)!==null)T=!0,U||(U=!0,Z());else{var ot=i(m);ot!==null&&ut(P,ot.startTime-Y)}}var U=!1,I=-1,X=5,D=-1;function R(){return y?!0:!(o.unstable_now()-D<X)}function V(){if(y=!1,U){var Y=o.unstable_now();D=Y;var ot=!0;try{t:{T=!1,A&&(A=!1,N(I),I=-1),M=!0;var Q=S;try{e:{for(w(Y),p=i(g);p!==null&&!(p.expirationTime>Y&&R());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,S=p.priorityLevel;var vt=_t(p.expirationTime<=Y);if(Y=o.unstable_now(),typeof vt=="function"){p.callback=vt,w(Y),ot=!0;break e}p===i(g)&&r(g),w(Y)}else r(g);p=i(g)}if(p!==null)ot=!0;else{var qt=i(m);qt!==null&&ut(P,qt.startTime-Y),ot=!1}}break t}finally{p=null,S=Q,M=!1}ot=void 0}}finally{ot?Z():U=!1}}}var Z;if(typeof L=="function")Z=function(){L(V)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=V,Z=function(){ft.postMessage(null)}}else Z=function(){_(V,0)};function ut(Y,ot){I=_(function(){Y(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var ot=3;break;default:ot=S}var Q=S;S=ot;try{return Y()}finally{S=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,ot){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Q=S;S=Y;try{return ot()}finally{S=Q}},o.unstable_scheduleCallback=function(Y,ot,Q){var _t=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?_t+Q:_t):Q=_t,Y){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=Q+vt,Y={id:v++,callback:ot,priorityLevel:Y,startTime:Q,expirationTime:vt,sortIndex:-1},Q>_t?(Y.sortIndex=Q,e(m,Y),i(g)===null&&Y===i(m)&&(A?(N(I),I=-1):A=!0,ut(P,Q-_t))):(Y.sortIndex=vt,e(g,Y),T||M||(T=!0,U||(U=!0,Z()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var ot=S;return function(){var Q=S;S=ot;try{return Y.apply(this,arguments)}finally{S=Q}}}})(cd)),cd}var i_;function NM(){return i_||(i_=1,ud.exports=UM()),ud.exports}var fd={exports:{}},Ln={};var a_;function LM(){if(a_)return Ln;a_=1;var o=Pp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:p,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(v){return{$$typeof:f,_reason:v}},Ln.createPortal=function(v,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,S)},Ln.flushSync=function(v){var p=g.T,S=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=p,r.p=S,r.d.f()}},Ln.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},Ln.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Ln.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Ln.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},Ln.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin);r.d.L(v,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Ln.preloadModule=function(v,p){if(typeof v=="string")if(p){var S=m(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},Ln.requestFormReset=function(v){r.d.r(v)},Ln.unstable_batchedUpdates=function(v,p){return v(p)},Ln.useFormState=function(v,p,S){return g.H.useFormState(v,p,S)},Ln.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var s_;function OM(){if(s_)return fd.exports;s_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=LM(),fd.exports}var r_;function PM(){if(r_)return al;r_=1;var o=NM(),e=Pp(),i=OM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return g(u),t;if(c===s)return g(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,s=c;break}if(b===s){x=!0,s=u,a=c;break}b=b.sibling}if(!x){for(b=c.child;b;){if(b===a){x=!0,a=c,s=u;break}if(b===s){x=!0,s=c,a=u;break}b=b.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,N=null;function L(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function w(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(_=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function U(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,X=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),qt=Symbol.for("react.activity"),he=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),$=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case st:return"Profiler";case Z:return"StrictMode";case ot:return"Suspense";case Q:return"SuspenseList";case qt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var Rt=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Xe=[],H=-1;function le(t){return{current:t}}function Jt(t){0>H||(t.current=Xe[H],Xe[H]=null,H--)}function te(t,n){H++,Xe[H]=t.current,t.current=n}var Bt=le(null),Be=le(null),Yt=le(null),se=le(null);function O(t,n){switch(te(Yt,n),te(Be,t),te(Bt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ug(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ug(n),t=cg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Bt),te(Bt,t)}function E(){Jt(Bt),Jt(Be),Jt(Yt)}function et(t){var n=t.memoizedState;n!==null&&(Pr._currentValue=n.memoizedState,te(se,t)),n=Bt.current;var a=cg(n,t.type);n!==a&&(te(Be,t),te(Bt,a))}function xt(t){Be.current===t&&(Jt(Bt),Jt(Be)),se.current===t&&(Jt(se),Pr._currentValue=oe)}var St,ct;function Vt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ct=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ct}var Nt=!1;function Kt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ut){var k=Ut}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ut){k=Ut}pt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){k=Ut}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ut){if(Ut&&k&&typeof Ut.stack=="string")return[Ut.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),x=c[0],b=c[1];if(x&&b){var z=x.split(`
`),W=b.split(`
`);for(u=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(s===z.length||u===W.length)for(s=z.length-1,u=W.length-1;1<=s&&0<=u&&z[s]!==W[u];)u--;for(;1<=s&&0<=u;s--,u--)if(z[s]!==W[u]){if(s!==1||u!==1)do if(s--,u--,0>u||z[s]!==W[u]){var it=`
`+z[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=u);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function yt(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ct=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,re=o.unstable_requestPaint,F=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,wt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,ue=o.log,We=o.unstable_setDisableYieldValue,we=null,$e=null;function cn(t){if(typeof ue=="function"&&We(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(we,t)}catch{}}var Bn=Math.clz32?Math.clz32:ta,Ml=Math.log,bl=Math.LN2;function ta(t){return t>>>=0,t===0?32:31-(Ml(t)/bl|0)|0}var wa=256,xs=262144,gs=4194304;function hi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _s(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,c=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?u=hi(s):(x&=b,x!==0?u=hi(x):a||(a=b&~t,a!==0&&(u=hi(a))))):(b=s&~c,b!==0?u=hi(b):x!==0?u=hi(x):a||(a=s&~t,a!==0&&(u=hi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ii(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ho(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Bn(a),u=1<<s;n|=t[s],a&=~u}return n}function El(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tl(){var t=gs;return gs<<=1,(gs&62914560)===0&&(gs=4194304),t}function po(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Pc(t,n,a,s,u,c){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,W=t.hiddenUpdates;for(a=x&~a;0<a;){var it=31-Bn(a),pt=1<<it;b[it]=0,z[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var tt=k[it];tt!==null&&(tt.lane&=-536870913)}a&=~pt}s!==0&&Al(t,s,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(x&~n))}function Al(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Bn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Rl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Bn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:j(a),(a&(t.suspendedLanes|n))!==0?0:a}function j(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function lt(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:Wg(t.type))}function K(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Tt=Math.random().toString(36).slice(2),At="__reactFiber$"+Tt,Ot="__reactProps$"+Tt,It="__reactContainer$"+Tt,ne="__reactEvents$"+Tt,ae="__reactListeners$"+Tt,Qt="__reactHandles$"+Tt,ve="__reactResources$"+Tt,Ue="__reactMarker$"+Tt,je="__reactLoad$"+Tt;function Ze(t){delete t[At],delete t[Ot],delete t[ae],delete t[Qt]}function De(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[It]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Rg(t);t!==null;){if(a=t[At])return a;t=Rg(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[At]||t[It]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Se(t){var n=t[ve];return n||(n=t[ve]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function ea(t){t[je]=void 0}var On=new Set,Ua={};function Pe(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(Ua[t]=n,t=0;t<n.length;t++)On.add(n[t])}var qn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yn={},Rn={};function mo(t){return Ct.call(Rn,t)?!0:Ct.call(yn,t)?!1:qn.test(t)?Rn[t]=!0:(yn[t]=!0,!1)}var ge=!1;function Zp(){var t=ge;return ge=!1,t}function Cl(t,n,a){if(mo(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function na(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zv(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,c.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function zc(t){if(!t._valueTracker){var n=Kp(t)?"checked":"value";t._valueTracker=Zv(t,n,""+t[n])}}function Qp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Kp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Kv=/[\n"\\]/g;function di(t){return t.replace(Kv,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ic(t,n,a,s,u,c,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Bc(t,ti(t.value)):Bc(t,ti(n)):a!=null?Bc(t,ti(a)):s!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ti(b):t.removeAttribute("name")}function Jp(t,n,a,s,u,c,x,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){zc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),zc(t)}function Bc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $s(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function $p(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function t0(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Rt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),zc(t)}function tr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Qv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function e0(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Qv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function n0(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ge=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(e0(t,u,s),ge=!0)}else for(var c in n)n.hasOwnProperty(c)&&e0(t,c,n[c])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$v=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wl(t){return $v.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Hc=null;function Gc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var er=null,nr=null;function i0(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ic(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ot]||null;if(!u)throw Error(r(90));Ic(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Qp(s)}break t;case"textarea":$p(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$s(t,!!a.multiple,n,!1)}}}var Vc=!1;function a0(t,n,a){if(Vc)return t(n,a);Vc=!0;try{var s=t(n);return s}finally{if(Vc=!1,(er!==null||nr!==null)&&(wu(),er&&(n=er,t=nr,nr=er=null,i0(n),t)))for(n=0;n<t.length;n++)i0(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xc=!1;if(ia)try{var go={};Object.defineProperty(go,"passive",{get:function(){Xc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Xc=!1}var Na=null,kc=null,Ul=null;function s0(){if(Ul)return Ul;var t,n=kc,a=n.length,s,u="value"in Na?Na.value:Na.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===u[c-s];s++);return Ul=u.slice(t,1<s?1-s:void 0)}function Nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function r0(){return!1}function Fn(t){function n(a,s,u,c,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ll:r0,this.isPropagationStopped=r0,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Fn(La),_o=I({},La,{view:0,detail:0}),tS=Fn(_o),qc,Yc,vo,Pl=I({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(qc=t.screenX-vo.screenX,Yc=t.screenY-vo.screenY):Yc=qc=0,vo=t),qc)},movementY:function(t){return"movementY"in t?t.movementY:Yc}}),o0=Fn(Pl),eS=I({},Pl,{dataTransfer:0}),nS=Fn(eS),iS=I({},_o,{relatedTarget:0}),Wc=Fn(iS),aS=I({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),sS=Fn(aS),rS=I({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),oS=Fn(rS),lS=I({},La,{data:0}),l0=Fn(lS),uS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=fS[t])?!!n[t]:!1}function jc(){return hS}var dS=I({},_o,{key:function(t){if(t.key){var n=uS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jc,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pS=Fn(dS),mS=I({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),u0=Fn(mS),xS=I({},La,{submitter:0}),gS=Fn(xS),_S=I({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jc}),vS=Fn(_S),SS=I({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=Fn(SS),MS=I({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=Fn(MS),ES=I({},La,{newState:0,oldState:0,source:0}),TS=Fn(ES),AS=[9,13,27,32],Zc=ia&&"CompositionEvent"in window,So=null;ia&&"documentMode"in document&&(So=document.documentMode);var RS=ia&&"TextEvent"in window&&!So,c0=ia&&(!Zc||So&&8<So&&11>=So),f0=" ",h0=!1;function d0(t,n){switch(t){case"keyup":return AS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function p0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ir=!1;function CS(t,n){switch(t){case"compositionend":return p0(n);case"keypress":return n.which!==32?null:(h0=!0,f0);case"textInput":return t=n.data,t===f0&&h0?null:t;default:return null}}function DS(t,n){if(ir)return t==="compositionend"||!Zc&&d0(t,n)?(t=s0(),Ul=kc=Na=null,ir=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return c0&&n.locale!=="ko"?null:n.data;default:return null}}var wS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function m0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!wS[t.type]:n==="textarea"}function x0(t,n,a,s){er?nr?nr.push(s):nr=[s]:er=s,n=zu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var yo=null,Mo=null;function US(t){ig(t,0)}function zl(t){var n=Fe(t);if(Qp(n))return t}function g0(t,n){if(t==="change")return n}var _0=!1;if(ia){var Kc;if(ia){var Qc="oninput"in document;if(!Qc){var v0=document.createElement("div");v0.setAttribute("oninput","return;"),Qc=typeof v0.oninput=="function"}Kc=Qc}else Kc=!1;_0=Kc&&(!document.documentMode||9<document.documentMode)}function S0(){yo&&(yo.detachEvent("onpropertychange",y0),Mo=yo=null)}function y0(t){if(t.propertyName==="value"&&zl(Mo)){var n=[];x0(n,Mo,t,Gc(t)),a0(US,n)}}function NS(t,n,a){t==="focusin"?(S0(),yo=n,Mo=a,yo.attachEvent("onpropertychange",y0)):t==="focusout"&&S0()}function LS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Mo)}function OS(t,n){if(t==="click")return zl(n)}function PS(t,n){if(t==="input"||t==="change")return zl(n)}function zS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:zS;function bo(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!Ct.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function Jc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function M0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function b0(t,n){var a=M0(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=M0(a)}}function E0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?E0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function T0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Jc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Jc(t.document)}return n}function $c(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var IS=ia&&"documentMode"in document&&11>=document.documentMode,ar=null,tf=null,Eo=null,ef=!1;function A0(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ef||ar==null||ar!==Jc(s)||(s=ar,"selectionStart"in s&&$c(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Eo&&bo(Eo,s)||(Eo=s,s=zu(tf,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ar)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var sr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},nf={},R0={};ia&&(R0=document.createElement("div").style,"AnimationEvent"in window||(delete sr.animationend.animation,delete sr.animationiteration.animation,delete sr.animationstart.animation),"TransitionEvent"in window||delete sr.transitionend.transition);function ys(t){if(nf[t])return nf[t];if(!sr[t])return t;var n=sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in R0)return nf[t]=n[a];return t}var C0=ys("animationend"),D0=ys("animationiteration"),w0=ys("animationstart"),BS=ys("transitionrun"),FS=ys("transitionstart"),HS=ys("transitioncancel"),U0=ys("transitionend"),N0=new Map,af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");af.push("scrollEnd");function Ai(t,n){N0.set(t,n),Pe(n,[t])}var GS=0;function aa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=GS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function L0(t){if(t==null||typeof t=="string")return t;var n=null,a=Tr;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function sa(t,n){return t=L0(t),n=L0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],rr=0,sf=0;function Bl(){for(var t=rr,n=sf=rr=0;n<t;){var a=pi[n];pi[n++]=null;var s=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var c=pi[n];if(pi[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}c!==0&&O0(a,u,c)}}function Fl(t,n,a,s){pi[rr++]=t,pi[rr++]=n,pi[rr++]=a,pi[rr++]=s,sf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function rf(t,n,a,s){return Fl(t,n,a,s),Hl(t)}function Ms(t,n){return Fl(t,null,null,n),Hl(t)}function O0(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Bn(a),t=c.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function Hl(t){if(50<Yo)throw Yo=0,Du=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var or={};function VS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new VS(t,n,a,s)}function of(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function P0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,s,u,c){var x=0;if(s=t,typeof s=="function")of(s)&&(x=1);else if(typeof s=="string")x=xM(t,a,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case qt:return t=Yn(31,a,n,u),t.elementType=qt,t.lanes=c,t;case V:return bs(a.children,u,c,n);case Z:x=8,u|=24;break;case st:return t=Yn(12,a,n,u|2),t.elementType=st,t.lanes=c,t;case ot:return t=Yn(13,a,n,u),t.elementType=ot,t.lanes=c,t;case Q:return t=Yn(19,a,n,u),t.elementType=Q,t.lanes=c,t;case he:case B:return t=u|32,t=Yn(30,a,n,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:x=10;break t;case ft:x=9;break t;case Y:x=11;break t;case _t:x=14;break t;case vt:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(x,a,n,u),n.elementType=t,n.type=s,n.lanes=c,n}function bs(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function lf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function z0(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function uf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var I0=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=I0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:yt(n)},I0.set(t,n),n)}return{value:t,source:n,stack:yt(n)}}var lr=[],ur=0,Vl=null,To=0,xi=[],gi=0,Oa=null,Fi=1,Hi="";function oa(t,n){lr[ur++]=To,lr[ur++]=Vl,Vl=t,To=n}function B0(t,n,a){xi[gi++]=Fi,xi[gi++]=Hi,xi[gi++]=Oa,Oa=t;var s=Fi;t=Hi;var u=32-Bn(s)-1;s&=~(1<<u),a+=1;var c=32-Bn(n)+u;if(30<c){var x=u-u%5;c=(s&(1<<x)-1).toString(32),s>>=x,u-=x,Fi=1<<32-Bn(n)+u|a<<u|s,Hi=c+t}else Fi=1<<c|a<<u|s,Hi=t}function Xl(t){t.return!==null&&(oa(t,1),B0(t,1,0))}function cf(t){for(;t===Vl;)Vl=lr[--ur],lr[ur]=null,To=lr[--ur],lr[ur]=null;for(;t===Oa;)Oa=xi[--gi],xi[gi]=null,Hi=xi[--gi],xi[gi]=null,Fi=xi[--gi],xi[gi]=null}function F0(t,n){xi[gi++]=Fi,xi[gi++]=Hi,xi[gi++]=Oa,Fi=n.id,Hi=n.overflow,Oa=t}var Mn=null,Qe=null,ye=!1,Pa=null,_i=!1,ff=Error(r(519));function za(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(mi(n,t)),ff}function H0(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[At]=t,n[Ot]=s,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<jo.length;a++)be(jo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Jp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),t0(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||og(n.textContent,a)?(s.popover!=null&&(be("beforetoggle",n),be("toggle",n)),s.onScroll!=null&&be("scroll",n),s.onScrollEnd!=null&&be("scrollend",n),s.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||za(t,!0)}function kl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:Mn=Mn.return}}function cr(t){if(t!==Mn)return!1;if(!ye)return kl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Gh(t.type,t.memoizedProps)),a=!a),a&&Qe&&za(t),kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Ag(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Ag(t)}else n===27?(n=Qe,Ja(t.type)?(t=Kh,Kh=null,Qe=t):Qe=n):Qe=Mn?Si(t.stateNode.nextSibling):null;return!0}function Es(){Qe=Mn=null,ye=!1}function hf(){var t=Pa;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),Pa=null),t}function Ao(t){Pa===null?Pa=[t]:Pa.push(t)}var df=le(null),Ts=null,la=null;function Ia(t,n,a){te(df,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=df.current,Jt(df)}function ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function pf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var x=u.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=u;for(var z=0;z<n.length;z++)if(b.context===n[z]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),ql(c.return,a,t),s||(x=null);break t}c=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,c=x.alternate,c!==null&&(c.lanes|=a),ql(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),ql(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function As(t,n,a,s){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var b=u.type;ei(u.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(u===se.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Pr):t=[Pr])}u=u.return}return t!==null&&pf(n,t,a,s),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){Ts=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return G0(Ts,t)}function Wl(t,n){return Ts===null&&Rs(t),G0(t,n)}function G0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},la===null){if(t===null)throw Error(r(308));la=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else la=la.next=n;return a}var XS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},kS=o.unstable_scheduleCallback,qS=o.unstable_NormalPriority,fn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mf(){return{controller:new XS,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&kS(qS,function(){t.controller.abort()})}function V0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Co=null;function YS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,xf=0,Cs=0,fr=null;function WS(t,n){if(Do===null){var a=Do=[];xf=0,Cs=Nh(),fr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return xf++,n.then(X0,X0),n}function X0(){if(--xf===0&&(Co=null,Do!==null)){fr!==null&&(fr.status="fulfilled");var t=Do;Do=null,Cs=0,fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function jS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var k0=bt.S;bt.S=function(t,n){if(zx=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&WS(t,n),Co!==null)for(var a=Dr;a!==null;)V0(a,Co),a=a.next;if(a=t.types,a!==null){for(var s=Dr;s!==null;)V0(s,a),s=s.next;if(Cs!==0){s=Co,s===null&&(s=Co=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}k0!==null&&k0(t,n)};var Ds=le(null);function gf(){var t=Ds.current;return t!==null?t:Ke.pooledCache}function jl(t,n){n===null?te(Ds,Ds.current):te(Ds,n.pool)}function q0(){var t=gf();return t===null?null:{parent:fn._currentValue,pool:t}}var hr=Error(r(460)),_f=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function Y0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function W0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Z0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Z0(t),t}throw Us=n,hr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Us=a,hr):a}}var Us=null;function j0(){if(Us===null)throw Error(r(459));var t=Us;return Us=null,t}function Z0(t){if(t===hr||t===Zl)throw Error(r(483))}var dr=null,wo=0;function Ql(t){var n=wo;return wo+=1,dr===null&&(dr=[]),W0(dr,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function K0(t){function n(q,G){if(t){var J=q.deletions;J===null?(q.deletions=[G],q.flags|=16):J.push(G)}}function a(q,G){if(!t)return null;for(;G!==null;)n(q,G),G=G.sibling;return null}function s(q){for(var G=new Map;q!==null;)q.key===null?G.set(q.index,q):G.set(q.key,q),q=q.sibling;return G}function u(q,G){return q=ra(q,G),q.index=0,q.sibling=null,q}function c(q,G,J){return q.index=J,t?(J=q.alternate,J!==null?(J=J.index,J<G?(q.flags|=2,G):J):(q.flags|=134217730,G)):(q.flags|=1048576,G)}function x(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function b(q,G,J,dt){return G===null||G.tag!==6?(G=lf(J,q.mode,dt),G.return=q,G):(G=u(G,J),G.return=q,G)}function z(q,G,J,dt){var Ht=J.type;return Ht===V?(q=it(q,G,J.props.children,dt,J.key),Ba(q,J),q):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&ws(Ht)===G.type)?(G=u(G,J.props),Ba(G,J),G.return=q,G):(G=Gl(J.type,J.key,J.props,null,q.mode,dt),Ba(G,J),G.return=q,G)}function W(q,G,J,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=uf(J,q.mode,dt),G.return=q,G):(G=u(G,J.children||[]),G.return=q,G)}function it(q,G,J,dt,Ht){return G===null||G.tag!==7?(G=bs(J,q.mode,dt,Ht),G.return=q,G):(G=u(G,J),G.return=q,G)}function pt(q,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=lf(""+G,q.mode,J),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return J=Gl(G.type,G.key,G.props,null,q.mode,J),Ba(J,G),J.return=q,J;case R:return G=uf(G,q.mode,J),G.return=q,G;case vt:return G=ws(G),pt(q,G,J)}if(Rt(G)||nt(G))return G=bs(G,q.mode,J,null),G.return=q,G;if(typeof G.then=="function")return pt(q,Ql(G),J);if(G.$$typeof===ut)return pt(q,Wl(q,G),J);Jl(q,G)}return null}function k(q,G,J,dt){var Ht=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:b(q,G,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ht?z(q,G,J,dt):null;case R:return J.key===Ht?W(q,G,J,dt):null;case vt:return J=ws(J),k(q,G,J,dt)}if(Rt(J)||nt(J))return Ht!==null?null:it(q,G,J,dt,null);if(typeof J.then=="function")return k(q,G,Ql(J),dt);if(J.$$typeof===ut)return k(q,G,Wl(q,J),dt);Jl(q,J)}return null}function tt(q,G,J,dt,Ht){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return q=q.get(J)||null,b(G,q,""+dt,Ht);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return q=q.get(dt.key===null?J:dt.key)||null,z(G,q,dt,Ht);case R:return q=q.get(dt.key===null?J:dt.key)||null,W(G,q,dt,Ht);case vt:return dt=ws(dt),tt(q,G,J,dt,Ht)}if(Rt(dt)||nt(dt))return q=q.get(J)||null,it(G,q,dt,Ht,null);if(typeof dt.then=="function")return tt(q,G,J,Ql(dt),Ht);if(dt.$$typeof===ut)return tt(q,G,J,Wl(G,dt),Ht);Jl(G,dt)}return null}function Ut(q,G,J,dt){for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null;Zt!==null&&ie<J.length;ie++){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var Ne=k(q,Zt,J[ie],dt);if(Ne===null){Zt===null&&(Zt=pn);break}t&&Zt&&Ne.alternate===null&&n(q,Zt),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne,Zt=pn}if(ie===J.length)return a(q,Zt),ye&&oa(q,ie),Ht;if(Zt===null){for(;ie<J.length;ie++)Zt=pt(q,J[ie],dt),Zt!==null&&(G=c(Zt,G,ie),Re===null?Ht=Zt:Re.sibling=Zt,Re=Zt);return ye&&oa(q,ie),Ht}for(Zt=s(Zt);ie<J.length;ie++)pn=tt(Zt,q,ie,J[ie],dt),pn!==null&&(t&&(Ne=pn.alternate,Ne!==null&&Zt.delete(Ne.key===null?ie:Ne.key)),G=c(pn,G,ie),Re===null?Ht=pn:Re.sibling=pn,Re=pn);return t&&Zt.forEach(function(is){return n(q,is)}),ye&&oa(q,ie),Ht}function kt(q,G,J,dt){if(J==null)throw Error(r(151));for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null,Ne=J.next();Zt!==null&&!Ne.done;ie++,Ne=J.next()){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var is=k(q,Zt,Ne.value,dt);if(is===null){Zt===null&&(Zt=pn);break}t&&Zt&&is.alternate===null&&n(q,Zt),G=c(is,G,ie),Re===null?Ht=is:Re.sibling=is,Re=is,Zt=pn}if(Ne.done)return a(q,Zt),ye&&oa(q,ie),Ht;if(Zt===null){for(;!Ne.done;ie++,Ne=J.next())Ne=pt(q,Ne.value,dt),Ne!==null&&(G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return ye&&oa(q,ie),Ht}for(Zt=s(Zt);!Ne.done;ie++,Ne=J.next())Ne=tt(Zt,q,ie,Ne.value,dt),Ne!==null&&(t&&(pn=Ne.alternate,pn!==null&&Zt.delete(pn.key===null?ie:pn.key)),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return t&&Zt.forEach(function(CM){return n(q,CM)}),ye&&oa(q,ie),Ht}function me(q,G,J,dt){if(typeof J=="object"&&J!==null&&J.type===V&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ht=J.key;G!==null;){if(G.key===Ht){if(Ht=J.type,Ht===V){if(G.tag===7){a(q,G.sibling),dt=u(G,J.props.children),Ba(dt,J),dt.return=q,q=dt;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&ws(Ht)===G.type){a(q,G.sibling),dt=u(G,J.props),Ba(dt,J),dt.return=q,q=dt;break t}a(q,G);break}else n(q,G);G=G.sibling}J.type===V?(dt=bs(J.props.children,q.mode,dt,J.key),Ba(dt,J),dt.return=q,q=dt):(dt=Gl(J.type,J.key,J.props,null,q.mode,dt),Ba(dt,J),dt.return=q,q=dt)}return x(q);case R:t:{for(Ht=J.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(q,G.sibling),dt=u(G,J.children||[]),dt.return=q,q=dt;break t}else{a(q,G);break}else n(q,G);G=G.sibling}dt=uf(J,q.mode,dt),dt.return=q,q=dt}return x(q);case vt:return J=ws(J),me(q,G,J,dt)}if(Rt(J))return Ut(q,G,J,dt);if(nt(J)){if(Ht=nt(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),kt(q,G,J,dt)}if(typeof J.then=="function")return me(q,G,Ql(J),dt);if(J.$$typeof===ut)return me(q,G,Wl(q,J),dt);Jl(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(q,G.sibling),dt=u(G,J),dt.return=q,q=dt):(a(q,G),dt=lf(J,q.mode,dt),dt.return=q,q=dt),x(q)):a(q,G)}return function(q,G,J,dt){try{wo=0;var Ht=me(q,G,J,dt);return dr=null,Ht}catch(Zt){if(Zt===hr||Zt===Zl)throw Zt;var Re=Yn(29,Zt,null,q.mode);return Re.lanes=dt,Re.return=q,Re}}}var Ns=K0(!0),Q0=K0(!1),Fa=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Hl(t),O0(t,null,a),n}return Fl(t,s,n,a),Hl(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}function yf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=x:c=c.next=x,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Mf=!1;function No(){if(Mf){var t=fr;if(t!==null)throw t}}function Lo(t,n,a,s){Mf=!1;var u=t.updateQueue;Fa=!1;var c=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var z=b,W=z.next;z.next=null,x===null?c=W:x.next=W,x=z;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==x&&(b===null?it.firstBaseUpdate=W:b.next=W,it.lastBaseUpdate=z))}if(c!==null){var pt=u.baseState;x=0,it=W=z=null,b=c;do{var k=b.lane&-536870913,tt=k!==b.lane;if(tt?(Ae&k)===k:(s&k)===k){k!==0&&k===Cs&&(Mf=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ut=t,kt=b;k=n;var me=a;switch(kt.tag){case 1:if(Ut=kt.payload,typeof Ut=="function"){pt=Ut.call(me,pt,k);break t}pt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=kt.payload,k=typeof Ut=="function"?Ut.call(me,pt,k):Ut,k==null)break t;pt=I({},pt,k);break t;case 2:Fa=!0}}k=b.callback,k!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=u.callbacks,tt===null?u.callbacks=[k]:tt.push(k))}else tt={lane:k,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(W=it=tt,z=pt):it=it.next=tt,x|=k;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,u.lastBaseUpdate=tt,u.shared.pending=null}}while(!0);it===null&&(z=pt),u.baseState=z,u.firstBaseUpdate=W,u.lastBaseUpdate=it,c===null&&(u.shared.lanes=0),ja|=x,t.lanes=x,t.memoizedState=pt}}function J0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function $0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)J0(a[t],n)}var Va=le(null),$l=le(0);function tm(t,n){t=pa,te($l,t),te(Va,n),pa=t|n.baseLanes}function bf(){te($l,pa),te(Va,Va.current)}function Ef(){pa=$l.current,Jt(Va),Jt($l)}var Dn=le(null),Pn=null;function Xa(t){var n=t.alternate;te(wn,wn.current&1),te(Dn,t),Pn===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Pn=t)}function Tf(t){te(wn,wn.current),te(Dn,t),Pn===null&&(Pn=t)}function em(t){t.tag===22?(te(wn,wn.current),te(Dn,t),Pn===null&&(Pn=t)):ka()}function ka(){te(wn,wn.current),te(Dn,Dn.current)}function ni(t){Jt(Dn),Pn===t&&(Pn=null),Jt(wn)}var wn=le(0);function Oo(t,n){te(Dn,Dn.current),te(wn,n)}function Af(t){Jt(wn),Jt(Dn),Pn===t&&(Pn=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||jh(a)||Zh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,pe=null,ke=null,hn=null,eu=!1,pr=!1,Ls=!1,nu=0,Po=0,mr=null,ZS=0;function nn(){throw Error(r(321))}function Rf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Cf(t,n,a,s,u,c){return ca=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?Bm:Fm,Ls=!1,c=a(s,u),Ls=!1,pr&&(c=im(n,a,s,u)),nm(t),c}function nm(t){bt.H=uu;var n=ke!==null&&ke.next!==null;if(ca=0,hn=ke=pe=null,eu=!1,Po=0,mr=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&Yl(t)&&(dn=!0))}function im(t,n,a,s){pe=t;var u=0;do{if(pr&&(mr=null),Po=0,pr=!1,25<=u)throw Error(r(301));if(u+=1,hn=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}bt.H=iy,c=n(a,s)}while(pr);return c}function KS(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?zo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(pe.flags|=1024),n}function Df(){var t=nu!==0;return nu=0,t}function wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Uf(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}ca=0,hn=ke=pe=null,pr=!1,Po=nu=0,mr=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(ke===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,ke=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var n=Po;return Po+=1,mr===null&&(mr=[]),t=W0(mr,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?Bm:Fm),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===ht)return;if(t.$$typeof===ut)return Cn(t)}throw Error(r(438,String(t)))}function Nf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=pe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Te;return n.index++,a}function fa(t,n){return typeof n=="function"?n(t):n}function su(t){var n=ln();return Lf(n,ke,t)}function Lf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,c=s.pending;if(c!==null){if(u!==null){var x=u.next;u.next=c.next,c.next=x}n.baseQueue=u=c,s.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var b=x=null,z=null,W=n,it=!1;do{var pt=W.lane&-536870913;if(pt!==W.lane?(Ae&pt)===pt:(ca&pt)===pt){var k=W.revertLane;if(k===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),pt===Cs&&(it=!0);else if((ca&k)===k){W=W.next,k===Cs&&(it=!0);continue}else pt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},z===null?(b=z=pt,x=c):z=z.next=pt,pe.lanes|=k,ja|=k;pt=W.action,Ls&&a(c,pt),c=W.hasEagerState?W.eagerState:a(c,pt)}else k={lane:pt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},z===null?(b=z=k,x=c):z=z.next=k,pe.lanes|=pt,ja|=pt;W=W.next}while(W!==null&&W!==n);if(z===null?x=c:z.next=b,!ei(c,t.memoizedState)&&(dn=!0,it&&(a=fr,a!==null)))throw a;t.memoizedState=c,t.baseState=x,t.baseQueue=z,s.lastRenderedState=c}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Of(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do c=t(c,x.action),x=x.next;while(x!==u);ei(c,n.memoizedState)||(dn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function am(t,n,a){var s=pe,u=ln(),c=ye;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!ei((ke||u).memoizedState,a);if(x&&(u.memoizedState=a,dn=!0),u=u.queue,If(om.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||x||hn!==null&&(hn.memoizedState.tag&1)!==0,xr(t?9:8,{destroy:void 0},rm.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));c||(ca&127)!==0||sm(s,n,a)}return a}function sm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=iu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function rm(t,n,a,s){n.value=a,n.getSnapshot=s,lm(n)&&um(t)}function om(t,n,a){return a(function(){lm(n)&&um(t)})}function lm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function um(t){var n=Ms(t,2);n!==null&&Kn(n,t,2)}function Pf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Ls){cn(!0);try{a()}finally{cn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},n}function cm(t,n,a,s){return t.baseState=a,Lf(t,ke,typeof s=="function"?s:fa)}function QS(t,n,a,s,u){if(lu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){c.listeners.push(x)}};bt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,fm(n,c)):(c.next=a.next,n.pending=a.next=c)}}function fm(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var c=bt.T,x={};x.types=c!==null?c.types:null,bt.T=x;try{var b=a(u,s),z=bt.S;z!==null&&z(x,b),hm(t,n,b)}catch(W){zf(t,n,W)}finally{c!==null&&x.types!==null&&(c.types=x.types),bt.T=c}}else try{c=a(u,s),hm(t,n,c)}catch(W){zf(t,n,W)}}function hm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){dm(t,n,s)},function(s){return zf(t,n,s)}):dm(t,n,a)}function dm(t,n,a){n.status="fulfilled",n.value=a,pm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,fm(t,a)))}function zf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,pm(n),n=n.next;while(n!==s)}t.action=null}function pm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function mm(t,n){return n}function xm(t,n){if(ye){var a=Ke.formState;if(a!==null){t:{var s=pe;if(ye){if(Qe){e:{for(var u=Qe,c=_i;u.nodeType!==8;){if(!c){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Qe=Si(u.nextSibling),s=u.data==="F!";break t}}za(s)}s=!1}s&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mm,lastRenderedState:n},a.queue=s,a=Pm.bind(null,pe,s),s.dispatch=a,s=Pf(!1),c=Vf.bind(null,pe,!1,s.queue),s=Hn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=QS.bind(null,pe,u,c,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function gm(t){var n=ln();return _m(n,ke,t)}function _m(t,n,a){if(n=Lf(t,n,mm)[0],t=su(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=zo(n)}catch(x){throw x===hr?Zl:x}else s=n;n=ln();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,xr(9,{destroy:void 0},JS.bind(null,u,a),null)),[s,c,t]}function JS(t,n){t.action=n}function vm(t){var n=ln(),a=ke;if(a!==null)return _m(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function xr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=pe.updateQueue,n===null&&(n=iu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Sm(){return ln().memoizedState}function ru(t,n,a,s){var u=Hn();pe.flags|=t,u.memoizedState=xr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ou(t,n,a,s){var u=ln();s=s===void 0?null:s;var c=u.memoizedState.inst;ke!==null&&s!==null&&Rf(s,ke.memoizedState.deps)?u.memoizedState=xr(n,c,a,s):(pe.flags|=t,u.memoizedState=xr(1|n,c,a,s))}function ym(t,n){ru(8390656,8,t,n)}function If(t,n){ou(2048,8,t,n)}function $S(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=iu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Mm(t){var n=ln().memoizedState;return $S({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function bm(t,n){return ou(4,2,t,n)}function Em(t,n){return ou(4,4,t,n)}function Tm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Am(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,Tm.bind(null,n,t),a)}function Bf(){}function Rm(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Rf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Cm(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Rf(n,s[1]))return s[0];if(s=t(),Ls){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s}function Ff(t,n,a){return a===void 0||(ca&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Bx(),pe.lanes|=t,ja|=t,a)}function Dm(t,n,a,s){return ei(a,n)?a:Va.current!==null?(t=Ff(t,a,s),ei(t,n)||(dn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=Bx(),pe.lanes|=t,ja|=t,n)}function wm(t,n,a,s,u){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var x=bt.T,b={};b.types=x!==null?x.types:null,bt.T=b,Vf(t,!1,n,a);try{var z=u(),W=bt.S;if(W!==null&&W(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var it=jS(z,s);Io(t,n,it,ri(t))}else Io(t,n,s,ri(t))}catch(pt){Io(t,n,{then:function(){},status:"rejected",reason:pt},ri())}finally{Gt.p=c,x!==null&&b.types!==null&&(x.types=b.types),bt.T=x}}function ty(){}function Hf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=Um(t).queue;wm(t,u,n,oe,a===null?ty:function(){return Nm(t),a(s)})}function Um(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Nm(t){var n=Um(t);n.next===null&&(n=t.alternate.memoizedState),Io(t,n.next.queue,{},ri())}function Gf(){return Cn(Pr)}function Lm(){return ln().memoizedState}function Om(){return ln().memoizedState}function ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=Ha(a);var s=Ga(n,t,a);s!==null&&(Kn(s,n,a),Uo(s,n,a)),n={cache:mf()},t.payload=n;return}n=n.return}}function ny(t,n,a){var s=ri();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?zm(n,a):(a=rf(t,n,a,s),a!==null&&(Kn(a,t,s),Im(a,n,s)))}function Pm(t,n,a){var s=ri();Io(t,n,a,s)}function Io(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))zm(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var x=n.lastRenderedState,b=c(x,a);if(u.hasEagerState=!0,u.eagerState=b,ei(b,x))return Fl(t,n,u,0),Ke===null&&Bl(),!1}catch{}if(a=rf(t,n,u,s),a!==null)return Kn(a,t,s),Im(a,n,s),!0}return!1}function Vf(t,n,a,s){if(s={lane:2,revertLane:Nh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(r(479))}else n=rf(t,a,s,2),n!==null&&Kn(n,t,2)}function lu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function zm(t,n){pr=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Im(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}var uu={readContext:Cn,use:au,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Bm={readContext:Cn,use:au,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:ym,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ru(4194308,4,Tm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var s=t();if(Ls){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Hn();if(a!==void 0){var u=a(n);if(Ls){cn(!0);try{a(n)}finally{cn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=ny.bind(null,pe,t),[s.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Pf(t);var n=t.queue,a=Pm.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Bf,useDeferredValue:function(t,n){var a=Hn();return Ff(a,t,n)},useTransition:function(){var t=Pf(!1);return t=wm.bind(null,pe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=pe,u=Hn();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ae&127)!==0||sm(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,ym(om.bind(null,s,c,t),[t]),s.flags|=2048,xr(9,{destroy:void 0},rm.bind(null,s,c,a,n),null),a},useId:function(){var t=Hn(),n=Ke.identifierPrefix;if(ye){var a=Hi,s=Fi;a=(s&~(1<<32-Bn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ZS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Gf,useFormState:xm,useActionState:xm,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Vf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Nf,useCacheRefresh:function(){return Hn().memoizedState=ey.bind(null,pe)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Fm={readContext:Cn,use:au,useCallback:Rm,useContext:Cn,useEffect:If,useImperativeHandle:Am,useInsertionEffect:bm,useLayoutEffect:Em,useMemo:Cm,useReducer:su,useRef:Sm,useState:function(){return su(fa)},useDebugValue:Bf,useDeferredValue:function(t,n){var a=ln();return Dm(a,ke.memoizedState,t,n)},useTransition:function(){var t=su(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:am,useId:Lm,useHostTransitionStatus:Gf,useFormState:gm,useActionState:gm,useOptimistic:function(t,n){var a=ln();return cm(a,ke,t,n)},useMemoCache:Nf,useCacheRefresh:Om,useEffectEvent:Mm},iy={readContext:Cn,use:au,useCallback:Rm,useContext:Cn,useEffect:If,useImperativeHandle:Am,useInsertionEffect:bm,useLayoutEffect:Em,useMemo:Cm,useReducer:Of,useRef:Sm,useState:function(){return Of(fa)},useDebugValue:Bf,useDeferredValue:function(t,n){var a=ln();return ke===null?Ff(a,t,n):Dm(a,ke.memoizedState,t,n)},useTransition:function(){var t=Of(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:am,useId:Lm,useHostTransitionStatus:Gf,useFormState:vm,useActionState:vm,useOptimistic:function(t,n){var a=ln();return ke!==null?cm(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:Om,useEffectEvent:Mm};function Xf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ri(),u=Ha(s);u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Uo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ri(),u=Ha(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Uo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),s=Ha(a);s.tag=2,n!=null&&(s.callback=n),n=Ga(t,s,a),n!==null&&(Kn(n,t,a),Uo(n,t,a))}};function Hm(t,n,a,s,u,c,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,x):n.prototype&&n.prototype.isPureReactComponent?!bo(a,s)||!bo(u,c):!0}function Gm(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&kf.enqueueReplaceState(n,n.state,null)}function Os(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Vm(t){Il(t)}function Xm(t){console.error(t)}function km(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function qm(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function qf(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function Ym(t){return t=Ha(t),t.tag=3,t}function Wm(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;t.payload=function(){return u(c)},t.callback=function(){qm(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){qm(n,a,s),typeof u!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function ay(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&As(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Uu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Dh(t,s,u)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Dh(t,s,u)),!1}throw Error(r(435,a.tag))}return Dh(t,s,u),Uu(),!1}if(ye)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==ff&&(t=Error(r(422),{cause:s}),Ao(mi(t,a)))):(s!==ff&&(n=Error(r(423),{cause:s}),Ao(mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=mi(s,a),u=qf(t.stateNode,s,u),yf(t,u),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=mi(c,a),qo===null?qo=[c]:qo.push(c),an!==4&&(an=2),n===null)return!0;s=mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=qf(a.stateNode,s,t),yf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Za===null||!Za.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Ym(u),Wm(u,t,a,s),yf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Yf=Error(r(461)),dn=!1;function gn(t,n,a,s){n.child=t===null?Q0(n,null,a,s):Ns(n,t.child,a,s)}function jm(t,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var x={};for(var b in s)b!=="ref"&&(x[b]=s[b])}else x=s;return Rs(n),s=Cf(t,n,a,x,c,u),b=Df(),t!==null&&!dn?(wf(t,n,u),ha(t,n,u)):(ye&&b&&Xl(n),n.flags|=1,gn(t,n,s,u),n.child)}function Zm(t,n,a,s,u){if(t===null){var c=a.type;return typeof c=="function"&&!of(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Km(t,n,c,s,u)):(t=Gl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!th(t,u)){var x=c.memoizedProps;if(a=a.compare,a=a!==null?a:bo,a(x,s)&&t.ref===n.ref)return ha(t,n,u)}return n.flags|=1,t=ra(c,s),t.ref=n.ref,t.return=n,n.child=t}function Km(t,n,a,s,u){if(t!==null){var c=t.memoizedProps;if(bo(c,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=c,th(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ha(t,n,u)}return Wf(t,n,a,s,u)}function Qm(t,n,a,s){var u=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return Jm(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,c!==null?c.cachePool:null),c!==null?tm(n,c):bf(),em(n);else return s=n.lanes=536870912,Jm(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(jl(n,c.cachePool),tm(n,c),ka(),n.memoizedState=null):(t!==null&&jl(n,null),bf(),ka());return gn(t,n,u,a),n.child}function Bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jm(t,n,a,s,u){var c=gf();return c=c===null?null:{parent:fn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&jl(n,null),bf(),em(n),t!==null&&As(t,n,s,!0),n.childLanes=u,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function $m(t,n,a){return Ns(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function sy(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(s.mode==="hidden")return t=fu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Bo(null,t);if(Tf(n),(t=Qe)?(t=Tg(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=z0(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return fu(n,s)}var c=t.memoizedState;if(c!==null){var x=c.dehydrated;if(Tf(n),u)if(n.flags&256)n.flags&=-257,n=$m(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||As(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Va.current===null){if(s=Ke,s!==null&&(x=C(s,a),x!==0&&x!==c.retryLane))throw c.retryLane=x,Ms(t,x),Kn(s,t,x),Yf;Uu()}n=$m(t,n,a)}else t=c.treeContext,Qe=Si(x.nextSibling),Mn=n,ye=!0,Pa=null,_i=!1,t!==null&&F0(n,t),n=fu(n,s),n.flags|=134221824;return n}return t=ra(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Wf(t,n,a,s,u){return Rs(n),a=Cf(t,n,a,s,void 0,u),s=Df(),t!==null&&!dn?(wf(t,n,u),ha(t,n,u)):(ye&&s&&Xl(n),n.flags|=1,gn(t,n,a,u),n.child)}function tx(t,n,a,s,u,c){return Rs(n),n.updateQueue=null,a=im(n,s,a,u),nm(t),s=Df(),t!==null&&!dn?(wf(t,n,c),ha(t,n,c)):(ye&&s&&Xl(n),n.flags|=1,gn(t,n,a,c),n.child)}function ex(t,n,a,s,u){if(Rs(n),n.stateNode===null){var c=or,x=a.contextType;typeof x=="object"&&x!==null&&(c=Cn(x)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=kf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},vf(n),x=a.contextType,c.context=typeof x=="object"&&x!==null?Cn(x):or,c.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Xf(n,a,x,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(x=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),x!==c.state&&kf.enqueueReplaceState(c,c.state,null),Lo(n,s,c,u),No(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,z=Os(a,b);c.props=z;var W=c.context,it=a.contextType;x=or,typeof it=="object"&&it!==null&&(x=Cn(it));var pt=a.getDerivedStateFromProps;it=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||W!==x)&&Gm(n,c,s,x),Fa=!1;var k=n.memoizedState;c.state=k,Lo(n,s,c,u),No(),W=n.memoizedState,b||k!==W||Fa?(typeof pt=="function"&&(Xf(n,a,pt,s),W=n.memoizedState),(z=Fa||Hm(n,a,z,s,k,W,x))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),c.props=s,c.state=W,c.context=x,s=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Sf(t,n),x=n.memoizedProps,it=Os(a,x),c.props=it,pt=n.pendingProps,k=c.context,W=a.contextType,z=or,typeof W=="object"&&W!==null&&(z=Cn(W)),b=a.getDerivedStateFromProps,(W=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(x!==pt||k!==z)&&Gm(n,c,s,z),Fa=!1,k=n.memoizedState,c.state=k,Lo(n,s,c,u),No();var tt=n.memoizedState;x!==pt||k!==tt||Fa||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof b=="function"&&(Xf(n,a,b,s),tt=n.memoizedState),(it=Fa||Hm(n,a,it,s,k,tt,z)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=z,s=it):(typeof c.componentDidUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,gr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Ns(n,t.child,null,u),n.child=Ns(n,null,a,u)):gn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ha(t,n,u),t}function nx(t,n,a,s){return Es(),n.flags|=256,gn(t,n,a,s),n.child}var jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zf(t){return{baseLanes:t,cachePool:q0()}}function Kf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function ix(t,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,x;if((x=c)||(x=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(u?Xa(n):ka(),(t=Qe)?(t=Tg(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=z0(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw za(n);return Zh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(ka(),u=n.mode,c=hu({mode:"hidden",children:c},u),s=bs(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Zf(a),s.childLanes=Kf(t,x,a),n.memoizedState=jf,Bo(null,s)):(Xa(n),Qf(n,c))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return ry(t,n,c,x,s,z,b,a)}return u?(ka(),u=s.fallback,c=n.mode,b=t.child,z=b.sibling,s=ra(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,z!==null?u=ra(z,u):(u=bs(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Bo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=Zf(a):(c=u.cachePool,c!==null?(b=fn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=q0(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=Kf(t,x,a),n.memoizedState=jf,Bo(t.child,s)):(Xa(n),a=t.child,t=a.sibling,a=ra(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Qf(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return Ns(n,t.child,null,a),t=Qf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ry(t,n,a,s,u,c,x,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,du(t,n,b)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),c=u.fallback,x=n.mode,u=hu({mode:"visible",children:u.children},x),c=bs(c,x,b,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Ns(n,t.child,null,b),u=n.child,u.memoizedState=Zf(b),u.childLanes=Kf(t,s,b),n.memoizedState=jf,Bo(null,u));if(Xa(n),Zh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Ao({value:u,source:null,stack:null})),du(t,n,b)}if(dn||As(t,n,b,!1),s=(b&t.childLanes)!==0,dn||s){if(Va.current!==null)return du(t,n,b);if(s=Ke,s!==null&&(u=C(s,b),u!==0&&u!==x.retryLane))throw x.retryLane=u,Ms(t,u),Kn(s,t,u),Yf;return jh(c)||Uu(),du(t,n,b)}return jh(c)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Qe=Si(c.nextSibling),Mn=n,ye=!0,Pa=null,_i=!1,t!==null&&F0(n,t),n=Qf(n,u.children),n.flags|=134221824,n)}function ax(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),ql(t.return,n,a)}function sx(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,s,u,c){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=c)}function Jf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function $f(t,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var x=wn.current;if(n.flags&128)return Oo(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,Oo(n,x),u==="backwards"&&t!==null?(Jf(t),gn(t,n,s,a),Jf(t)):gn(t,n,s,a),s=ye?To:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ax(t,a,n);else if(t.tag===19)ax(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=sx(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Jf(n)),pu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}pu(n,!0,a,null,c,s);break;case"together":pu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=sx(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),pu(n,!1,u,a,c,s)}return n.child}function rx(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),gn(t,n,s.children,a),n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(As(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ra(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ra(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function th(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function oy(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),Es();break;case 27:case 5:et(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Xa(n),n.flags|=128,null;s=As(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?ix(t,n,a):(Xa(n),t=ha(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return $f(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(As(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return $f(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Oo(n,wn.current),s)break;return null;case 22:return n.lanes=0,Qm(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return ha(t,n,a)}function ox(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!th(t,a)&&(n.flags&128)===0)return dn=!1,oy(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ye&&(n.flags&1048576)!==0&&B0(n,To,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")of(t)?(s=Os(t,s),n.tag=1,n=ex(null,n,t,s,a)):(n.tag=0,n=Wf(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===Y){n.tag=11,n=jm(null,n,t,s,a);break t}else if(u===_t){n.tag=14,n=Zm(null,n,t,s,a);break t}else if(u===ut){n.tag=10,n.type=t,n=rx(null,n,a);break t}}throw n=Pt(t)||t,Error(r(306,n,""))}}return n;case 0:return Wf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Os(s,n.pendingProps),ex(t,n,s,u,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Sf(t,n),Lo(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Ia(n,fn,s),s!==c.cache&&pf(n,[fn],a,!0),No(),s=x.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=nx(t,n,s,a);break t}else if(s!==u){u=mi(Error(r(424)),n),Ao(u),n=nx(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=Si(t.firstChild),Mn=n,ye=!0,Pa=null,_i=!0,a=Q0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Es(),s===u){n=ha(t,n,a);break t}gn(t,n,s,a)}n=n.child}return n;case 26:return gr(t,n),t===null?(a=Ng(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=fg(n.type,n.pendingProps,Yt.current,n)):n.memoizedState=Ng(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&ye&&(s=n.stateNode=Cg(n.type,n.pendingProps,Yt.current),Mn=n,_i=!0,u=Qe,Ja(n.type)?(Kh=u,Qe=Si(s.firstChild)):Qe=u),gn(t,n,n.pendingProps.children,a),gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((u=s=Qe)&&(s=eM(s,n.type,n.pendingProps,_i),s!==null?(n.stateNode=s,Mn=n,Qe=Si(s.firstChild),_i=!1,u=!0):u=!1),u||za(n)),et(n),u=n.type,c=n.pendingProps,x=t!==null?t.memoizedProps:null,s=c.children,Gh(u,c)?s=null:x!==null&&Gh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Cf(t,n,KS,null,null,a),Pr._currentValue=u),gr(t,n),gn(t,n,s,a),n.child;case 6:return t===null&&ye&&((t=a=Qe)&&(a=nM(a,n.pendingProps,_i),a!==null?(n.stateNode=a,Mn=n,Qe=null,t=!0):t=!1),t||za(n)),null;case 13:return ix(t,n,a);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ns(n,null,s,a):gn(t,n,s,a),n.child;case 11:return jm(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,gr(t,n),gn(t,n,s,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return rx(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Rs(n),u=Cn(u),s=s(u),n.flags|=1,gn(t,n,s,a),n.child;case 14:return Zm(t,n,n.type,n.pendingProps,a);case 15:return Km(t,n,n.type,n.pendingProps,a);case 19:return $f(t,n,a);case 31:return sy(t,n,a);case 22:return Qm(t,n,a,n.pendingProps);case 24:return Rs(n),s=Cn(fn),t===null?(u=gf(),u===null&&(u=Ke,c=mf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},vf(n),Ia(n,fn,u)):((t.lanes&a)!==0&&(Sf(t,n),Lo(n,null,null,a),No()),u=t.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,fn,s)):(s=c.cache,Ia(n,fn,s),s!==u.cache&&pf(n,[fn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:gr(t,n),gn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function da(t){t.flags|=4}function eh(t,n,a,s,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?zg(n,s):zg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Vx())t.flags|=8192;else throw Us=Kl,_f}else t.flags&=-16777217}function lx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ig(n))if(Vx())t.flags|=8192;else throw Us=Kl,_f}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Tl():536870912,t.lanes|=n,Mr|=n)}function Fo(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function ly(t,n,a){var s=n.pendingProps;switch(cf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ua(fn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(cr(n)?da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,hf())),Je(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(da(n),c!==null?(Je(n),lx(n,c)):(Je(n),eh(n,u,null,s,a))):c?c!==t.memoizedState?(da(n),Je(n),lx(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&da(n),Je(n),eh(n,u,t,s,a)),null;case 27:if(xt(n),a=Yt.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Bt.current,cr(n)?H0(n):(t=Cg(u,s,a),n.stateNode=t,da(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(xt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=Bt.current,cr(n))H0(n);else{var x=Ko(Yt.current);switch(c){case 1:c=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=x.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}c[At]=n,c[Ot]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)c.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=c;t:switch(Nn(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&da(n)}}return Je(n),n.subtreeFlags&=-33554433,eh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Yt.current,cr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||og(t.nodeValue,a)),t||za(n,!0)}else t=Ko(t).createTextNode(s),t[At]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=cr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[At]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=cr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[At]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&zh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ua(n.type),Je(n),null;case 19:if(Af(n),s=n.memoizedState,s===null)return Je(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)Fo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=tu(t),c!==null){for(n.flags|=128,Fo(s,!1),t=c.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)P0(a,t),a=a.sibling;return Oo(n,wn.current&1|2),ye&&oa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Ru&&(n.flags|=128,u=!0,Fo(s,!1),n.lanes=4194304)}else{if(!u)if(t=tu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),Fo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ye)return Je(n),null}else 2*F()-s.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,u=!0,Fo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,c=wn.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ye?Oo(n,c):(a=c,te(Dn,n),te(wn,a),Pn===null&&(Pn=n)),ye&&oa(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ni(n),Ef(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function uy(t,n){switch(cf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(fn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Af(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ua(n.type),null;case 22:case 23:return ni(n),Ef(),t!==null&&Jt(Ds),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(fn),null;case 25:return null;default:return null}}function ux(t,n){switch(cf(n),n.tag){case 3:ua(fn),E();break;case 26:case 27:case 5:xt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Af(n);break;case 10:ua(n.type);break;case 22:case 23:ni(n),Ef(),t!==null&&Jt(Ds);break;case 24:ua(fn)}}function Ho(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var c=a.create,x=a.inst;s=c(),x.destroy=s}a=a.next}while(a!==u)}}catch(b){Ge(n,n.return,b)}}function qa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&t)===t){var x=s.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var z=a,W=b;try{W()}catch(it){Ge(u,z,it)}}}s=s.next}while(s!==c)}}catch(it){Ge(n,n.return,it)}}function cx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{$0(n,a)}catch(s){Ge(t,t.return,s)}}}function fx(t,n,a){a.props=Os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function Gi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,c=aa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=_g(c)),s=u.ref;break;case 7:if(t.stateNode===null){var x=new oi(t);p(t.child,!1,$y,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ge(t,n,b)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ge(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(t,n,u)}else a.current=null}function xu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Eg(t.stateNode,n[a])}function hx(t){for(var n=t.return;n!==null&&(ih(n)&&Eg(t.stateNode,n.stateNode),!nh(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(ih(n)&&tM(t.stateNode,n.stateNode),!nh(n));)n=n.return}function nh(t){return t.tag===5||t.tag===3||t.tag===27}function ih(t){return t&&t.tag===7&&t.stateNode!==null}function ah(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ge(t,t.return,u)}}function sh(t,n,a){try{var s=t.stateNode;Py(s,t.type,a,n),s[Ot]=n}catch(u){Ge(t,t.return,u)}}function dx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function rh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||dx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function oh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),xu(t,s),ge=!0;else if(u!==4&&(u===27&&(xu(t,s),s=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(oh(t,n,a,s),t=t.sibling;t!==null;)oh(t,n,a,s),t=t.sibling}function gu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),xu(t,s),ge=!0;else if(u!==4&&(u===27&&(xu(t,s),s=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(gu(t,n,a,s),t=t.sibling;t!==null;)gu(t,n,a,s),t=t.sibling}function px(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,s,a),n[At]=t,n[Ot]=a}catch(c){Ge(t,t.return,c)}}var _u=!1,ii=null;function mx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(_u=!0)}var Vi=null;function xx(){var t=Vi;return Vi=null,t}var Wn=0;function _r(t,n,a,s,u){return Wn=0,gx(t.child,n,a,s,u)}function gx(t,n,a,s,u){for(var c=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var b=kh(x);s.push(b),b.view&&(c=!0)}else c||kh(x).view&&(c=!0);_u=!0,xg(x,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||gx(t.child,n,a,s,u)&&(c=!0));t=t.sibling}return c}function Xi(t,n){for(;t!==null;)t.tag===5?gg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function vu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(_r(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function lh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=aa(s,a),c=sa(s.default,a.paired?s.share:s.enter);c!=="none"?_r(t,u,c,null,!1)?(vu(t),a.paired||n||Ar(t,s.onEnter)):Xi(t.child,!1):vu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)lh(t,n),t=t.sibling;else vu(t)}function uh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=sa(a.default,a.share);if(c!=="none"&&(_r(t,s,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Ar(t,a.onShare)):Xi(t.child,!1)),n.delete(s),n.size===0)break}}}uh(t)}t=t.sibling}}}function ch(t){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode),s=ii!==null?ii.get(a):void 0,u=sa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(_r(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ii.delete(a),Ar(t,n.onShare)):Ar(t,n.onExit):Xi(t.child,!1)),ii!==null&&uh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ch(t),t=t.sibling;else ii!==null&&uh(t)}function _x(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&_r(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&_x(t);t=t.sibling}}function fh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}fh(t)}t=t.sibling}}function Su(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),fh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Su(t),t=t.sibling;else fh(t)}function vx(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&vx(t),t=t.sibling}function hh(t,n,a,s,u,c,x){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&Wn<c.length){var W=c[Wn],it=kh(z);(W.view||it.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(it.clip)pt=!0;else{pt=W.rect;var k=it.rect;pt=pt.y!==k.y||pt.x!==k.x||pt.height!==k.height||pt.width!==k.width}pt&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&xg(z,Wn===0?a:a+"_"+Wn,u),b&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(z,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:hh(t,n.child,a,s,u,c,x)&&(b=!0));n=n.sibling}return b}function Sx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=aa(a,s),c=sa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Wn=0,u=hh(s,b,u,u,c,x,!1),(t.flags&4)!==0&&u&&Ar(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Sx(t);t=t.sibling}}var bn=!1,Ie=!1,ki=!1,dh=!1,yx=typeof WeakSet=="function"?WeakSet:Set,En=null,qi=!1,Vo=!1,yu=!1,ph=!1;function cy(t,n,a){if(t=t.containerInfo,Fh=zr,t=T0(t),$c(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var b=0,z=-1,W=-1,it=0,pt=0,k=t,tt=null;e:for(;;){for(var Ut;k!==s||c!==0&&k.nodeType!==3||(z=b+c),k!==x||u!==0&&k.nodeType!==3||(W=b+u),k.nodeType===3&&(b+=k.nodeValue.length),(Ut=k.firstChild)!==null;)tt=k,k=Ut;for(;;){if(k===t)break e;if(tt===s&&++it===c&&(z=b),tt===x&&++pt===u&&(W=b),(Ut=k.nextSibling)!==null)break;k=tt,tt=k.parentNode}k=Ut}s=z===-1||W===-1?null:{start:z,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Hh={focusedElem:t,selectionRange:s},zr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&ch(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&mx(t),Mu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ch(s),Mu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&mx(t),Mu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&_x(t),Mu(a))}}ii=null}function Mu(t){for(;En!==null;){var n=En,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var x=Os(n.type,u);a=c.getSnapshotBeforeUpdate(x,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Wh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Wh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=aa(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=sa(u.default,u.update),u!=="none"&&_r(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function Mx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),s&4&&Ho(5,a);break;case 1:if(Yi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ge(a,a.return,x)}else{var u=Os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ge(a,a.return,x)}}s&64&&cx(a),s&512&&Gi(a,a.return);break;case 3:if(Yi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{$0(t,n)}catch(x){Ge(a,a.return,x)}}break;case 27:n===null&&s&4&&px(a);case 26:case 5:Yi(t,a),n===null&&s&4&&ah(a),s&512&&Gi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),s&4&&Ax(t,a);break;case 13:Yi(t,a),s&4&&Rx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=My.bind(null,a),iM(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var c=n!==null&&n.memoizedState!==null||Ie;n=bn,u=Ie,bn=s,(Ie=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Yi(t,a),bn=n,Ie=u}break;case 30:Yi(t,a),s&512&&Gi(a,a.return);break;case 7:s&512&&Gi(a,a.return);default:Yi(t,a)}}function mh(t,n){for(t=t.child;t!==null;)bx(t,n),t=t.sibling}function bx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,x=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Ge(t,t.return,z)}xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ge=!0}catch(z){Ge(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?mg(b,!0):mg(t.stateNode,!1)}catch(z){Ge(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&mh(t,n);break;default:mh(t,n)}}function xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:bx(a,s);break t;case 22:a.memoizedState===null&&xh(a,s);break t;default:xh(a,s)}}t=t.sibling}}function Ex(t){var n=t.alternate;n!==null&&(t.alternate=null,Ex(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,jn=!1;function Ri(t,n,a){for(a=a.child;a!==null;)Tx(t,n,a),a=a.sibling}function Tx(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(we,a)}catch{}switch(a.tag){case 26:Ie||Un(a,n),Ri(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Un(a,n),Go(a);var s=tn,u=jn;Ja(a.type)&&(tn=a.stateNode,jn=!1),Ri(t,n,a),Dg(a.stateNode,a.type,a.memoizedProps),tn=s,jn=u;break;case 5:Ie||Un(a,n),Go(a);case 6:if(a.tag===6&&Go(a),s=tn,u=jn,tn=null,Ri(t,n,a),tn=s,jn=u,tn!==null)if(jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(jn?(t=tn,pg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ir(t)):pg(tn,a.stateNode));break;case 4:s=tn,u=jn,tn=a.stateNode.containerInfo,jn=!0,Ri(t,n,a),tn=s,jn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Ie||qa(4,a,n),Ri(t,n,a);break;case 1:Ie||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&fx(a,n,s)),Ri(t,n,a);break;case 21:Ri(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ri(t,n,a),Ie=s;break;case 30:Un(a,n),Ri(t,n,a);break;case 7:Ie||Un(a,n),Ri(t,n,a);break;default:Ri(t,n,a)}}function Ax(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ir(t)}catch(a){Ge(n,n.return,a)}}}function Rx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ir(t)}catch(a){Ge(n,n.return,a)}}function fy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new yx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new yx),n;default:throw Error(r(435,t.tag))}}function bu(t,n){var a=fy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=by.bind(null,t,s);s.then(u,u)}})}function Gn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],x=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(Ja(z.type)){tn=z.stateNode,jn=!1;break t}break;case 5:tn=z.stateNode,jn=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,jn=!0;break t}z=z.return}if(tn===null)throw Error(r(160));Tx(x,b,c),tn=null,jn=!1,x=c.alternate,x!==null&&(x.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Cx(n,t,a),n=n.sibling}var Ci=null;function Cx(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var x=s[c];x.ref.impl=x.nextImpl}Gn(n,t,a),Vn(t),u&4&&(qa(3,t,t.return),Ho(3,t),qa(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),u&512&&(Ie||s===null||Un(s,s.return)),u&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ci,Gn(n,t,a),Vn(t),u&512&&(Ie||s===null||Un(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=fg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ue]||s[At]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Nn(s,n,a),s[At]=t,Le(s),n=s;break t;case"link":if(c=Pg("link","href",u).get(n+(a.href||""))){for(x=0;x<c.length;x++)if(s=c[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(x,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;case"meta":if(c=Pg("meta","content",u).get(n+(a.content||""))){for(x=0;x<c.length;x++)if(s=c[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(x,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[At]=t,Le(s),n=s}t.stateNode=n}else bn||td(c,t.type,t.stateNode);else t.stateNode=Og(c,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?bn||td(c,t.type,t.stateNode):Og(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&sh(t,t.memoizedProps,s.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),u&512&&(Ie||s===null||Un(s,s.return)),s!==null&&u&4&&sh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ki,ki=!1,Gn(n,t,a),ki=c,Vn(t),u&512&&(Ie||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{tr(n,""),ge=!0}catch(it){Ge(t,t.return,it)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,sh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(dh=!0);break;case 6:if(Gn(n,t,a),Vn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ge=!0}catch(it){Ge(t,t.return,it)}}break;case 3:if(ge=!1,Bu=null,c=Ci,Ci=Qo(n.containerInfo),Gn(n,t,a),Ci=c,Vn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(it){Ge(t,t.return,it)}dh&&(dh=!1,Dx(t)),ge=!1;break;case 4:u=ki,ki=bn,s=Zp(),c=Ci,Ci=Qo(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ci=c,ge&&Vo&&(yu=!0),ge=s,ki=u;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Au=F()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:c=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var b=bn,z=Ie,W=ki;bn=b||c,ki=W||c,Ie=z||x,Gn(n,t,a),Ie=z,ki=W,bn=b,Vn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||x||bn||Ie||(n=x||Ie,a=bn,s=Ie,bn=c||bn,Ie=n,Ya(t,2),bn=a,Ie=s),!c&&ki||mh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:u&512&&(Ie||s===null||Un(s,s.return)),u=Zp(),c=Vo,x=(a&335544064)===a,b=t.memoizedProps,Vo=x&&sa(b.default,b.update)!=="none",Gn(n,t,a),Vn(t),x&&s!==null&&ge&&(t.flags|=4),Vo=c,ge=u;break;case 21:break;case 7:u&512&&(Ie||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(dx(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(ih(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(nh(u))break;u=u.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,z=rh(t);gu(t,z,b,x);break;case 5:var W=a.stateNode;a.flags&32&&(tr(W,""),a.flags&=-33);var it=rh(t);gu(t,it,W,x);break;case 3:case 4:var pt=a.stateNode.containerInfo,k=rh(t);oh(t,k,pt,x);break;default:throw Error(r(161))}}catch(tt){Ge(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Dx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Dx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,zr=!0,n.reset(),zr=!1),t=t.sibling}}function vr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)wx(n,t),n=n.sibling;else Sx(n)}function wx(t,n){var a=t.alternate;if(a===null)lh(t,!1);else switch(t.tag){case 3:if(ph=qi=!1,xx(),vr(n,t),!qi&&!yu){if(t=Vi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];gg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ph=!0}Vi=null;break;case 5:vr(n,t);break;case 4:s=qi,qi=!1,vr(n,t),qi&&(yu=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?lh(t,!1):vr(n,t));break;case 30:s=qi,u=xx(),qi=!1,vr(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,x=t.stateNode;n=aa(c,x),x=aa(a.memoizedProps,x);var b=sa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=hh(t,a,n,x,b,c,!0),Wn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ar(t,t.memoizedProps.onUpdate),Vi=u):u!==null&&(u.push.apply(u,Vi),Vi=u),qi=(t.flags&32)!==0?!0:s;break;default:vr(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mx(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Ya(a,s);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&fx(a,a.return,u),Ya(a,s);break;case 27:(s&2)!==0&&Dg(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Go(a),Ya(a,s);break;case 6:Go(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),Ya(a,s);break;case 22:a.memoizedState===null&&Ya(a,s);break;case 30:Un(a,a.return),Ya(a,s);break;case 7:Un(a,a.return);default:Ya(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,c=n,x=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Di(u,c,a),Ho(4,c);break;case 1:if(Di(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){Ge(s,s.return,it)}if(s=c,u=s.updateQueue,u!==null){var z=s.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)J0(W[u],z)}catch(it){Ge(s,s.return,it)}}b&&x&64&&cx(c),Gi(c,c.return);break;case 27:(a&2)!==0&&px(c);case 5:c.tag!==5&&c.tag!==27||hx(c),Di(u,c,a),b&&s===null&&x&4&&ah(c),Gi(c,c.return);break;case 6:hx(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||bn||td(Qo(z.ownerDocument),c.type,z),Di(u,c,a),b&&s===null&&x&4&&ah(c),Gi(c,c.return);break;case 12:Di(u,c,a);break;case 31:Di(u,c,a),b&&x&4&&Ax(u,c);break;case 13:Di(u,c,a),b&&x&4&&Rx(u,c);break;case 22:c.memoizedState===null&&Di(u,c,a),Gi(c,c.return);break;case 30:Di(u,c,a),Gi(c,c.return);break;case 7:Gi(c,c.return);default:Di(u,c,a)}n=n.sibling}}function gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ro(a))}function _h(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function vi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Ux(t,n,a,s),n=n.sibling;else u&&vx(n)}function Ux(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),c&2048&&Ho(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),u&&ph&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ro(c)));break;case 12:if(c&2048){vi(t,n,a,s),c=n.stateNode;try{var x=n.memoizedProps,b=x.id,z=x.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){Ge(n,n.return,W)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Su(b),x._visibility&2?vi(t,n,a,s):Xo(t,n)):(u&&b!==null&&b.memoizedState!==null&&Su(n),x._visibility&2?vi(t,n,a,s):(x._visibility|=2,Sr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&gh(b,n);break;case 24:vi(t,n,a,s),c&2048&&_h(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Xi(c.child,!0),Xi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function Sr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,x=n,b=a,z=s,W=x.flags;switch(x.tag){case 0:case 11:case 15:Sr(c,x,b,z,u),Ho(8,x);break;case 23:break;case 22:var it=x.stateNode;x.memoizedState!==null?it._visibility&2?Sr(c,x,b,z,u):Xo(c,x):(it._visibility|=2,Sr(c,x,b,z,u)),u&&W&2048&&gh(x.alternate,x);break;case 24:Sr(c,x,b,z,u),u&&W&2048&&_h(x.alternate,x);break;default:Sr(c,x,b,z,u)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Xo(a,s),u&2048&&gh(s.alternate,s);break;case 24:Xo(a,s),u&2048&&_h(s.alternate,s);break;default:Xo(a,s)}n=n.sibling}}var Ps=8192;function zs(t,n,a){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)Nx(t,n,a),t=t.sibling}function Nx(t,n,a){switch(t.tag){case 26:zs(t,n,a),t.flags&Ps&&(t.memoizedState!==null?gM(a,Ci,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Fg(a,t)));break;case 5:zs(t,n,a),t.flags&Ps&&(t=t.stateNode,(n&335544128)===n&&Fg(a,t));break;case 3:case 4:var s=Ci;Ci=Qo(t.stateNode.containerInfo),zs(t,n,a),Ci=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ps,Ps=16777216,zs(t,n,a),Ps=s):zs(t,n,a));break;case 30:if((t.flags&Ps)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(s,u)}zs(t,n,a);break;default:zs(t,n,a)}}function Lx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Px(s,t)}Lx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ox(t),t=t.sibling}function Ox(t){switch(t.tag){case 0:case 11:case 15:ko(t),t.flags&2048&&qa(9,t,t.return);break;case 3:ko(t);break;case 12:ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Eu(t)):ko(t);break;default:ko(t)}}function Eu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Px(s,t)}Lx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Eu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Eu(n));break;default:Eu(n)}t=t.sibling}}function Px(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ro(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var u=s.sibling,c=s.return;if(Ex(s),s===a){En=null;break t}if(u!==null){u.return=c,En=u;break t}En=c}}}var hy={getCacheForType:function(t){var n=Cn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(fn).controller.signal}},dy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,Me=null,Ae=0,He=0,ai=null,Wa=!1,yr=!1,vh=!1,pa=0,an=0,ja=0,Is=0,Tu=0,si=0,Mr=0,qo=null,Zn=null,Sh=!1,Au=0,zx=0,Ru=1/0,Cu=null,Za=null,en=0,wi=null,Bs=null,Wi=0,yh=0,Mh=null,Ix=null,br=null,Er=null,Tr=null,Yo=0,Du=null;function ri(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?Nh():lt()}function Bx(){if(si===0)if((Ae&536870912)===0||ye){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),si=t}else si=536870912;return t=Dn.current,t!==null&&(t.flags|=32),si}function Ar(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=_g(aa(t.memoizedProps,a))),Er===null&&(Er=[]),Er.push(n.bind(null,s))}}function Kn(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Rr(t,0),Ka(t,Ae,si,!1)),vs(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(Is|=a),an===4&&Ka(t,Ae,si,!1)),ji(t))}function Fx(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ii(t,n),u=s?xy(t,n):Eh(t,n,!0),c=s;do{if(u===0){yr&&!s&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!py(a)){u=Eh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;u=qo;var z=b.current.memoizedState.isDehydrated;if(z&&(Rr(b,x).flags|=256),x=Eh(b,x,!1),x!==2&&x!==6){if(vh&&!z){b.errorRecoveryDisabledLanes|=c,Is|=c,u=4;break t}c=Zn,Zn=u,c!==null&&(Zn===null?Zn=c:Zn.push.apply(Zn,c))}u=x}if(c=!1,u!==2)continue}}if(u===1){Rr(t,0),Ka(t,n,0,!0);break}t:{switch(s=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(s,n,si,!Wa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Au+300-F(),10<u)){if(Ka(s,n,si,!Wa),_s(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=Xh(Hx.bind(null,s,a,Zn,Cu,Sh,n,si,Is,Mr,Wa,c,"Throttled",-0,0),u);break t}Hx(s,a,Zn,Cu,Sh,n,si,Is,Mr,Wa,c,null,-0,0)}}break}while(!0);ji(t)}function Hx(t,n,a,s,u,c,x,b,z,W,it,pt,k,tt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,kt=(c&335544064)===c;if(pt=null,(kt||Ut&8192||(Ut&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},ii=null,Nx(n,c,pt),kt&&(Ut=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=tl.bind(Ut),kt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?Au-F():(c&4194048)===c?zx-F():0,Ut=_M(pt,Ut),Ut!==null)){Wi=c,t.cancelPendingCommit=Ut(jx.bind(null,t,n,c,a,s,u,x,b,z,W,it,pt,null,k,tt)),Ka(t,c,x,!W);return}jx(t,n,c,a,s,u,x,b,z,W,it,pt)}function py(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!ei(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,s){n=ho(t,n),n&=~Tu,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var c=31-Bn(u),x=1<<c;s[c]=-1,u&=~x}a!==0&&Al(t,a,n)}function wu(){return(ze&6)===0?(Wo(0),!1):!0}function bh(){if(Me!==null){if(He===0)var t=Me.return;else t=Me,la=Ts=null,Uf(t),dr=null,wo=0,t=Me;for(;t!==null;)ux(t.alternate,t),t=t.return;Me=null}}function Rr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,By(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,bh(),Ke=t,Me=a=ra(t.current,null),Ae=n,He=0,ai=null,Wa=!1,yr=Ii(t,n),vh=!1,Mr=si=Tu=Is=ja=an=0,Zn=qo=null,Sh=!1,pa=ho(t,n),Bl(),a}function Gx(t,n){pe=null,bt.H=uu,n===hr||n===Zl?(n=j0(),He=3):n===_f?(n=j0(),He=4):He=n===Yf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Me===null&&(an=1,cu(t,mi(n,t.current)))}function Vx(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?Pn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Pn:!1}function Xx(){var t=bt.H;return bt.H=uu,t===null?uu:t}function kx(){var t=bt.A;return bt.A=hy,t}function Uu(){an=4,Wa||(Ae&4194048)!==Ae&&Dn.current!==null||(yr=!0),(ja&134217727)===0&&(Is&134217727)===0||Ke===null||Ka(Ke,Ae,si,!1)}function Eh(t,n,a){var s=ze;ze|=2;var u=Xx(),c=kx();(Ke!==t||Ae!==n)&&(Cu=null,Rr(t,n)),n=!1;var x=an;t:do try{if(He!==0&&Me!==null){var b=Me,z=ai;switch(He){case 8:bh(),x=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var W=He;if(He=0,ai=null,Cr(t,b,z,W),a&&yr){x=0;break t}break;default:W=He,He=0,ai=null,Cr(t,b,z,W)}}my(),x=an;break}catch(it){Gx(t,it)}while(!0);return n&&t.shellSuspendCounter++,la=Ts=null,ze=s,bt.H=u,bt.A=c,Me===null&&(Ke=null,Ae=0,Bl()),x}function my(){for(;Me!==null;)qx(Me)}function xy(t,n){var a=ze;ze|=2;var s=Xx(),u=kx();Ke!==t||Ae!==n?(Cu=null,Ru=F()+500,Rr(t,n)):yr=Ii(t,n);t:do try{if(He!==0&&Me!==null){n=Me;var c=ai;e:switch(He){case 1:He=0,ai=null,Cr(t,n,c,1);break;case 2:case 9:if(Y0(c)){He=0,ai=null,Yx(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),ji(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:Y0(c)?(He=0,ai=null,Yx(n)):(He=0,ai=null,Cr(t,n,c,7));break;case 5:var x=null;switch(Me.tag){case 26:x=Me.memoizedState;case 5:case 27:var b=Me;if(x?Ig(x):b.stateNode.complete){He=0,ai=null;var z=b.sibling;if(z!==null)Me=z;else{var W=b.return;W!==null?(Me=W,Nu(W)):Me=null}break e}}He=0,ai=null,Cr(t,n,c,5);break;case 6:He=0,ai=null,Cr(t,n,c,6);break;case 8:bh(),an=6;break t;default:throw Error(r(462))}}gy();break}catch(it){Gx(t,it)}while(!0);return la=Ts=null,bt.H=s,bt.A=u,ze=a,Me!==null?0:(Ke=null,Ae=0,Bl(),an)}function gy(){for(;Me!==null&&!Ft();)qx(Me)}function qx(t){var n=ox(t.alternate,t,pa);t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function Yx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=tx(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=tx(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Uf(n);var s=n;s===Mn&&(ye?(kl(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(kl(s),ye=!0));default:ux(a,n),n=Me=P0(n,pa),n=ox(a,n,pa)}t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function Cr(t,n,a,s){la=Ts=null,Uf(n),dr=null,wo=0;var u=n.return;try{if(ay(t,u,n,a,Ae)){an=1,cu(t,mi(a,t.current)),Me=null;return}}catch(c){if(u!==null)throw Me=u,c;an=1,cu(t,mi(a,t.current)),Me=null;return}n.flags&32768?(ye||s===1?t=!0:yr||(Ae&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Wx(n,t)):Nu(n)}function Nu(t){var n=t;do{if((n.flags&32768)!==0){Wx(n,Wa);return}t=n.return;var a=ly(n.alternate,n,pa);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);an===0&&(an=5)}function Wx(t,n){do{var a=uy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);an=6,Me=null}function jx(t,n,a,s,u,c,x,b,z,W,it,pt){t.cancelPendingCommit=null;do Lu();while(en!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(Me=Ke=null,Ae=0),Bs=n,wi=t,Wi=a,Mh=u,Ix=s,_y(t,n,a,x,b,z,pt)}}function _y(t,n,a,s,u,c,x){var b=n.lanes|n.childLanes;if(yh=b,b|=sf,Pc(t,a,b,s,u,c),Er=null,(a&335544064)===a?(Tr=YS(t),s=10262):(Tr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Ey(Et,function(){return Ch(),null})):(t.callbackNode=null,t.callbackPriority=0),_u=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null,u=Gt.p,Gt.p=2,c=ze,ze|=4;try{cy(t,n,a)}finally{ze=c,Gt.p=u,bt.T=s}}en=1,_u?br=ky(x,t.containerInfo,Tr,Th,Ah,Sy,Rh,Ch,vy):(Th(),Ah(),Rh())}function vy(t){if(en!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function Sy(){en===3&&(en=0,wx(Bs,wi),en=4)}function Th(){if(en===1){en=0;var t=wi,n=Bs,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null;var u=Gt.p;Gt.p=2;var c=ze;ze|=4;try{Vo=yu=!1,Cx(n,t,a),a=Hh;var x=T0(t.containerInfo),b=a.focusedElem,z=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&E0(b.ownerDocument.documentElement,b)){if(z!==null&&$c(b)){var W=z.start,it=z.end;if(it===void 0&&(it=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(it,b.value.length);else{var pt=b.ownerDocument||document,k=pt&&pt.defaultView||window;if(k.getSelection){var tt=k.getSelection(),Ut=b.textContent.length,kt=Math.min(z.start,Ut),me=z.end===void 0?kt:Math.min(z.end,Ut);!tt.extend&&kt>me&&(x=me,me=kt,kt=x);var q=b0(b,kt),G=b0(b,me);if(q&&G&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==G.node||tt.focusOffset!==G.offset)){var J=pt.createRange();J.setStart(q.node,q.offset),tt.removeAllRanges(),kt>me?(tt.addRange(J),tt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),tt.addRange(J))}}}}for(pt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&pt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var dt=pt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}zr=!!Fh,Hh=Fh=null}finally{ze=c,Gt.p=u,bt.T=s}}t.current=n,en=2}}function Ah(){if(en===2){en=0;var t=wi,n=Bs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var s=Gt.p;Gt.p=2;var u=ze;ze|=4;try{Mx(t,n.alternate,n)}finally{ze=u,Gt.p=s,bt.T=a}}en=3}}function Rh(){if(en===4||en===3){en=0;var t=br;br=null,re();var n=wi,a=Bs,s=Wi,u=Ix,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Bs=wi=null,Zx(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Za=null),rt(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(we,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,c=Gt.p,Gt.p=2,bt.T=null;try{for(var x=n.onRecoverableError,b=0;b<u.length;b++){var z=u[b];x(z.value,{componentStack:z.stack})}}finally{bt.T=a,Gt.p=c}}if(u=Er,x=Tr,Tr=null,u!==null&&(Er=null,x===null&&(x=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(x),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Lu(),ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Du?Yo++:(Yo=0,Du=n):(Yo=0,Du=null),Wo(0)}}function Zx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Lu(){return br!==null&&(br.skipTransition(),br=null),Th(),Ah(),Rh(),Ch()}function Ch(){if(en!==5)return!1;var t=wi,n=yh;yh=0;var a=rt(Wi),s=bt.T,u=Gt.p;try{Gt.p=32>a?32:a,bt.T=null,a=Mh,Mh=null;var c=wi,x=Wi;if(en=0,Bs=wi=null,Wi=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,Ox(c.current),Ux(c,c.current,x,a),ze=b,Wo(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(we,c)}catch{}return!0}finally{Gt.p=u,bt.T=s,Zx(t,n)}}function Kx(t,n,a){n=mi(a,n),n=qf(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(vs(t,2),ji(t))}function Ge(t,n,a){if(t.tag===3)Kx(t,t,a);else for(;n!==null;){if(n.tag===3){Kx(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Za===null||!Za.has(s))){t=mi(a,t),a=Ym(2),s=Ga(n,a,2),s!==null&&(Wm(a,s,n,t),vs(s,2),ji(s));break}}n=n.return}}function Dh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new dy;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(vh=!0,u.add(a),t=yy.bind(null,t,n,a),n.then(t,t))}function yy(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((an===4||an===3&&(Ae&62914560)===Ae&&300>F()-Au)&&(ze&2)===0?Rr(t,0):Tu|=a,Mr===Ae&&(Mr=0)),ji(t)}function Qx(t,n){n===0&&(n=Tl()),t=Ms(t,n),t!==null&&(vs(t,n),ji(t))}function My(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Qx(t,a)}function by(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Qx(t,a)}function Ey(t,n){return ee(t,n)}var Dr=null,wr=null,wh=!1,Ou=!1,Uh=!1,Qa=0;function ji(t){t!==wr&&t.next===null&&(wr===null?Dr=wr=t:wr=wr.next=t),Ou=!0,wh||(wh=!0,Ay())}function Wo(t,n){if(!Uh&&Ou){Uh=!0;do for(var a=!1,s=Dr;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var x=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-Bn(42|t)+1)-1,c&=u&~(x&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,eg(s,c))}else c=Ae,c=_s(s,s===Ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ii(s,c)||(a=!0,eg(s,c));s=s.next}while(a);Uh=!1}}function Ty(){Jx()}function Jx(){Ou=wh=!1;var t=0;Qa!==0&&Iy()&&(t=Qa);for(var n=F(),a=null,s=Dr;s!==null;){var u=s.next,c=$x(s,n);c===0?(s.next=null,a===null?Dr=u:a.next=u,u===null&&(wr=a)):(a=s,(t!==0||(c&3)!==0)&&(Ou=!0)),s=u}en!==0&&en!==5||Wo(t),Qa!==0&&(Qa=0)}function $x(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var x=31-Bn(c),b=1<<x,z=u[x];z===-1?((b&a)===0||(b&s)!==0)&&(u[x]=El(b,n)):z<=n&&(t.expiredLanes|=b),c&=~b}if(n=Ke,a=Ae,a=_s(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&$t(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ii(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&$t(s),rt(a)){case 2:case 8:a=wt;break;case 32:a=Et;break;case 268435456:a=Xt;break;default:a=Et}return s=tg.bind(null,t),a=ee(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&$t(s),t.callbackPriority=2,t.callbackNode=null,2}function tg(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var s=Ae;return s=_s(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Fx(t,s,n),$x(t,F()),t.callbackNode!=null&&t.callbackNode===a?tg.bind(null,t):null)}function eg(t,n){if(Lu())return null;Fx(t,n,!0)}function Ay(){Fy(function(){(ze&6)!==0?ee(Dt,Ty):Jx()})}function Nh(){if(Qa===0){var t=Cs;t===0&&(t=wa,wa<<=1,(wa&261888)===0&&(wa=256)),Qa=t}return Qa}function ng(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:wl(t)}function Ry(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=ng((u[Ot]||null).action),x=s.submitter;x&&(n=(n=x[Ot]||null)?ng(n.formAction):x.getAttribute("formAction"),n!==null&&(c=n,x=null));var b=new Ol("action","action",null,s,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Qa!==0){var z=new FormData(u,x);Hf(a,{pending:!0,data:z,method:u.method,action:c},null,z)}}else typeof c=="function"&&(b.preventDefault(),z=new FormData(u,x),Hf(a,{pending:!0,data:z,method:u.method,action:c},c,z))},currentTarget:u}]})}}for(var Lh=0;Lh<af.length;Lh++){var Oh=af[Lh],Cy=Oh.toLowerCase(),Dy=Oh[0].toUpperCase()+Oh.slice(1);Ai(Cy,"on"+Dy)}Ai(C0,"onAnimationEnd"),Ai(D0,"onAnimationIteration"),Ai(w0,"onAnimationStart"),Ai("dblclick","onDoubleClick"),Ai("focusin","onFocus"),Ai("focusout","onBlur"),Ai(BS,"onTransitionRun"),Ai(FS,"onTransitionStart"),Ai(HS,"onTransitionCancel"),Ai(U0,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function ig(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var x=s.length-1;0<=x;x--){var b=s[x],z=b.instance,W=b.currentTarget;if(b=b.listener,z!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=W;try{c(u)}catch(it){Il(it)}u.currentTarget=null,c=z}else for(x=0;x<s.length;x++){if(b=s[x],z=b.instance,W=b.currentTarget,b=b.listener,z!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=W;try{c(u)}catch(it){Il(it)}u.currentTarget=null,c=z}}}}function be(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||(ag(n,t,2,!1),a.add(s))}function Ph(t,n,a){var s=0;n&&(s|=4),ag(a,t,s,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function zh(t){if(!t[Pu]){t[Pu]=!0,On.forEach(function(a){a!=="selectionchange"&&(wy.has(a)||Ph(a,!1,t),Ph(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Ph("selectionchange",!1,n))}}function ag(t,n,a,s){switch(Wg(n)){case 2:var u=MM;break;case 8:u=bM;break;default:u=nd}a=u.bind(null,n,a,t),u=void 0,!Xc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Ih(t,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var b=s.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=s.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=De(b),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){s=c=x;continue t}b=b.parentNode}}s=s.return}a0(function(){var W=c,it=Gc(a),pt=[];t:{var k=N0.get(t);if(k!==void 0){var tt=Ol,Ut=t;switch(t){case"keypress":if(Nl(a)===0)break t;case"keydown":case"keyup":tt=pS;break;case"focusin":Ut="focus",tt=Wc;break;case"focusout":Ut="blur",tt=Wc;break;case"beforeblur":case"afterblur":tt=Wc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=o0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=vS;break;case C0:case D0:case w0:tt=sS;break;case U0:tt=yS;break;case"scroll":case"scrollend":tt=tS;break;case"wheel":tt=bS;break;case"copy":case"cut":case"paste":tt=oS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=u0;break;case"submit":tt=gS;break;case"toggle":case"beforetoggle":tt=TS}var kt=(n&4)!==0,me=!kt&&(t==="scroll"||t==="scrollend"),q=kt?k!==null?k+"Capture":null:k;kt=[];for(var G=W,J;G!==null;){var dt=G;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||q===null||(dt=xo(G,q),dt!=null&&kt.push(Zo(G,dt,J))),me)break;G=G.return}0<kt.length&&(k=new tt(k,Ut,null,a,it),pt.push({event:k,listeners:kt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",tt&&a!==Hc&&(Ut=a.relatedTarget||a.fromElement)&&(De(Ut)||Ut[It]))break t;(k||tt)&&(Ut=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,k?(tt=a.relatedTarget||a.toElement,k=W,tt=tt?De(tt):null,tt!==null&&(me=f(tt),kt=tt.tag,tt!==me||kt!==5&&kt!==27&&kt!==6)&&(tt=null)):(k=null,tt=W),k!==tt&&(kt=o0,dt="onMouseLeave",q="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(kt=u0,dt="onPointerLeave",q="onPointerEnter",G="pointer"),me=k==null?Ut:Fe(k),J=tt==null?Ut:Fe(tt),Ut=new kt(dt,G+"leave",k,a,it),Ut.target=me,Ut.relatedTarget=J,dt=null,De(it)===W&&(kt=new kt(q,G+"enter",tt,a,it),kt.target=J,kt.relatedTarget=me,dt=kt),me=dt,kt=k&&tt?U(k,tt,Uy):null,k!==null&&sg(pt,Ut,k,kt,!1),tt!==null&&me!==null&&sg(pt,me,tt,kt,!0)))}t:{if(k=W?Fe(W):window,tt=k.nodeName&&k.nodeName.toLowerCase(),tt==="select"||tt==="input"&&k.type==="file")var Ht=g0;else if(m0(k))if(_0)Ht=PS;else{Ht=LS;var Re=NS}else tt=k.nodeName,!tt||tt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Fc(W.elementType)&&(Ht=g0):Ht=OS;if(Ht&&(Ht=Ht(t,W))){x0(pt,Ht,a,it);break t}Re&&Re(t,k,W)}switch(Re=W?Fe(W):window,t){case"focusin":(m0(Re)||Re.contentEditable==="true")&&(ar=Re,tf=W,Eo=null);break;case"focusout":Eo=tf=ar=null;break;case"mousedown":ef=!0;break;case"contextmenu":case"mouseup":case"dragend":ef=!1,A0(pt,a,it);break;case"selectionchange":if(IS)break;case"keydown":case"keyup":A0(pt,a,it)}var Zt;if(Zc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ir?d0(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(c0&&a.locale!=="ko"&&(ir||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ir&&(Zt=s0()):(Na=it,kc="value"in Na?Na.value:Na.textContent,ir=!0)),Re=zu(W,ie),0<Re.length&&(ie=new l0(ie,t,null,a,it),pt.push({event:ie,listeners:Re}),Zt?ie.data=Zt:(Zt=p0(a),Zt!==null&&(ie.data=Zt)))),(Zt=RS?CS(t,a):DS(t,a))&&(ie=zu(W,"onBeforeInput"),0<ie.length&&(Re=new l0("onBeforeInput","beforeinput",null,a,it),pt.push({event:Re,listeners:ie}),Re.data=Zt)),Ry(pt,t,W,a,it)}ig(pt,n)})}function Zo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=xo(t,a),u!=null&&s.unshift(Zo(t,u,c)),u=xo(t,n),u!=null&&s.push(Zo(t,u,c))),t.tag===3)return s;t=t.return}return[]}function Uy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function sg(t,n,a,s,u){for(var c=n._reactName,x=[];a!==null&&a!==s;){var b=a,z=b.alternate,W=b.stateNode;if(b=b.tag,z!==null&&z===s)break;b!==5&&b!==26&&b!==27||W===null||(z=W,u?(W=xo(a,c),W!=null&&x.unshift(Zo(a,W,z))):u||(W=xo(a,c),W!=null&&x.push(Zo(a,W,z)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var Ny=/\r\n?/g,Ly=/\u0000|\uFFFD/g;function rg(t){return(typeof t=="string"?t:""+t).replace(Ny,`
`).replace(Ly,"")}function og(t,n){return n=rg(n),rg(t)===n}function Ve(t,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||tr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&tr(t,""+s);else return;break;case"className":Dl(t,"class",s);break;case"tabIndex":Dl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,s);break;case"style":n0(t,s,c);return;case"data":if(n!=="object"){Dl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=wl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",u.name,u,null),Ve(t,n,"formEncType",u.formEncType,u,null),Ve(t,n,"formMethod",u.formMethod,u,null),Ve(t,n,"formTarget",u.formTarget,u,null)):(Ve(t,n,"encType",u.encType,u,null),Ve(t,n,"method",u.method,u,null),Ve(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=wl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Bi);return;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=wl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":be("beforetoggle",t),be("toggle",t),Cl(t,"popover",s);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Cl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Jv.get(a)||a,Cl(t,a,s);else return}ge=!0}function Bh(t,n,a,s,u,c){switch(a){case"style":n0(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")tr(t,s);else if(typeof s=="number"||typeof s=="bigint")tr(t,""+s);else return;break;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ua.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,u);break t}ge=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Cl(t,a,s)}return}ge=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var x=a[c];if(x!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,c,x,a,null)}}u&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=c=x=u=null,z=null,W=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":u=it;break;case"type":x=it;break;case"checked":z=it;break;case"defaultChecked":W=it;break;case"value":c=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Ve(t,n,s,it,a,null)}}Jp(t,c,b,z,W,x,u,!1);return;case"select":be("invalid",t),s=x=c=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":x=b;break;case"multiple":s=b;default:Ve(t,n,u,b,a,null)}n=c,a=x,t.multiple=!!s,n!=null?$s(t,!!s,n,!1):a!=null&&$s(t,!!s,a,!0);return;case"textarea":be("invalid",t),c=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":s=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ve(t,n,x,b,a,null)}t0(t,s,u,c);return;case"option":for(z in a)a.hasOwnProperty(z)&&(s=a[z],s!=null)&&(z==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ve(t,n,z,s,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(s=0;s<jo.length;s++)be(jo[s],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(s=a[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,W,s,a,null)}return;default:if(Fc(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&Bh(t,n,it,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ve(t,n,b,s,a,null))}var Oy={};function Py(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,x=null,b=null,z=null,W=null,it=null;for(tt in a){var pt=a[tt];if(a.hasOwnProperty(tt)&&pt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":z=pt;default:s.hasOwnProperty(tt)||Ve(t,n,tt,null,s,pt)}}for(var k in s){var tt=s[k];if(pt=a[k],s.hasOwnProperty(k)&&(tt!=null||pt!=null))switch(k){case"type":tt!==pt&&(ge=!0),c=tt;break;case"name":tt!==pt&&(ge=!0),u=tt;break;case"checked":tt!==pt&&(ge=!0),W=tt;break;case"defaultChecked":tt!==pt&&(ge=!0),it=tt;break;case"value":tt!==pt&&(ge=!0),x=tt;break;case"defaultValue":tt!==pt&&(ge=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==pt&&Ve(t,n,k,tt,s,pt)}}Ic(t,x,b,z,W,it,c,u);return;case"select":tt=x=b=k=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":tt=z;default:s.hasOwnProperty(c)||Ve(t,n,c,null,s,z)}for(u in s)if(c=s[u],z=a[u],s.hasOwnProperty(u)&&(c!=null||z!=null))switch(u){case"value":c!==z&&(ge=!0),k=c;break;case"defaultValue":c!==z&&(ge=!0),b=c;break;case"multiple":c!==z&&(ge=!0),x=c;default:c!==z&&Ve(t,n,u,c,s,z)}n=b,a=x,s=tt,k!=null?$s(t,!!a,k,!1):!!s!=!!a&&(n!=null?$s(t,!!a,n,!0):$s(t,!!a,a?[]:"",!1));return;case"textarea":tt=k=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,s,u)}for(x in s)if(u=s[x],c=a[x],s.hasOwnProperty(x)&&(u!=null||c!=null))switch(x){case"value":u!==c&&(ge=!0),k=u;break;case"defaultValue":u!==c&&(ge=!0),tt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&Ve(t,n,x,u,s,c)}$p(t,k,tt);return;case"option":for(var Ut in a)k=a[Ut],a.hasOwnProperty(Ut)&&k!=null&&!s.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Ve(t,n,Ut,null,s,k));for(z in s)k=s[z],tt=a[z],s.hasOwnProperty(z)&&k!==tt&&(k!=null||tt!=null)&&(z==="selected"?(k!==tt&&(ge=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol"):Ve(t,n,z,k,s,tt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)k=a[kt],a.hasOwnProperty(kt)&&k!=null&&!s.hasOwnProperty(kt)&&Ve(t,n,kt,null,s,k);for(W in s)if(k=s[W],tt=a[W],s.hasOwnProperty(W)&&k!==tt&&(k!=null||tt!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ve(t,n,W,k,s,tt)}return;default:if(Fc(n)){for(var me in a)k=a[me],a.hasOwnProperty(me)&&k!==void 0&&!s.hasOwnProperty(me)&&Bh(t,n,me,void 0,s,k);for(it in s)k=s[it],tt=a[it],!s.hasOwnProperty(it)||k===tt||k===void 0&&tt===void 0||Bh(t,n,it,k,s,tt);return}}for(var q in a)k=a[q],a.hasOwnProperty(q)&&k!=null&&!s.hasOwnProperty(q)&&Ve(t,n,q,null,s,k);for(pt in s)k=s[pt],tt=a[pt],!s.hasOwnProperty(pt)||k===tt||k==null&&tt==null||Ve(t,n,pt,k,s,tt)}function lg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,x=u.initiatorType,b=u.duration;if(c&&b&&lg(x)){for(x=0,b=u.responseEnd,s+=1;s<a.length;s++){var z=a[s],W=z.startTime;if(W>b)break;var it=z.transferSize,pt=z.initiatorType;it&&lg(pt)&&(z=z.responseEnd,x+=it*(z<b?1:(b-W)/(z-W)))}if(--s,n+=8*(c+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Fh=null,Hh=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function ug(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function fg(t,n,a,s){return a=Ko(a).createElement(t),a[At]=s,a[Ot]=n,Nn(a,t,n),Le(a),a}function Gh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vh=null;function Iy(){var t=window.event;return t&&t.type==="popstate"?t===Vh?!1:(Vh=t,!0):(Vh=null,!1)}var Xh=typeof setTimeout=="function"?setTimeout:void 0,By=typeof clearTimeout=="function"?clearTimeout:void 0,hg=typeof Promise=="function"?Promise:void 0,dg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xh,Fy=typeof queueMicrotask=="function"?queueMicrotask:typeof hg<"u"?function(t){return hg.resolve(null).then(t).catch(Hy)}:Xh;function Hy(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function pg(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Ir(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Qh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Qh(a);for(var c=a.firstChild;c;){var x=c.nextSibling,b=c.nodeName;c[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=x}}else a==="body"&&Qh(t.ownerDocument.body);a=u}while(a);Ir(n)}function mg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function xg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function gg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Gy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Gy(n,a,t)}function Vy(t){return t.documentElement.clientHeight}function Xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ky(t,n,a,s,u,c,x,b,z){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,tt=k.navigation&&k.navigation.transition,Ut=W.fonts.status;s();var kt=[];if(Ut==="loaded"&&(Vy(W),W.fonts.status==="loading"&&kt.push(W.fonts.ready)),Ut=kt.length,t!==null)for(var me=t.suspenseyImages,q=0,G=0;G<me.length;G++){var J=me[G];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<k.innerHeight&&dt.left<k.innerWidth){if(q+=Bg(J),q>Fu){kt.length=Ut;break}J=new Promise(Xy.bind(J)),kt.push(J)}}}if(0<kt.length)return k=Promise.race([Promise.all(kt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(u,u),(tt?Promise.allSettled([tt.finished,k]):k).then(c,c);if(u(),tt)return tt.finished.then(c,c);c()},types:a});W.__reactViewTransition=it;var pt=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),tt=0;tt<k.length;tt++){var Ut=k[tt],kt=Ut.effect,me=kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){pt.push(Ut),Ut=kt.getKeyframes();for(var q=me=void 0,G=!0,J=0;J<Ut.length;J++){var dt=Ut[J],Ht=dt.width;if(me===void 0)me=Ht;else if(me!==Ht){G=!1;break}if(Ht=dt.height,q===void 0)q=Ht;else if(q!==Ht){G=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}G&&me!==void 0&&q!==void 0&&(kt.setKeyframes(Ut),G=getComputedStyle(kt.target,kt.pseudoElement),G.width!==me||G.height!==q)&&(G=Ut[0],G.width=me,G.height=q,G=Ut[Ut.length-1],G.width=me,G.height=q,kt.setKeyframes(Ut))}}x()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&z(k)}finally{s(),u(),x()}}),it.finished.finally(function(){for(var k=0;k<pt.length;k++)pt[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),b()}),it}catch{return s(),u(),x(),null}}function Fs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[u])}return s},Fs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _g(t){return{name:t,group:new Fs("group",t),imagePair:new Fs("image-pair",t),old:new Fs("old",t),new:new Fs("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Sg(c,t,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(u=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ur(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),p(this._fragmentFiber.child,!1,qy,t,b,s)}this._eventListeners=c}};function qy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}oi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Sg(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=Ur(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Yy,t,a,u),s.splice(n,1),c!==null&&c()}};function Yy(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Ur(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function vg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Sg(t,n,a,s){if(t.length===0)return-1;s=vg(s);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&vg(c.optionsOrUseCapture)===s)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,yg,t,void 0,void 0)};function yg(t,n){return t.tag===6?!1:(t=y(t),aM(t,n))}oi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!yg(n[a],t);a--);};function qh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Ko(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Wy,t,void 0,void 0))};function Wy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,jy,t,void 0,void 0)};function jy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,Zy,t,void 0,void 0);for(var a=n=0;a<Ui.length;a++){var s=Ui[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ui[n++]=s}Ui.length=n}};function Zy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ui=[],Yh=!1;function Ky(t,n,a){Ui.push({fragmentInstance:t,observer:n,instance:a}),Yh||(Yh=!0,sM(function(){Yh=!1;var s=Ui;Ui=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Qy,t,void 0,void 0),t};function Qy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,qh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&u===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jy(t,n,a,s,u){var c=De(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=U(a,c,P),n===null?n=!1:(p(n,!0,L,c,a),c=_,_=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=U(s,c,P),n===null?n=!1:(p(n,!0,w,c,s),c=_,N=_=null,n=c!==null)),n):!1}function Mg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Mg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=y(u),Mg(u,a)):y(u).scrollIntoView(t),s+=a?-1:1}};function $y(t,n){return t=y(t),bg(t,n),!1}function bg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Eg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var x=0,b=0;b<Ui.length;b++){var z=Ui[b];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(Ui[x++]=z)}Ui.length=x,c.observe(t)}),bg(t,n))}function tM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Ky(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Wh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wh(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function eM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function nM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function Tg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function jh(t){return t.data==="$?"||t.data==="$~"}function Zh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Kh=null;function Ag(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Rg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function aM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function sM(t){dg(function(){dg(function(n){return t(n)})})}function Cg(t,n,a){switch(n=Ko(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Dg(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Ve(t,n,s,null,Oy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),Ze(t)}function Qh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var yi=new Map,wg=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ma=Gt.d;Gt.d={f:rM,r:oM,D:lM,C:uM,L:cM,m:fM,X:dM,S:hM,M:pM};function rM(){var t=ma.f(),n=wu();return t||n}function oM(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?Nm(n):ma.r(t)}var Nr=typeof document>"u"?null:document;function Ug(t,n,a){var s=Nr;if(s&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),wg.has(u)||(wg.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Nn(n,"link",t),Le(n),s.head.appendChild(n)))}}function lM(t){ma.D(t),Ug("dns-prefetch",t,null)}function uM(t,n){ma.C(t,n),Ug("preconnect",t,n)}function cM(t,n,a){ma.L(t,n,a);var s=Nr;if(s&&t&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(t)+'"]';var c=u;switch(n){case"style":c=Lr(t);break;case"script":c=Or(t)}if(!(yi.has(c)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(Jo(c))||n==="script"&&s.querySelector($o(c))))){var x=s.createElement("link");Nn(x,"link",t),n==="style"&&(x[je]=!0,x.onload=x.onerror=function(){ea(x)}),Le(x),s.head.appendChild(x)}}}function fM(t,n){ma.m(t,n);var a=Nr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Or(t)}if(!yi.has(c)&&(t=I({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($o(c)))return}s=a.createElement("link"),Nn(s,"link",t),Le(s),a.head.appendChild(s)}}}function hM(t,n,a){ma.S(t,n,a);var s=Nr;if(s&&t){var u=Se(s).hoistableStyles,c=Lr(t);n=n||"default";var x=u.get(c);if(!x){var b={loading:0,preload:null};if(x=s.querySelector(Jo(c)))b.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&Jh(t,a);var z=x=s.createElement("link");Le(z),Nn(z,"link",t),z._p=new Promise(function(W,it){z.onload=W,z.onerror=it}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Iu(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(c,x)}}}function dM(t,n){ma.X(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,u=Or(t),c=s.get(u);c||(c=a.querySelector($o(u)),c||(t=I({src:t,async:!0},n),(n=yi.get(u))&&$h(t,n),c=a.createElement("script"),Le(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function pM(t,n){ma.M(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,u=Or(t),c=s.get(u);c||(c=a.querySelector($o(u)),c||(t=I({src:t,async:!0,type:"module"},n),(n=yi.get(u))&&$h(t,n),c=a.createElement("script"),Le(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Ng(t,n,a,s){var u=(u=Yt.current)?Qo(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Lr(a.href),n=Se(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Lr(a.href);var c=Se(u).hoistableStyles,x=c.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,x),(c=u.querySelector(Jo(t)))?c._p||(x.instance=c,x.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),mM(u,t,c,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Or(a),n=Se(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Lr(t){return'href="'+di(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function Lg(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function mM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=ea.bind(null,n),Nn(n,"link",a),Le(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Or(t){return'[src="'+di(t)+'"]'}function $o(t){return"script[async]"+t}function Og(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,Le(s),s;var u=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Le(s),Nn(s,"style",u),Iu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Lr(a.href);var c=t.querySelector(Jo(u));if(c)return n.state.loading|=4,n.instance=c,Le(c),c;s=Lg(a),(u=yi.get(u))&&Jh(s,u),c=(t.ownerDocument||t).createElement("link"),Le(c);var x=c;return x._p=new Promise(function(b,z){x.onload=b,x.onerror=z}),Nn(c,"link",s),n.state.loading|=4,Iu(c,a.precedence,t),n.instance=c;case"script":return c=Or(a.src),(u=t.querySelector($o(c)))?(n.instance=u,Le(u),u):(s=a,(u=yi.get(c))&&(s=I({},a),$h(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Le(u),Nn(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Iu(s,a.precedence,t));return n.instance}function Iu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,x=0;x<s.length;x++){var b=s[x];if(b.dataset.precedence===n)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function $h(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function Pg(t,n,a){if(Bu===null){var s=new Map,u=Bu=new Map;u.set(a,s)}else u=Bu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ue]||c[At]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var x=c.getAttribute(n)||"";x=t+x;var b=s.get(x);b?b.push(c):s.set(x,[c])}}return s}function td(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function xM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function zg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Ig(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Bg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Fg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Bg(n),t.suspenseyImages.push(n)),t=vM.bind(t),n.decode().then(t,t))}function gM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Lr(s.href),c=n.querySelector(Jo(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Le(c);return}c=n.ownerDocument||n,s=Lg(s),(u=yi.get(u))&&Jh(s,u),c=c.createElement("link"),Le(c);var x=c;x._p=new Promise(function(b,z){x.onload=b,x.onerror=z}),Nn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function _M(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*zy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Hg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,Hg(this)}function vM(){this.imgCount--,Hg(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(SM,t),Hu=null,tl.call(t))}function SM(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var s=a.get(null);else{a=new Map,Hu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var x=u[c];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),c=a.get(x)||s,c===s&&a.set(null,u),a.set(x,u),this.count++,s=tl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Pr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function yM(t,n,a,s,u,c,x,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gg(t,n,a,s,u,c,x,b,z,W,it,pt){return t=new yM(t,n,a,x,z,W,it,pt,b),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=mf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},vf(c),t}function Vg(t){return t?(t=or,t):or}function Xg(t,n,a,s,u,c){u=Vg(u),s.context===null?s.context=u:s.pendingContext=u,s=Ha(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ga(t,s,n),a!==null&&(Kn(a,t,n),Uo(a,t,n))}function kg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ed(t,n){kg(t,n),(t=t.alternate)&&kg(t,n)}function qg(t){if(t.tag===13||t.tag===31){var n=Ms(t,67108864);n!==null&&Kn(n,t,67108864),ed(t,67108864)}}function Yg(t){if(t.tag===13||t.tag===31){var n=ri();n=j(n);var a=Ms(t,n);a!==null&&Kn(a,t,n),ed(t,n)}}var zr=!0;function MM(t,n,a,s){var u=bt.T;bt.T=null;var c=Gt.p;try{Gt.p=2,nd(t,n,a,s)}finally{Gt.p=c,bt.T=u}}function bM(t,n,a,s){var u=bt.T;bt.T=null;var c=Gt.p;try{Gt.p=8,nd(t,n,a,s)}finally{Gt.p=c,bt.T=u}}function nd(t,n,a,s){if(zr){var u=id(s);if(u===null)Ih(t,n,s,Vu,a),jg(t,s);else if(TM(u,t,n,a,s))s.stopPropagation();else if(jg(t,s),n&4&&-1<EM.indexOf(t)){for(;u!==null;){var c=jt(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var x=hi(c.pendingLanes);if(x!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var z=1<<31-Bn(x);b.entanglements[1]|=z,x&=~z}ji(c),(ze&6)===0&&(Ru=F()+500,Wo(0))}}break;case 31:case 13:b=Ms(c,2),b!==null&&Kn(b,c,2),wu(),ed(c,2)}if(c=id(s),c===null&&Ih(t,n,s,Vu,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else Ih(t,n,s,null,a)}}function id(t){return t=Gc(t),ad(t)}var Vu=null;function ad(t){if(Vu=null,t=De(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function Wg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case Dt:return 2;case wt:return 8;case Et:case gt:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var sd=!1,$a=null,ts=null,es=null,el=new Map,nl=new Map,ns=[],EM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jg(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,a,s,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=jt(n),n!==null&&qg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function TM(t,n,a,s,u){switch(n){case"focusin":return $a=il($a,t,n,a,s,u),!0;case"dragenter":return ts=il(ts,t,n,a,s,u),!0;case"mouseover":return es=il(es,t,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return el.set(c,il(el.get(c)||null,t,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,nl.set(c,il(nl.get(c)||null,t,n,a,s,u)),!0}return!1}function Zg(t){var n=De(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,K(t.priority,function(){Yg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,K(t.priority,function(){Yg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=id(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Hc=s,a.target.dispatchEvent(s),Hc=null}else return n=jt(a),n!==null&&qg(n),t.blockedOn=a,!1;n.shift()}return!0}function Kg(t,n,a){Xu(t)&&a.delete(n)}function AM(){sd=!1,$a!==null&&Xu($a)&&($a=null),ts!==null&&Xu(ts)&&(ts=null),es!==null&&Xu(es)&&(es=null),el.forEach(Kg),nl.forEach(Kg)}function ku(t,n){t.blockedOn===n&&(t.blockedOn=null,sd||(sd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,AM)))}var qu=null;function Qg(t){qu!==t&&(qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qu===t&&(qu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(ad(s||a)===null)continue;break}var c=jt(a);c!==null&&(t.splice(n,3),n-=3,Hf(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Ir(t){function n(z){return ku(z,t)}$a!==null&&ku($a,t),ts!==null&&ku(ts,t),es!==null&&ku(es,t),el.forEach(n),nl.forEach(n);for(var a=0;a<ns.length;a++){var s=ns[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)Zg(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],x=u[Ot]||null;if(typeof c=="function")x||Qg(a);else if(x){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,x=c[Ot]||null)b=x.formAction;else if(ad(u)!==null)continue}else b=x.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),Qg(a)}}}function Jg(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function rd(t){this._internalRoot=t}Yu.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ri();Xg(a,s,t,n,null,null)},Yu.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Xg(t.current,2,null,t,null,null),wu(),n[It]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=lt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,t),a===0&&Zg(t)}};var $g=e.version;if($g!=="19.3.1")throw Error(r(527,$g,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var RM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{we=Wu.inject(RM),$e=Wu}catch{}}return al.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=Vm,c=Xm,x=km;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Gg(t,1,!1,null,null,a,s,null,u,c,x,Jg),t[It]=n.current,zh(t),new rd(n)},al.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",c=Vm,x=Xm,b=km,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Gg(t,1,!0,n,a??null,s,u,z,c,x,b,Jg),n.context=Vg(null),a=n.current,s=ri(),s=j(s),u=Ha(s),u.callback=null,Ga(a,u,s),a=s,n.current.lanes=a,vs(n,a),ji(n),t[It]=n.current,zh(t),new Yu(n)},al.version="19.3.1",al}var o_;function zM(){if(o_)return ld.exports;o_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ld.exports=PM(),ld.exports}var IM=zM();const l_=o=>{let e;const i=new Set,r=(m,v)=>{const p=typeof m=="function"?m(e):m;if(!Object.is(p,e)){const S=e;e=v??(typeof p!="object"||p===null)?p:Object.assign({},e,p),i.forEach(M=>M(e,S))}},l=()=>e,d={setState:r,getState:l,getInitialState:()=>g,subscribe:m=>(i.add(m),()=>i.delete(m))},g=e=o(r,l,d);return d},BM=(o=>o?l_(o):l_),FM=o=>o;function HM(o,e=FM){const i=mt.useSyncExternalStore(o.subscribe,mt.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return mt.useDebugValue(i),i}const u_=o=>{const e=BM(o),i=r=>HM(e,r);return Object.assign(i,e),i},GM=(o=>o?u_(o):u_),$r=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),VM={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...$r("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...$r("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...$r("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},pv="jkai020.studio.v1";function XM(){try{const o=JSON.parse(localStorage.getItem(pv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(VM)}const kM=GM(o=>({project:XM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(pv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const zp="181",to={ROTATE:0,DOLLY:1,PAN:2},Jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qM=0,c_=1,YM=2,mv=1,WM=2,Ma=3,ms=0,$n=1,ba=2,Aa=0,eo=1,f_=2,h_=3,d_=4,jM=5,Ys=100,ZM=101,KM=102,QM=103,JM=104,$M=200,tb=201,eb=202,nb=203,qd=204,Yd=205,ib=206,ab=207,sb=208,rb=209,ob=210,lb=211,ub=212,cb=213,fb=214,Wd=0,jd=1,Zd=2,io=3,Kd=4,Qd=5,Jd=6,$d=7,xv=0,hb=1,db=2,ps=0,pb=1,mb=2,xb=3,gb=4,_b=5,vb=6,Sb=7,gv=300,ao=301,so=302,tp=303,ep=304,Uc=306,np=1e3,Ea=1001,ip=1002,ci=1003,yb=1004,ju=1005,Ti=1006,hd=1007,js=1008,Ji=1009,_v=1010,vv=1011,pl=1012,Ip=1013,Zs=1014,Ta=1015,lo=1016,Bp=1017,Fp=1018,ml=1020,Sv=35902,yv=35899,Mv=1021,bv=1022,zi=1023,xl=1026,gl=1027,Ev=1028,Hp=1029,Gp=1030,Vp=1031,Xp=1033,_c=33776,vc=33777,Sc=33778,yc=33779,ap=35840,sp=35841,rp=35842,op=35843,lp=36196,up=37492,cp=37496,fp=37808,hp=37809,dp=37810,pp=37811,mp=37812,xp=37813,gp=37814,_p=37815,vp=37816,Sp=37817,yp=37818,Mp=37819,bp=37820,Ep=37821,Tp=36492,Ap=36494,Rp=36495,Cp=36283,Dp=36284,wp=36285,Up=36286,Mb=3200,bb=3201,Tv=0,Eb=1,fs="",bi="srgb",ro="srgb-linear",Ec="linear",qe="srgb",Br=7680,p_=519,Tb=512,Ab=513,Rb=514,Av=515,Cb=516,Db=517,wb=518,Ub=519,m_=35044,x_="300 es",Ki=2e3,Tc=2001;function Rv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ac(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Nb(){const o=Ac("canvas");return o.style.display="block",o}const g_={};function __(...o){const e="THREE."+o.shift();console.log(e,...o)}function fe(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function _l(...o){const e=o.join(" ");e in g_||(g_[e]=!0,fe(...o))}function Lb(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class Js{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mc=Math.PI/180,Np=180/Math.PI;function vl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[r&255]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function Ob(o,e){return(o%e+e)%e}function dd(o,e,i){return(1-i)*o+i*e}function sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Pb={DEG2RAD:Mc};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ks{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let g=r[l+0],m=r[l+1],v=r[l+2],p=r[l+3],S=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(p!==A||g!==S||m!==M||v!==T){let y=g*S+m*M+v*T+p*A;y<0&&(S=-S,M=-M,T=-T,A=-A,y=-y);let _=1-d;if(y<.9995){const N=Math.acos(y),L=Math.sin(N);_=Math.sin(_*N)/L,d=Math.sin(d*N)/L,g=g*_+S*d,m=m*_+M*d,v=v*_+T*d,p=p*_+A*d}else{g=g*_+S*d,m=m*_+M*d,v=v*_+T*d,p=p*_+A*d;const N=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=N,m*=N,v*=N,p*=N}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],g=r[l+1],m=r[l+2],v=r[l+3],p=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*p+g*M-m*S,e[i+1]=g*T+v*S+m*p-d*M,e[i+2]=m*T+v*M+d*S-g*p,e[i+3]=v*T-d*p-g*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(r/2),v=d(l/2),p=d(f/2),S=g(r/2),M=g(l/2),T=g(f/2);switch(h){case"XYZ":this._x=S*v*p+m*M*T,this._y=m*M*p-S*v*T,this._z=m*v*T+S*M*p,this._w=m*v*p-S*M*T;break;case"YXZ":this._x=S*v*p+m*M*T,this._y=m*M*p-S*v*T,this._z=m*v*T-S*M*p,this._w=m*v*p+S*M*T;break;case"ZXY":this._x=S*v*p-m*M*T,this._y=m*M*p+S*v*T,this._z=m*v*T+S*M*p,this._w=m*v*p-S*M*T;break;case"ZYX":this._x=S*v*p-m*M*T,this._y=m*M*p+S*v*T,this._z=m*v*T-S*M*p,this._w=m*v*p+S*M*T;break;case"YZX":this._x=S*v*p+m*M*T,this._y=m*M*p+S*v*T,this._z=m*v*T-S*M*p,this._w=m*v*p-S*M*T;break;case"XZY":this._x=S*v*p-m*M*T,this._y=m*M*p-S*v*T,this._z=m*v*T+S*M*p,this._w=m*v*p+S*M*T;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],g=i[9],m=i[2],v=i[6],p=i[10],S=r+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-m)*M,this._z=(h-l)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(v-g)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-m)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-l)/M,this._x=(f+m)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,g=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+l*m-f*g,this._y=l*v+h*g+f*d-r*m,this._z=f*v+h*m+r*g-l*d,this._w=h*v-r*d-l*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,l=-l,f=-f,h=-h,d=-d);let g=1-i;if(d<.9995){const m=Math.acos(d),v=Math.sin(m);g=Math.sin(g*m)/v,i=Math.sin(i*m)/v,this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(v_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(v_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*l-d*r),v=2*(d*i-f*l),p=2*(f*r-h*i);return this.x=i+g*m+h*p-d*v,this.y=r+g*v+d*m-f*p,this.z=l+g*p+f*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-f*d,this.y=f*h-r*g,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pd.copy(this).projectOnVector(e),this.sub(pd)}reflect(e){return this.sub(pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new at,v_=new Ks;class xe{constructor(e,i,r,l,f,h,d,g,m){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,g,m)}set(e,i,r,l,f,h,d,g,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],g=r[6],m=r[1],v=r[4],p=r[7],S=r[2],M=r[5],T=r[8],A=l[0],y=l[3],_=l[6],N=l[1],L=l[4],w=l[7],P=l[2],U=l[5],I=l[8];return f[0]=h*A+d*N+g*P,f[3]=h*y+d*L+g*U,f[6]=h*_+d*w+g*I,f[1]=m*A+v*N+p*P,f[4]=m*y+v*L+p*U,f[7]=m*_+v*w+p*I,f[2]=S*A+M*N+T*P,f[5]=S*y+M*L+T*U,f[8]=S*_+M*w+T*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-r*f*v+r*d*g+l*f*m-l*h*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=v*h-d*m,S=d*g-v*f,M=m*f-h*g,T=i*p+r*S+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=p*A,e[1]=(l*m-v*r)*A,e[2]=(d*r-l*h)*A,e[3]=S*A,e[4]=(v*i-l*g)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(r*g-m*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const g=Math.cos(f),m=Math.sin(f);return this.set(r*g,r*m,-r*(g*h+m*d)+h+e,-l*m,l*g,-l*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(md.makeScale(e,i)),this}rotate(e){return this.premultiply(md.makeRotation(-e)),this}translate(e,i){return this.premultiply(md.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const md=new xe,S_=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y_=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zb(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===qe&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qe&&(l.r=no(l.r),l.g=no(l.g),l.b=no(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===fs?Ec:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return _l("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return _l("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ro]:{primaries:e,whitePoint:r,transfer:Ec,toXYZ:S_,fromXYZ:y_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:S_,fromXYZ:y_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),o}const Oe=zb();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fr;class Ib{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Fr===void 0&&(Fr=Ac("canvas")),Fr.width=e.width,Fr.height=e.height;const l=Fr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Fr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ac("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bb=0;class kp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(xd(l[h].image)):f.push(xd(l[h]))}else f=xd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Ib.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let Fb=0;const gd=new at;class kn extends Js{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,r=Ea,l=Ea,f=Ti,h=js,d=zi,g=Ji,m=kn.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=vl(),this.name="",this.source=new kp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case np:e.x=e.x-Math.floor(e.x);break;case Ea:e.x=e.x<0?0:1;break;case ip:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case np:e.y=e.y-Math.floor(e.y);break;case Ea:e.y=e.y<0?0:1;break;case ip:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=gv;kn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const g=e.elements,m=g[0],v=g[4],p=g[8],S=g[1],M=g[5],T=g[9],A=g[2],y=g[6],_=g[10];if(Math.abs(v-S)<.01&&Math.abs(p-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(p+A)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,w=(M+1)/2,P=(_+1)/2,U=(v+S)/4,I=(p+A)/4,X=(T+y)/4;return L>w&&L>P?L<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(L),l=U/r,f=I/r):w>P?w<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(w),r=U/l,f=X/l):P<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(P),r=I/f,l=X/f),this.set(r,l,f,i),this}let N=Math.sqrt((y-T)*(y-T)+(p-A)*(p-A)+(S-v)*(S-v));return Math.abs(N)<.001&&(N=1),this.x=(y-T)/N,this.y=(p-A)/N,this.z=(S-v)/N,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hb extends Js{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:r.depth},f=new kn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new kp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends Hb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Cv extends kn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gb extends kn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ni):Ni.fromBufferAttribute(f,h),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zu.copy(r.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),Ku.subVectors(this.max,rl),Hr.subVectors(e.a,rl),Gr.subVectors(e.b,rl),Vr.subVectors(e.c,rl),as.subVectors(Gr,Hr),ss.subVectors(Vr,Gr),Hs.subVectors(Hr,Vr);let i=[0,-as.z,as.y,0,-ss.z,ss.y,0,-Hs.z,Hs.y,as.z,0,-as.x,ss.z,0,-ss.x,Hs.z,0,-Hs.x,-as.y,as.x,0,-ss.y,ss.x,0,-Hs.y,Hs.x,0];return!_d(i,Hr,Gr,Vr,Ku)||(i=[1,0,0,0,1,0,0,0,1],!_d(i,Hr,Gr,Vr,Ku))?!1:(Qu.crossVectors(as,ss),i=[Qu.x,Qu.y,Qu.z],_d(i,Hr,Gr,Vr,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xa=[new at,new at,new at,new at,new at,new at,new at,new at],Ni=new at,Zu=new Sl,Hr=new at,Gr=new at,Vr=new at,as=new at,ss=new at,Hs=new at,rl=new at,Ku=new at,Qu=new at,Gs=new at;function _d(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Gs.fromArray(o,f);const d=l.x*Math.abs(Gs.x)+l.y*Math.abs(Gs.y)+l.z*Math.abs(Gs.z),g=e.dot(Gs),m=i.dot(Gs),v=r.dot(Gs);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>d)return!1}return!0}const Vb=new Sl,ol=new at,vd=new at;class Nc{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Vb.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ol.subVectors(e,this.center);const i=ol.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ol,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ol.copy(e.center).add(vd)),this.expandByPoint(ol.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ga=new at,Sd=new at,Ju=new at,rs=new at,yd=new at,$u=new at,Md=new at;class qp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Sd.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),rs.copy(this.origin).sub(Sd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=rs.dot(this.direction),g=-rs.dot(Ju),m=rs.lengthSq(),v=Math.abs(1-h*h);let p,S,M,T;if(v>0)if(p=h*g-d,S=h*d-g,T=f*v,p>=0)if(S>=-T)if(S<=T){const A=1/v;p*=A,S*=A,M=p*(p+h*S+2*d)+S*(h*p+S+2*g)+m}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S<=-T?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m):S<=T?(p=0,S=Math.min(Math.max(-f,-g),f),M=S*(S+2*g)+m):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Sd).addScaledVector(Ju,S),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const r=ga.dot(this.direction),l=ga.dot(ga)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,l=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,l=(e.min.x-S.x)*m),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-S.z)*p,g=(e.max.z-S.z)*p):(d=(e.max.z-S.z)*p,g=(e.min.z-S.z)*p),r>g||d>l)||((d>r||r!==r)&&(r=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,r,l,f){yd.subVectors(i,e),$u.subVectors(r,e),Md.crossVectors(yd,$u);let h=this.direction.dot(Md),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;rs.subVectors(this.origin,e);const g=d*this.direction.dot($u.crossVectors(rs,$u));if(g<0)return null;const m=d*this.direction.dot(yd.cross(rs));if(m<0||g+m>h)return null;const v=-d*rs.dot(Md);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,i,r,l,f,h,d,g,m,v,p,S,M,T,A,y){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,g,m,v,p,S,M,T,A,y)}set(e,i,r,l,f,h,d,g,m,v,p,S,M,T,A,y){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=f,_[5]=h,_[9]=d,_[13]=g,_[2]=m,_[6]=v,_[10]=p,_[14]=S,_[3]=M,_[7]=T,_[11]=A,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Xr.setFromMatrixColumn(e,0).length(),f=1/Xr.setFromMatrixColumn(e,1).length(),h=1/Xr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(l),m=Math.sin(l),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*p,T=d*v,A=d*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=M+T*m,i[5]=S-A*m,i[9]=-d*g,i[2]=A-S*m,i[6]=T+M*m,i[10]=h*g}else if(e.order==="YXZ"){const S=g*v,M=g*p,T=m*v,A=m*p;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*m,i[1]=h*p,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*v,M=g*p,T=m*v,A=m*p;i[0]=S-A*d,i[4]=-h*p,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*v,M=h*p,T=d*v,A=d*p;i[0]=g*v,i[4]=T*m-M,i[8]=S*m+A,i[1]=g*p,i[5]=A*m+S,i[9]=M*m-T,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,M=h*m,T=d*g,A=d*m;i[0]=g*v,i[4]=A-S*p,i[8]=T*p+M,i[1]=p,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=M*p+T,i[10]=S-A*p}else if(e.order==="XZY"){const S=h*g,M=h*m,T=d*g,A=d*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=S*p+A,i[5]=h*v,i[9]=M*p-T,i[2]=T*p-M,i[6]=d*v,i[10]=A*p+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xb,e,kb)}lookAt(e,i,r){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),os.crossVectors(r,li),os.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),os.crossVectors(r,li)),os.normalize(),tc.crossVectors(li,os),l[0]=os.x,l[4]=tc.x,l[8]=li.x,l[1]=os.y,l[5]=tc.y,l[9]=li.y,l[2]=os.z,l[6]=tc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],g=r[8],m=r[12],v=r[1],p=r[5],S=r[9],M=r[13],T=r[2],A=r[6],y=r[10],_=r[14],N=r[3],L=r[7],w=r[11],P=r[15],U=l[0],I=l[4],X=l[8],D=l[12],R=l[1],V=l[5],Z=l[9],st=l[13],ft=l[2],ut=l[6],Y=l[10],ot=l[14],Q=l[3],_t=l[7],vt=l[11],qt=l[15];return f[0]=h*U+d*R+g*ft+m*Q,f[4]=h*I+d*V+g*ut+m*_t,f[8]=h*X+d*Z+g*Y+m*vt,f[12]=h*D+d*st+g*ot+m*qt,f[1]=v*U+p*R+S*ft+M*Q,f[5]=v*I+p*V+S*ut+M*_t,f[9]=v*X+p*Z+S*Y+M*vt,f[13]=v*D+p*st+S*ot+M*qt,f[2]=T*U+A*R+y*ft+_*Q,f[6]=T*I+A*V+y*ut+_*_t,f[10]=T*X+A*Z+y*Y+_*vt,f[14]=T*D+A*st+y*ot+_*qt,f[3]=N*U+L*R+w*ft+P*Q,f[7]=N*I+L*V+w*ut+P*_t,f[11]=N*X+L*Z+w*Y+P*vt,f[15]=N*D+L*st+w*ot+P*qt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],g=e[9],m=e[13],v=e[2],p=e[6],S=e[10],M=e[14],T=e[3],A=e[7],y=e[11],_=e[15];return T*(+f*g*p-l*m*p-f*d*S+r*m*S+l*d*M-r*g*M)+A*(+i*g*M-i*m*S+f*h*S-l*h*M+l*m*v-f*g*v)+y*(+i*m*p-i*d*M-f*h*p+r*h*M+f*d*v-r*m*v)+_*(-l*d*v-i*g*p+i*d*S+l*h*p-r*h*S+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=e[9],S=e[10],M=e[11],T=e[12],A=e[13],y=e[14],_=e[15],N=p*y*m-A*S*m+A*g*M-d*y*M-p*g*_+d*S*_,L=T*S*m-v*y*m-T*g*M+h*y*M+v*g*_-h*S*_,w=v*A*m-T*p*m+T*d*M-h*A*M-v*d*_+h*p*_,P=T*p*g-v*A*g-T*d*S+h*A*S+v*d*y-h*p*y,U=i*N+r*L+l*w+f*P;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/U;return e[0]=N*I,e[1]=(A*S*f-p*y*f-A*l*M+r*y*M+p*l*_-r*S*_)*I,e[2]=(d*y*f-A*g*f+A*l*m-r*y*m-d*l*_+r*g*_)*I,e[3]=(p*g*f-d*S*f-p*l*m+r*S*m+d*l*M-r*g*M)*I,e[4]=L*I,e[5]=(v*y*f-T*S*f+T*l*M-i*y*M-v*l*_+i*S*_)*I,e[6]=(T*g*f-h*y*f-T*l*m+i*y*m+h*l*_-i*g*_)*I,e[7]=(h*S*f-v*g*f+v*l*m-i*S*m-h*l*M+i*g*M)*I,e[8]=w*I,e[9]=(T*p*f-v*A*f-T*r*M+i*A*M+v*r*_-i*p*_)*I,e[10]=(h*A*f-T*d*f+T*r*m-i*A*m-h*r*_+i*d*_)*I,e[11]=(v*d*f-h*p*f-v*r*m+i*p*m+h*r*M-i*d*M)*I,e[12]=P*I,e[13]=(v*A*l-T*p*l+T*r*S-i*A*S-v*r*y+i*p*y)*I,e[14]=(T*d*l-h*A*l-T*r*g+i*A*g+h*r*y-i*d*y)*I,e[15]=(h*p*l-v*d*l+v*r*g-i*p*g-h*r*S+i*d*S)*I,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,g=e.z,m=f*h,v=f*d;return this.set(m*h+r,m*d-l*g,m*g+l*d,0,m*d+l*g,v*d+r,v*g-l*h,0,m*g-l*d,v*g+l*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,m=f+f,v=h+h,p=d+d,S=f*m,M=f*v,T=f*p,A=h*v,y=h*p,_=d*p,N=g*m,L=g*v,w=g*p,P=r.x,U=r.y,I=r.z;return l[0]=(1-(A+_))*P,l[1]=(M+w)*P,l[2]=(T-L)*P,l[3]=0,l[4]=(M-w)*U,l[5]=(1-(S+_))*U,l[6]=(y+N)*U,l[7]=0,l[8]=(T+L)*I,l[9]=(y-N)*I,l[10]=(1-(S+A))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=Xr.set(l[0],l[1],l[2]).length();const h=Xr.set(l[4],l[5],l[6]).length(),d=Xr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Li.copy(this);const m=1/f,v=1/h,p=1/d;return Li.elements[0]*=m,Li.elements[1]*=m,Li.elements[2]*=m,Li.elements[4]*=v,Li.elements[5]*=v,Li.elements[6]*=v,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,i.setFromRotationMatrix(Li),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=Ki,g=!1){const m=this.elements,v=2*f/(i-e),p=2*f/(r-l),S=(i+e)/(i-e),M=(r+l)/(r-l);let T,A;if(g)T=f/(h-f),A=h*f/(h-f);else if(d===Ki)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Tc)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=Ki,g=!1){const m=this.elements,v=2/(i-e),p=2/(r-l),S=-(i+e)/(i-e),M=-(r+l)/(r-l);let T,A;if(g)T=1/(h-f),A=h/(h-f);else if(d===Ki)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Tc)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Xr=new at,Li=new rn,Xb=new at(0,0,0),kb=new at(1,1,1),os=new at,tc=new at,li=new at,M_=new rn,b_=new Ks;class $i{constructor(e=0,i=0,r=0,l=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],g=l[1],m=l[5],v=l[9],p=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return M_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(M_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return b_.setFromEuler(this),this.setFromQuaternion(b_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Dv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qb=0;const E_=new at,kr=new Ks,_a=new rn,ec=new at,ll=new at,Yb=new at,Wb=new Ks,T_=new at(1,0,0),A_=new at(0,1,0),R_=new at(0,0,1),C_={type:"added"},jb={type:"removed"},qr={type:"childadded",child:null},bd={type:"childremoved",child:null};class An extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new at,i=new $i,r=new Ks,l=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new rn},normalMatrix:{value:new xe}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(T_,e)}rotateY(e){return this.rotateOnAxis(A_,e)}rotateZ(e){return this.rotateOnAxis(R_,e)}translateOnAxis(e,i){return E_.copy(e).applyQuaternion(this.quaternion),this.position.add(E_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(T_,e)}translateY(e){return this.translateOnAxis(A_,e)}translateZ(e){return this.translateOnAxis(R_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ec.copy(e):ec.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(ll,ec,this.up):_a.lookAt(ec,ll,this.up),this.quaternion.setFromRotationMatrix(_a),l&&(_a.extractRotation(l.matrixWorld),kr.setFromRotationMatrix(_a),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(C_),qr.child=e,this.dispatchEvent(qr),qr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(jb),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(C_),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,Yb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,Wb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(f(e.materials,this.material[g]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),v=h(e.images),p=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const g=[];for(const m in d){const v=d[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}An.DEFAULT_UP=new at(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new at,va=new at,Ed=new at,Sa=new at,Yr=new at,Wr=new at,D_=new at,Td=new at,Ad=new at,Rd=new at,Cd=new sn,Dd=new sn,wd=new sn;class Pi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Oi.subVectors(e,i),l.cross(Oi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Oi.subVectors(l,i),va.subVectors(r,i),Ed.subVectors(e,i);const h=Oi.dot(Oi),d=Oi.dot(va),g=Oi.dot(Ed),m=va.dot(va),v=va.dot(Ed),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(m*g-d*v)*S,T=(h*v-d*g)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,r,l,f,h,d,g){return this.getBarycoord(e,i,r,l,Sa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Sa.x),g.addScaledVector(h,Sa.y),g.addScaledVector(d,Sa.z),g)}static getInterpolatedAttribute(e,i,r,l,f,h){return Cd.setScalar(0),Dd.setScalar(0),wd.setScalar(0),Cd.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,r),wd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Cd,f.x),h.addScaledVector(Dd,f.y),h.addScaledVector(wd,f.z),h}static isFrontFacing(e,i,r,l){return Oi.subVectors(r,i),va.subVectors(e,i),Oi.cross(va).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Oi.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Pi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Yr.subVectors(l,r),Wr.subVectors(f,r),Td.subVectors(e,r);const g=Yr.dot(Td),m=Wr.dot(Td);if(g<=0&&m<=0)return i.copy(r);Ad.subVectors(e,l);const v=Yr.dot(Ad),p=Wr.dot(Ad);if(v>=0&&p<=v)return i.copy(l);const S=g*p-v*m;if(S<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(Yr,h);Rd.subVectors(e,f);const M=Yr.dot(Rd),T=Wr.dot(Rd);if(T>=0&&M<=T)return i.copy(f);const A=M*m-g*T;if(A<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(Wr,d);const y=v*T-M*p;if(y<=0&&p-v>=0&&M-T>=0)return D_.subVectors(f,l),d=(p-v)/(p-v+(M-T)),i.copy(l).addScaledVector(D_,d);const _=1/(y+A+S);return h=A*_,d=S*_,i.copy(r).addScaledVector(Yr,h).addScaledVector(Wr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Ud(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Oe.workingColorSpace){if(e=Ob(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Ud(h,f,e+1/3),this.g=Ud(h,f,e),this.b=Ud(h,f,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=bi){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bi){const r=wv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return Oe.workingToColorSpace(In.copy(this),e),Math.round(Ee(In.r*255,0,255))*65536+Math.round(Ee(In.g*255,0,255))*256+Math.round(Ee(In.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(In.copy(this),i);const r=In.r,l=In.g,f=In.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let g,m;const v=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=v<=.5?p/(h+d):p/(2-h-d),h){case r:g=(l-f)/p+(l<f?6:0);break;case l:g=(f-r)/p+2;break;case f:g=(r-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=bi){Oe.workingToColorSpace(In.copy(this),e);const i=In.r,r=In.g,l=In.b;return e!==bi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+i,ls.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ls),e.getHSL(nc);const r=dd(ls.h,nc.h,i),l=dd(ls.s,nc.s,i),f=dd(ls.l,nc.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Ce;Ce.NAMES=wv;let Zb=0;class uo extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=eo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Yd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(r.blending=this.blending),this.side!==ms&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==qd&&(r.blendSrc=this.blendSrc),this.blendDst!==Yd&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Uv extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=xv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new at,ic=new de;let Kb=0;class Qi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=m_,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=sl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array),f=Qn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==m_&&(e.usage=this.usage),e}}class Nv extends Qi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Lv extends Qi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class xn extends Qi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let Qb=0;const Mi=new rn,Nd=new An,jr=new at,ui=new Sl,ul=new Sl,Tn=new at;class fi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?Lv:Nv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new xe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,r){return Mi.makeTranslation(e,i,r),this.applyMatrix4(Mi),this}scale(e,i,r){return Mi.makeScale(e,i,r),this.applyMatrix4(Mi),this}lookAt(e){return Nd.lookAt(e),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new xn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];ul.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,ul.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,ul.max),ui.expandByPoint(Tn)):(ui.expandByPoint(ul.min),ui.expandByPoint(ul.max))}ui.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)Tn.fromBufferAttribute(d,m),g&&(jr.fromBufferAttribute(e,m),Tn.add(jr)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let X=0;X<r.count;X++)d[X]=new at,g[X]=new at;const m=new at,v=new at,p=new at,S=new de,M=new de,T=new de,A=new at,y=new at;function _(X,D,R){m.fromBufferAttribute(r,X),v.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),S.fromBufferAttribute(f,X),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,R),v.sub(m),p.sub(m),M.sub(S),T.sub(S);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(V),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(V),d[X].add(A),d[D].add(A),d[R].add(A),g[X].add(y),g[D].add(y),g[R].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let X=0,D=N.length;X<D;++X){const R=N[X],V=R.start,Z=R.count;for(let st=V,ft=V+Z;st<ft;st+=3)_(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const L=new at,w=new at,P=new at,U=new at;function I(X){P.fromBufferAttribute(l,X),U.copy(P);const D=d[X];L.copy(D),L.sub(P.multiplyScalar(P.dot(D))).normalize(),w.crossVectors(U,D);const V=w.dot(g[X])<0?-1:1;h.setXYZW(X,L.x,L.y,L.z,V)}for(let X=0,D=N.length;X<D;++X){const R=N[X],V=R.start,Z=R.count;for(let st=V,ft=V+Z;st<ft;st+=3)I(e.getX(st+0)),I(e.getX(st+1)),I(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const l=new at,f=new at,h=new at,d=new at,g=new at,m=new at,v=new at,p=new at;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),v.subVectors(h,f),p.subVectors(l,f),v.cross(p),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,A),m.fromBufferAttribute(r,y),d.add(v),g.add(v),m.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,g.x,g.y,g.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),p.subVectors(l,f),v.cross(p),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,g){const m=d.array,v=d.itemSize,p=d.normalized,S=new m.constructor(g.length*v);let M=0,T=0;for(let A=0,y=g.length;A<y;A++){d.isInterleavedBufferAttribute?M=g[A]*d.data.stride+d.offset:M=g[A]*v;for(let _=0;_<v;_++)S[T++]=m[M++]}return new Qi(S,v,p)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fi,r=this.index.array,l=this.attributes;for(const d in l){const g=l[d],m=e(g,r);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const g=[],m=f[d];for(let v=0,p=m.length;v<p;v++){const S=m[v],M=e(S,r);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,S=m.length;p<S;p++){const M=m[p];v.push(M.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let S=0,M=p.length;S<M;S++)v.push(p[S].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const w_=new rn,Vs=new qp,ac=new Nc,U_=new at,sc=new at,rc=new at,oc=new at,Ld=new at,lc=new at,N_=new at,uc=new at;class Ca extends An{constructor(e=new fi,i=new Uv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){lc.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=d[g],p=f[g];v!==0&&(Ld.fromBufferAttribute(p,e),h?lc.addScaledVector(Ld,v):lc.addScaledVector(Ld.sub(i),v))}i.add(lc)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(f),Vs.copy(e.ray).recast(e.near),!(ac.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ac,U_)===null||Vs.origin.distanceToSquared(U_)>(e.far-e.near)**2))&&(w_.copy(f).invert(),Vs.copy(e.ray).applyMatrix4(w_),!(r.boundingBox!==null&&Vs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Vs)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],N=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let w=N,P=L;w<P;w+=3){const U=d.getX(w),I=d.getX(w+1),X=d.getX(w+2);l=cc(this,_,e,r,m,v,p,U,I,X),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=T,_=A;y<_;y+=3){const N=d.getX(y),L=d.getX(y+1),w=d.getX(y+2);l=cc(this,h,e,r,m,v,p,N,L,w),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],N=Math.max(y.start,M.start),L=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let w=N,P=L;w<P;w+=3){const U=w,I=w+1,X=w+2;l=cc(this,_,e,r,m,v,p,U,I,X),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(g.count,M.start+M.count);for(let y=T,_=A;y<_;y+=3){const N=y,L=y+1,w=y+2;l=cc(this,h,e,r,m,v,p,N,L,w),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function Jb(o,e,i,r,l,f,h,d){let g;if(e.side===$n?g=r.intersectTriangle(h,f,l,!0,d):g=r.intersectTriangle(l,f,h,e.side===ms,d),g===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(uc);return m<i.near||m>i.far?null:{distance:m,point:uc.clone(),object:o}}function cc(o,e,i,r,l,f,h,d,g,m){o.getVertexPosition(d,sc),o.getVertexPosition(g,rc),o.getVertexPosition(m,oc);const v=Jb(o,e,i,r,sc,rc,oc,N_);if(v){const p=new at;Pi.getBarycoord(N_,sc,rc,oc,p),l&&(v.uv=Pi.getInterpolatedAttribute(l,d,g,m,p,new de)),f&&(v.uv1=Pi.getInterpolatedAttribute(f,d,g,m,p,new de)),h&&(v.normal=Pi.getInterpolatedAttribute(h,d,g,m,p,new at),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:g,c:m,normal:new at,materialIndex:0};Pi.getNormal(sc,rc,oc,S.normal),v.face=S,v.barycoord=p}return v}class co extends fi{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const g=[],m=[],v=[],p=[];let S=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(g),this.setAttribute("position",new xn(m,3)),this.setAttribute("normal",new xn(v,3)),this.setAttribute("uv",new xn(p,2));function T(A,y,_,N,L,w,P,U,I,X,D){const R=w/I,V=P/X,Z=w/2,st=P/2,ft=U/2,ut=I+1,Y=X+1;let ot=0,Q=0;const _t=new at;for(let vt=0;vt<Y;vt++){const qt=vt*V-st;for(let he=0;he<ut;he++){const Te=he*R-Z;_t[A]=Te*N,_t[y]=qt*L,_t[_]=ft,m.push(_t.x,_t.y,_t.z),_t[A]=0,_t[y]=0,_t[_]=U>0?1:-1,v.push(_t.x,_t.y,_t.z),p.push(he/I),p.push(1-vt/X),ot+=1}}for(let vt=0;vt<X;vt++)for(let qt=0;qt<I;qt++){const he=S+qt+ut*vt,Te=S+qt+ut*(vt+1),B=S+(qt+1)+ut*(vt+1),ht=S+(qt+1)+ut*vt;g.push(he,Te,ht),g.push(Te,B,ht),Q+=6}d.addGroup(M,Q,D),M+=Q,S+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=oo(o[i]);for(const l in r)e[l]=r[l]}return e}function $b(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ov(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const tE={clone:oo,merge:Xn};var eE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Da extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eE,this.fragmentShader=nE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=$b(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Pv extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new at,L_=new de,O_=new de;class Ei extends Pv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Np*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Np*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,L_,O_),i.subVectors(O_,L_)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Mc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;f+=h.offsetX*l/g,i-=h.offsetY*r/m,l*=h.width/g,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Zr=-90,Kr=1;class iE extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ei(Zr,Kr,e,i);l.layers=this.layers,this.add(l);const f=new Ei(Zr,Kr,e,i);f.layers=this.layers,this.add(f);const h=new Ei(Zr,Kr,e,i);h.layers=this.layers,this.add(h);const d=new Ei(Zr,Kr,e,i);d.layers=this.layers,this.add(d);const g=new Ei(Zr,Kr,e,i);g.layers=this.layers,this.add(g);const m=new Ei(Zr,Kr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,g]=i;for(const m of i)this.remove(m);if(e===Ki)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Tc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,m,v]=this.children,p=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(p,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class zv extends kn{constructor(e=[],i=ao,r,l,f,h,d,g,m,v){super(e,i,r,l,f,h,d,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aE extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new zv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new co(5,5,5),f=new Da({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:$n,blending:Aa});f.uniforms.tEquirect.value=i;const h=new Ca(l,f),d=i.minFilter;return i.minFilter===js&&(i.minFilter=Ti),new iE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class hl extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sE={type:"move"};class Od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),_=this._getHandJoint(m,A);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=v.position.distanceTo(p.position),M=.02,T=.005;m.inputState.pinching&&S>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new hl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class rE extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class oE extends kn{constructor(e=null,i=1,r=1,l,f,h,d,g,m=ci,v=ci,p,S){super(null,h,d,g,m,v,l,f,p,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pd=new at,lE=new at,uE=new xe;class cs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Pd.subVectors(r,i).cross(lE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Pd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||uE.getNormalMatrix(e),l=this.coplanarPoint(Pd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new Nc,cE=new de(.5,.5),fc=new at;class Yp{constructor(e=new cs,i=new cs,r=new cs,l=new cs,f=new cs,h=new cs){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ki,r=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],m=f[3],v=f[4],p=f[5],S=f[6],M=f[7],T=f[8],A=f[9],y=f[10],_=f[11],N=f[12],L=f[13],w=f[14],P=f[15];if(l[0].setComponents(m-h,M-v,_-T,P-N).normalize(),l[1].setComponents(m+h,M+v,_+T,P+N).normalize(),l[2].setComponents(m+d,M+p,_+A,P+L).normalize(),l[3].setComponents(m-d,M-p,_-A,P-L).normalize(),r)l[4].setComponents(g,S,y,w).normalize(),l[5].setComponents(m-g,M-S,_-y,P-w).normalize();else if(l[4].setComponents(m-g,M-S,_-y,P-w).normalize(),i===Ki)l[5].setComponents(m+g,M+S,_+y,P+w).normalize();else if(i===Tc)l[5].setComponents(g,S,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);const i=cE.distanceTo(e.center);return Xs.radius=.7071067811865476+i,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(fc.x=l.normal.x>0?e.max.x:e.min.x,fc.y=l.normal.y>0?e.max.y:e.min.y,fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Iv extends uo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rc=new at,Cc=new at,P_=new rn,cl=new qp,hc=new Nc,zd=new at,z_=new at;class fE extends An{constructor(e=new fi,i=new Iv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Rc.fromBufferAttribute(i,l-1),Cc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new xn(r,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(l),hc.radius+=f,e.ray.intersectsSphere(hc)===!1)return;P_.copy(l).invert(),cl.copy(e.ray).applyMatrix4(P_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=m){const _=v.getX(A),N=v.getX(A+1),L=dc(this,e,cl,g,_,N,A);L&&i.push(L)}if(this.isLineLoop){const A=v.getX(T-1),y=v.getX(M),_=dc(this,e,cl,g,A,y,T-1);_&&i.push(_)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=m){const _=dc(this,e,cl,g,A,A+1,A);_&&i.push(_)}if(this.isLineLoop){const A=dc(this,e,cl,g,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function dc(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Rc.fromBufferAttribute(d,l),Cc.fromBufferAttribute(d,f),i.distanceSqToSegment(Rc,Cc,zd,z_)>r)return;zd.applyMatrix4(o.matrixWorld);const m=e.ray.origin.distanceTo(zd);if(!(m<e.near||m>e.far))return{distance:m,point:z_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const I_=new at,B_=new at;class hE extends fE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)I_.fromBufferAttribute(i,l),B_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+I_.distanceTo(B_);e.setAttribute("lineDistance",new xn(r,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bv extends kn{constructor(e,i,r=Zs,l,f,h,d=ci,g=ci,m,v=xl,p=1){if(v!==xl&&v!==gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:p};super(S,l,f,h,d,g,v,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Fv extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dc extends fi{constructor(e=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const h=[],d=[],g=[],m=[],v=i/2,p=Math.PI/2*e,S=i,M=2*p+S,T=r*2+f,A=l+1,y=new at,_=new at;for(let N=0;N<=T;N++){let L=0,w=0,P=0,U=0;if(N<=r){const D=N/r,R=D*Math.PI/2;w=-v-e*Math.cos(R),P=e*Math.sin(R),U=-e*Math.cos(R),L=D*p}else if(N<=r+f){const D=(N-r)/f;w=-v+D*i,P=e,U=0,L=p+D*S}else{const D=(N-r-f)/r,R=D*Math.PI/2;w=v+e*Math.sin(R),P=e*Math.cos(R),U=e*Math.sin(R),L=p+S+D*p}const I=Math.max(0,Math.min(1,L/M));let X=0;N===0?X=.5/l:N===T&&(X=-.5/l);for(let D=0;D<=l;D++){const R=D/l,V=R*Math.PI*2,Z=Math.sin(V),st=Math.cos(V);_.x=-P*st,_.y=w,_.z=P*Z,d.push(_.x,_.y,_.z),y.set(-P*st,U,P*Z),y.normalize(),g.push(y.x,y.y,y.z),m.push(R+X,I)}if(N>0){const D=(N-1)*A;for(let R=0;R<l;R++){const V=D+R,Z=D+R+1,st=N*A+R,ft=N*A+R+1;h.push(V,Z,st),h.push(Z,ft,st)}}}this.setIndex(h),this.setAttribute("position",new xn(d,3)),this.setAttribute("normal",new xn(g,3)),this.setAttribute("uv",new xn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wc extends fi{constructor(e=1,i=1,r=1,l=32,f=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:g};const m=this;l=Math.floor(l),f=Math.floor(f);const v=[],p=[],S=[],M=[];let T=0;const A=[],y=r/2;let _=0;N(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(S,3)),this.setAttribute("uv",new xn(M,2));function N(){const w=new at,P=new at;let U=0;const I=(i-e)/r;for(let X=0;X<=f;X++){const D=[],R=X/f,V=R*(i-e)+e;for(let Z=0;Z<=l;Z++){const st=Z/l,ft=st*g+d,ut=Math.sin(ft),Y=Math.cos(ft);P.x=V*ut,P.y=-R*r+y,P.z=V*Y,p.push(P.x,P.y,P.z),w.set(ut,I,Y).normalize(),S.push(w.x,w.y,w.z),M.push(st,1-R),D.push(T++)}A.push(D)}for(let X=0;X<l;X++)for(let D=0;D<f;D++){const R=A[D][X],V=A[D+1][X],Z=A[D+1][X+1],st=A[D][X+1];(e>0||D!==0)&&(v.push(R,V,st),U+=3),(i>0||D!==f-1)&&(v.push(V,Z,st),U+=3)}m.addGroup(_,U,0),_+=U}function L(w){const P=T,U=new de,I=new at;let X=0;const D=w===!0?e:i,R=w===!0?1:-1;for(let Z=1;Z<=l;Z++)p.push(0,y*R,0),S.push(0,R,0),M.push(.5,.5),T++;const V=T;for(let Z=0;Z<=l;Z++){const ft=Z/l*g+d,ut=Math.cos(ft),Y=Math.sin(ft);I.x=D*Y,I.y=y*R,I.z=D*ut,p.push(I.x,I.y,I.z),S.push(0,R,0),U.x=ut*.5+.5,U.y=Y*.5*R+.5,M.push(U.x,U.y),T++}for(let Z=0;Z<l;Z++){const st=P+Z,ft=V+Z;w===!0?v.push(ft,ft+1,st):v.push(ft+1,ft,st),X+=3}m.addGroup(_,X,w===!0?1:2),_+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yl extends fi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),g=Math.floor(l),m=d+1,v=g+1,p=e/d,S=i/g,M=[],T=[],A=[],y=[];for(let _=0;_<v;_++){const N=_*S-h;for(let L=0;L<m;L++){const w=L*p-f;T.push(w,-N,0),A.push(0,0,1),y.push(L/d),y.push(1-_/g)}}for(let _=0;_<g;_++)for(let N=0;N<d;N++){const L=N+m*_,w=N+m*(_+1),P=N+1+m*(_+1),U=N+1+m*_;M.push(L,w,U),M.push(w,P,U)}this.setIndex(M),this.setAttribute("position",new xn(T,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wp extends fi{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(h+d,Math.PI);let m=0;const v=[],p=new at,S=new at,M=[],T=[],A=[],y=[];for(let _=0;_<=r;_++){const N=[],L=_/r;let w=0;_===0&&h===0?w=.5/i:_===r&&g===Math.PI&&(w=-.5/i);for(let P=0;P<=i;P++){const U=P/i;p.x=-e*Math.cos(l+U*f)*Math.sin(h+L*d),p.y=e*Math.cos(h+L*d),p.z=e*Math.sin(l+U*f)*Math.sin(h+L*d),T.push(p.x,p.y,p.z),S.copy(p).normalize(),A.push(S.x,S.y,S.z),y.push(U+w,1-L),N.push(m++)}v.push(N)}for(let _=0;_<r;_++)for(let N=0;N<i;N++){const L=v[_][N+1],w=v[_][N],P=v[_+1][N],U=v[_+1][N+1];(_!==0||h>0)&&M.push(L,w,U),(_!==r-1||g<Math.PI)&&M.push(w,P,U)}this.setIndex(M),this.setAttribute("position",new xn(T,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dE extends uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tv,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pE extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mE extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hv extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class xE extends Hv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Id=new rn,F_=new at,H_=new at;class gE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yp,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;F_.setFromMatrixPosition(e.matrixWorld),i.position.copy(F_),H_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(H_),i.updateMatrixWorld(),Id.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gv extends Pv{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class _E extends gE{constructor(){super(new Gv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vE extends Hv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new _E}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class SE extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class G_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class yE extends hE{constructor(e=10,i=10,r=4473924,l=8947848){r=new Ce(r),l=new Ce(l);const f=i/2,h=e/i,d=e/2,g=[],m=[];for(let S=0,M=0,T=-d;S<=i;S++,T+=h){g.push(-d,0,T,d,0,T),g.push(T,0,-d,T,0,d);const A=S===f?r:l;A.toArray(m,M),M+=3,A.toArray(m,M),M+=3,A.toArray(m,M),M+=3,A.toArray(m,M),M+=3}const v=new fi;v.setAttribute("position",new xn(g,3)),v.setAttribute("color",new xn(m,3));const p=new Iv({vertexColors:!0,toneMapped:!1});super(v,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ME extends Js{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){fe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function V_(o,e,i,r){const l=bE(r);switch(i){case Mv:return o*e;case Ev:return o*e/l.components*l.byteLength;case Hp:return o*e/l.components*l.byteLength;case Gp:return o*e*2/l.components*l.byteLength;case Vp:return o*e*2/l.components*l.byteLength;case bv:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case Xp:return o*e*4/l.components*l.byteLength;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sc:case yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:case op:return Math.max(o,16)*Math.max(e,8)/4;case ap:case rp:return Math.max(o,8)*Math.max(e,8)/2;case lp:case up:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case hp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case dp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case mp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case _p:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case bp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ep:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Tp:case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Cp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case wp:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function bE(o){switch(o){case Ji:case _v:return{byteLength:1,components:1};case pl:case vv:case lo:return{byteLength:2,components:1};case Bp:case Fp:return{byteLength:2,components:4};case Zs:case Ip:case Ta:return{byteLength:4,components:1};case Sv:case yv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);function Vv(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function EE(o){const e=new WeakMap;function i(d,g){const m=d.array,v=d.usage,p=m.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,m,v),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,v);else{p.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<p.length;M++){const T=p[S],A=p[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,p[S]=A)}p.length=S+1;for(let M=0,T=p.length;M<T;M++){const A=p[M];o.bufferSubData(m,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:l,remove:f,update:h}}var TE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AE=`#ifdef USE_ALPHAHASH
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
#endif`,RE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UE=`#ifdef USE_AOMAP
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
#endif`,NE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LE=`#ifdef USE_BATCHING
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
#endif`,OE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,BE=`#ifdef USE_IRIDESCENCE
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
#endif`,FE=`#ifdef USE_BUMPMAP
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
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jE=`#define PI 3.141592653589793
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
} // validated`,ZE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,KE=`vec3 transformedNormal = objectNormal;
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
#endif`,QE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$E=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e3="gl_FragColor = linearToOutputTexel( gl_FragColor );",n3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i3=`#ifdef USE_ENVMAP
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
#endif`,a3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,s3=`#ifdef USE_ENVMAP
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
#endif`,r3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o3=`#ifdef USE_ENVMAP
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
#endif`,l3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h3=`#ifdef USE_GRADIENTMAP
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
}`,d3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x3=`uniform bool receiveShadow;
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
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,_3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M3=`PhysicalMaterial material;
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
#endif`,b3=`uniform sampler2D dfgLUT;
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
}`,E3=`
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
#endif`,T3=`#if defined( RE_IndirectDiffuse )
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
#endif`,A3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O3=`#if defined( USE_POINTS_UV )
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
#endif`,P3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H3=`#ifdef USE_MORPHTARGETS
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
#endif`,G3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W3=`#ifdef USE_NORMALMAP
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
#endif`,j3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,F1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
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
}`,V1=`#define MATCAP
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
}`,X1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,q1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,Q1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,tT=`#include <common>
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
}`,eT=`uniform vec3 color;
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
}`,nT=`uniform float rotation;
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
}`,iT=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:TE,alphahash_pars_fragment:AE,alphamap_fragment:RE,alphamap_pars_fragment:CE,alphatest_fragment:DE,alphatest_pars_fragment:wE,aomap_fragment:UE,aomap_pars_fragment:NE,batching_pars_vertex:LE,batching_vertex:OE,begin_vertex:PE,beginnormal_vertex:zE,bsdfs:IE,iridescence_fragment:BE,bumpmap_pars_fragment:FE,clipping_planes_fragment:HE,clipping_planes_pars_fragment:GE,clipping_planes_pars_vertex:VE,clipping_planes_vertex:XE,color_fragment:kE,color_pars_fragment:qE,color_pars_vertex:YE,color_vertex:WE,common:jE,cube_uv_reflection_fragment:ZE,defaultnormal_vertex:KE,displacementmap_pars_vertex:QE,displacementmap_vertex:JE,emissivemap_fragment:$E,emissivemap_pars_fragment:t3,colorspace_fragment:e3,colorspace_pars_fragment:n3,envmap_fragment:i3,envmap_common_pars_fragment:a3,envmap_pars_fragment:s3,envmap_pars_vertex:r3,envmap_physical_pars_fragment:g3,envmap_vertex:o3,fog_vertex:l3,fog_pars_vertex:u3,fog_fragment:c3,fog_pars_fragment:f3,gradientmap_pars_fragment:h3,lightmap_pars_fragment:d3,lights_lambert_fragment:p3,lights_lambert_pars_fragment:m3,lights_pars_begin:x3,lights_toon_fragment:_3,lights_toon_pars_fragment:v3,lights_phong_fragment:S3,lights_phong_pars_fragment:y3,lights_physical_fragment:M3,lights_physical_pars_fragment:b3,lights_fragment_begin:E3,lights_fragment_maps:T3,lights_fragment_end:A3,logdepthbuf_fragment:R3,logdepthbuf_pars_fragment:C3,logdepthbuf_pars_vertex:D3,logdepthbuf_vertex:w3,map_fragment:U3,map_pars_fragment:N3,map_particle_fragment:L3,map_particle_pars_fragment:O3,metalnessmap_fragment:P3,metalnessmap_pars_fragment:z3,morphinstance_vertex:I3,morphcolor_vertex:B3,morphnormal_vertex:F3,morphtarget_pars_vertex:H3,morphtarget_vertex:G3,normal_fragment_begin:V3,normal_fragment_maps:X3,normal_pars_fragment:k3,normal_pars_vertex:q3,normal_vertex:Y3,normalmap_pars_fragment:W3,clearcoat_normal_fragment_begin:j3,clearcoat_normal_fragment_maps:Z3,clearcoat_pars_fragment:K3,iridescence_pars_fragment:Q3,opaque_fragment:J3,packing:$3,premultiplied_alpha_fragment:t1,project_vertex:e1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:a1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:l1,shadowmask_pars_fragment:u1,skinbase_vertex:c1,skinning_pars_vertex:f1,skinning_vertex:h1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:x1,tonemapping_pars_fragment:g1,transmission_fragment:_1,transmission_pars_fragment:v1,uv_pars_fragment:S1,uv_pars_vertex:y1,uv_vertex:M1,worldpos_vertex:b1,background_vert:E1,background_frag:T1,backgroundCube_vert:A1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:D1,depth_vert:w1,depth_frag:U1,distanceRGBA_vert:N1,distanceRGBA_frag:L1,equirect_vert:O1,equirect_frag:P1,linedashed_vert:z1,linedashed_frag:I1,meshbasic_vert:B1,meshbasic_frag:F1,meshlambert_vert:H1,meshlambert_frag:G1,meshmatcap_vert:V1,meshmatcap_frag:X1,meshnormal_vert:k1,meshnormal_frag:q1,meshphong_vert:Y1,meshphong_frag:W1,meshphysical_vert:j1,meshphysical_frag:Z1,meshtoon_vert:K1,meshtoon_frag:Q1,points_vert:J1,points_frag:$1,shadow_vert:tT,shadow_frag:eT,sprite_vert:nT,sprite_frag:iT},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Xn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Xn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Xn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Xn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Xn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Xn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Xn([zt.common,zt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Xn([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const pc={r:0,b:0,g:0},ks=new $i,aT=new rn;function sT(o,e,i,r,l,f,h){const d=new Ce(0);let g=f===!0?0:1,m,v,p=null,S=0,M=null;function T(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?i:e).get(w)),w}function A(L){let w=!1;const P=T(L);P===null?_(d,g):P&&P.isColor&&(_(P,1),w=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?r.buffers.color.setClear(0,0,0,1,h):U==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,w){const P=T(w);P&&(P.isCubeTexture||P.mapping===Uc)?(v===void 0&&(v=new Ca(new co(1,1,1),new Da({name:"BackgroundCubeMaterial",uniforms:oo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(U,I,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ks.copy(w.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),v.material.uniforms.envMap.value=P,v.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(aT.makeRotationFromEuler(ks)),v.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,(p!==P||S!==P.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=P,S=P.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new Ca(new yl(2,2),new Da({name:"BackgroundMaterial",uniforms:oo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||S!==P.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=P,S=P.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,w){L.getRGB(pc,Ov(o)),r.buffers.color.setClear(pc.r,pc.g,pc.b,w,h)}function N(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,w=1){d.set(L),g=w,_(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,_(d,g)},render:A,addToRenderList:y,dispose:N}}function rT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let f=l,h=!1;function d(R,V,Z,st,ft){let ut=!1;const Y=p(st,Z,V);f!==Y&&(f=Y,m(f.object)),ut=M(R,st,Z,ft),ut&&T(R,st,Z,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,w(R,V,Z,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function g(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function p(R,V,Z){const st=Z.wireframe===!0;let ft=r[R.id];ft===void 0&&(ft={},r[R.id]=ft);let ut=ft[V.id];ut===void 0&&(ut={},ft[V.id]=ut);let Y=ut[st];return Y===void 0&&(Y=S(g()),ut[st]=Y),Y}function S(R){const V=[],Z=[],st=[];for(let ft=0;ft<i;ft++)V[ft]=0,Z[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,V,Z,st){const ft=f.attributes,ut=V.attributes;let Y=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){const vt=ft[Q];let qt=ut[Q];if(qt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(qt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(qt=R.instanceColor)),vt===void 0||vt.attribute!==qt||qt&&vt.data!==qt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==st}function T(R,V,Z,st){const ft={},ut=V.attributes;let Y=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){let vt=ut[Q];vt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor));const qt={};qt.attribute=vt,vt&&vt.data&&(qt.data=vt.data),ft[Q]=qt,Y++}f.attributes=ft,f.attributesNum=Y,f.index=st}function A(){const R=f.newAttributes;for(let V=0,Z=R.length;V<Z;V++)R[V]=0}function y(R){_(R,0)}function _(R,V){const Z=f.newAttributes,st=f.enabledAttributes,ft=f.attributeDivisors;Z[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),ft[R]!==V&&(o.vertexAttribDivisor(R,V),ft[R]=V)}function N(){const R=f.newAttributes,V=f.enabledAttributes;for(let Z=0,st=V.length;Z<st;Z++)V[Z]!==R[Z]&&(o.disableVertexAttribArray(Z),V[Z]=0)}function L(R,V,Z,st,ft,ut,Y){Y===!0?o.vertexAttribIPointer(R,V,Z,ft,ut):o.vertexAttribPointer(R,V,Z,st,ft,ut)}function w(R,V,Z,st){A();const ft=st.attributes,ut=Z.getAttributes(),Y=V.defaultAttributeValues;for(const ot in ut){const Q=ut[ot];if(Q.location>=0){let _t=ft[ot];if(_t===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),_t!==void 0){const vt=_t.normalized,qt=_t.itemSize,he=e.get(_t);if(he===void 0)continue;const Te=he.buffer,B=he.type,ht=he.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||_t.gpuType===Ip;if(_t.isInterleavedBufferAttribute){const nt=_t.data,Mt=nt.stride,Pt=_t.offset;if(nt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Q.locationSize;Rt++)_(Q.location+Rt,nt.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<Q.locationSize;Rt++)y(Q.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let Rt=0;Rt<Q.locationSize;Rt++)L(Q.location+Rt,qt/Q.locationSize,B,vt,Mt*ht,(Pt+qt/Q.locationSize*Rt)*ht,$)}else{if(_t.isInstancedBufferAttribute){for(let nt=0;nt<Q.locationSize;nt++)_(Q.location+nt,_t.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let nt=0;nt<Q.locationSize;nt++)y(Q.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let nt=0;nt<Q.locationSize;nt++)L(Q.location+nt,qt/Q.locationSize,B,vt,qt*ht,qt/Q.locationSize*nt*ht,$)}}else if(Y!==void 0){const vt=Y[ot];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(Q.location,vt);break;case 3:o.vertexAttrib3fv(Q.location,vt);break;case 4:o.vertexAttrib4fv(Q.location,vt);break;default:o.vertexAttrib1fv(Q.location,vt)}}}}N()}function P(){X();for(const R in r){const V=r[R];for(const Z in V){const st=V[Z];for(const ft in st)v(st[ft].object),delete st[ft];delete V[Z]}delete r[R]}}function U(R){if(r[R.id]===void 0)return;const V=r[R.id];for(const Z in V){const st=V[Z];for(const ft in st)v(st[ft].object),delete st[ft];delete V[Z]}delete r[R.id]}function I(R){for(const V in r){const Z=r[V];if(Z[R.id]===void 0)continue;const st=Z[R.id];for(const ft in st)v(st[ft].object),delete st[ft];delete Z[R.id]}}function X(){D(),h=!0,f!==l&&(f=l,m(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:U,releaseStatesOfProgram:I,initAttributes:A,enableAttribute:y,disableUnusedAttributes:N}}function oT(o,e,i){let r;function l(m){r=m}function f(m,v){o.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,p){p!==0&&(o.drawArraysInstanced(r,m,v,p),i.update(v,r,p))}function d(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,p);let M=0;for(let T=0;T<p;T++)M+=v[T];i.update(M,r,1)}function g(m,v,p,S){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)h(m[T],v[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,v,0,S,0,p);let T=0;for(let A=0;A<p;A++)T+=v[A]*S[A];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function lT(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(I){return!(I!==zi&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const X=I===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ji&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ta&&!X)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(fe("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=T>0,U=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:N,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:P,maxSamples:U}}function uT(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new cs,d=new xe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||r!==0||l;return l=S,r=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){i=v(p,S,0)},this.setState=function(p,S,M){const T=p.clippingPlanes,A=p.clipIntersection,y=p.clipShadows,_=o.get(p);if(!l||T===null||T.length===0||f&&!y)f?v(null):m();else{const N=f?0:r,L=N*4;let w=_.clippingState||null;g.value=w,w=v(T,S,L,M);for(let P=0;P!==L;++P)w[P]=i[P];_.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=N}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,S,M,T){const A=p!==null?p.length:0;let y=null;if(A!==0){if(y=g.value,T!==!0||y===null){const _=M+A*4,N=S.matrixWorldInverse;d.getNormalMatrix(N),(y===null||y.length<_)&&(y=new Float32Array(_));for(let L=0,w=M;L!==A;++L,w+=4)h.copy(p[L]).applyMatrix4(N,d),h.normal.toArray(y,w),y[w+3]=h.constant}g.value=y,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function cT(o){let e=new WeakMap;function i(h,d){return d===tp?h.mapping=ao:d===ep&&(h.mapping=so),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===tp||d===ep)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new aE(g.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const ds=4,X_=[.125,.215,.35,.446,.526,.582],Ws=20,fT=256,fl=new Gv,k_=new Ce;let Bd=null,Fd=0,Hd=0,Gd=!1;const hT=new at;class q_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=hT}=f;Bd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bd,Fd,Hd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:lo,format:zi,colorSpace:ro,depthBuffer:!1},l=Y_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=dT(f)),this._blurMaterial=mT(f,e,i),this._ggxMaterial=pT(f,e,i)}return l}_compileMaterial(e){const i=new Ca(new fi,e);this._renderer.compile(i,fl)}_sceneToCubeUV(e,i,r,l,f){const g=new Ei(90,1,i,r),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(k_),p.toneMapping=ps,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ca(new co,new Uv({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let _=!1;const N=e.background;N?N.isColor&&(y.color.copy(N),e.background=null,_=!0):(y.color.copy(k_),_=!0);for(let L=0;L<6;L++){const w=L%3;w===0?(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[L],f.y,f.z)):w===1?(g.up.set(0,0,m[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[L],f.z)):(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[L]));const P=this._cubeSize;Qr(l,w*P,L>2?P:0,P,P),p.setRenderTarget(l),_&&p.render(A,g),p.render(e,g)}p.toneMapping=M,p.autoClear=S,e.background=N}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===ao||e.mapping===so;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=j_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W_());const f=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;Qr(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,fl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let f=1;f<l;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const g=h.uniforms,m=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),p=Math.sqrt(m*m-v*v),S=.05+m*.95,M=p*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-ds?r-T+ds:0),_=4*(this._cubeSize-A);g.envMap.value=e.texture,g.roughness.value=M,g.mipInt.value=T-i,Qr(f,y,_,3*A,2*A),l.setRenderTarget(f),l.render(d,fl),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=T-r,Qr(e,y,_,3*A,2*A),l.setRenderTarget(e),l.render(d,fl)}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const v=3,p=this._lodMeshes[l];p.material=m;const S=m.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ws-1),A=f/T,y=isFinite(f)?1+Math.floor(v*A):Ws;y>Ws&&fe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ws}`);const _=[];let N=0;for(let I=0;I<Ws;++I){const X=I/A,D=Math.exp(-X*X/2);_.push(D),I===0?N+=D:I<y&&(N+=2*D)}for(let I=0;I<_.length;I++)_[I]=_[I]/N;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=_,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:L}=this;S.dTheta.value=T,S.mipInt.value=L-r;const w=this._sizeLods[l],P=3*w*(l>L-ds?l-L+ds:0),U=4*(this._cubeSize-w);Qr(i,P,U,3*w,2*w),g.setRenderTarget(i),g.render(p,fl)}}function dT(o){const e=[],i=[],r=[];let l=o;const f=o-ds+1+X_.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);e.push(d);let g=1/d;h>o-ds?g=X_[h-o+ds-1]:h===0&&(g=0),i.push(g);const m=1/(d-2),v=-m,p=1+m,S=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,T=6,A=3,y=2,_=1,N=new Float32Array(A*T*M),L=new Float32Array(y*T*M),w=new Float32Array(_*T*M);for(let U=0;U<M;U++){const I=U%3*2/3-1,X=U>2?0:-1,D=[I,X,0,I+2/3,X,0,I+2/3,X+1,0,I,X,0,I+2/3,X+1,0,I,X+1,0];N.set(D,A*T*U),L.set(S,y*T*U);const R=[U,U,U,U,U,U];w.set(R,_*T*U)}const P=new fi;P.setAttribute("position",new Qi(N,A)),P.setAttribute("uv",new Qi(L,y)),P.setAttribute("faceIndex",new Qi(w,_)),r.push(new Ca(P,null)),l>ds&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function Y_(o,e,i){const r=new Qs(o,e,i);return r.texture.mapping=Uc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Qr(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function pT(o,e,i){return new Da({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function mT(o,e,i){const r=new Float32Array(Ws),l=new at(0,1,0);return new Da({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function W_(){return new Da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function j_(){return new Da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function xT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,m=g===tp||g===ep,v=g===ao||g===so;if(m||v){let p=e.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new q_(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new q_(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function l(d){let g=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&g++;return g===m}function f(d){const g=d.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function gT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&_l("WebGLRenderer: "+r+" extension not supported."),l}}}function _T(o,e,i,r){const l={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(p,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function g(p){const S=p.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function m(p){const S=[],M=p.index,T=p.attributes.position;let A=0;if(M!==null){const N=M.array;A=M.version;for(let L=0,w=N.length;L<w;L+=3){const P=N[L+0],U=N[L+1],I=N[L+2];S.push(P,U,U,I,I,P)}}else if(T!==void 0){const N=T.array;A=T.version;for(let L=0,w=N.length/3-1;L<w;L+=3){const P=L+0,U=L+1,I=L+2;S.push(P,U,U,I,I,P)}}else return;const y=new(Rv(S)?Lv:Nv)(S,1);y.version=A;const _=f.get(p);_&&e.remove(_),f.set(p,y)}function v(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:g,getWireframeAttribute:v}}function vT(o,e,i){let r;function l(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function g(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function m(S,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,S*h,T),i.update(M,r,T))}function v(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,T);let y=0;for(let _=0;_<T;_++)y+=M[_];i.update(y,r,1)}function p(S,M,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<S.length;_++)m(S[_]/h,M[_],A[_]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,A,0,T);let _=0;for(let N=0;N<T;N++)_+=M[N]*A[N];i.update(_,r,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function ST(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function yT(o,e,i){const r=new WeakMap,l=new sn;function f(h,d,g){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==p){let R=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;T===!0&&(w=1),A===!0&&(w=2),y===!0&&(w=3);let P=d.attributes.position.count*w,U=1;P>e.maxTextureSize&&(U=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const I=new Float32Array(P*U*4*p),X=new Cv(I,P,U,p);X.type=Ta,X.needsUpdate=!0;const D=w*4;for(let V=0;V<p;V++){const Z=_[V],st=N[V],ft=L[V],ut=P*U*4*V;for(let Y=0;Y<Z.count;Y++){const ot=Y*D;T===!0&&(l.fromBufferAttribute(Z,Y),I[ut+ot+0]=l.x,I[ut+ot+1]=l.y,I[ut+ot+2]=l.z,I[ut+ot+3]=0),A===!0&&(l.fromBufferAttribute(st,Y),I[ut+ot+4]=l.x,I[ut+ot+5]=l.y,I[ut+ot+6]=l.z,I[ut+ot+7]=0),y===!0&&(l.fromBufferAttribute(ft,Y),I[ut+ot+8]=l.x,I[ut+ot+9]=l.y,I[ut+ot+10]=l.z,I[ut+ot+11]=ft.itemSize===4?l.w:1)}}S={count:p,texture:X,size:new de(P,U)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const A=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",A),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function MT(o,e,i,r){let l=new WeakMap;function f(g){const m=r.render.frame,v=g.geometry,p=e.get(g,v);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const S=g.skeleton;l.get(S)!==m&&(S.update(),l.set(S,m))}return p}function h(){l=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:h}}const Xv=new kn,Z_=new Bv(1,1),kv=new Cv,qv=new Gb,Yv=new zv,K_=[],Q_=[],J_=new Float32Array(16),$_=new Float32Array(9),tv=new Float32Array(4);function fo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=K_[l];if(f===void 0&&(f=new Float32Array(l),K_[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Oc(o,e){let i=Q_[e];i===void 0&&(i=new Int32Array(e),Q_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function bT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function ET(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function TT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function AT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function RT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;tv.set(r),o.uniformMatrix2fv(this.addr,!1,tv),Sn(i,r)}}function CT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;$_.set(r),o.uniformMatrix3fv(this.addr,!1,$_),Sn(i,r)}}function DT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;J_.set(r),o.uniformMatrix4fv(this.addr,!1,J_),Sn(i,r)}}function wT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function NT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function LT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function BT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Z_.compareFunction=Av,f=Z_):f=Xv,i.setTexture2D(e||f,l)}function FT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||qv,l)}function HT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Yv,l)}function GT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||kv,l)}function VT(o){switch(o){case 5126:return bT;case 35664:return ET;case 35665:return TT;case 35666:return AT;case 35674:return RT;case 35675:return CT;case 35676:return DT;case 5124:case 35670:return wT;case 35667:case 35671:return UT;case 35668:case 35672:return NT;case 35669:case 35673:return LT;case 5125:return OT;case 36294:return PT;case 36295:return zT;case 36296:return IT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return FT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return GT}}function XT(o,e){o.uniform1fv(this.addr,e)}function kT(o,e){const i=fo(e,this.size,2);o.uniform2fv(this.addr,i)}function qT(o,e){const i=fo(e,this.size,3);o.uniform3fv(this.addr,i)}function YT(o,e){const i=fo(e,this.size,4);o.uniform4fv(this.addr,i)}function WT(o,e){const i=fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jT(o,e){const i=fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function ZT(o,e){const i=fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function KT(o,e){o.uniform1iv(this.addr,e)}function QT(o,e){o.uniform2iv(this.addr,e)}function JT(o,e){o.uniform3iv(this.addr,e)}function $T(o,e){o.uniform4iv(this.addr,e)}function tA(o,e){o.uniform1uiv(this.addr,e)}function eA(o,e){o.uniform2uiv(this.addr,e)}function nA(o,e){o.uniform3uiv(this.addr,e)}function iA(o,e){o.uniform4uiv(this.addr,e)}function aA(o,e,i){const r=this.cache,l=e.length,f=Oc(i,l);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Xv,f[h])}function sA(o,e,i){const r=this.cache,l=e.length,f=Oc(i,l);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||qv,f[h])}function rA(o,e,i){const r=this.cache,l=e.length,f=Oc(i,l);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Yv,f[h])}function oA(o,e,i){const r=this.cache,l=e.length,f=Oc(i,l);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||kv,f[h])}function lA(o){switch(o){case 5126:return XT;case 35664:return kT;case 35665:return qT;case 35666:return YT;case 35674:return WT;case 35675:return jT;case 35676:return ZT;case 5124:case 35670:return KT;case 35667:case 35671:return QT;case 35668:case 35672:return JT;case 35669:case 35673:return $T;case 5125:return tA;case 36294:return eA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return oA}}class uA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=VT(i.type)}}class cA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=lA(i.type)}}class fA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const Vd=/(\w+)(\])?(\[|\.)?/g;function ev(o,e){o.seq.push(e),o.map[e.id]=e}function hA(o,e,i){const r=o.name,l=r.length;for(Vd.lastIndex=0;;){const f=Vd.exec(r),h=Vd.lastIndex;let d=f[1];const g=f[2]==="]",m=f[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===l){ev(i,m===void 0?new uA(d,o,e):new cA(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new fA(d),ev(i,p)),i=p}}}class bc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);hA(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function nv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const dA=37297;let pA=0;function mA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const iv=new xe;function xA(o){Oe._getMatrix(iv,Oe.workingColorSpace,o);const e=`mat3( ${iv.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Ec:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function av(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+mA(o.getShaderSource(e),d)}else return f}function gA(o,e){const i=xA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function _A(o,e){let i;switch(e){case pb:i="Linear";break;case mb:i="Reinhard";break;case xb:i="Cineon";break;case gb:i="ACESFilmic";break;case vb:i="AgX";break;case Sb:i="Neutral";break;case _b:i="Custom";break;default:fe("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new at;function vA(){Oe.getLuminanceCoefficients(mc);const o=mc.x.toFixed(4),e=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function yA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function MA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function dl(o){return o!==""}function sv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lp(o){return o.replace(bA,TA)}const EA=new Map;function TA(o,e){let i=_e[e];if(i===void 0){const r=EA.get(e);if(r!==void 0)i=_e[r],fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Lp(i)}const AA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ov(o){return o.replace(AA,RA)}function RA(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function lv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function CA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===mv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===WM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function DA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case so:e="ENVMAP_TYPE_CUBE";break;case Uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function UA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case xv:e="ENVMAP_BLENDING_MULTIPLY";break;case hb:e="ENVMAP_BLENDING_MIX";break;case db:e="ENVMAP_BLENDING_ADD";break}return e}function NA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function LA(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=CA(i),m=DA(i),v=wA(i),p=UA(i),S=NA(i),M=SA(i),T=yA(f),A=l.createProgram();let y,_,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),_.length>0&&(_+=`
`)):(y=[lv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),_=[lv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ps?"#define TONE_MAPPING":"",i.toneMapping!==ps?_e.tonemapping_pars_fragment:"",i.toneMapping!==ps?_A("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,gA("linearToOutputTexel",i.outputColorSpace),vA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(dl).join(`
`)),h=Lp(h),h=sv(h,i),h=rv(h,i),d=Lp(d),d=sv(d,i),d=rv(d,i),h=ov(h),d=ov(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",i.glslVersion===x_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===x_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const L=N+y+h,w=N+_+d,P=nv(l,l.VERTEX_SHADER,L),U=nv(l,l.FRAGMENT_SHADER,w);l.attachShader(A,P),l.attachShader(A,U),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function I(V){if(o.debug.checkShaderErrors){const Z=l.getProgramInfoLog(A)||"",st=l.getShaderInfoLog(P)||"",ft=l.getShaderInfoLog(U)||"",ut=Z.trim(),Y=st.trim(),ot=ft.trim();let Q=!0,_t=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,P,U);else{const vt=av(l,P,"vertex"),qt=av(l,U,"fragment");un("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ut+`
`+vt+`
`+qt)}else ut!==""?fe("WebGLProgram: Program Info Log:",ut):(Y===""||ot==="")&&(_t=!1);_t&&(V.diagnostics={runnable:Q,programLog:ut,vertexShader:{log:Y,prefix:y},fragmentShader:{log:ot,prefix:_}})}l.deleteShader(P),l.deleteShader(U),X=new bc(l,A),D=MA(l,A)}let X;this.getUniforms=function(){return X===void 0&&I(this),X};let D;this.getAttributes=function(){return D===void 0&&I(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,dA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=U,this}let OA=0;class PA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new zA(e),i.set(e,r)),r}}class zA{constructor(e){this.id=OA++,this.code=e,this.usedTimes=0}}function IA(o,e,i,r,l,f,h){const d=new Dv,g=new PA,m=new Set,v=[],p=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,R,V,Z,st){const ft=Z.fog,ut=st.geometry,Y=D.isMeshStandardMaterial?Z.environment:null,ot=(D.isMeshStandardMaterial?i:e).get(D.envMap||Y),Q=ot&&ot.mapping===Uc?ot.image.height:null,_t=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&fe("WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const vt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,qt=vt!==void 0?vt.length:0;let he=0;ut.morphAttributes.position!==void 0&&(he=1),ut.morphAttributes.normal!==void 0&&(he=2),ut.morphAttributes.color!==void 0&&(he=3);let Te,B,ht,$;if(_t){const we=Zi[_t];Te=we.vertexShader,B=we.fragmentShader}else Te=D.vertexShader,B=D.fragmentShader,g.update(D),ht=g.getVertexShaderID(D),$=g.getFragmentShaderID(D);const nt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Pt=st.isInstancedMesh===!0,Rt=st.isBatchedMesh===!0,bt=!!D.map,Gt=!!D.matcap,oe=!!ot,Xe=!!D.aoMap,H=!!D.lightMap,le=!!D.bumpMap,Jt=!!D.normalMap,te=!!D.displacementMap,Bt=!!D.emissiveMap,Be=!!D.metalnessMap,Yt=!!D.roughnessMap,se=D.anisotropy>0,O=D.clearcoat>0,E=D.dispersion>0,et=D.iridescence>0,xt=D.sheen>0,St=D.transmission>0,ct=se&&!!D.anisotropyMap,Vt=O&&!!D.clearcoatMap,Nt=O&&!!D.clearcoatNormalMap,Kt=O&&!!D.clearcoatRoughnessMap,Wt=et&&!!D.iridescenceMap,yt=et&&!!D.iridescenceThicknessMap,Ct=xt&&!!D.sheenColorMap,ee=xt&&!!D.sheenRoughnessMap,$t=!!D.specularMap,Ft=!!D.specularColorMap,re=!!D.specularIntensityMap,F=St&&!!D.transmissionMap,Lt=St&&!!D.thicknessMap,Dt=!!D.gradientMap,wt=!!D.alphaMap,Et=D.alphaTest>0,gt=!!D.alphaHash,Xt=!!D.extensions;let ue=ps;D.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const We={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:Te,fragmentShader:B,defines:D.defines,customVertexShaderID:ht,customFragmentShaderID:$,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&st._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&st.instanceColor!==null,instancingMorph:Pt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ro,alphaToCoverage:!!D.alphaToCoverage,map:bt,matcap:Gt,envMap:oe,envMapMode:oe&&ot.mapping,envMapCubeUVHeight:Q,aoMap:Xe,lightMap:H,bumpMap:le,normalMap:Jt,displacementMap:S&&te,emissiveMap:Bt,normalMapObjectSpace:Jt&&D.normalMapType===Eb,normalMapTangentSpace:Jt&&D.normalMapType===Tv,metalnessMap:Be,roughnessMap:Yt,anisotropy:se,anisotropyMap:ct,clearcoat:O,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Kt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:xt,sheenColorMap:Ct,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:Ft,specularIntensityMap:re,transmission:St,transmissionMap:F,thicknessMap:Lt,gradientMap:Dt,opaque:D.transparent===!1&&D.blending===eo&&D.alphaToCoverage===!1,alphaMap:wt,alphaTest:Et,alphaHash:gt,combine:D.combine,mapUv:bt&&A(D.map.channel),aoMapUv:Xe&&A(D.aoMap.channel),lightMapUv:H&&A(D.lightMap.channel),bumpMapUv:le&&A(D.bumpMap.channel),normalMapUv:Jt&&A(D.normalMap.channel),displacementMapUv:te&&A(D.displacementMap.channel),emissiveMapUv:Bt&&A(D.emissiveMap.channel),metalnessMapUv:Be&&A(D.metalnessMap.channel),roughnessMapUv:Yt&&A(D.roughnessMap.channel),anisotropyMapUv:ct&&A(D.anisotropyMap.channel),clearcoatMapUv:Vt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:ee&&A(D.sheenRoughnessMap.channel),specularMapUv:$t&&A(D.specularMap.channel),specularColorMapUv:Ft&&A(D.specularColorMap.channel),specularIntensityMapUv:re&&A(D.specularIntensityMap.channel),transmissionMapUv:F&&A(D.transmissionMap.channel),thicknessMapUv:Lt&&A(D.thicknessMap.channel),alphaMapUv:wt&&A(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Jt||se),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ut.attributes.uv&&(bt||wt),fog:!!ft,useFog:D.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:st.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:he,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:bt&&D.map.isVideoTexture===!0&&Oe.getTransfer(D.map.colorSpace)===qe,decodeVideoTextureEmissive:Bt&&D.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(D.emissiveMap.colorSpace)===qe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ba,flipSided:D.side===$n,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Xt&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&D.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function _(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)R.push(V),R.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(N(R,D),L(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function N(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function L(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function w(D){const R=T[D.type];let V;if(R){const Z=Zi[R];V=tE.clone(Z.uniforms)}else V=D.uniforms;return V}function P(D,R){let V;for(let Z=0,st=v.length;Z<st;Z++){const ft=v[Z];if(ft.cacheKey===R){V=ft,++V.usedTimes;break}}return V===void 0&&(V=new LA(o,R,D,f),v.push(V)),V}function U(D){if(--D.usedTimes===0){const R=v.indexOf(D);v[R]=v[v.length-1],v.pop(),D.destroy()}}function I(D){g.remove(D)}function X(){g.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:w,acquireProgram:P,releaseProgram:U,releaseShaderCache:I,programs:v,dispose:X}}function BA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function FA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function uv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function cv(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(p,S,M,T,A,y){let _=o[e];return _===void 0?(_={id:p.id,object:p,geometry:S,material:M,groupOrder:T,renderOrder:p.renderOrder,z:A,group:y},o[e]=_):(_.id=p.id,_.object=p,_.geometry=S,_.material=M,_.groupOrder=T,_.renderOrder=p.renderOrder,_.z=A,_.group=y),e++,_}function d(p,S,M,T,A,y){const _=h(p,S,M,T,A,y);M.transmission>0?r.push(_):M.transparent===!0?l.push(_):i.push(_)}function g(p,S,M,T,A,y){const _=h(p,S,M,T,A,y);M.transmission>0?r.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function m(p,S){i.length>1&&i.sort(p||FA),r.length>1&&r.sort(S||uv),l.length>1&&l.sort(S||uv)}function v(){for(let p=e,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:g,finish:v,sort:m}}function HA(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new cv,o.set(r,[h])):l>=f.length?(h=new cv,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function GA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ce};break;case"SpotLight":i={position:new at,direction:new at,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function VA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let XA=0;function kA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function qA(o){const e=new GA,i=VA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new at);const l=new at,f=new rn,h=new rn;function d(m){let v=0,p=0,S=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,T=0,A=0,y=0,_=0,N=0,L=0,w=0,P=0,U=0,I=0;m.sort(kA);for(let D=0,R=m.length;D<R;D++){const V=m[D],Z=V.color,st=V.intensity,ft=V.distance,ut=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=Z.r*st,p+=Z.g*st,S+=Z.b*st;else if(V.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(V.sh.coefficients[Y],st);I++}else if(V.isDirectionalLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=ut,r.directionalShadowMatrix[M]=V.shadow.matrix,N++}r.directional[M]=Y,M++}else if(V.isSpotLight){const Y=e.get(V);Y.position.setFromMatrixPosition(V.matrixWorld),Y.color.copy(Z).multiplyScalar(st),Y.distance=ft,Y.coneCos=Math.cos(V.angle),Y.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Y.decay=V.decay,r.spot[A]=Y;const ot=V.shadow;if(V.map&&(r.spotLightMap[P]=V.map,P++,ot.updateMatrices(V),V.castShadow&&U++),r.spotLightMatrix[A]=ot.matrix,V.castShadow){const Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ut,w++}A++}else if(V.isRectAreaLight){const Y=e.get(V);Y.color.copy(Z).multiplyScalar(st),Y.halfWidth.set(V.width*.5,0,0),Y.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=Y,y++}else if(V.isPointLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),Y.distance=V.distance,Y.decay=V.decay,V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,r.pointShadow[T]=Q,r.pointShadowMap[T]=ut,r.pointShadowMatrix[T]=V.shadow.matrix,L++}r.point[T]=Y,T++}else if(V.isHemisphereLight){const Y=e.get(V);Y.skyColor.copy(V.color).multiplyScalar(st),Y.groundColor.copy(V.groundColor).multiplyScalar(st),r.hemi[_]=Y,_++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=S;const X=r.hash;(X.directionalLength!==M||X.pointLength!==T||X.spotLength!==A||X.rectAreaLength!==y||X.hemiLength!==_||X.numDirectionalShadows!==N||X.numPointShadows!==L||X.numSpotShadows!==w||X.numSpotMaps!==P||X.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=w+P-U,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=I,X.directionalLength=M,X.pointLength=T,X.spotLength=A,X.rectAreaLength=y,X.hemiLength=_,X.numDirectionalShadows=N,X.numPointShadows=L,X.numSpotShadows=w,X.numSpotMaps=P,X.numLightProbes=I,r.version=XA++)}function g(m,v){let p=0,S=0,M=0,T=0,A=0;const y=v.matrixWorldInverse;for(let _=0,N=m.length;_<N;_++){const L=m[_];if(L.isDirectionalLight){const w=r.directional[p];w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(y),p++}else if(L.isSpotLight){const w=r.spot[M];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const w=r.rectArea[T];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),T++}else if(L.isPointLight){const w=r.point[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),S++}else if(L.isHemisphereLight){const w=r.hemi[A];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(y),A++}}}return{setup:d,setupView:g,state:r}}function fv(o){const e=new qA(o),i=[],r=[];function l(v){m.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function YA(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new fv(o),e.set(l,[d])):f>=h.length?(d=new fv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const WA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jA=`uniform sampler2D shadow_pass;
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
}`;function ZA(o,e,i){let r=new Yp;const l=new de,f=new de,h=new sn,d=new pE({depthPacking:bb}),g=new mE,m={},v=i.maxTextureSize,p={[ms]:$n,[$n]:ms,[ba]:ba},S=new Da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:WA,fragmentShader:jA}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new fi;T.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Ca(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mv;let _=this.type;this.render=function(U,I,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Aa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const st=_!==Ma&&this.type===Ma,ft=_===Ma&&this.type!==Ma;for(let ut=0,Y=U.length;ut<Y;ut++){const ot=U[ut],Q=ot.shadow;if(Q===void 0){fe("WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const _t=Q.getFrameExtents();if(l.multiply(_t),f.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,Q.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||ft===!0){const qt=this.type!==Ma?{minFilter:ci,magFilter:ci}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(l.x,l.y,qt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const vt=Q.getViewportCount();for(let qt=0;qt<vt;qt++){const he=Q.getViewport(qt);h.set(f.x*he.x,f.y*he.y,f.x*he.z,f.y*he.w),Z.viewport(h),Q.updateMatrices(ot,qt),r=Q.getFrustum(),w(I,X,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===Ma&&N(Q,X),Q.needsUpdate=!1}_=this.type,y.needsUpdate=!1,o.setRenderTarget(D,R,V)};function N(U,I){const X=e.update(A);S.defines.VSM_SAMPLES!==U.blurSamples&&(S.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Qs(l.x,l.y)),S.uniforms.shadow_pass.value=U.map.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(I,null,X,S,A,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(I,null,X,M,A,null)}function L(U,I,X,D){let R=null;const V=X.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(V!==void 0)R=V;else if(R=X.isPointLight===!0?g:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Z=R.uuid,st=I.uuid;let ft=m[Z];ft===void 0&&(ft={},m[Z]=ft);let ut=ft[st];ut===void 0&&(ut=R.clone(),ft[st]=ut,I.addEventListener("dispose",P)),R=ut}if(R.visible=I.visible,R.wireframe=I.wireframe,D===Ma?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:p[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,X.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Z=o.properties.get(R);Z.light=X}return R}function w(U,I,X,D,R){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&R===Ma)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,U.matrixWorld);const st=e.update(U),ft=U.material;if(Array.isArray(ft)){const ut=st.groups;for(let Y=0,ot=ut.length;Y<ot;Y++){const Q=ut[Y],_t=ft[Q.materialIndex];if(_t&&_t.visible){const vt=L(U,_t,D,R);U.onBeforeShadow(o,U,I,X,st,vt,Q),o.renderBufferDirect(X,null,st,vt,U,Q),U.onAfterShadow(o,U,I,X,st,vt,Q)}}}else if(ft.visible){const ut=L(U,ft,D,R);U.onBeforeShadow(o,U,I,X,st,ut,null),o.renderBufferDirect(X,null,st,ut,U,null),U.onAfterShadow(o,U,I,X,st,ut,null)}}const Z=U.children;for(let st=0,ft=Z.length;st<ft;st++)w(Z[st],I,X,D,R)}function P(U){U.target.removeEventListener("dispose",P);for(const X in m){const D=m[X],R=U.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const KA={[Wd]:jd,[Zd]:Jd,[Kd]:$d,[io]:Qd,[jd]:Wd,[Jd]:Zd,[$d]:Kd,[Qd]:io};function QA(o,e){function i(){let F=!1;const Lt=new sn;let Dt=null;const wt=new sn(0,0,0,0);return{setMask:function(Et){Dt!==Et&&!F&&(o.colorMask(Et,Et,Et,Et),Dt=Et)},setLocked:function(Et){F=Et},setClear:function(Et,gt,Xt,ue,We){We===!0&&(Et*=ue,gt*=ue,Xt*=ue),Lt.set(Et,gt,Xt,ue),wt.equals(Lt)===!1&&(o.clearColor(Et,gt,Xt,ue),wt.copy(Lt))},reset:function(){F=!1,Dt=null,wt.set(-1,0,0,0)}}}function r(){let F=!1,Lt=!1,Dt=null,wt=null,Et=null;return{setReversed:function(gt){if(Lt!==gt){const Xt=e.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Lt=gt;const ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(gt){gt?nt(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(gt){Dt!==gt&&!F&&(o.depthMask(gt),Dt=gt)},setFunc:function(gt){if(Lt&&(gt=KA[gt]),wt!==gt){switch(gt){case Wd:o.depthFunc(o.NEVER);break;case jd:o.depthFunc(o.ALWAYS);break;case Zd:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case Kd:o.depthFunc(o.EQUAL);break;case Qd:o.depthFunc(o.GEQUAL);break;case Jd:o.depthFunc(o.GREATER);break;case $d:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}wt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){Et!==gt&&(Lt&&(gt=1-gt),o.clearDepth(gt),Et=gt)},reset:function(){F=!1,Dt=null,wt=null,Et=null,Lt=!1}}}function l(){let F=!1,Lt=null,Dt=null,wt=null,Et=null,gt=null,Xt=null,ue=null,We=null;return{setTest:function(we){F||(we?nt(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(we){Lt!==we&&!F&&(o.stencilMask(we),Lt=we)},setFunc:function(we,$e,cn){(Dt!==we||wt!==$e||Et!==cn)&&(o.stencilFunc(we,$e,cn),Dt=we,wt=$e,Et=cn)},setOp:function(we,$e,cn){(gt!==we||Xt!==$e||ue!==cn)&&(o.stencilOp(we,$e,cn),gt=we,Xt=$e,ue=cn)},setLocked:function(we){F=we},setClear:function(we){We!==we&&(o.clearStencil(we),We=we)},reset:function(){F=!1,Lt=null,Dt=null,wt=null,Et=null,gt=null,Xt=null,ue=null,We=null}}}const f=new i,h=new r,d=new l,g=new WeakMap,m=new WeakMap;let v={},p={},S=new WeakMap,M=[],T=null,A=!1,y=null,_=null,N=null,L=null,w=null,P=null,U=null,I=new Ce(0,0,0),X=0,D=!1,R=null,V=null,Z=null,st=null,ft=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ot=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ot>=2);let _t=null,vt={};const qt=o.getParameter(o.SCISSOR_BOX),he=o.getParameter(o.VIEWPORT),Te=new sn().fromArray(qt),B=new sn().fromArray(he);function ht(F,Lt,Dt,wt){const Et=new Uint8Array(4),gt=o.createTexture();o.bindTexture(F,gt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<Dt;Xt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,wt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Lt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return gt}const $={};$[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(io),le(!1),Jt(c_),nt(o.CULL_FACE),Xe(Aa);function nt(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function Mt(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function Pt(F,Lt){return p[F]!==Lt?(o.bindFramebuffer(F,Lt),p[F]=Lt,F===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Lt),F===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Rt(F,Lt){let Dt=M,wt=!1;if(F){Dt=S.get(Lt),Dt===void 0&&(Dt=[],S.set(Lt,Dt));const Et=F.textures;if(Dt.length!==Et.length||Dt[0]!==o.COLOR_ATTACHMENT0){for(let gt=0,Xt=Et.length;gt<Xt;gt++)Dt[gt]=o.COLOR_ATTACHMENT0+gt;Dt.length=Et.length,wt=!0}}else Dt[0]!==o.BACK&&(Dt[0]=o.BACK,wt=!0);wt&&o.drawBuffers(Dt)}function bt(F){return T!==F?(o.useProgram(F),T=F,!0):!1}const Gt={[Ys]:o.FUNC_ADD,[ZM]:o.FUNC_SUBTRACT,[KM]:o.FUNC_REVERSE_SUBTRACT};Gt[QM]=o.MIN,Gt[JM]=o.MAX;const oe={[$M]:o.ZERO,[tb]:o.ONE,[eb]:o.SRC_COLOR,[qd]:o.SRC_ALPHA,[ob]:o.SRC_ALPHA_SATURATE,[sb]:o.DST_COLOR,[ib]:o.DST_ALPHA,[nb]:o.ONE_MINUS_SRC_COLOR,[Yd]:o.ONE_MINUS_SRC_ALPHA,[rb]:o.ONE_MINUS_DST_COLOR,[ab]:o.ONE_MINUS_DST_ALPHA,[lb]:o.CONSTANT_COLOR,[ub]:o.ONE_MINUS_CONSTANT_COLOR,[cb]:o.CONSTANT_ALPHA,[fb]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(F,Lt,Dt,wt,Et,gt,Xt,ue,We,we){if(F===Aa){A===!0&&(Mt(o.BLEND),A=!1);return}if(A===!1&&(nt(o.BLEND),A=!0),F!==jM){if(F!==y||we!==D){if((_!==Ys||w!==Ys)&&(o.blendEquation(o.FUNC_ADD),_=Ys,w=Ys),we)switch(F){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case f_:o.blendFunc(o.ONE,o.ONE);break;case h_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case d_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",F);break}else switch(F){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case f_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case h_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case d_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",F);break}N=null,L=null,P=null,U=null,I.set(0,0,0),X=0,y=F,D=we}return}Et=Et||Lt,gt=gt||Dt,Xt=Xt||wt,(Lt!==_||Et!==w)&&(o.blendEquationSeparate(Gt[Lt],Gt[Et]),_=Lt,w=Et),(Dt!==N||wt!==L||gt!==P||Xt!==U)&&(o.blendFuncSeparate(oe[Dt],oe[wt],oe[gt],oe[Xt]),N=Dt,L=wt,P=gt,U=Xt),(ue.equals(I)===!1||We!==X)&&(o.blendColor(ue.r,ue.g,ue.b,We),I.copy(ue),X=We),y=F,D=!1}function H(F,Lt){F.side===ba?Mt(o.CULL_FACE):nt(o.CULL_FACE);let Dt=F.side===$n;Lt&&(Dt=!Dt),le(Dt),F.blending===eo&&F.transparent===!1?Xe(Aa):Xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const wt=F.stencilWrite;d.setTest(wt),wt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(F){R!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),R=F)}function Jt(F){F!==qM?(nt(o.CULL_FACE),F!==V&&(F===c_?o.cullFace(o.BACK):F===YM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),V=F}function te(F){F!==Z&&(Y&&o.lineWidth(F),Z=F)}function Bt(F,Lt,Dt){F?(nt(o.POLYGON_OFFSET_FILL),(st!==Lt||ft!==Dt)&&(o.polygonOffset(Lt,Dt),st=Lt,ft=Dt)):Mt(o.POLYGON_OFFSET_FILL)}function Be(F){F?nt(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function Yt(F){F===void 0&&(F=o.TEXTURE0+ut-1),_t!==F&&(o.activeTexture(F),_t=F)}function se(F,Lt,Dt){Dt===void 0&&(_t===null?Dt=o.TEXTURE0+ut-1:Dt=_t);let wt=vt[Dt];wt===void 0&&(wt={type:void 0,texture:void 0},vt[Dt]=wt),(wt.type!==F||wt.texture!==Lt)&&(_t!==Dt&&(o.activeTexture(Dt),_t=Dt),o.bindTexture(F,Lt||$[F]),wt.type=F,wt.texture=Lt)}function O(){const F=vt[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function xt(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ct(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Nt(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Kt(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Wt(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function yt(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ct(F){Te.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function ee(F){B.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function $t(F,Lt){let Dt=m.get(Lt);Dt===void 0&&(Dt=new WeakMap,m.set(Lt,Dt));let wt=Dt.get(F);wt===void 0&&(wt=o.getUniformBlockIndex(Lt,F.name),Dt.set(F,wt))}function Ft(F,Lt){const wt=m.get(Lt).get(F);g.get(Lt)!==wt&&(o.uniformBlockBinding(Lt,wt,F.__bindingPointIndex),g.set(Lt,wt))}function re(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},p={},S=new WeakMap,M=[],T=null,A=!1,y=null,_=null,N=null,L=null,w=null,P=null,U=null,I=new Ce(0,0,0),X=0,D=!1,R=null,V=null,Z=null,st=null,ft=null,Te.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:Mt,bindFramebuffer:Pt,drawBuffers:Rt,useProgram:bt,setBlending:Xe,setMaterial:H,setFlipSided:le,setCullFace:Jt,setLineWidth:te,setPolygonOffset:Bt,setScissorTest:Be,activeTexture:Yt,bindTexture:se,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:yt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Nt,texStorage3D:Kt,texSubImage2D:xt,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:Vt,scissor:Ct,viewport:ee,reset:re}}function JA(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new de,v=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return M?new OffscreenCanvas(O,E):Ac("canvas")}function A(O,E,et){let xt=1;const St=se(O);if((St.width>et||St.height>et)&&(xt=et/Math.max(St.width,St.height)),xt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ct=Math.floor(xt*St.width),Vt=Math.floor(xt*St.height);p===void 0&&(p=T(ct,Vt));const Nt=E?T(ct,Vt):p;return Nt.width=ct,Nt.height=Vt,Nt.getContext("2d").drawImage(O,0,0,ct,Vt),fe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ct+"x"+Vt+")."),Nt}else return"data"in O&&fe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function y(O){return O.generateMipmaps}function _(O){o.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,E,et,xt,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=E;if(E===o.RED&&(et===o.FLOAT&&(ct=o.R32F),et===o.HALF_FLOAT&&(ct=o.R16F),et===o.UNSIGNED_BYTE&&(ct=o.R8)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.R8UI),et===o.UNSIGNED_SHORT&&(ct=o.R16UI),et===o.UNSIGNED_INT&&(ct=o.R32UI),et===o.BYTE&&(ct=o.R8I),et===o.SHORT&&(ct=o.R16I),et===o.INT&&(ct=o.R32I)),E===o.RG&&(et===o.FLOAT&&(ct=o.RG32F),et===o.HALF_FLOAT&&(ct=o.RG16F),et===o.UNSIGNED_BYTE&&(ct=o.RG8)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RG8UI),et===o.UNSIGNED_SHORT&&(ct=o.RG16UI),et===o.UNSIGNED_INT&&(ct=o.RG32UI),et===o.BYTE&&(ct=o.RG8I),et===o.SHORT&&(ct=o.RG16I),et===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),et===o.UNSIGNED_INT&&(ct=o.RGB32UI),et===o.BYTE&&(ct=o.RGB8I),et===o.SHORT&&(ct=o.RGB16I),et===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),et===o.UNSIGNED_INT&&(ct=o.RGBA32UI),et===o.BYTE&&(ct=o.RGBA8I),et===o.SHORT&&(ct=o.RGBA16I),et===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ct=o.R11F_G11F_B10F)),E===o.RGBA){const Vt=St?Ec:Oe.getTransfer(xt);et===o.FLOAT&&(ct=o.RGBA32F),et===o.HALF_FLOAT&&(ct=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ct=Vt===qe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ct}function w(O,E){let et;return O?E===null||E===Zs||E===ml?et=o.DEPTH24_STENCIL8:E===Ta?et=o.DEPTH32F_STENCIL8:E===pl&&(et=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zs||E===ml?et=o.DEPTH_COMPONENT24:E===Ta?et=o.DEPTH_COMPONENT32F:E===pl&&(et=o.DEPTH_COMPONENT16),et}function P(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==ci&&O.minFilter!==Ti?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function U(O){const E=O.target;E.removeEventListener("dispose",U),X(E),E.isVideoTexture&&v.delete(E)}function I(O){const E=O.target;E.removeEventListener("dispose",I),R(E)}function X(O){const E=r.get(O);if(E.__webglInit===void 0)return;const et=O.source,xt=S.get(et);if(xt){const St=xt[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(O),Object.keys(xt).length===0&&S.delete(et)}r.remove(O)}function D(O){const E=r.get(O);o.deleteTexture(E.__webglTexture);const et=O.source,xt=S.get(et);delete xt[E.__cacheKey],h.memory.textures--}function R(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(E.__webglFramebuffer[xt]))for(let St=0;St<E.__webglFramebuffer[xt].length;St++)o.deleteFramebuffer(E.__webglFramebuffer[xt][St]);else o.deleteFramebuffer(E.__webglFramebuffer[xt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[xt])}else{if(Array.isArray(E.__webglFramebuffer))for(let xt=0;xt<E.__webglFramebuffer.length;xt++)o.deleteFramebuffer(E.__webglFramebuffer[xt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let xt=0;xt<E.__webglColorRenderbuffer.length;xt++)E.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[xt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=O.textures;for(let xt=0,St=et.length;xt<St;xt++){const ct=r.get(et[xt]);ct.__webglTexture&&(o.deleteTexture(ct.__webglTexture),h.memory.textures--),r.remove(et[xt])}r.remove(O)}let V=0;function Z(){V=0}function st(){const O=V;return O>=l.maxTextures&&fe("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),V+=1,O}function ft(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ut(O,E){const et=r.get(O);if(O.isVideoTexture&&Be(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){const xt=O.image;if(xt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,O,E);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function Y(O,E){const et=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){$(et,O,E);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function ot(O,E){const et=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){$(et,O,E);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function Q(O,E){const et=r.get(O);if(O.version>0&&et.__version!==O.version){nt(et,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const _t={[np]:o.REPEAT,[Ea]:o.CLAMP_TO_EDGE,[ip]:o.MIRRORED_REPEAT},vt={[ci]:o.NEAREST,[yb]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Ti]:o.LINEAR,[hd]:o.LINEAR_MIPMAP_NEAREST,[js]:o.LINEAR_MIPMAP_LINEAR},qt={[Tb]:o.NEVER,[Ub]:o.ALWAYS,[Ab]:o.LESS,[Av]:o.LEQUAL,[Rb]:o.EQUAL,[wb]:o.GEQUAL,[Cb]:o.GREATER,[Db]:o.NOTEQUAL};function he(O,E){if(E.type===Ta&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ti||E.magFilter===hd||E.magFilter===ju||E.magFilter===js||E.minFilter===Ti||E.minFilter===hd||E.minFilter===ju||E.minFilter===js)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,_t[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,_t[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,_t[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,vt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ci||E.minFilter!==ju&&E.minFilter!==js||E.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Te(O,E){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",U));const xt=E.source;let St=S.get(xt);St===void 0&&(St={},S.set(xt,St));const ct=ft(E);if(ct!==O.__cacheKey){St[ct]===void 0&&(St[ct]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),St[ct].usedTimes++;const Vt=St[O.__cacheKey];Vt!==void 0&&(St[O.__cacheKey].usedTimes--,Vt.usedTimes===0&&D(E)),O.__cacheKey=ct,O.__webglTexture=St[ct].texture}return et}function B(O,E,et){return Math.floor(Math.floor(O/et)/E)}function ht(O,E,et,xt){const ct=O.updateRanges;if(ct.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,xt,E.data);else{ct.sort((yt,Ct)=>yt.start-Ct.start);let Vt=0;for(let yt=1;yt<ct.length;yt++){const Ct=ct[Vt],ee=ct[yt],$t=Ct.start+Ct.count,Ft=B(ee.start,E.width,4),re=B(Ct.start,E.width,4);ee.start<=$t+1&&Ft===re&&B(ee.start+ee.count-1,E.width,4)===Ft?Ct.count=Math.max(Ct.count,ee.start+ee.count-Ct.start):(++Vt,ct[Vt]=ee)}ct.length=Vt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Ct=ct.length;yt<Ct;yt++){const ee=ct[yt],$t=Math.floor(ee.start/4),Ft=Math.ceil(ee.count/4),re=$t%E.width,F=Math.floor($t/E.width),Lt=Ft,Dt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,re),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,re,F,Lt,Dt,et,xt,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function $(O,E,et){let xt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=o.TEXTURE_3D);const St=Te(O,E),ct=E.source;i.bindTexture(xt,O.__webglTexture,o.TEXTURE0+et);const Vt=r.get(ct);if(ct.version!==Vt.__version||St===!0){i.activeTexture(o.TEXTURE0+et);const Nt=Oe.getPrimaries(Oe.workingColorSpace),Kt=E.colorSpace===fs?null:Oe.getPrimaries(E.colorSpace),Wt=E.colorSpace===fs||Nt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=A(E.image,!1,l.maxTextureSize);yt=Yt(E,yt);const Ct=f.convert(E.format,E.colorSpace),ee=f.convert(E.type);let $t=L(E.internalFormat,Ct,ee,E.colorSpace,E.isVideoTexture);he(xt,E);let Ft;const re=E.mipmaps,F=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||St===!0,Dt=ct.dataReady,wt=P(E,yt);if(E.isDepthTexture)$t=w(E.format===gl,E.type),Lt&&(F?i.texStorage2D(o.TEXTURE_2D,1,$t,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,$t,yt.width,yt.height,0,Ct,ee,null));else if(E.isDataTexture)if(re.length>0){F&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,re[0].width,re[0].height);for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],F?Dt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data);E.generateMipmaps=!1}else F?(Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,yt.width,yt.height),Dt&&ht(E,yt,Ct,ee)):i.texImage2D(o.TEXTURE_2D,0,$t,yt.width,yt.height,0,Ct,ee,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,re[0].width,re[0].height,yt.depth);for(let Et=0,gt=re.length;Et<gt;Et++)if(Ft=re[Et],E.format!==zi)if(Ct!==null)if(F){if(Dt)if(E.layerUpdates.size>0){const Xt=V_(Ft.width,Ft.height,E.format,E.type);for(const ue of E.layerUpdates){const We=Ft.data.subarray(ue*Xt/Ft.data.BYTES_PER_ELEMENT,(ue+1)*Xt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ue,Ft.width,Ft.height,1,Ct,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,yt.depth,Ct,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,$t,Ft.width,Ft.height,yt.depth,0,Ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Dt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,yt.depth,Ct,ee,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,$t,Ft.width,Ft.height,yt.depth,0,Ct,ee,Ft.data)}else{F&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,re[0].width,re[0].height);for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],E.format!==zi?Ct!==null?F?Dt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Dt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,Et,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data)}else if(E.isDataArrayTexture)if(F){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,yt.width,yt.height,yt.depth),Dt)if(E.layerUpdates.size>0){const Et=V_(yt.width,yt.height,E.format,E.type);for(const gt of E.layerUpdates){const Xt=yt.data.subarray(gt*Et/yt.data.BYTES_PER_ELEMENT,(gt+1)*Et/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,yt.width,yt.height,1,Ct,ee,Xt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ee,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,yt.width,yt.height,yt.depth,0,Ct,ee,yt.data);else if(E.isData3DTexture)F?(Lt&&i.texStorage3D(o.TEXTURE_3D,wt,$t,yt.width,yt.height,yt.depth),Dt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ct,ee,yt.data)):i.texImage3D(o.TEXTURE_3D,0,$t,yt.width,yt.height,yt.depth,0,Ct,ee,yt.data);else if(E.isFramebufferTexture){if(Lt)if(F)i.texStorage2D(o.TEXTURE_2D,wt,$t,yt.width,yt.height);else{let Et=yt.width,gt=yt.height;for(let Xt=0;Xt<wt;Xt++)i.texImage2D(o.TEXTURE_2D,Xt,$t,Et,gt,0,Ct,ee,null),Et>>=1,gt>>=1}}else if(re.length>0){if(F&&Lt){const Et=se(re[0]);i.texStorage2D(o.TEXTURE_2D,wt,$t,Et.width,Et.height)}for(let Et=0,gt=re.length;Et<gt;Et++)Ft=re[Et],F?Dt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ct,ee,Ft):i.texImage2D(o.TEXTURE_2D,Et,$t,Ct,ee,Ft);E.generateMipmaps=!1}else if(F){if(Lt){const Et=se(yt);i.texStorage2D(o.TEXTURE_2D,wt,$t,Et.width,Et.height)}Dt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,ee,yt)}else i.texImage2D(o.TEXTURE_2D,0,$t,Ct,ee,yt);y(E)&&_(xt),Vt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function nt(O,E,et){if(E.image.length!==6)return;const xt=Te(O,E),St=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+et);const ct=r.get(St);if(St.version!==ct.__version||xt===!0){i.activeTexture(o.TEXTURE0+et);const Vt=Oe.getPrimaries(Oe.workingColorSpace),Nt=E.colorSpace===fs?null:Oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===fs||Vt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let gt=0;gt<6;gt++)!Wt&&!yt?Ct[gt]=A(E.image[gt],!0,l.maxCubemapSize):Ct[gt]=yt?E.image[gt].image:E.image[gt],Ct[gt]=Yt(E,Ct[gt]);const ee=Ct[0],$t=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),re=L(E.internalFormat,$t,Ft,E.colorSpace),F=E.isVideoTexture!==!0,Lt=ct.__version===void 0||xt===!0,Dt=St.dataReady;let wt=P(E,ee);he(o.TEXTURE_CUBE_MAP,E);let Et;if(Wt){F&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,ee.width,ee.height);for(let gt=0;gt<6;gt++){Et=Ct[gt].mipmaps;for(let Xt=0;Xt<Et.length;Xt++){const ue=Et[Xt];E.format!==zi?$t!==null?F?Dt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,ue.width,ue.height,$t,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,re,ue.width,ue.height,0,ue.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,ue.width,ue.height,$t,Ft,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,re,ue.width,ue.height,0,$t,Ft,ue.data)}}}else{if(Et=E.mipmaps,F&&Lt){Et.length>0&&wt++;const gt=se(Ct[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){F?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ct[gt].width,Ct[gt].height,$t,Ft,Ct[gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,Ct[gt].width,Ct[gt].height,0,$t,Ft,Ct[gt].data);for(let Xt=0;Xt<Et.length;Xt++){const We=Et[Xt].image[gt].image;F?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,We.width,We.height,$t,Ft,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,re,We.width,We.height,0,$t,Ft,We.data)}}else{F?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,$t,Ft,Ct[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,$t,Ft,Ct[gt]);for(let Xt=0;Xt<Et.length;Xt++){const ue=Et[Xt];F?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,$t,Ft,ue.image[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,re,$t,Ft,ue.image[gt])}}}y(E)&&_(o.TEXTURE_CUBE_MAP),ct.__version=St.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Mt(O,E,et,xt,St,ct){const Vt=f.convert(et.format,et.colorSpace),Nt=f.convert(et.type),Kt=L(et.internalFormat,Vt,Nt,et.colorSpace),Wt=r.get(E),yt=r.get(et);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){const Ct=Math.max(1,E.width>>ct),ee=Math.max(1,E.height>>ct);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ct,Kt,Ct,ee,E.depth,0,Vt,Nt,null):i.texImage2D(St,ct,Kt,Ct,ee,0,Vt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,St,yt.__webglTexture,0,te(E)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,St,yt.__webglTexture,ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pt(O,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const xt=E.depthTexture,St=xt&&xt.isDepthTexture?xt.type:null,ct=w(E.stencilBuffer,St),Vt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=te(E);Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ct,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ct,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ct,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,O)}else{const xt=E.textures;for(let St=0;St<xt.length;St++){const ct=xt[St],Vt=f.convert(ct.format,ct.colorSpace),Nt=f.convert(ct.type),Kt=L(ct.internalFormat,Vt,Nt,ct.colorSpace),Wt=te(E);et&&Bt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Kt,E.width,E.height):Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=r.get(E.depthTexture);xt.__renderTarget=E,(!xt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);const St=xt.__webglTexture,ct=te(E);if(E.depthTexture.format===xl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(E.depthTexture.format===gl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function bt(O){const E=r.get(O),et=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const xt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){const St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",St)};xt.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=xt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const xt=O.texture.mipmaps;xt&&xt.length>0?Rt(E.__webglFramebuffer[0],O):Rt(E.__webglFramebuffer,O)}else if(et){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=o.createRenderbuffer(),Pt(E.__webglDepthbuffer[xt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ct)}}else{const xt=O.texture.mipmaps;if(xt&&xt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Pt(E.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ct)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(O,E,et){const xt=r.get(O);E!==void 0&&Mt(xt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&bt(O)}function oe(O){const E=O.texture,et=r.get(O),xt=r.get(E);O.addEventListener("dispose",I);const St=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Vt=St.length>1;if(Vt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=E.version,h.memory.textures++),ct){et.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Nt]=[];for(let Kt=0;Kt<E.mipmaps.length;Kt++)et.__webglFramebuffer[Nt][Kt]=o.createFramebuffer()}else et.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)et.__webglFramebuffer[Nt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Nt=0,Kt=St.length;Nt<Kt;Nt++){const Wt=r.get(St[Nt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Bt(O)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Nt=0;Nt<St.length;Nt++){const Kt=St[Nt];et.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt]);const Wt=f.convert(Kt.format,Kt.colorSpace),yt=f.convert(Kt.type),Ct=L(Kt.internalFormat,Wt,yt,Kt.colorSpace,O.isXRRenderTarget===!0),ee=te(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Ct,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Pt(et.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ct){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),he(o.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Mt(et.__webglFramebuffer[Nt][Kt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Kt);else Mt(et.__webglFramebuffer[Nt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(E)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Nt=0,Kt=St.length;Nt<Kt;Nt++){const Wt=St[Nt],yt=r.get(Wt);let Ct=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,yt.__webglTexture),he(Ct,Wt),Mt(et.__webglFramebuffer,O,Wt,o.COLOR_ATTACHMENT0+Nt,Ct,0),y(Wt)&&_(Ct)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,xt.__webglTexture),he(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Mt(et.__webglFramebuffer[Kt],O,E,o.COLOR_ATTACHMENT0,Nt,Kt);else Mt(et.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Nt,0);y(E)&&_(Nt),i.unbindTexture()}O.depthBuffer&&bt(O)}function Xe(O){const E=O.textures;for(let et=0,xt=E.length;et<xt;et++){const St=E[et];if(y(St)){const ct=N(O),Vt=r.get(St).__webglTexture;i.bindTexture(ct,Vt),_(ct),i.unbindTexture()}}}const H=[],le=[];function Jt(O){if(O.samples>0){if(Bt(O)===!1){const E=O.textures,et=O.width,xt=O.height;let St=o.COLOR_BUFFER_BIT;const ct=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=r.get(O),Nt=E.length>1;if(Nt)for(let Wt=0;Wt<E.length;Wt++)i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Kt=O.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,yt,0)}o.blitFramebuffer(0,0,et,xt,0,0,et,xt,St,o.NEAREST),g===!0&&(H.length=0,le.length=0,H.push(o.COLOR_ATTACHMENT0+Wt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(H.push(ct),le.push(ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<E.length;Wt++){i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const yt=r.get(E[Wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,yt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&g){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function te(O){return Math.min(l.maxSamples,O.samples)}function Bt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(O){const E=h.render.frame;v.get(O)!==E&&(v.set(O,E),O.update())}function Yt(O,E){const et=O.colorSpace,xt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==ro&&et!==fs&&(Oe.getTransfer(et)===qe?(xt!==zi||St!==Ji)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",et)),E}function se(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=Z,this.setTexture2D=ut,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Bt}function $A(o,e){function i(r,l=fs){let f;const h=Oe.getTransfer(l);if(r===Ji)return o.UNSIGNED_BYTE;if(r===Bp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Fp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Sv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===yv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===_v)return o.BYTE;if(r===vv)return o.SHORT;if(r===pl)return o.UNSIGNED_SHORT;if(r===Ip)return o.INT;if(r===Zs)return o.UNSIGNED_INT;if(r===Ta)return o.FLOAT;if(r===lo)return o.HALF_FLOAT;if(r===Mv)return o.ALPHA;if(r===bv)return o.RGB;if(r===zi)return o.RGBA;if(r===xl)return o.DEPTH_COMPONENT;if(r===gl)return o.DEPTH_STENCIL;if(r===Ev)return o.RED;if(r===Hp)return o.RED_INTEGER;if(r===Gp)return o.RG;if(r===Vp)return o.RG_INTEGER;if(r===Xp)return o.RGBA_INTEGER;if(r===_c||r===vc||r===Sc||r===yc)if(h===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===_c)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===_c)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ap||r===sp||r===rp||r===op)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===ap)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===op)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lp||r===up||r===cp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===lp||r===up)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===cp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fp||r===hp||r===dp||r===pp||r===mp||r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===Mp||r===bp||r===Ep)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===fp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===dp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ep)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Tp||r===Ap||r===Rp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Tp)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ap)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cp||r===Dp||r===wp||r===Up)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Cp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Dp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Up)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ml?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`;class n2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Fv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Da({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ca(new yl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i2 extends Js{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",g=1,m=null,v=null,p=null,S=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",y=new n2,_={},N=i.getContextAttributes();let L=null,w=null;const P=[],U=[],I=new de;let X=null;const D=new Ei;D.viewport=new sn;const R=new Ei;R.viewport=new sn;const V=[D,R],Z=new SE;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=P[$];return nt===void 0&&(nt=new Od,P[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=P[$];return nt===void 0&&(nt=new Od,P[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=P[$];return nt===void 0&&(nt=new Od,P[$]=nt),nt.getHandSpace()};function ut($){const nt=U.indexOf($.inputSource);if(nt===-1)return;const Mt=P[nt];Mt!==void 0&&(Mt.update($.inputSource,$.frame,m||h),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){l.removeEventListener("select",ut),l.removeEventListener("selectstart",ut),l.removeEventListener("selectend",ut),l.removeEventListener("squeeze",ut),l.removeEventListener("squeezestart",ut),l.removeEventListener("squeezeend",ut),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",ot);for(let $=0;$<P.length;$++){const nt=U[$];nt!==null&&(U[$]=null,P[$].disconnect(nt))}st=null,ft=null,y.reset();for(const $ in _)delete _[$];e.setRenderTarget(L),M=null,S=null,p=null,l=null,w=null,ht.stop(),r.isPresenting=!1,e.setPixelRatio(X),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",ut),l.addEventListener("selectstart",ut),l.addEventListener("selectend",ut),l.addEventListener("squeeze",ut),l.addEventListener("squeezestart",ut),l.addEventListener("squeezeend",ut),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",ot),N.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(I),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,Rt=null;N.depth&&(Rt=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=N.stencil?gl:xl,Pt=N.stencil?ml:Zs);const bt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(bt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),w=new Qs(S.textureWidth,S.textureHeight,{format:zi,type:Ji,depthTexture:new Bv(S.textureWidth,S.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),w=new Qs(M.framebufferWidth,M.framebufferHeight,{format:zi,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await l.requestReferenceSpace(d),ht.setContext(l),ht.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot($){for(let nt=0;nt<$.removed.length;nt++){const Mt=$.removed[nt],Pt=U.indexOf(Mt);Pt>=0&&(U[Pt]=null,P[Pt].disconnect(Mt))}for(let nt=0;nt<$.added.length;nt++){const Mt=$.added[nt];let Pt=U.indexOf(Mt);if(Pt===-1){for(let bt=0;bt<P.length;bt++)if(bt>=U.length){U.push(Mt),Pt=bt;break}else if(U[bt]===null){U[bt]=Mt,Pt=bt;break}if(Pt===-1)break}const Rt=P[Pt];Rt&&Rt.connect(Mt)}}const Q=new at,_t=new at;function vt($,nt,Mt){Q.setFromMatrixPosition(nt.matrixWorld),_t.setFromMatrixPosition(Mt.matrixWorld);const Pt=Q.distanceTo(_t),Rt=nt.projectionMatrix.elements,bt=Mt.projectionMatrix.elements,Gt=Rt[14]/(Rt[10]-1),oe=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],H=(Rt[9]-1)/Rt[5],le=(Rt[8]-1)/Rt[0],Jt=(bt[8]+1)/bt[0],te=Gt*le,Bt=Gt*Jt,Be=Pt/(-le+Jt),Yt=Be*-le;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Yt),$.translateZ(Be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const se=Gt+Be,O=oe+Be,E=te-Yt,et=Bt+(Pt-Yt),xt=Xe*oe/O*se,St=H*oe/O*se;$.projectionMatrix.makePerspective(E,et,xt,St,se,O),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function qt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let nt=$.near,Mt=$.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),Z.near=R.near=D.near=nt,Z.far=R.far=D.far=Mt,(st!==Z.near||ft!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),st=Z.near,ft=Z.far),Z.layers.mask=$.layers.mask|6,D.layers.mask=Z.layers.mask&3,R.layers.mask=Z.layers.mask&5;const Pt=$.parent,Rt=Z.cameras;qt(Z,Pt);for(let bt=0;bt<Rt.length;bt++)qt(Rt[bt],Pt);Rt.length===2?vt(Z,D,R):Z.projectionMatrix.copy(D.projectionMatrix),he($,Z,Pt)};function he($,nt,Mt){Mt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Np*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&M===null))return g},this.setFoveation=function($){g=$,S!==null&&(S.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function($){return _[$]};let Te=null;function B($,nt){if(v=nt.getViewerPose(m||h),T=nt,v!==null){const Mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(w,M.framebuffer),e.setRenderTarget(w));let Pt=!1;Mt.length!==Z.cameras.length&&(Z.cameras.length=0,Pt=!0);for(let oe=0;oe<Mt.length;oe++){const Xe=Mt[oe];let H=null;if(M!==null)H=M.getViewport(Xe);else{const Jt=p.getViewSubImage(S,Xe);H=Jt.viewport,oe===0&&(e.setRenderTargetTextures(w,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(w))}let le=V[oe];le===void 0&&(le=new Ei,le.layers.enable(oe),le.viewport=new sn,V[oe]=le),le.matrix.fromArray(Xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(H.x,H.y,H.width,H.height),oe===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Pt===!0&&Z.cameras.push(le)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){p=r.getBinding();const oe=p.getDepthInformation(Mt[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,l.renderState)}if(Rt&&Rt.includes("camera-access")&&A){e.state.unbindTexture(),p=r.getBinding();for(let oe=0;oe<Mt.length;oe++){const Xe=Mt[oe].camera;if(Xe){let H=_[Xe];H||(H=new Fv,_[Xe]=H);const le=p.getCameraImage(Xe);H.sourceTexture=le}}}}for(let Mt=0;Mt<P.length;Mt++){const Pt=U[Mt],Rt=P[Mt];Pt!==null&&Rt!==void 0&&Rt.update(Pt,nt,m||h)}Te&&Te($,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),T=null}const ht=new Vv;ht.setAnimationLoop(B),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const qs=new $i,a2=new rn;function s2(o,e){function i(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,Ov(o)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function l(y,_,N,L,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(y,_):_.isMeshToonMaterial?(f(y,_),p(y,_)):_.isMeshPhongMaterial?(f(y,_),v(y,_)):_.isMeshStandardMaterial?(f(y,_),S(y,_),_.isMeshPhysicalMaterial&&M(y,_,w)):_.isMeshMatcapMaterial?(f(y,_),T(y,_)):_.isMeshDepthMaterial?f(y,_):_.isMeshDistanceMaterial?(f(y,_),A(y,_)):_.isMeshNormalMaterial?f(y,_):_.isLineBasicMaterial?(h(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?g(y,_,N,L):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,i(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===$n&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,i(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===$n&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,i(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,i(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const N=e.get(_),L=N.envMap,w=N.envMapRotation;L&&(y.envMap.value=L,qs.copy(w),qs.x*=-1,qs.y*=-1,qs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),y.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(qs)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,y.aoMapTransform))}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function g(y,_,N,L){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*N,y.scale.value=L*.5,_.map&&(y.map.value=_.map,i(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function v(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function p(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function S(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,N){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===$n&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,_){_.matcap&&(y.matcap.value=_.matcap)}function A(y,_){const N=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function r2(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(N,L){const w=L.program;r.uniformBlockBinding(N,w)}function m(N,L){let w=l[N.id];w===void 0&&(T(N),w=v(N),l[N.id]=w,N.addEventListener("dispose",y));const P=L.program;r.updateUBOMapping(N,P);const U=e.render.frame;f[N.id]!==U&&(S(N),f[N.id]=U)}function v(N){const L=p();N.__bindingPointIndex=L;const w=o.createBuffer(),P=N.__size,U=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,P,U),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function p(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(N){const L=l[N.id],w=N.uniforms,P=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let U=0,I=w.length;U<I;U++){const X=Array.isArray(w[U])?w[U]:[w[U]];for(let D=0,R=X.length;D<R;D++){const V=X[D];if(M(V,U,D,P)===!0){const Z=V.__offset,st=Array.isArray(V.value)?V.value:[V.value];let ft=0;for(let ut=0;ut<st.length;ut++){const Y=st[ut],ot=A(Y);typeof Y=="number"||typeof Y=="boolean"?(V.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,Z+ft,V.__data)):Y.isMatrix3?(V.__data[0]=Y.elements[0],V.__data[1]=Y.elements[1],V.__data[2]=Y.elements[2],V.__data[3]=0,V.__data[4]=Y.elements[3],V.__data[5]=Y.elements[4],V.__data[6]=Y.elements[5],V.__data[7]=0,V.__data[8]=Y.elements[6],V.__data[9]=Y.elements[7],V.__data[10]=Y.elements[8],V.__data[11]=0):(Y.toArray(V.__data,ft),ft+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(N,L,w,P){const U=N.value,I=L+"_"+w;if(P[I]===void 0)return typeof U=="number"||typeof U=="boolean"?P[I]=U:P[I]=U.clone(),!0;{const X=P[I];if(typeof U=="number"||typeof U=="boolean"){if(X!==U)return P[I]=U,!0}else if(X.equals(U)===!1)return X.copy(U),!0}return!1}function T(N){const L=N.uniforms;let w=0;const P=16;for(let I=0,X=L.length;I<X;I++){const D=Array.isArray(L[I])?L[I]:[L[I]];for(let R=0,V=D.length;R<V;R++){const Z=D[R],st=Array.isArray(Z.value)?Z.value:[Z.value];for(let ft=0,ut=st.length;ft<ut;ft++){const Y=st[ft],ot=A(Y),Q=w%P,_t=Q%ot.boundary,vt=Q+_t;w+=_t,vt!==0&&P-vt<ot.storage&&(w+=P-vt),Z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=ot.storage}}}const U=w%P;return U>0&&(w+=P-U),N.__size=w,N.__cache={},this}function A(N){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=48,L.storage=48):N.isMatrix4?(L.boundary=64,L.storage=64):N.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):fe("WebGLRenderer: Unsupported uniform value type.",N),L}function y(N){const L=N.target;L.removeEventListener("dispose",y);const w=h.indexOf(L.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete f[L.id]}function _(){for(const N in l)o.deleteBuffer(l[N]);h=[],l={},f={}}return{bind:g,update:m,dispose:_}}const o2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let ya=null;function l2(){return ya===null&&(ya=new oE(o2,32,32,Gp,lo),ya.minFilter=Ti,ya.magFilter=Ti,ya.wrapS=Ea,ya.wrapT=Ea,ya.generateMipmaps=!1,ya.needsUpdate=!0),ya}class u2{constructor(e={}){const{canvas:i=Nb(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Set([Xp,Vp,Hp]),A=new Set([Ji,Zs,pl,ml,Bp,Fp]),y=new Uint32Array(4),_=new Int32Array(4);let N=null,L=null;const w=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let I=!1;this._outputColorSpace=bi;let X=0,D=0,R=null,V=-1,Z=null;const st=new sn,ft=new sn;let ut=null;const Y=new Ce(0);let ot=0,Q=i.width,_t=i.height,vt=1,qt=null,he=null;const Te=new sn(0,0,Q,_t),B=new sn(0,0,Q,_t);let ht=!1;const $=new Yp;let nt=!1,Mt=!1;const Pt=new rn,Rt=new at,bt=new sn,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Xe(){return R===null?vt:1}let H=r;function le(C,j){return i.getContext(C,j)}try{const C={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${zp}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",gt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),H===null){const j="webgl2";if(H=le(j,C),H===null)throw le(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Jt,te,Bt,Be,Yt,se,O,E,et,xt,St,ct,Vt,Nt,Kt,Wt,yt,Ct,ee,$t,Ft,re,F,Lt;function Dt(){Jt=new gT(H),Jt.init(),re=new $A(H,Jt),te=new lT(H,Jt,e,re),Bt=new QA(H,Jt),te.reversedDepthBuffer&&S&&Bt.buffers.depth.setReversed(!0),Be=new ST(H),Yt=new BA,se=new JA(H,Jt,Bt,Yt,te,re,Be),O=new cT(U),E=new xT(U),et=new EE(H),F=new rT(H,et),xt=new _T(H,et,Be,F),St=new MT(H,xt,et,Be),ee=new yT(H,te,se),Wt=new uT(Yt),ct=new IA(U,O,E,Jt,te,F,Wt),Vt=new s2(U,Yt),Nt=new HA,Kt=new YA(Jt),Ct=new sT(U,O,E,Bt,St,M,g),yt=new ZA(U,St,te),Lt=new r2(H,Be,te,Bt),$t=new oT(H,Jt,Be),Ft=new vT(H,Jt,Be),Be.programs=ct.programs,U.capabilities=te,U.extensions=Jt,U.properties=Yt,U.renderLists=Nt,U.shadowMap=yt,U.state=Bt,U.info=Be}Dt();const wt=new i2(U,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(Q,_t,!1))},this.getSize=function(C){return C.set(Q,_t)},this.setSize=function(C,j,rt=!0){if(wt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,_t=j,i.width=Math.floor(C*vt),i.height=Math.floor(j*vt),rt===!0&&(i.style.width=C+"px",i.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Q*vt,_t*vt).floor()},this.setDrawingBufferSize=function(C,j,rt){Q=C,_t=j,vt=rt,i.width=Math.floor(C*rt),i.height=Math.floor(j*rt),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,j,rt,lt){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,j,rt,lt),Bt.viewport(st.copy(Te).multiplyScalar(vt).round())},this.getScissor=function(C){return C.copy(B)},this.setScissor=function(C,j,rt,lt){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,j,rt,lt),Bt.scissor(ft.copy(B).multiplyScalar(vt).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){Bt.setScissorTest(ht=C)},this.setOpaqueSort=function(C){qt=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,rt=!0){let lt=0;if(C){let K=!1;if(R!==null){const Tt=R.texture.format;K=T.has(Tt)}if(K){const Tt=R.texture.type,At=A.has(Tt),Ot=Ct.getClearColor(),It=Ct.getClearAlpha(),ne=Ot.r,ae=Ot.g,Qt=Ot.b;At?(y[0]=ne,y[1]=ae,y[2]=Qt,y[3]=It,H.clearBufferuiv(H.COLOR,0,y)):(_[0]=ne,_[1]=ae,_[2]=Qt,_[3]=It,H.clearBufferiv(H.COLOR,0,_))}else lt|=H.COLOR_BUFFER_BIT}j&&(lt|=H.DEPTH_BUFFER_BIT),rt&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",gt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Ct.dispose(),Nt.dispose(),Kt.dispose(),Yt.dispose(),O.dispose(),E.dispose(),St.dispose(),F.dispose(),Lt.dispose(),ct.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ml),wt.removeEventListener("sessionend",bl),ta.stop()};function Et(C){C.preventDefault(),__("WebGLRenderer: Context Lost."),I=!0}function gt(){__("WebGLRenderer: Context Restored."),I=!1;const C=Be.autoReset,j=yt.enabled,rt=yt.autoUpdate,lt=yt.needsUpdate,K=yt.type;Dt(),Be.autoReset=C,yt.enabled=j,yt.autoUpdate=rt,yt.needsUpdate=lt,yt.type=K}function Xt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const j=C.target;j.removeEventListener("dispose",ue),We(j)}function We(C){we(C),Yt.remove(C)}function we(C){const j=Yt.get(C).programs;j!==void 0&&(j.forEach(function(rt){ct.releaseProgram(rt)}),C.isShaderMaterial&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,rt,lt,K,Tt){j===null&&(j=Gt);const At=K.isMesh&&K.matrixWorld.determinant()<0,Ot=Tl(C,j,rt,lt,K);Bt.setMaterial(lt,At);let It=rt.index,ne=1;if(lt.wireframe===!0){if(It=xt.getWireframeAttribute(rt),It===void 0)return;ne=2}const ae=rt.drawRange,Qt=rt.attributes.position;let ve=ae.start*ne,Ue=(ae.start+ae.count)*ne;Tt!==null&&(ve=Math.max(ve,Tt.start*ne),Ue=Math.min(Ue,(Tt.start+Tt.count)*ne)),It!==null?(ve=Math.max(ve,0),Ue=Math.min(Ue,It.count)):Qt!=null&&(ve=Math.max(ve,0),Ue=Math.min(Ue,Qt.count));const je=Ue-ve;if(je<0||je===1/0)return;F.setup(K,lt,Ot,rt,It);let Ze,De=$t;if(It!==null&&(Ze=et.get(It),De=Ft,De.setIndex(Ze)),K.isMesh)lt.wireframe===!0?(Bt.setLineWidth(lt.wireframeLinewidth*Xe()),De.setMode(H.LINES)):De.setMode(H.TRIANGLES);else if(K.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),Bt.setLineWidth(jt*Xe()),K.isLineSegments?De.setMode(H.LINES):K.isLineLoop?De.setMode(H.LINE_LOOP):De.setMode(H.LINE_STRIP)}else K.isPoints?De.setMode(H.POINTS):K.isSprite&&De.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)_l("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))De.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,Fe=K._multiDrawCounts,Se=K._multiDrawCount,Le=It?et.get(It).bytesPerElement:1,ea=Yt.get(lt).currentProgram.getUniforms();for(let On=0;On<Se;On++)ea.setValue(H,"_gl_DrawID",On),De.render(jt[On]/Le,Fe[On])}else if(K.isInstancedMesh)De.renderInstances(ve,je,K.count);else if(rt.isInstancedBufferGeometry){const jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Fe=Math.min(rt.instanceCount,jt);De.renderInstances(ve,je,Fe)}else De.render(ve,je)};function $e(C,j,rt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,Ii(C,j,rt),C.side=ms,C.needsUpdate=!0,Ii(C,j,rt),C.side=ba):Ii(C,j,rt)}this.compile=function(C,j,rt=null){rt===null&&(rt=C),L=Kt.get(rt),L.init(j),P.push(L),rt.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),C!==rt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),L.setupLights();const lt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let At=0;At<Tt.length;At++){const Ot=Tt[At];$e(Ot,rt,K),lt.add(Ot)}else $e(Tt,rt,K),lt.add(Tt)}),L=P.pop(),lt},this.compileAsync=function(C,j,rt=null){const lt=this.compile(C,j,rt);return new Promise(K=>{function Tt(){if(lt.forEach(function(At){Yt.get(At).currentProgram.isReady()&&lt.delete(At)}),lt.size===0){K(C);return}setTimeout(Tt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let cn=null;function Bn(C){cn&&cn(C)}function Ml(){ta.stop()}function bl(){ta.start()}const ta=new Vv;ta.setAnimationLoop(Bn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(C){cn=C,wt.setAnimationLoop(C),C===null?ta.stop():ta.start()},wt.addEventListener("sessionstart",Ml),wt.addEventListener("sessionend",bl),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(j),j=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,j,R),L=Kt.get(C,P.length),L.init(j),P.push(L),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(Pt,Ki,j.reversedDepth),Mt=this.localClippingEnabled,nt=Wt.init(this.clippingPlanes,Mt),N=Nt.get(C,w.length),N.init(),w.push(N),wt.enabled===!0&&wt.isPresenting===!0){const Tt=U.xr.getDepthSensingMesh();Tt!==null&&wa(Tt,j,-1/0,U.sortObjects)}wa(C,j,0,U.sortObjects),N.finish(),U.sortObjects===!0&&N.sort(qt,he),oe=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,oe&&Ct.addToRenderList(N,C),this.info.render.frame++,nt===!0&&Wt.beginShadows();const rt=L.state.shadowsArray;yt.render(rt,C,j),nt===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=N.opaque,K=N.transmissive;if(L.setupLights(),j.isArrayCamera){const Tt=j.cameras;if(K.length>0)for(let At=0,Ot=Tt.length;At<Ot;At++){const It=Tt[At];gs(lt,K,C,It)}oe&&Ct.render(C);for(let At=0,Ot=Tt.length;At<Ot;At++){const It=Tt[At];xs(N,C,It,It.viewport)}}else K.length>0&&gs(lt,K,C,j),oe&&Ct.render(C),xs(N,C,j);R!==null&&D===0&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(U,C,j),F.resetDefaultState(),V=-1,Z=null,P.pop(),P.length>0?(L=P[P.length-1],nt===!0&&Wt.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,w.pop(),w.length>0?N=w[w.length-1]:N=null};function wa(C,j,rt,lt){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){lt&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const At=St.update(C),Ot=C.material;Ot.visible&&N.push(C,At,Ot,rt,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const At=St.update(C),Ot=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),bt.copy(At.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ot)){const It=At.groups;for(let ne=0,ae=It.length;ne<ae;ne++){const Qt=It[ne],ve=Ot[Qt.materialIndex];ve&&ve.visible&&N.push(C,At,ve,rt,bt.z,Qt)}}else Ot.visible&&N.push(C,At,Ot,rt,bt.z,null)}}const Tt=C.children;for(let At=0,Ot=Tt.length;At<Ot;At++)wa(Tt[At],j,rt,lt)}function xs(C,j,rt,lt){const{opaque:K,transmissive:Tt,transparent:At}=C;L.setupLightsView(rt),nt===!0&&Wt.setGlobalState(U.clippingPlanes,rt),lt&&Bt.viewport(st.copy(lt)),K.length>0&&hi(K,j,rt),Tt.length>0&&hi(Tt,j,rt),At.length>0&&hi(At,j,rt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function gs(C,j,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;L.state.transmissionRenderTarget[lt.id]===void 0&&(L.state.transmissionRenderTarget[lt.id]=new Qs(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?lo:Ji,minFilter:js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Tt=L.state.transmissionRenderTarget[lt.id],At=lt.viewport||st;Tt.setSize(At.z*U.transmissionResolutionScale,At.w*U.transmissionResolutionScale);const Ot=U.getRenderTarget(),It=U.getActiveCubeFace(),ne=U.getActiveMipmapLevel();U.setRenderTarget(Tt),U.getClearColor(Y),ot=U.getClearAlpha(),ot<1&&U.setClearColor(16777215,.5),U.clear(),oe&&Ct.render(rt);const ae=U.toneMapping;U.toneMapping=ps;const Qt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),L.setupLightsView(lt),nt===!0&&Wt.setGlobalState(U.clippingPlanes,lt),hi(C,rt,lt),se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ue=0,je=j.length;Ue<je;Ue++){const Ze=j[Ue],{object:De,geometry:jt,material:Fe,group:Se}=Ze;if(Fe.side===ba&&De.layers.test(lt.layers)){const Le=Fe.side;Fe.side=$n,Fe.needsUpdate=!0,_s(De,rt,lt,jt,Fe,Se),Fe.side=Le,Fe.needsUpdate=!0,ve=!0}}ve===!0&&(se.updateMultisampleRenderTarget(Tt),se.updateRenderTargetMipmap(Tt))}U.setRenderTarget(Ot,It,ne),U.setClearColor(Y,ot),Qt!==void 0&&(lt.viewport=Qt),U.toneMapping=ae}function hi(C,j,rt){const lt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Tt=C.length;K<Tt;K++){const At=C[K],{object:Ot,geometry:It,group:ne}=At;let ae=At.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Ot.layers.test(rt.layers)&&_s(Ot,j,rt,It,ae,ne)}}function _s(C,j,rt,lt,K,Tt){C.onBeforeRender(U,j,rt,lt,K,Tt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(U,j,rt,lt,C,Tt),K.transparent===!0&&K.side===ba&&K.forceSinglePass===!1?(K.side=$n,K.needsUpdate=!0,U.renderBufferDirect(rt,j,lt,K,C,Tt),K.side=ms,K.needsUpdate=!0,U.renderBufferDirect(rt,j,lt,K,C,Tt),K.side=ba):U.renderBufferDirect(rt,j,lt,K,C,Tt),C.onAfterRender(U,j,rt,lt,K,Tt)}function Ii(C,j,rt){j.isScene!==!0&&(j=Gt);const lt=Yt.get(C),K=L.state.lights,Tt=L.state.shadowsArray,At=K.state.version,Ot=ct.getParameters(C,K.state,Tt,j,rt),It=ct.getProgramCacheKey(Ot);let ne=lt.programs;lt.environment=C.isMeshStandardMaterial?j.environment:null,lt.fog=j.fog,lt.envMap=(C.isMeshStandardMaterial?E:O).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",ue),ne=new Map,lt.programs=ne);let ae=ne.get(It);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===At)return El(C,Ot),ae}else Ot.uniforms=ct.getUniforms(C),C.onBeforeCompile(Ot,U),ae=ct.acquireProgram(Ot,It),ne.set(It,ae),lt.uniforms=Ot.uniforms;const Qt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=Wt.uniform),El(C,Ot),lt.needsLights=vs(C),lt.lightsStateVersion=At,lt.needsLights&&(Qt.ambientLightColor.value=K.state.ambient,Qt.lightProbe.value=K.state.probe,Qt.directionalLights.value=K.state.directional,Qt.directionalLightShadows.value=K.state.directionalShadow,Qt.spotLights.value=K.state.spot,Qt.spotLightShadows.value=K.state.spotShadow,Qt.rectAreaLights.value=K.state.rectArea,Qt.ltc_1.value=K.state.rectAreaLTC1,Qt.ltc_2.value=K.state.rectAreaLTC2,Qt.pointLights.value=K.state.point,Qt.pointLightShadows.value=K.state.pointShadow,Qt.hemisphereLights.value=K.state.hemi,Qt.directionalShadowMap.value=K.state.directionalShadowMap,Qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qt.spotShadowMap.value=K.state.spotShadowMap,Qt.spotLightMatrix.value=K.state.spotLightMatrix,Qt.spotLightMap.value=K.state.spotLightMap,Qt.pointShadowMap.value=K.state.pointShadowMap,Qt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function ho(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=bc.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function El(C,j){const rt=Yt.get(C);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Tl(C,j,rt,lt,K){j.isScene!==!0&&(j=Gt),se.resetTextureUnits();const Tt=j.fog,At=lt.isMeshStandardMaterial?j.environment:null,Ot=R===null?U.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ro,It=(lt.isMeshStandardMaterial?E:O).get(lt.envMap||At),ne=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!rt.morphAttributes.position,ve=!!rt.morphAttributes.normal,Ue=!!rt.morphAttributes.color;let je=ps;lt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(je=U.toneMapping);const Ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,De=Ze!==void 0?Ze.length:0,jt=Yt.get(lt),Fe=L.state.lights;if(nt===!0&&(Mt===!0||C!==Z)){const yn=C===Z&&lt.id===V;Wt.setState(lt,C,yn)}let Se=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Fe.state.version||jt.outputColorSpace!==Ot||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==It||lt.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Wt.numPlanes||jt.numIntersection!==Wt.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==ve||jt.morphColors!==Ue||jt.toneMapping!==je||jt.morphTargetsCount!==De)&&(Se=!0):(Se=!0,jt.__version=lt.version);let Le=jt.currentProgram;Se===!0&&(Le=Ii(lt,j,K));let ea=!1,On=!1,Ua=!1;const Pe=Le.getUniforms(),on=jt.uniforms;if(Bt.useProgram(Le.program)&&(ea=!0,On=!0,Ua=!0),lt.id!==V&&(V=lt.id,On=!0),ea||Z!==C){Bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",C.projectionMatrix),Pe.setValue(H,"viewMatrix",C.matrixWorldInverse);const Rn=Pe.map.cameraPosition;Rn!==void 0&&Rn.setValue(H,Rt.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,On=!0,Ua=!0)}if(K.isSkinnedMesh){Pe.setOptional(H,K,"bindMatrix"),Pe.setOptional(H,K,"bindMatrixInverse");const yn=K.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Pe.setValue(H,"boneTexture",yn.boneTexture,se))}K.isBatchedMesh&&(Pe.setOptional(H,K,"batchingTexture"),Pe.setValue(H,"batchingTexture",K._matricesTexture,se),Pe.setOptional(H,K,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",K._indirectTexture,se),Pe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",K._colorsTexture,se));const qn=rt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ee.update(K,rt,Le),(On||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Pe.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=l2()),On&&(Pe.setValue(H,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&po(on,Ua),Tt&&lt.fog===!0&&Vt.refreshFogUniforms(on,Tt),Vt.refreshMaterialUniforms(on,lt,vt,_t,L.state.transmissionRenderTarget[C.id]),bc.upload(H,ho(jt),on,se)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(bc.upload(H,ho(jt),on,se),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(H,"center",K.center),Pe.setValue(H,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(H,"normalMatrix",K.normalMatrix),Pe.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const yn=lt.uniformsGroups;for(let Rn=0,mo=yn.length;Rn<mo;Rn++){const ge=yn[Rn];Lt.update(ge,Le),Lt.bind(ge,Le)}}return Le}function po(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function vs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,j,rt){const lt=Yt.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Yt.get(C.texture).__webglTexture=j,Yt.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const rt=Yt.get(C);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const Pc=H.createFramebuffer();this.setRenderTarget=function(C,j=0,rt=0){R=C,X=j,D=rt;let lt=!0,K=null,Tt=!1,At=!1;if(C){const It=Yt.get(C);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(It.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(It.__hasExternalTextures)se.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Qt=C.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(C.width!==Qt.image.width||C.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}const ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(At=!0);const ae=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[j])?K=ae[j][rt]:K=ae[j],Tt=!0):C.samples>0&&se.useMultisampledRTT(C)===!1?K=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?K=ae[rt]:K=ae,st.copy(C.viewport),ft.copy(C.scissor),ut=C.scissorTest}else st.copy(Te).multiplyScalar(vt).floor(),ft.copy(B).multiplyScalar(vt).floor(),ut=ht;if(rt!==0&&(K=Pc),Bt.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Bt.drawBuffers(C,K),Bt.viewport(st),Bt.scissor(ft),Bt.setScissorTest(ut),Tt){const It=Yt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,It.__webglTexture,rt)}else if(At){const It=j;for(let ne=0;ne<C.textures.length;ne++){const ae=Yt.get(C.textures[ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ne,ae.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){const It=Yt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,rt)}V=-1},this.readRenderTargetPixels=function(C,j,rt,lt,K,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){Bt.bindFramebuffer(H.FRAMEBUFFER,It);try{const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Qt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),Tt))}finally{const ne=R!==null?Yt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,j,rt,lt,K,Tt,At,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K){Bt.bindFramebuffer(H.FRAMEBUFFER,It);const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),0);const Ue=R!==null?Yt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,Ue);const je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Lb(H,je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.deleteBuffer(ve),H.deleteSync(je),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,rt=0){const lt=Math.pow(2,-rt),K=Math.floor(C.image.width*lt),Tt=Math.floor(C.image.height*lt),At=j!==null?j.x:0,Ot=j!==null?j.y:0;se.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,rt,0,0,At,Ot,K,Tt),Bt.unbindTexture()};const Al=H.createFramebuffer(),Rl=H.createFramebuffer();this.copyTextureToTexture=function(C,j,rt=null,lt=null,K=0,Tt=null){Tt===null&&(K!==0?(_l("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=K,K=0):Tt=0);let At,Ot,It,ne,ae,Qt,ve,Ue,je;const Ze=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(rt!==null)At=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,It=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,ae=rt.min.y,Qt=rt.isBox3?rt.min.z:0;else{const qn=Math.pow(2,-K);At=Math.floor(Ze.width*qn),Ot=Math.floor(Ze.height*qn),C.isDataArrayTexture?It=Ze.depth:C.isData3DTexture?It=Math.floor(Ze.depth*qn):It=1,ne=0,ae=0,Qt=0}lt!==null?(ve=lt.x,Ue=lt.y,je=lt.z):(ve=0,Ue=0,je=0);const De=re.convert(j.format),jt=re.convert(j.type);let Fe;j.isData3DTexture?(se.setTexture3D(j,0),Fe=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(se.setTexture2DArray(j,0),Fe=H.TEXTURE_2D_ARRAY):(se.setTexture2D(j,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Se=H.getParameter(H.UNPACK_ROW_LENGTH),Le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ea=H.getParameter(H.UNPACK_SKIP_PIXELS),On=H.getParameter(H.UNPACK_SKIP_ROWS),Ua=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ne),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qt);const Pe=C.isDataArrayTexture||C.isData3DTexture,on=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const qn=Yt.get(C),yn=Yt.get(j),Rn=Yt.get(qn.__renderTarget),mo=Yt.get(yn.__renderTarget);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let ge=0;ge<It;ge++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,K,Qt+ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.get(j).__webglTexture,Tt,je+ge)),H.blitFramebuffer(ne,ae,At,Ot,ve,Ue,At,Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Yt.has(C)){const qn=Yt.get(C),yn=Yt.get(j);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Al),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rl);for(let Rn=0;Rn<It;Rn++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qn.__webglTexture,K,Qt+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qn.__webglTexture,K),on?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yn.__webglTexture,Tt,je+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yn.__webglTexture,Tt),K!==0?H.blitFramebuffer(ne,ae,At,Ot,ve,Ue,At,Ot,H.COLOR_BUFFER_BIT,H.NEAREST):on?H.copyTexSubImage3D(Fe,Tt,ve,Ue,je+Rn,ne,ae,At,Ot):H.copyTexSubImage2D(Fe,Tt,ve,Ue,ne,ae,At,Ot);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,De,jt,Ze.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,De,Ze.data):H.texSubImage3D(Fe,Tt,ve,Ue,je,At,Ot,It,De,jt,Ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,At,Ot,De,jt,Ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,Ze.width,Ze.height,De,Ze.data):H.texSubImage2D(H.TEXTURE_2D,Tt,ve,Ue,At,Ot,De,jt,Ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,Se),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ea),H.pixelStorei(H.UNPACK_SKIP_ROWS,On),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ua),Tt===0&&j.generateMipmaps&&H.generateMipmap(Fe),Bt.unbindTexture()},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),Bt.unbindTexture()},this.resetState=function(){X=0,D=0,R=null,Bt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const hv={type:"change"},jp={type:"start"},Wv={type:"end"},xc=new qp,dv=new cs,c2=Math.cos(70*Pb.DEG2RAD),_n=new at,Jn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xd=1e-6;class f2 extends ME{constructor(e,i=null){super(e,i),this.state=Ye.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Jr.ROTATE,TWO:Jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new Ks,this._lastTargetPosition=new at,this._quat=new Ks().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new G_,this._sphericalDelta=new G_,this._scale=1,this._panOffset=new at,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new at,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d2.bind(this),this._onPointerDown=h2.bind(this),this._onPointerUp=p2.bind(this),this._onContextMenu=y2.bind(this),this._onMouseWheel=g2.bind(this),this._onKeyDown=_2.bind(this),this._onTouchStart=v2.bind(this),this._onTouchMove=S2.bind(this),this._onMouseDown=m2.bind(this),this._onMouseMove=x2.bind(this),this._interceptControlDown=M2.bind(this),this._interceptControlUp=b2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hv),this.update(),this.state=Ye.NONE}update(e=null){const i=this.object.position;_n.copy(i).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=Jn:r>Math.PI&&(r-=Jn),l<-Math.PI?l+=Jn:l>Math.PI&&(l-=Jn),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),i.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=_n.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const m=new at(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<c2?this.object.lookAt(this.target):(dv.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(dv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xd||this._lastTargetPosition.distanceToSquared(this.target)>Xd?(this.dispatchEvent(hv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){_n.setFromMatrixColumn(i,0),_n.multiplyScalar(-e),this._panOffset.add(_n)}_panUp(e,i){this.screenSpacePanning===!0?_n.setFromMatrixColumn(i,1):(_n.setFromMatrixColumn(i,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(e),this._panOffset.add(_n)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;_n.copy(l).sub(this.target);let f=_n.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new de,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function h2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function d2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function p2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wv),this.state=Ye.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function m2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ye.DOLLY;break;case to.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}break;case to.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(jp)}function x2(o){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function g2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(o.preventDefault(),this.dispatchEvent(jp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Wv))}function _2(o){this.enabled!==!1&&this._handleKeyDown(o)}function v2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ye.TOUCH_ROTATE;break;case Jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case Jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ye.TOUCH_DOLLY_PAN;break;case Jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(jp)}function S2(o){switch(this._trackPointer(o),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ye.NONE}}function y2(o){this.enabled!==!1&&o.preventDefault()}function M2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Op=()=>{};function jv(){Op(),Op=()=>{}}function E2(o,e,i){jv();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},l=new rE;l.background=new Ce(3423568);const f=new Ei(42,9/16,.1,100);let h;try{h=new u2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new f2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,l.add(new xE(16777215,6713472,2.1));const g=new vE(16777215,2);g.position.set(4,7,5),l.add(g);const m=(_,N,L,w,P,U=l)=>{const I=new Ca(_,new dE({color:N}));return I.position.set(L,w,P),U.add(I),I};m(new yl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,l.add(new yE(20,20,8884643,6712957));function v(_){const N=new hl;l.add(N),m(new Dc(.25,.65,4,8),_,0,1.03,0,N),m(new Wp(.24,16,12),_,0,1.72,0,N);for(const L of[-.14,.14])m(new Dc(.095,.48,4,8),_,L,.37,0,N);return m(new co(.12,.09,.1),2435382,0,1.72,.22,N),N}const p=v(8829413),S=v(14984842);m(new wc(.65,.65,.1,32),9205348,0,.85,0),m(new wc(.08,.12,.8,16),7234397,0,.4,0);function M(_=!0){if(p.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),p.lookAt(S.position.x,0,S.position.z),S.lookAt(p.position.x,0,p.position.z),_){const N=r.angle*Math.PI/180,L=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(N)*L,r.height,Math.cos(N)*L),d.target.set(0,1,0),d.update()}}M();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,N,L,w,P]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const U=document.createElement("label");U.textContent=N+" ";const I=document.createElement("span");I.textContent=r[_],U.append(I);const X=document.createElement("input");X.type="range",X.min=L,X.max=w,X.step=P,X.value=r[_],X.addEventListener("input",()=>{r[_]=Number(X.value),I.textContent=X.value,M(!["a","az","b","bz"].includes(_)),i()}),U.append(X),T.append(U)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(l,f)}y(),Op=()=>{cancelAnimationFrame(A),d.dispose(),l.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const T2="SER001",A2="EP001",R2="The Little Café",C2="review",D2=30,w2="9:16",U2="13nL_1tLMcztZLY9PqviKe9NLxS9YUWNG",N2=[{id:"CHR001",version:1,description:"Male, blue sweater, beige trousers",file_id:null,source_url:"https://v3b.fal.media/files/b/0ab44462/DceSwaPqMwFVp83MyL5Tn_2DA0795F-D296-4CAF-9BD8-CFAA41AF6551.jpeg"},{id:"CHR002",version:1,description:"Female, orange cardigan, jeans",file_id:null,source_url:"https://v3b.fal.media/files/b/0ab44462/x3-TcGxJFfzet_i_GhAmf_7E5A9071-9BF3-400F-AF6B-F09E4E043DC0.jpeg"}],L2=[{scene_id:"SC001",shot_id:"SH001",version:2,status:"review",duration_sec:10,action:"Man approaches seated woman, gestures, woman reacts",emotion:"surprise",camera:"wide, medium two-shot, close reaction",dialogue:null,previz:{project_id:"prj_v6x15qfgy7xeywq31pkm",revision_id:"rev_v67bmh9c6b8fxdazv10g",artifact_id:"art_et2tdpzy7qphz6t79jqa",file_id:null,source_url:"https://v3b.fal.media/files/b/0ab4442c/xyJsZ-2K1Z9naw5ZTJYko_cafe-previz.mp4"},generation:{model:"Seedance 2.5",endpoint:"bytedance/seedance-2.5/us/reference-to-video",seed:1717051657,request_id:"01a221af-77dc-7413-a5d3-3cd6ff35cb47",prompt:null,input_refs:["previz","CHR001","CHR002"],output_file_id:null,source_url:"https://v3b.fal.media/files/b/0ab4446f/W84HfqIjD97-WgJVBhr5-_video.mp4"}},{scene_id:"SC002",shot_id:"SH001",version:1,status:"review",duration_sec:10,action:"Sit, converse silently, laugh",previz:null,generation:{model:"Seedance 2.5",endpoint:"bytedance/seedance-2.5/us/reference-to-video",seed:1717051657,request_id:"01a221bd-3e2b-7793-bb02-85c29faee8cd",prompt:null,input_refs:["SC001","CHR001","CHR002"],output_file_id:null,source_url:"https://v3b.fal.media/files/b/0ab444ce/gLfgHMqFB1EFEnfRZJ49a_video.mp4"}},{scene_id:"SC003",shot_id:"SH001",version:1,status:"review",duration_sec:10,action:"Exit cafe, walk together, smile",previz:null,generation:{model:"Seedance 2.5",endpoint:"bytedance/seedance-2.5/us/reference-to-video",seed:1717051657,request_id:"01a221bf-ebe2-7070-9d80-9ff7dc9d4595",prompt:null,input_refs:["SC002","CHR001","CHR002"],output_file_id:null,source_url:"https://v3b.fal.media/files/b/0ab444df/Rhva8RPXuU2Y25cFGjuBO_video.mp4"}}],O2="Historical test; user liked results and preferred 3D previz. SC002/003 lack previz. Media links and metadata reconstructed from conversation, not reverified. Drive binary backup pending. Audio and final approval pending. Duration and fps are targets.",P2={series_id:T2,episode_id:A2,title:R2,status:C2,duration_sec:D2,aspect_ratio:w2,drive_folder_id:U2,asset_refs:N2,scenes:L2,review_notes:O2},gc={color:"#8ebcff",textDecoration:"none"},kd={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};function z2({onEditor:o}){const e=P2,i=e.scenes.filter(l=>l.previz).length,r=e.scenes.filter(l=>l.generation?.source_url).length;return mt.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24,boxSizing:"border-box"}},mt.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}},mt.createElement("strong",null,"JKAI020 · Animation Studio"),mt.createElement("button",{onClick:o},"3D Editor (local sandbox)")),mt.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},mt.createElement("small",null,e.series_id," / ",e.episode_id," · GitHub build snapshot"),mt.createElement("h1",null,e.title),mt.createElement("p",null,e.duration_sec," sec target · ",e.aspect_ratio," · ",e.status),mt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}},[["Characters",e.asset_refs.length],["Scenes",e.scenes.length],["3D Previz",i+"/"+e.scenes.length],["AI Video",r+"/"+e.scenes.length]].map(([l,f])=>mt.createElement("div",{key:l,style:kd},mt.createElement("small",null,l),mt.createElement("h2",null,f)))),mt.createElement("h2",null,"Character references"),mt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},e.asset_refs.map(l=>mt.createElement("article",{key:l.id,style:kd},mt.createElement("img",{src:l.source_url,alt:l.description,loading:"lazy",style:{width:"100%",aspectRatio:"3/2",objectFit:"contain",background:"#10151d"}}),mt.createElement("h3",null,l.id," · v",l.version),mt.createElement("p",null,l.description),mt.createElement("small",null,l.file_id?"Drive archived":"Drive backup pending")))),mt.createElement("h2",null,"Scenes"),mt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},e.scenes.map(l=>mt.createElement("article",{key:l.scene_id,style:kd},mt.createElement("h3",null,l.scene_id," · v",l.version),mt.createElement("video",{controls:!0,preload:"none",playsInline:!0,src:l.generation.source_url,style:{width:"100%",maxHeight:420,background:"#10151d"}}),mt.createElement("p",null,l.action),mt.createElement("small",null,l.duration_sec,"s · ",l.status),mt.createElement("p",null,l.previz?mt.createElement(mt.Fragment,null,mt.createElement("a",{style:gc,href:l.previz.source_url,target:"_blank",rel:"noreferrer"},"Previz video")," · ",mt.createElement("a",{style:gc,href:"https://sceneplane.online/app/projects/"+l.previz.project_id+"/live",target:"_blank",rel:"noreferrer"},"Sceneplane")):mt.createElement("span",{style:{color:"#ffc477"}},"3D Previz missing")),mt.createElement("small",null,l.generation.output_file_id?"Drive archived":"Drive backup pending")))),mt.createElement("h2",null,"Production records"),mt.createElement("p",null,mt.createElement("a",{style:gc,href:"https://github.com/kai-ll/jkai020-gpt/blob/main/studio/productions/SER001/EP001/episode.json",target:"_blank",rel:"noreferrer"},"Episode manifest")," · ",mt.createElement("a",{style:gc,href:"https://drive.google.com/drive/folders/"+e.drive_folder_id,target:"_blank",rel:"noreferrer"},"Drive folder")),mt.createElement("p",null,e.review_notes),mt.createElement("small",null,"Read-only snapshot. CDN availability is not guaranteed. Local 3D editor is separate from production records.")))}const I2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function B2({shot:o,onSave:e,identity:i}){const r=hs.useRef(null),l=hs.useRef({shot:o,onSave:e});return l.current={shot:o,onSave:e},hs.useEffect(()=>{const f=structuredClone(l.current.shot);return E2(r.current,f,()=>{f.blocking&&l.current.onSave({...f.blocking})}),jv},[i,o.camera]),mt.createElement("div",{className:"panel"},mt.createElement("div",{className:"row"},mt.createElement("h2",null,"Previz Monitor"),mt.createElement("small",null,"9:16 · ",o.camera)),mt.createElement("div",{className:"preview"},mt.createElement("div",{ref:r,style:{lineHeight:0}})),mt.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function F2(){const{project:o,ei:e,si:i,hi:r,edit:l,select:f}=kM(),[h,d]=hs.useState(!0),[g,m]=hs.useState("Previz"),[v,p]=hs.useState(!0),[S,M]=hs.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],_=w=>l(P=>Object.assign(P.episodes[e].scenes[i].shots[r],w));function N(w){const P=prompt("Name")?.trim();P&&(l(U=>{const I=U.episodes[e],X=I.scenes[i];w==="episode"&&U.episodes.push({name:P,script:"",scenes:[{name:"SC01",shots:[$r()]}]}),w==="scene"&&I.scenes.push({name:P,shots:[$r()]}),w==="shot"&&X.shots.push($r(P)),w==="asset"&&U.assets.push({name:P,type:"Asset"})}),w==="episode"&&f(o.episodes.length,0,0),w==="scene"&&f(e,T.scenes.length,0),w==="shot"&&f(e,i,A.shots.length))}function L(){const w=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),P=document.createElement("a");P.href=w,P.download="jkai020-project.json",P.click(),setTimeout(()=>URL.revokeObjectURL(w),1e3)}return h?mt.createElement(z2,{onEditor:()=>d(!1)}):mt.createElement(mt.Fragment,null,mt.createElement("header",null,mt.createElement("div",null,mt.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>p(!v)},"☰"),mt.createElement("strong",null,"JKAI020"),mt.createElement("small",null,"AI Animation Studio")),mt.createElement("div",null,mt.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),mt.createElement("span",{className:"status"},"REACT PREVIEW")," ",mt.createElement("button",{onClick:()=>M(!S)},"Inspector"))),mt.createElement("div",{className:"layout "+(v?"":"no-left ")+(S?"":"no-right")},v&&mt.createElement("aside",{className:"left"},mt.createElement("h2",null,"Production"),mt.createElement("label",null,"Series",mt.createElement("input",{value:o.series,onChange:w=>l(P=>{P.series=w.target.value})})),mt.createElement("div",{className:"tree"},mt.createElement("h3",null,"Episodes"),o.episodes.map((w,P)=>mt.createElement("button",{key:P,className:e===P?"active":"",onClick:()=>f(P,0,0)},w.name)),mt.createElement("button",{onClick:()=>N("episode")},"＋ Episode"),mt.createElement("h3",null,"Scenes"),T.scenes.map((w,P)=>mt.createElement("button",{key:P,className:"scene "+(i===P?"active":""),onClick:()=>f(e,P,0)},w.name)),mt.createElement("button",{onClick:()=>N("scene")},"＋ Scene"),mt.createElement("h3",null,"Shots"),A.shots.map((w,P)=>mt.createElement("button",{key:P,className:"shot "+(r===P?"active":""),onClick:()=>f(e,i,P)},w.name)),mt.createElement("button",{onClick:()=>N("shot")},"＋ Shot"))),mt.createElement("main",null,mt.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),mt.createElement("h1",null,y.name),mt.createElement("nav",null,I2.map(w=>mt.createElement("button",{key:w,className:g===w?"active":"",onClick:()=>m(w)},w))),g==="Story"?mt.createElement("div",{className:"panel"},mt.createElement("h2",null,"Episode Script"),mt.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:w=>l(P=>{P.episodes[e].script=w.target.value})})):g==="Assets"?mt.createElement("div",{className:"panel"},mt.createElement("div",{className:"row"},mt.createElement("h2",null,"Asset Library"),mt.createElement("button",{onClick:()=>N("asset")},"＋ Asset")),mt.createElement("div",{className:"cards"},o.assets.map((w,P)=>mt.createElement("div",{className:"card",key:P},mt.createElement("small",null,w.type),mt.createElement("p",null,w.name))))):g==="Previz"?mt.createElement(mt.Fragment,null,mt.createElement(B2,{shot:y,identity:e+"/"+i+"/"+r,onSave:w=>_({blocking:w})}),mt.createElement("div",{className:"panel"},mt.createElement("div",{className:"row"},mt.createElement("h2",null,"Scene Timeline"),mt.createElement("small",null,A.shots.reduce((w,P)=>w+P.duration,0)," sec")),mt.createElement("div",{className:"timeline"},A.shots.map((w,P)=>mt.createElement("button",{key:P,className:r===P?"active":"",onClick:()=>f(e,i,P)},w.name,mt.createElement("small",null,w.duration," sec")))))):mt.createElement("div",{className:"panel"},mt.createElement("h2",null,g," Studio"),mt.createElement("p",{className:"notice"},"연동 예정"))),S&&mt.createElement("aside",{className:"right"},mt.createElement("h2",null,"Shot Inspector"),mt.createElement("label",null,"Shot name",mt.createElement("input",{value:y.name,onChange:w=>_({name:w.target.value})})),mt.createElement("label",null,"Duration (sec)",mt.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:w=>_({duration:Math.max(1,Math.min(300,Number(w.target.value)||1))})})),mt.createElement("label",null,"Camera",mt.createElement("select",{value:y.camera,onChange:w=>_({camera:w.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(w=>mt.createElement("option",{key:w},w)))),mt.createElement("label",null,"Direction",mt.createElement("textarea",{value:y.direction,onChange:w=>_({direction:w.target.value})})),mt.createElement("label",null,"Status",mt.createElement("select",{value:y.status,onChange:w=>_({status:w.target.value})},["Draft","Review","Approved"].map(w=>mt.createElement("option",{key:w},w)))),mt.createElement("h3",null,"Storage"),mt.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),mt.createElement("button",{onClick:L},"Export project JSON"))))}IM.createRoot(document.getElementById("root")).render(mt.createElement(F2,null));
