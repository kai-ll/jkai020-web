(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function RM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var rd={exports:{}},ce={};var Jg;function CM(){if(Jg)return ce;Jg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function w(I,ht,$){this.props=I,this.context=ht,this.refs=v,this.updater=$||A}w.prototype.isReactComponent={},w.prototype.setState=function(I,ht){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ht,"setState")},w.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function U(){}U.prototype=w.prototype;function P(I,ht,$){this.props=I,this.context=ht,this.refs=v,this.updater=$||A}var F=P.prototype=new U;F.constructor=P,y(F,w.prototype),F.isPureReactComponent=!0;var N=Array.isArray;function z(){}var X={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(I,ht,$){var nt=$.ref;return{$$typeof:o,type:I,key:ht,ref:nt!==void 0?nt:null,props:$}}function V(I,ht){return R(I.type,ht,I.props)}function Z(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function st(I){var ht={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return ht[$]})}var ft=/\/+/g;function ut(I,ht){return typeof I=="object"&&I!==null&&I.key!=null?st(""+I.key):ht.toString(36)}function q(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(z,z):(I.status="pending",I.then(function(ht){I.status==="pending"&&(I.status="fulfilled",I.value=ht)},function(ht){I.status==="pending"&&(I.status="rejected",I.reason=ht)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function ot(I,ht,$,nt,yt){var Pt=typeof I;(Pt==="undefined"||Pt==="boolean")&&(I=null);var At=!1;if(I===null)At=!0;else switch(Pt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(I.$$typeof){case o:case e:At=!0;break;case _:return At=I._init,ot(At(I._payload),ht,$,nt,yt)}}if(At)return yt=yt(I),At=nt===""?"."+ut(I,0):nt,N(yt)?($="",At!=null&&($=At.replace(ft,"$&/")+"/"),ot(yt,ht,$,"",function(oe){return oe})):yt!=null&&(Z(yt)&&(yt=V(yt,$+(yt.key==null||I&&I.key===yt.key?"":(""+yt.key).replace(ft,"$&/")+"/")+At)),ht.push(yt)),1;At=0;var Mt=nt===""?".":nt+":";if(N(I))for(var Gt=0;Gt<I.length;Gt++)nt=I[Gt],Pt=Mt+ut(nt,Gt),At+=ot(nt,ht,$,Pt,yt);else if(Gt=T(I),typeof Gt=="function")for(I=Gt.call(I),Gt=0;!(nt=I.next()).done;)nt=nt.value,Pt=Mt+ut(nt,Gt++),At+=ot(nt,ht,$,Pt,yt);else if(Pt==="object"){if(typeof I.then=="function")return ot(q(I),ht,$,nt,yt);throw ht=String(I),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return At}function Q(I,ht,$){if(I==null)return I;var nt=[],yt=0;return ot(I,nt,"","",function(Pt){return ht.call($,Pt,yt++)}),nt}function gt(I){if(I._status===-1){var ht=I._result,$=ht();$.then(function(nt){(I._status===0||I._status===-1)&&(I._status=1,I._result=nt,$.status===void 0&&($.status="fulfilled",$.value=nt))},function(nt){(I._status===0||I._status===-1)&&(I._status=2,I._result=nt,$.status===void 0&&($.status="rejected",$.reason=nt))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var _t=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function Yt(I){var ht=X.T,$={};$.types=ht!==null?ht.types:null,X.T=$;try{var nt=I(),yt=X.S;yt!==null&&yt($,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(z,_t)}catch(Pt){_t(Pt)}finally{ht!==null&&$.types!==null&&(ht.types=$.types),X.T=ht}}function he(I){var ht=X.T;if(ht!==null){var $=ht.types;$===null?ht.types=[I]:$.indexOf(I)===-1&&$.push(I)}else Yt(he.bind(null,I))}var Te={map:Q,forEach:function(I,ht,$){Q(I,function(){ht.apply(this,arguments)},$)},count:function(I){var ht=0;return Q(I,function(){ht++}),ht},toArray:function(I){return Q(I,function(ht){return ht})||[]},only:function(I){if(!Z(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ce.Activity=p,ce.Children=Te,ce.Component=w,ce.Fragment=i,ce.Profiler=u,ce.PureComponent=P,ce.StrictMode=r,ce.Suspense=g,ce.ViewTransition=S,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(I){return X.H.useMemoCache(I)}},ce.addTransitionType=he,ce.cache=function(I){return function(){return I.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(I,ht,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var nt=y({},I.props),yt=I.key;if(ht!=null)for(Pt in ht.key!==void 0&&(yt=""+ht.key),ht)!D.call(ht,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&ht.ref===void 0||(nt[Pt]=ht[Pt]);var Pt=arguments.length-2;if(Pt===1)nt.children=$;else if(1<Pt){for(var At=Array(Pt),Mt=0;Mt<Pt;Mt++)At[Mt]=arguments[Mt+2];nt.children=At}return R(I.type,yt,nt)},ce.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},ce.createElement=function(I,ht,$){var nt,yt={},Pt=null;if(ht!=null)for(nt in ht.key!==void 0&&(Pt=""+ht.key),ht)D.call(ht,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(yt[nt]=ht[nt]);var At=arguments.length-2;if(At===1)yt.children=$;else if(1<At){for(var Mt=Array(At),Gt=0;Gt<At;Gt++)Mt[Gt]=arguments[Gt+2];yt.children=Mt}if(I&&I.defaultProps)for(nt in At=I.defaultProps,At)yt[nt]===void 0&&(yt[nt]=At[nt]);return R(I,Pt,yt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(I){return{$$typeof:d,render:I}},ce.isValidElement=Z,ce.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:gt}},ce.memo=function(I,ht){return{$$typeof:m,type:I,compare:ht===void 0?null:ht}},ce.startTransition=Yt,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(I){return X.H.use(I)},ce.useActionState=function(I,ht,$){return X.H.useActionState(I,ht,$)},ce.useCallback=function(I,ht){return X.H.useCallback(I,ht)},ce.useContext=function(I){return X.H.useContext(I)},ce.useDebugValue=function(){},ce.useDeferredValue=function(I,ht){return X.H.useDeferredValue(I,ht)},ce.useEffect=function(I,ht){return X.H.useEffect(I,ht)},ce.useEffectEvent=function(I){return X.H.useEffectEvent(I)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(I,ht,$){return X.H.useImperativeHandle(I,ht,$)},ce.useInsertionEffect=function(I,ht){return X.H.useInsertionEffect(I,ht)},ce.useLayoutEffect=function(I,ht){return X.H.useLayoutEffect(I,ht)},ce.useMemo=function(I,ht){return X.H.useMemo(I,ht)},ce.useOptimistic=function(I,ht){return X.H.useOptimistic(I,ht)},ce.useReducer=function(I,ht,$){return X.H.useReducer(I,ht,$)},ce.useRef=function(I){return X.H.useRef(I)},ce.useState=function(I){return X.H.useState(I)},ce.useSyncExternalStore=function(I,ht,$){return X.H.useSyncExternalStore(I,ht,$)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var $g;function Lp(){return $g||($g=1,rd.exports=CM()),rd.exports}var js=Lp();const Dt=RM(js);var od={exports:{}},al={},ld={exports:{}},ud={};var t_;function wM(){return t_||(t_=1,(function(o){function e(q,ot){var Q=q.length;q.push(ot);t:for(;0<Q;){var gt=Q-1>>>1,_t=q[gt];if(0<u(_t,ot))q[gt]=ot,q[Q]=_t,Q=gt;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var ot=q[0],Q=q.pop();if(Q!==ot){q[0]=Q;t:for(var gt=0,_t=q.length,Yt=_t>>>1;gt<Yt;){var he=2*(gt+1)-1,Te=q[he],I=he+1,ht=q[I];if(0>u(Te,Q))I<_t&&0>u(ht,Te)?(q[gt]=ht,q[I]=Q,gt=I):(q[gt]=Te,q[he]=Q,gt=he);else if(I<_t&&0>u(ht,Q))q[gt]=ht,q[I]=Q,gt=I;else break t}}return ot}function u(q,ot){var Q=q.sortIndex-ot.sortIndex;return Q!==0?Q:q.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],m=[],_=1,p=null,S=3,M=!1,T=!1,A=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function P(q){for(var ot=i(m);ot!==null;){if(ot.callback===null)r(m);else if(ot.startTime<=q)r(m),ot.sortIndex=ot.expirationTime,e(g,ot);else break;ot=i(m)}}function F(q){if(A=!1,P(q),!T)if(i(g)!==null)T=!0,N||(N=!0,Z());else{var ot=i(m);ot!==null&&ut(F,ot.startTime-q)}}var N=!1,z=-1,X=5,D=-1;function R(){return y?!0:!(o.unstable_now()-D<X)}function V(){if(y=!1,N){var q=o.unstable_now();D=q;var ot=!0;try{t:{T=!1,A&&(A=!1,w(z),z=-1),M=!0;var Q=S;try{e:{for(P(q),p=i(g);p!==null&&!(p.expirationTime>q&&R());){var gt=p.callback;if(typeof gt=="function"){p.callback=null,S=p.priorityLevel;var _t=gt(p.expirationTime<=q);if(q=o.unstable_now(),typeof _t=="function"){p.callback=_t,P(q),ot=!0;break e}p===i(g)&&r(g),P(q)}else r(g);p=i(g)}if(p!==null)ot=!0;else{var Yt=i(m);Yt!==null&&ut(F,Yt.startTime-q),ot=!1}}break t}finally{p=null,S=Q,M=!1}ot=void 0}}finally{ot?Z():N=!1}}}var Z;if(typeof U=="function")Z=function(){U(V)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=V,Z=function(){ft.postMessage(null)}}else Z=function(){v(V,0)};function ut(q,ot){z=v(function(){q(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var ot=3;break;default:ot=S}var Q=S;S=ot;try{return q()}finally{S=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,ot){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=S;S=q;try{return ot()}finally{S=Q}},o.unstable_scheduleCallback=function(q,ot,Q){var gt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?gt+Q:gt):Q=gt,q){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=Q+_t,q={id:_++,callback:ot,priorityLevel:q,startTime:Q,expirationTime:_t,sortIndex:-1},Q>gt?(q.sortIndex=Q,e(m,q),i(g)===null&&q===i(m)&&(A?(w(z),z=-1):A=!0,ut(F,Q-gt))):(q.sortIndex=_t,e(g,q),T||M||(T=!0,N||(N=!0,Z()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var ot=S;return function(){var Q=S;S=ot;try{return q.apply(this,arguments)}finally{S=Q}}}})(ud)),ud}var e_;function DM(){return e_||(e_=1,ld.exports=wM()),ld.exports}var cd={exports:{}},Ln={};var n_;function UM(){if(n_)return Ln;n_=1;var o=Lp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:p,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(_){return{$$typeof:f,_reason:_}},Ln.createPortal=function(_,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(_,p,null,S)},Ln.flushSync=function(_){var p=g.T,S=r.p;try{if(g.T=null,r.p=2,_)return _()}finally{g.T=p,r.p=S,r.d.f()}},Ln.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(_,p))},Ln.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Ln.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?r.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Ln.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(_)},Ln.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin);r.d.L(_,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Ln.preloadModule=function(_,p){if(typeof _=="string")if(p){var S=m(p.as,p.crossOrigin);r.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(_)},Ln.requestFormReset=function(_){r.d.r(_)},Ln.unstable_batchedUpdates=function(_,p){return _(p)},Ln.useFormState=function(_,p,S){return g.H.useFormState(_,p,S)},Ln.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var i_;function NM(){if(i_)return cd.exports;i_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cd.exports=UM(),cd.exports}var a_;function LM(){if(a_)return al;a_=1;var o=DM(),e=Lp(),i=NM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var x=!1,b=l.child;b;){if(b===a){x=!0,a=l,s=c;break}if(b===s){x=!0,s=l,a=c;break}b=b.sibling}if(!x){for(b=c.child;b;){if(b===a){x=!0,a=c,s=l;break}if(b===s){x=!0,s=c,a=l;break}b=b.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var v=null,w=null;function U(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function P(t,n,a){return t===a?(w=t,!1):t===n?(w!==null&&(v=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,X=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),Yt=Symbol.for("react.activity"),he=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),$=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case st:return"Profiler";case Z:return"StrictMode";case ot:return"Suspense";case Q:return"SuspenseList";case Yt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case _t:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var At=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Xe=[],H=-1;function le(t){return{current:t}}function Jt(t){0>H||(t.current=Xe[H],Xe[H]=null,H--)}function te(t,n){H++,Xe[H]=t.current,t.current=n}var Bt=le(null),Be=le(null),qt=le(null),se=le(null);function L(t,n){switch(te(qt,n),te(Be,t),te(Bt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?og(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=og(n),t=lg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Bt),te(Bt,t)}function E(){Jt(Bt),Jt(Be),Jt(qt)}function et(t){var n=t.memoizedState;n!==null&&(Pr._currentValue=n.memoizedState,te(se,t)),n=Bt.current;var a=lg(n,t.type);n!==a&&(te(Be,t),te(Bt,a))}function mt(t){Be.current===t&&(Jt(Bt),Jt(Be)),se.current===t&&(Jt(se),Pr._currentValue=oe)}var vt,ct;function Vt(t){if(vt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);vt=n&&n[1]||"",ct=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ct}var Nt=!1;function Kt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ut){var k=Ut}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ut){k=Ut}pt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){k=Ut}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ut){if(Ut&&k&&typeof Ut.stack=="string")return[Ut.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),x=c[0],b=c[1];if(x&&b){var O=x.split(`
`),W=b.split(`
`);for(l=s=0;s<O.length&&!O[s].includes("DetermineComponentFrameRoot");)s++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(s===O.length||l===W.length)for(s=O.length-1,l=W.length-1;1<=s&&0<=l&&O[s]!==W[l];)l--;for(;1<=s&&0<=l;s--,l--)if(O[s]!==W[l]){if(s!==1||l!==1)do if(s--,l--,0>l||O[s]!==W[l]){var it=`
`+O[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=l);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function St(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Rt=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,re=o.unstable_requestPaint,B=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,wt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,ue=o.log,We=o.unstable_setDisableYieldValue,De=null,$e=null;function cn(t){if(typeof ue=="function"&&We(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(De,t)}catch{}}var Bn=Math.clz32?Math.clz32:ta,Ml=Math.log,bl=Math.LN2;function ta(t){return t>>>=0,t===0?32:31-(Ml(t)/bl|0)|0}var Da=256,ms=262144,xs=4194304;function hi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function gs(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?l=hi(s):(x&=b,x!==0?l=hi(x):a||(a=b&~t,a!==0&&(l=hi(a))))):(b=s&~c,b!==0?l=hi(b):x!==0?l=hi(x):a||(a=s&~t,a!==0&&(l=hi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Ii(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ho(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Bn(a),l=1<<s;n|=t[s],a&=~l}return n}function El(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tl(){var t=xs;return xs<<=1,(xs&62914560)===0&&(xs=4194304),t}function po(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function _s(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Oc(t,n,a,s,l,c){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,O=t.expirationTimes,W=t.hiddenUpdates;for(a=x&~a;0<a;){var it=31-Bn(a),pt=1<<it;b[it]=0,O[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var tt=k[it];tt!==null&&(tt.lane&=-536870913)}a&=~pt}s!==0&&Al(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(x&~n))}function Al(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Bn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Rl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Bn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:j(a),(a&(t.suspendedLanes|n))!==0?0:a}function j(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function lt(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:Yg(t.type))}function K(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Et=Math.random().toString(36).slice(2),Tt="__reactFiber$"+Et,Ot="__reactProps$"+Et,It="__reactContainer$"+Et,ne="__reactEvents$"+Et,ae="__reactListeners$"+Et,Qt="__reactHandles$"+Et,ve="__reactResources$"+Et,Ue="__reactMarker$"+Et,je="__reactLoad$"+Et;function Ze(t){delete t[Tt],delete t[Ot],delete t[ae],delete t[Qt]}function we(t){var n;if(n=t[Tt])return n;for(var a=t.parentNode;a;){if(n=a[It]||a[Tt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Tg(t);t!==null;){if(a=t[Tt])return a;t=Tg(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[Tt]||t[It]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Se(t){var n=t[ve];return n||(n=t[ve]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function ea(t){t[je]=void 0}var On=new Set,Ua={};function Pe(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(Ua[t]=n,t=0;t<n.length;t++)On.add(n[t])}var Yn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yn={},Rn={};function mo(t){return Rt.call(Rn,t)?!0:Rt.call(yn,t)?!1:Yn.test(t)?Rn[t]=!0:(yn[t]=!0,!1)}var ge=!1;function Wp(){var t=ge;return ge=!1,t}function Cl(t,n,a){if(mo(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function na(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wv(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(x){a=""+x,c.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Pc(t){if(!t._valueTracker){var n=jp(t)?"checked":"value";t._valueTracker=Wv(t,n,""+t[n])}}function Zp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=jp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var jv=/[\n"\\]/g;function di(t){return t.replace(jv,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zc(t,n,a,s,l,c,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Ic(t,ti(t.value)):Ic(t,ti(n)):a!=null?Ic(t,ti(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ti(b):t.removeAttribute("name")}function Kp(t,n,a,s,l,c,x,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Pc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Pc(t)}function Ic(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $s(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Qp(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function Jp(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(At(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Pc(t)}function tr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Zv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $p(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Zv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function t0(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ge=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&($p(t,l,s),ge=!0)}else for(var c in n)n.hasOwnProperty(c)&&$p(t,c,n[c])}function Bc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Qv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return Qv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Fc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var er=null,nr=null;function e0(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ot]||null;if(!l)throw Error(r(90));zc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Zp(s)}break t;case"textarea":Qp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$s(t,!!a.multiple,n,!1)}}}var Gc=!1;function n0(t,n,a){if(Gc)return t(n,a);Gc=!0;try{var s=t(n);return s}finally{if(Gc=!1,(er!==null||nr!==null)&&(Du(),er&&(n=er,t=nr,nr=er=null,e0(n),t)))for(n=0;n<t.length;n++)e0(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(ia)try{var go={};Object.defineProperty(go,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Vc=!1}var Na=null,Xc=null,Ul=null;function i0(){if(Ul)return Ul;var t,n=Xc,a=n.length,s,l="value"in Na?Na.value:Na.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===l[c-s];s++);return Ul=l.slice(t,1<s?1-s:void 0)}function Nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function a0(){return!1}function Fn(t){function n(a,s,l,c,x){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ll:a0,this.isPropagationStopped=a0,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Fn(La),_o=z({},La,{view:0,detail:0}),Jv=Fn(_o),kc,Yc,vo,Pl=z({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(kc=t.screenX-vo.screenX,Yc=t.screenY-vo.screenY):Yc=kc=0,vo=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:Yc}}),s0=Fn(Pl),$v=z({},Pl,{dataTransfer:0}),tS=Fn($v),eS=z({},_o,{relatedTarget:0}),qc=Fn(eS),nS=z({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),iS=Fn(nS),aS=z({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),sS=Fn(aS),rS=z({},La,{data:0}),r0=Fn(rS),oS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=uS[t])?!!n[t]:!1}function Wc(){return cS}var fS=z({},_o,{key:function(t){if(t.key){var n=oS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?lS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hS=Fn(fS),dS=z({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),o0=Fn(dS),pS=z({},La,{submitter:0}),mS=Fn(pS),xS=z({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),gS=Fn(xS),_S=z({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),vS=Fn(_S),SS=z({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yS=Fn(SS),MS=z({},La,{newState:0,oldState:0,source:0}),bS=Fn(MS),ES=[9,13,27,32],jc=ia&&"CompositionEvent"in window,So=null;ia&&"documentMode"in document&&(So=document.documentMode);var TS=ia&&"TextEvent"in window&&!So,l0=ia&&(!jc||So&&8<So&&11>=So),u0=" ",c0=!1;function f0(t,n){switch(t){case"keyup":return ES.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function h0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ir=!1;function AS(t,n){switch(t){case"compositionend":return h0(n);case"keypress":return n.which!==32?null:(c0=!0,u0);case"textInput":return t=n.data,t===u0&&c0?null:t;default:return null}}function RS(t,n){if(ir)return t==="compositionend"||!jc&&f0(t,n)?(t=i0(),Ul=Xc=Na=null,ir=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return l0&&n.locale!=="ko"?null:n.data;default:return null}}var CS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function d0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!CS[t.type]:n==="textarea"}function p0(t,n,a,s){er?nr?nr.push(s):nr=[s]:er=s,n=zu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var yo=null,Mo=null;function wS(t){eg(t,0)}function zl(t){var n=Fe(t);if(Zp(n))return t}function m0(t,n){if(t==="change")return n}var x0=!1;if(ia){var Zc;if(ia){var Kc="oninput"in document;if(!Kc){var g0=document.createElement("div");g0.setAttribute("oninput","return;"),Kc=typeof g0.oninput=="function"}Zc=Kc}else Zc=!1;x0=Zc&&(!document.documentMode||9<document.documentMode)}function _0(){yo&&(yo.detachEvent("onpropertychange",v0),Mo=yo=null)}function v0(t){if(t.propertyName==="value"&&zl(Mo)){var n=[];p0(n,Mo,t,Hc(t)),n0(wS,n)}}function DS(t,n,a){t==="focusin"?(_0(),yo=n,Mo=a,yo.attachEvent("onpropertychange",v0)):t==="focusout"&&_0()}function US(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Mo)}function NS(t,n){if(t==="click")return zl(n)}function LS(t,n){if(t==="input"||t==="change")return zl(n)}function OS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:OS;function bo(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Rt.call(n,l)||!ei(t[l],n[l]))return!1}return!0}function Qc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function S0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function y0(t,n){var a=S0(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=S0(a)}}function M0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?M0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function b0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Qc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Qc(t.document)}return n}function Jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var PS=ia&&"documentMode"in document&&11>=document.documentMode,ar=null,$c=null,Eo=null,tf=!1;function E0(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||ar==null||ar!==Qc(s)||(s=ar,"selectionStart"in s&&Jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Eo&&bo(Eo,s)||(Eo=s,s=zu($c,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ar)))}function vs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var sr={animationend:vs("Animation","AnimationEnd"),animationiteration:vs("Animation","AnimationIteration"),animationstart:vs("Animation","AnimationStart"),transitionrun:vs("Transition","TransitionRun"),transitionstart:vs("Transition","TransitionStart"),transitioncancel:vs("Transition","TransitionCancel"),transitionend:vs("Transition","TransitionEnd")},ef={},T0={};ia&&(T0=document.createElement("div").style,"AnimationEvent"in window||(delete sr.animationend.animation,delete sr.animationiteration.animation,delete sr.animationstart.animation),"TransitionEvent"in window||delete sr.transitionend.transition);function Ss(t){if(ef[t])return ef[t];if(!sr[t])return t;var n=sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in T0)return ef[t]=n[a];return t}var A0=Ss("animationend"),R0=Ss("animationiteration"),C0=Ss("animationstart"),zS=Ss("transitionrun"),IS=Ss("transitionstart"),BS=Ss("transitioncancel"),w0=Ss("transitionend"),D0=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function Ai(t,n){D0.set(t,n),Pe(n,[t])}var FS=0;function aa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Di.identifierPrefix;var a=FS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function U0(t){if(t==null||typeof t=="string")return t;var n=null,a=Tr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function sa(t,n){return t=U0(t),n=U0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],rr=0,af=0;function Bl(){for(var t=rr,n=af=rr=0;n<t;){var a=pi[n];pi[n++]=null;var s=pi[n];pi[n++]=null;var l=pi[n];pi[n++]=null;var c=pi[n];if(pi[n++]=null,s!==null&&l!==null){var x=s.pending;x===null?l.next=l:(l.next=x.next,x.next=l),s.pending=l}c!==0&&N0(a,l,c)}}function Fl(t,n,a,s){pi[rr++]=t,pi[rr++]=n,pi[rr++]=a,pi[rr++]=s,af|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function sf(t,n,a,s){return Fl(t,n,a,s),Hl(t)}function ys(t,n){return Fl(t,null,null,n),Hl(t)}function N0(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Bn(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Hl(t){if(50<qo)throw qo=0,wu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var or={};function HS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,s){return new HS(t,n,a,s)}function rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function L0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,s,l,c){var x=0;if(s=t,typeof s=="function")rf(s)&&(x=1);else if(typeof s=="string")x=pM(t,a,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Yt:return t=qn(31,a,n,l),t.elementType=Yt,t.lanes=c,t;case V:return Ms(a.children,l,c,n);case Z:x=8,l|=24;break;case st:return t=qn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case ot:return t=qn(13,a,n,l),t.elementType=ot,t.lanes=c,t;case Q:return t=qn(19,a,n,l),t.elementType=Q,t.lanes=c,t;case he:case I:return t=l|32,t=qn(30,a,n,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:x=10;break t;case ft:x=9;break t;case q:x=11;break t;case gt:x=14;break t;case _t:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=qn(x,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Ms(t,n,a,s){return t=qn(7,t,s,n),t.lanes=a,t}function of(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function O0(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var P0=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=P0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:St(n)},P0.set(t,n),n)}return{value:t,source:n,stack:St(n)}}var lr=[],ur=0,Vl=null,To=0,xi=[],gi=0,Oa=null,Fi=1,Hi="";function oa(t,n){lr[ur++]=To,lr[ur++]=Vl,Vl=t,To=n}function z0(t,n,a){xi[gi++]=Fi,xi[gi++]=Hi,xi[gi++]=Oa,Oa=t;var s=Fi;t=Hi;var l=32-Bn(s)-1;s&=~(1<<l),a+=1;var c=32-Bn(n)+l;if(30<c){var x=l-l%5;c=(s&(1<<x)-1).toString(32),s>>=x,l-=x,Fi=1<<32-Bn(n)+l|a<<l|s,Hi=c+t}else Fi=1<<c|a<<l|s,Hi=t}function Xl(t){t.return!==null&&(oa(t,1),z0(t,1,0))}function uf(t){for(;t===Vl;)Vl=lr[--ur],lr[ur]=null,To=lr[--ur],lr[ur]=null;for(;t===Oa;)Oa=xi[--gi],xi[gi]=null,Hi=xi[--gi],xi[gi]=null,Fi=xi[--gi],xi[gi]=null}function I0(t,n){xi[gi++]=Fi,xi[gi++]=Hi,xi[gi++]=Oa,Fi=n.id,Hi=n.overflow,Oa=t}var Mn=null,Qe=null,ye=!1,Pa=null,_i=!1,cf=Error(r(519));function za(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(mi(n,t)),cf}function B0(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Tt]=t,n[Ot]=s,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<jo.length;a++)be(jo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Kp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Jp(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||sg(n.textContent,a)?(s.popover!=null&&(be("beforetoggle",n),be("toggle",n)),s.onScroll!=null&&be("scroll",n),s.onScrollEnd!=null&&be("scrollend",n),s.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||za(t,!0)}function kl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:Mn=Mn.return}}function cr(t){if(t!==Mn)return!1;if(!ye)return kl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hh(t.type,t.memoizedProps)),a=!a),a&&Qe&&za(t),kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Eg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Eg(t)}else n===27?(n=Qe,Ja(t.type)?(t=Zh,Zh=null,Qe=t):Qe=n):Qe=Mn?Si(t.stateNode.nextSibling):null;return!0}function bs(){Qe=Mn=null,ye=!1}function ff(){var t=Pa;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),Pa=null),t}function Ao(t){Pa===null?Pa=[t]:Pa.push(t)}var hf=le(null),Es=null,la=null;function Ia(t,n,a){te(hf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=hf.current,Jt(hf)}function Yl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function df(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var x=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var O=0;O<n.length;O++)if(b.context===n[O]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Yl(c.return,a,t),s||(x=null);break t}c=b.next}}else if(l.tag===18){if(x=l.return,x===null)throw Error(r(341));x.lanes|=a,c=x.alternate,c!==null&&(c.lanes|=a),Yl(x,a,t),x=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,x=l.alternate,x!==null&&(x.lanes|=a),Yl(l.return,a,t),x=l.child,x=x!==null?x.sibling:null):x=l.child;if(x!==null)x.return=l;else for(x=l;x!==null;){if(x===t){x=null;break}if(l=x.sibling,l!==null){l.return=x.return,x=l;break}x=x.return}l=x}}function Ts(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var x=l.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var b=l.type;ei(l.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(l===se.current){if(x=l.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Pr):t=[Pr])}l=l.return}return t!==null&&df(n,t,a,s),n.flags|=262144,t!==null}function ql(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Es=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return F0(Es,t)}function Wl(t,n){return Es===null&&As(t),F0(t,n)}function F0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},la===null){if(t===null)throw Error(r(308));la=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else la=la.next=n;return a}var GS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},VS=o.unstable_scheduleCallback,XS=o.unstable_NormalPriority,fn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new GS,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&VS(XS,function(){t.controller.abort()})}function H0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Co=null;function kS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var wo=null,mf=0,Rs=0,fr=null;function YS(t,n){if(wo===null){var a=wo=[];mf=0,Rs=Uh(),fr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return mf++,n.then(G0,G0),n}function G0(){if(--mf===0&&(Co=null,wo!==null)){fr!==null&&(fr.status="fulfilled");var t=wo;wo=null,Rs=0,fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function qS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var V0=Mt.S;Mt.S=function(t,n){if(Ox=B(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&YS(t,n),Co!==null)for(var a=wr;a!==null;)H0(a,Co),a=a.next;if(a=t.types,a!==null){for(var s=wr;s!==null;)H0(s,a),s=s.next;if(Rs!==0){s=Co,s===null&&(s=Co=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}V0!==null&&V0(t,n)};var Cs=le(null);function xf(){var t=Cs.current;return t!==null?t:Ke.pooledCache}function jl(t,n){n===null?te(Cs,Cs.current):te(Cs,n.pool)}function X0(){var t=xf();return t===null?null:{parent:fn._currentValue,pool:t}}var hr=Error(r(460)),gf=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function k0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Y0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,W0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,W0(t),t}throw Ds=n,hr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ds=a,hr):a}}var Ds=null;function q0(){if(Ds===null)throw Error(r(459));var t=Ds;return Ds=null,t}function W0(t){if(t===hr||t===Zl)throw Error(r(483))}var dr=null,Do=0;function Ql(t){var n=Do;return Do+=1,dr===null&&(dr=[]),Y0(dr,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function j0(t){function n(Y,G){if(t){var J=Y.deletions;J===null?(Y.deletions=[G],Y.flags|=16):J.push(G)}}function a(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function s(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function l(Y,G){return Y=ra(Y,G),Y.index=0,Y.sibling=null,Y}function c(Y,G,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<G?(Y.flags|=2,G):J):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function x(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function b(Y,G,J,dt){return G===null||G.tag!==6?(G=of(J,Y.mode,dt),G.return=Y,G):(G=l(G,J),G.return=Y,G)}function O(Y,G,J,dt){var Ht=J.type;return Ht===V?(Y=it(Y,G,J.props.children,dt,J.key),Ba(Y,J),Y):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===_t&&ws(Ht)===G.type)?(G=l(G,J.props),Ba(G,J),G.return=Y,G):(G=Gl(J.type,J.key,J.props,null,Y.mode,dt),Ba(G,J),G.return=Y,G)}function W(Y,G,J,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=lf(J,Y.mode,dt),G.return=Y,G):(G=l(G,J.children||[]),G.return=Y,G)}function it(Y,G,J,dt,Ht){return G===null||G.tag!==7?(G=Ms(J,Y.mode,dt,Ht),G.return=Y,G):(G=l(G,J),G.return=Y,G)}function pt(Y,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=of(""+G,Y.mode,J),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return J=Gl(G.type,G.key,G.props,null,Y.mode,J),Ba(J,G),J.return=Y,J;case R:return G=lf(G,Y.mode,J),G.return=Y,G;case _t:return G=ws(G),pt(Y,G,J)}if(At(G)||nt(G))return G=Ms(G,Y.mode,J,null),G.return=Y,G;if(typeof G.then=="function")return pt(Y,Ql(G),J);if(G.$$typeof===ut)return pt(Y,Wl(Y,G),J);Jl(Y,G)}return null}function k(Y,G,J,dt){var Ht=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:b(Y,G,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ht?O(Y,G,J,dt):null;case R:return J.key===Ht?W(Y,G,J,dt):null;case _t:return J=ws(J),k(Y,G,J,dt)}if(At(J)||nt(J))return Ht!==null?null:it(Y,G,J,dt,null);if(typeof J.then=="function")return k(Y,G,Ql(J),dt);if(J.$$typeof===ut)return k(Y,G,Wl(Y,J),dt);Jl(Y,J)}return null}function tt(Y,G,J,dt,Ht){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get(J)||null,b(G,Y,""+dt,Ht);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return Y=Y.get(dt.key===null?J:dt.key)||null,O(G,Y,dt,Ht);case R:return Y=Y.get(dt.key===null?J:dt.key)||null,W(G,Y,dt,Ht);case _t:return dt=ws(dt),tt(Y,G,J,dt,Ht)}if(At(dt)||nt(dt))return Y=Y.get(J)||null,it(G,Y,dt,Ht,null);if(typeof dt.then=="function")return tt(Y,G,J,Ql(dt),Ht);if(dt.$$typeof===ut)return tt(Y,G,J,Wl(G,dt),Ht);Jl(G,dt)}return null}function Ut(Y,G,J,dt){for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null;Zt!==null&&ie<J.length;ie++){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var Ne=k(Y,Zt,J[ie],dt);if(Ne===null){Zt===null&&(Zt=pn);break}t&&Zt&&Ne.alternate===null&&n(Y,Zt),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne,Zt=pn}if(ie===J.length)return a(Y,Zt),ye&&oa(Y,ie),Ht;if(Zt===null){for(;ie<J.length;ie++)Zt=pt(Y,J[ie],dt),Zt!==null&&(G=c(Zt,G,ie),Re===null?Ht=Zt:Re.sibling=Zt,Re=Zt);return ye&&oa(Y,ie),Ht}for(Zt=s(Zt);ie<J.length;ie++)pn=tt(Zt,Y,ie,J[ie],dt),pn!==null&&(t&&(Ne=pn.alternate,Ne!==null&&Zt.delete(Ne.key===null?ie:Ne.key)),G=c(pn,G,ie),Re===null?Ht=pn:Re.sibling=pn,Re=pn);return t&&Zt.forEach(function(is){return n(Y,is)}),ye&&oa(Y,ie),Ht}function kt(Y,G,J,dt){if(J==null)throw Error(r(151));for(var Ht=null,Re=null,Zt=G,ie=G=0,pn=null,Ne=J.next();Zt!==null&&!Ne.done;ie++,Ne=J.next()){Zt.index>ie?(pn=Zt,Zt=null):pn=Zt.sibling;var is=k(Y,Zt,Ne.value,dt);if(is===null){Zt===null&&(Zt=pn);break}t&&Zt&&is.alternate===null&&n(Y,Zt),G=c(is,G,ie),Re===null?Ht=is:Re.sibling=is,Re=is,Zt=pn}if(Ne.done)return a(Y,Zt),ye&&oa(Y,ie),Ht;if(Zt===null){for(;!Ne.done;ie++,Ne=J.next())Ne=pt(Y,Ne.value,dt),Ne!==null&&(G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return ye&&oa(Y,ie),Ht}for(Zt=s(Zt);!Ne.done;ie++,Ne=J.next())Ne=tt(Zt,Y,ie,Ne.value,dt),Ne!==null&&(t&&(pn=Ne.alternate,pn!==null&&Zt.delete(pn.key===null?ie:pn.key)),G=c(Ne,G,ie),Re===null?Ht=Ne:Re.sibling=Ne,Re=Ne);return t&&Zt.forEach(function(AM){return n(Y,AM)}),ye&&oa(Y,ie),Ht}function me(Y,G,J,dt){if(typeof J=="object"&&J!==null&&J.type===V&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ht=J.key;G!==null;){if(G.key===Ht){if(Ht=J.type,Ht===V){if(G.tag===7){a(Y,G.sibling),dt=l(G,J.props.children),Ba(dt,J),dt.return=Y,Y=dt;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===_t&&ws(Ht)===G.type){a(Y,G.sibling),dt=l(G,J.props),Ba(dt,J),dt.return=Y,Y=dt;break t}a(Y,G);break}else n(Y,G);G=G.sibling}J.type===V?(dt=Ms(J.props.children,Y.mode,dt,J.key),Ba(dt,J),dt.return=Y,Y=dt):(dt=Gl(J.type,J.key,J.props,null,Y.mode,dt),Ba(dt,J),dt.return=Y,Y=dt)}return x(Y);case R:t:{for(Ht=J.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Y,G.sibling),dt=l(G,J.children||[]),dt.return=Y,Y=dt;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}dt=lf(J,Y.mode,dt),dt.return=Y,Y=dt}return x(Y);case _t:return J=ws(J),me(Y,G,J,dt)}if(At(J))return Ut(Y,G,J,dt);if(nt(J)){if(Ht=nt(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),kt(Y,G,J,dt)}if(typeof J.then=="function")return me(Y,G,Ql(J),dt);if(J.$$typeof===ut)return me(Y,G,Wl(Y,J),dt);Jl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Y,G.sibling),dt=l(G,J),dt.return=Y,Y=dt):(a(Y,G),dt=of(J,Y.mode,dt),dt.return=Y,Y=dt),x(Y)):a(Y,G)}return function(Y,G,J,dt){try{Do=0;var Ht=me(Y,G,J,dt);return dr=null,Ht}catch(Zt){if(Zt===hr||Zt===Zl)throw Zt;var Re=qn(29,Zt,null,Y.mode);return Re.lanes=dt,Re.return=Y,Re}}}var Us=j0(!0),Z0=j0(!1),Fa=!1;function _f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Hl(t),N0(t,null,a),n}return Fl(t,s,n,a),Hl(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}function Sf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=x:c=c.next=x,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var yf=!1;function No(){if(yf){var t=fr;if(t!==null)throw t}}function Lo(t,n,a,s){yf=!1;var l=t.updateQueue;Fa=!1;var c=l.firstBaseUpdate,x=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var O=b,W=O.next;O.next=null,x===null?c=W:x.next=W,x=O;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==x&&(b===null?it.firstBaseUpdate=W:b.next=W,it.lastBaseUpdate=O))}if(c!==null){var pt=l.baseState;x=0,it=W=O=null,b=c;do{var k=b.lane&-536870913,tt=k!==b.lane;if(tt?(Ae&k)===k:(s&k)===k){k!==0&&k===Rs&&(yf=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ut=t,kt=b;k=n;var me=a;switch(kt.tag){case 1:if(Ut=kt.payload,typeof Ut=="function"){pt=Ut.call(me,pt,k);break t}pt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=kt.payload,k=typeof Ut=="function"?Ut.call(me,pt,k):Ut,k==null)break t;pt=z({},pt,k);break t;case 2:Fa=!0}}k=b.callback,k!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[k]:tt.push(k))}else tt={lane:k,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(W=it=tt,O=pt):it=it.next=tt,x|=k;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);it===null&&(O=pt),l.baseState=O,l.firstBaseUpdate=W,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),ja|=x,t.lanes=x,t.memoizedState=pt}}function K0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Q0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)K0(a[t],n)}var Va=le(null),$l=le(0);function J0(t,n){t=pa,te($l,t),te(Va,n),pa=t|n.baseLanes}function Mf(){te($l,pa),te(Va,Va.current)}function bf(){pa=$l.current,Jt(Va),Jt($l)}var wn=le(null),Pn=null;function Xa(t){var n=t.alternate;te(Dn,Dn.current&1),te(wn,t),Pn===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Pn=t)}function Ef(t){te(Dn,Dn.current),te(wn,t),Pn===null&&(Pn=t)}function $0(t){t.tag===22?(te(Dn,Dn.current),te(wn,t),Pn===null&&(Pn=t)):ka()}function ka(){te(Dn,Dn.current),te(wn,wn.current)}function ni(t){Jt(wn),Pn===t&&(Pn=null),Jt(Dn)}var Dn=le(0);function Oo(t,n){te(wn,wn.current),te(Dn,n)}function Tf(t){Jt(Dn),Jt(wn),Pn===t&&(Pn=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Wh(a)||jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,pe=null,ke=null,hn=null,eu=!1,pr=!1,Ns=!1,nu=0,Po=0,mr=null,WS=0;function nn(){throw Error(r(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Rf(t,n,a,s,l,c){return ca=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?zm:Im,Ns=!1,c=a(s,l),Ns=!1,pr&&(c=em(n,a,s,l)),tm(t),c}function tm(t){Mt.H=uu;var n=ke!==null&&ke.next!==null;if(ca=0,hn=ke=pe=null,eu=!1,Po=0,mr=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&ql(t)&&(dn=!0))}function em(t,n,a,s){pe=t;var l=0;do{if(pr&&(mr=null),Po=0,pr=!1,25<=l)throw Error(r(301));if(l+=1,hn=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=ey,c=n(a,s)}while(pr);return c}function jS(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?zo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(pe.flags|=1024),n}function Cf(){var t=nu!==0;return nu=0,t}function wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}ca=0,hn=ke=pe=null,pr=!1,Po=nu=0,mr=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(ke===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,ke=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var n=Po;return Po+=1,mr===null&&(mr=[]),t=Y0(mr,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?zm:Im),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===ht)return;if(t.$$typeof===ut)return Cn(t)}throw Error(r(438,String(t)))}function Uf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=pe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Te;return n.index++,a}function fa(t,n){return typeof n=="function"?n(t):n}function su(t){var n=ln();return Nf(n,ke,t)}function Nf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var x=l.next;l.next=c.next,c.next=x}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=x=null,O=null,W=n,it=!1;do{var pt=W.lane&-536870913;if(pt!==W.lane?(Ae&pt)===pt:(ca&pt)===pt){var k=W.revertLane;if(k===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),pt===Rs&&(it=!0);else if((ca&k)===k){W=W.next,k===Rs&&(it=!0);continue}else pt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},O===null?(b=O=pt,x=c):O=O.next=pt,pe.lanes|=k,ja|=k;pt=W.action,Ns&&a(c,pt),c=W.hasEagerState?W.eagerState:a(c,pt)}else k={lane:pt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},O===null?(b=O=k,x=c):O=O.next=k,pe.lanes|=pt,ja|=pt;W=W.next}while(W!==null&&W!==n);if(O===null?x=c:O.next=b,!ei(c,t.memoizedState)&&(dn=!0,it&&(a=fr,a!==null)))throw a;t.memoizedState=c,t.baseState=x,t.baseQueue=O,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Lf(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var x=l=l.next;do c=t(c,x.action),x=x.next;while(x!==l);ei(c,n.memoizedState)||(dn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function nm(t,n,a){var s=pe,l=ln(),c=ye;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!ei((ke||l).memoizedState,a);if(x&&(l.memoizedState=a,dn=!0),l=l.queue,zf(sm.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||x||hn!==null&&(hn.memoizedState.tag&1)!==0,xr(t?9:8,{destroy:void 0},am.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));c||(ca&127)!==0||im(s,n,a)}return a}function im(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=iu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function am(t,n,a,s){n.value=a,n.getSnapshot=s,rm(n)&&om(t)}function sm(t,n,a){return a(function(){rm(n)&&om(t)})}function rm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function om(t){var n=ys(t,2);n!==null&&Kn(n,t,2)}function Of(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Ns){cn(!0);try{a()}finally{cn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},n}function lm(t,n,a,s){return t.baseState=a,Nf(t,ke,typeof s=="function"?s:fa)}function ZS(t,n,a,s,l){if(lu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){c.listeners.push(x)}};Mt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,um(n,c)):(c.next=a.next,n.pending=a.next=c)}}function um(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,x={};x.types=c!==null?c.types:null,Mt.T=x;try{var b=a(l,s),O=Mt.S;O!==null&&O(x,b),cm(t,n,b)}catch(W){Pf(t,n,W)}finally{c!==null&&x.types!==null&&(c.types=x.types),Mt.T=c}}else try{c=a(l,s),cm(t,n,c)}catch(W){Pf(t,n,W)}}function cm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){fm(t,n,s)},function(s){return Pf(t,n,s)}):fm(t,n,a)}function fm(t,n,a){n.status="fulfilled",n.value=a,hm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,um(t,a)))}function Pf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,hm(n),n=n.next;while(n!==s)}t.action=null}function hm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function dm(t,n){return n}function pm(t,n){if(ye){var a=Ke.formState;if(a!==null){t:{var s=pe;if(ye){if(Qe){e:{for(var l=Qe,c=_i;l.nodeType!==8;){if(!c){l=null;break e}if(l=Si(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Qe=Si(l.nextSibling),s=l.data==="F!";break t}}za(s)}s=!1}s&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:n},a.queue=s,a=Lm.bind(null,pe,s),s.dispatch=a,s=Of(!1),c=Gf.bind(null,pe,!1,s.queue),s=Hn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=ZS.bind(null,pe,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function mm(t){var n=ln();return xm(n,ke,t)}function xm(t,n,a){if(n=Nf(t,n,dm)[0],t=su(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=zo(n)}catch(x){throw x===hr?Zl:x}else s=n;n=ln();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,xr(9,{destroy:void 0},KS.bind(null,l,a),null)),[s,c,t]}function KS(t,n){t.action=n}function gm(t){var n=ln(),a=ke;if(a!==null)return xm(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function xr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=pe.updateQueue,n===null&&(n=iu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function _m(){return ln().memoizedState}function ru(t,n,a,s){var l=Hn();pe.flags|=t,l.memoizedState=xr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ou(t,n,a,s){var l=ln();s=s===void 0?null:s;var c=l.memoizedState.inst;ke!==null&&s!==null&&Af(s,ke.memoizedState.deps)?l.memoizedState=xr(n,c,a,s):(pe.flags|=t,l.memoizedState=xr(1|n,c,a,s))}function vm(t,n){ru(8390656,8,t,n)}function zf(t,n){ou(2048,8,t,n)}function QS(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=iu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Sm(t){var n=ln().memoizedState;return QS({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function ym(t,n){return ou(4,2,t,n)}function Mm(t,n){return ou(4,4,t,n)}function bm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Em(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,bm.bind(null,n,t),a)}function If(){}function Tm(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Af(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Am(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Af(n,s[1]))return s[0];if(s=t(),Ns){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s}function Bf(t,n,a){return a===void 0||(ca&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=zx(),pe.lanes|=t,ja|=t,a)}function Rm(t,n,a,s){return ei(a,n)?a:Va.current!==null?(t=Bf(t,a,s),ei(t,n)||(dn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=zx(),pe.lanes|=t,ja|=t,n)}function Cm(t,n,a,s,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var x=Mt.T,b={};b.types=x!==null?x.types:null,Mt.T=b,Gf(t,!1,n,a);try{var O=l(),W=Mt.S;if(W!==null&&W(b,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var it=qS(O,s);Io(t,n,it,ri(t))}else Io(t,n,s,ri(t))}catch(pt){Io(t,n,{then:function(){},status:"rejected",reason:pt},ri())}finally{Gt.p=c,x!==null&&b.types!==null&&(x.types=b.types),Mt.T=x}}function JS(){}function Ff(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=wm(t).queue;Cm(t,l,n,oe,a===null?JS:function(){return Dm(t),a(s)})}function wm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Dm(t){var n=wm(t);n.next===null&&(n=t.alternate.memoizedState),Io(t,n.next.queue,{},ri())}function Hf(){return Cn(Pr)}function Um(){return ln().memoizedState}function Nm(){return ln().memoizedState}function $S(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=Ha(a);var s=Ga(n,t,a);s!==null&&(Kn(s,n,a),Uo(s,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function ty(t,n,a){var s=ri();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?Om(n,a):(a=sf(t,n,a,s),a!==null&&(Kn(a,t,s),Pm(a,n,s)))}function Lm(t,n,a){var s=ri();Io(t,n,a,s)}function Io(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))Om(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var x=n.lastRenderedState,b=c(x,a);if(l.hasEagerState=!0,l.eagerState=b,ei(b,x))return Fl(t,n,l,0),Ke===null&&Bl(),!1}catch{}if(a=sf(t,n,l,s),a!==null)return Kn(a,t,s),Pm(a,n,s),!0}return!1}function Gf(t,n,a,s){if(s={lane:2,revertLane:Uh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(r(479))}else n=sf(t,a,s,2),n!==null&&Kn(n,t,2)}function lu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Om(t,n){pr=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Pm(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Rl(t,a)}}var uu={readContext:Cn,use:au,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},zm={readContext:Cn,use:au,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:vm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ru(4194308,4,bm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var s=t();if(Ns){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Hn();if(a!==void 0){var l=a(n);if(Ns){cn(!0);try{a(n)}finally{cn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=ty.bind(null,pe,t),[s.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=Lm.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:If,useDeferredValue:function(t,n){var a=Hn();return Bf(a,t,n)},useTransition:function(){var t=Of(!1);return t=Cm.bind(null,pe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=pe,l=Hn();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ae&127)!==0||im(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,vm(sm.bind(null,s,c,t),[t]),s.flags|=2048,xr(9,{destroy:void 0},am.bind(null,s,c,a,n),null),a},useId:function(){var t=Hn(),n=Ke.identifierPrefix;if(ye){var a=Hi,s=Fi;a=(s&~(1<<32-Bn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=WS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:pm,useActionState:pm,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Uf,useCacheRefresh:function(){return Hn().memoizedState=$S.bind(null,pe)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Im={readContext:Cn,use:au,useCallback:Tm,useContext:Cn,useEffect:zf,useImperativeHandle:Em,useInsertionEffect:ym,useLayoutEffect:Mm,useMemo:Am,useReducer:su,useRef:_m,useState:function(){return su(fa)},useDebugValue:If,useDeferredValue:function(t,n){var a=ln();return Rm(a,ke.memoizedState,t,n)},useTransition:function(){var t=su(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:nm,useId:Um,useHostTransitionStatus:Hf,useFormState:mm,useActionState:mm,useOptimistic:function(t,n){var a=ln();return lm(a,ke,t,n)},useMemoCache:Uf,useCacheRefresh:Nm,useEffectEvent:Sm},ey={readContext:Cn,use:au,useCallback:Tm,useContext:Cn,useEffect:zf,useImperativeHandle:Em,useInsertionEffect:ym,useLayoutEffect:Mm,useMemo:Am,useReducer:Lf,useRef:_m,useState:function(){return Lf(fa)},useDebugValue:If,useDeferredValue:function(t,n){var a=ln();return ke===null?Bf(a,t,n):Rm(a,ke.memoizedState,t,n)},useTransition:function(){var t=Lf(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:zo(t),n]},useSyncExternalStore:nm,useId:Um,useHostTransitionStatus:Hf,useFormState:gm,useActionState:gm,useOptimistic:function(t,n){var a=ln();return ke!==null?lm(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Uf,useCacheRefresh:Nm,useEffectEvent:Sm};function Vf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Xf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ri(),l=Ha(s);l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,s),n!==null&&(Kn(n,t,s),Uo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ri(),l=Ha(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,s),n!==null&&(Kn(n,t,s),Uo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),s=Ha(a);s.tag=2,n!=null&&(s.callback=n),n=Ga(t,s,a),n!==null&&(Kn(n,t,a),Uo(n,t,a))}};function Bm(t,n,a,s,l,c,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,x):n.prototype&&n.prototype.isPureReactComponent?!bo(a,s)||!bo(l,c):!0}function Fm(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Xf.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Hm(t){Il(t)}function Gm(t){console.error(t)}function Vm(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Xm(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function km(t){return t=Ha(t),t.tag=3,t}function Ym(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Xm(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Xm(n,a,s),typeof l!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function ny(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ts(n,a,l,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Uu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ch(t,s,l)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ch(t,s,l)),!1}throw Error(r(435,a.tag))}return Ch(t,s,l),Uu(),!1}if(ye)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==cf&&(t=Error(r(422),{cause:s}),Ao(mi(t,a)))):(s!==cf&&(n=Error(r(423),{cause:s}),Ao(mi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=mi(s,a),l=kf(t.stateNode,s,l),Sf(t,l),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=mi(c,a),Yo===null?Yo=[c]:Yo.push(c),an!==4&&(an=2),n===null)return!0;s=mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=kf(a.stateNode,s,t),Sf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Za===null||!Za.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=km(l),Ym(l,t,a,s),Sf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Yf=Error(r(461)),dn=!1;function gn(t,n,a,s){n.child=t===null?Z0(n,null,a,s):Us(n,t.child,a,s)}function qm(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var x={};for(var b in s)b!=="ref"&&(x[b]=s[b])}else x=s;return As(n),s=Rf(t,n,a,x,c,l),b=Cf(),t!==null&&!dn?(wf(t,n,l),ha(t,n,l)):(ye&&b&&Xl(n),n.flags|=1,gn(t,n,s,l),n.child)}function Wm(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!rf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,jm(t,n,c,s,l)):(t=Gl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!$f(t,l)){var x=c.memoizedProps;if(a=a.compare,a=a!==null?a:bo,a(x,s)&&t.ref===n.ref)return ha(t,n,l)}return n.flags|=1,t=ra(c,s),t.ref=n.ref,t.return=n,n.child=t}function jm(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(bo(c,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=c,$f(t,l))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ha(t,n,l)}return qf(t,n,a,s,l)}function Zm(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Km(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,c!==null?c.cachePool:null),c!==null?J0(n,c):Mf(),$0(n);else return s=n.lanes=536870912,Km(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(jl(n,c.cachePool),J0(n,c),ka(),n.memoizedState=null):(t!==null&&jl(n,null),Mf(),ka());return gn(t,n,l,a),n.child}function Bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Km(t,n,a,s,l){var c=xf();return c=c===null?null:{parent:fn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&jl(n,null),Mf(),$0(n),t!==null&&Ts(t,n,s,!0),n.childLanes=l,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Qm(t,n,a){return Us(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function iy(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(s.mode==="hidden")return t=fu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Bo(null,t);if(Ef(n),(t=Qe)?(t=bg(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=O0(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return fu(n,s)}var c=t.memoizedState;if(c!==null){var x=c.dehydrated;if(Ef(n),l)if(n.flags&256)n.flags&=-257,n=Qm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Ts(t,n,a,!1),l=(a&t.childLanes)!==0,dn||l){if(Va.current===null){if(s=Ke,s!==null&&(x=C(s,a),x!==0&&x!==c.retryLane))throw c.retryLane=x,ys(t,x),Kn(s,t,x),Yf;Uu()}n=Qm(t,n,a)}else t=c.treeContext,Qe=Si(x.nextSibling),Mn=n,ye=!0,Pa=null,_i=!1,t!==null&&I0(n,t),n=fu(n,s),n.flags|=134221824;return n}return t=ra(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function qf(t,n,a,s,l){return As(n),a=Rf(t,n,a,s,void 0,l),s=Cf(),t!==null&&!dn?(wf(t,n,l),ha(t,n,l)):(ye&&s&&Xl(n),n.flags|=1,gn(t,n,a,l),n.child)}function Jm(t,n,a,s,l,c){return As(n),n.updateQueue=null,a=em(n,s,a,l),tm(t),s=Cf(),t!==null&&!dn?(wf(t,n,c),ha(t,n,c)):(ye&&s&&Xl(n),n.flags|=1,gn(t,n,a,c),n.child)}function $m(t,n,a,s,l){if(As(n),n.stateNode===null){var c=or,x=a.contextType;typeof x=="object"&&x!==null&&(c=Cn(x)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Xf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},_f(n),x=a.contextType,c.context=typeof x=="object"&&x!==null?Cn(x):or,c.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Vf(n,a,x,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(x=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),x!==c.state&&Xf.enqueueReplaceState(c,c.state,null),Lo(n,s,c,l),No(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,O=Ls(a,b);c.props=O;var W=c.context,it=a.contextType;x=or,typeof it=="object"&&it!==null&&(x=Cn(it));var pt=a.getDerivedStateFromProps;it=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||W!==x)&&Fm(n,c,s,x),Fa=!1;var k=n.memoizedState;c.state=k,Lo(n,s,c,l),No(),W=n.memoizedState,b||k!==W||Fa?(typeof pt=="function"&&(Vf(n,a,pt,s),W=n.memoizedState),(O=Fa||Bm(n,a,O,s,k,W,x))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),c.props=s,c.state=W,c.context=x,s=O):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,vf(t,n),x=n.memoizedProps,it=Ls(a,x),c.props=it,pt=n.pendingProps,k=c.context,W=a.contextType,O=or,typeof W=="object"&&W!==null&&(O=Cn(W)),b=a.getDerivedStateFromProps,(W=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(x!==pt||k!==O)&&Fm(n,c,s,O),Fa=!1,k=n.memoizedState,c.state=k,Lo(n,s,c,l),No();var tt=n.memoizedState;x!==pt||k!==tt||Fa||t!==null&&t.dependencies!==null&&ql(t.dependencies)?(typeof b=="function"&&(Vf(n,a,b,s),tt=n.memoizedState),(it=Fa||Bm(n,a,it,s,k,tt,O)||t!==null&&t.dependencies!==null&&ql(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,O),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,O)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=O,s=it):(typeof c.componentDidUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,gr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Us(n,t.child,null,l),n.child=Us(n,null,a,l)):gn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ha(t,n,l),t}function tx(t,n,a,s){return bs(),n.flags|=256,gn(t,n,a,s),n.child}var Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(t){return{baseLanes:t,cachePool:X0()}}function Zf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function ex(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,x;if((x=c)||(x=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),x&&(l=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(l?Xa(n):ka(),(t=Qe)?(t=bg(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=O0(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw za(n);return jh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ka(),l=n.mode,c=hu({mode:"hidden",children:c},l),s=Ms(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=jf(a),s.childLanes=Zf(t,x,a),n.memoizedState=Wf,Bo(null,s)):(Xa(n),Kf(n,c))}var b=t.memoizedState;if(b!==null){var O=b.dehydrated;if(O!==null)return ay(t,n,c,x,s,O,b,a)}return l?(ka(),l=s.fallback,c=n.mode,b=t.child,O=b.sibling,s=ra(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,O!==null?l=ra(O,l):(l=Ms(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Bo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=jf(a):(c=l.cachePool,c!==null?(b=fn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=X0(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=Zf(t,x,a),n.memoizedState=Wf,Bo(t.child,s)):(Xa(n),a=t.child,t=a.sibling,a=ra(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Kf(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return Us(n,t.child,null,a),t=Kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ay(t,n,a,s,l,c,x,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,du(t,n,b)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),c=l.fallback,x=n.mode,l=hu({mode:"visible",children:l.children},x),c=Ms(c,x,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Us(n,t.child,null,b),l=n.child,l.memoizedState=jf(b),l.childLanes=Zf(t,s,b),n.memoizedState=Wf,Bo(null,l));if(Xa(n),jh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var O=s.dgst;return s=O,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ao({value:l,source:null,stack:null})),du(t,n,b)}if(dn||Ts(t,n,b,!1),s=(b&t.childLanes)!==0,dn||s){if(Va.current!==null)return du(t,n,b);if(s=Ke,s!==null&&(l=C(s,b),l!==0&&l!==x.retryLane))throw x.retryLane=l,ys(t,l),Kn(s,t,l),Yf;return Wh(c)||Uu(),du(t,n,b)}return Wh(c)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Qe=Si(c.nextSibling),Mn=n,ye=!0,Pa=null,_i=!1,t!==null&&I0(n,t),n=Kf(n,l.children),n.flags|=134221824,n)}function nx(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Yl(t.return,n,a)}function ix(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,s,l,c){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=l,x.treeForkCount=c)}function Qf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Jf(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var x=Dn.current;if(n.flags&128)return Oo(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,Oo(n,x),l==="backwards"&&t!==null?(Qf(t),gn(t,n,s,a),Qf(t)):gn(t,n,s,a),s=ye?To:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&nx(t,a,n);else if(t.tag===19)nx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=ix(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Qf(n)),pu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&tu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}pu(n,!0,a,null,c,s);break;case"together":pu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=ix(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),pu(n,!1,l,a,c,s)}return n.child}function ax(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),gn(t,n,s.children,a),n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ts(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ra(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ra(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ql(t)))}function sy(t,n,a){switch(n.tag){case 3:L(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),bs();break;case 27:case 5:et(n);break;case 4:L(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ef(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Xa(n),n.flags|=128,null;s=Ts(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?ex(t,n,a):(Xa(n),t=ha(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return Jf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ts(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Jf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Oo(n,Dn.current),s)break;return null;case 22:return n.lanes=0,Zm(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return ha(t,n,a)}function sx(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return dn=!1,sy(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ye&&(n.flags&1048576)!==0&&z0(n,To,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")rf(t)?(s=Ls(t,s),n.tag=1,n=$m(null,n,t,s,a)):(n.tag=0,n=qf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=qm(null,n,t,s,a);break t}else if(l===gt){n.tag=14,n=Wm(null,n,t,s,a);break t}else if(l===ut){n.tag=10,n.type=t,n=ax(null,n,a);break t}}throw n=Pt(t)||t,Error(r(306,n,""))}}return n;case 0:return qf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ls(s,n.pendingProps),$m(t,n,s,l,a);case 3:t:{if(L(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,vf(t,n),Lo(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Ia(n,fn,s),s!==c.cache&&df(n,[fn],a,!0),No(),s=x.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=tx(t,n,s,a);break t}else if(s!==l){l=mi(Error(r(424)),n),Ao(l),n=tx(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=Si(t.firstChild),Mn=n,ye=!0,Pa=null,_i=!0,a=Z0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(bs(),s===l){n=ha(t,n,a);break t}gn(t,n,s,a)}n=n.child}return n;case 26:return gr(t,n),t===null?(a=Dg(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=ug(n.type,n.pendingProps,qt.current,n)):n.memoizedState=Dg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&ye&&(s=n.stateNode=Ag(n.type,n.pendingProps,qt.current),Mn=n,_i=!0,l=Qe,Ja(n.type)?(Zh=l,Qe=Si(s.firstChild)):Qe=l),gn(t,n,n.pendingProps.children,a),gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((l=s=Qe)&&(s=$y(s,n.type,n.pendingProps,_i),s!==null?(n.stateNode=s,Mn=n,Qe=Si(s.firstChild),_i=!1,l=!0):l=!1),l||za(n)),et(n),l=n.type,c=n.pendingProps,x=t!==null?t.memoizedProps:null,s=c.children,Hh(l,c)?s=null:x!==null&&Hh(l,x)&&(n.flags|=32),n.memoizedState!==null&&(l=Rf(t,n,jS,null,null,a),Pr._currentValue=l),gr(t,n),gn(t,n,s,a),n.child;case 6:return t===null&&ye&&((t=a=Qe)&&(a=tM(a,n.pendingProps,_i),a!==null?(n.stateNode=a,Mn=n,Qe=null,t=!0):t=!1),t||za(n)),null;case 13:return ex(t,n,a);case 4:return L(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Us(n,null,s,a):gn(t,n,s,a),n.child;case 11:return qm(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,gr(t,n),gn(t,n,s,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return ax(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,As(n),l=Cn(l),s=s(l),n.flags|=1,gn(t,n,s,a),n.child;case 14:return Wm(t,n,n.type,n.pendingProps,a);case 15:return jm(t,n,n.type,n.pendingProps,a);case 19:return Jf(t,n,a);case 31:return iy(t,n,a);case 22:return Zm(t,n,a,n.pendingProps);case 24:return As(n),s=Cn(fn),t===null?(l=xf(),l===null&&(l=Ke,c=pf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},_f(n),Ia(n,fn,l)):((t.lanes&a)!==0&&(vf(t,n),Lo(n,null,null,a),No()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ia(n,fn,s)):(s=c.cache,Ia(n,fn,s),s!==l.cache&&df(n,[fn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:gr(t,n),gn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function da(t){t.flags|=4}function th(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Og(n,s):Og(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Hx())t.flags|=8192;else throw Ds=Kl,gf}else t.flags&=-16777217}function rx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Pg(n))if(Hx())t.flags|=8192;else throw Ds=Kl,gf}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Tl():536870912,t.lanes|=n,Mr|=n)}function Fo(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function ry(t,n,a){var s=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ua(fn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(cr(n)?da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(da(n),c!==null?(Je(n),rx(n,c)):(Je(n),th(n,l,null,s,a))):c?c!==t.memoizedState?(da(n),Je(n),rx(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&da(n),Je(n),th(n,l,t,s,a)),null;case 27:if(mt(n),a=qt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Bt.current,cr(n)?B0(n):(t=Ag(l,s,a),n.stateNode=t,da(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=Bt.current,cr(n))B0(n);else{var x=Ko(qt.current);switch(c){case 1:c=x.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=x.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=x.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=x.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=x.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?x.createElement(l,{is:s.is}):x.createElement(l)}}c[Tt]=n,c[Ot]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)c.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=c;t:switch(Nn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&da(n)}}return Je(n),n.subtreeFlags&=-33554433,th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=qt.current,cr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||sg(t.nodeValue,a)),t||za(n,!0)}else t=Ko(t).createTextNode(s),t[Tt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=cr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Tt]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=cr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Tt]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&Ph(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ua(n.type),Je(n),null;case 19:if(Tf(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Fo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=tu(t),c!==null){for(n.flags|=128,Fo(s,!1),t=c.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)L0(a,t),a=a.sibling;return Oo(n,Dn.current&1|2),ye&&oa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&B()>Ru&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304)}else{if(!l)if(t=tu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),Fo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ye)return Je(n),null}else 2*B()-s.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=B(),t.sibling=null,c=Dn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ye?Oo(n,c):(a=c,te(wn,n),te(Dn,a),Pn===null&&(Pn=n)),ye&&oa(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ni(n),bf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function oy(t,n){switch(uf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(fn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(r(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Tf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ua(n.type),null;case 22:case 23:return ni(n),bf(),t!==null&&Jt(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(fn),null;case 25:return null;default:return null}}function ox(t,n){switch(uf(n),n.tag){case 3:ua(fn),E();break;case 26:case 27:case 5:mt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Tf(n);break;case 10:ua(n.type);break;case 22:case 23:ni(n),bf(),t!==null&&Jt(Cs);break;case 24:ua(fn)}}function Ho(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,x=a.inst;s=c(),x.destroy=s}a=a.next}while(a!==l)}}catch(b){Ge(n,n.return,b)}}function Ya(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var x=s.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,l=n;var O=a,W=b;try{W()}catch(it){Ge(l,O,it)}}}s=s.next}while(s!==c)}}catch(it){Ge(n,n.return,it)}}function lx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Q0(n,a)}catch(s){Ge(t,t.return,s)}}}function ux(t,n,a){a.props=Ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function Gi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=aa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=xg(c)),s=l.ref;break;case 7:if(t.stateNode===null){var x=new oi(t);p(t.child,!1,Qy,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ge(t,n,b)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ge(t,n,l)}else a.current=null}function xu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Mg(t.stateNode,n[a])}function cx(t){for(var n=t.return;n!==null&&(nh(n)&&Mg(t.stateNode,n.stateNode),!eh(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(nh(n)&&Jy(t.stateNode,n.stateNode),!eh(n));)n=n.return}function eh(t){return t.tag===5||t.tag===3||t.tag===27}function nh(t){return t&&t.tag===7&&t.stateNode!==null}function ih(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ge(t,t.return,l)}}function ah(t,n,a){try{var s=t.stateNode;Ly(s,t.type,a,n),s[Ot]=n}catch(l){Ge(t,t.return,l)}}function fx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function sh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||fx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),xu(t,s),ge=!0;else if(l!==4&&(l===27&&(xu(t,s),s=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(rh(t,n,a,s),t=t.sibling;t!==null;)rh(t,n,a,s),t=t.sibling}function gu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),xu(t,s),ge=!0;else if(l!==4&&(l===27&&(xu(t,s),s=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(gu(t,n,a,s),t=t.sibling;t!==null;)gu(t,n,a,s),t=t.sibling}function hx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Nn(n,s,a),n[Tt]=t,n[Ot]=a}catch(c){Ge(t,t.return,c)}}var _u=!1,ii=null;function dx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(_u=!0)}var Vi=null;function px(){var t=Vi;return Vi=null,t}var Wn=0;function _r(t,n,a,s,l){return Wn=0,mx(t.child,n,a,s,l)}function mx(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var b=Xh(x);s.push(b),b.view&&(c=!0)}else c||Xh(x).view&&(c=!0);_u=!0,pg(x,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||mx(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Xi(t,n){for(;t!==null;)t.tag===5?mg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function vu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(_r(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function oh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=aa(s,a),c=sa(s.default,a.paired?s.share:s.enter);c!=="none"?_r(t,l,c,null,!1)?(vu(t),a.paired||n||Ar(t,s.onEnter)):Xi(t.child,!1):vu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t,n),t=t.sibling;else vu(t)}function lh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=sa(a.default,a.share);if(c!=="none"&&(_r(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ar(t,a.onShare)):Xi(t.child,!1)),n.delete(s),n.size===0)break}}}lh(t)}t=t.sibling}}}function uh(t){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode),s=ii!==null?ii.get(a):void 0,l=sa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(_r(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ii.delete(a),Ar(t,n.onShare)):Ar(t,n.onExit):Xi(t.child,!1)),ii!==null&&lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t),t=t.sibling;else ii!==null&&lh(t)}function xx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&_r(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&xx(t);t=t.sibling}}function ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}ch(t)}t=t.sibling}}function Su(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Su(t),t=t.sibling;else ch(t)}function gx(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&gx(t),t=t.sibling}function fh(t,n,a,s,l,c,x){for(var b=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(c!==null&&Wn<c.length){var W=c[Wn],it=Xh(O);(W.view||it.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(it.clip)pt=!0;else{pt=W.rect;var k=it.rect;pt=pt.y!==k.y||pt.x!==k.x||pt.height!==k.height||pt.width!==k.width}pt&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&pg(O,Wn===0?a:a+"_"+Wn,l),b&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(O,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:fh(t,n.child,a,s,l,c,x)&&(b=!0));n=n.sibling}return b}function _x(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=aa(a,s),c=sa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Wn=0,l=fh(s,b,l,l,c,x,!1),(t.flags&4)!==0&&l&&Ar(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&_x(t);t=t.sibling}}var bn=!1,Ie=!1,ki=!1,hh=!1,vx=typeof WeakSet=="function"?WeakSet:Set,En=null,Yi=!1,Vo=!1,yu=!1,dh=!1;function ly(t,n,a){if(t=t.containerInfo,Bh=zr,t=b0(t),Jc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,x=l.focusNode;l=l.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var b=0,O=-1,W=-1,it=0,pt=0,k=t,tt=null;e:for(;;){for(var Ut;k!==s||c!==0&&k.nodeType!==3||(O=b+c),k!==x||l!==0&&k.nodeType!==3||(W=b+l),k.nodeType===3&&(b+=k.nodeValue.length),(Ut=k.firstChild)!==null;)tt=k,k=Ut;for(;;){if(k===t)break e;if(tt===s&&++it===c&&(O=b),tt===x&&++pt===l&&(W=b),(Ut=k.nextSibling)!==null)break;k=tt,tt=k.parentNode}k=Ut}s=O===-1||W===-1?null:{start:O,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Fh={focusedElem:t,selectionRange:s},zr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&uh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&dx(t),Mu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&uh(s),Mu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&dx(t),Mu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&xx(t),Mu(a))}}ii=null}function Mu(t){for(;En!==null;){var n=En,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var x=Ls(n.type,l);a=c.getSnapshotBeforeUpdate(x,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)qh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":qh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=aa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=sa(l.default,l.update),l!=="none"&&_r(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function Sx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),s&4&&Ho(5,a);break;case 1:if(qi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ge(a,a.return,x)}else{var l=Ls(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ge(a,a.return,x)}}s&64&&lx(a),s&512&&Gi(a,a.return);break;case 3:if(qi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Q0(t,n)}catch(x){Ge(a,a.return,x)}}break;case 27:n===null&&s&4&&hx(a);case 26:case 5:qi(t,a),n===null&&s&4&&ih(a),s&512&&Gi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),s&4&&Ex(t,a);break;case 13:qi(t,a),s&4&&Tx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Sy.bind(null,a),eM(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var c=n!==null&&n.memoizedState!==null||Ie;n=bn,l=Ie,bn=s,(Ie=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),wi(t,a,s)):qi(t,a),bn=n,Ie=l}break;case 30:qi(t,a),s&512&&Gi(a,a.return);break;case 7:s&512&&Gi(a,a.return);default:qi(t,a)}}function ph(t,n){for(t=t.child;t!==null;)yx(t,n),t=t.sibling}function yx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,x=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(O){Ge(t,t.return,O)}mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ge=!0}catch(O){Ge(t,t.return,O)}break;case 18:try{var b=t.stateNode;n?dg(b,!0):dg(t.stateNode,!1)}catch(O){Ge(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&ph(t,n);break;default:ph(t,n)}}function mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:yx(a,s);break t;case 22:a.memoizedState===null&&mh(a,s);break t;default:mh(a,s)}}t=t.sibling}}function Mx(t){var n=t.alternate;n!==null&&(t.alternate=null,Mx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,jn=!1;function Ri(t,n,a){for(a=a.child;a!==null;)bx(t,n,a),a=a.sibling}function bx(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Ie||Un(a,n),Ri(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Un(a,n),Go(a);var s=tn,l=jn;Ja(a.type)&&(tn=a.stateNode,jn=!1),Ri(t,n,a),Rg(a.stateNode,a.type,a.memoizedProps),tn=s,jn=l;break;case 5:Ie||Un(a,n),Go(a);case 6:if(a.tag===6&&Go(a),s=tn,l=jn,tn=null,Ri(t,n,a),tn=s,jn=l,tn!==null)if(jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),ge=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(jn?(t=tn,hg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ir(t)):hg(tn,a.stateNode));break;case 4:s=tn,l=jn,tn=a.stateNode.containerInfo,jn=!0,Ri(t,n,a),tn=s,jn=l;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Ie||Ya(4,a,n),Ri(t,n,a);break;case 1:Ie||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&ux(a,n,s)),Ri(t,n,a);break;case 21:Ri(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ri(t,n,a),Ie=s;break;case 30:Un(a,n),Ri(t,n,a);break;case 7:Ie||Un(a,n),Ri(t,n,a);break;default:Ri(t,n,a)}}function Ex(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ir(t)}catch(a){Ge(n,n.return,a)}}}function Tx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ir(t)}catch(a){Ge(n,n.return,a)}}function uy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new vx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new vx),n;default:throw Error(r(435,t.tag))}}function bu(t,n){var a=uy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=yy.bind(null,t,s);s.then(l,l)}})}function Gn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],x=t,b=n,O=b;t:for(;O!==null;){switch(O.tag){case 27:if(Ja(O.type)){tn=O.stateNode,jn=!1;break t}break;case 5:tn=O.stateNode,jn=!1;break t;case 3:case 4:tn=O.stateNode.containerInfo,jn=!0;break t}O=O.return}if(tn===null)throw Error(r(160));bx(x,b,c),tn=null,jn=!1,x=c.alternate,x!==null&&(x.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ax(n,t,a),n=n.sibling}var Ci=null;function Ax(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var x=s[c];x.ref.impl=x.nextImpl}Gn(n,t,a),Vn(t),l&4&&(Ya(3,t,t.return),Ho(3,t),Ya(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),l&512&&(Ie||s===null||Un(s,s.return)),l&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ci,Gn(n,t,a),Vn(t),l&512&&(Ie||s===null||Un(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=ug(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ue]||s[Tt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Nn(s,n,a),s[Tt]=t,Le(s),n=s;break t;case"link":if(c=Lg("link","href",l).get(n+(a.href||""))){for(x=0;x<c.length;x++)if(s=c[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(x,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=Lg("meta","content",l).get(n+(a.content||""))){for(x=0;x<c.length;x++)if(s=c[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(x,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Tt]=t,Le(s),n=s}t.stateNode=n}else bn||$h(c,t.type,t.stateNode);else t.stateNode=Ng(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?bn||$h(c,t.type,t.stateNode):Ng(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ah(t,t.memoizedProps,s.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),l&512&&(Ie||s===null||Un(s,s.return)),s!==null&&l&4&&ah(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ki,ki=!1,Gn(n,t,a),ki=c,Vn(t),l&512&&(Ie||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{tr(n,""),ge=!0}catch(it){Ge(t,t.return,it)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ah(t,n,s!==null?s.memoizedProps:n)),l&1024&&(hh=!0);break;case 6:if(Gn(n,t,a),Vn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ge=!0}catch(it){Ge(t,t.return,it)}}break;case 3:if(ge=!1,Bu=null,c=Ci,Ci=Qo(n.containerInfo),Gn(n,t,a),Ci=c,Vn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(it){Ge(t,t.return,it)}hh&&(hh=!1,Rx(t)),ge=!1;break;case 4:l=ki,ki=bn,s=Wp(),c=Ci,Ci=Qo(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ci=c,ge&&Vo&&(yu=!0),ge=s,ki=l;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Au=B()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:c=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var b=bn,O=Ie,W=ki;bn=b||c,ki=W||c,Ie=O||x,Gn(n,t,a),Ie=O,ki=W,bn=b,Vn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||x||bn||Ie||(n=x||Ie,a=bn,s=Ie,bn=c||bn,Ie=n,qa(t,2),bn=a,Ie=s),!c&&ki||ph(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:l&512&&(Ie||s===null||Un(s,s.return)),l=Wp(),c=Vo,x=(a&335544064)===a,b=t.memoizedProps,Vo=x&&sa(b.default,b.update)!=="none",Gn(n,t,a),Vn(t),x&&s!==null&&ge&&(t.flags|=4),Vo=c,ge=l;break;case 21:break;case 7:l&512&&(Ie||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(fx(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(nh(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(eh(l))break;l=l.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,O=sh(t);gu(t,O,b,x);break;case 5:var W=a.stateNode;a.flags&32&&(tr(W,""),a.flags&=-33);var it=sh(t);gu(t,it,W,x);break;case 3:case 4:var pt=a.stateNode.containerInfo,k=sh(t);rh(t,k,pt,x);break;default:throw Error(r(161))}}catch(tt){Ge(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Rx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Rx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,zr=!0,n.reset(),zr=!1),t=t.sibling}}function vr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Cx(n,t),n=n.sibling;else _x(n)}function Cx(t,n){var a=t.alternate;if(a===null)oh(t,!1);else switch(t.tag){case 3:if(dh=Yi=!1,px(),vr(n,t),!Yi&&!yu){if(t=Vi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];mg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dh=!0}Vi=null;break;case 5:vr(n,t);break;case 4:s=Yi,Yi=!1,vr(n,t),Yi&&(yu=!0),Yi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?oh(t,!1):vr(n,t));break;case 30:s=Yi,l=px(),Yi=!1,vr(n,t),Yi&&(t.flags|=4);var c=t.memoizedProps,x=t.stateNode;n=aa(c,x),x=aa(a.memoizedProps,x);var b=sa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=fh(t,a,n,x,b,c,!0),Wn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ar(t,t.memoizedProps.onUpdate),Vi=l):l!==null&&(l.push.apply(l,Vi),Vi=l),Yi=(t.flags&32)!==0?!0:s;break;default:vr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Sx(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),qa(a,s);break;case 1:Un(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&ux(a,a.return,l),qa(a,s);break;case 27:(s&2)!==0&&Rg(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Go(a),qa(a,s);break;case 6:Go(a);break;case 26:Un(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),qa(a,s);break;case 22:a.memoizedState===null&&qa(a,s);break;case 30:Un(a,a.return),qa(a,s);break;case 7:Un(a,a.return);default:qa(a,s)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,x=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:wi(l,c,a),Ho(4,c);break;case 1:if(wi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){Ge(s,s.return,it)}if(s=c,l=s.updateQueue,l!==null){var O=s.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)K0(W[l],O)}catch(it){Ge(s,s.return,it)}}b&&x&64&&lx(c),Gi(c,c.return);break;case 27:(a&2)!==0&&hx(c);case 5:c.tag!==5&&c.tag!==27||cx(c),wi(l,c,a),b&&s===null&&x&4&&ih(c),Gi(c,c.return);break;case 6:cx(c);break;case 26:O=c.stateNode,c.memoizedState!==null||O===null||bn||$h(Qo(O.ownerDocument),c.type,O),wi(l,c,a),b&&s===null&&x&4&&ih(c),Gi(c,c.return);break;case 12:wi(l,c,a);break;case 31:wi(l,c,a),b&&x&4&&Ex(l,c);break;case 13:wi(l,c,a),b&&x&4&&Tx(l,c);break;case 22:c.memoizedState===null&&wi(l,c,a),Gi(c,c.return);break;case 30:wi(l,c,a),Gi(c,c.return);break;case 7:Gi(c,c.return);default:wi(l,c,a)}n=n.sibling}}function xh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ro(a))}function gh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)wx(t,n,a,s),n=n.sibling;else l&&gx(n)}function wx(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),c&2048&&Ho(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ro(c)));break;case 12:if(c&2048){vi(t,n,a,s),c=n.stateNode;try{var x=n.memoizedProps,b=x.id,O=x.onPostCommit;typeof O=="function"&&O(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){Ge(n,n.return,W)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Su(b),x._visibility&2?vi(t,n,a,s):Xo(t,n)):(l&&b!==null&&b.memoizedState!==null&&Su(n),x._visibility&2?vi(t,n,a,s):(x._visibility|=2,Sr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&xh(b,n);break;case 24:vi(t,n,a,s),c&2048&&gh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Xi(c.child,!0),Xi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function Sr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,x=n,b=a,O=s,W=x.flags;switch(x.tag){case 0:case 11:case 15:Sr(c,x,b,O,l),Ho(8,x);break;case 23:break;case 22:var it=x.stateNode;x.memoizedState!==null?it._visibility&2?Sr(c,x,b,O,l):Xo(c,x):(it._visibility|=2,Sr(c,x,b,O,l)),l&&W&2048&&xh(x.alternate,x);break;case 24:Sr(c,x,b,O,l),l&&W&2048&&gh(x.alternate,x);break;default:Sr(c,x,b,O,l)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Xo(a,s),l&2048&&xh(s.alternate,s);break;case 24:Xo(a,s),l&2048&&gh(s.alternate,s);break;default:Xo(a,s)}n=n.sibling}}var Os=8192;function Ps(t,n,a){if(t.subtreeFlags&Os)for(t=t.child;t!==null;)Dx(t,n,a),t=t.sibling}function Dx(t,n,a){switch(t.tag){case 26:Ps(t,n,a),t.flags&Os&&(t.memoizedState!==null?mM(a,Ci,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Ig(a,t)));break;case 5:Ps(t,n,a),t.flags&Os&&(t=t.stateNode,(n&335544128)===n&&Ig(a,t));break;case 3:case 4:var s=Ci;Ci=Qo(t.stateNode.containerInfo),Ps(t,n,a),Ci=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Os,Os=16777216,Ps(t,n,a),Os=s):Ps(t,n,a));break;case 30:if((t.flags&Os)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ii===null&&(ii=new Map),ii.set(s,l)}Ps(t,n,a);break;default:Ps(t,n,a)}}function Ux(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Lx(s,t)}Ux(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Nx(t),t=t.sibling}function Nx(t){switch(t.tag){case 0:case 11:case 15:ko(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:ko(t);break;case 12:ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Eu(t)):ko(t);break;default:ko(t)}}function Eu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Lx(s,t)}Ux(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Eu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Eu(n));break;default:Eu(n)}t=t.sibling}}function Lx(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ro(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var l=s.sibling,c=s.return;if(Mx(s),s===a){En=null;break t}if(l!==null){l.return=c,En=l;break t}En=c}}}var cy={getCacheForType:function(t){var n=Cn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(fn).controller.signal}},fy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,Me=null,Ae=0,He=0,ai=null,Wa=!1,yr=!1,_h=!1,pa=0,an=0,ja=0,zs=0,Tu=0,si=0,Mr=0,Yo=null,Zn=null,vh=!1,Au=0,Ox=0,Ru=1/0,Cu=null,Za=null,en=0,Di=null,Is=null,Wi=0,Sh=0,yh=null,Px=null,br=null,Er=null,Tr=null,qo=0,wu=null;function ri(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:Mt.T!==null?Uh():lt()}function zx(){if(si===0)if((Ae&536870912)===0||ye){var t=ms;ms<<=1,(ms&3932160)===0&&(ms=262144),si=t}else si=536870912;return t=wn.current,t!==null&&(t.flags|=32),si}function Ar(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=xg(aa(t.memoizedProps,a))),Er===null&&(Er=[]),Er.push(n.bind(null,s))}}function Kn(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Rr(t,0),Ka(t,Ae,si,!1)),_s(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(zs|=a),an===4&&Ka(t,Ae,si,!1)),ji(t))}function Ix(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ii(t,n),l=s?py(t,n):bh(t,n,!0),c=s;do{if(l===0){yr&&!s&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!hy(a)){l=bh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;l=Yo;var O=b.current.memoizedState.isDehydrated;if(O&&(Rr(b,x).flags|=256),x=bh(b,x,!1),x!==2&&x!==6){if(_h&&!O){b.errorRecoveryDisabledLanes|=c,zs|=c,l=4;break t}c=Zn,Zn=l,c!==null&&(Zn===null?Zn=c:Zn.push.apply(Zn,c))}l=x}if(c=!1,l!==2)continue}}if(l===1){Rr(t,0),Ka(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(s,n,si,!Wa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Au+300-B(),10<l)){if(Ka(s,n,si,!Wa),gs(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=Vh(Bx.bind(null,s,a,Zn,Cu,vh,n,si,zs,Mr,Wa,c,"Throttled",-0,0),l);break t}Bx(s,a,Zn,Cu,vh,n,si,zs,Mr,Wa,c,null,-0,0)}}break}while(!0);ji(t)}function Bx(t,n,a,s,l,c,x,b,O,W,it,pt,k,tt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,kt=(c&335544064)===c;if(pt=null,(kt||Ut&8192||(Ut&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},ii=null,Dx(n,c,pt),kt&&(Ut=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=tl.bind(Ut),kt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?Au-B():(c&4194048)===c?Ox-B():0,Ut=xM(pt,Ut),Ut!==null)){Wi=c,t.cancelPendingCommit=Ut(qx.bind(null,t,n,c,a,s,l,x,b,O,W,it,pt,null,k,tt)),Ka(t,c,x,!W);return}qx(t,n,c,a,s,l,x,b,O,W,it,pt)}function hy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ei(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,s){n=ho(t,n),n&=~Tu,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-Bn(l),x=1<<c;s[c]=-1,l&=~x}a!==0&&Al(t,a,n)}function Du(){return(ze&6)===0?(Wo(0),!1):!0}function Mh(){if(Me!==null){if(He===0)var t=Me.return;else t=Me,la=Es=null,Df(t),dr=null,Do=0,t=Me;for(;t!==null;)ox(t.alternate,t),t=t.return;Me=null}}function Rr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,zy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Mh(),Ke=t,Me=a=ra(t.current,null),Ae=n,He=0,ai=null,Wa=!1,yr=Ii(t,n),_h=!1,Mr=si=Tu=zs=ja=an=0,Zn=Yo=null,vh=!1,pa=ho(t,n),Bl(),a}function Fx(t,n){pe=null,Mt.H=uu,n===hr||n===Zl?(n=q0(),He=3):n===gf?(n=q0(),He=4):He=n===Yf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Me===null&&(an=1,cu(t,mi(n,t.current)))}function Hx(){var t=wn.current;return t===null?!0:(Ae&4194048)===Ae?Pn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Pn:!1}function Gx(){var t=Mt.H;return Mt.H=uu,t===null?uu:t}function Vx(){var t=Mt.A;return Mt.A=cy,t}function Uu(){an=4,Wa||(Ae&4194048)!==Ae&&wn.current!==null||(yr=!0),(ja&134217727)===0&&(zs&134217727)===0||Ke===null||Ka(Ke,Ae,si,!1)}function bh(t,n,a){var s=ze;ze|=2;var l=Gx(),c=Vx();(Ke!==t||Ae!==n)&&(Cu=null,Rr(t,n)),n=!1;var x=an;t:do try{if(He!==0&&Me!==null){var b=Me,O=ai;switch(He){case 8:Mh(),x=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var W=He;if(He=0,ai=null,Cr(t,b,O,W),a&&yr){x=0;break t}break;default:W=He,He=0,ai=null,Cr(t,b,O,W)}}dy(),x=an;break}catch(it){Fx(t,it)}while(!0);return n&&t.shellSuspendCounter++,la=Es=null,ze=s,Mt.H=l,Mt.A=c,Me===null&&(Ke=null,Ae=0,Bl()),x}function dy(){for(;Me!==null;)Xx(Me)}function py(t,n){var a=ze;ze|=2;var s=Gx(),l=Vx();Ke!==t||Ae!==n?(Cu=null,Ru=B()+500,Rr(t,n)):yr=Ii(t,n);t:do try{if(He!==0&&Me!==null){n=Me;var c=ai;e:switch(He){case 1:He=0,ai=null,Cr(t,n,c,1);break;case 2:case 9:if(k0(c)){He=0,ai=null,kx(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),ji(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:k0(c)?(He=0,ai=null,kx(n)):(He=0,ai=null,Cr(t,n,c,7));break;case 5:var x=null;switch(Me.tag){case 26:x=Me.memoizedState;case 5:case 27:var b=Me;if(x?Pg(x):b.stateNode.complete){He=0,ai=null;var O=b.sibling;if(O!==null)Me=O;else{var W=b.return;W!==null?(Me=W,Nu(W)):Me=null}break e}}He=0,ai=null,Cr(t,n,c,5);break;case 6:He=0,ai=null,Cr(t,n,c,6);break;case 8:Mh(),an=6;break t;default:throw Error(r(462))}}my();break}catch(it){Fx(t,it)}while(!0);return la=Es=null,Mt.H=s,Mt.A=l,ze=a,Me!==null?0:(Ke=null,Ae=0,Bl(),an)}function my(){for(;Me!==null&&!Ft();)Xx(Me)}function Xx(t){var n=sx(t.alternate,t,pa);t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function kx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Jm(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Jm(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Df(n);var s=n;s===Mn&&(ye?(kl(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(kl(s),ye=!0));default:ox(a,n),n=Me=L0(n,pa),n=sx(a,n,pa)}t.memoizedProps=t.pendingProps,n===null?Nu(t):Me=n}function Cr(t,n,a,s){la=Es=null,Df(n),dr=null,Do=0;var l=n.return;try{if(ny(t,l,n,a,Ae)){an=1,cu(t,mi(a,t.current)),Me=null;return}}catch(c){if(l!==null)throw Me=l,c;an=1,cu(t,mi(a,t.current)),Me=null;return}n.flags&32768?(ye||s===1?t=!0:yr||(Ae&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Yx(n,t)):Nu(n)}function Nu(t){var n=t;do{if((n.flags&32768)!==0){Yx(n,Wa);return}t=n.return;var a=ry(n.alternate,n,pa);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);an===0&&(an=5)}function Yx(t,n){do{var a=oy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);an=6,Me=null}function qx(t,n,a,s,l,c,x,b,O,W,it,pt){t.cancelPendingCommit=null;do Lu();while(en!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(Me=Ke=null,Ae=0),Is=n,Di=t,Wi=a,yh=l,Px=s,xy(t,n,a,x,b,O,pt)}}function xy(t,n,a,s,l,c,x){var b=n.lanes|n.childLanes;if(Sh=b,b|=af,Oc(t,a,b,s,l,c),Er=null,(a&335544064)===a?(Tr=kS(t),s=10262):(Tr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,My(bt,function(){return Rh(),null})):(t.callbackNode=null,t.callbackPriority=0),_u=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null,l=Gt.p,Gt.p=2,c=ze,ze|=4;try{ly(t,n,a)}finally{ze=c,Gt.p=l,Mt.T=s}}en=1,_u?br=Vy(x,t.containerInfo,Tr,Eh,Th,_y,Ah,Rh,gy):(Eh(),Th(),Ah())}function gy(t){if(en!==0){var n=Di.onRecoverableError;n(t,{componentStack:null})}}function _y(){en===3&&(en=0,Cx(Is,Di),en=4)}function Eh(){if(en===1){en=0;var t=Di,n=Is,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null;var l=Gt.p;Gt.p=2;var c=ze;ze|=4;try{Vo=yu=!1,Ax(n,t,a),a=Fh;var x=b0(t.containerInfo),b=a.focusedElem,O=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&M0(b.ownerDocument.documentElement,b)){if(O!==null&&Jc(b)){var W=O.start,it=O.end;if(it===void 0&&(it=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(it,b.value.length);else{var pt=b.ownerDocument||document,k=pt&&pt.defaultView||window;if(k.getSelection){var tt=k.getSelection(),Ut=b.textContent.length,kt=Math.min(O.start,Ut),me=O.end===void 0?kt:Math.min(O.end,Ut);!tt.extend&&kt>me&&(x=me,me=kt,kt=x);var Y=y0(b,kt),G=y0(b,me);if(Y&&G&&(tt.rangeCount!==1||tt.anchorNode!==Y.node||tt.anchorOffset!==Y.offset||tt.focusNode!==G.node||tt.focusOffset!==G.offset)){var J=pt.createRange();J.setStart(Y.node,Y.offset),tt.removeAllRanges(),kt>me?(tt.addRange(J),tt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),tt.addRange(J))}}}}for(pt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&pt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var dt=pt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}zr=!!Bh,Fh=Bh=null}finally{ze=c,Gt.p=l,Mt.T=s}}t.current=n,en=2}}function Th(){if(en===2){en=0;var t=Di,n=Is,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var s=Gt.p;Gt.p=2;var l=ze;ze|=4;try{Sx(t,n.alternate,n)}finally{ze=l,Gt.p=s,Mt.T=a}}en=3}}function Ah(){if(en===4||en===3){en=0;var t=br;br=null,re();var n=Di,a=Is,s=Wi,l=Px,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Is=Di=null,Wx(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Za=null),rt(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,c=Gt.p,Gt.p=2,Mt.T=null;try{for(var x=n.onRecoverableError,b=0;b<l.length;b++){var O=l[b];x(O.value,{componentStack:O.stack})}}finally{Mt.T=a,Gt.p=c}}if(l=Er,x=Tr,Tr=null,l!==null&&(Er=null,x===null&&(x=[]),t!==null))for(O=0;O<l.length;O++)a=(0,l[O])(x),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Lu(),ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===wu?qo++:(qo=0,wu=n):(qo=0,wu=null),Wo(0)}}function Wx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Lu(){return br!==null&&(br.skipTransition(),br=null),Eh(),Th(),Ah(),Rh()}function Rh(){if(en!==5)return!1;var t=Di,n=Sh;Sh=0;var a=rt(Wi),s=Mt.T,l=Gt.p;try{Gt.p=32>a?32:a,Mt.T=null,a=yh,yh=null;var c=Di,x=Wi;if(en=0,Is=Di=null,Wi=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,Nx(c.current),wx(c,c.current,x,a),ze=b,Wo(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(De,c)}catch{}return!0}finally{Gt.p=l,Mt.T=s,Wx(t,n)}}function jx(t,n,a){n=mi(a,n),n=kf(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(_s(t,2),ji(t))}function Ge(t,n,a){if(t.tag===3)jx(t,t,a);else for(;n!==null;){if(n.tag===3){jx(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Za===null||!Za.has(s))){t=mi(a,t),a=km(2),s=Ga(n,a,2),s!==null&&(Ym(a,s,n,t),_s(s,2),ji(s));break}}n=n.return}}function Ch(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new fy;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(_h=!0,l.add(a),t=vy.bind(null,t,n,a),n.then(t,t))}function vy(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((an===4||an===3&&(Ae&62914560)===Ae&&300>B()-Au)&&(ze&2)===0?Rr(t,0):Tu|=a,Mr===Ae&&(Mr=0)),ji(t)}function Zx(t,n){n===0&&(n=Tl()),t=ys(t,n),t!==null&&(_s(t,n),ji(t))}function Sy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Zx(t,a)}function yy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Zx(t,a)}function My(t,n){return ee(t,n)}var wr=null,Dr=null,wh=!1,Ou=!1,Dh=!1,Qa=0;function ji(t){t!==Dr&&t.next===null&&(Dr===null?wr=Dr=t:Dr=Dr.next=t),Ou=!0,wh||(wh=!0,Ey())}function Wo(t,n){if(!Dh&&Ou){Dh=!0;do for(var a=!1,s=wr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var x=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-Bn(42|t)+1)-1,c&=l&~(x&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,$x(s,c))}else c=Ae,c=gs(s,s===Ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ii(s,c)||(a=!0,$x(s,c));s=s.next}while(a);Dh=!1}}function by(){Kx()}function Kx(){Ou=wh=!1;var t=0;Qa!==0&&Py()&&(t=Qa);for(var n=B(),a=null,s=wr;s!==null;){var l=s.next,c=Qx(s,n);c===0?(s.next=null,a===null?wr=l:a.next=l,l===null&&(Dr=a)):(a=s,(t!==0||(c&3)!==0)&&(Ou=!0)),s=l}en!==0&&en!==5||Wo(t),Qa!==0&&(Qa=0)}function Qx(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var x=31-Bn(c),b=1<<x,O=l[x];O===-1?((b&a)===0||(b&s)!==0)&&(l[x]=El(b,n)):O<=n&&(t.expiredLanes|=b),c&=~b}if(n=Ke,a=Ae,a=gs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&$t(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ii(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&$t(s),rt(a)){case 2:case 8:a=wt;break;case 32:a=bt;break;case 268435456:a=Xt;break;default:a=bt}return s=Jx.bind(null,t),a=ee(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&$t(s),t.callbackPriority=2,t.callbackNode=null,2}function Jx(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var s=Ae;return s=gs(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Ix(t,s,n),Qx(t,B()),t.callbackNode!=null&&t.callbackNode===a?Jx.bind(null,t):null)}function $x(t,n){if(Lu())return null;Ix(t,n,!0)}function Ey(){Iy(function(){(ze&6)!==0?ee(Ct,by):Kx()})}function Uh(){if(Qa===0){var t=Rs;t===0&&(t=Da,Da<<=1,(Da&261888)===0&&(Da=256)),Qa=t}return Qa}function tg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function Ty(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=tg((l[Ot]||null).action),x=s.submitter;x&&(n=(n=x[Ot]||null)?tg(n.formAction):x.getAttribute("formAction"),n!==null&&(c=n,x=null));var b=new Ol("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Qa!==0){var O=new FormData(l,x);Ff(a,{pending:!0,data:O,method:l.method,action:c},null,O)}}else typeof c=="function"&&(b.preventDefault(),O=new FormData(l,x),Ff(a,{pending:!0,data:O,method:l.method,action:c},c,O))},currentTarget:l}]})}}for(var Nh=0;Nh<nf.length;Nh++){var Lh=nf[Nh],Ay=Lh.toLowerCase(),Ry=Lh[0].toUpperCase()+Lh.slice(1);Ai(Ay,"on"+Ry)}Ai(A0,"onAnimationEnd"),Ai(R0,"onAnimationIteration"),Ai(C0,"onAnimationStart"),Ai("dblclick","onDoubleClick"),Ai("focusin","onFocus"),Ai("focusout","onBlur"),Ai(zS,"onTransitionRun"),Ai(IS,"onTransitionStart"),Ai(BS,"onTransitionCancel"),Ai(w0,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function eg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var x=s.length-1;0<=x;x--){var b=s[x],O=b.instance,W=b.currentTarget;if(b=b.listener,O!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=W;try{c(l)}catch(it){Il(it)}l.currentTarget=null,c=O}else for(x=0;x<s.length;x++){if(b=s[x],O=b.instance,W=b.currentTarget,b=b.listener,O!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=W;try{c(l)}catch(it){Il(it)}l.currentTarget=null,c=O}}}}function be(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||(ng(n,t,2,!1),a.add(s))}function Oh(t,n,a){var s=0;n&&(s|=4),ng(a,t,s,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Ph(t){if(!t[Pu]){t[Pu]=!0,On.forEach(function(a){a!=="selectionchange"&&(Cy.has(a)||Oh(a,!1,t),Oh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Oh("selectionchange",!1,n))}}function ng(t,n,a,s){switch(Yg(n)){case 2:var l=SM;break;case 8:l=yM;break;default:l=ed}a=l.bind(null,n,a,t),l=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function zh(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var b=s.stateNode.containerInfo;if(b===l)break;if(x===4)for(x=s.return;x!==null;){var O=x.tag;if((O===3||O===4)&&x.stateNode.containerInfo===l)return;x=x.return}for(;b!==null;){if(x=we(b),x===null)return;if(O=x.tag,O===5||O===6||O===26||O===27){s=c=x;continue t}b=b.parentNode}}s=s.return}n0(function(){var W=c,it=Hc(a),pt=[];t:{var k=D0.get(t);if(k!==void 0){var tt=Ol,Ut=t;switch(t){case"keypress":if(Nl(a)===0)break t;case"keydown":case"keyup":tt=hS;break;case"focusin":Ut="focus",tt=qc;break;case"focusout":Ut="blur",tt=qc;break;case"beforeblur":case"afterblur":tt=qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=s0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=tS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=gS;break;case A0:case R0:case C0:tt=iS;break;case w0:tt=vS;break;case"scroll":case"scrollend":tt=Jv;break;case"wheel":tt=yS;break;case"copy":case"cut":case"paste":tt=sS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=o0;break;case"submit":tt=mS;break;case"toggle":case"beforetoggle":tt=bS}var kt=(n&4)!==0,me=!kt&&(t==="scroll"||t==="scrollend"),Y=kt?k!==null?k+"Capture":null:k;kt=[];for(var G=W,J;G!==null;){var dt=G;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||Y===null||(dt=xo(G,Y),dt!=null&&kt.push(Zo(G,dt,J))),me)break;G=G.return}0<kt.length&&(k=new tt(k,Ut,null,a,it),pt.push({event:k,listeners:kt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",tt&&a!==Fc&&(Ut=a.relatedTarget||a.fromElement)&&(we(Ut)||Ut[It]))break t;(k||tt)&&(Ut=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,k?(tt=a.relatedTarget||a.toElement,k=W,tt=tt?we(tt):null,tt!==null&&(me=f(tt),kt=tt.tag,tt!==me||kt!==5&&kt!==27&&kt!==6)&&(tt=null)):(k=null,tt=W),k!==tt&&(kt=s0,dt="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(kt=o0,dt="onPointerLeave",Y="onPointerEnter",G="pointer"),me=k==null?Ut:Fe(k),J=tt==null?Ut:Fe(tt),Ut=new kt(dt,G+"leave",k,a,it),Ut.target=me,Ut.relatedTarget=J,dt=null,we(it)===W&&(kt=new kt(Y,G+"enter",tt,a,it),kt.target=J,kt.relatedTarget=me,dt=kt),me=dt,kt=k&&tt?N(k,tt,wy):null,k!==null&&ig(pt,Ut,k,kt,!1),tt!==null&&me!==null&&ig(pt,me,tt,kt,!0)))}t:{if(k=W?Fe(W):window,tt=k.nodeName&&k.nodeName.toLowerCase(),tt==="select"||tt==="input"&&k.type==="file")var Ht=m0;else if(d0(k))if(x0)Ht=LS;else{Ht=US;var Re=DS}else tt=k.nodeName,!tt||tt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Bc(W.elementType)&&(Ht=m0):Ht=NS;if(Ht&&(Ht=Ht(t,W))){p0(pt,Ht,a,it);break t}Re&&Re(t,k,W)}switch(Re=W?Fe(W):window,t){case"focusin":(d0(Re)||Re.contentEditable==="true")&&(ar=Re,$c=W,Eo=null);break;case"focusout":Eo=$c=ar=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,E0(pt,a,it);break;case"selectionchange":if(PS)break;case"keydown":case"keyup":E0(pt,a,it)}var Zt;if(jc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ir?f0(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(l0&&a.locale!=="ko"&&(ir||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ir&&(Zt=i0()):(Na=it,Xc="value"in Na?Na.value:Na.textContent,ir=!0)),Re=zu(W,ie),0<Re.length&&(ie=new r0(ie,t,null,a,it),pt.push({event:ie,listeners:Re}),Zt?ie.data=Zt:(Zt=h0(a),Zt!==null&&(ie.data=Zt)))),(Zt=TS?AS(t,a):RS(t,a))&&(ie=zu(W,"onBeforeInput"),0<ie.length&&(Re=new r0("onBeforeInput","beforeinput",null,a,it),pt.push({event:Re,listeners:ie}),Re.data=Zt)),Ty(pt,t,W,a,it)}eg(pt,n)})}function Zo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=xo(t,a),l!=null&&s.unshift(Zo(t,l,c)),l=xo(t,n),l!=null&&s.push(Zo(t,l,c))),t.tag===3)return s;t=t.return}return[]}function wy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function ig(t,n,a,s,l){for(var c=n._reactName,x=[];a!==null&&a!==s;){var b=a,O=b.alternate,W=b.stateNode;if(b=b.tag,O!==null&&O===s)break;b!==5&&b!==26&&b!==27||W===null||(O=W,l?(W=xo(a,c),W!=null&&x.unshift(Zo(a,W,O))):l||(W=xo(a,c),W!=null&&x.push(Zo(a,W,O)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var Dy=/\r\n?/g,Uy=/\u0000|\uFFFD/g;function ag(t){return(typeof t=="string"?t:""+t).replace(Dy,`
`).replace(Uy,"")}function sg(t,n){return n=ag(n),ag(t)===n}function Ve(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||tr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&tr(t,""+s);else return;break;case"className":wl(t,"class",s);break;case"tabIndex":wl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,a,s);break;case"style":t0(t,s,c);return;case"data":if(n!=="object"){wl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Bi);return;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Dl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":be("beforetoggle",t),be("toggle",t),Cl(t,"popover",s);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Cl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Kv.get(a)||a,Cl(t,a,s);else return}ge=!0}function Ih(t,n,a,s,l,c){switch(a){case"style":t0(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")tr(t,s);else if(typeof s=="number"||typeof s=="bigint")tr(t,""+s);else return;break;case"onScroll":s!=null&&be("scroll",t);return;case"onScrollEnd":s!=null&&be("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ua.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}ge=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Cl(t,a,s)}return}ge=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var x=a[c];if(x!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,c,x,a,null)}}l&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=c=x=l=null,O=null,W=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":l=it;break;case"type":x=it;break;case"checked":O=it;break;case"defaultChecked":W=it;break;case"value":c=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Ve(t,n,s,it,a,null)}}Kp(t,c,b,O,W,x,l,!1);return;case"select":be("invalid",t),s=x=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":x=b;break;case"multiple":s=b;default:Ve(t,n,l,b,a,null)}n=c,a=x,t.multiple=!!s,n!=null?$s(t,!!s,n,!1):a!=null&&$s(t,!!s,a,!0);return;case"textarea":be("invalid",t),c=l=s=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":s=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ve(t,n,x,b,a,null)}Jp(t,s,l,c);return;case"option":for(O in a)a.hasOwnProperty(O)&&(s=a[O],s!=null)&&(O==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ve(t,n,O,s,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(s=0;s<jo.length;s++)be(jo[s],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(s=a[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,W,s,a,null)}return;default:if(Bc(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&Ih(t,n,it,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ve(t,n,b,s,a,null))}var Ny={};function Ly(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,x=null,b=null,O=null,W=null,it=null;for(tt in a){var pt=a[tt];if(a.hasOwnProperty(tt)&&pt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":O=pt;default:s.hasOwnProperty(tt)||Ve(t,n,tt,null,s,pt)}}for(var k in s){var tt=s[k];if(pt=a[k],s.hasOwnProperty(k)&&(tt!=null||pt!=null))switch(k){case"type":tt!==pt&&(ge=!0),c=tt;break;case"name":tt!==pt&&(ge=!0),l=tt;break;case"checked":tt!==pt&&(ge=!0),W=tt;break;case"defaultChecked":tt!==pt&&(ge=!0),it=tt;break;case"value":tt!==pt&&(ge=!0),x=tt;break;case"defaultValue":tt!==pt&&(ge=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==pt&&Ve(t,n,k,tt,s,pt)}}zc(t,x,b,O,W,it,c,l);return;case"select":tt=x=b=k=null;for(c in a)if(O=a[c],a.hasOwnProperty(c)&&O!=null)switch(c){case"value":break;case"multiple":tt=O;default:s.hasOwnProperty(c)||Ve(t,n,c,null,s,O)}for(l in s)if(c=s[l],O=a[l],s.hasOwnProperty(l)&&(c!=null||O!=null))switch(l){case"value":c!==O&&(ge=!0),k=c;break;case"defaultValue":c!==O&&(ge=!0),b=c;break;case"multiple":c!==O&&(ge=!0),x=c;default:c!==O&&Ve(t,n,l,c,s,O)}n=b,a=x,s=tt,k!=null?$s(t,!!a,k,!1):!!s!=!!a&&(n!=null?$s(t,!!a,n,!0):$s(t,!!a,a?[]:"",!1));return;case"textarea":tt=k=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,s,l)}for(x in s)if(l=s[x],c=a[x],s.hasOwnProperty(x)&&(l!=null||c!=null))switch(x){case"value":l!==c&&(ge=!0),k=l;break;case"defaultValue":l!==c&&(ge=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ve(t,n,x,l,s,c)}Qp(t,k,tt);return;case"option":for(var Ut in a)k=a[Ut],a.hasOwnProperty(Ut)&&k!=null&&!s.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Ve(t,n,Ut,null,s,k));for(O in s)k=s[O],tt=a[O],s.hasOwnProperty(O)&&k!==tt&&(k!=null||tt!=null)&&(O==="selected"?(k!==tt&&(ge=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol"):Ve(t,n,O,k,s,tt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)k=a[kt],a.hasOwnProperty(kt)&&k!=null&&!s.hasOwnProperty(kt)&&Ve(t,n,kt,null,s,k);for(W in s)if(k=s[W],tt=a[W],s.hasOwnProperty(W)&&k!==tt&&(k!=null||tt!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ve(t,n,W,k,s,tt)}return;default:if(Bc(n)){for(var me in a)k=a[me],a.hasOwnProperty(me)&&k!==void 0&&!s.hasOwnProperty(me)&&Ih(t,n,me,void 0,s,k);for(it in s)k=s[it],tt=a[it],!s.hasOwnProperty(it)||k===tt||k===void 0&&tt===void 0||Ih(t,n,it,k,s,tt);return}}for(var Y in a)k=a[Y],a.hasOwnProperty(Y)&&k!=null&&!s.hasOwnProperty(Y)&&Ve(t,n,Y,null,s,k);for(pt in s)k=s[pt],tt=a[pt],!s.hasOwnProperty(pt)||k===tt||k==null&&tt==null||Ve(t,n,pt,k,s,tt)}function rg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Oy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,x=l.initiatorType,b=l.duration;if(c&&b&&rg(x)){for(x=0,b=l.responseEnd,s+=1;s<a.length;s++){var O=a[s],W=O.startTime;if(W>b)break;var it=O.transferSize,pt=O.initiatorType;it&&rg(pt)&&(O=O.responseEnd,x+=it*(O<b?1:(b-W)/(O-W)))}if(--s,n+=8*(c+x)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Bh=null,Fh=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function og(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function ug(t,n,a,s){return a=Ko(a).createElement(t),a[Tt]=s,a[Ot]=n,Nn(a,t,n),Le(a),a}function Hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gh=null;function Py(){var t=window.event;return t&&t.type==="popstate"?t===Gh?!1:(Gh=t,!0):(Gh=null,!1)}var Vh=typeof setTimeout=="function"?setTimeout:void 0,zy=typeof clearTimeout=="function"?clearTimeout:void 0,cg=typeof Promise=="function"?Promise:void 0,fg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Vh,Iy=typeof queueMicrotask=="function"?queueMicrotask:typeof cg<"u"?function(t){return cg.resolve(null).then(t).catch(By)}:Vh;function By(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function hg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Ir(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Kh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Kh(a);for(var c=a.firstChild;c;){var x=c.nextSibling,b=c.nodeName;c[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=x}}else a==="body"&&Kh(t.ownerDocument.body);a=l}while(a);Ir(n)}function dg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function pg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function mg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Fy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Xh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Fy(n,a,t)}function Hy(t){return t.documentElement.clientHeight}function Gy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Vy(t,n,a,s,l,c,x,b,O){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,tt=k.navigation&&k.navigation.transition,Ut=W.fonts.status;s();var kt=[];if(Ut==="loaded"&&(Hy(W),W.fonts.status==="loading"&&kt.push(W.fonts.ready)),Ut=kt.length,t!==null)for(var me=t.suspenseyImages,Y=0,G=0;G<me.length;G++){var J=me[G];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<k.innerHeight&&dt.left<k.innerWidth){if(Y+=zg(J),Y>Fu){kt.length=Ut;break}J=new Promise(Gy.bind(J)),kt.push(J)}}}if(0<kt.length)return k=Promise.race([Promise.all(kt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,k]):k).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:a});W.__reactViewTransition=it;var pt=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),tt=0;tt<k.length;tt++){var Ut=k[tt],kt=Ut.effect,me=kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){pt.push(Ut),Ut=kt.getKeyframes();for(var Y=me=void 0,G=!0,J=0;J<Ut.length;J++){var dt=Ut[J],Ht=dt.width;if(me===void 0)me=Ht;else if(me!==Ht){G=!1;break}if(Ht=dt.height,Y===void 0)Y=Ht;else if(Y!==Ht){G=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}G&&me!==void 0&&Y!==void 0&&(kt.setKeyframes(Ut),G=getComputedStyle(kt.target,kt.pseudoElement),G.width!==me||G.height!==Y)&&(G=Ut[0],G.width=me,G.height=Y,G=Ut[Ut.length-1],G.width=me,G.height=Y,kt.setKeyframes(Ut))}}x()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&O(k)}finally{s(),l(),x()}}),it.finished.finally(function(){for(var k=0;k<pt.length;k++)pt[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),b()}),it}catch{return s(),l(),x(),null}}function Bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function xg(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(_g(c,t,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(O){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),s!==null&&(l=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Ur(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),p(this._fragmentFiber.child,!1,Xy,t,b,s)}this._eventListeners=c}};function Xy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}oi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=_g(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Ur(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,ky,t,a,l),s.splice(n,1),c!==null&&c()}};function ky(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Ur(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function gg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function _g(t,n,a,s){if(t.length===0)return-1;s=gg(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&gg(c.optionsOrUseCapture)===s)return l}return-1}oi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Ur(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,vg,t,void 0,void 0)};function vg(t,n){return t.tag===6?!1:(t=y(t),nM(t,n))}oi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,kh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!vg(n[a],t);a--);};function kh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Ko(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Yy,t,void 0,void 0))};function Yy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,qy,t,void 0,void 0)};function qy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,Wy,t,void 0,void 0);for(var a=n=0;a<Ui.length;a++){var s=Ui[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ui[n++]=s}Ui.length=n}};function Wy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ui=[],Yh=!1;function jy(t,n,a){Ui.push({fragmentInstance:t,observer:n,instance:a}),Yh||(Yh=!0,iM(function(){Yh=!1;var s=Ui;Ui=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Zy,t,void 0,void 0),t};function Zy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,kh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),O=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||O||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ky(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ky(t,n,a,s,l){var c=we(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=N(a,c,F),n===null?n=!1:(p(n,!0,U,c,a),c=v,v=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=N(s,c,F),n===null?n=!1:(p(n,!0,P,c,s),c=v,w=v=null,n=c!==null)),n):!1}function Sg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,kh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Sg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Sg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function Qy(t,n){return t=y(t),yg(t,n),!1}function yg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Mg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var x=0,b=0;b<Ui.length;b++){var O=Ui[b];(O.fragmentInstance!==n||O.observer!==c||O.instance!==t)&&(Ui[x++]=O)}Ui.length=x,c.observe(t)}),yg(t,n))}function Jy(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?jy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":qh(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $y(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function tM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function bg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function Wh(t){return t.data==="$?"||t.data==="$~"}function jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function eM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Zh=null;function Eg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Tg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function nM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function iM(t){fg(function(){fg(function(n){return t(n)})})}function Ag(t,n,a){switch(n=Ko(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Rg(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ve(t,n,s,null,Ny,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),Ze(t)}function Kh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var yi=new Map,Cg=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ma=Gt.d;Gt.d={f:aM,r:sM,D:rM,C:oM,L:lM,m:uM,X:fM,S:cM,M:hM};function aM(){var t=ma.f(),n=Du();return t||n}function sM(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?Dm(n):ma.r(t)}var Nr=typeof document>"u"?null:document;function wg(t,n,a){var s=Nr;if(s&&typeof n=="string"&&n){var l=di(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Cg.has(l)||(Cg.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Nn(n,"link",t),Le(n),s.head.appendChild(n)))}}function rM(t){ma.D(t),wg("dns-prefetch",t,null)}function oM(t,n){ma.C(t,n),wg("preconnect",t,n)}function lM(t,n,a){ma.L(t,n,a);var s=Nr;if(s&&t&&n){var l='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+di(a.imageSizes)+'"]')):l+='[href="'+di(t)+'"]';var c=l;switch(n){case"style":c=Lr(t);break;case"script":c=Or(t)}if(!(yi.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(Jo(c))||n==="script"&&s.querySelector($o(c))))){var x=s.createElement("link");Nn(x,"link",t),n==="style"&&(x[je]=!0,x.onload=x.onerror=function(){ea(x)}),Le(x),s.head.appendChild(x)}}}function uM(t,n){ma.m(t,n);var a=Nr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Or(t)}if(!yi.has(c)&&(t=z({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($o(c)))return}s=a.createElement("link"),Nn(s,"link",t),Le(s),a.head.appendChild(s)}}}function cM(t,n,a){ma.S(t,n,a);var s=Nr;if(s&&t){var l=Se(s).hoistableStyles,c=Lr(t);n=n||"default";var x=l.get(c);if(!x){var b={loading:0,preload:null};if(x=s.querySelector(Jo(c)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&Qh(t,a);var O=x=s.createElement("link");Le(O),Nn(O,"link",t),O._p=new Promise(function(W,it){O.onload=W,O.onerror=it}),O.addEventListener("load",function(){b.loading|=1}),O.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Iu(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:b},l.set(c,x)}}}function fM(t,n){ma.X(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,l=Or(t),c=s.get(l);c||(c=a.querySelector($o(l)),c||(t=z({src:t,async:!0},n),(n=yi.get(l))&&Jh(t,n),c=a.createElement("script"),Le(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function hM(t,n){ma.M(t,n);var a=Nr;if(a&&t){var s=Se(a).hoistableScripts,l=Or(t),c=s.get(l);c||(c=a.querySelector($o(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&Jh(t,n),c=a.createElement("script"),Le(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Dg(t,n,a,s){var l=(l=qt.current)?Qo(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Lr(a.href),n=Se(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Lr(a.href);var c=Se(l).hoistableStyles,x=c.get(t);if(x||(l=l.ownerDocument||l,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,x),(c=l.querySelector(Jo(t)))?c._p||(x.instance=c,x.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),dM(l,t,c,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Or(a),n=Se(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Lr(t){return'href="'+di(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function Ug(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function dM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=ea.bind(null,n),Nn(n,"link",a),Le(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Or(t){return'[src="'+di(t)+'"]'}function $o(t){return"script[async]"+t}function Ng(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,Le(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Le(s),Nn(s,"style",l),Iu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Lr(a.href);var c=t.querySelector(Jo(l));if(c)return n.state.loading|=4,n.instance=c,Le(c),c;s=Ug(a),(l=yi.get(l))&&Qh(s,l),c=(t.ownerDocument||t).createElement("link"),Le(c);var x=c;return x._p=new Promise(function(b,O){x.onload=b,x.onerror=O}),Nn(c,"link",s),n.state.loading|=4,Iu(c,a.precedence,t),n.instance=c;case"script":return c=Or(a.src),(l=t.querySelector($o(c)))?(n.instance=l,Le(l),l):(s=a,(l=yi.get(c))&&(s=z({},a),Jh(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Nn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Iu(s,a.precedence,t));return n.instance}function Iu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,x=0;x<s.length;x++){var b=s[x];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function Lg(t,n,a){if(Bu===null){var s=new Map,l=Bu=new Map;l.set(a,s)}else l=Bu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ue]||c[Tt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var x=c.getAttribute(n)||"";x=t+x;var b=s.get(x);b?b.push(c):s.set(x,[c])}}return s}function $h(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function pM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Og(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Pg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function zg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ig(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=zg(n),t.suspenseyImages.push(n)),t=gM.bind(t),n.decode().then(t,t))}function mM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Lr(s.href),c=n.querySelector(Jo(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Le(c);return}c=n.ownerDocument||n,s=Ug(s),(l=yi.get(l))&&Qh(s,l),c=c.createElement("link"),Le(c);var x=c;x._p=new Promise(function(b,O){x.onload=b,x.onerror=O}),Nn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function xM(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*Oy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Bg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,Bg(this)}function gM(){this.imgCount--,Bg(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(_M,t),Hu=null,tl.call(t))}function _M(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var s=a.get(null);else{a=new Map,Hu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var x=l[c];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}l=n.instance,x=l.getAttribute("data-precedence"),c=a.get(x)||s,c===s&&a.set(null,l),a.set(x,l),this.count++,s=tl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Pr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function vM(t,n,a,s,l,c,x,b,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function Fg(t,n,a,s,l,c,x,b,O,W,it,pt){return t=new vM(t,n,a,x,O,W,it,pt,b),n=1,c===!0&&(n|=24),c=qn(3,null,null,n),t.current=c,c.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},_f(c),t}function Hg(t){return t?(t=or,t):or}function Gg(t,n,a,s,l,c){l=Hg(l),s.context===null?s.context=l:s.pendingContext=l,s=Ha(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ga(t,s,n),a!==null&&(Kn(a,t,n),Uo(a,t,n))}function Vg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){Vg(t,n),(t=t.alternate)&&Vg(t,n)}function Xg(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&Kn(n,t,67108864),td(t,67108864)}}function kg(t){if(t.tag===13||t.tag===31){var n=ri();n=j(n);var a=ys(t,n);a!==null&&Kn(a,t,n),td(t,n)}}var zr=!0;function SM(t,n,a,s){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=2,ed(t,n,a,s)}finally{Gt.p=c,Mt.T=l}}function yM(t,n,a,s){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=8,ed(t,n,a,s)}finally{Gt.p=c,Mt.T=l}}function ed(t,n,a,s){if(zr){var l=nd(s);if(l===null)zh(t,n,s,Vu,a),qg(t,s);else if(bM(l,t,n,a,s))s.stopPropagation();else if(qg(t,s),n&4&&-1<MM.indexOf(t)){for(;l!==null;){var c=jt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var x=hi(c.pendingLanes);if(x!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var O=1<<31-Bn(x);b.entanglements[1]|=O,x&=~O}ji(c),(ze&6)===0&&(Ru=B()+500,Wo(0))}}break;case 31:case 13:b=ys(c,2),b!==null&&Kn(b,c,2),Du(),td(c,2)}if(c=nd(s),c===null&&zh(t,n,s,Vu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else zh(t,n,s,null,a)}}function nd(t){return t=Hc(t),id(t)}var Vu=null;function id(t){if(Vu=null,t=we(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function Yg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case Ct:return 2;case wt:return 8;case bt:case xt:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var ad=!1,$a=null,ts=null,es=null,el=new Map,nl=new Map,ns=[],MM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qg(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=jt(n),n!==null&&Xg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function bM(t,n,a,s,l){switch(n){case"focusin":return $a=il($a,t,n,a,s,l),!0;case"dragenter":return ts=il(ts,t,n,a,s,l),!0;case"mouseover":return es=il(es,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return el.set(c,il(el.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,nl.set(c,il(nl.get(c)||null,t,n,a,s,l)),!0}return!1}function Wg(t){var n=we(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,K(t.priority,function(){kg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,K(t.priority,function(){kg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Fc=s,a.target.dispatchEvent(s),Fc=null}else return n=jt(a),n!==null&&Xg(n),t.blockedOn=a,!1;n.shift()}return!0}function jg(t,n,a){Xu(t)&&a.delete(n)}function EM(){ad=!1,$a!==null&&Xu($a)&&($a=null),ts!==null&&Xu(ts)&&(ts=null),es!==null&&Xu(es)&&(es=null),el.forEach(jg),nl.forEach(jg)}function ku(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,EM)))}var Yu=null;function Zg(t){Yu!==t&&(Yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(id(s||a)===null)continue;break}var c=jt(a);c!==null&&(t.splice(n,3),n-=3,Ff(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Ir(t){function n(O){return ku(O,t)}$a!==null&&ku($a,t),ts!==null&&ku(ts,t),es!==null&&ku(es,t),el.forEach(n),nl.forEach(n);for(var a=0;a<ns.length;a++){var s=ns[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)Wg(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],x=l[Ot]||null;if(typeof c=="function")x||Zg(a);else if(x){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,x=c[Ot]||null)b=x.formAction;else if(id(l)!==null)continue}else b=x.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),Zg(a)}}}function Kg(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(x){return l=x})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function sd(t){this._internalRoot=t}qu.prototype.render=sd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ri();Gg(a,s,t,n,null,null)},qu.prototype.unmount=sd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Gg(t.current,2,null,t,null,null),Du(),n[It]=null}};function qu(t){this._internalRoot=t}qu.prototype.unstable_scheduleHydration=function(t){if(t){var n=lt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,t),a===0&&Wg(t)}};var Qg=e.version;if(Qg!=="19.3.1")throw Error(r(527,Qg,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var TM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{De=Wu.inject(TM),$e=Wu}catch{}}return al.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Hm,c=Gm,x=Vm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Fg(t,1,!1,null,null,a,s,null,l,c,x,Kg),t[It]=n.current,Ph(t),new sd(n)},al.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Hm,x=Gm,b=Vm,O=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=Fg(t,1,!0,n,a??null,s,l,O,c,x,b,Kg),n.context=Hg(null),a=n.current,s=ri(),s=j(s),l=Ha(s),l.callback=null,Ga(a,l,s),a=s,n.current.lanes=a,_s(n,a),ji(n),t[It]=n.current,Ph(t),new qu(n)},al.version="19.3.1",al}var s_;function OM(){if(s_)return od.exports;s_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),od.exports=LM(),od.exports}var PM=OM();const r_=o=>{let e;const i=new Set,r=(m,_)=>{const p=typeof m=="function"?m(e):m;if(!Object.is(p,e)){const S=e;e=_??(typeof p!="object"||p===null)?p:Object.assign({},e,p),i.forEach(M=>M(e,S))}},u=()=>e,d={setState:r,getState:u,getInitialState:()=>g,subscribe:m=>(i.add(m),()=>i.delete(m))},g=e=o(r,u,d);return d},zM=(o=>o?r_(o):r_),IM=o=>o;function BM(o,e=IM){const i=Dt.useSyncExternalStore(o.subscribe,Dt.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return Dt.useDebugValue(i),i}const o_=o=>{const e=zM(o),i=r=>BM(e,r);return Object.assign(i,e),i},FM=(o=>o?o_(o):o_),$r=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),HM={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...$r("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...$r("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...$r("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},hv="jkai020.studio.v1";function GM(){try{const o=JSON.parse(localStorage.getItem(hv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(HM)}const VM=FM(o=>({project:GM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(hv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Op="181",to={ROTATE:0,DOLLY:1,PAN:2},Jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},XM=0,l_=1,kM=2,dv=1,YM=2,Ma=3,ps=0,$n=1,ba=2,Aa=0,eo=1,u_=2,c_=3,f_=4,qM=5,Ys=100,WM=101,jM=102,ZM=103,KM=104,QM=200,JM=201,$M=202,tb=203,Xd=204,kd=205,eb=206,nb=207,ib=208,ab=209,sb=210,rb=211,ob=212,lb=213,ub=214,Yd=0,qd=1,Wd=2,io=3,jd=4,Zd=5,Kd=6,Qd=7,pv=0,cb=1,fb=2,ds=0,hb=1,db=2,pb=3,mb=4,xb=5,gb=6,_b=7,mv=300,ao=301,so=302,Jd=303,$d=304,Dc=306,tp=1e3,Ea=1001,ep=1002,ci=1003,vb=1004,ju=1005,Ti=1006,fd=1007,Ws=1008,Ji=1009,xv=1010,gv=1011,pl=1012,Pp=1013,Zs=1014,Ta=1015,lo=1016,zp=1017,Ip=1018,ml=1020,_v=35902,vv=35899,Sv=1021,yv=1022,zi=1023,xl=1026,gl=1027,Mv=1028,Bp=1029,Fp=1030,Hp=1031,Gp=1033,gc=33776,_c=33777,vc=33778,Sc=33779,np=35840,ip=35841,ap=35842,sp=35843,rp=36196,op=37492,lp=37496,up=37808,cp=37809,fp=37810,hp=37811,dp=37812,pp=37813,mp=37814,xp=37815,gp=37816,_p=37817,vp=37818,Sp=37819,yp=37820,Mp=37821,bp=36492,Ep=36494,Tp=36495,Ap=36283,Rp=36284,Cp=36285,wp=36286,Sb=3200,yb=3201,bv=0,Mb=1,fs="",bi="srgb",ro="srgb-linear",bc="linear",Ye="srgb",Br=7680,h_=519,bb=512,Eb=513,Tb=514,Ev=515,Ab=516,Rb=517,Cb=518,wb=519,d_=35044,p_="300 es",Ki=2e3,Ec=2001;function Tv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Db(){const o=Tc("canvas");return o.style.display="block",o}const m_={};function x_(...o){const e="THREE."+o.shift();console.log(e,...o)}function fe(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function _l(...o){const e=o.join(" ");e in m_||(m_[e]=!0,fe(...o))}function Ub(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class Js{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=Math.PI/180,Dp=180/Math.PI;function vl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[r&255]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function Nb(o,e){return(o%e+e)%e}function hd(o,e,i){return(1-i)*o+i*e}function sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Lb={DEG2RAD:yc};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ks{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let g=r[u+0],m=r[u+1],_=r[u+2],p=r[u+3],S=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(p!==A||g!==S||m!==M||_!==T){let y=g*S+m*M+_*T+p*A;y<0&&(S=-S,M=-M,T=-T,A=-A,y=-y);let v=1-d;if(y<.9995){const w=Math.acos(y),U=Math.sin(w);v=Math.sin(v*w)/U,d=Math.sin(d*w)/U,g=g*v+S*d,m=m*v+M*d,_=_*v+T*d,p=p*v+A*d}else{g=g*v+S*d,m=m*v+M*d,_=_*v+T*d,p=p*v+A*d;const w=1/Math.sqrt(g*g+m*m+_*_+p*p);g*=w,m*=w,_*=w,p*=w}}e[i]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],g=r[u+1],m=r[u+2],_=r[u+3],p=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+_*p+g*M-m*S,e[i+1]=g*T+_*S+m*p-d*M,e[i+2]=m*T+_*M+d*S-g*p,e[i+3]=_*T-d*p-g*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(r/2),_=d(u/2),p=d(f/2),S=g(r/2),M=g(u/2),T=g(f/2);switch(h){case"XYZ":this._x=S*_*p+m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p-S*M*T;break;case"YXZ":this._x=S*_*p+m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p+S*M*T;break;case"ZXY":this._x=S*_*p-m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p-S*M*T;break;case"ZYX":this._x=S*_*p-m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p+S*M*T;break;case"YZX":this._x=S*_*p+m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p-S*M*T;break;case"XZY":this._x=S*_*p-m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p+S*M*T;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],g=i[9],m=i[2],_=i[6],p=i[10],S=r+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-g)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(_-g)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(g+_)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(g+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,g=i._y,m=i._z,_=i._w;return this._x=r*_+h*d+u*m-f*g,this._y=u*_+h*g+f*d-r*m,this._z=f*_+h*m+r*g-u*d,this._w=h*_-r*d-u*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,u=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,u=-u,f=-f,h=-h,d=-d);let g=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);g=Math.sin(g*m)/_,i=Math.sin(i*m)/_,this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(g_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(g_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*u-d*r),_=2*(d*i-f*u),p=2*(f*r-h*i);return this.x=i+g*m+h*p-d*_,this.y=r+g*_+d*m-f*p,this.z=u+g*p+f*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=u*g-f*d,this.y=f*h-r*g,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new at,g_=new Ks;class xe{constructor(e,i,r,u,f,h,d,g,m){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,m)}set(e,i,r,u,f,h,d,g,m){const _=this.elements;return _[0]=e,_[1]=u,_[2]=d,_[3]=i,_[4]=f,_[5]=g,_[6]=r,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],g=r[6],m=r[1],_=r[4],p=r[7],S=r[2],M=r[5],T=r[8],A=u[0],y=u[3],v=u[6],w=u[1],U=u[4],P=u[7],F=u[2],N=u[5],z=u[8];return f[0]=h*A+d*w+g*F,f[3]=h*y+d*U+g*N,f[6]=h*v+d*P+g*z,f[1]=m*A+_*w+p*F,f[4]=m*y+_*U+p*N,f[7]=m*v+_*P+p*z,f[2]=S*A+M*w+T*F,f[5]=S*y+M*U+T*N,f[8]=S*v+M*P+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-r*f*_+r*d*g+u*f*m-u*h*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=_*h-d*m,S=d*g-_*f,M=m*f-h*g,T=i*p+r*S+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=p*A,e[1]=(u*m-_*r)*A,e[2]=(d*r-u*h)*A,e[3]=S*A,e[4]=(_*i-u*g)*A,e[5]=(u*f-d*i)*A,e[6]=M*A,e[7]=(r*g-m*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const g=Math.cos(f),m=Math.sin(f);return this.set(r*g,r*m,-r*(g*h+m*d)+h+e,-u*m,u*g,-u*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(pd.makeScale(e,i)),this}rotate(e){return this.premultiply(pd.makeRotation(-e)),this}translate(e,i){return this.premultiply(pd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pd=new xe,__=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v_=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ob(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(u.r=Ra(u.r),u.g=Ra(u.g),u.b=Ra(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(u.r=no(u.r),u.g=no(u.g),u.b=no(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===fs?bc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return _l("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return _l("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ro]:{primaries:e,whitePoint:r,transfer:bc,toXYZ:__,fromXYZ:v_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:__,fromXYZ:v_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),o}const Oe=Ob();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fr;class Pb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Fr===void 0&&(Fr=Tc("canvas")),Fr.width=e.width,Fr.height=e.height;const u=Fr.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=Fr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Tc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zb=0;class Vp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(md(u[h].image)):f.push(md(u[h]))}else f=md(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Pb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let Ib=0;const xd=new at;class kn extends Js{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,r=Ea,u=Ea,f=Ti,h=Ws,d=zi,g=Ji,m=kn.DEFAULT_ANISOTROPY,_=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=vl(),this.name="",this.source=new Vp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xd).x}get height(){return this.source.getSize(xd).y}get depth(){return this.source.getSize(xd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tp:e.x=e.x-Math.floor(e.x);break;case Ea:e.x=e.x<0?0:1;break;case ep:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tp:e.y=e.y-Math.floor(e.y);break;case Ea:e.y=e.y<0?0:1;break;case ep:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=mv;kn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,u=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,m=g[0],_=g[4],p=g[8],S=g[1],M=g[5],T=g[9],A=g[2],y=g[6],v=g[10];if(Math.abs(_-S)<.01&&Math.abs(p-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(p+A)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,P=(M+1)/2,F=(v+1)/2,N=(_+S)/4,z=(p+A)/4,X=(T+y)/4;return U>P&&U>F?U<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(U),u=N/r,f=z/r):P>F?P<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(P),r=N/u,f=X/u):F<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(F),r=z/f,u=X/f),this.set(r,u,f,i),this}let w=Math.sqrt((y-T)*(y-T)+(p-A)*(p-A)+(S-_)*(S-_));return Math.abs(w)<.001&&(w=1),this.x=(y-T)/w,this.y=(p-A)/w,this.z=(S-_)/w,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bb extends Js{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const u={width:e,height:i,depth:r.depth},f=new kn(u);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Vp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends Bb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Av extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fb extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ni):Ni.fromBufferAttribute(f,h),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zu.copy(r.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),Ku.subVectors(this.max,rl),Hr.subVectors(e.a,rl),Gr.subVectors(e.b,rl),Vr.subVectors(e.c,rl),as.subVectors(Gr,Hr),ss.subVectors(Vr,Gr),Fs.subVectors(Hr,Vr);let i=[0,-as.z,as.y,0,-ss.z,ss.y,0,-Fs.z,Fs.y,as.z,0,-as.x,ss.z,0,-ss.x,Fs.z,0,-Fs.x,-as.y,as.x,0,-ss.y,ss.x,0,-Fs.y,Fs.x,0];return!gd(i,Hr,Gr,Vr,Ku)||(i=[1,0,0,0,1,0,0,0,1],!gd(i,Hr,Gr,Vr,Ku))?!1:(Qu.crossVectors(as,ss),i=[Qu.x,Qu.y,Qu.z],gd(i,Hr,Gr,Vr,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xa=[new at,new at,new at,new at,new at,new at,new at,new at],Ni=new at,Zu=new Sl,Hr=new at,Gr=new at,Vr=new at,as=new at,ss=new at,Fs=new at,rl=new at,Ku=new at,Qu=new at,Hs=new at;function gd(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Hs.fromArray(o,f);const d=u.x*Math.abs(Hs.x)+u.y*Math.abs(Hs.y)+u.z*Math.abs(Hs.z),g=e.dot(Hs),m=i.dot(Hs),_=r.dot(Hs);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>d)return!1}return!0}const Hb=new Sl,ol=new at,_d=new at;class Uc{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Hb.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ol.subVectors(e,this.center);const i=ol.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(ol,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_d.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ol.copy(e.center).add(_d)),this.expandByPoint(ol.copy(e.center).sub(_d))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ga=new at,vd=new at,Ju=new at,rs=new at,Sd=new at,$u=new at,yd=new at;class Xp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){vd.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),rs.copy(this.origin).sub(vd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=rs.dot(this.direction),g=-rs.dot(Ju),m=rs.lengthSq(),_=Math.abs(1-h*h);let p,S,M,T;if(_>0)if(p=h*g-d,S=h*d-g,T=f*_,p>=0)if(S>=-T)if(S<=T){const A=1/_;p*=A,S*=A,M=p*(p+h*S+2*d)+S*(h*p+S+2*g)+m}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S<=-T?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m):S<=T?(p=0,S=Math.min(Math.max(-f,-g),f),M=S*(S+2*g)+m):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(vd).addScaledVector(Ju,S),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const r=ga.dot(this.direction),u=ga.dot(ga)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,g;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,u=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,u=(e.min.x-S.x)*m),_>=0?(f=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(f=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(e.min.z-S.z)*p,g=(e.max.z-S.z)*p):(d=(e.max.z-S.z)*p,g=(e.min.z-S.z)*p),r>g||d>u)||((d>r||r!==r)&&(r=d),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,r,u,f){Sd.subVectors(i,e),$u.subVectors(r,e),yd.crossVectors(Sd,$u);let h=this.direction.dot(yd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;rs.subVectors(this.origin,e);const g=d*this.direction.dot($u.crossVectors(rs,$u));if(g<0)return null;const m=d*this.direction.dot(Sd.cross(rs));if(m<0||g+m>h)return null;const _=-d*rs.dot(yd);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,i,r,u,f,h,d,g,m,_,p,S,M,T,A,y){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,m,_,p,S,M,T,A,y)}set(e,i,r,u,f,h,d,g,m,_,p,S,M,T,A,y){const v=this.elements;return v[0]=e,v[4]=i,v[8]=r,v[12]=u,v[1]=f,v[5]=h,v[9]=d,v[13]=g,v[2]=m,v[6]=_,v[10]=p,v[14]=S,v[3]=M,v[7]=T,v[11]=A,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/Xr.setFromMatrixColumn(e,0).length(),f=1/Xr.setFromMatrixColumn(e,1).length(),h=1/Xr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(u),m=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const S=h*_,M=h*p,T=d*_,A=d*p;i[0]=g*_,i[4]=-g*p,i[8]=m,i[1]=M+T*m,i[5]=S-A*m,i[9]=-d*g,i[2]=A-S*m,i[6]=T+M*m,i[10]=h*g}else if(e.order==="YXZ"){const S=g*_,M=g*p,T=m*_,A=m*p;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*m,i[1]=h*p,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*_,M=g*p,T=m*_,A=m*p;i[0]=S-A*d,i[4]=-h*p,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=A-S*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*_,M=h*p,T=d*_,A=d*p;i[0]=g*_,i[4]=T*m-M,i[8]=S*m+A,i[1]=g*p,i[5]=A*m+S,i[9]=M*m-T,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,M=h*m,T=d*g,A=d*m;i[0]=g*_,i[4]=A-S*p,i[8]=T*p+M,i[1]=p,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=M*p+T,i[10]=S-A*p}else if(e.order==="XZY"){const S=h*g,M=h*m,T=d*g,A=d*m;i[0]=g*_,i[4]=-p,i[8]=m*_,i[1]=S*p+A,i[5]=h*_,i[9]=M*p-T,i[2]=T*p-M,i[6]=d*_,i[10]=A*p+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gb,e,Vb)}lookAt(e,i,r){const u=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),os.crossVectors(r,li),os.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),os.crossVectors(r,li)),os.normalize(),tc.crossVectors(li,os),u[0]=os.x,u[4]=tc.x,u[8]=li.x,u[1]=os.y,u[5]=tc.y,u[9]=li.y,u[2]=os.z,u[6]=tc.z,u[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],g=r[8],m=r[12],_=r[1],p=r[5],S=r[9],M=r[13],T=r[2],A=r[6],y=r[10],v=r[14],w=r[3],U=r[7],P=r[11],F=r[15],N=u[0],z=u[4],X=u[8],D=u[12],R=u[1],V=u[5],Z=u[9],st=u[13],ft=u[2],ut=u[6],q=u[10],ot=u[14],Q=u[3],gt=u[7],_t=u[11],Yt=u[15];return f[0]=h*N+d*R+g*ft+m*Q,f[4]=h*z+d*V+g*ut+m*gt,f[8]=h*X+d*Z+g*q+m*_t,f[12]=h*D+d*st+g*ot+m*Yt,f[1]=_*N+p*R+S*ft+M*Q,f[5]=_*z+p*V+S*ut+M*gt,f[9]=_*X+p*Z+S*q+M*_t,f[13]=_*D+p*st+S*ot+M*Yt,f[2]=T*N+A*R+y*ft+v*Q,f[6]=T*z+A*V+y*ut+v*gt,f[10]=T*X+A*Z+y*q+v*_t,f[14]=T*D+A*st+y*ot+v*Yt,f[3]=w*N+U*R+P*ft+F*Q,f[7]=w*z+U*V+P*ut+F*gt,f[11]=w*X+U*Z+P*q+F*_t,f[15]=w*D+U*st+P*ot+F*Yt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],g=e[9],m=e[13],_=e[2],p=e[6],S=e[10],M=e[14],T=e[3],A=e[7],y=e[11],v=e[15];return T*(+f*g*p-u*m*p-f*d*S+r*m*S+u*d*M-r*g*M)+A*(+i*g*M-i*m*S+f*h*S-u*h*M+u*m*_-f*g*_)+y*(+i*m*p-i*d*M-f*h*p+r*h*M+f*d*_-r*m*_)+v*(-u*d*_-i*g*p+i*d*S+u*h*p-r*h*S+r*g*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=e[9],S=e[10],M=e[11],T=e[12],A=e[13],y=e[14],v=e[15],w=p*y*m-A*S*m+A*g*M-d*y*M-p*g*v+d*S*v,U=T*S*m-_*y*m-T*g*M+h*y*M+_*g*v-h*S*v,P=_*A*m-T*p*m+T*d*M-h*A*M-_*d*v+h*p*v,F=T*p*g-_*A*g-T*d*S+h*A*S+_*d*y-h*p*y,N=i*w+r*U+u*P+f*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return e[0]=w*z,e[1]=(A*S*f-p*y*f-A*u*M+r*y*M+p*u*v-r*S*v)*z,e[2]=(d*y*f-A*g*f+A*u*m-r*y*m-d*u*v+r*g*v)*z,e[3]=(p*g*f-d*S*f-p*u*m+r*S*m+d*u*M-r*g*M)*z,e[4]=U*z,e[5]=(_*y*f-T*S*f+T*u*M-i*y*M-_*u*v+i*S*v)*z,e[6]=(T*g*f-h*y*f-T*u*m+i*y*m+h*u*v-i*g*v)*z,e[7]=(h*S*f-_*g*f+_*u*m-i*S*m-h*u*M+i*g*M)*z,e[8]=P*z,e[9]=(T*p*f-_*A*f-T*r*M+i*A*M+_*r*v-i*p*v)*z,e[10]=(h*A*f-T*d*f+T*r*m-i*A*m-h*r*v+i*d*v)*z,e[11]=(_*d*f-h*p*f-_*r*m+i*p*m+h*r*M-i*d*M)*z,e[12]=F*z,e[13]=(_*A*u-T*p*u+T*r*S-i*A*S-_*r*y+i*p*y)*z,e[14]=(T*d*u-h*A*u-T*r*g+i*A*g+h*r*y-i*d*y)*z,e[15]=(h*p*u-_*d*u+_*r*g-i*p*g-h*r*S+i*d*S)*z,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,g=e.z,m=f*h,_=f*d;return this.set(m*h+r,m*d-u*g,m*g+u*d,0,m*d+u*g,_*d+r,_*g-u*h,0,m*g-u*d,_*g+u*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,m=f+f,_=h+h,p=d+d,S=f*m,M=f*_,T=f*p,A=h*_,y=h*p,v=d*p,w=g*m,U=g*_,P=g*p,F=r.x,N=r.y,z=r.z;return u[0]=(1-(A+v))*F,u[1]=(M+P)*F,u[2]=(T-U)*F,u[3]=0,u[4]=(M-P)*N,u[5]=(1-(S+v))*N,u[6]=(y+w)*N,u[7]=0,u[8]=(T+U)*z,u[9]=(y-w)*z,u[10]=(1-(S+A))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=Xr.set(u[0],u[1],u[2]).length();const h=Xr.set(u[4],u[5],u[6]).length(),d=Xr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Li.copy(this);const m=1/f,_=1/h,p=1/d;return Li.elements[0]*=m,Li.elements[1]*=m,Li.elements[2]*=m,Li.elements[4]*=_,Li.elements[5]*=_,Li.elements[6]*=_,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,i.setFromRotationMatrix(Li),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=Ki,g=!1){const m=this.elements,_=2*f/(i-e),p=2*f/(r-u),S=(i+e)/(i-e),M=(r+u)/(r-u);let T,A;if(g)T=f/(h-f),A=h*f/(h-f);else if(d===Ki)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Ec)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=Ki,g=!1){const m=this.elements,_=2/(i-e),p=2/(r-u),S=-(i+e)/(i-e),M=-(r+u)/(r-u);let T,A;if(g)T=1/(h-f),A=h/(h-f);else if(d===Ki)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Ec)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Xr=new at,Li=new rn,Gb=new at(0,0,0),Vb=new at(1,1,1),os=new at,tc=new at,li=new at,S_=new rn,y_=new Ks;class $i{constructor(e=0,i=0,r=0,u=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],g=u[1],m=u[5],_=u[9],p=u[2],S=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return S_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return y_.setFromEuler(this),this.setFromQuaternion(y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Rv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xb=0;const M_=new at,kr=new Ks,_a=new rn,ec=new at,ll=new at,kb=new at,Yb=new Ks,b_=new at(1,0,0),E_=new at(0,1,0),T_=new at(0,0,1),A_={type:"added"},qb={type:"removed"},Yr={type:"childadded",child:null},Md={type:"childremoved",child:null};class An extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new at,i=new $i,r=new Ks,u=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new rn},normalMatrix:{value:new xe}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,i){return kr.setFromAxisAngle(e,i),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(b_,e)}rotateY(e){return this.rotateOnAxis(E_,e)}rotateZ(e){return this.rotateOnAxis(T_,e)}translateOnAxis(e,i){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(b_,e)}translateY(e){return this.translateOnAxis(E_,e)}translateZ(e){return this.translateOnAxis(T_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ec.copy(e):ec.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(ll,ec,this.up):_a.lookAt(ec,ll,this.up),this.quaternion.setFromRotationMatrix(_a),u&&(_a.extractRotation(u.matrixWorld),kr.setFromRotationMatrix(_a),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(qb),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,kb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,Yb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(f(e.materials,this.material[g]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];u.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),_=h(e.images),p=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),p.length>0&&(r.shapes=p),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=u,r;function h(d){const g=[];for(const m in d){const _=d[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}An.DEFAULT_UP=new at(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new at,va=new at,bd=new at,Sa=new at,qr=new at,Wr=new at,R_=new at,Ed=new at,Td=new at,Ad=new at,Rd=new sn,Cd=new sn,wd=new sn;class Pi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Oi.subVectors(e,i),u.cross(Oi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Oi.subVectors(u,i),va.subVectors(r,i),bd.subVectors(e,i);const h=Oi.dot(Oi),d=Oi.dot(va),g=Oi.dot(bd),m=va.dot(va),_=va.dot(bd),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(m*g-d*_)*S,T=(h*_-d*g)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,r,u,f,h,d,g){return this.getBarycoord(e,i,r,u,Sa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Sa.x),g.addScaledVector(h,Sa.y),g.addScaledVector(d,Sa.z),g)}static getInterpolatedAttribute(e,i,r,u,f,h){return Rd.setScalar(0),Cd.setScalar(0),wd.setScalar(0),Rd.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,r),wd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Rd,f.x),h.addScaledVector(Cd,f.y),h.addScaledVector(wd,f.z),h}static isFrontFacing(e,i,r,u){return Oi.subVectors(r,i),va.subVectors(e,i),Oi.cross(va).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Oi.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Pi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;qr.subVectors(u,r),Wr.subVectors(f,r),Ed.subVectors(e,r);const g=qr.dot(Ed),m=Wr.dot(Ed);if(g<=0&&m<=0)return i.copy(r);Td.subVectors(e,u);const _=qr.dot(Td),p=Wr.dot(Td);if(_>=0&&p<=_)return i.copy(u);const S=g*p-_*m;if(S<=0&&g>=0&&_<=0)return h=g/(g-_),i.copy(r).addScaledVector(qr,h);Ad.subVectors(e,f);const M=qr.dot(Ad),T=Wr.dot(Ad);if(T>=0&&M<=T)return i.copy(f);const A=M*m-g*T;if(A<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(Wr,d);const y=_*T-M*p;if(y<=0&&p-_>=0&&M-T>=0)return R_.subVectors(f,u),d=(p-_)/(p-_+(M-T)),i.copy(u).addScaledVector(R_,d);const v=1/(y+A+S);return h=A*v,d=S*v,i.copy(r).addScaledVector(qr,h).addScaledVector(Wr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Dd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Oe.workingColorSpace){if(e=Nb(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Dd(h,f,e+1/3),this.g=Dd(h,f,e),this.b=Dd(h,f,e-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(e,i=bi){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bi){const r=Cv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return Oe.workingToColorSpace(In.copy(this),e),Math.round(Ee(In.r*255,0,255))*65536+Math.round(Ee(In.g*255,0,255))*256+Math.round(Ee(In.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(In.copy(this),i);const r=In.r,u=In.g,f=In.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let g,m;const _=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=_<=.5?p/(h+d):p/(2-h-d),h){case r:g=(u-f)/p+(u<f?6:0);break;case u:g=(f-r)/p+2;break;case f:g=(r-u)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=bi){Oe.workingToColorSpace(In.copy(this),e);const i=In.r,r=In.g,u=In.b;return e!==bi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+i,ls.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ls),e.getHSL(nc);const r=hd(ls.h,nc.h,i),u=hd(ls.s,nc.s,i),f=hd(ls.l,nc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Ce;Ce.NAMES=Cv;let Wb=0;class uo extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=eo,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=kd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(r.blending=this.blending),this.side!==ps&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Xd&&(r.blendSrc=this.blendSrc),this.blendDst!==kd&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==h_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class wv extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=pv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new at,ic=new de;let jb=0;class Qi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=d_,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=sl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),u=Qn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),u=Qn(u,this.array),f=Qn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d_&&(e.usage=this.usage),e}}class Dv extends Qi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Uv extends Qi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class xn extends Qi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let Zb=0;const Mi=new rn,Ud=new An,jr=new at,ui=new Sl,ul=new Sl,Tn=new at;class fi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tv(e)?Uv:Dv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new xe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,r){return Mi.makeTranslation(e,i,r),this.applyMatrix4(Mi),this}scale(e,i,r){return Mi.makeScale(e,i,r),this.applyMatrix4(Mi),this}lookAt(e){return Ud.lookAt(e),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new xn(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];ul.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,ul.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,ul.max),ui.expandByPoint(Tn)):(ui.expandByPoint(ul.min),ui.expandByPoint(ul.max))}ui.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Tn.fromBufferAttribute(d,m),g&&(jr.fromBufferAttribute(e,m),Tn.add(jr)),u=Math.max(u,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let X=0;X<r.count;X++)d[X]=new at,g[X]=new at;const m=new at,_=new at,p=new at,S=new de,M=new de,T=new de,A=new at,y=new at;function v(X,D,R){m.fromBufferAttribute(r,X),_.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),S.fromBufferAttribute(f,X),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,R),_.sub(m),p.sub(m),M.sub(S),T.sub(S);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(V),y.copy(p).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(V),d[X].add(A),d[D].add(A),d[R].add(A),g[X].add(y),g[D].add(y),g[R].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let X=0,D=w.length;X<D;++X){const R=w[X],V=R.start,Z=R.count;for(let st=V,ft=V+Z;st<ft;st+=3)v(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new at,P=new at,F=new at,N=new at;function z(X){F.fromBufferAttribute(u,X),N.copy(F);const D=d[X];U.copy(D),U.sub(F.multiplyScalar(F.dot(D))).normalize(),P.crossVectors(N,D);const V=P.dot(g[X])<0?-1:1;h.setXYZW(X,U.x,U.y,U.z,V)}for(let X=0,D=w.length;X<D;++X){const R=w[X],V=R.start,Z=R.count;for(let st=V,ft=V+Z;st<ft;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const u=new at,f=new at,h=new at,d=new at,g=new at,m=new at,_=new at,p=new at;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),_.subVectors(h,f),p.subVectors(u,f),_.cross(p),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,A),m.fromBufferAttribute(r,y),d.add(_),g.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,g.x,g.y,g.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)u.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,f),p.subVectors(u,f),_.cross(p),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,g){const m=d.array,_=d.itemSize,p=d.normalized,S=new m.constructor(g.length*_);let M=0,T=0;for(let A=0,y=g.length;A<y;A++){d.isInterleavedBufferAttribute?M=g[A]*d.data.stride+d.offset:M=g[A]*_;for(let v=0;v<_;v++)S[T++]=m[M++]}return new Qi(S,_,p)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fi,r=this.index.array,u=this.attributes;for(const d in u){const g=u[d],m=e(g,r);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const g=[],m=f[d];for(let _=0,p=m.length;_<p;_++){const S=m[_],M=e(S,r);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let p=0,S=m.length;p<S;p++){const M=m[p];_.push(M.toJSON(e.data))}_.length>0&&(u[g]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],p=f[m];for(let S=0,M=p.length;S<M;S++)_.push(p[S].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const C_=new rn,Gs=new Xp,ac=new Uc,w_=new at,sc=new at,rc=new at,oc=new at,Nd=new at,lc=new at,D_=new at,uc=new at;class Ca extends An{constructor(e=new fi,i=new wv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){lc.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const _=d[g],p=f[g];_!==0&&(Nd.fromBufferAttribute(p,e),h?lc.addScaledVector(Nd,_):lc.addScaledVector(Nd.sub(i),_))}i.add(lc)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(f),Gs.copy(e.ray).recast(e.near),!(ac.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ac,w_)===null||Gs.origin.distanceToSquared(w_)>(e.far-e.near)**2))&&(C_.copy(f).invert(),Gs.copy(e.ray).applyMatrix4(C_),!(r.boundingBox!==null&&Gs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Gs)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],w=Math.max(y.start,M.start),U=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let P=w,F=U;P<F;P+=3){const N=d.getX(P),z=d.getX(P+1),X=d.getX(P+2);u=cc(this,v,e,r,m,_,p,N,z,X),u&&(u.faceIndex=Math.floor(P/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const w=d.getX(y),U=d.getX(y+1),P=d.getX(y+2);u=cc(this,h,e,r,m,_,p,w,U,P),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],v=h[y.materialIndex],w=Math.max(y.start,M.start),U=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let P=w,F=U;P<F;P+=3){const N=P,z=P+1,X=P+2;u=cc(this,v,e,r,m,_,p,N,z,X),u&&(u.faceIndex=Math.floor(P/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),A=Math.min(g.count,M.start+M.count);for(let y=T,v=A;y<v;y+=3){const w=y,U=y+1,P=y+2;u=cc(this,h,e,r,m,_,p,w,U,P),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function Kb(o,e,i,r,u,f,h,d){let g;if(e.side===$n?g=r.intersectTriangle(h,f,u,!0,d):g=r.intersectTriangle(u,f,h,e.side===ps,d),g===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(uc);return m<i.near||m>i.far?null:{distance:m,point:uc.clone(),object:o}}function cc(o,e,i,r,u,f,h,d,g,m){o.getVertexPosition(d,sc),o.getVertexPosition(g,rc),o.getVertexPosition(m,oc);const _=Kb(o,e,i,r,sc,rc,oc,D_);if(_){const p=new at;Pi.getBarycoord(D_,sc,rc,oc,p),u&&(_.uv=Pi.getInterpolatedAttribute(u,d,g,m,p,new de)),f&&(_.uv1=Pi.getInterpolatedAttribute(f,d,g,m,p,new de)),h&&(_.normal=Pi.getInterpolatedAttribute(h,d,g,m,p,new at),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:g,c:m,normal:new at,materialIndex:0};Pi.getNormal(sc,rc,oc,S.normal),_.face=S,_.barycoord=p}return _}class co extends fi{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const g=[],m=[],_=[],p=[];let S=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,u,h,2),T("x","z","y",1,-1,e,r,-i,u,h,3),T("x","y","z",1,-1,e,i,r,u,f,4),T("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new xn(m,3)),this.setAttribute("normal",new xn(_,3)),this.setAttribute("uv",new xn(p,2));function T(A,y,v,w,U,P,F,N,z,X,D){const R=P/z,V=F/X,Z=P/2,st=F/2,ft=N/2,ut=z+1,q=X+1;let ot=0,Q=0;const gt=new at;for(let _t=0;_t<q;_t++){const Yt=_t*V-st;for(let he=0;he<ut;he++){const Te=he*R-Z;gt[A]=Te*w,gt[y]=Yt*U,gt[v]=ft,m.push(gt.x,gt.y,gt.z),gt[A]=0,gt[y]=0,gt[v]=N>0?1:-1,_.push(gt.x,gt.y,gt.z),p.push(he/z),p.push(1-_t/X),ot+=1}}for(let _t=0;_t<X;_t++)for(let Yt=0;Yt<z;Yt++){const he=S+Yt+ut*_t,Te=S+Yt+ut*(_t+1),I=S+(Yt+1)+ut*(_t+1),ht=S+(Yt+1)+ut*_t;g.push(he,Te,ht),g.push(Te,I,ht),Q+=6}d.addGroup(M,Q,D),M+=Q,S+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=oo(o[i]);for(const u in r)e[u]=r[u]}return e}function Qb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Nv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const Jb={clone:oo,merge:Xn};var $b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wa extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$b,this.fragmentShader=tE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=Qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Lv extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new at,U_=new de,N_=new de;class Ei extends Lv{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Dp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dp*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,U_,N_),i.subVectors(N_,U_)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(yc*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/g,i-=h.offsetY*r/m,u*=h.width/g,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Zr=-90,Kr=1;class eE extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ei(Zr,Kr,e,i);u.layers=this.layers,this.add(u);const f=new Ei(Zr,Kr,e,i);f.layers=this.layers,this.add(f);const h=new Ei(Zr,Kr,e,i);h.layers=this.layers,this.add(h);const d=new Ei(Zr,Kr,e,i);d.layers=this.layers,this.add(d);const g=new Ei(Zr,Kr,e,i);g.layers=this.layers,this.add(g);const m=new Ei(Zr,Kr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,g]=i;for(const m of i)this.remove(m);if(e===Ki)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Ec)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,m,_]=this.children,p=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,g),e.setRenderTarget(r,4,u),e.render(i,m),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,u),e.render(i,_),e.setRenderTarget(p,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Ov extends kn{constructor(e=[],i=ao,r,u,f,h,d,g,m,_){super(e,i,r,u,f,h,d,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nE extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Ov(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new co(5,5,5),f=new wa({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:$n,blending:Aa});f.uniforms.tEquirect.value=i;const h=new Ca(u,f),d=i.minFilter;return i.minFilter===Ws&&(i.minFilter=Ti),new eE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}class hl extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iE={type:"move"};class Ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),v=this._getHandJoint(m,A);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=_.position.distanceTo(p.position),M=.02,T=.005;m.inputState.pinching&&S>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(iE)))}return d!==null&&(d.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new hl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class aE extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class sE extends kn{constructor(e=null,i=1,r=1,u,f,h,d,g,m=ci,_=ci,p,S){super(null,h,d,g,m,_,u,f,p,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Od=new at,rE=new at,oE=new xe;class cs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Od.subVectors(r,i).cross(rE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Od),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||oE.getNormalMatrix(e),u=this.coplanarPoint(Od).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Uc,lE=new de(.5,.5),fc=new at;class kp{constructor(e=new cs,i=new cs,r=new cs,u=new cs,f=new cs,h=new cs){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ki,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],m=f[3],_=f[4],p=f[5],S=f[6],M=f[7],T=f[8],A=f[9],y=f[10],v=f[11],w=f[12],U=f[13],P=f[14],F=f[15];if(u[0].setComponents(m-h,M-_,v-T,F-w).normalize(),u[1].setComponents(m+h,M+_,v+T,F+w).normalize(),u[2].setComponents(m+d,M+p,v+A,F+U).normalize(),u[3].setComponents(m-d,M-p,v-A,F-U).normalize(),r)u[4].setComponents(g,S,y,P).normalize(),u[5].setComponents(m-g,M-S,v-y,F-P).normalize();else if(u[4].setComponents(m-g,M-S,v-y,F-P).normalize(),i===Ki)u[5].setComponents(m+g,M+S,v+y,F+P).normalize();else if(i===Ec)u[5].setComponents(g,S,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);const i=lE.distanceTo(e.center);return Vs.radius=.7071067811865476+i,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(fc.x=u.normal.x>0?e.max.x:e.min.x,fc.y=u.normal.y>0?e.max.y:e.min.y,fc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pv extends uo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ac=new at,Rc=new at,L_=new rn,cl=new Xp,hc=new Uc,Pd=new at,O_=new at;class uE extends An{constructor(e=new fi,i=new Pv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let u=1,f=i.count;u<f;u++)Ac.fromBufferAttribute(i,u-1),Rc.fromBufferAttribute(i,u),r[u]=r[u-1],r[u]+=Ac.distanceTo(Rc);e.setAttribute("lineDistance",new xn(r,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(u),hc.radius+=f,e.ray.intersectsSphere(hc)===!1)return;L_.copy(u).invert(),cl.copy(e.ray).applyMatrix4(L_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=this.isLineSegments?2:1,_=r.index,S=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=m){const v=_.getX(A),w=_.getX(A+1),U=dc(this,e,cl,g,v,w,A);U&&i.push(U)}if(this.isLineLoop){const A=_.getX(T-1),y=_.getX(M),v=dc(this,e,cl,g,A,y,T-1);v&&i.push(v)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=M,y=T-1;A<y;A+=m){const v=dc(this,e,cl,g,A,A+1,A);v&&i.push(v)}if(this.isLineLoop){const A=dc(this,e,cl,g,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function dc(o,e,i,r,u,f,h){const d=o.geometry.attributes.position;if(Ac.fromBufferAttribute(d,u),Rc.fromBufferAttribute(d,f),i.distanceSqToSegment(Ac,Rc,Pd,O_)>r)return;Pd.applyMatrix4(o.matrixWorld);const m=e.ray.origin.distanceTo(Pd);if(!(m<e.near||m>e.far))return{distance:m,point:O_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const P_=new at,z_=new at;class cE extends uE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let u=0,f=i.count;u<f;u+=2)P_.fromBufferAttribute(i,u),z_.fromBufferAttribute(i,u+1),r[u]=u===0?0:r[u-1],r[u+1]=r[u]+P_.distanceTo(z_);e.setAttribute("lineDistance",new xn(r,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zv extends kn{constructor(e,i,r=Zs,u,f,h,d=ci,g=ci,m,_=xl,p=1){if(_!==xl&&_!==gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:p};super(S,u,f,h,d,g,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Iv extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cc extends fi{constructor(e=1,i=1,r=4,u=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:u,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),u=Math.max(3,Math.floor(u)),f=Math.max(1,Math.floor(f));const h=[],d=[],g=[],m=[],_=i/2,p=Math.PI/2*e,S=i,M=2*p+S,T=r*2+f,A=u+1,y=new at,v=new at;for(let w=0;w<=T;w++){let U=0,P=0,F=0,N=0;if(w<=r){const D=w/r,R=D*Math.PI/2;P=-_-e*Math.cos(R),F=e*Math.sin(R),N=-e*Math.cos(R),U=D*p}else if(w<=r+f){const D=(w-r)/f;P=-_+D*i,F=e,N=0,U=p+D*S}else{const D=(w-r-f)/r,R=D*Math.PI/2;P=_+e*Math.sin(R),F=e*Math.cos(R),N=e*Math.sin(R),U=p+S+D*p}const z=Math.max(0,Math.min(1,U/M));let X=0;w===0?X=.5/u:w===T&&(X=-.5/u);for(let D=0;D<=u;D++){const R=D/u,V=R*Math.PI*2,Z=Math.sin(V),st=Math.cos(V);v.x=-F*st,v.y=P,v.z=F*Z,d.push(v.x,v.y,v.z),y.set(-F*st,N,F*Z),y.normalize(),g.push(y.x,y.y,y.z),m.push(R+X,z)}if(w>0){const D=(w-1)*A;for(let R=0;R<u;R++){const V=D+R,Z=D+R+1,st=w*A+R,ft=w*A+R+1;h.push(V,Z,st),h.push(Z,ft,st)}}}this.setIndex(h),this.setAttribute("position",new xn(d,3)),this.setAttribute("normal",new xn(g,3)),this.setAttribute("uv",new xn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wc extends fi{constructor(e=1,i=1,r=1,u=32,f=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:u,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:g};const m=this;u=Math.floor(u),f=Math.floor(f);const _=[],p=[],S=[],M=[];let T=0;const A=[],y=r/2;let v=0;w(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(S,3)),this.setAttribute("uv",new xn(M,2));function w(){const P=new at,F=new at;let N=0;const z=(i-e)/r;for(let X=0;X<=f;X++){const D=[],R=X/f,V=R*(i-e)+e;for(let Z=0;Z<=u;Z++){const st=Z/u,ft=st*g+d,ut=Math.sin(ft),q=Math.cos(ft);F.x=V*ut,F.y=-R*r+y,F.z=V*q,p.push(F.x,F.y,F.z),P.set(ut,z,q).normalize(),S.push(P.x,P.y,P.z),M.push(st,1-R),D.push(T++)}A.push(D)}for(let X=0;X<u;X++)for(let D=0;D<f;D++){const R=A[D][X],V=A[D+1][X],Z=A[D+1][X+1],st=A[D][X+1];(e>0||D!==0)&&(_.push(R,V,st),N+=3),(i>0||D!==f-1)&&(_.push(V,Z,st),N+=3)}m.addGroup(v,N,0),v+=N}function U(P){const F=T,N=new de,z=new at;let X=0;const D=P===!0?e:i,R=P===!0?1:-1;for(let Z=1;Z<=u;Z++)p.push(0,y*R,0),S.push(0,R,0),M.push(.5,.5),T++;const V=T;for(let Z=0;Z<=u;Z++){const ft=Z/u*g+d,ut=Math.cos(ft),q=Math.sin(ft);z.x=D*q,z.y=y*R,z.z=D*ut,p.push(z.x,z.y,z.z),S.push(0,R,0),N.x=ut*.5+.5,N.y=q*.5*R+.5,M.push(N.x,N.y),T++}for(let Z=0;Z<u;Z++){const st=F+Z,ft=V+Z;P===!0?_.push(ft,ft+1,st):_.push(ft+1,ft,st),X+=3}m.addGroup(v,X,P===!0?1:2),v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yl extends fi{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),g=Math.floor(u),m=d+1,_=g+1,p=e/d,S=i/g,M=[],T=[],A=[],y=[];for(let v=0;v<_;v++){const w=v*S-h;for(let U=0;U<m;U++){const P=U*p-f;T.push(P,-w,0),A.push(0,0,1),y.push(U/d),y.push(1-v/g)}}for(let v=0;v<g;v++)for(let w=0;w<d;w++){const U=w+m*v,P=w+m*(v+1),F=w+1+m*(v+1),N=w+1+m*v;M.push(U,P,N),M.push(P,F,N)}this.setIndex(M),this.setAttribute("position",new xn(T,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yp extends fi{constructor(e=1,i=32,r=16,u=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:u,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(h+d,Math.PI);let m=0;const _=[],p=new at,S=new at,M=[],T=[],A=[],y=[];for(let v=0;v<=r;v++){const w=[],U=v/r;let P=0;v===0&&h===0?P=.5/i:v===r&&g===Math.PI&&(P=-.5/i);for(let F=0;F<=i;F++){const N=F/i;p.x=-e*Math.cos(u+N*f)*Math.sin(h+U*d),p.y=e*Math.cos(h+U*d),p.z=e*Math.sin(u+N*f)*Math.sin(h+U*d),T.push(p.x,p.y,p.z),S.copy(p).normalize(),A.push(S.x,S.y,S.z),y.push(N+P,1-U),w.push(m++)}_.push(w)}for(let v=0;v<r;v++)for(let w=0;w<i;w++){const U=_[v][w+1],P=_[v][w],F=_[v+1][w],N=_[v+1][w+1];(v!==0||h>0)&&M.push(U,P,N),(v!==r-1||g<Math.PI)&&M.push(P,F,N)}this.setIndex(M),this.setAttribute("position",new xn(T,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fE extends uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bv,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hE extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dE extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Bv extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class pE extends Bv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const zd=new rn,I_=new at,B_=new at;class mE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kp,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;I_.setFromMatrixPosition(e.matrixWorld),i.position.copy(I_),B_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(B_),i.updateMatrixWorld(),zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fv extends Lv{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class xE extends mE{constructor(){super(new Fv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gE extends Bv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new xE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _E extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class F_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vE extends cE{constructor(e=10,i=10,r=4473924,u=8947848){r=new Ce(r),u=new Ce(u);const f=i/2,h=e/i,d=e/2,g=[],m=[];for(let S=0,M=0,T=-d;S<=i;S++,T+=h){g.push(-d,0,T,d,0,T),g.push(T,0,-d,T,0,d);const A=S===f?r:u;A.toArray(m,M),M+=3,A.toArray(m,M),M+=3,A.toArray(m,M),M+=3,A.toArray(m,M),M+=3}const _=new fi;_.setAttribute("position",new xn(g,3)),_.setAttribute("color",new xn(m,3));const p=new Pv({vertexColors:!0,toneMapped:!1});super(_,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class SE extends Js{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){fe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function H_(o,e,i,r){const u=yE(r);switch(i){case Sv:return o*e;case Mv:return o*e/u.components*u.byteLength;case Bp:return o*e/u.components*u.byteLength;case Fp:return o*e*2/u.components*u.byteLength;case Hp:return o*e*2/u.components*u.byteLength;case yv:return o*e*3/u.components*u.byteLength;case zi:return o*e*4/u.components*u.byteLength;case Gp:return o*e*4/u.components*u.byteLength;case gc:case _c:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case vc:case Sc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ip:case sp:return Math.max(o,16)*Math.max(e,8)/4;case np:case ap:return Math.max(o,8)*Math.max(e,8)/2;case rp:case op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case fp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case mp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case yp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Mp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bp:case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Cp:case wp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yE(o){switch(o){case Ji:case xv:return{byteLength:1,components:1};case pl:case gv:case lo:return{byteLength:2,components:1};case zp:case Ip:return{byteLength:2,components:4};case Zs:case Pp:case Ta:return{byteLength:4,components:1};case _v:case vv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Op}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Op);function Hv(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ME(o){const e=new WeakMap;function i(d,g){const m=d.array,_=d.usage,p=m.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,m){const _=g.array,p=g.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,_);else{p.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<p.length;M++){const T=p[S],A=p[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,p[S]=A)}p.length=S+1;for(let M=0,T=p.length;M<T;M++){const A=p[M];o.bufferSubData(m,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:u,remove:f,update:h}}var bE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EE=`#ifdef USE_ALPHAHASH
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
#endif`,TE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wE=`#ifdef USE_AOMAP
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
#endif`,DE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UE=`#ifdef USE_BATCHING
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
#endif`,NE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zE=`#ifdef USE_IRIDESCENCE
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
#endif`,IE=`#ifdef USE_BUMPMAP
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
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,XE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qE=`#define PI 3.141592653589793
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
} // validated`,WE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jE=`vec3 transformedNormal = objectNormal;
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
#endif`,ZE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$E="gl_FragColor = linearToOutputTexel( gl_FragColor );",t3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e3=`#ifdef USE_ENVMAP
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
#endif`,n3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,i3=`#ifdef USE_ENVMAP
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
#endif`,a3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s3=`#ifdef USE_ENVMAP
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
#endif`,r3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c3=`#ifdef USE_GRADIENTMAP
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
}`,f3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p3=`uniform bool receiveShadow;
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
#endif`,m3=`#ifdef USE_ENVMAP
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
#endif`,x3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S3=`PhysicalMaterial material;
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
#endif`,y3=`uniform sampler2D dfgLUT;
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
}`,M3=`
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
#endif`,b3=`#if defined( RE_IndirectDiffuse )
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
#endif`,E3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N3=`#if defined( USE_POINTS_UV )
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
#endif`,L3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B3=`#ifdef USE_MORPHTARGETS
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
#endif`,F3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y3=`#ifdef USE_NORMALMAP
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
#endif`,q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,D1=`#define DISTANCE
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
}`,U1=`#define DISTANCE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,Y1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,j1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,tT=`uniform float rotation;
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
}`,eT=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:bE,alphahash_pars_fragment:EE,alphamap_fragment:TE,alphamap_pars_fragment:AE,alphatest_fragment:RE,alphatest_pars_fragment:CE,aomap_fragment:wE,aomap_pars_fragment:DE,batching_pars_vertex:UE,batching_vertex:NE,begin_vertex:LE,beginnormal_vertex:OE,bsdfs:PE,iridescence_fragment:zE,bumpmap_pars_fragment:IE,clipping_planes_fragment:BE,clipping_planes_pars_fragment:FE,clipping_planes_pars_vertex:HE,clipping_planes_vertex:GE,color_fragment:VE,color_pars_fragment:XE,color_pars_vertex:kE,color_vertex:YE,common:qE,cube_uv_reflection_fragment:WE,defaultnormal_vertex:jE,displacementmap_pars_vertex:ZE,displacementmap_vertex:KE,emissivemap_fragment:QE,emissivemap_pars_fragment:JE,colorspace_fragment:$E,colorspace_pars_fragment:t3,envmap_fragment:e3,envmap_common_pars_fragment:n3,envmap_pars_fragment:i3,envmap_pars_vertex:a3,envmap_physical_pars_fragment:m3,envmap_vertex:s3,fog_vertex:r3,fog_pars_vertex:o3,fog_fragment:l3,fog_pars_fragment:u3,gradientmap_pars_fragment:c3,lightmap_pars_fragment:f3,lights_lambert_fragment:h3,lights_lambert_pars_fragment:d3,lights_pars_begin:p3,lights_toon_fragment:x3,lights_toon_pars_fragment:g3,lights_phong_fragment:_3,lights_phong_pars_fragment:v3,lights_physical_fragment:S3,lights_physical_pars_fragment:y3,lights_fragment_begin:M3,lights_fragment_maps:b3,lights_fragment_end:E3,logdepthbuf_fragment:T3,logdepthbuf_pars_fragment:A3,logdepthbuf_pars_vertex:R3,logdepthbuf_vertex:C3,map_fragment:w3,map_pars_fragment:D3,map_particle_fragment:U3,map_particle_pars_fragment:N3,metalnessmap_fragment:L3,metalnessmap_pars_fragment:O3,morphinstance_vertex:P3,morphcolor_vertex:z3,morphnormal_vertex:I3,morphtarget_pars_vertex:B3,morphtarget_vertex:F3,normal_fragment_begin:H3,normal_fragment_maps:G3,normal_pars_fragment:V3,normal_pars_vertex:X3,normal_vertex:k3,normalmap_pars_fragment:Y3,clearcoat_normal_fragment_begin:q3,clearcoat_normal_fragment_maps:W3,clearcoat_pars_fragment:j3,iridescence_pars_fragment:Z3,opaque_fragment:K3,packing:Q3,premultiplied_alpha_fragment:J3,project_vertex:$3,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:l1,skinning_pars_vertex:u1,skinning_vertex:c1,skinnormal_vertex:f1,specularmap_fragment:h1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:x1,transmission_pars_fragment:g1,uv_pars_fragment:_1,uv_pars_vertex:v1,uv_vertex:S1,worldpos_vertex:y1,background_vert:M1,background_frag:b1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:R1,depth_vert:C1,depth_frag:w1,distanceRGBA_vert:D1,distanceRGBA_frag:U1,equirect_vert:N1,equirect_frag:L1,linedashed_vert:O1,linedashed_frag:P1,meshbasic_vert:z1,meshbasic_frag:I1,meshlambert_vert:B1,meshlambert_frag:F1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:V1,meshnormal_frag:X1,meshphong_vert:k1,meshphong_frag:Y1,meshphysical_vert:q1,meshphysical_frag:W1,meshtoon_vert:j1,meshtoon_frag:Z1,points_vert:K1,points_frag:Q1,shadow_vert:J1,shadow_frag:$1,sprite_vert:tT,sprite_frag:eT},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Xn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Xn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Xn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Xn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Xn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Xn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Xn([zt.common,zt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Xn([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const pc={r:0,b:0,g:0},Xs=new $i,nT=new rn;function iT(o,e,i,r,u,f,h){const d=new Ce(0);let g=f===!0?0:1,m,_,p=null,S=0,M=null;function T(U){let P=U.isScene===!0?U.background:null;return P&&P.isTexture&&(P=(U.backgroundBlurriness>0?i:e).get(P)),P}function A(U){let P=!1;const F=T(U);F===null?v(d,g):F&&F.isColor&&(v(F,1),P=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?r.buffers.color.setClear(0,0,0,1,h):N==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,P){const F=T(P);F&&(F.isCubeTexture||F.mapping===Dc)?(_===void 0&&(_=new Ca(new co(1,1,1),new wa({name:"BackgroundCubeMaterial",uniforms:oo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,z,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Xs.copy(P.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(nT.makeRotationFromEuler(Xs)),_.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ye,(p!==F||S!==F.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=F,S=F.version,M=o.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(m===void 0&&(m=new Ca(new yl(2,2),new wa({name:"BackgroundMaterial",uniforms:oo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=F,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ye,F.matrixAutoUpdate===!0&&F.updateMatrix(),m.material.uniforms.uvTransform.value.copy(F.matrix),(p!==F||S!==F.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=F,S=F.version,M=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function v(U,P){U.getRGB(pc,Nv(o)),r.buffers.color.setClear(pc.r,pc.g,pc.b,P,h)}function w(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,P=1){d.set(U),g=P,v(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(U){g=U,v(d,g)},render:A,addToRenderList:y,dispose:w}}function aT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=S(null);let f=u,h=!1;function d(R,V,Z,st,ft){let ut=!1;const q=p(st,Z,V);f!==q&&(f=q,m(f.object)),ut=M(R,st,Z,ft),ut&&T(R,st,Z,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,P(R,V,Z,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function g(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function p(R,V,Z){const st=Z.wireframe===!0;let ft=r[R.id];ft===void 0&&(ft={},r[R.id]=ft);let ut=ft[V.id];ut===void 0&&(ut={},ft[V.id]=ut);let q=ut[st];return q===void 0&&(q=S(g()),ut[st]=q),q}function S(R){const V=[],Z=[],st=[];for(let ft=0;ft<i;ft++)V[ft]=0,Z[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,V,Z,st){const ft=f.attributes,ut=V.attributes;let q=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){const _t=ft[Q];let Yt=ut[Q];if(Yt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Yt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Yt=R.instanceColor)),_t===void 0||_t.attribute!==Yt||Yt&&_t.data!==Yt.data)return!0;q++}return f.attributesNum!==q||f.index!==st}function T(R,V,Z,st){const ft={},ut=V.attributes;let q=0;const ot=Z.getAttributes();for(const Q in ot)if(ot[Q].location>=0){let _t=ut[Q];_t===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor));const Yt={};Yt.attribute=_t,_t&&_t.data&&(Yt.data=_t.data),ft[Q]=Yt,q++}f.attributes=ft,f.attributesNum=q,f.index=st}function A(){const R=f.newAttributes;for(let V=0,Z=R.length;V<Z;V++)R[V]=0}function y(R){v(R,0)}function v(R,V){const Z=f.newAttributes,st=f.enabledAttributes,ft=f.attributeDivisors;Z[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),ft[R]!==V&&(o.vertexAttribDivisor(R,V),ft[R]=V)}function w(){const R=f.newAttributes,V=f.enabledAttributes;for(let Z=0,st=V.length;Z<st;Z++)V[Z]!==R[Z]&&(o.disableVertexAttribArray(Z),V[Z]=0)}function U(R,V,Z,st,ft,ut,q){q===!0?o.vertexAttribIPointer(R,V,Z,ft,ut):o.vertexAttribPointer(R,V,Z,st,ft,ut)}function P(R,V,Z,st){A();const ft=st.attributes,ut=Z.getAttributes(),q=V.defaultAttributeValues;for(const ot in ut){const Q=ut[ot];if(Q.location>=0){let gt=ft[ot];if(gt===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),gt!==void 0){const _t=gt.normalized,Yt=gt.itemSize,he=e.get(gt);if(he===void 0)continue;const Te=he.buffer,I=he.type,ht=he.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||gt.gpuType===Pp;if(gt.isInterleavedBufferAttribute){const nt=gt.data,yt=nt.stride,Pt=gt.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)v(Q.location+At,nt.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<Q.locationSize;At++)y(Q.location+At);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let At=0;At<Q.locationSize;At++)U(Q.location+At,Yt/Q.locationSize,I,_t,yt*ht,(Pt+Yt/Q.locationSize*At)*ht,$)}else{if(gt.isInstancedBufferAttribute){for(let nt=0;nt<Q.locationSize;nt++)v(Q.location+nt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let nt=0;nt<Q.locationSize;nt++)y(Q.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let nt=0;nt<Q.locationSize;nt++)U(Q.location+nt,Yt/Q.locationSize,I,_t,Yt*ht,Yt/Q.locationSize*nt*ht,$)}}else if(q!==void 0){const _t=q[ot];if(_t!==void 0)switch(_t.length){case 2:o.vertexAttrib2fv(Q.location,_t);break;case 3:o.vertexAttrib3fv(Q.location,_t);break;case 4:o.vertexAttrib4fv(Q.location,_t);break;default:o.vertexAttrib1fv(Q.location,_t)}}}}w()}function F(){X();for(const R in r){const V=r[R];for(const Z in V){const st=V[Z];for(const ft in st)_(st[ft].object),delete st[ft];delete V[Z]}delete r[R]}}function N(R){if(r[R.id]===void 0)return;const V=r[R.id];for(const Z in V){const st=V[Z];for(const ft in st)_(st[ft].object),delete st[ft];delete V[Z]}delete r[R.id]}function z(R){for(const V in r){const Z=r[V];if(Z[R.id]===void 0)continue;const st=Z[R.id];for(const ft in st)_(st[ft].object),delete st[ft];delete Z[R.id]}}function X(){D(),h=!0,f!==u&&(f=u,m(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:X,resetDefaultState:D,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:y,disableUnusedAttributes:w}}function sT(o,e,i){let r;function u(m){r=m}function f(m,_){o.drawArrays(r,m,_),i.update(_,r,1)}function h(m,_,p){p!==0&&(o.drawArraysInstanced(r,m,_,p),i.update(_,r,p))}function d(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,p);let M=0;for(let T=0;T<p;T++)M+=_[T];i.update(M,r,1)}function g(m,_,p,S){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)h(m[T],_[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,_,0,S,0,p);let T=0;for(let A=0;A<p;A++)T+=_[A]*S[A];i.update(T,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function rT(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==zi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const X=z===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ji&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ta&&!X)}function g(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=g(m);_!==m&&(fe("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=T>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:P,vertexTextures:F,maxSamples:N}}function oT(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new cs,d=new xe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||r!==0||u;return u=S,r=p.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){i=_(p,S,0)},this.setState=function(p,S,M){const T=p.clippingPlanes,A=p.clipIntersection,y=p.clipShadows,v=o.get(p);if(!u||T===null||T.length===0||f&&!y)f?_(null):m();else{const w=f?0:r,U=w*4;let P=v.clippingState||null;g.value=P,P=_(T,S,U,M);for(let F=0;F!==U;++F)P[F]=i[F];v.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(p,S,M,T){const A=p!==null?p.length:0;let y=null;if(A!==0){if(y=g.value,T!==!0||y===null){const v=M+A*4,w=S.matrixWorldInverse;d.getNormalMatrix(w),(y===null||y.length<v)&&(y=new Float32Array(v));for(let U=0,P=M;U!==A;++U,P+=4)h.copy(p[U]).applyMatrix4(w,d),h.normal.toArray(y,P),y[P+3]=h.constant}g.value=y,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function lT(o){let e=new WeakMap;function i(h,d){return d===Jd?h.mapping=ao:d===$d&&(h.mapping=so),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Jd||d===$d)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new nE(g.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",u),i(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const hs=4,G_=[.125,.215,.35,.446,.526,.582],qs=20,uT=256,fl=new Fv,V_=new Ce;let Id=null,Bd=0,Fd=0,Hd=!1;const cT=new at;class X_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=cT}=f;Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,u,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Bd,Fd),this._renderer.xr.enabled=Hd,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:lo,format:zi,colorSpace:ro,depthBuffer:!1},u=k_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=fT(f)),this._blurMaterial=dT(f,e,i),this._ggxMaterial=hT(f,e,i)}return u}_compileMaterial(e){const i=new Ca(new fi,e);this._renderer.compile(i,fl)}_sceneToCubeUV(e,i,r,u,f){const g=new Ei(90,1,i,r),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(V_),p.toneMapping=ds,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ca(new co,new wv({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let v=!1;const w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,v=!0):(y.color.copy(V_),v=!0);for(let U=0;U<6;U++){const P=U%3;P===0?(g.up.set(0,m[U],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+_[U],f.y,f.z)):P===1?(g.up.set(0,0,m[U]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+_[U],f.z)):(g.up.set(0,m[U],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+_[U]));const F=this._cubeSize;Qr(u,P*F,U>2?F:0,F,F),p.setRenderTarget(u),v&&p.render(A,g),p.render(e,g)}p.toneMapping=M,p.autoClear=S,e.background=w}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===ao||e.mapping===so;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=q_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;Qr(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,fl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const u=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const g=h.uniforms,m=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),p=Math.sqrt(m*m-_*_),S=.05+m*.95,M=p*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-hs?r-T+hs:0),v=4*(this._cubeSize-A);g.envMap.value=e.texture,g.roughness.value=M,g.mipInt.value=T-i,Qr(f,y,v,3*A,2*A),u.setRenderTarget(f),u.render(d,fl),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=T-r,Qr(e,y,v,3*A,2*A),u.setRenderTarget(e),u.render(d,fl)}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const _=3,p=this._lodMeshes[u];p.material=m;const S=m.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qs-1),A=f/T,y=isFinite(f)?1+Math.floor(_*A):qs;y>qs&&fe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${qs}`);const v=[];let w=0;for(let z=0;z<qs;++z){const X=z/A,D=Math.exp(-X*X/2);v.push(D),z===0?w+=D:z<y&&(w+=2*D)}for(let z=0;z<v.length;z++)v[z]=v[z]/w;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:U}=this;S.dTheta.value=T,S.mipInt.value=U-r;const P=this._sizeLods[u],F=3*P*(u>U-hs?u-U+hs:0),N=4*(this._cubeSize-P);Qr(i,F,N,3*P,2*P),g.setRenderTarget(i),g.render(p,fl)}}function fT(o){const e=[],i=[],r=[];let u=o;const f=o-hs+1+G_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);e.push(d);let g=1/d;h>o-hs?g=G_[h-o+hs-1]:h===0&&(g=0),i.push(g);const m=1/(d-2),_=-m,p=1+m,S=[_,_,p,_,p,p,_,_,p,p,_,p],M=6,T=6,A=3,y=2,v=1,w=new Float32Array(A*T*M),U=new Float32Array(y*T*M),P=new Float32Array(v*T*M);for(let N=0;N<M;N++){const z=N%3*2/3-1,X=N>2?0:-1,D=[z,X,0,z+2/3,X,0,z+2/3,X+1,0,z,X,0,z+2/3,X+1,0,z,X+1,0];w.set(D,A*T*N),U.set(S,y*T*N);const R=[N,N,N,N,N,N];P.set(R,v*T*N)}const F=new fi;F.setAttribute("position",new Qi(w,A)),F.setAttribute("uv",new Qi(U,y)),F.setAttribute("faceIndex",new Qi(P,v)),r.push(new Ca(F,null)),u>hs&&u--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function k_(o,e,i){const r=new Qs(o,e,i);return r.texture.mapping=Dc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Qr(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function hT(o,e,i){return new wa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:uT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function dT(o,e,i){const r=new Float32Array(qs),u=new at(0,1,0);return new wa({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function Y_(){return new wa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function q_(){return new wa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function pT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,m=g===Jd||g===$d,_=g===ao||g===so;if(m||_){let p=e.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new X_(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new X_(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let g=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&g++;return g===m}function f(d){const g=d.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function mT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&_l("WebGLRenderer: "+r+" extension not supported."),u}}}function xT(o,e,i,r){const u={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(p,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,i.memory.geometries++),S}function g(p){const S=p.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function m(p){const S=[],M=p.index,T=p.attributes.position;let A=0;if(M!==null){const w=M.array;A=M.version;for(let U=0,P=w.length;U<P;U+=3){const F=w[U+0],N=w[U+1],z=w[U+2];S.push(F,N,N,z,z,F)}}else if(T!==void 0){const w=T.array;A=T.version;for(let U=0,P=w.length/3-1;U<P;U+=3){const F=U+0,N=U+1,z=U+2;S.push(F,N,N,z,z,F)}}else return;const y=new(Tv(S)?Uv:Dv)(S,1);y.version=A;const v=f.get(p);v&&e.remove(v),f.set(p,y)}function _(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:g,getWireframeAttribute:_}}function gT(o,e,i){let r;function u(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function g(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function m(S,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,S*h,T),i.update(M,r,T))}function _(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,T);let y=0;for(let v=0;v<T;v++)y+=M[v];i.update(y,r,1)}function p(S,M,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)m(S[v]/h,M[v],A[v]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,A,0,T);let v=0;for(let w=0;w<T;w++)v+=M[w]*A[w];i.update(v,r,1)}}this.setMode=u,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function _T(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function vT(o,e,i){const r=new WeakMap,u=new sn;function f(h,d,g){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==p){let R=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let P=0;T===!0&&(P=1),A===!0&&(P=2),y===!0&&(P=3);let F=d.attributes.position.count*P,N=1;F>e.maxTextureSize&&(N=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const z=new Float32Array(F*N*4*p),X=new Av(z,F,N,p);X.type=Ta,X.needsUpdate=!0;const D=P*4;for(let V=0;V<p;V++){const Z=v[V],st=w[V],ft=U[V],ut=F*N*4*V;for(let q=0;q<Z.count;q++){const ot=q*D;T===!0&&(u.fromBufferAttribute(Z,q),z[ut+ot+0]=u.x,z[ut+ot+1]=u.y,z[ut+ot+2]=u.z,z[ut+ot+3]=0),A===!0&&(u.fromBufferAttribute(st,q),z[ut+ot+4]=u.x,z[ut+ot+5]=u.y,z[ut+ot+6]=u.z,z[ut+ot+7]=0),y===!0&&(u.fromBufferAttribute(ft,q),z[ut+ot+8]=u.x,z[ut+ot+9]=u.y,z[ut+ot+10]=u.z,z[ut+ot+11]=ft.itemSize===4?u.w:1)}}S={count:p,texture:X,size:new de(F,N)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const A=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",A),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function ST(o,e,i,r){let u=new WeakMap;function f(g){const m=r.render.frame,_=g.geometry,p=e.get(g,_);if(u.get(p)!==m&&(e.update(p),u.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),u.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,m))),g.isSkinnedMesh){const S=g.skeleton;u.get(S)!==m&&(S.update(),u.set(S,m))}return p}function h(){u=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:h}}const Gv=new kn,W_=new zv(1,1),Vv=new Av,Xv=new Fb,kv=new Ov,j_=[],Z_=[],K_=new Float32Array(16),Q_=new Float32Array(9),J_=new Float32Array(4);function fo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=j_[u];if(f===void 0&&(f=new Float32Array(u),j_[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Lc(o,e){let i=Z_[e];i===void 0&&(i=new Int32Array(e),Z_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function yT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function MT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function bT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function ET(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function TT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;J_.set(r),o.uniformMatrix2fv(this.addr,!1,J_),Sn(i,r)}}function AT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;Q_.set(r),o.uniformMatrix3fv(this.addr,!1,Q_),Sn(i,r)}}function RT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(vn(i,r))return;K_.set(r),o.uniformMatrix4fv(this.addr,!1,K_),Sn(i,r)}}function CT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function wT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function DT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function NT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function LT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function OT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function zT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(W_.compareFunction=Ev,f=W_):f=Gv,i.setTexture2D(e||f,u)}function IT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||Xv,u)}function BT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||kv,u)}function FT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||Vv,u)}function HT(o){switch(o){case 5126:return yT;case 35664:return MT;case 35665:return bT;case 35666:return ET;case 35674:return TT;case 35675:return AT;case 35676:return RT;case 5124:case 35670:return CT;case 35667:case 35671:return wT;case 35668:case 35672:return DT;case 35669:case 35673:return UT;case 5125:return NT;case 36294:return LT;case 36295:return OT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return zT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return FT}}function GT(o,e){o.uniform1fv(this.addr,e)}function VT(o,e){const i=fo(e,this.size,2);o.uniform2fv(this.addr,i)}function XT(o,e){const i=fo(e,this.size,3);o.uniform3fv(this.addr,i)}function kT(o,e){const i=fo(e,this.size,4);o.uniform4fv(this.addr,i)}function YT(o,e){const i=fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function qT(o,e){const i=fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function WT(o,e){const i=fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function jT(o,e){o.uniform1iv(this.addr,e)}function ZT(o,e){o.uniform2iv(this.addr,e)}function KT(o,e){o.uniform3iv(this.addr,e)}function QT(o,e){o.uniform4iv(this.addr,e)}function JT(o,e){o.uniform1uiv(this.addr,e)}function $T(o,e){o.uniform2uiv(this.addr,e)}function tA(o,e){o.uniform3uiv(this.addr,e)}function eA(o,e){o.uniform4uiv(this.addr,e)}function nA(o,e,i){const r=this.cache,u=e.length,f=Lc(i,u);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||Gv,f[h])}function iA(o,e,i){const r=this.cache,u=e.length,f=Lc(i,u);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||Xv,f[h])}function aA(o,e,i){const r=this.cache,u=e.length,f=Lc(i,u);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||kv,f[h])}function sA(o,e,i){const r=this.cache,u=e.length,f=Lc(i,u);vn(r,f)||(o.uniform1iv(this.addr,f),Sn(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Vv,f[h])}function rA(o){switch(o){case 5126:return GT;case 35664:return VT;case 35665:return XT;case 35666:return kT;case 35674:return YT;case 35675:return qT;case 35676:return WT;case 5124:case 35670:return jT;case 35667:case 35671:return ZT;case 35668:case 35672:return KT;case 35669:case 35673:return QT;case 5125:return JT;case 36294:return $T;case 36295:return tA;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return nA;case 35679:case 36299:case 36307:return iA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return sA}}class oA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=HT(i.type)}}class lA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=rA(i.type)}}class uA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const Gd=/(\w+)(\])?(\[|\.)?/g;function $_(o,e){o.seq.push(e),o.map[e.id]=e}function cA(o,e,i){const r=o.name,u=r.length;for(Gd.lastIndex=0;;){const f=Gd.exec(r),h=Gd.lastIndex;let d=f[1];const g=f[2]==="]",m=f[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===u){$_(i,m===void 0?new oA(d,o,e):new lA(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new uA(d),$_(i,p)),i=p}}}class Mc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);cA(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function tv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const fA=37297;let hA=0;function dA(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const ev=new xe;function pA(o){Oe._getMatrix(ev,Oe.workingColorSpace,o);const e=`mat3( ${ev.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case bc:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function nv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+dA(o.getShaderSource(e),d)}else return f}function mA(o,e){const i=pA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function xA(o,e){let i;switch(e){case hb:i="Linear";break;case db:i="Reinhard";break;case pb:i="Cineon";break;case mb:i="ACESFilmic";break;case gb:i="AgX";break;case _b:i="Neutral";break;case xb:i="Custom";break;default:fe("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new at;function gA(){Oe.getLuminanceCoefficients(mc);const o=mc.x.toFixed(4),e=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _A(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function vA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function SA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function dl(o){return o!==""}function iv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function av(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(o){return o.replace(yA,bA)}const MA=new Map;function bA(o,e){let i=_e[e];if(i===void 0){const r=MA.get(e);if(r!==void 0)i=_e[r],fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Up(i)}const EA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(o){return o.replace(EA,TA)}function TA(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function rv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function AA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===dv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===YM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function RA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case so:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function wA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case pv:e="ENVMAP_BLENDING_MULTIPLY";break;case cb:e="ENVMAP_BLENDING_MIX";break;case fb:e="ENVMAP_BLENDING_ADD";break}return e}function DA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function UA(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=AA(i),m=RA(i),_=CA(i),p=wA(i),S=DA(i),M=_A(i),T=vA(f),A=u.createProgram();let y,v,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(dl).join(`
`),v.length>0&&(v+=`
`)):(y=[rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),v=[rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ds?"#define TONE_MAPPING":"",i.toneMapping!==ds?_e.tonemapping_pars_fragment:"",i.toneMapping!==ds?xA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,mA("linearToOutputTexel",i.outputColorSpace),gA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(dl).join(`
`)),h=Up(h),h=iv(h,i),h=av(h,i),d=Up(d),d=iv(d,i),d=av(d,i),h=sv(h),d=sv(d),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=w+y+h,P=w+v+d,F=tv(u,u.VERTEX_SHADER,U),N=tv(u,u.FRAGMENT_SHADER,P);u.attachShader(A,F),u.attachShader(A,N),i.index0AttributeName!==void 0?u.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(A,0,"position"),u.linkProgram(A);function z(V){if(o.debug.checkShaderErrors){const Z=u.getProgramInfoLog(A)||"",st=u.getShaderInfoLog(F)||"",ft=u.getShaderInfoLog(N)||"",ut=Z.trim(),q=st.trim(),ot=ft.trim();let Q=!0,gt=!0;if(u.getProgramParameter(A,u.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,A,F,N);else{const _t=nv(u,F,"vertex"),Yt=nv(u,N,"fragment");un("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(A,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ut+`
`+_t+`
`+Yt)}else ut!==""?fe("WebGLProgram: Program Info Log:",ut):(q===""||ot==="")&&(gt=!1);gt&&(V.diagnostics={runnable:Q,programLog:ut,vertexShader:{log:q,prefix:y},fragmentShader:{log:ot,prefix:v}})}u.deleteShader(F),u.deleteShader(N),X=new Mc(u,A),D=SA(u,A)}let X;this.getUniforms=function(){return X===void 0&&z(this),X};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(A,fA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=hA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=F,this.fragmentShader=N,this}let NA=0;class LA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new OA(e),i.set(e,r)),r}}class OA{constructor(e){this.id=NA++,this.code=e,this.usedTimes=0}}function PA(o,e,i,r,u,f,h){const d=new Rv,g=new LA,m=new Set,_=[],p=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,R,V,Z,st){const ft=Z.fog,ut=st.geometry,q=D.isMeshStandardMaterial?Z.environment:null,ot=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),Q=ot&&ot.mapping===Dc?ot.image.height:null,gt=T[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&fe("WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const _t=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Yt=_t!==void 0?_t.length:0;let he=0;ut.morphAttributes.position!==void 0&&(he=1),ut.morphAttributes.normal!==void 0&&(he=2),ut.morphAttributes.color!==void 0&&(he=3);let Te,I,ht,$;if(gt){const De=Zi[gt];Te=De.vertexShader,I=De.fragmentShader}else Te=D.vertexShader,I=D.fragmentShader,g.update(D),ht=g.getVertexShaderID(D),$=g.getFragmentShaderID(D);const nt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Pt=st.isInstancedMesh===!0,At=st.isBatchedMesh===!0,Mt=!!D.map,Gt=!!D.matcap,oe=!!ot,Xe=!!D.aoMap,H=!!D.lightMap,le=!!D.bumpMap,Jt=!!D.normalMap,te=!!D.displacementMap,Bt=!!D.emissiveMap,Be=!!D.metalnessMap,qt=!!D.roughnessMap,se=D.anisotropy>0,L=D.clearcoat>0,E=D.dispersion>0,et=D.iridescence>0,mt=D.sheen>0,vt=D.transmission>0,ct=se&&!!D.anisotropyMap,Vt=L&&!!D.clearcoatMap,Nt=L&&!!D.clearcoatNormalMap,Kt=L&&!!D.clearcoatRoughnessMap,Wt=et&&!!D.iridescenceMap,St=et&&!!D.iridescenceThicknessMap,Rt=mt&&!!D.sheenColorMap,ee=mt&&!!D.sheenRoughnessMap,$t=!!D.specularMap,Ft=!!D.specularColorMap,re=!!D.specularIntensityMap,B=vt&&!!D.transmissionMap,Lt=vt&&!!D.thicknessMap,Ct=!!D.gradientMap,wt=!!D.alphaMap,bt=D.alphaTest>0,xt=!!D.alphaHash,Xt=!!D.extensions;let ue=ds;D.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const We={shaderID:gt,shaderType:D.type,shaderName:D.name,vertexShader:Te,fragmentShader:I,defines:D.defines,customVertexShaderID:ht,customFragmentShaderID:$,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:At,batchingColor:At&&st._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&st.instanceColor!==null,instancingMorph:Pt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ro,alphaToCoverage:!!D.alphaToCoverage,map:Mt,matcap:Gt,envMap:oe,envMapMode:oe&&ot.mapping,envMapCubeUVHeight:Q,aoMap:Xe,lightMap:H,bumpMap:le,normalMap:Jt,displacementMap:S&&te,emissiveMap:Bt,normalMapObjectSpace:Jt&&D.normalMapType===Mb,normalMapTangentSpace:Jt&&D.normalMapType===bv,metalnessMap:Be,roughnessMap:qt,anisotropy:se,anisotropyMap:ct,clearcoat:L,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Kt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:St,sheen:mt,sheenColorMap:Rt,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:Ft,specularIntensityMap:re,transmission:vt,transmissionMap:B,thicknessMap:Lt,gradientMap:Ct,opaque:D.transparent===!1&&D.blending===eo&&D.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:xt,combine:D.combine,mapUv:Mt&&A(D.map.channel),aoMapUv:Xe&&A(D.aoMap.channel),lightMapUv:H&&A(D.lightMap.channel),bumpMapUv:le&&A(D.bumpMap.channel),normalMapUv:Jt&&A(D.normalMap.channel),displacementMapUv:te&&A(D.displacementMap.channel),emissiveMapUv:Bt&&A(D.emissiveMap.channel),metalnessMapUv:Be&&A(D.metalnessMap.channel),roughnessMapUv:qt&&A(D.roughnessMap.channel),anisotropyMapUv:ct&&A(D.anisotropyMap.channel),clearcoatMapUv:Vt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:St&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:ee&&A(D.sheenRoughnessMap.channel),specularMapUv:$t&&A(D.specularMap.channel),specularColorMapUv:Ft&&A(D.specularColorMap.channel),specularIntensityMapUv:re&&A(D.specularIntensityMap.channel),transmissionMapUv:B&&A(D.transmissionMap.channel),thicknessMapUv:Lt&&A(D.thicknessMap.channel),alphaMapUv:wt&&A(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Jt||se),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ut.attributes.uv&&(Mt||wt),fog:!!ft,useFog:D.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:yt,skinning:st.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:he,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&D.map.isVideoTexture===!0&&Oe.getTransfer(D.map.colorSpace)===Ye,decodeVideoTextureEmissive:Bt&&D.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(D.emissiveMap.colorSpace)===Ye,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ba,flipSided:D.side===$n,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Xt&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&D.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function v(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)R.push(V),R.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(w(R,D),U(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function w(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function U(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function P(D){const R=T[D.type];let V;if(R){const Z=Zi[R];V=Jb.clone(Z.uniforms)}else V=D.uniforms;return V}function F(D,R){let V;for(let Z=0,st=_.length;Z<st;Z++){const ft=_[Z];if(ft.cacheKey===R){V=ft,++V.usedTimes;break}}return V===void 0&&(V=new UA(o,R,D,f),_.push(V)),V}function N(D){if(--D.usedTimes===0){const R=_.indexOf(D);_[R]=_[_.length-1],_.pop(),D.destroy()}}function z(D){g.remove(D)}function X(){g.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:P,acquireProgram:F,releaseProgram:N,releaseShaderCache:z,programs:_,dispose:X}}function zA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function IA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ov(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function lv(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(p,S,M,T,A,y){let v=o[e];return v===void 0?(v={id:p.id,object:p,geometry:S,material:M,groupOrder:T,renderOrder:p.renderOrder,z:A,group:y},o[e]=v):(v.id=p.id,v.object=p,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=p.renderOrder,v.z=A,v.group=y),e++,v}function d(p,S,M,T,A,y){const v=h(p,S,M,T,A,y);M.transmission>0?r.push(v):M.transparent===!0?u.push(v):i.push(v)}function g(p,S,M,T,A,y){const v=h(p,S,M,T,A,y);M.transmission>0?r.unshift(v):M.transparent===!0?u.unshift(v):i.unshift(v)}function m(p,S){i.length>1&&i.sort(p||IA),r.length>1&&r.sort(S||ov),u.length>1&&u.sort(S||ov)}function _(){for(let p=e,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:g,finish:_,sort:m}}function BA(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new lv,o.set(r,[h])):u>=f.length?(h=new lv,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function FA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ce};break;case"SpotLight":i={position:new at,direction:new at,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function HA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let GA=0;function VA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function XA(o){const e=new FA,i=HA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new at);const u=new at,f=new rn,h=new rn;function d(m){let _=0,p=0,S=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,T=0,A=0,y=0,v=0,w=0,U=0,P=0,F=0,N=0,z=0;m.sort(VA);for(let D=0,R=m.length;D<R;D++){const V=m[D],Z=V.color,st=V.intensity,ft=V.distance,ut=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=Z.r*st,p+=Z.g*st,S+=Z.b*st;else if(V.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(V.sh.coefficients[q],st);z++}else if(V.isDirectionalLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=ut,r.directionalShadowMatrix[M]=V.shadow.matrix,w++}r.directional[M]=q,M++}else if(V.isSpotLight){const q=e.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(Z).multiplyScalar(st),q.distance=ft,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[A]=q;const ot=V.shadow;if(V.map&&(r.spotLightMap[F]=V.map,F++,ot.updateMatrices(V),V.castShadow&&N++),r.spotLightMatrix[A]=ot.matrix,V.castShadow){const Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ut,P++}A++}else if(V.isRectAreaLight){const q=e.get(V);q.color.copy(Z).multiplyScalar(st),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=q,y++}else if(V.isPointLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const ot=V.shadow,Q=i.get(V);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,r.pointShadow[T]=Q,r.pointShadowMap[T]=ut,r.pointShadowMatrix[T]=V.shadow.matrix,U++}r.point[T]=q,T++}else if(V.isHemisphereLight){const q=e.get(V);q.skyColor.copy(V.color).multiplyScalar(st),q.groundColor.copy(V.groundColor).multiplyScalar(st),r.hemi[v]=q,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=p,r.ambient[2]=S;const X=r.hash;(X.directionalLength!==M||X.pointLength!==T||X.spotLength!==A||X.rectAreaLength!==y||X.hemiLength!==v||X.numDirectionalShadows!==w||X.numPointShadows!==U||X.numSpotShadows!==P||X.numSpotMaps!==F||X.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=P+F-N,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=z,X.directionalLength=M,X.pointLength=T,X.spotLength=A,X.rectAreaLength=y,X.hemiLength=v,X.numDirectionalShadows=w,X.numPointShadows=U,X.numSpotShadows=P,X.numSpotMaps=F,X.numLightProbes=z,r.version=GA++)}function g(m,_){let p=0,S=0,M=0,T=0,A=0;const y=_.matrixWorldInverse;for(let v=0,w=m.length;v<w;v++){const U=m[v];if(U.isDirectionalLight){const P=r.directional[p];P.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),p++}else if(U.isSpotLight){const P=r.spot[M];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const P=r.rectArea[T];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(y),h.identity(),f.copy(U.matrixWorld),f.premultiply(y),h.extractRotation(f),P.halfWidth.set(U.width*.5,0,0),P.halfHeight.set(0,U.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const P=r.point[S];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(y),S++}else if(U.isHemisphereLight){const P=r.hemi[A];P.direction.setFromMatrixPosition(U.matrixWorld),P.direction.transformDirection(y),A++}}}return{setup:d,setupView:g,state:r}}function uv(o){const e=new XA(o),i=[],r=[];function u(_){m.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function g(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function kA(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new uv(o),e.set(u,[d])):f>=h.length?(d=new uv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const YA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qA=`uniform sampler2D shadow_pass;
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
}`;function WA(o,e,i){let r=new kp;const u=new de,f=new de,h=new sn,d=new hE({depthPacking:yb}),g=new dE,m={},_=i.maxTextureSize,p={[ps]:$n,[$n]:ps,[ba]:ba},S=new wa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:YA,fragmentShader:qA}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new fi;T.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Ca(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dv;let v=this.type;this.render=function(N,z,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Aa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const st=v!==Ma&&this.type===Ma,ft=v===Ma&&this.type!==Ma;for(let ut=0,q=N.length;ut<q;ut++){const ot=N[ut],Q=ot.shadow;if(Q===void 0){fe("WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const gt=Q.getFrameExtents();if(u.multiply(gt),f.copy(Q.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/gt.x),u.x=f.x*gt.x,Q.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/gt.y),u.y=f.y*gt.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||ft===!0){const Yt=this.type!==Ma?{minFilter:ci,magFilter:ci}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(u.x,u.y,Yt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const _t=Q.getViewportCount();for(let Yt=0;Yt<_t;Yt++){const he=Q.getViewport(Yt);h.set(f.x*he.x,f.y*he.y,f.x*he.z,f.y*he.w),Z.viewport(h),Q.updateMatrices(ot,Yt),r=Q.getFrustum(),P(z,X,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===Ma&&w(Q,X),Q.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(D,R,V)};function w(N,z){const X=e.update(A);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Qs(u.x,u.y)),S.uniforms.shadow_pass.value=N.map.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(z,null,X,S,A,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(z,null,X,M,A,null)}function U(N,z,X,D){let R=null;const V=X.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)R=V;else if(R=X.isPointLight===!0?g:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=R.uuid,st=z.uuid;let ft=m[Z];ft===void 0&&(ft={},m[Z]=ft);let ut=ft[st];ut===void 0&&(ut=R.clone(),ft[st]=ut,z.addEventListener("dispose",F)),R=ut}if(R.visible=z.visible,R.wireframe=z.wireframe,D===Ma?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:p[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,X.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Z=o.properties.get(R);Z.light=X}return R}function P(N,z,X,D,R){if(N.visible===!1)return;if(N.layers.test(z.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&R===Ma)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,N.matrixWorld);const st=e.update(N),ft=N.material;if(Array.isArray(ft)){const ut=st.groups;for(let q=0,ot=ut.length;q<ot;q++){const Q=ut[q],gt=ft[Q.materialIndex];if(gt&&gt.visible){const _t=U(N,gt,D,R);N.onBeforeShadow(o,N,z,X,st,_t,Q),o.renderBufferDirect(X,null,st,_t,N,Q),N.onAfterShadow(o,N,z,X,st,_t,Q)}}}else if(ft.visible){const ut=U(N,ft,D,R);N.onBeforeShadow(o,N,z,X,st,ut,null),o.renderBufferDirect(X,null,st,ut,N,null),N.onAfterShadow(o,N,z,X,st,ut,null)}}const Z=N.children;for(let st=0,ft=Z.length;st<ft;st++)P(Z[st],z,X,D,R)}function F(N){N.target.removeEventListener("dispose",F);for(const X in m){const D=m[X],R=N.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const jA={[Yd]:qd,[Wd]:Kd,[jd]:Qd,[io]:Zd,[qd]:Yd,[Kd]:Wd,[Qd]:jd,[Zd]:io};function ZA(o,e){function i(){let B=!1;const Lt=new sn;let Ct=null;const wt=new sn(0,0,0,0);return{setMask:function(bt){Ct!==bt&&!B&&(o.colorMask(bt,bt,bt,bt),Ct=bt)},setLocked:function(bt){B=bt},setClear:function(bt,xt,Xt,ue,We){We===!0&&(bt*=ue,xt*=ue,Xt*=ue),Lt.set(bt,xt,Xt,ue),wt.equals(Lt)===!1&&(o.clearColor(bt,xt,Xt,ue),wt.copy(Lt))},reset:function(){B=!1,Ct=null,wt.set(-1,0,0,0)}}}function r(){let B=!1,Lt=!1,Ct=null,wt=null,bt=null;return{setReversed:function(xt){if(Lt!==xt){const Xt=e.get("EXT_clip_control");xt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Lt=xt;const ue=bt;bt=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(xt){xt?nt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(xt){Ct!==xt&&!B&&(o.depthMask(xt),Ct=xt)},setFunc:function(xt){if(Lt&&(xt=jA[xt]),wt!==xt){switch(xt){case Yd:o.depthFunc(o.NEVER);break;case qd:o.depthFunc(o.ALWAYS);break;case Wd:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case jd:o.depthFunc(o.EQUAL);break;case Zd:o.depthFunc(o.GEQUAL);break;case Kd:o.depthFunc(o.GREATER);break;case Qd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}wt=xt}},setLocked:function(xt){B=xt},setClear:function(xt){bt!==xt&&(Lt&&(xt=1-xt),o.clearDepth(xt),bt=xt)},reset:function(){B=!1,Ct=null,wt=null,bt=null,Lt=!1}}}function u(){let B=!1,Lt=null,Ct=null,wt=null,bt=null,xt=null,Xt=null,ue=null,We=null;return{setTest:function(De){B||(De?nt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(De){Lt!==De&&!B&&(o.stencilMask(De),Lt=De)},setFunc:function(De,$e,cn){(Ct!==De||wt!==$e||bt!==cn)&&(o.stencilFunc(De,$e,cn),Ct=De,wt=$e,bt=cn)},setOp:function(De,$e,cn){(xt!==De||Xt!==$e||ue!==cn)&&(o.stencilOp(De,$e,cn),xt=De,Xt=$e,ue=cn)},setLocked:function(De){B=De},setClear:function(De){We!==De&&(o.clearStencil(De),We=De)},reset:function(){B=!1,Lt=null,Ct=null,wt=null,bt=null,xt=null,Xt=null,ue=null,We=null}}}const f=new i,h=new r,d=new u,g=new WeakMap,m=new WeakMap;let _={},p={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,w=null,U=null,P=null,F=null,N=null,z=new Ce(0,0,0),X=0,D=!1,R=null,V=null,Z=null,st=null,ft=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=ot>=2);let gt=null,_t={};const Yt=o.getParameter(o.SCISSOR_BOX),he=o.getParameter(o.VIEWPORT),Te=new sn().fromArray(Yt),I=new sn().fromArray(he);function ht(B,Lt,Ct,wt){const bt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(B,xt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<Ct;Xt++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,wt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Lt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return xt}const $={};$[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(io),le(!1),Jt(l_),nt(o.CULL_FACE),Xe(Aa);function nt(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function yt(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function Pt(B,Lt){return p[B]!==Lt?(o.bindFramebuffer(B,Lt),p[B]=Lt,B===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Lt),B===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function At(B,Lt){let Ct=M,wt=!1;if(B){Ct=S.get(Lt),Ct===void 0&&(Ct=[],S.set(Lt,Ct));const bt=B.textures;if(Ct.length!==bt.length||Ct[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Xt=bt.length;xt<Xt;xt++)Ct[xt]=o.COLOR_ATTACHMENT0+xt;Ct.length=bt.length,wt=!0}}else Ct[0]!==o.BACK&&(Ct[0]=o.BACK,wt=!0);wt&&o.drawBuffers(Ct)}function Mt(B){return T!==B?(o.useProgram(B),T=B,!0):!1}const Gt={[Ys]:o.FUNC_ADD,[WM]:o.FUNC_SUBTRACT,[jM]:o.FUNC_REVERSE_SUBTRACT};Gt[ZM]=o.MIN,Gt[KM]=o.MAX;const oe={[QM]:o.ZERO,[JM]:o.ONE,[$M]:o.SRC_COLOR,[Xd]:o.SRC_ALPHA,[sb]:o.SRC_ALPHA_SATURATE,[ib]:o.DST_COLOR,[eb]:o.DST_ALPHA,[tb]:o.ONE_MINUS_SRC_COLOR,[kd]:o.ONE_MINUS_SRC_ALPHA,[ab]:o.ONE_MINUS_DST_COLOR,[nb]:o.ONE_MINUS_DST_ALPHA,[rb]:o.CONSTANT_COLOR,[ob]:o.ONE_MINUS_CONSTANT_COLOR,[lb]:o.CONSTANT_ALPHA,[ub]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(B,Lt,Ct,wt,bt,xt,Xt,ue,We,De){if(B===Aa){A===!0&&(yt(o.BLEND),A=!1);return}if(A===!1&&(nt(o.BLEND),A=!0),B!==qM){if(B!==y||De!==D){if((v!==Ys||P!==Ys)&&(o.blendEquation(o.FUNC_ADD),v=Ys,P=Ys),De)switch(B){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case u_:o.blendFunc(o.ONE,o.ONE);break;case c_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",B);break}else switch(B){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case u_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case c_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",B);break}w=null,U=null,F=null,N=null,z.set(0,0,0),X=0,y=B,D=De}return}bt=bt||Lt,xt=xt||Ct,Xt=Xt||wt,(Lt!==v||bt!==P)&&(o.blendEquationSeparate(Gt[Lt],Gt[bt]),v=Lt,P=bt),(Ct!==w||wt!==U||xt!==F||Xt!==N)&&(o.blendFuncSeparate(oe[Ct],oe[wt],oe[xt],oe[Xt]),w=Ct,U=wt,F=xt,N=Xt),(ue.equals(z)===!1||We!==X)&&(o.blendColor(ue.r,ue.g,ue.b,We),z.copy(ue),X=We),y=B,D=!1}function H(B,Lt){B.side===ba?yt(o.CULL_FACE):nt(o.CULL_FACE);let Ct=B.side===$n;Lt&&(Ct=!Ct),le(Ct),B.blending===eo&&B.transparent===!1?Xe(Aa):Xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),f.setMask(B.colorWrite);const wt=B.stencilWrite;d.setTest(wt),wt&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(B){R!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),R=B)}function Jt(B){B!==XM?(nt(o.CULL_FACE),B!==V&&(B===l_?o.cullFace(o.BACK):B===kM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),V=B}function te(B){B!==Z&&(q&&o.lineWidth(B),Z=B)}function Bt(B,Lt,Ct){B?(nt(o.POLYGON_OFFSET_FILL),(st!==Lt||ft!==Ct)&&(o.polygonOffset(Lt,Ct),st=Lt,ft=Ct)):yt(o.POLYGON_OFFSET_FILL)}function Be(B){B?nt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function qt(B){B===void 0&&(B=o.TEXTURE0+ut-1),gt!==B&&(o.activeTexture(B),gt=B)}function se(B,Lt,Ct){Ct===void 0&&(gt===null?Ct=o.TEXTURE0+ut-1:Ct=gt);let wt=_t[Ct];wt===void 0&&(wt={type:void 0,texture:void 0},_t[Ct]=wt),(wt.type!==B||wt.texture!==Lt)&&(gt!==Ct&&(o.activeTexture(Ct),gt=Ct),o.bindTexture(B,Lt||$[B]),wt.type=B,wt.texture=Lt)}function L(){const B=_t[gt];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function mt(){try{o.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function vt(){try{o.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ct(){try{o.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Nt(){try{o.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Kt(){try{o.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Wt(){try{o.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function St(){try{o.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Rt(B){Te.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),Te.copy(B))}function ee(B){I.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),I.copy(B))}function $t(B,Lt){let Ct=m.get(Lt);Ct===void 0&&(Ct=new WeakMap,m.set(Lt,Ct));let wt=Ct.get(B);wt===void 0&&(wt=o.getUniformBlockIndex(Lt,B.name),Ct.set(B,wt))}function Ft(B,Lt){const wt=m.get(Lt).get(B);g.get(Lt)!==wt&&(o.uniformBlockBinding(Lt,wt,B.__bindingPointIndex),g.set(Lt,wt))}function re(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},gt=null,_t={},p={},S=new WeakMap,M=[],T=null,A=!1,y=null,v=null,w=null,U=null,P=null,F=null,N=null,z=new Ce(0,0,0),X=0,D=!1,R=null,V=null,Z=null,st=null,ft=null,Te.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:yt,bindFramebuffer:Pt,drawBuffers:At,useProgram:Mt,setBlending:Xe,setMaterial:H,setFlipSided:le,setCullFace:Jt,setLineWidth:te,setPolygonOffset:Bt,setScissorTest:Be,activeTexture:qt,bindTexture:se,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:St,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Nt,texStorage3D:Kt,texSubImage2D:mt,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Vt,scissor:Rt,viewport:ee,reset:re}}function KA(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new de,_=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,E){return M?new OffscreenCanvas(L,E):Tc("canvas")}function A(L,E,et){let mt=1;const vt=se(L);if((vt.width>et||vt.height>et)&&(mt=et/Math.max(vt.width,vt.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ct=Math.floor(mt*vt.width),Vt=Math.floor(mt*vt.height);p===void 0&&(p=T(ct,Vt));const Nt=E?T(ct,Vt):p;return Nt.width=ct,Nt.height=Vt,Nt.getContext("2d").drawImage(L,0,0,ct,Vt),fe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+Vt+")."),Nt}else return"data"in L&&fe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function y(L){return L.generateMipmaps}function v(L){o.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,E,et,mt,vt=!1){if(L!==null){if(o[L]!==void 0)return o[L];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ct=E;if(E===o.RED&&(et===o.FLOAT&&(ct=o.R32F),et===o.HALF_FLOAT&&(ct=o.R16F),et===o.UNSIGNED_BYTE&&(ct=o.R8)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.R8UI),et===o.UNSIGNED_SHORT&&(ct=o.R16UI),et===o.UNSIGNED_INT&&(ct=o.R32UI),et===o.BYTE&&(ct=o.R8I),et===o.SHORT&&(ct=o.R16I),et===o.INT&&(ct=o.R32I)),E===o.RG&&(et===o.FLOAT&&(ct=o.RG32F),et===o.HALF_FLOAT&&(ct=o.RG16F),et===o.UNSIGNED_BYTE&&(ct=o.RG8)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RG8UI),et===o.UNSIGNED_SHORT&&(ct=o.RG16UI),et===o.UNSIGNED_INT&&(ct=o.RG32UI),et===o.BYTE&&(ct=o.RG8I),et===o.SHORT&&(ct=o.RG16I),et===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),et===o.UNSIGNED_INT&&(ct=o.RGB32UI),et===o.BYTE&&(ct=o.RGB8I),et===o.SHORT&&(ct=o.RGB16I),et===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),et===o.UNSIGNED_INT&&(ct=o.RGBA32UI),et===o.BYTE&&(ct=o.RGBA8I),et===o.SHORT&&(ct=o.RGBA16I),et===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ct=o.R11F_G11F_B10F)),E===o.RGBA){const Vt=vt?bc:Oe.getTransfer(mt);et===o.FLOAT&&(ct=o.RGBA32F),et===o.HALF_FLOAT&&(ct=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ct=Vt===Ye?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ct}function P(L,E){let et;return L?E===null||E===Zs||E===ml?et=o.DEPTH24_STENCIL8:E===Ta?et=o.DEPTH32F_STENCIL8:E===pl&&(et=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zs||E===ml?et=o.DEPTH_COMPONENT24:E===Ta?et=o.DEPTH_COMPONENT32F:E===pl&&(et=o.DEPTH_COMPONENT16),et}function F(L,E){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==ci&&L.minFilter!==Ti?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function N(L){const E=L.target;E.removeEventListener("dispose",N),X(E),E.isVideoTexture&&_.delete(E)}function z(L){const E=L.target;E.removeEventListener("dispose",z),R(E)}function X(L){const E=r.get(L);if(E.__webglInit===void 0)return;const et=L.source,mt=S.get(et);if(mt){const vt=mt[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&D(L),Object.keys(mt).length===0&&S.delete(et)}r.remove(L)}function D(L){const E=r.get(L);o.deleteTexture(E.__webglTexture);const et=L.source,mt=S.get(et);delete mt[E.__cacheKey],h.memory.textures--}function R(L){const E=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let vt=0;vt<E.__webglFramebuffer[mt].length;vt++)o.deleteFramebuffer(E.__webglFramebuffer[mt][vt]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=L.textures;for(let mt=0,vt=et.length;mt<vt;mt++){const ct=r.get(et[mt]);ct.__webglTexture&&(o.deleteTexture(ct.__webglTexture),h.memory.textures--),r.remove(et[mt])}r.remove(L)}let V=0;function Z(){V=0}function st(){const L=V;return L>=u.maxTextures&&fe("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+u.maxTextures),V+=1,L}function ft(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ut(L,E){const et=r.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){const mt=L.image;if(mt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,L,E);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function q(L,E){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){$(et,L,E);return}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function ot(L,E){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){$(et,L,E);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function Q(L,E){const et=r.get(L);if(L.version>0&&et.__version!==L.version){nt(et,L,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const gt={[tp]:o.REPEAT,[Ea]:o.CLAMP_TO_EDGE,[ep]:o.MIRRORED_REPEAT},_t={[ci]:o.NEAREST,[vb]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Ti]:o.LINEAR,[fd]:o.LINEAR_MIPMAP_NEAREST,[Ws]:o.LINEAR_MIPMAP_LINEAR},Yt={[bb]:o.NEVER,[wb]:o.ALWAYS,[Eb]:o.LESS,[Ev]:o.LEQUAL,[Tb]:o.EQUAL,[Cb]:o.GEQUAL,[Ab]:o.GREATER,[Rb]:o.NOTEQUAL};function he(L,E){if(E.type===Ta&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ti||E.magFilter===fd||E.magFilter===ju||E.magFilter===Ws||E.minFilter===Ti||E.minFilter===fd||E.minFilter===ju||E.minFilter===Ws)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,gt[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,gt[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,gt[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,_t[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ci||E.minFilter!==ju&&E.minFilter!==Ws||E.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Te(L,E){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",N));const mt=E.source;let vt=S.get(mt);vt===void 0&&(vt={},S.set(mt,vt));const ct=ft(E);if(ct!==L.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),vt[ct].usedTimes++;const Vt=vt[L.__cacheKey];Vt!==void 0&&(vt[L.__cacheKey].usedTimes--,Vt.usedTimes===0&&D(E)),L.__cacheKey=ct,L.__webglTexture=vt[ct].texture}return et}function I(L,E,et){return Math.floor(Math.floor(L/et)/E)}function ht(L,E,et,mt){const ct=L.updateRanges;if(ct.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,mt,E.data);else{ct.sort((St,Rt)=>St.start-Rt.start);let Vt=0;for(let St=1;St<ct.length;St++){const Rt=ct[Vt],ee=ct[St],$t=Rt.start+Rt.count,Ft=I(ee.start,E.width,4),re=I(Rt.start,E.width,4);ee.start<=$t+1&&Ft===re&&I(ee.start+ee.count-1,E.width,4)===Ft?Rt.count=Math.max(Rt.count,ee.start+ee.count-Rt.start):(++Vt,ct[Vt]=ee)}ct.length=Vt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let St=0,Rt=ct.length;St<Rt;St++){const ee=ct[St],$t=Math.floor(ee.start/4),Ft=Math.ceil(ee.count/4),re=$t%E.width,B=Math.floor($t/E.width),Lt=Ft,Ct=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,re),o.pixelStorei(o.UNPACK_SKIP_ROWS,B),i.texSubImage2D(o.TEXTURE_2D,0,re,B,Lt,Ct,et,mt,E.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function $(L,E,et){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const vt=Te(L,E),ct=E.source;i.bindTexture(mt,L.__webglTexture,o.TEXTURE0+et);const Vt=r.get(ct);if(ct.version!==Vt.__version||vt===!0){i.activeTexture(o.TEXTURE0+et);const Nt=Oe.getPrimaries(Oe.workingColorSpace),Kt=E.colorSpace===fs?null:Oe.getPrimaries(E.colorSpace),Wt=E.colorSpace===fs||Nt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let St=A(E.image,!1,u.maxTextureSize);St=qt(E,St);const Rt=f.convert(E.format,E.colorSpace),ee=f.convert(E.type);let $t=U(E.internalFormat,Rt,ee,E.colorSpace,E.isVideoTexture);he(mt,E);let Ft;const re=E.mipmaps,B=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||vt===!0,Ct=ct.dataReady,wt=F(E,St);if(E.isDepthTexture)$t=P(E.format===gl,E.type),Lt&&(B?i.texStorage2D(o.TEXTURE_2D,1,$t,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,$t,St.width,St.height,0,Rt,ee,null));else if(E.isDataTexture)if(re.length>0){B&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,re[0].width,re[0].height);for(let bt=0,xt=re.length;bt<xt;bt++)Ft=re[bt],B?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Rt,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Rt,ee,Ft.data);E.generateMipmaps=!1}else B?(Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,St.width,St.height),Ct&&ht(E,St,Rt,ee)):i.texImage2D(o.TEXTURE_2D,0,$t,St.width,St.height,0,Rt,ee,St.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,re[0].width,re[0].height,St.depth);for(let bt=0,xt=re.length;bt<xt;bt++)if(Ft=re[bt],E.format!==zi)if(Rt!==null)if(B){if(Ct)if(E.layerUpdates.size>0){const Xt=H_(Ft.width,Ft.height,E.format,E.type);for(const ue of E.layerUpdates){const We=Ft.data.subarray(ue*Xt/Ft.data.BYTES_PER_ELEMENT,(ue+1)*Xt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,ue,Ft.width,Ft.height,1,Rt,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,St.depth,Rt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,$t,Ft.width,Ft.height,St.depth,0,Ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ct&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,St.depth,Rt,ee,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,$t,Ft.width,Ft.height,St.depth,0,Rt,ee,Ft.data)}else{B&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,$t,re[0].width,re[0].height);for(let bt=0,xt=re.length;bt<xt;bt++)Ft=re[bt],E.format!==zi?Rt!==null?B?Ct&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Rt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Rt,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Rt,ee,Ft.data)}else if(E.isDataArrayTexture)if(B){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,St.width,St.height,St.depth),Ct)if(E.layerUpdates.size>0){const bt=H_(St.width,St.height,E.format,E.type);for(const xt of E.layerUpdates){const Xt=St.data.subarray(xt*bt/St.data.BYTES_PER_ELEMENT,(xt+1)*bt/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,St.width,St.height,1,Rt,ee,Xt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Rt,ee,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,St.width,St.height,St.depth,0,Rt,ee,St.data);else if(E.isData3DTexture)B?(Lt&&i.texStorage3D(o.TEXTURE_3D,wt,$t,St.width,St.height,St.depth),Ct&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Rt,ee,St.data)):i.texImage3D(o.TEXTURE_3D,0,$t,St.width,St.height,St.depth,0,Rt,ee,St.data);else if(E.isFramebufferTexture){if(Lt)if(B)i.texStorage2D(o.TEXTURE_2D,wt,$t,St.width,St.height);else{let bt=St.width,xt=St.height;for(let Xt=0;Xt<wt;Xt++)i.texImage2D(o.TEXTURE_2D,Xt,$t,bt,xt,0,Rt,ee,null),bt>>=1,xt>>=1}}else if(re.length>0){if(B&&Lt){const bt=se(re[0]);i.texStorage2D(o.TEXTURE_2D,wt,$t,bt.width,bt.height)}for(let bt=0,xt=re.length;bt<xt;bt++)Ft=re[bt],B?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Rt,ee,Ft):i.texImage2D(o.TEXTURE_2D,bt,$t,Rt,ee,Ft);E.generateMipmaps=!1}else if(B){if(Lt){const bt=se(St);i.texStorage2D(o.TEXTURE_2D,wt,$t,bt.width,bt.height)}Ct&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Rt,ee,St)}else i.texImage2D(o.TEXTURE_2D,0,$t,Rt,ee,St);y(E)&&v(mt),Vt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function nt(L,E,et){if(E.image.length!==6)return;const mt=Te(L,E),vt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+et);const ct=r.get(vt);if(vt.version!==ct.__version||mt===!0){i.activeTexture(o.TEXTURE0+et);const Vt=Oe.getPrimaries(Oe.workingColorSpace),Nt=E.colorSpace===fs?null:Oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===fs||Vt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let xt=0;xt<6;xt++)!Wt&&!St?Rt[xt]=A(E.image[xt],!0,u.maxCubemapSize):Rt[xt]=St?E.image[xt].image:E.image[xt],Rt[xt]=qt(E,Rt[xt]);const ee=Rt[0],$t=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),re=U(E.internalFormat,$t,Ft,E.colorSpace),B=E.isVideoTexture!==!0,Lt=ct.__version===void 0||mt===!0,Ct=vt.dataReady;let wt=F(E,ee);he(o.TEXTURE_CUBE_MAP,E);let bt;if(Wt){B&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,ee.width,ee.height);for(let xt=0;xt<6;xt++){bt=Rt[xt].mipmaps;for(let Xt=0;Xt<bt.length;Xt++){const ue=bt[Xt];E.format!==zi?$t!==null?B?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ue.width,ue.height,$t,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,re,ue.width,ue.height,0,ue.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ue.width,ue.height,$t,Ft,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,re,ue.width,ue.height,0,$t,Ft,ue.data)}}}else{if(bt=E.mipmaps,B&&Lt){bt.length>0&&wt++;const xt=se(Rt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(St){B?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Rt[xt].width,Rt[xt].height,$t,Ft,Rt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,re,Rt[xt].width,Rt[xt].height,0,$t,Ft,Rt[xt].data);for(let Xt=0;Xt<bt.length;Xt++){const We=bt[Xt].image[xt].image;B?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,We.width,We.height,$t,Ft,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,re,We.width,We.height,0,$t,Ft,We.data)}}else{B?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,Ft,Rt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,re,$t,Ft,Rt[xt]);for(let Xt=0;Xt<bt.length;Xt++){const ue=bt[Xt];B?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,$t,Ft,ue.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,re,$t,Ft,ue.image[xt])}}}y(E)&&v(o.TEXTURE_CUBE_MAP),ct.__version=vt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function yt(L,E,et,mt,vt,ct){const Vt=f.convert(et.format,et.colorSpace),Nt=f.convert(et.type),Kt=U(et.internalFormat,Vt,Nt,et.colorSpace),Wt=r.get(E),St=r.get(et);if(St.__renderTarget=E,!Wt.__hasExternalTextures){const Rt=Math.max(1,E.width>>ct),ee=Math.max(1,E.height>>ct);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,ct,Kt,Rt,ee,E.depth,0,Vt,Nt,null):i.texImage2D(vt,ct,Kt,Rt,ee,0,Vt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,vt,St.__webglTexture,0,te(E)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,vt,St.__webglTexture,ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pt(L,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const mt=E.depthTexture,vt=mt&&mt.isDepthTexture?mt.type:null,ct=P(E.stencilBuffer,vt),Vt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=te(E);Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ct,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ct,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ct,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,L)}else{const mt=E.textures;for(let vt=0;vt<mt.length;vt++){const ct=mt[vt],Vt=f.convert(ct.format,ct.colorSpace),Nt=f.convert(ct.type),Kt=U(ct.internalFormat,Vt,Nt,ct.colorSpace),Wt=te(E);et&&Bt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Kt,E.width,E.height):Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);const vt=mt.__webglTexture,ct=te(E);if(E.depthTexture.format===xl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(E.depthTexture.format===gl)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Mt(L){const E=r.get(L),et=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const mt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",vt)};mt.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=mt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const mt=L.texture.mipmaps;mt&&mt.length>0?At(E.__webglFramebuffer[0],L):At(E.__webglFramebuffer,L)}else if(et){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),Pt(E.__webglDepthbuffer[mt],L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ct)}}else{const mt=L.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Pt(E.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ct)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(L,E,et){const mt=r.get(L);E!==void 0&&yt(mt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Mt(L)}function oe(L){const E=L.texture,et=r.get(L),mt=r.get(E);L.addEventListener("dispose",z);const vt=L.textures,ct=L.isWebGLCubeRenderTarget===!0,Vt=vt.length>1;if(Vt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,h.memory.textures++),ct){et.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Nt]=[];for(let Kt=0;Kt<E.mipmaps.length;Kt++)et.__webglFramebuffer[Nt][Kt]=o.createFramebuffer()}else et.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)et.__webglFramebuffer[Nt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Nt=0,Kt=vt.length;Nt<Kt;Nt++){const Wt=r.get(vt[Nt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&Bt(L)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Nt=0;Nt<vt.length;Nt++){const Kt=vt[Nt];et.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt]);const Wt=f.convert(Kt.format,Kt.colorSpace),St=f.convert(Kt.type),Rt=U(Kt.internalFormat,Wt,St,Kt.colorSpace,L.isXRRenderTarget===!0),ee=te(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Rt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Pt(et.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ct){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),he(o.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)yt(et.__webglFramebuffer[Nt][Kt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Kt);else yt(et.__webglFramebuffer[Nt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(E)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Nt=0,Kt=vt.length;Nt<Kt;Nt++){const Wt=vt[Nt],St=r.get(Wt);let Rt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Rt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,St.__webglTexture),he(Rt,Wt),yt(et.__webglFramebuffer,L,Wt,o.COLOR_ATTACHMENT0+Nt,Rt,0),y(Wt)&&v(Rt)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Nt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,mt.__webglTexture),he(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)yt(et.__webglFramebuffer[Kt],L,E,o.COLOR_ATTACHMENT0,Nt,Kt);else yt(et.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,Nt,0);y(E)&&v(Nt),i.unbindTexture()}L.depthBuffer&&Mt(L)}function Xe(L){const E=L.textures;for(let et=0,mt=E.length;et<mt;et++){const vt=E[et];if(y(vt)){const ct=w(L),Vt=r.get(vt).__webglTexture;i.bindTexture(ct,Vt),v(ct),i.unbindTexture()}}}const H=[],le=[];function Jt(L){if(L.samples>0){if(Bt(L)===!1){const E=L.textures,et=L.width,mt=L.height;let vt=o.COLOR_BUFFER_BIT;const ct=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=r.get(L),Nt=E.length>1;if(Nt)for(let Wt=0;Wt<E.length;Wt++)i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Kt=L.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const St=r.get(E[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,et,mt,0,0,et,mt,vt,o.NEAREST),g===!0&&(H.length=0,le.length=0,H.push(o.COLOR_ATTACHMENT0+Wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(ct),le.push(ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<E.length;Wt++){i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const St=r.get(E[Wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,St,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&g){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function te(L){return Math.min(u.maxSamples,L.samples)}function Bt(L){const E=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(L){const E=h.render.frame;_.get(L)!==E&&(_.set(L,E),L.update())}function qt(L,E){const et=L.colorSpace,mt=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==ro&&et!==fs&&(Oe.getTransfer(et)===Ye?(mt!==zi||vt!==Ji)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",et)),E}function se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=Z,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Bt}function QA(o,e){function i(r,u=fs){let f;const h=Oe.getTransfer(u);if(r===Ji)return o.UNSIGNED_BYTE;if(r===zp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Ip)return o.UNSIGNED_SHORT_5_5_5_1;if(r===_v)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===vv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===xv)return o.BYTE;if(r===gv)return o.SHORT;if(r===pl)return o.UNSIGNED_SHORT;if(r===Pp)return o.INT;if(r===Zs)return o.UNSIGNED_INT;if(r===Ta)return o.FLOAT;if(r===lo)return o.HALF_FLOAT;if(r===Sv)return o.ALPHA;if(r===yv)return o.RGB;if(r===zi)return o.RGBA;if(r===xl)return o.DEPTH_COMPONENT;if(r===gl)return o.DEPTH_STENCIL;if(r===Mv)return o.RED;if(r===Bp)return o.RED_INTEGER;if(r===Fp)return o.RG;if(r===Hp)return o.RG_INTEGER;if(r===Gp)return o.RGBA_INTEGER;if(r===gc||r===_c||r===vc||r===Sc)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===gc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===gc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_c)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===np||r===ip||r===ap||r===sp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===np)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ip)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ap)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rp||r===op||r===lp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===rp||r===op)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===lp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===up||r===cp||r===fp||r===hp||r===dp||r===pp||r===mp||r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===Mp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===up)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bp||r===Ep||r===Tp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===bp)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ep)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ap||r===Rp||r===Cp||r===wp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Ap)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Rp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ml?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const JA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$A=`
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

}`;class t2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Iv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new wa({vertexShader:JA,fragmentShader:$A,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ca(new yl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e2 extends Js{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",g=1,m=null,_=null,p=null,S=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",y=new t2,v={},w=i.getContextAttributes();let U=null,P=null;const F=[],N=[],z=new de;let X=null;const D=new Ei;D.viewport=new sn;const R=new Ei;R.viewport=new sn;const V=[D,R],Z=new _E;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=F[$];return nt===void 0&&(nt=new Ld,F[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=F[$];return nt===void 0&&(nt=new Ld,F[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=F[$];return nt===void 0&&(nt=new Ld,F[$]=nt),nt.getHandSpace()};function ut($){const nt=N.indexOf($.inputSource);if(nt===-1)return;const yt=F[nt];yt!==void 0&&(yt.update($.inputSource,$.frame,m||h),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){u.removeEventListener("select",ut),u.removeEventListener("selectstart",ut),u.removeEventListener("selectend",ut),u.removeEventListener("squeeze",ut),u.removeEventListener("squeezestart",ut),u.removeEventListener("squeezeend",ut),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",ot);for(let $=0;$<F.length;$++){const nt=N[$];nt!==null&&(N[$]=null,F[$].disconnect(nt))}st=null,ft=null,y.reset();for(const $ in v)delete v[$];e.setRenderTarget(U),M=null,S=null,p=null,u=null,P=null,ht.stop(),r.isPresenting=!1,e.setPixelRatio(X),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(u,i)),p},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(U=e.getRenderTarget(),u.addEventListener("select",ut),u.addEventListener("selectstart",ut),u.addEventListener("selectend",ut),u.addEventListener("squeeze",ut),u.addEventListener("squeezestart",ut),u.addEventListener("squeezeend",ut),u.addEventListener("end",q),u.addEventListener("inputsourceschange",ot),w.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(z),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,At=null;w.depth&&(At=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,yt=w.stencil?gl:xl,Pt=w.stencil?ml:Zs);const Mt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(Mt),u.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),P=new Qs(S.textureWidth,S.textureHeight,{format:zi,type:Ji,depthTexture:new zv(S.textureWidth,S.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const yt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,yt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Qs(M.framebufferWidth,M.framebufferHeight,{format:zi,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await u.requestReferenceSpace(d),ht.setContext(u),ht.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot($){for(let nt=0;nt<$.removed.length;nt++){const yt=$.removed[nt],Pt=N.indexOf(yt);Pt>=0&&(N[Pt]=null,F[Pt].disconnect(yt))}for(let nt=0;nt<$.added.length;nt++){const yt=$.added[nt];let Pt=N.indexOf(yt);if(Pt===-1){for(let Mt=0;Mt<F.length;Mt++)if(Mt>=N.length){N.push(yt),Pt=Mt;break}else if(N[Mt]===null){N[Mt]=yt,Pt=Mt;break}if(Pt===-1)break}const At=F[Pt];At&&At.connect(yt)}}const Q=new at,gt=new at;function _t($,nt,yt){Q.setFromMatrixPosition(nt.matrixWorld),gt.setFromMatrixPosition(yt.matrixWorld);const Pt=Q.distanceTo(gt),At=nt.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,Gt=At[14]/(At[10]-1),oe=At[14]/(At[10]+1),Xe=(At[9]+1)/At[5],H=(At[9]-1)/At[5],le=(At[8]-1)/At[0],Jt=(Mt[8]+1)/Mt[0],te=Gt*le,Bt=Gt*Jt,Be=Pt/(-le+Jt),qt=Be*-le;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(Be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const se=Gt+Be,L=oe+Be,E=te-qt,et=Bt+(Pt-qt),mt=Xe*oe/L*se,vt=H*oe/L*se;$.projectionMatrix.makePerspective(E,et,mt,vt,se,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Yt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let nt=$.near,yt=$.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),Z.near=R.near=D.near=nt,Z.far=R.far=D.far=yt,(st!==Z.near||ft!==Z.far)&&(u.updateRenderState({depthNear:Z.near,depthFar:Z.far}),st=Z.near,ft=Z.far),Z.layers.mask=$.layers.mask|6,D.layers.mask=Z.layers.mask&3,R.layers.mask=Z.layers.mask&5;const Pt=$.parent,At=Z.cameras;Yt(Z,Pt);for(let Mt=0;Mt<At.length;Mt++)Yt(At[Mt],Pt);At.length===2?_t(Z,D,R):Z.projectionMatrix.copy(D.projectionMatrix),he($,Z,Pt)};function he($,nt,yt){yt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Dp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&M===null))return g},this.setFoveation=function($){g=$,S!==null&&(S.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function($){return v[$]};let Te=null;function I($,nt){if(_=nt.getViewerPose(m||h),T=nt,_!==null){const yt=_.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let Pt=!1;yt.length!==Z.cameras.length&&(Z.cameras.length=0,Pt=!0);for(let oe=0;oe<yt.length;oe++){const Xe=yt[oe];let H=null;if(M!==null)H=M.getViewport(Xe);else{const Jt=p.getViewSubImage(S,Xe);H=Jt.viewport,oe===0&&(e.setRenderTargetTextures(P,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(P))}let le=V[oe];le===void 0&&(le=new Ei,le.layers.enable(oe),le.viewport=new sn,V[oe]=le),le.matrix.fromArray(Xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(H.x,H.y,H.width,H.height),oe===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Pt===!0&&Z.cameras.push(le)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&A){p=r.getBinding();const oe=p.getDepthInformation(yt[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,u.renderState)}if(At&&At.includes("camera-access")&&A){e.state.unbindTexture(),p=r.getBinding();for(let oe=0;oe<yt.length;oe++){const Xe=yt[oe].camera;if(Xe){let H=v[Xe];H||(H=new Iv,v[Xe]=H);const le=p.getCameraImage(Xe);H.sourceTexture=le}}}}for(let yt=0;yt<F.length;yt++){const Pt=N[yt],At=F[yt];Pt!==null&&At!==void 0&&At.update(Pt,nt,m||h)}Te&&Te($,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),T=null}const ht=new Hv;ht.setAnimationLoop(I),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const ks=new $i,n2=new rn;function i2(o,e){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,Nv(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function u(y,v,w,U,P){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),p(y,v)):v.isMeshPhongMaterial?(f(y,v),_(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,P)):v.isMeshMatcapMaterial?(f(y,v),T(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),A(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?g(y,v,w,U):v.isSpriteMaterial?m(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===$n&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===$n&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const w=e.get(v),U=w.envMap,P=w.envMapRotation;U&&(y.envMap.value=U,ks.copy(P),ks.x*=-1,ks.y*=-1,ks.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),y.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(ks)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function g(y,v,w,U){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*w,y.scale.value=U*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function _(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,w){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===$n&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function A(y,v){const w=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function a2(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(w,U){const P=U.program;r.uniformBlockBinding(w,P)}function m(w,U){let P=u[w.id];P===void 0&&(T(w),P=_(w),u[w.id]=P,w.addEventListener("dispose",y));const F=U.program;r.updateUBOMapping(w,F);const N=e.render.frame;f[w.id]!==N&&(S(w),f[w.id]=N)}function _(w){const U=p();w.__bindingPointIndex=U;const P=o.createBuffer(),F=w.__size,N=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,F,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,P),P}function p(){for(let w=0;w<d;w++)if(h.indexOf(w)===-1)return h.push(w),w;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(w){const U=u[w.id],P=w.uniforms,F=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let N=0,z=P.length;N<z;N++){const X=Array.isArray(P[N])?P[N]:[P[N]];for(let D=0,R=X.length;D<R;D++){const V=X[D];if(M(V,N,D,F)===!0){const Z=V.__offset,st=Array.isArray(V.value)?V.value:[V.value];let ft=0;for(let ut=0;ut<st.length;ut++){const q=st[ut],ot=A(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Z+ft,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,ft),ft+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(w,U,P,F){const N=w.value,z=U+"_"+P;if(F[z]===void 0)return typeof N=="number"||typeof N=="boolean"?F[z]=N:F[z]=N.clone(),!0;{const X=F[z];if(typeof N=="number"||typeof N=="boolean"){if(X!==N)return F[z]=N,!0}else if(X.equals(N)===!1)return X.copy(N),!0}return!1}function T(w){const U=w.uniforms;let P=0;const F=16;for(let z=0,X=U.length;z<X;z++){const D=Array.isArray(U[z])?U[z]:[U[z]];for(let R=0,V=D.length;R<V;R++){const Z=D[R],st=Array.isArray(Z.value)?Z.value:[Z.value];for(let ft=0,ut=st.length;ft<ut;ft++){const q=st[ft],ot=A(q),Q=P%F,gt=Q%ot.boundary,_t=Q+gt;P+=gt,_t!==0&&F-_t<ot.storage&&(P+=F-_t),Z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=P,P+=ot.storage}}}const N=P%F;return N>0&&(P+=F-N),w.__size=P,w.__cache={},this}function A(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):fe("WebGLRenderer: Unsupported uniform value type.",w),U}function y(w){const U=w.target;U.removeEventListener("dispose",y);const P=h.indexOf(U.__bindingPointIndex);h.splice(P,1),o.deleteBuffer(u[U.id]),delete u[U.id],delete f[U.id]}function v(){for(const w in u)o.deleteBuffer(u[w]);h=[],u={},f={}}return{bind:g,update:m,dispose:v}}const s2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let ya=null;function r2(){return ya===null&&(ya=new sE(s2,32,32,Fp,lo),ya.minFilter=Ti,ya.magFilter=Ti,ya.wrapS=Ea,ya.wrapT=Ea,ya.generateMipmaps=!1,ya.needsUpdate=!0),ya}class o2{constructor(e={}){const{canvas:i=Db(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Set([Gp,Hp,Bp]),A=new Set([Ji,Zs,pl,ml,zp,Ip]),y=new Uint32Array(4),v=new Int32Array(4);let w=null,U=null;const P=[],F=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let z=!1;this._outputColorSpace=bi;let X=0,D=0,R=null,V=-1,Z=null;const st=new sn,ft=new sn;let ut=null;const q=new Ce(0);let ot=0,Q=i.width,gt=i.height,_t=1,Yt=null,he=null;const Te=new sn(0,0,Q,gt),I=new sn(0,0,Q,gt);let ht=!1;const $=new kp;let nt=!1,yt=!1;const Pt=new rn,At=new at,Mt=new sn,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Xe(){return R===null?_t:1}let H=r;function le(C,j){return i.getContext(C,j)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Op}`),i.addEventListener("webglcontextlost",bt,!1),i.addEventListener("webglcontextrestored",xt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),H===null){const j="webgl2";if(H=le(j,C),H===null)throw le(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Jt,te,Bt,Be,qt,se,L,E,et,mt,vt,ct,Vt,Nt,Kt,Wt,St,Rt,ee,$t,Ft,re,B,Lt;function Ct(){Jt=new mT(H),Jt.init(),re=new QA(H,Jt),te=new rT(H,Jt,e,re),Bt=new ZA(H,Jt),te.reversedDepthBuffer&&S&&Bt.buffers.depth.setReversed(!0),Be=new _T(H),qt=new zA,se=new KA(H,Jt,Bt,qt,te,re,Be),L=new lT(N),E=new pT(N),et=new ME(H),B=new aT(H,et),mt=new xT(H,et,Be,B),vt=new ST(H,mt,et,Be),ee=new vT(H,te,se),Wt=new oT(qt),ct=new PA(N,L,E,Jt,te,B,Wt),Vt=new i2(N,qt),Nt=new BA,Kt=new kA(Jt),Rt=new iT(N,L,E,Bt,vt,M,g),St=new WA(N,vt,te),Lt=new a2(H,Be,te,Bt),$t=new sT(H,Jt,Be),Ft=new gT(H,Jt,Be),Be.programs=ct.programs,N.capabilities=te,N.extensions=Jt,N.properties=qt,N.renderLists=Nt,N.shadowMap=St,N.state=Bt,N.info=Be}Ct();const wt=new e2(N,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(C){C!==void 0&&(_t=C,this.setSize(Q,gt,!1))},this.getSize=function(C){return C.set(Q,gt)},this.setSize=function(C,j,rt=!0){if(wt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,gt=j,i.width=Math.floor(C*_t),i.height=Math.floor(j*_t),rt===!0&&(i.style.width=C+"px",i.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Q*_t,gt*_t).floor()},this.setDrawingBufferSize=function(C,j,rt){Q=C,gt=j,_t=rt,i.width=Math.floor(C*rt),i.height=Math.floor(j*rt),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,j,rt,lt){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,j,rt,lt),Bt.viewport(st.copy(Te).multiplyScalar(_t).round())},this.getScissor=function(C){return C.copy(I)},this.setScissor=function(C,j,rt,lt){C.isVector4?I.set(C.x,C.y,C.z,C.w):I.set(C,j,rt,lt),Bt.scissor(ft.copy(I).multiplyScalar(_t).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){Bt.setScissorTest(ht=C)},this.setOpaqueSort=function(C){Yt=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,rt=!0){let lt=0;if(C){let K=!1;if(R!==null){const Et=R.texture.format;K=T.has(Et)}if(K){const Et=R.texture.type,Tt=A.has(Et),Ot=Rt.getClearColor(),It=Rt.getClearAlpha(),ne=Ot.r,ae=Ot.g,Qt=Ot.b;Tt?(y[0]=ne,y[1]=ae,y[2]=Qt,y[3]=It,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=ne,v[1]=ae,v[2]=Qt,v[3]=It,H.clearBufferiv(H.COLOR,0,v))}else lt|=H.COLOR_BUFFER_BIT}j&&(lt|=H.DEPTH_BUFFER_BIT),rt&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",bt,!1),i.removeEventListener("webglcontextrestored",xt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Rt.dispose(),Nt.dispose(),Kt.dispose(),qt.dispose(),L.dispose(),E.dispose(),vt.dispose(),B.dispose(),Lt.dispose(),ct.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ml),wt.removeEventListener("sessionend",bl),ta.stop()};function bt(C){C.preventDefault(),x_("WebGLRenderer: Context Lost."),z=!0}function xt(){x_("WebGLRenderer: Context Restored."),z=!1;const C=Be.autoReset,j=St.enabled,rt=St.autoUpdate,lt=St.needsUpdate,K=St.type;Ct(),Be.autoReset=C,St.enabled=j,St.autoUpdate=rt,St.needsUpdate=lt,St.type=K}function Xt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const j=C.target;j.removeEventListener("dispose",ue),We(j)}function We(C){De(C),qt.remove(C)}function De(C){const j=qt.get(C).programs;j!==void 0&&(j.forEach(function(rt){ct.releaseProgram(rt)}),C.isShaderMaterial&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,rt,lt,K,Et){j===null&&(j=Gt);const Tt=K.isMesh&&K.matrixWorld.determinant()<0,Ot=Tl(C,j,rt,lt,K);Bt.setMaterial(lt,Tt);let It=rt.index,ne=1;if(lt.wireframe===!0){if(It=mt.getWireframeAttribute(rt),It===void 0)return;ne=2}const ae=rt.drawRange,Qt=rt.attributes.position;let ve=ae.start*ne,Ue=(ae.start+ae.count)*ne;Et!==null&&(ve=Math.max(ve,Et.start*ne),Ue=Math.min(Ue,(Et.start+Et.count)*ne)),It!==null?(ve=Math.max(ve,0),Ue=Math.min(Ue,It.count)):Qt!=null&&(ve=Math.max(ve,0),Ue=Math.min(Ue,Qt.count));const je=Ue-ve;if(je<0||je===1/0)return;B.setup(K,lt,Ot,rt,It);let Ze,we=$t;if(It!==null&&(Ze=et.get(It),we=Ft,we.setIndex(Ze)),K.isMesh)lt.wireframe===!0?(Bt.setLineWidth(lt.wireframeLinewidth*Xe()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if(K.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),Bt.setLineWidth(jt*Xe()),K.isLineSegments?we.setMode(H.LINES):K.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else K.isPoints?we.setMode(H.POINTS):K.isSprite&&we.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)_l("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))we.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,Fe=K._multiDrawCounts,Se=K._multiDrawCount,Le=It?et.get(It).bytesPerElement:1,ea=qt.get(lt).currentProgram.getUniforms();for(let On=0;On<Se;On++)ea.setValue(H,"_gl_DrawID",On),we.render(jt[On]/Le,Fe[On])}else if(K.isInstancedMesh)we.renderInstances(ve,je,K.count);else if(rt.isInstancedBufferGeometry){const jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Fe=Math.min(rt.instanceCount,jt);we.renderInstances(ve,je,Fe)}else we.render(ve,je)};function $e(C,j,rt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,Ii(C,j,rt),C.side=ps,C.needsUpdate=!0,Ii(C,j,rt),C.side=ba):Ii(C,j,rt)}this.compile=function(C,j,rt=null){rt===null&&(rt=C),U=Kt.get(rt),U.init(j),F.push(U),rt.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),C!==rt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),U.setupLights();const lt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let Tt=0;Tt<Et.length;Tt++){const Ot=Et[Tt];$e(Ot,rt,K),lt.add(Ot)}else $e(Et,rt,K),lt.add(Et)}),U=F.pop(),lt},this.compileAsync=function(C,j,rt=null){const lt=this.compile(C,j,rt);return new Promise(K=>{function Et(){if(lt.forEach(function(Tt){qt.get(Tt).currentProgram.isReady()&&lt.delete(Tt)}),lt.size===0){K(C);return}setTimeout(Et,10)}Jt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let cn=null;function Bn(C){cn&&cn(C)}function Ml(){ta.stop()}function bl(){ta.start()}const ta=new Hv;ta.setAnimationLoop(Bn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(C){cn=C,wt.setAnimationLoop(C),C===null?ta.stop():ta.start()},wt.addEventListener("sessionstart",Ml),wt.addEventListener("sessionend",bl),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(j),j=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,j,R),U=Kt.get(C,F.length),U.init(j),F.push(U),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(Pt,Ki,j.reversedDepth),yt=this.localClippingEnabled,nt=Wt.init(this.clippingPlanes,yt),w=Nt.get(C,P.length),w.init(),P.push(w),wt.enabled===!0&&wt.isPresenting===!0){const Et=N.xr.getDepthSensingMesh();Et!==null&&Da(Et,j,-1/0,N.sortObjects)}Da(C,j,0,N.sortObjects),w.finish(),N.sortObjects===!0&&w.sort(Yt,he),oe=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,oe&&Rt.addToRenderList(w,C),this.info.render.frame++,nt===!0&&Wt.beginShadows();const rt=U.state.shadowsArray;St.render(rt,C,j),nt===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=w.opaque,K=w.transmissive;if(U.setupLights(),j.isArrayCamera){const Et=j.cameras;if(K.length>0)for(let Tt=0,Ot=Et.length;Tt<Ot;Tt++){const It=Et[Tt];xs(lt,K,C,It)}oe&&Rt.render(C);for(let Tt=0,Ot=Et.length;Tt<Ot;Tt++){const It=Et[Tt];ms(w,C,It,It.viewport)}}else K.length>0&&xs(lt,K,C,j),oe&&Rt.render(C),ms(w,C,j);R!==null&&D===0&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(N,C,j),B.resetDefaultState(),V=-1,Z=null,F.pop(),F.length>0?(U=F[F.length-1],nt===!0&&Wt.setGlobalState(N.clippingPlanes,U.state.camera)):U=null,P.pop(),P.length>0?w=P[P.length-1]:w=null};function Da(C,j,rt,lt){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)U.pushLight(C),C.castShadow&&U.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){lt&&Mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const Tt=vt.update(C),Ot=C.material;Ot.visible&&w.push(C,Tt,Ot,rt,Mt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const Tt=vt.update(C),Ot=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Mt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ot)){const It=Tt.groups;for(let ne=0,ae=It.length;ne<ae;ne++){const Qt=It[ne],ve=Ot[Qt.materialIndex];ve&&ve.visible&&w.push(C,Tt,ve,rt,Mt.z,Qt)}}else Ot.visible&&w.push(C,Tt,Ot,rt,Mt.z,null)}}const Et=C.children;for(let Tt=0,Ot=Et.length;Tt<Ot;Tt++)Da(Et[Tt],j,rt,lt)}function ms(C,j,rt,lt){const{opaque:K,transmissive:Et,transparent:Tt}=C;U.setupLightsView(rt),nt===!0&&Wt.setGlobalState(N.clippingPlanes,rt),lt&&Bt.viewport(st.copy(lt)),K.length>0&&hi(K,j,rt),Et.length>0&&hi(Et,j,rt),Tt.length>0&&hi(Tt,j,rt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function xs(C,j,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[lt.id]===void 0&&(U.state.transmissionRenderTarget[lt.id]=new Qs(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?lo:Ji,minFilter:Ws,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Et=U.state.transmissionRenderTarget[lt.id],Tt=lt.viewport||st;Et.setSize(Tt.z*N.transmissionResolutionScale,Tt.w*N.transmissionResolutionScale);const Ot=N.getRenderTarget(),It=N.getActiveCubeFace(),ne=N.getActiveMipmapLevel();N.setRenderTarget(Et),N.getClearColor(q),ot=N.getClearAlpha(),ot<1&&N.setClearColor(16777215,.5),N.clear(),oe&&Rt.render(rt);const ae=N.toneMapping;N.toneMapping=ds;const Qt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),U.setupLightsView(lt),nt===!0&&Wt.setGlobalState(N.clippingPlanes,lt),hi(C,rt,lt),se.updateMultisampleRenderTarget(Et),se.updateRenderTargetMipmap(Et),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ue=0,je=j.length;Ue<je;Ue++){const Ze=j[Ue],{object:we,geometry:jt,material:Fe,group:Se}=Ze;if(Fe.side===ba&&we.layers.test(lt.layers)){const Le=Fe.side;Fe.side=$n,Fe.needsUpdate=!0,gs(we,rt,lt,jt,Fe,Se),Fe.side=Le,Fe.needsUpdate=!0,ve=!0}}ve===!0&&(se.updateMultisampleRenderTarget(Et),se.updateRenderTargetMipmap(Et))}N.setRenderTarget(Ot,It,ne),N.setClearColor(q,ot),Qt!==void 0&&(lt.viewport=Qt),N.toneMapping=ae}function hi(C,j,rt){const lt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Et=C.length;K<Et;K++){const Tt=C[K],{object:Ot,geometry:It,group:ne}=Tt;let ae=Tt.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Ot.layers.test(rt.layers)&&gs(Ot,j,rt,It,ae,ne)}}function gs(C,j,rt,lt,K,Et){C.onBeforeRender(N,j,rt,lt,K,Et),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(N,j,rt,lt,C,Et),K.transparent===!0&&K.side===ba&&K.forceSinglePass===!1?(K.side=$n,K.needsUpdate=!0,N.renderBufferDirect(rt,j,lt,K,C,Et),K.side=ps,K.needsUpdate=!0,N.renderBufferDirect(rt,j,lt,K,C,Et),K.side=ba):N.renderBufferDirect(rt,j,lt,K,C,Et),C.onAfterRender(N,j,rt,lt,K,Et)}function Ii(C,j,rt){j.isScene!==!0&&(j=Gt);const lt=qt.get(C),K=U.state.lights,Et=U.state.shadowsArray,Tt=K.state.version,Ot=ct.getParameters(C,K.state,Et,j,rt),It=ct.getProgramCacheKey(Ot);let ne=lt.programs;lt.environment=C.isMeshStandardMaterial?j.environment:null,lt.fog=j.fog,lt.envMap=(C.isMeshStandardMaterial?E:L).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",ue),ne=new Map,lt.programs=ne);let ae=ne.get(It);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===Tt)return El(C,Ot),ae}else Ot.uniforms=ct.getUniforms(C),C.onBeforeCompile(Ot,N),ae=ct.acquireProgram(Ot,It),ne.set(It,ae),lt.uniforms=Ot.uniforms;const Qt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=Wt.uniform),El(C,Ot),lt.needsLights=_s(C),lt.lightsStateVersion=Tt,lt.needsLights&&(Qt.ambientLightColor.value=K.state.ambient,Qt.lightProbe.value=K.state.probe,Qt.directionalLights.value=K.state.directional,Qt.directionalLightShadows.value=K.state.directionalShadow,Qt.spotLights.value=K.state.spot,Qt.spotLightShadows.value=K.state.spotShadow,Qt.rectAreaLights.value=K.state.rectArea,Qt.ltc_1.value=K.state.rectAreaLTC1,Qt.ltc_2.value=K.state.rectAreaLTC2,Qt.pointLights.value=K.state.point,Qt.pointLightShadows.value=K.state.pointShadow,Qt.hemisphereLights.value=K.state.hemi,Qt.directionalShadowMap.value=K.state.directionalShadowMap,Qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qt.spotShadowMap.value=K.state.spotShadowMap,Qt.spotLightMatrix.value=K.state.spotLightMatrix,Qt.spotLightMap.value=K.state.spotLightMap,Qt.pointShadowMap.value=K.state.pointShadowMap,Qt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function ho(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=Mc.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function El(C,j){const rt=qt.get(C);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Tl(C,j,rt,lt,K){j.isScene!==!0&&(j=Gt),se.resetTextureUnits();const Et=j.fog,Tt=lt.isMeshStandardMaterial?j.environment:null,Ot=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ro,It=(lt.isMeshStandardMaterial?E:L).get(lt.envMap||Tt),ne=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!rt.morphAttributes.position,ve=!!rt.morphAttributes.normal,Ue=!!rt.morphAttributes.color;let je=ds;lt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(je=N.toneMapping);const Ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,we=Ze!==void 0?Ze.length:0,jt=qt.get(lt),Fe=U.state.lights;if(nt===!0&&(yt===!0||C!==Z)){const yn=C===Z&&lt.id===V;Wt.setState(lt,C,yn)}let Se=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Fe.state.version||jt.outputColorSpace!==Ot||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==It||lt.fog===!0&&jt.fog!==Et||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Wt.numPlanes||jt.numIntersection!==Wt.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==ve||jt.morphColors!==Ue||jt.toneMapping!==je||jt.morphTargetsCount!==we)&&(Se=!0):(Se=!0,jt.__version=lt.version);let Le=jt.currentProgram;Se===!0&&(Le=Ii(lt,j,K));let ea=!1,On=!1,Ua=!1;const Pe=Le.getUniforms(),on=jt.uniforms;if(Bt.useProgram(Le.program)&&(ea=!0,On=!0,Ua=!0),lt.id!==V&&(V=lt.id,On=!0),ea||Z!==C){Bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",C.projectionMatrix),Pe.setValue(H,"viewMatrix",C.matrixWorldInverse);const Rn=Pe.map.cameraPosition;Rn!==void 0&&Rn.setValue(H,At.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,On=!0,Ua=!0)}if(K.isSkinnedMesh){Pe.setOptional(H,K,"bindMatrix"),Pe.setOptional(H,K,"bindMatrixInverse");const yn=K.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Pe.setValue(H,"boneTexture",yn.boneTexture,se))}K.isBatchedMesh&&(Pe.setOptional(H,K,"batchingTexture"),Pe.setValue(H,"batchingTexture",K._matricesTexture,se),Pe.setOptional(H,K,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",K._indirectTexture,se),Pe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",K._colorsTexture,se));const Yn=rt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ee.update(K,rt,Le),(On||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Pe.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=r2()),On&&(Pe.setValue(H,"toneMappingExposure",N.toneMappingExposure),jt.needsLights&&po(on,Ua),Et&&lt.fog===!0&&Vt.refreshFogUniforms(on,Et),Vt.refreshMaterialUniforms(on,lt,_t,gt,U.state.transmissionRenderTarget[C.id]),Mc.upload(H,ho(jt),on,se)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Mc.upload(H,ho(jt),on,se),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(H,"center",K.center),Pe.setValue(H,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(H,"normalMatrix",K.normalMatrix),Pe.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const yn=lt.uniformsGroups;for(let Rn=0,mo=yn.length;Rn<mo;Rn++){const ge=yn[Rn];Lt.update(ge,Le),Lt.bind(ge,Le)}}return Le}function po(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function _s(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,j,rt){const lt=qt.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=j,qt.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const rt=qt.get(C);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const Oc=H.createFramebuffer();this.setRenderTarget=function(C,j=0,rt=0){R=C,X=j,D=rt;let lt=!0,K=null,Et=!1,Tt=!1;if(C){const It=qt.get(C);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(It.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(It.__hasExternalTextures)se.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Qt=C.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(C.width!==Qt.image.width||C.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}const ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Tt=!0);const ae=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[j])?K=ae[j][rt]:K=ae[j],Et=!0):C.samples>0&&se.useMultisampledRTT(C)===!1?K=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?K=ae[rt]:K=ae,st.copy(C.viewport),ft.copy(C.scissor),ut=C.scissorTest}else st.copy(Te).multiplyScalar(_t).floor(),ft.copy(I).multiplyScalar(_t).floor(),ut=ht;if(rt!==0&&(K=Oc),Bt.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Bt.drawBuffers(C,K),Bt.viewport(st),Bt.scissor(ft),Bt.setScissorTest(ut),Et){const It=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,It.__webglTexture,rt)}else if(Tt){const It=j;for(let ne=0;ne<C.textures.length;ne++){const ae=qt.get(C.textures[ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ne,ae.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){const It=qt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,rt)}V=-1},this.readRenderTargetPixels=function(C,j,rt,lt,K,Et,Tt,Ot=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){Bt.bindFramebuffer(H.FRAMEBUFFER,It);try{const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Qt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),Et))}finally{const ne=R!==null?qt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,j,rt,lt,K,Et,Tt,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It)if(j>=0&&j<=C.width-lt&&rt>=0&&rt<=C.height-K){Bt.bindFramebuffer(H.FRAMEBUFFER,It);const ne=C.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,Et.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ot),H.readPixels(j,rt,lt,K,re.convert(ae),re.convert(Qt),0);const Ue=R!==null?qt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,Ue);const je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ub(H,je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Et),H.deleteBuffer(ve),H.deleteSync(je),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,rt=0){const lt=Math.pow(2,-rt),K=Math.floor(C.image.width*lt),Et=Math.floor(C.image.height*lt),Tt=j!==null?j.x:0,Ot=j!==null?j.y:0;se.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,rt,0,0,Tt,Ot,K,Et),Bt.unbindTexture()};const Al=H.createFramebuffer(),Rl=H.createFramebuffer();this.copyTextureToTexture=function(C,j,rt=null,lt=null,K=0,Et=null){Et===null&&(K!==0?(_l("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let Tt,Ot,It,ne,ae,Qt,ve,Ue,je;const Ze=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(rt!==null)Tt=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,It=rt.isBox3?rt.max.z-rt.min.z:1,ne=rt.min.x,ae=rt.min.y,Qt=rt.isBox3?rt.min.z:0;else{const Yn=Math.pow(2,-K);Tt=Math.floor(Ze.width*Yn),Ot=Math.floor(Ze.height*Yn),C.isDataArrayTexture?It=Ze.depth:C.isData3DTexture?It=Math.floor(Ze.depth*Yn):It=1,ne=0,ae=0,Qt=0}lt!==null?(ve=lt.x,Ue=lt.y,je=lt.z):(ve=0,Ue=0,je=0);const we=re.convert(j.format),jt=re.convert(j.type);let Fe;j.isData3DTexture?(se.setTexture3D(j,0),Fe=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(se.setTexture2DArray(j,0),Fe=H.TEXTURE_2D_ARRAY):(se.setTexture2D(j,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Se=H.getParameter(H.UNPACK_ROW_LENGTH),Le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ea=H.getParameter(H.UNPACK_SKIP_PIXELS),On=H.getParameter(H.UNPACK_SKIP_ROWS),Ua=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ne),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qt);const Pe=C.isDataArrayTexture||C.isData3DTexture,on=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const Yn=qt.get(C),yn=qt.get(j),Rn=qt.get(Yn.__renderTarget),mo=qt.get(yn.__renderTarget);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let ge=0;ge<It;ge++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,K,Qt+ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,Et,je+ge)),H.blitFramebuffer(ne,ae,Tt,Ot,ve,Ue,Tt,Ot,H.DEPTH_BUFFER_BIT,H.NEAREST);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||qt.has(C)){const Yn=qt.get(C),yn=qt.get(j);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,Al),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rl);for(let Rn=0;Rn<It;Rn++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yn.__webglTexture,K,Qt+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Yn.__webglTexture,K),on?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yn.__webglTexture,Et,je+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yn.__webglTexture,Et),K!==0?H.blitFramebuffer(ne,ae,Tt,Ot,ve,Ue,Tt,Ot,H.COLOR_BUFFER_BIT,H.NEAREST):on?H.copyTexSubImage3D(Fe,Et,ve,Ue,je+Rn,ne,ae,Tt,Ot):H.copyTexSubImage2D(Fe,Et,ve,Ue,ne,ae,Tt,Ot);Bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,Et,ve,Ue,je,Tt,Ot,It,we,jt,Ze.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,Et,ve,Ue,je,Tt,Ot,It,we,Ze.data):H.texSubImage3D(Fe,Et,ve,Ue,je,Tt,Ot,It,we,jt,Ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Et,ve,Ue,Tt,Ot,we,jt,Ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Et,ve,Ue,Ze.width,Ze.height,we,Ze.data):H.texSubImage2D(H.TEXTURE_2D,Et,ve,Ue,Tt,Ot,we,jt,Ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,Se),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ea),H.pixelStorei(H.UNPACK_SKIP_ROWS,On),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ua),Et===0&&j.generateMipmaps&&H.generateMipmap(Fe),Bt.unbindTexture()},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),Bt.unbindTexture()},this.resetState=function(){X=0,D=0,R=null,Bt.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const cv={type:"change"},qp={type:"start"},Yv={type:"end"},xc=new Xp,fv=new cs,l2=Math.cos(70*Lb.DEG2RAD),_n=new at,Jn=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vd=1e-6;class u2 extends SE{constructor(e,i=null){super(e,i),this.state=qe.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Jr.ROTATE,TWO:Jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new Ks,this._lastTargetPosition=new at,this._quat=new Ks().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new F_,this._sphericalDelta=new F_,this._scale=1,this._panOffset=new at,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new at,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f2.bind(this),this._onPointerDown=c2.bind(this),this._onPointerUp=h2.bind(this),this._onContextMenu=v2.bind(this),this._onMouseWheel=m2.bind(this),this._onKeyDown=x2.bind(this),this._onTouchStart=g2.bind(this),this._onTouchMove=_2.bind(this),this._onMouseDown=d2.bind(this),this._onMouseMove=p2.bind(this),this._interceptControlDown=S2.bind(this),this._interceptControlUp=y2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cv),this.update(),this.state=qe.NONE}update(e=null){const i=this.object.position;_n.copy(i).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=Jn:r>Math.PI&&(r-=Jn),u<-Math.PI?u+=Jn:u>Math.PI&&(u-=Jn),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),i.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=_n.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const m=new at(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<l2?this.object.lookAt(this.target):(fv.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(fv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Vd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vd||this._lastTargetPosition.distanceToSquared(this.target)>Vd?(this.dispatchEvent(cv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){_n.setFromMatrixColumn(i,0),_n.multiplyScalar(-e),this._panOffset.add(_n)}_panUp(e,i){this.screenSpacePanning===!0?_n.setFromMatrixColumn(i,1):(_n.setFromMatrixColumn(i,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(e),this._panOffset.add(_n)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;_n.copy(u).sub(this.target);let f=_n.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new de,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function c2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function f2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function h2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yv),this.state=qe.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function d2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=qe.DOLLY;break;case to.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}break;case to.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(qp)}function p2(o){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function m2(o){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(o.preventDefault(),this.dispatchEvent(qp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Yv))}function x2(o){this.enabled!==!1&&this._handleKeyDown(o)}function g2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=qe.TOUCH_ROTATE;break;case Jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case Jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=qe.TOUCH_DOLLY_PAN;break;case Jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(qp)}function _2(o){switch(this._trackPointer(o),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=qe.NONE}}function v2(o){this.enabled!==!1&&o.preventDefault()}function S2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Np=()=>{};function qv(){Np(),Np=()=>{}}function M2(o,e,i){qv();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},u=new aE;u.background=new Ce(3423568);const f=new Ei(42,9/16,.1,100);let h;try{h=new o2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new u2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,u.add(new pE(16777215,6713472,2.1));const g=new gE(16777215,2);g.position.set(4,7,5),u.add(g);const m=(v,w,U,P,F,N=u)=>{const z=new Ca(v,new fE({color:w}));return z.position.set(U,P,F),N.add(z),z};m(new yl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,u.add(new vE(20,20,8884643,6712957));function _(v){const w=new hl;u.add(w),m(new Cc(.25,.65,4,8),v,0,1.03,0,w),m(new Yp(.24,16,12),v,0,1.72,0,w);for(const U of[-.14,.14])m(new Cc(.095,.48,4,8),v,U,.37,0,w);return m(new co(.12,.09,.1),2435382,0,1.72,.22,w),w}const p=_(8829413),S=_(14984842);m(new wc(.65,.65,.1,32),9205348,0,.85,0),m(new wc(.08,.12,.8,16),7234397,0,.4,0);function M(v=!0){if(p.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),p.lookAt(S.position.x,0,S.position.z),S.lookAt(p.position.x,0,p.position.z),v){const w=r.angle*Math.PI/180,U=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(w)*U,r.height,Math.cos(w)*U),d.target.set(0,1,0),d.update()}}M();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[v,w,U,P,F]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const N=document.createElement("label");N.textContent=w+" ";const z=document.createElement("span");z.textContent=r[v],N.append(z);const X=document.createElement("input");X.type="range",X.min=U,X.max=P,X.step=F,X.value=r[v],X.addEventListener("input",()=>{r[v]=Number(X.value),z.textContent=X.value,M(!["a","az","b","bz"].includes(v)),i()}),N.append(X),T.append(N)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(u,f)}y(),Np=()=>{cancelAnimationFrame(A),d.dispose(),u.traverse(v=>{v.geometry?.dispose(),v.material&&v.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const b2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function E2({shot:o,onSave:e,identity:i}){const r=js.useRef(null),u=js.useRef({shot:o,onSave:e});return u.current={shot:o,onSave:e},js.useEffect(()=>{const f=structuredClone(u.current.shot);return M2(r.current,f,()=>{f.blocking&&u.current.onSave({...f.blocking})}),qv},[i,o.camera]),Dt.createElement("div",{className:"panel"},Dt.createElement("div",{className:"row"},Dt.createElement("h2",null,"Previz Monitor"),Dt.createElement("small",null,"9:16 · ",o.camera)),Dt.createElement("div",{className:"preview"},Dt.createElement("div",{ref:r,style:{lineHeight:0}})),Dt.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function T2(){const{project:o,ei:e,si:i,hi:r,edit:u,select:f}=VM(),[h,d]=js.useState("Previz"),[g,m]=js.useState(!0),[_,p]=js.useState(!0),S=o.episodes[e],M=S.scenes[i],T=M.shots[r],A=w=>u(U=>Object.assign(U.episodes[e].scenes[i].shots[r],w));function y(w){const U=prompt("Name")?.trim();U&&(u(P=>{const F=P.episodes[e],N=F.scenes[i];w==="episode"&&P.episodes.push({name:U,script:"",scenes:[{name:"SC01",shots:[$r()]}]}),w==="scene"&&F.scenes.push({name:U,shots:[$r()]}),w==="shot"&&N.shots.push($r(U)),w==="asset"&&P.assets.push({name:U,type:"Asset"})}),w==="episode"&&f(o.episodes.length,0,0),w==="scene"&&f(e,S.scenes.length,0),w==="shot"&&f(e,i,M.shots.length))}function v(){const w=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),U=document.createElement("a");U.href=w,U.download="jkai020-project.json",U.click(),setTimeout(()=>URL.revokeObjectURL(w),1e3)}return Dt.createElement(Dt.Fragment,null,Dt.createElement("header",null,Dt.createElement("div",null,Dt.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!g)},"☰"),Dt.createElement("strong",null,"JKAI020"),Dt.createElement("small",null,"AI Animation Studio")),Dt.createElement("div",null,Dt.createElement("span",{className:"status"},"REACT PREVIEW")," ",Dt.createElement("button",{onClick:()=>p(!_)},"Inspector"))),Dt.createElement("div",{className:"layout "+(g?"":"no-left ")+(_?"":"no-right")},g&&Dt.createElement("aside",{className:"left"},Dt.createElement("h2",null,"Production"),Dt.createElement("label",null,"Series",Dt.createElement("input",{value:o.series,onChange:w=>u(U=>{U.series=w.target.value})})),Dt.createElement("div",{className:"tree"},Dt.createElement("h3",null,"Episodes"),o.episodes.map((w,U)=>Dt.createElement("button",{key:U,className:e===U?"active":"",onClick:()=>f(U,0,0)},w.name)),Dt.createElement("button",{onClick:()=>y("episode")},"＋ Episode"),Dt.createElement("h3",null,"Scenes"),S.scenes.map((w,U)=>Dt.createElement("button",{key:U,className:"scene "+(i===U?"active":""),onClick:()=>f(e,U,0)},w.name)),Dt.createElement("button",{onClick:()=>y("scene")},"＋ Scene"),Dt.createElement("h3",null,"Shots"),M.shots.map((w,U)=>Dt.createElement("button",{key:U,className:"shot "+(r===U?"active":""),onClick:()=>f(e,i,U)},w.name)),Dt.createElement("button",{onClick:()=>y("shot")},"＋ Shot"))),Dt.createElement("main",null,Dt.createElement("div",{className:"muted"},o.series," / ",S.name," / ",M.name),Dt.createElement("h1",null,T.name),Dt.createElement("nav",null,b2.map(w=>Dt.createElement("button",{key:w,className:h===w?"active":"",onClick:()=>d(w)},w))),h==="Story"?Dt.createElement("div",{className:"panel"},Dt.createElement("h2",null,"Episode Script"),Dt.createElement("textarea",{style:{minHeight:280},value:S.script,onChange:w=>u(U=>{U.episodes[e].script=w.target.value})})):h==="Assets"?Dt.createElement("div",{className:"panel"},Dt.createElement("div",{className:"row"},Dt.createElement("h2",null,"Asset Library"),Dt.createElement("button",{onClick:()=>y("asset")},"＋ Asset")),Dt.createElement("div",{className:"cards"},o.assets.map((w,U)=>Dt.createElement("div",{className:"card",key:U},Dt.createElement("small",null,w.type),Dt.createElement("p",null,w.name))))):h==="Previz"?Dt.createElement(Dt.Fragment,null,Dt.createElement(E2,{shot:T,identity:e+"/"+i+"/"+r,onSave:w=>A({blocking:w})}),Dt.createElement("div",{className:"panel"},Dt.createElement("div",{className:"row"},Dt.createElement("h2",null,"Scene Timeline"),Dt.createElement("small",null,M.shots.reduce((w,U)=>w+U.duration,0)," sec")),Dt.createElement("div",{className:"timeline"},M.shots.map((w,U)=>Dt.createElement("button",{key:U,className:r===U?"active":"",onClick:()=>f(e,i,U)},w.name,Dt.createElement("small",null,w.duration," sec")))))):Dt.createElement("div",{className:"panel"},Dt.createElement("h2",null,h," Studio"),Dt.createElement("p",{className:"notice"},"연동 예정"))),_&&Dt.createElement("aside",{className:"right"},Dt.createElement("h2",null,"Shot Inspector"),Dt.createElement("label",null,"Shot name",Dt.createElement("input",{value:T.name,onChange:w=>A({name:w.target.value})})),Dt.createElement("label",null,"Duration (sec)",Dt.createElement("input",{type:"number",min:1,max:300,value:T.duration,onChange:w=>A({duration:Math.max(1,Math.min(300,Number(w.target.value)||1))})})),Dt.createElement("label",null,"Camera",Dt.createElement("select",{value:T.camera,onChange:w=>A({camera:w.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(w=>Dt.createElement("option",{key:w},w)))),Dt.createElement("label",null,"Direction",Dt.createElement("textarea",{value:T.direction,onChange:w=>A({direction:w.target.value})})),Dt.createElement("label",null,"Status",Dt.createElement("select",{value:T.status,onChange:w=>A({status:w.target.value})},["Draft","Review","Approved"].map(w=>Dt.createElement("option",{key:w},w)))),Dt.createElement("h3",null,"Storage"),Dt.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),Dt.createElement("button",{onClick:v},"Export project JSON"))))}PM.createRoot(document.getElementById("root")).render(Dt.createElement(T2,null));
