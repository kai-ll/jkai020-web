(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function zb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},he={};var s_;function Ib(){if(s_)return he;s_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(z){return z===null||typeof z!="object"?null:(z=b&&z[b]||z["@@iterator"],typeof z=="function"?z:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,_={};function U(z,$,Y){this.props=z,this.context=$,this.refs=_,this.updater=Y||A}U.prototype.isReactComponent={},U.prototype.setState=function(z,$){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,$,"setState")},U.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function N(){}N.prototype=U.prototype;function D(z,$,Y){this.props=z,this.context=$,this.refs=_,this.updater=Y||A}var O=D.prototype=new N;O.constructor=D,y(O,U.prototype),O.isPureReactComponent=!0;var L=Array.isArray;function I(){}var X={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(z,$,Y){var Q=Y.ref;return{$$typeof:o,type:z,key:$,ref:Q!==void 0?Q:null,props:Y}}function F(z,$){return R(z.type,$,z.props)}function Z(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function ot(z){var $={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Y){return $[Y]})}var dt=/\/+/g;function ut(z,$){return typeof z=="object"&&z!==null&&z.key!=null?ot(""+z.key):$.toString(36)}function q(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(I,I):(z.status="pending",z.then(function($){z.status==="pending"&&(z.status="fulfilled",z.value=$)},function($){z.status==="pending"&&(z.status="rejected",z.reason=$)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function lt(z,$,Y,Q,St){var wt=typeof z;(wt==="undefined"||wt==="boolean")&&(z=null);var At=!1;if(z===null)At=!0;else switch(wt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(z.$$typeof){case o:case e:At=!0;break;case v:return At=z._init,lt(At(z._payload),$,Y,Q,St)}}if(At)return St=St(z),At=Q===""?"."+ut(z,0):Q,L(St)?(Y="",At!=null&&(Y=At.replace(dt,"$&/")+"/"),lt(St,$,Y,"",function(ae){return ae})):St!=null&&(Z(St)&&(St=F(St,Y+(St.key==null||z&&z.key===St.key?"":(""+St.key).replace(dt,"$&/")+"/")+At)),$.push(St)),1;At=0;var Mt=Q===""?".":Q+":";if(L(z))for(var Pt=0;Pt<z.length;Pt++)Q=z[Pt],wt=Mt+ut(Q,Pt),At+=lt(Q,$,Y,wt,St);else if(Pt=T(z),typeof Pt=="function")for(z=Pt.call(z),Pt=0;!(Q=z.next()).done;)Q=Q.value,wt=Mt+ut(Q,Pt++),At+=lt(Q,$,Y,wt,St);else if(wt==="object"){if(typeof z.then=="function")return lt(q(z),$,Y,Q,St);throw $=String(z),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return At}function J(z,$,Y){if(z==null)return z;var Q=[],St=0;return lt(z,Q,"","",function(wt){return $.call(Y,wt,St++)}),Q}function _t(z){if(z._status===-1){var $=z._result,Y=$();Y.then(function(Q){(z._status===0||z._status===-1)&&(z._status=1,z._result=Q,Y.status===void 0&&(Y.status="fulfilled",Y.value=Q))},function(Q){(z._status===0||z._status===-1)&&(z._status=2,z._result=Q,Y.status===void 0&&(Y.status="rejected",Y.reason=Q))}),z._status===-1&&(z._status=0,z._result=Y)}if(z._status===1)return z._result.default;throw z._result}var vt=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)};function Xt(z){var $=X.T,Y={};Y.types=$!==null?$.types:null,X.T=Y;try{var Q=z(),St=X.S;St!==null&&St(Y,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(I,vt)}catch(wt){vt(wt)}finally{$!==null&&Y.types!==null&&($.types=Y.types),X.T=$}}function oe(z){var $=X.T;if($!==null){var Y=$.types;Y===null?$.types=[z]:Y.indexOf(z)===-1&&Y.push(z)}else Xt(oe.bind(null,z))}var xt={map:J,forEach:function(z,$,Y){J(z,function(){$.apply(this,arguments)},Y)},count:function(z){var $=0;return J(z,function(){$++}),$},toArray:function(z){return J(z,function($){return $})||[]},only:function(z){if(!Z(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return he.Activity=m,he.Children=xt,he.Component=U,he.Fragment=i,he.Profiler=c,he.PureComponent=D,he.StrictMode=r,he.Suspense=x,he.ViewTransition=S,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,he.__COMPILER_RUNTIME={__proto__:null,c:function(z){return X.H.useMemoCache(z)}},he.addTransitionType=oe,he.cache=function(z){return function(){return z.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(z,$,Y){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Q=y({},z.props),St=z.key;if($!=null)for(wt in $.key!==void 0&&(St=""+$.key),$)!w.call($,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&$.ref===void 0||(Q[wt]=$[wt]);var wt=arguments.length-2;if(wt===1)Q.children=Y;else if(1<wt){for(var At=Array(wt),Mt=0;Mt<wt;Mt++)At[Mt]=arguments[Mt+2];Q.children=At}return R(z.type,St,Q)},he.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:f,_context:z},z},he.createElement=function(z,$,Y){var Q,St={},wt=null;if($!=null)for(Q in $.key!==void 0&&(wt=""+$.key),$)w.call($,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(St[Q]=$[Q]);var At=arguments.length-2;if(At===1)St.children=Y;else if(1<At){for(var Mt=Array(At),Pt=0;Pt<At;Pt++)Mt[Pt]=arguments[Pt+2];St.children=Mt}if(z&&z.defaultProps)for(Q in At=z.defaultProps,At)St[Q]===void 0&&(St[Q]=At[Q]);return R(z,wt,St)},he.createRef=function(){return{current:null}},he.forwardRef=function(z){return{$$typeof:d,render:z}},he.isValidElement=Z,he.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:_t}},he.memo=function(z,$){return{$$typeof:p,type:z,compare:$===void 0?null:$}},he.startTransition=Xt,he.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},he.use=function(z){return X.H.use(z)},he.useActionState=function(z,$,Y){return X.H.useActionState(z,$,Y)},he.useCallback=function(z,$){return X.H.useCallback(z,$)},he.useContext=function(z){return X.H.useContext(z)},he.useDebugValue=function(){},he.useDeferredValue=function(z,$){return X.H.useDeferredValue(z,$)},he.useEffect=function(z,$){return X.H.useEffect(z,$)},he.useEffectEvent=function(z){return X.H.useEffectEvent(z)},he.useId=function(){return X.H.useId()},he.useImperativeHandle=function(z,$,Y){return X.H.useImperativeHandle(z,$,Y)},he.useInsertionEffect=function(z,$){return X.H.useInsertionEffect(z,$)},he.useLayoutEffect=function(z,$){return X.H.useLayoutEffect(z,$)},he.useMemo=function(z,$){return X.H.useMemo(z,$)},he.useOptimistic=function(z,$){return X.H.useOptimistic(z,$)},he.useReducer=function(z,$,Y){return X.H.useReducer(z,$,Y)},he.useRef=function(z){return X.H.useRef(z)},he.useState=function(z){return X.H.useState(z)},he.useSyncExternalStore=function(z,$,Y){return X.H.useSyncExternalStore(z,$,Y)},he.useTransition=function(){return X.H.useTransition()},he.version="19.3.1",he}var r_;function Hp(){return r_||(r_=1,dd.exports=Ib()),dd.exports}var Te=Hp();const nt=zb(Te);var pd={exports:{}},ll={},md={exports:{}},xd={};var o_;function Bb(){return o_||(o_=1,(function(o){function e(q,lt){var J=q.length;q.push(lt);t:for(;0<J;){var _t=J-1>>>1,vt=q[_t];if(0<c(vt,lt))q[_t]=lt,q[J]=vt,J=_t;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var lt=q[0],J=q.pop();if(J!==lt){q[0]=J;t:for(var _t=0,vt=q.length,Xt=vt>>>1;_t<Xt;){var oe=2*(_t+1)-1,xt=q[oe],z=oe+1,$=q[z];if(0>c(xt,J))z<vt&&0>c($,xt)?(q[_t]=$,q[z]=J,_t=z):(q[_t]=xt,q[oe]=J,_t=oe);else if(z<vt&&0>c($,J))q[_t]=$,q[z]=J,_t=z;else break t}}return lt}function c(q,lt){var J=q.sortIndex-lt.sortIndex;return J!==0?J:q.id-lt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],p=[],v=1,m=null,S=3,b=!1,T=!1,A=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var lt=i(p);lt!==null;){if(lt.callback===null)r(p);else if(lt.startTime<=q)r(p),lt.sortIndex=lt.expirationTime,e(x,lt);else break;lt=i(p)}}function O(q){if(A=!1,D(q),!T)if(i(x)!==null)T=!0,L||(L=!0,Z());else{var lt=i(p);lt!==null&&ut(O,lt.startTime-q)}}var L=!1,I=-1,X=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<X)}function F(){if(y=!1,L){var q=o.unstable_now();w=q;var lt=!0;try{t:{T=!1,A&&(A=!1,U(I),I=-1),b=!0;var J=S;try{e:{for(D(q),m=i(x);m!==null&&!(m.expirationTime>q&&R());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,S=m.priorityLevel;var vt=_t(m.expirationTime<=q);if(q=o.unstable_now(),typeof vt=="function"){m.callback=vt,D(q),lt=!0;break e}m===i(x)&&r(x),D(q)}else r(x);m=i(x)}if(m!==null)lt=!0;else{var Xt=i(p);Xt!==null&&ut(O,Xt.startTime-q),lt=!1}}break t}finally{m=null,S=J,b=!1}lt=void 0}}finally{lt?Z():L=!1}}}var Z;if(typeof N=="function")Z=function(){N(F)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,dt=ot.port2;ot.port1.onmessage=F,Z=function(){dt.postMessage(null)}}else Z=function(){_(F,0)};function ut(q,lt){I=_(function(){q(o.unstable_now())},lt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var lt=3;break;default:lt=S}var J=S;S=lt;try{return q()}finally{S=J}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,lt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var J=S;S=q;try{return lt()}finally{S=J}},o.unstable_scheduleCallback=function(q,lt,J){var _t=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?_t+J:_t):J=_t,q){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=J+vt,q={id:v++,callback:lt,priorityLevel:q,startTime:J,expirationTime:vt,sortIndex:-1},J>_t?(q.sortIndex=J,e(p,q),i(x)===null&&q===i(p)&&(A?(U(I),I=-1):A=!0,ut(O,J-_t))):(q.sortIndex=vt,e(x,q),T||b||(T=!0,L||(L=!0,Z()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var lt=S;return function(){var J=S;S=lt;try{return q.apply(this,arguments)}finally{S=J}}}})(xd)),xd}var l_;function Fb(){return l_||(l_=1,md.exports=Bb()),md.exports}var gd={exports:{}},On={};var c_;function Hb(){if(c_)return On;c_=1;var o=Hp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:b==null?null:b===h?h:""+b,children:v,containerInfo:m,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},On.flushSync=function(v){var m=x.T,S=r.p;try{if(x.T=null,r.p=2,v)return v()}finally{x.T=m,r.p=S,r.d.f()}},On.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},On.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},On.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(v,{crossOrigin:b,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},On.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,b=p(S,m.crossOrigin);r.d.L(v,S,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},On.requestFormReset=function(v){r.d.r(v)},On.unstable_batchedUpdates=function(v,m){return v(m)},On.useFormState=function(v,m,S){return x.H.useFormState(v,m,S)},On.useFormStatus=function(){return x.H.useHostTransitionStatus()},On.version="19.3.1",On}var u_;function Gb(){if(u_)return gd.exports;u_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=Hb(),gd.exports}var f_;function Vb(){if(f_)return ll;f_=1;var o=Fb(),e=Hp(),i=Gb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return x(l),t;if(u===s)return x(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,M=l.child;M;){if(M===a){g=!0,a=l,s=u;break}if(M===s){g=!0,s=l,a=u;break}M=M.sibling}if(!g){for(M=u.child;M;){if(M===a){g=!0,a=u,s=l;break}if(M===s){g=!0,s=u,a=l;break}M=M.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,U=null;function N(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(_=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,X=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),lt=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),xt=Symbol.for("react.memo_cache_sentinel"),z=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),Y=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=Y&&t[Y]||t["@@iterator"],typeof t=="function"?t:null)}var St=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===St?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case ot:return"Profiler";case Z:return"StrictMode";case lt:return"Suspense";case J:return"SuspenseList";case Xt:return"Activity";case z:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var At=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae={pending:!1,data:null,method:null,action:null},ke=[],G=-1;function ue(t){return{current:t}}function $t(t){0>G||(t.current=ke[G],ke[G]=null,G--)}function ee(t,n){G++,ke[G]=t.current,t.current=n}var Ht=ue(null),Fe=ue(null),Wt=ue(null),le=ue(null);function P(t,n){switch(ee(Wt,n),ee(Fe,t),ee(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?pg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=pg(n),t=mg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(Ht),ee(Ht,t)}function E(){$t(Ht),$t(Fe),$t(Wt)}function at(t){var n=t.memoizedState;n!==null&&(Fr._currentValue=n.memoizedState,ee(le,t)),n=Ht.current;var a=mg(n,t.type);n!==a&&(ee(Fe,t),ee(Ht,a))}function gt(t){Fe.current===t&&($t(Ht),$t(Fe)),le.current===t&&($t(le),Fr._currentValue=ae)}var bt,ht;function kt(t){if(bt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);bt=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bt+t+ht}var Ot=!1;function Qt(t,n){if(!t||Ot)return"";Ot=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Lt){var k=Lt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Lt){k=Lt}mt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){k=Lt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Lt){if(Lt&&k&&typeof Lt.stack=="string")return[Lt.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],M=u[1];if(g&&M){var B=g.split(`
`),j=M.split(`
`);for(l=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===B.length||l===j.length)for(s=B.length-1,l=j.length-1;1<=s&&0<=l&&B[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(B[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||B[s]!==j[l]){var st=`
`+B[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=l);break}}}finally{Ot=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?kt(a):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==n&&n!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Et(t){try{var n="",a=null;do n+=jt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Dt=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,te=o.unstable_cancelCallback,Gt=o.unstable_shouldYield,ce=o.unstable_requestPaint,H=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,Nt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,qt=o.unstable_IdlePriority,fe=o.log,je=o.unstable_setDisableYieldValue,Ue=null,tn=null;function fn(t){if(typeof fe=="function"&&je(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ue,t)}catch{}}var Fn=Math.clz32?Math.clz32:ia,Cl=Math.log,wl=Math.LN2;function ia(t){return t>>>=0,t===0?32:31-(Cl(t)/wl|0)|0}var Oa=256,vs=262144,Ss=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ys(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var M=s&134217727;return M!==0?(s=M&~u,s!==0?l=di(s):(g&=M,g!==0?l=di(g):a||(a=M&~t,a!==0&&(l=di(a))))):(M=s&~u,M!==0?l=di(M):g!==0?l=di(g):a||(a=s&~t,a!==0&&(l=di(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Hi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function go(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Fn(a),l=1<<s;n|=t[s],a&=~l}return n}function Dl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=Ss;return Ss<<=1,(Ss&62914560)===0&&(Ss=4194304),t}function _o(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function bs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var M=t.entanglements,B=t.expirationTimes,j=t.hiddenUpdates;for(a=g&~a;0<a;){var st=31-Fn(a),mt=1<<st;M[st]=0,B[st]=-1;var k=j[st];if(k!==null)for(j[st]=null,st=0;st<k.length;st++){var it=k[st];it!==null&&(it.lane&=-536870913)}a&=~mt}s!==0&&Nl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Nl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Fn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ll(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Fn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:K(a),(a&(t.suspendedLanes|n))!==0?0:a}function K(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ft(){var t=Pt.p;return t!==0?t:(t=window.event,t===void 0?32:Jg(t.type))}function tt(t,n){var a=Pt.p;try{return Pt.p=t,n()}finally{Pt.p=a}}var Rt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Rt,It="__reactProps$"+Rt,Ft="__reactContainer$"+Rt,ie="__reactEvents$"+Rt,re="__reactListeners$"+Rt,Jt="__reactHandles$"+Rt,Se="__reactResources$"+Rt,Ne="__reactMarker$"+Rt,Ze="__reactLoad$"+Rt;function Ke(t){delete t[Ct],delete t[It],delete t[re],delete t[Jt]}function De(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[Ft]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Ng(t);t!==null;){if(a=t[Ct])return a;t=Ng(t)}return n}t=a,a=t.parentNode}return null}function Zt(t){if(t=t[Ct]||t[Ft]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function He(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ye(t){var n=t[Se];return n||(n=t[Se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(t){t[Ne]=!0}function aa(t){t[Ze]=void 0}var Pn=new Set,Pa={};function ze(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(Pa[t]=n,t=0;t<n.length;t++)Pn.add(n[t])}var Yn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},Cn={};function vo(t){return Dt.call(Cn,t)?!0:Dt.call(bn,t)?!1:Yn.test(t)?Cn[t]=!0:(bn[t]=!0,!1)}var _e=!1;function tm(){var t=_e;return _e=!1,t}function Ol(t,n,a){if(vo(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function em(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=em(t)?"checked":"value";t._valueTracker=nS(t,n,""+t[n])}}function nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=em(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var iS=/[\n"\\]/g;function pi(t){return t.replace(iS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,s,l,u,g,M){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?ku(t,ei(t.value)):ku(t,ei(n)):a!=null?ku(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.name=""+ei(M):t.removeAttribute("name")}function im(t,n,a,s,l,u,g,M){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,M||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=M?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Vu(t)}function ku(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ir(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function am(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function sm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(At(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Vu(t)}function ar(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var aS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||aS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function om(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",_e=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(rm(t,l,s),_e=!0)}else for(var u in n)n.hasOwnProperty(u)&&rm(t,u,n[u])}function qu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return rS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var Yu=null;function Wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var sr=null,rr=null;function lm(t){var n=Zt(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[It]||null;if(!l)throw Error(r(90));Xu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&nm(s)}break t;case"textarea":am(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ir(t,!!a.multiple,n,!1)}}}var ju=!1;function cm(t,n,a){if(ju)return t(n,a);ju=!0;try{var s=t(n);return s}finally{if(ju=!1,(sr!==null||rr!==null)&&(zc(),sr&&(n=sr,t=rr,rr=sr=null,lm(n),t)))for(n=0;n<t.length;n++)lm(t[n])}}function So(t,n){var a=t.stateNode;if(a===null)return null;var s=a[It]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(ra)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Zu=!1}var za=null,Ku=null,Il=null;function um(){if(Il)return Il;var t,n=Ku,a=n.length,s,l="value"in za?za.value:za.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Il=l.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function fm(){return!1}function Hn(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var M in t)t.hasOwnProperty(M)&&(a=t[M],this[M]=a?a(u):u[M]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:fm,this.isPropagationStopped=fm,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=Hn(Ia),bo=I({},Ia,{view:0,detail:0}),oS=Hn(bo),Qu,Ju,Mo,Gl=I({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(Qu=t.screenX-Mo.screenX,Ju=t.screenY-Mo.screenY):Ju=Qu=0,Mo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),hm=Hn(Gl),lS=I({},Gl,{dataTransfer:0}),cS=Hn(lS),uS=I({},bo,{relatedTarget:0}),$u=Hn(uS),fS=I({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),hS=Hn(fS),dS=I({},Ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pS=Hn(dS),mS=I({},Ia,{data:0}),dm=Hn(mS),xS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_S={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=_S[t])?!!n[t]:!1}function tf(){return vS}var SS=I({},bo,{key:function(t){if(t.key){var n=xS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yS=Hn(SS),bS=I({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=Hn(bS),MS=I({},Ia,{submitter:0}),ES=Hn(MS),TS=I({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),AS=Hn(TS),RS=I({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),CS=Hn(RS),wS=I({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),DS=Hn(wS),US=I({},Ia,{newState:0,oldState:0,source:0}),NS=Hn(US),LS=[9,13,27,32],ef=ra&&"CompositionEvent"in window,Eo=null;ra&&"documentMode"in document&&(Eo=document.documentMode);var OS=ra&&"TextEvent"in window&&!Eo,mm=ra&&(!ef||Eo&&8<Eo&&11>=Eo),xm=" ",gm=!1;function _m(t,n){switch(t){case"keyup":return LS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var or=!1;function PS(t,n){switch(t){case"compositionend":return vm(n);case"keypress":return n.which!==32?null:(gm=!0,xm);case"textInput":return t=n.data,t===xm&&gm?null:t;default:return null}}function zS(t,n){if(or)return t==="compositionend"||!ef&&_m(t,n)?(t=um(),Il=Ku=za=null,or=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mm&&n.locale!=="ko"?null:n.data;default:return null}}var IS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!IS[t.type]:n==="textarea"}function ym(t,n,a,s){sr?rr?rr.push(s):rr=[s]:sr=s,n=Vc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var To=null,Ao=null;function BS(t){lg(t,0)}function Vl(t){var n=He(t);if(nm(n))return t}function bm(t,n){if(t==="change")return n}var Mm=!1;if(ra){var nf;if(ra){var af="oninput"in document;if(!af){var Em=document.createElement("div");Em.setAttribute("oninput","return;"),af=typeof Em.oninput=="function"}nf=af}else nf=!1;Mm=nf&&(!document.documentMode||9<document.documentMode)}function Tm(){To&&(To.detachEvent("onpropertychange",Am),Ao=To=null)}function Am(t){if(t.propertyName==="value"&&Vl(Ao)){var n=[];ym(n,Ao,t,Wu(t)),cm(BS,n)}}function FS(t,n,a){t==="focusin"?(Tm(),To=n,Ao=a,To.attachEvent("onpropertychange",Am)):t==="focusout"&&Tm()}function HS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vl(Ao)}function GS(t,n){if(t==="click")return Vl(n)}function VS(t,n){if(t==="input"||t==="change")return Vl(n)}function XS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:XS;function Ro(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Dt.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Rm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Cm(t,n){var a=Rm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Rm(a)}}function wm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?wm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Dm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var kS=ra&&"documentMode"in document&&11>=document.documentMode,lr=null,of=null,Co=null,lf=!1;function Um(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||lr==null||lr!==sf(s)||(s=lr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Co&&Ro(Co,s)||(Co=s,s=Vc(of,"onSelect"),0<s.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=lr)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},cf={},Nm={};ra&&(Nm=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function Es(t){if(cf[t])return cf[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Nm)return cf[t]=n[a];return t}var Lm=Es("animationend"),Om=Es("animationiteration"),Pm=Es("animationstart"),qS=Es("transitionrun"),YS=Es("transitionstart"),WS=Es("transitioncancel"),zm=Es("transitionend"),Im=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Ri(t,n){Im.set(t,n),ze(n,[t])}var jS=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=jS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Bm(t){if(t==null||typeof t=="string")return t;var n=null,a=wr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function la(t,n){return t=Bm(t),n=Bm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],ur=0,ff=0;function kl(){for(var t=ur,n=ff=ur=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var l=mi[n];mi[n++]=null;var u=mi[n];if(mi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&Fm(a,l,u)}}function ql(t,n,a,s){mi[ur++]=t,mi[ur++]=n,mi[ur++]=a,mi[ur++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return ql(t,n,a,s),Yl(t)}function Ts(t,n){return ql(t,null,null,n),Yl(t)}function Fm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Fn(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<Ko)throw Ko=0,Pc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var fr={};function ZS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,s){return new ZS(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Hm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")df(s)&&(g=1);else if(typeof s=="string")g=Mb(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Xt:return t=Wn(31,a,n,l),t.elementType=Xt,t.lanes=u,t;case F:return As(a.children,l,u,n);case Z:g=8,l|=24;break;case ot:return t=Wn(12,a,n,l|2),t.elementType=ot,t.lanes=u,t;case lt:return t=Wn(13,a,n,l),t.elementType=lt,t.lanes=u,t;case J:return t=Wn(19,a,n,l),t.elementType=J,t.lanes=u,t;case oe:case z:return t=l|32,t=Wn(30,a,n,t),t.elementType=z,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:g=10;break t;case dt:g=9;break t;case q:g=11;break t;case _t:g=14;break t;case vt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Wn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function As(t,n,a,s){return t=Wn(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function Gm(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Vm=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var a=Vm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Et(n)},Vm.set(t,n),n)}return{value:t,source:n,stack:Et(n)}}var hr=[],dr=0,jl=null,wo=0,gi=[],_i=0,Ba=null,Vi=1,Xi="";function ua(t,n){hr[dr++]=wo,hr[dr++]=jl,jl=t,wo=n}function Xm(t,n,a){gi[_i++]=Vi,gi[_i++]=Xi,gi[_i++]=Ba,Ba=t;var s=Vi;t=Xi;var l=32-Fn(s)-1;s&=~(1<<l),a+=1;var u=32-Fn(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Vi=1<<32-Fn(n)+l|a<<l|s,Xi=u+t}else Vi=1<<u|a<<l|s,Xi=t}function Zl(t){t.return!==null&&(ua(t,1),Xm(t,1,0))}function xf(t){for(;t===jl;)jl=hr[--dr],hr[dr]=null,wo=hr[--dr],hr[dr]=null;for(;t===Ba;)Ba=gi[--_i],gi[_i]=null,Xi=gi[--_i],gi[_i]=null,Vi=gi[--_i],gi[_i]=null}function km(t,n){gi[_i++]=Vi,gi[_i++]=Xi,gi[_i++]=Ba,Vi=n.id,Xi=n.overflow,Ba=t}var Mn=null,Je=null,be=!1,Fa=null,vi=!1,gf=Error(r(519));function Ha(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Do(xi(n,t)),gf}function qm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Ct]=t,n[It]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<Jo.length;a++)Ee(Jo[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),im(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),sm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||hg(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||Ha(t,!0)}function Kl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Mn=Mn.return}}function pr(t){if(t!==Mn)return!1;if(!be)return Kl(t),be=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Je&&Ha(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Ug(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Ug(t)}else n===27?(n=Je,ns(t.type)?(t=nd,nd=null,Je=t):Je=n):Je=Mn?yi(t.stateNode.nextSibling):null;return!0}function Rs(){Je=Mn=null,be=!1}function _f(){var t=Fa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Fa=null),t}function Do(t){Fa===null?Fa=[t]:Fa.push(t)}var vf=ue(null),Cs=null,fa=null;function Ga(t,n,a){ee(vf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=vf.current,$t(vf)}function Ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var M=u;u=l;for(var B=0;B<n.length;B++)if(M.context===n[B]){u.lanes|=a,M=u.alternate,M!==null&&(M.lanes|=a),Ql(u.return,a,t),s||(g=null);break t}u=M.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Ql(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Ql(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function ws(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var M=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(M):t=[M])}}else if(l===le.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Fr):t=[Fr])}l=l.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ds(t){Cs=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Ym(Cs,t)}function $l(t,n){return Cs===null&&Ds(t),Ym(t,n)}function Ym(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(r(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var KS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},QS=o.unstable_scheduleCallback,JS=o.unstable_NormalPriority,hn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new KS,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&QS(JS,function(){t.controller.abort()})}function Wm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var No=null;function $S(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Lo=null,bf=0,Us=0,mr=null;function ty(t,n){if(Lo===null){var a=Lo=[];bf=0,Us=Bh(),mr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return bf++,n.then(jm,jm),n}function jm(){if(--bf===0&&(No=null,Lo!==null)){mr!==null&&(mr.status="fulfilled");var t=Lo;Lo=null,Us=0,mr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ey(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Zm=Mt.S;Mt.S=function(t,n){if(Gx=H(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ty(t,n),No!==null)for(var a=Lr;a!==null;)Wm(a,No),a=a.next;if(a=t.types,a!==null){for(var s=Lr;s!==null;)Wm(s,a),s=s.next;if(Us!==0){s=No,s===null&&(s=No=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}Zm!==null&&Zm(t,n)};var Ns=ue(null);function Mf(){var t=Ns.current;return t!==null?t:Qe.pooledCache}function tc(t,n){n===null?ee(Ns,Ns.current):ee(Ns,n.pool)}function Km(){var t=Mf();return t===null?null:{parent:hn._currentValue,pool:t}}var xr=Error(r(460)),Ef=Error(r(474)),ec=Error(r(542)),nc={then:function(){}};function Qm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Jm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,t0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,t0(t),t}throw Os=n,xr}}function Ls(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Os=a,xr):a}}var Os=null;function $m(){if(Os===null)throw Error(r(459));var t=Os;return Os=null,t}function t0(t){if(t===xr||t===ec)throw Error(r(483))}var gr=null,Oo=0;function ic(t){var n=Oo;return Oo+=1,gr===null&&(gr=[]),Jm(gr,t,n)}function Va(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function e0(t){function n(W,V){if(t){var et=W.deletions;et===null?(W.deletions=[V],W.flags|=16):et.push(V)}}function a(W,V){if(!t)return null;for(;V!==null;)n(W,V),V=V.sibling;return null}function s(W){for(var V=new Map;W!==null;)W.key===null?V.set(W.index,W):V.set(W.key,W),W=W.sibling;return V}function l(W,V){return W=ca(W,V),W.index=0,W.sibling=null,W}function u(W,V,et){return W.index=et,t?(et=W.alternate,et!==null?(et=et.index,et<V?(W.flags|=2,V):et):(W.flags|=134217730,V)):(W.flags|=1048576,V)}function g(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function M(W,V,et,pt){return V===null||V.tag!==6?(V=pf(et,W.mode,pt),V.return=W,V):(V=l(V,et),V.return=W,V)}function B(W,V,et,pt){var Vt=et.type;return Vt===F?(W=st(W,V,et.props.children,pt,et.key),Va(W,et),W):V!==null&&(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===vt&&Ls(Vt)===V.type)?(V=l(V,et.props),Va(V,et),V.return=W,V):(V=Wl(et.type,et.key,et.props,null,W.mode,pt),Va(V,et),V.return=W,V)}function j(W,V,et,pt){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=mf(et,W.mode,pt),V.return=W,V):(V=l(V,et.children||[]),V.return=W,V)}function st(W,V,et,pt,Vt){return V===null||V.tag!==7?(V=As(et,W.mode,pt,Vt),V.return=W,V):(V=l(V,et),V.return=W,V)}function mt(W,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,W.mode,et),V.return=W,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return et=Wl(V.type,V.key,V.props,null,W.mode,et),Va(et,V),et.return=W,et;case R:return V=mf(V,W.mode,et),V.return=W,V;case vt:return V=Ls(V),mt(W,V,et)}if(At(V)||Q(V))return V=As(V,W.mode,et,null),V.return=W,V;if(typeof V.then=="function")return mt(W,ic(V),et);if(V.$$typeof===ut)return mt(W,$l(W,V),et);ac(W,V)}return null}function k(W,V,et,pt){var Vt=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Vt!==null?null:M(W,V,""+et,pt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case w:return et.key===Vt?B(W,V,et,pt):null;case R:return et.key===Vt?j(W,V,et,pt):null;case vt:return et=Ls(et),k(W,V,et,pt)}if(At(et)||Q(et))return Vt!==null?null:st(W,V,et,pt,null);if(typeof et.then=="function")return k(W,V,ic(et),pt);if(et.$$typeof===ut)return k(W,V,$l(W,et),pt);ac(W,et)}return null}function it(W,V,et,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return W=W.get(et)||null,M(V,W,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case w:return W=W.get(pt.key===null?et:pt.key)||null,B(V,W,pt,Vt);case R:return W=W.get(pt.key===null?et:pt.key)||null,j(V,W,pt,Vt);case vt:return pt=Ls(pt),it(W,V,et,pt,Vt)}if(At(pt)||Q(pt))return W=W.get(et)||null,st(V,W,pt,Vt,null);if(typeof pt.then=="function")return it(W,V,et,ic(pt),Vt);if(pt.$$typeof===ut)return it(W,V,et,$l(V,pt),Vt);ac(V,pt)}return null}function Lt(W,V,et,pt){for(var Vt=null,Ce=null,Kt=V,se=V=0,mn=null;Kt!==null&&se<et.length;se++){Kt.index>se?(mn=Kt,Kt=null):mn=Kt.sibling;var Le=k(W,Kt,et[se],pt);if(Le===null){Kt===null&&(Kt=mn);break}t&&Kt&&Le.alternate===null&&n(W,Kt),V=u(Le,V,se),Ce===null?Vt=Le:Ce.sibling=Le,Ce=Le,Kt=mn}if(se===et.length)return a(W,Kt),be&&ua(W,se),Vt;if(Kt===null){for(;se<et.length;se++)Kt=mt(W,et[se],pt),Kt!==null&&(V=u(Kt,V,se),Ce===null?Vt=Kt:Ce.sibling=Kt,Ce=Kt);return be&&ua(W,se),Vt}for(Kt=s(Kt);se<et.length;se++)mn=it(Kt,W,se,et[se],pt),mn!==null&&(t&&(Le=mn.alternate,Le!==null&&Kt.delete(Le.key===null?se:Le.key)),V=u(mn,V,se),Ce===null?Vt=mn:Ce.sibling=mn,Ce=mn);return t&&Kt.forEach(function(os){return n(W,os)}),be&&ua(W,se),Vt}function Yt(W,V,et,pt){if(et==null)throw Error(r(151));for(var Vt=null,Ce=null,Kt=V,se=V=0,mn=null,Le=et.next();Kt!==null&&!Le.done;se++,Le=et.next()){Kt.index>se?(mn=Kt,Kt=null):mn=Kt.sibling;var os=k(W,Kt,Le.value,pt);if(os===null){Kt===null&&(Kt=mn);break}t&&Kt&&os.alternate===null&&n(W,Kt),V=u(os,V,se),Ce===null?Vt=os:Ce.sibling=os,Ce=os,Kt=mn}if(Le.done)return a(W,Kt),be&&ua(W,se),Vt;if(Kt===null){for(;!Le.done;se++,Le=et.next())Le=mt(W,Le.value,pt),Le!==null&&(V=u(Le,V,se),Ce===null?Vt=Le:Ce.sibling=Le,Ce=Le);return be&&ua(W,se),Vt}for(Kt=s(Kt);!Le.done;se++,Le=et.next())Le=it(Kt,W,se,Le.value,pt),Le!==null&&(t&&(mn=Le.alternate,mn!==null&&Kt.delete(mn.key===null?se:mn.key)),V=u(Le,V,se),Ce===null?Vt=Le:Ce.sibling=Le,Ce=Le);return t&&Kt.forEach(function(Pb){return n(W,Pb)}),be&&ua(W,se),Vt}function xe(W,V,et,pt){if(typeof et=="object"&&et!==null&&et.type===F&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case w:t:{for(var Vt=et.key;V!==null;){if(V.key===Vt){if(Vt=et.type,Vt===F){if(V.tag===7){a(W,V.sibling),pt=l(V,et.props.children),Va(pt,et),pt.return=W,W=pt;break t}}else if(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===vt&&Ls(Vt)===V.type){a(W,V.sibling),pt=l(V,et.props),Va(pt,et),pt.return=W,W=pt;break t}a(W,V);break}else n(W,V);V=V.sibling}et.type===F?(pt=As(et.props.children,W.mode,pt,et.key),Va(pt,et),pt.return=W,W=pt):(pt=Wl(et.type,et.key,et.props,null,W.mode,pt),Va(pt,et),pt.return=W,W=pt)}return g(W);case R:t:{for(Vt=et.key;V!==null;){if(V.key===Vt)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(W,V.sibling),pt=l(V,et.children||[]),pt.return=W,W=pt;break t}else{a(W,V);break}else n(W,V);V=V.sibling}pt=mf(et,W.mode,pt),pt.return=W,W=pt}return g(W);case vt:return et=Ls(et),xe(W,V,et,pt)}if(At(et))return Lt(W,V,et,pt);if(Q(et)){if(Vt=Q(et),typeof Vt!="function")throw Error(r(150));return et=Vt.call(et),Yt(W,V,et,pt)}if(typeof et.then=="function")return xe(W,V,ic(et),pt);if(et.$$typeof===ut)return xe(W,V,$l(W,et),pt);ac(W,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(W,V.sibling),pt=l(V,et),pt.return=W,W=pt):(a(W,V),pt=pf(et,W.mode,pt),pt.return=W,W=pt),g(W)):a(W,V)}return function(W,V,et,pt){try{Oo=0;var Vt=xe(W,V,et,pt);return gr=null,Vt}catch(Kt){if(Kt===xr||Kt===ec)throw Kt;var Ce=Wn(29,Kt,null,W.mode);return Ce.lanes=pt,Ce.return=W,Ce}}}var Ps=e0(!0),n0=e0(!1),Xa=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ie&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Yl(t),Fm(t,null,a),n}return ql(t,s,n,a),Yl(t)}function Po(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function zo(){if(Cf){var t=mr;if(t!==null)throw t}}function Io(t,n,a,s){Cf=!1;var l=t.updateQueue;Xa=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,M=l.shared.pending;if(M!==null){l.shared.pending=null;var B=M,j=B.next;B.next=null,g===null?u=j:g.next=j,g=B;var st=t.alternate;st!==null&&(st=st.updateQueue,M=st.lastBaseUpdate,M!==g&&(M===null?st.firstBaseUpdate=j:M.next=j,st.lastBaseUpdate=B))}if(u!==null){var mt=l.baseState;g=0,st=j=B=null,M=u;do{var k=M.lane&-536870913,it=k!==M.lane;if(it?(Re&k)===k:(s&k)===k){k!==0&&k===Us&&(Cf=!0),st!==null&&(st=st.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});t:{var Lt=t,Yt=M;k=n;var xe=a;switch(Yt.tag){case 1:if(Lt=Yt.payload,typeof Lt=="function"){mt=Lt.call(xe,mt,k);break t}mt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=Yt.payload,k=typeof Lt=="function"?Lt.call(xe,mt,k):Lt,k==null)break t;mt=I({},mt,k);break t;case 2:Xa=!0}}k=M.callback,k!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[k]:it.push(k))}else it={lane:k,tag:M.tag,payload:M.payload,callback:M.callback,next:null},st===null?(j=st=it,B=mt):st=st.next=it,g|=k;if(M=M.next,M===null){if(M=l.shared.pending,M===null)break;it=M,M=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);st===null&&(B=mt),l.baseState=B,l.firstBaseUpdate=j,l.lastBaseUpdate=st,u===null&&(l.shared.lanes=0),Ja|=g,t.lanes=g,t.memoizedState=mt}}function i0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function a0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)i0(a[t],n)}var Ya=ue(null),sc=ue(0);function s0(t,n){t=ga,ee(sc,t),ee(Ya,n),ga=t|n.baseLanes}function wf(){ee(sc,ga),ee(Ya,Ya.current)}function Df(){ga=sc.current,$t(Ya),$t(sc)}var Dn=ue(null),zn=null;function Wa(t){var n=t.alternate;ee(Un,Un.current&1),ee(Dn,t),zn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(zn=t)}function Uf(t){ee(Un,Un.current),ee(Dn,t),zn===null&&(zn=t)}function r0(t){t.tag===22?(ee(Un,Un.current),ee(Dn,t),zn===null&&(zn=t)):ja()}function ja(){ee(Un,Un.current),ee(Dn,Dn.current)}function ii(t){$t(Dn),zn===t&&(zn=null),$t(Un)}var Un=ue(0);function Bo(t,n){ee(Dn,Dn.current),ee(Un,n)}function Nf(t){$t(Un),$t(Dn),zn===t&&(zn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,me=null,qe=null,dn=null,oc=!1,_r=!1,zs=!1,lc=0,Fo=0,vr=null,ny=0;function an(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,l,u){return da=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?X0:k0,zs=!1,u=a(s,l),zs=!1,_r&&(u=l0(n,a,s,l)),o0(t),u}function o0(t){Mt.H=mc;var n=qe!==null&&qe.next!==null;if(da=0,dn=qe=me=null,oc=!1,Fo=0,vr=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Jl(t)&&(pn=!0))}function l0(t,n,a,s){me=t;var l=0;do{if(_r&&(vr=null),Fo=0,_r=!1,25<=l)throw Error(r(301));if(l+=1,dn=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Mt.H=uy,u=n(a,s)}while(_r);return u}function iy(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Ho(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(me.flags|=1024),n}function Pf(){var t=lc!==0;return lc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}da=0,dn=qe=me=null,_r=!1,Fo=lc=0,vr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?me.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(qe===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=dn===null?me.memoizedState:dn.next;if(n!==null)dn=n,qe=t;else{if(t===null)throw me.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},dn===null?me.memoizedState=dn=t:dn=dn.next=t}return dn}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ho(t){var n=Fo;return Fo+=1,vr===null&&(vr=[]),t=Jm(vr,t,n),n=me,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?X0:k0),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ho(t);if(t.$$typeof===$)return;if(t.$$typeof===ut)return wn(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=xt;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=cn();return Ff(n,qe,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var M=g=null,B=null,j=n,st=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Re&mt)===mt:(da&mt)===mt){var k=j.revertLane;if(k===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===Us&&(st=!0);else if((da&k)===k){j=j.next,k===Us&&(st=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(M=B=mt,g=u):B=B.next=mt,me.lanes|=k,Ja|=k;mt=j.action,zs&&a(u,mt),u=j.hasEagerState?j.eagerState:a(u,mt)}else k={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(M=B=k,g=u):B=B.next=k,me.lanes|=mt,Ja|=mt;j=j.next}while(j!==null&&j!==n);if(B===null?g=u:B.next=M,!ni(u,t.memoizedState)&&(pn=!0,st&&(a=mr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=B,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ni(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function c0(t,n,a){var s=me,l=cn(),u=be;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ni((qe||l).memoizedState,a);if(g&&(l.memoizedState=a,pn=!0),l=l.queue,Xf(h0.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||dn!==null&&(dn.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},f0.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));u||(da&127)!==0||u0(s,n,a)}return a}function u0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=cc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function f0(t,n,a,s){n.value=a,n.getSnapshot=s,d0(n)&&p0(t)}function h0(t,n,a){return a(function(){d0(n)&&p0(t)})}function d0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function p0(t){var n=Ts(t,2);n!==null&&Qn(n,t,2)}function Gf(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),zs){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function m0(t,n,a,s){return t.baseState=a,Ff(t,qe,typeof s=="function"?s:pa)}function ay(t,n,a,s,l){if(pc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Mt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,x0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function x0(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=Mt.T,g={};g.types=u!==null?u.types:null,Mt.T=g;try{var M=a(l,s),B=Mt.S;B!==null&&B(g,M),g0(t,n,M)}catch(j){Vf(t,n,j)}finally{u!==null&&g.types!==null&&(u.types=g.types),Mt.T=u}}else try{u=a(l,s),g0(t,n,u)}catch(j){Vf(t,n,j)}}function g0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){_0(t,n,s)},function(s){return Vf(t,n,s)}):_0(t,n,a)}function _0(t,n,a){n.status="fulfilled",n.value=a,v0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,x0(t,a)))}function Vf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,v0(n),n=n.next;while(n!==s)}t.action=null}function v0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function S0(t,n){return n}function y0(t,n){if(be){var a=Qe.formState;if(a!==null){t:{var s=me;if(be){if(Je){e:{for(var l=Je,u=vi;l.nodeType!==8;){if(!u){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Je=yi(l.nextSibling),s=l.data==="F!";break t}}Ha(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:S0,lastRenderedState:n},a.queue=s,a=H0.bind(null,me,s),s.dispatch=a,s=Gf(!1),u=jf.bind(null,me,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=ay.bind(null,me,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function b0(t){var n=cn();return M0(n,qe,t)}function M0(t,n,a){if(n=Ff(t,n,S0)[0],t=fc(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Ho(n)}catch(g){throw g===xr?ec:g}else s=n;n=cn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(me.flags|=2048,Sr(9,{destroy:void 0},sy.bind(null,l,a),null)),[s,u,t]}function sy(t,n){t.action=n}function E0(t){var n=cn(),a=qe;if(a!==null)return M0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Sr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=me.updateQueue,n===null&&(n=cc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function T0(){return cn().memoizedState}function hc(t,n,a,s){var l=Gn();me.flags|=t,l.memoizedState=Sr(1|n,{destroy:void 0},a,s===void 0?null:s)}function dc(t,n,a,s){var l=cn();s=s===void 0?null:s;var u=l.memoizedState.inst;qe!==null&&s!==null&&Lf(s,qe.memoizedState.deps)?l.memoizedState=Sr(n,u,a,s):(me.flags|=t,l.memoizedState=Sr(1|n,u,a,s))}function A0(t,n){hc(8390656,8,t,n)}function Xf(t,n){dc(2048,8,t,n)}function ry(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=cc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function R0(t){var n=cn().memoizedState;return ry({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function C0(t,n){return dc(4,2,t,n)}function w0(t,n){return dc(4,4,t,n)}function D0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function U0(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,D0.bind(null,n,t),a)}function kf(){}function N0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function L0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),zs){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function qf(t,n,a){return a===void 0||(da&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Xx(),me.lanes|=t,Ja|=t,a)}function O0(t,n,a,s){return ni(a,n)?a:Ya.current!==null?(t=qf(t,a,s),ni(t,n)||(pn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Re&261930)===0?(pn=!0,t.memoizedState=a):(t=Xx(),me.lanes|=t,Ja|=t,n)}function P0(t,n,a,s,l){var u=Pt.p;Pt.p=u!==0&&8>u?u:8;var g=Mt.T,M={};M.types=g!==null?g.types:null,Mt.T=M,jf(t,!1,n,a);try{var B=l(),j=Mt.S;if(j!==null&&j(M,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var st=ey(B,s);Go(t,n,st,oi(t))}else Go(t,n,s,oi(t))}catch(mt){Go(t,n,{then:function(){},status:"rejected",reason:mt},oi())}finally{Pt.p=u,g!==null&&M.types!==null&&(g.types=M.types),Mt.T=g}}function oy(){}function Yf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=z0(t).queue;P0(t,l,n,ae,a===null?oy:function(){return I0(t),a(s)})}function z0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ae,baseState:ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:ae},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function I0(t){var n=z0(t);n.next===null&&(n=t.alternate.memoizedState),Go(t,n.next.queue,{},oi())}function Wf(){return wn(Fr)}function B0(){return cn().memoizedState}function F0(){return cn().memoizedState}function ly(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=ka(a);var s=qa(n,t,a);s!==null&&(Qn(s,n,a),Po(s,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function cy(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?G0(n,a):(a=hf(t,n,a,s),a!==null&&(Qn(a,t,s),V0(a,n,s)))}function H0(t,n,a){var s=oi();Go(t,n,a,s)}function Go(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))G0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,M=u(g,a);if(l.hasEagerState=!0,l.eagerState=M,ni(M,g))return ql(t,n,l,0),Qe===null&&kl(),!1}catch{}if(a=hf(t,n,l,s),a!==null)return Qn(a,t,s),V0(a,n,s),!0}return!1}function jf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&Qn(n,t,2)}function pc(t){var n=t.alternate;return t===me||n!==null&&n===me}function G0(t,n){_r=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function V0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}var mc={readContext:wn,use:uc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},X0={readContext:wn,use:uc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:A0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,D0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(zs){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(zs){fn(!0);try{a(n)}finally{fn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=cy.bind(null,me,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=H0.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Gn();return qf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=P0.bind(null,me,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=me,l=Gn();if(be){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Re&127)!==0||u0(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,A0(h0.bind(null,s,u,t),[t]),s.flags|=2048,Sr(9,{destroy:void 0},f0.bind(null,s,u,a,n),null),a},useId:function(){var t=Gn(),n=Qe.identifierPrefix;if(be){var a=Xi,s=Vi;a=(s&~(1<<32-Fn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ny++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:y0,useActionState:y0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Gn().memoizedState=ly.bind(null,me)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},k0={readContext:wn,use:uc,useCallback:N0,useContext:wn,useEffect:Xf,useImperativeHandle:U0,useInsertionEffect:C0,useLayoutEffect:w0,useMemo:L0,useReducer:fc,useRef:T0,useState:function(){return fc(pa)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return O0(a,qe.memoizedState,t,n)},useTransition:function(){var t=fc(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Ho(t),n]},useSyncExternalStore:c0,useId:B0,useHostTransitionStatus:Wf,useFormState:b0,useActionState:b0,useOptimistic:function(t,n){var a=cn();return m0(a,qe,t,n)},useMemoCache:Bf,useCacheRefresh:F0,useEffectEvent:R0},uy={readContext:wn,use:uc,useCallback:N0,useContext:wn,useEffect:Xf,useImperativeHandle:U0,useInsertionEffect:C0,useLayoutEffect:w0,useMemo:L0,useReducer:Hf,useRef:T0,useState:function(){return Hf(pa)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return qe===null?qf(a,t,n):O0(a,qe.memoizedState,t,n)},useTransition:function(){var t=Hf(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Ho(t),n]},useSyncExternalStore:c0,useId:B0,useHostTransitionStatus:Wf,useFormState:E0,useActionState:E0,useOptimistic:function(t,n){var a=cn();return qe!==null?m0(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:F0,useEffectEvent:R0};function Zf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=ka(s);l.payload=n,a!=null&&(l.callback=a),n=qa(t,l,s),n!==null&&(Qn(n,t,s),Po(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=ka(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=qa(t,l,s),n!==null&&(Qn(n,t,s),Po(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=ka(a);s.tag=2,n!=null&&(s.callback=n),n=qa(t,s,a),n!==null&&(Qn(n,t,a),Po(n,t,a))}};function q0(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Ro(a,s)||!Ro(l,u):!0}function Y0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Is(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function W0(t){Xl(t)}function j0(t){console.error(t)}function Z0(t){Xl(t)}function xc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function K0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,n,a){return a=ka(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(t,n)},a}function Q0(t){return t=ka(t),t.tag=3,t}function J0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){K0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){K0(n,a,s),typeof l!="function"&&($a===null?$a=new Set([this]):$a.add(this));var M=s.stack;this.componentDidCatch(s.value,{componentStack:M!==null?M:""})})}function fy(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&ws(n,a,l,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,l)),!1;case 22:return a.flags|=65536,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,l)),!1}throw Error(r(435,a.tag))}return Ph(t,s,l),Ic(),!1}if(be)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==gf&&(t=Error(r(422),{cause:s}),Do(xi(t,a)))):(s!==gf&&(n=Error(r(423),{cause:s}),Do(xi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=xi(s,a),l=Qf(t.stateNode,s,l),Rf(t,l),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=xi(u,a),Zo===null?Zo=[u]:Zo.push(u),sn!==4&&(sn=2),n===null)return!0;s=xi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&($a===null||!$a.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Q0(l),J0(l,t,a,s),Rf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),pn=!1;function _n(t,n,a,s){n.child=t===null?n0(n,null,a,s):Ps(n,t.child,a,s)}function $0(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var M in s)M!=="ref"&&(g[M]=s[M])}else g=s;return Ds(n),s=Of(t,n,a,g,u,l),M=Pf(),t!==null&&!pn?(zf(t,n,l),ma(t,n,l)):(be&&M&&Zl(n),n.flags|=1,_n(t,n,s,l),n.child)}function tx(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!df(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,ex(t,n,u,s,l)):(t=Wl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!rh(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Ro,a(g,s)&&t.ref===n.ref)return ma(t,n,l)}return n.flags|=1,t=ca(u,s),t.ref=n.ref,t.return=n,n.child=t}function ex(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Ro(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,rh(t,l))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ma(t,n,l)}return $f(t,n,a,s,l)}function nx(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return ix(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?s0(n,u):wf(),r0(n);else return s=n.lanes=536870912,ix(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(tc(n,u.cachePool),s0(n,u),ja(),n.memoizedState=null):(t!==null&&tc(n,null),wf(),ja());return _n(t,n,l,a),n.child}function Vo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ix(t,n,a,s,l){var u=Mf();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),wf(),r0(n),t!==null&&ws(t,n,s,!0),n.childLanes=l,null}function gc(t,n){return n=_c({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ax(t,n,a){return Ps(n,t.child,null,a),t=gc(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function hy(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(be){if(s.mode==="hidden")return t=gc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Vo(null,t);if(Uf(n),(t=Je)?(t=Dg(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(t),a.return=n,n.child=a,Mn=n,Je=null)):t=null,t===null)throw Ha(n);return n.lanes=536870912,null}return gc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Uf(n),l)if(n.flags&256)n.flags&=-257,n=ax(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||ws(t,n,a,!1),l=(a&t.childLanes)!==0,pn||l){if(Ya.current===null){if(s=Qe,s!==null&&(g=C(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,Ts(t,g),Qn(s,t,g),Jf;Ic()}n=ax(t,n,a)}else t=u.treeContext,Je=yi(g.nextSibling),Mn=n,be=!0,Fa=null,vi=!1,t!==null&&km(n,t),n=gc(n,s),n.flags|=134221824;return n}return t=ca(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,l){return Ds(n),a=Of(t,n,a,s,void 0,l),s=Pf(),t!==null&&!pn?(zf(t,n,l),ma(t,n,l)):(be&&s&&Zl(n),n.flags|=1,_n(t,n,a,l),n.child)}function sx(t,n,a,s,l,u){return Ds(n),n.updateQueue=null,a=l0(n,s,a,l),o0(t),s=Pf(),t!==null&&!pn?(zf(t,n,u),ma(t,n,u)):(be&&s&&Zl(n),n.flags|=1,_n(t,n,a,u),n.child)}function rx(t,n,a,s,l){if(Ds(n),n.stateNode===null){var u=fr,g=a.contextType;typeof g=="object"&&g!==null&&(u=wn(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Tf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?wn(g):fr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Zf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Kf.enqueueReplaceState(u,u.state,null),Io(n,s,u,l),zo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var M=n.memoizedProps,B=Is(a,M);u.props=B;var j=u.context,st=a.contextType;g=fr,typeof st=="object"&&st!==null&&(g=wn(st));var mt=a.getDerivedStateFromProps;st=typeof mt=="function"||typeof u.getSnapshotBeforeUpdate=="function",M=n.pendingProps!==M,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(M||j!==g)&&Y0(n,u,s,g),Xa=!1;var k=n.memoizedState;u.state=k,Io(n,s,u,l),zo(),j=n.memoizedState,M||k!==j||Xa?(typeof mt=="function"&&(Zf(n,a,mt,s),j=n.memoizedState),(B=Xa||q0(n,a,B,s,k,j,g))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),u.props=s,u.state=j,u.context=g,s=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Af(t,n),g=n.memoizedProps,st=Is(a,g),u.props=st,mt=n.pendingProps,k=u.context,j=a.contextType,B=fr,typeof j=="object"&&j!==null&&(B=wn(j)),M=a.getDerivedStateFromProps,(j=typeof M=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==mt||k!==B)&&Y0(n,u,s,B),Xa=!1,k=n.memoizedState,u.state=k,Io(n,s,u,l),zo();var it=n.memoizedState;g!==mt||k!==it||Xa||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof M=="function"&&(Zf(n,a,M,s),it=n.memoizedState),(st=Xa||q0(n,a,st,s,k,it,B)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(j||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,it,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,it,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),u.props=s,u.state=it,u.context=B,s=st):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,yr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Ps(n,t.child,null,l),n.child=Ps(n,null,a,l)):_n(t,n,a,l),n.memoizedState=u.state,t=n.child):t=ma(t,n,l),t}function ox(t,n,a,s){return Rs(),n.flags|=256,_n(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Km()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function lx(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(be){if(l?Wa(n):ja(),(t=Je)?(t=Dg(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(t),a.return=n,n.child=a,Mn=n,Je=null)):t=null,t===null)throw Ha(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(ja(),l=n.mode,u=_c({mode:"hidden",children:u},l),s=As(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,g,a),n.memoizedState=th,Vo(null,s)):(Wa(n),ih(n,u))}var M=t.memoizedState;if(M!==null){var B=M.dehydrated;if(B!==null)return dy(t,n,u,g,s,B,M,a)}return l?(ja(),l=s.fallback,u=n.mode,M=t.child,B=M.sibling,s=ca(M,{mode:"hidden",children:s.children}),s.subtreeFlags=M.subtreeFlags&1206910976,B!==null?l=ca(B,l):(l=As(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Vo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=eh(a):(u=l.cachePool,u!==null?(M=hn._currentValue,u=u.parent!==M?{parent:M,pool:M}:u):u=Km(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=nh(t,g,a),n.memoizedState=th,Vo(t.child,s)):(Wa(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=_c({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function _c(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return Ps(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function dy(t,n,a,s,l,u,g,M){if(a)return n.flags&256?(Wa(n),n.flags&=-257,vc(t,n,M)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),u=l.fallback,g=n.mode,l=_c({mode:"visible",children:l.children},g),u=As(u,g,M,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Ps(n,t.child,null,M),l=n.child,l.memoizedState=eh(M),l.childLanes=nh(t,s,M),n.memoizedState=th,Vo(null,l));if(Wa(n),ed(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Do({value:l,source:null,stack:null})),vc(t,n,M)}if(pn||ws(t,n,M,!1),s=(M&t.childLanes)!==0,pn||s){if(Ya.current!==null)return vc(t,n,M);if(s=Qe,s!==null&&(l=C(s,M),l!==0&&l!==g.retryLane))throw g.retryLane=l,Ts(t,l),Qn(s,t,l),Jf;return td(u)||Ic(),vc(t,n,M)}return td(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Je=yi(u.nextSibling),Mn=n,be=!0,Fa=null,vi=!1,t!==null&&km(n,t),n=ih(n,l.children),n.flags|=134221824,n)}function cx(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ql(t.return,n,a)}function ux(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Un.current;if(n.flags&128)return Bo(n,g),null;var M=(g&2)!==0;if(M?(g=g&1|2,n.flags|=128):g&=1,Bo(n,g),l==="backwards"&&t!==null?(ah(t),_n(t,n,s,a),ah(t)):_n(t,n,s,a),s=be?wo:0,!M&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cx(t,a,n);else if(t.tag===19)cx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=ux(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ah(n)),Sc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&rc(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=ux(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Sc(n,!1,l,a,u,s)}return n.child}function fx(t,n,a){var s=n.pendingProps;return Ga(n,n.type,s.value),_n(t,n,s.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ws(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function py(t,n,a){switch(n.tag){case 3:P(n,n.stateNode.containerInfo),Ga(n,hn,t.memoizedState.cache),Rs();break;case 27:case 5:at(n);break;case 4:P(n,n.stateNode.containerInfo);break;case 10:Ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Wa(n),n.flags|=128,null;s=ws(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?lx(t,n,a):(Wa(n),t=ma(t,n,a),t!==null?t.sibling:null)}Wa(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(ws(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return sh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Bo(n,Un.current),s)break;return null;case 22:return n.lanes=0,nx(t,n,a,n.pendingProps);case 24:Ga(n,hn,t.memoizedState.cache)}return ma(t,n,a)}function hx(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return pn=!1,py(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,be&&(n.flags&1048576)!==0&&Xm(n,wo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ls(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Is(t,s),n.tag=1,n=rx(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=$0(null,n,t,s,a);break t}else if(l===_t){n.tag=14,n=tx(null,n,t,s,a);break t}else if(l===ut){n.tag=10,n.type=t,n=fx(null,n,a);break t}}throw n=wt(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Is(s,n.pendingProps),rx(t,n,s,l,a);case 3:t:{if(P(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Af(t,n),Io(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Ga(n,hn,s),s!==u.cache&&Sf(n,[hn],a,!0),zo(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=ox(t,n,s,a);break t}else if(s!==l){l=xi(Error(r(424)),n),Do(l),n=ox(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=yi(t.firstChild),Mn=n,be=!0,Fa=null,vi=!0,a=n0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Rs(),s===l){n=ma(t,n,a);break t}_n(t,n,s,a)}n=n.child}return n;case 26:return yr(t,n),t===null?(a=Ig(n.type,null,n.pendingProps,null))?n.memoizedState=a:be||(n.stateNode=xg(n.type,n.pendingProps,Wt.current,n)):n.memoizedState=Ig(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return at(n),t===null&&be&&(s=n.stateNode=Lg(n.type,n.pendingProps,Wt.current),Mn=n,vi=!0,l=Je,ns(n.type)?(nd=l,Je=yi(s.firstChild)):Je=l),_n(t,n,n.pendingProps.children,a),yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&be&&((l=s=Je)&&(s=lb(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,Mn=n,Je=yi(s.firstChild),vi=!1,l=!0):l=!1),l||Ha(n)),at(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,Wh(l,u)?s=null:g!==null&&Wh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Of(t,n,iy,null,null,a),Fr._currentValue=l),yr(t,n),_n(t,n,s,a),n.child;case 6:return t===null&&be&&((t=a=Je)&&(a=cb(a,n.pendingProps,vi),a!==null?(n.stateNode=a,Mn=n,Je=null,t=!0):t=!1),t||Ha(n)),null;case 13:return lx(t,n,a);case 4:return P(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ps(n,null,s,a):_n(t,n,s,a),n.child;case 11:return $0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,yr(t,n),_n(t,n,s,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return fx(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ds(n),l=wn(l),s=s(l),n.flags|=1,_n(t,n,s,a),n.child;case 14:return tx(t,n,n.type,n.pendingProps,a);case 15:return ex(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return hy(t,n,a);case 22:return nx(t,n,a,n.pendingProps);case 24:return Ds(n),s=wn(hn),t===null?(l=Mf(),l===null&&(l=Qe,u=yf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},Tf(n),Ga(n,hn,l)):((t.lanes&a)!==0&&(Af(t,n),Io(n,null,null,a),zo()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ga(n,hn,s)):(s=u.cache,Ga(n,hn,s),s!==l.cache&&Sf(n,[hn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:be&&Zl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:yr(t,n),_n(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function oh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Gg(n,s):Gg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Wx())t.flags|=8192;else throw Os=nc,Ef}else t.flags&=-16777217}function dx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Vg(n))if(Wx())t.flags|=8192;else throw Os=nc,Ef}function yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Ar|=n)}function Xo(t,n){if(!be)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function my(t,n,a){var s=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ha(hn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(pr(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),$e(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(xa(n),u!==null?($e(n),dx(n,u)):($e(n),oh(n,l,null,s,a))):u?u!==t.memoizedState?(xa(n),$e(n),dx(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),$e(n),oh(n,l,t,s,a)),null;case 27:if(gt(n),a=Wt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Ht.current,pr(n)?qm(n):(t=Lg(l,s,a),n.stateNode=t,xa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=Ht.current,pr(n))qm(n);else{var g=tl(Wt.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[Ct]=n,u[It]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Ln(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return $e(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Wt.current,pr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||hg(t.nodeValue,a)),t||Ha(n,!0)}else t=tl(t).createTextNode(s),t[Ct]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=pr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ct]=n}else Rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=pr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Ct]=n}else Rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yc(n,n.updateQueue),$e(n),null);case 4:return E(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return ha(n.type),$e(n),null;case 19:if(Nf(n),s=n.memoizedState,s===null)return $e(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Xo(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,Xo(s,!1),t=u.updateQueue,n.updateQueue=t,yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Hm(a,t),a=a.sibling;return Bo(n,Un.current&1|2),be&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&H()>Lc&&(n.flags|=128,l=!0,Xo(s,!1),n.lanes=4194304)}else{if(!l)if(t=rc(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,yc(n,t),Xo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!be)return $e(n),null}else 2*H()-s.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,l=!0,Xo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=H(),t.sibling=null,u=Un.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||be?Bo(n,u):(a=u,ee(Dn,n),ee(Un,a),zn===null&&(zn=n)),be&&ua(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return ii(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&$t(Ns),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function xy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(hn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));Rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ha(n.type),null;case 22:case 23:return ii(n),Df(),t!==null&&$t(Ns),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(hn),null;case 25:return null;default:return null}}function px(t,n){switch(xf(n),n.tag){case 3:ha(hn),E();break;case 26:case 27:case 5:gt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Nf(n);break;case 10:ha(n.type);break;case 22:case 23:ii(n),Df(),t!==null&&$t(Ns);break;case 24:ha(hn)}}function ko(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(M){Ve(n,n.return,M)}}function Za(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,M=g.destroy;if(M!==void 0){g.destroy=void 0,l=n;var B=a,j=M;try{j()}catch(st){Ve(l,B,st)}}}s=s.next}while(s!==u)}}catch(st){Ve(n,n.return,st)}}function mx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{a0(n,a)}catch(s){Ve(t,t.return,s)}}}function xx(t,n,a){a.props=Is(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ve(t,n,s)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=Mg(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);m(t.child,!1,rb,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(M){Ve(t,n,M)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ve(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ve(t,n,l)}else a.current=null}function bc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)wg(t.stateNode,n[a])}function gx(t){for(var n=t.return;n!==null&&(ch(n)&&wg(t.stateNode,n.stateNode),!lh(n));)n=n.return}function qo(t){for(var n=t.return;n!==null&&(ch(n)&&ob(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ve(t,t.return,l)}}function fh(t,n,a){try{var s=t.stateNode;Vy(s,t.type,a,n),s[It]=n}catch(l){Ve(t,t.return,l)}}function _x(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ns(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_x(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ns(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi)),bc(t,s),_e=!0;else if(l!==4&&(l===27&&(bc(t,s),s=null,ns(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function Mc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),bc(t,s),_e=!0;else if(l!==4&&(l===27&&(bc(t,s),s=null,ns(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,s),t=t.sibling;t!==null;)Mc(t,n,a,s),t=t.sibling}function vx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Ln(n,s,a),n[Ct]=t,n[It]=a}catch(u){Ve(t,t.return,u)}}var Ec=!1,ai=null;function Sx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ec=!0)}var qi=null;function yx(){var t=qi;return qi=null,t}var jn=0;function br(t,n,a,s,l){return jn=0,bx(t.child,n,a,s,l)}function bx(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var M=Kh(g);s.push(M),M.view&&(u=!0)}else u||Kh(g).view&&(u=!0);Ec=!0,yg(g,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||bx(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function Yi(t,n){for(;t!==null;)t.tag===5?bg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Yi(t.child,n)),t=t.sibling}function Tc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Tc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(br(t,a,n,null,!1)||Yi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=oa(s,a),u=la(s.default,a.paired?s.share:s.enter);u!=="none"?br(t,l,u,null,!1)?(Tc(t),a.paired||n||Dr(t,s.onEnter)):Yi(t.child,!1):Tc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Tc(t)}function mh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=la(a.default,a.share);if(u!=="none"&&(br(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Dr(t,a.onShare)):Yi(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function xh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=la(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(br(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),Dr(t,n.onShare)):Dr(t,n.onExit):Yi(t.child,!1)),ai!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t),t=t.sibling;else ai!==null&&mh(t)}function Mx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&br(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Mx(t);t=t.sibling}}function gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Yi(t.child,!1))}gh(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,Yi(t.child,!1),gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else gh(t)}function Ex(t){for(t=t.child;t!==null;)t.tag===30?Yi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ex(t),t=t.sibling}function _h(t,n,a,s,l,u,g){for(var M=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&jn<u.length){var j=u[jn],st=Kh(B);(j.view||st.view)&&(M=!0);var mt;if(mt=(t.flags&4)===0)if(st.clip)mt=!0;else{mt=j.rect;var k=st.rect;mt=mt.y!==k.y||mt.x!==k.x||mt.height!==k.height||mt.width!==k.width}mt&&(t.flags|=4),st.abs?st=!j.abs:(j=j.rect,st=st.rect,st=j.height!==st.height||j.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&yg(B,jn===0?a:a+"_"+jn,l),M&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(B,jn===0?s:s+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:_h(t,n.child,a,s,l,u,g)&&(M=!0));n=n.sibling}return M}function Tx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=oa(a,s),u=la(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var M=t.child;jn=0,l=_h(s,M,l,l,u,g,!1),(t.flags&4)!==0&&l&&Dr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Tx(t);t=t.sibling}}var En=!1,Be=!1,Wi=!1,vh=!1,Ax=typeof WeakSet=="function"?WeakSet:Set,Tn=null,ji=!1,Yo=!1,Rc=!1,Sh=!1;function gy(t,n,a){if(t=t.containerInfo,qh=Hr,t=Dm(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var M=0,B=-1,j=-1,st=0,mt=0,k=t,it=null;e:for(;;){for(var Lt;k!==s||u!==0&&k.nodeType!==3||(B=M+u),k!==g||l!==0&&k.nodeType!==3||(j=M+l),k.nodeType===3&&(M+=k.nodeValue.length),(Lt=k.firstChild)!==null;)it=k,k=Lt;for(;;){if(k===t)break e;if(it===s&&++st===u&&(B=M),it===g&&++mt===l&&(j=M),(Lt=k.nextSibling)!==null)break;k=it,it=k.parentNode}k=Lt}s=B===-1||j===-1?null:{start:B,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yh={focusedElem:t,selectionRange:s},Hr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&xh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&Sx(t),Cc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&xh(s),Cc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&Sx(t),Cc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&Mx(t),Cc(a))}}ai=null}function Cc(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Is(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(M){Ve(n,n.return,M)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=oa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&br(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Rx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(t,a),s&4&&ko(5,a);break;case 1:if(Zi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ve(a,a.return,g)}else{var l=Is(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ve(a,a.return,g)}}s&64&&mx(a),s&512&&ki(a,a.return);break;case 3:if(Zi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{a0(t,n)}catch(g){Ve(a,a.return,g)}}break;case 27:n===null&&s&4&&vx(a);case 26:case 5:Zi(t,a),n===null&&s&4&&uh(a),s&512&&ki(a,a.return);break;case 12:Zi(t,a);break;case 31:Zi(t,a),s&4&&Ux(t,a);break;case 13:Zi(t,a),s&4&&Nx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=wy.bind(null,a),ub(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var u=n!==null&&n.memoizedState!==null||Be;n=En,l=Be,En=s,(Be=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Zi(t,a),En=n,Be=l}break;case 30:Zi(t,a),s&512&&ki(a,a.return);break;case 7:s&512&&ki(a,a.return);default:Zi(t,a)}}function yh(t,n){for(t=t.child;t!==null;)Cx(t,n),t=t.sibling}function Cx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(B){Ve(t,t.return,B)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,_e=!0}catch(B){Ve(t,t.return,B)}break;case 18:try{var M=t.stateNode;n?Sg(M,!0):Sg(t.stateNode,!1)}catch(B){Ve(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Cx(a,s);break t;case 22:a.memoizedState===null&&bh(a,s);break t;default:bh(a,s)}}t=t.sibling}}function wx(t){var n=t.alternate;n!==null&&(t.alternate=null,wx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ke(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Zn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)Dx(t,n,a),a=a.sibling}function Dx(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ue,a)}catch{}switch(a.tag){case 26:Be||Nn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||Nn(a,n),qo(a);var s=en,l=Zn;ns(a.type)&&(en=a.stateNode,Zn=!1),Ci(t,n,a),Og(a.stateNode,a.type,a.memoizedProps),en=s,Zn=l;break;case 5:Be||Nn(a,n),qo(a);case 6:if(a.tag===6&&qo(a),s=en,l=Zn,en=null,Ci(t,n,a),en=s,Zn=l,en!==null)if(Zn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),_e=!0}catch(u){Ve(a,n,u)}else try{en.removeChild(a.stateNode),_e=!0}catch(u){Ve(a,n,u)}break;case 18:en!==null&&(Zn?(t=en,vg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Gr(t)):vg(en,a.stateNode));break;case 4:s=en,l=Zn,en=a.stateNode.containerInfo,Zn=!0,Ci(t,n,a),en=s,Zn=l;break;case 0:case 11:case 14:case 15:Za(2,a,n),Be||Za(4,a,n),Ci(t,n,a);break;case 1:Be||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&xx(a,n,s)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Be=(s=Be)||a.memoizedState!==null,Ci(t,n,a),Be=s;break;case 30:Nn(a,n),Ci(t,n,a);break;case 7:Be||Nn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function Ux(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Gr(t)}catch(a){Ve(n,n.return,a)}}}function Nx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Gr(t)}catch(a){Ve(n,n.return,a)}}function _y(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ax),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ax),n;default:throw Error(r(435,t.tag))}}function wc(t,n){var a=_y(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Dy.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,M=n,B=M;t:for(;B!==null;){switch(B.tag){case 27:if(ns(B.type)){en=B.stateNode,Zn=!1;break t}break;case 5:en=B.stateNode,Zn=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,Zn=!0;break t}B=B.return}if(en===null)throw Error(r(160));Dx(g,M,u),en=null,Zn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Lx(n,t,a),n=n.sibling}var wi=null;function Lx(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}Vn(n,t,a),Xn(t),l&4&&(Za(3,t,t.return),ko(3,t),Za(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),l&512&&(Be||s===null||Nn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=wi,Vn(n,t,a),Xn(t),l&512&&(Be||s===null||Nn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=xg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ne]||s[Ct]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Ln(s,n,a),s[Ct]=t,Oe(s),n=s;break t;case"link":if(u=Hg("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Hg("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ct]=t,Oe(s),n=s}t.stateNode=n}else En||rd(u,t.type,t.stateNode);else t.stateNode=Fg(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Be||n.parentNode.removeChild(n)):l.count--,a===null?En||rd(u,t.type,t.stateNode):Fg(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),l&512&&(Be||s===null||Nn(s,s.return)),s!==null&&l&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Wi,Wi=!1,Vn(n,t,a),Wi=u,Xn(t),l&512&&(Be||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{ar(n,""),_e=!0}catch(st){Ve(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(vh=!0);break;case 6:if(Vn(n,t,a),Xn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,_e=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(_e=!1,kc=null,u=wi,wi=el(n.containerInfo),Vn(n,t,a),wi=u,Xn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Gr(n.containerInfo)}catch(st){Ve(t,t.return,st)}vh&&(vh=!1,Ox(t)),_e=!1;break;case 4:l=Wi,Wi=En,s=tm(),u=wi,wi=el(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),wi=u,_e&&Yo&&(Rc=!0),_e=s,Wi=l;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nc=H()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var M=En,B=Be,j=Wi;En=M||u,Wi=j||u,Be=B||g,Vn(n,t,a),Be=B,Wi=j,En=M,Xn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||En||Be||(n=g||Be,a=En,s=Be,En=u||En,Be=n,Ka(t,2),En=a,Be=s),!u&&Wi||yh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:l&512&&(Be||s===null||Nn(s,s.return)),l=tm(),u=Yo,g=(a&335544064)===a,M=t.memoizedProps,Yo=g&&la(M.default,M.update)!=="none",Vn(n,t,a),Xn(t),g&&s!==null&&_e&&(t.flags|=4),Yo=u,_e=l;break;case 21:break;case 7:l&512&&(Be||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(_x(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(ch(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(lh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var M=a.stateNode,B=hh(t);Mc(t,B,M,g);break;case 5:var j=a.stateNode;a.flags&32&&(ar(j,""),a.flags&=-33);var st=hh(t);Mc(t,st,j,g);break;case 3:case 4:var mt=a.stateNode.containerInfo,k=hh(t);dh(t,k,mt,g);break;default:throw Error(r(161))}}catch(it){Ve(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ox(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ox(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Hr=!0,n.reset(),Hr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Px(n,t),n=n.sibling;else Tx(n)}function Px(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(Sh=ji=!1,yx(),Mr(n,t),!ji&&!Rc){if(t=qi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];bg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}qi=null;break;case 5:Mr(n,t);break;case 4:s=ji,ji=!1,Mr(n,t),ji&&(Rc=!0),ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Mr(n,t));break;case 30:s=ji,l=yx(),ji=!1,Mr(n,t),ji&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=oa(u,g),g=oa(a.memoizedProps,g);var M=la(u.default,u.update);M==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=_h(t,a,n,g,M,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Dr(t,t.memoizedProps.onUpdate),qi=l):l!==null&&(l.push.apply(l,qi),qi=l),ji=(t.flags&32)!==0?!0:s;break;default:Mr(n,t)}}function Zi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Rx(t,n.alternate,n),n=n.sibling}function Ka(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Za(4,a,a.return),Ka(a,s);break;case 1:Nn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&xx(a,a.return,l),Ka(a,s);break;case 27:(s&2)!==0&&Og(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||qo(a),Ka(a,s);break;case 6:qo(a);break;case 26:Nn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Be||l.parentNode.removeChild(l),Ka(a,s);break;case 22:a.memoizedState===null&&Ka(a,s);break;case 30:Nn(a,a.return),Ka(a,s);break;case 7:Nn(a,a.return);default:Ka(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,M=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Di(l,u,a),ko(4,u);break;case 1:if(Di(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ve(s,s.return,st)}if(s=u,l=s.updateQueue,l!==null){var B=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)i0(j[l],B)}catch(st){Ve(s,s.return,st)}}M&&g&64&&mx(u),ki(u,u.return);break;case 27:(a&2)!==0&&vx(u);case 5:u.tag!==5&&u.tag!==27||gx(u),Di(l,u,a),M&&s===null&&g&4&&uh(u),ki(u,u.return);break;case 6:gx(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||En||rd(el(B.ownerDocument),u.type,B),Di(l,u,a),M&&s===null&&g&4&&uh(u),ki(u,u.return);break;case 12:Di(l,u,a);break;case 31:Di(l,u,a),M&&g&4&&Ux(l,u);break;case 13:Di(l,u,a),M&&g&4&&Nx(l,u);break;case 22:u.memoizedState===null&&Di(l,u,a),ki(u,u.return);break;case 30:Di(l,u,a),ki(u,u.return);break;case 7:ki(u,u.return);default:Di(l,u,a)}n=n.sibling}}function Mh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function Eh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function Si(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)zx(t,n,a,s),n=n.sibling;else l&&Ex(n)}function zx(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,s),u&2048&&ko(9,n);break;case 1:Si(t,n,a,s);break;case 3:Si(t,n,a,s),l&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Uo(u)));break;case 12:if(u&2048){Si(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,M=g.id,B=g.onPostCommit;typeof B=="function"&&B(M,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(j){Ve(n,n.return,j)}}else Si(t,n,a,s);break;case 31:Si(t,n,a,s);break;case 13:Si(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,M=n.alternate,n.memoizedState!==null?(l&&M!==null&&M.memoizedState===null&&Ac(M),g._visibility&2?Si(t,n,a,s):Wo(t,n)):(l&&M!==null&&M.memoizedState!==null&&Ac(n),g._visibility&2?Si(t,n,a,s):(g._visibility|=2,Er(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Mh(M,n);break;case 24:Si(t,n,a,s),u&2048&&Eh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Yi(u.child,!0),Yi(n.child,!0))),Si(t,n,a,s);break;default:Si(t,n,a,s)}}function Er(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,M=a,B=s,j=g.flags;switch(g.tag){case 0:case 11:case 15:Er(u,g,M,B,l),ko(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?Er(u,g,M,B,l):Wo(u,g):(st._visibility|=2,Er(u,g,M,B,l)),l&&j&2048&&Mh(g.alternate,g);break;case 24:Er(u,g,M,B,l),l&&j&2048&&Eh(g.alternate,g);break;default:Er(u,g,M,B,l)}n=n.sibling}}function Wo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Wo(a,s),l&2048&&Mh(s.alternate,s);break;case 24:Wo(a,s),l&2048&&Eh(s.alternate,s);break;default:Wo(a,s)}n=n.sibling}}var Bs=8192;function Fs(t,n,a){if(t.subtreeFlags&Bs)for(t=t.child;t!==null;)Ix(t,n,a),t=t.sibling}function Ix(t,n,a){switch(t.tag){case 26:Fs(t,n,a),t.flags&Bs&&(t.memoizedState!==null?Eb(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&kg(a,t)));break;case 5:Fs(t,n,a),t.flags&Bs&&(t=t.stateNode,(n&335544128)===n&&kg(a,t));break;case 3:case 4:var s=wi;wi=el(t.stateNode.containerInfo),Fs(t,n,a),wi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Bs,Bs=16777216,Fs(t,n,a),Bs=s):Fs(t,n,a));break;case 30:if((t.flags&Bs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}Fs(t,n,a);break;default:Fs(t,n,a)}}function Bx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Hx(s,t)}Bx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fx(t),t=t.sibling}function Fx(t){switch(t.tag){case 0:case 11:case 15:jo(t),t.flags&2048&&Za(9,t,t.return);break;case 3:jo(t);break;case 12:jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):jo(t);break;default:jo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Hx(s,t)}Bx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Za(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function Hx(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,u=s.return;if(wx(s),s===a){Tn=null;break t}if(l!==null){l.return=u,Tn=l;break t}Tn=u}}}var vy={getCacheForType:function(t){var n=wn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(hn).controller.signal}},Sy=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,Me=null,Re=0,Ge=0,si=null,Qa=!1,Tr=!1,Th=!1,ga=0,sn=0,Ja=0,Hs=0,Uc=0,ri=0,Ar=0,Zo=null,Kn=null,Ah=!1,Nc=0,Gx=0,Lc=1/0,Oc=null,$a=null,nn=0,Ui=null,Gs=null,Ki=0,Rh=0,Ch=null,Vx=null,Rr=null,Cr=null,wr=null,Ko=0,Pc=null;function oi(){return(Ie&2)!==0&&Re!==0?Re&-Re:Mt.T!==null?Bh():ft()}function Xx(){if(ri===0)if((Re&536870912)===0||be){var t=vs;vs<<=1,(vs&3932160)===0&&(vs=262144),ri=t}else ri=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ri}function Dr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Mg(oa(t.memoizedProps,a))),Cr===null&&(Cr=[]),Cr.push(n.bind(null,s))}}function Qn(t,n,a){(t===Qe&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Ur(t,0),ts(t,Re,ri,!1)),bs(t,a),((Ie&2)===0||t!==Qe)&&(t===Qe&&((Ie&2)===0&&(Hs|=a),sn===4&&ts(t,Re,ri,!1)),Qi(t))}function kx(t,n,a){if((Ie&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Hi(t,n),l=s?My(t,n):Dh(t,n,!0),u=s;do{if(l===0){Tr&&!s&&ts(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!yy(a)){l=Dh(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var M=t;l=Zo;var B=M.current.memoizedState.isDehydrated;if(B&&(Ur(M,g).flags|=256),g=Dh(M,g,!1),g!==2&&g!==6){if(Th&&!B){M.errorRecoveryDisabledLanes|=u,Hs|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Ur(t,0),ts(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ts(s,n,ri,!Qa);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Nc+300-H(),10<l)){if(ts(s,n,ri,!Qa),ys(s,0,!0)!==0)break t;Ki=n,s.timeoutHandle=Zh(qx.bind(null,s,a,Kn,Oc,Ah,n,ri,Hs,Ar,Qa,u,"Throttled",-0,0),l);break t}qx(s,a,Kn,Oc,Ah,n,ri,Hs,Ar,Qa,u,null,-0,0)}}break}while(!0);Qi(t)}function qx(t,n,a,s,l,u,g,M,B,j,st,mt,k,it){t.timeoutHandle=-1;var Lt=n.subtreeFlags,Yt=(u&335544064)===u;if(mt=null,(Yt||Lt&8192||(Lt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},ai=null,Ix(n,u,mt),Yt&&(Lt=mt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=al.bind(Lt),Yt.finished.then(Lt,Lt))),Lt=(u&62914560)===u?Nc-H():(u&4194048)===u?Gx-H():0,Lt=Tb(mt,Lt),Lt!==null)){Ki=u,t.cancelPendingCommit=Lt($x.bind(null,t,n,u,a,s,l,g,M,B,j,st,mt,null,k,it)),ts(t,u,g,!j);return}$x(t,n,u,a,s,l,g,M,B,j,st,mt)}function yy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ni(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ts(t,n,a,s){n=go(t,n),n&=~Uc,n&=~Hs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Fn(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&Nl(t,a,n)}function zc(){return(Ie&6)===0?(Qo(0),!1):!0}function wh(){if(Me!==null){if(Ge===0)var t=Me.return;else t=Me,fa=Cs=null,If(t),gr=null,Oo=0,t=Me;for(;t!==null;)px(t.alternate,t),t=t.return;Me=null}}function Ur(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,qy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ki=0,wh(),Qe=t,Me=a=ca(t.current,null),Re=n,Ge=0,si=null,Qa=!1,Tr=Hi(t,n),Th=!1,Ar=ri=Uc=Hs=Ja=sn=0,Kn=Zo=null,Ah=!1,ga=go(t,n),kl(),a}function Yx(t,n){me=null,Mt.H=mc,n===xr||n===ec?(n=$m(),Ge=3):n===Ef?(n=$m(),Ge=4):Ge=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,Me===null&&(sn=1,xc(t,xi(n,t.current)))}function Wx(){var t=Dn.current;return t===null?!0:(Re&4194048)===Re?zn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===zn:!1}function jx(){var t=Mt.H;return Mt.H=mc,t===null?mc:t}function Zx(){var t=Mt.A;return Mt.A=vy,t}function Ic(){sn=4,Qa||(Re&4194048)!==Re&&Dn.current!==null||(Tr=!0),(Ja&134217727)===0&&(Hs&134217727)===0||Qe===null||ts(Qe,Re,ri,!1)}function Dh(t,n,a){var s=Ie;Ie|=2;var l=jx(),u=Zx();(Qe!==t||Re!==n)&&(Oc=null,Ur(t,n)),n=!1;var g=sn;t:do try{if(Ge!==0&&Me!==null){var M=Me,B=si;switch(Ge){case 8:wh(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var j=Ge;if(Ge=0,si=null,Nr(t,M,B,j),a&&Tr){g=0;break t}break;default:j=Ge,Ge=0,si=null,Nr(t,M,B,j)}}by(),g=sn;break}catch(st){Yx(t,st)}while(!0);return n&&t.shellSuspendCounter++,fa=Cs=null,Ie=s,Mt.H=l,Mt.A=u,Me===null&&(Qe=null,Re=0,kl()),g}function by(){for(;Me!==null;)Kx(Me)}function My(t,n){var a=Ie;Ie|=2;var s=jx(),l=Zx();Qe!==t||Re!==n?(Oc=null,Lc=H()+500,Ur(t,n)):Tr=Hi(t,n);t:do try{if(Ge!==0&&Me!==null){n=Me;var u=si;e:switch(Ge){case 1:Ge=0,si=null,Nr(t,n,u,1);break;case 2:case 9:if(Qm(u)){Ge=0,si=null,Qx(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==t||(Ge=7),Qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:Qm(u)?(Ge=0,si=null,Qx(n)):(Ge=0,si=null,Nr(t,n,u,7));break;case 5:var g=null;switch(Me.tag){case 26:g=Me.memoizedState;case 5:case 27:var M=Me;if(g?Vg(g):M.stateNode.complete){Ge=0,si=null;var B=M.sibling;if(B!==null)Me=B;else{var j=M.return;j!==null?(Me=j,Bc(j)):Me=null}break e}}Ge=0,si=null,Nr(t,n,u,5);break;case 6:Ge=0,si=null,Nr(t,n,u,6);break;case 8:wh(),sn=6;break t;default:throw Error(r(462))}}Ey();break}catch(st){Yx(t,st)}while(!0);return fa=Cs=null,Mt.H=s,Mt.A=l,Ie=a,Me!==null?0:(Qe=null,Re=0,kl(),sn)}function Ey(){for(;Me!==null&&!Gt();)Kx(Me)}function Kx(t){var n=hx(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Bc(t):Me=n}function Qx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=sx(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=sx(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:If(n);var s=n;s===Mn&&(be?(Kl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Kl(s),be=!0));default:px(a,n),n=Me=Hm(n,ga),n=hx(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Bc(t):Me=n}function Nr(t,n,a,s){fa=Cs=null,If(n),gr=null,Oo=0;var l=n.return;try{if(fy(t,l,n,a,Re)){sn=1,xc(t,xi(a,t.current)),Me=null;return}}catch(u){if(l!==null)throw Me=l,u;sn=1,xc(t,xi(a,t.current)),Me=null;return}n.flags&32768?(be||s===1?t=!0:Tr||(Re&536870912)!==0?t=!1:(Qa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Jx(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){Jx(n,Qa);return}t=n.return;var a=my(n.alternate,n,ga);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);sn===0&&(sn=5)}function Jx(t,n){do{var a=xy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);sn=6,Me=null}function $x(t,n,a,s,l,u,g,M,B,j,st,mt){t.cancelPendingCommit=null;do Fc();while(nn!==0);if((Ie&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Me=Qe=null,Re=0),Gs=n,Ui=t,Ki=a,Ch=l,Vx=s,Ty(t,n,a,g,M,B,mt)}}function Ty(t,n,a,s,l,u,g){var M=n.lanes|n.childLanes;if(Rh=M,M|=ff,Gu(t,a,M,s,l,u),Cr=null,(a&335544064)===a?(wr=$S(t),s=10262):(wr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Uy(Tt,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ec=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null,l=Pt.p,Pt.p=2,u=Ie,Ie|=4;try{gy(t,n,a)}finally{Ie=u,Pt.p=l,Mt.T=s}}nn=1,Ec?Rr=Qy(g,t.containerInfo,wr,Uh,Nh,Ry,Lh,Oh,Ay):(Uh(),Nh(),Lh())}function Ay(t){if(nn!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function Ry(){nn===3&&(nn=0,Px(Gs,Ui),nn=4)}function Uh(){if(nn===1){nn=0;var t=Ui,n=Gs,a=Ki,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null;var l=Pt.p;Pt.p=2;var u=Ie;Ie|=4;try{Yo=Rc=!1,Lx(n,t,a),a=Yh;var g=Dm(t.containerInfo),M=a.focusedElem,B=a.selectionRange;if(g!==M&&M&&M.ownerDocument&&wm(M.ownerDocument.documentElement,M)){if(B!==null&&rf(M)){var j=B.start,st=B.end;if(st===void 0&&(st=j),"selectionStart"in M)M.selectionStart=j,M.selectionEnd=Math.min(st,M.value.length);else{var mt=M.ownerDocument||document,k=mt&&mt.defaultView||window;if(k.getSelection){var it=k.getSelection(),Lt=M.textContent.length,Yt=Math.min(B.start,Lt),xe=B.end===void 0?Yt:Math.min(B.end,Lt);!it.extend&&Yt>xe&&(g=xe,xe=Yt,Yt=g);var W=Cm(M,Yt),V=Cm(M,xe);if(W&&V&&(it.rangeCount!==1||it.anchorNode!==W.node||it.anchorOffset!==W.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var et=mt.createRange();et.setStart(W.node,W.offset),it.removeAllRanges(),Yt>xe?(it.addRange(et),it.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),it.addRange(et))}}}}for(mt=[],it=M;it=it.parentNode;)it.nodeType===1&&mt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<mt.length;M++){var pt=mt[M];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Hr=!!qh,Yh=qh=null}finally{Ie=u,Pt.p=l,Mt.T=s}}t.current=n,nn=2}}function Nh(){if(nn===2){nn=0;var t=Ui,n=Gs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var s=Pt.p;Pt.p=2;var l=Ie;Ie|=4;try{Rx(t,n.alternate,n)}finally{Ie=l,Pt.p=s,Mt.T=a}}nn=3}}function Lh(){if(nn===4||nn===3){nn=0;var t=Rr;Rr=null,ce();var n=Ui,a=Gs,s=Ki,l=Vx,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Gs=Ui=null,tg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&($a=null),ct(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ue,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,u=Pt.p,Pt.p=2,Mt.T=null;try{for(var g=n.onRecoverableError,M=0;M<l.length;M++){var B=l[M];g(B.value,{componentStack:B.stack})}}finally{Mt.T=a,Pt.p=u}}if(l=Cr,g=wr,wr=null,l!==null&&(Cr=null,g===null&&(g=[]),t!==null))for(B=0;B<l.length;B++)a=(0,l[B])(g),a!==void 0&&t.finished.finally(a);(Ki&3)!==0&&Fc(),Qi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Pc?Ko++:(Ko=0,Pc=n):(Ko=0,Pc=null),Qo(0)}}function tg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function Fc(){return Rr!==null&&(Rr.skipTransition(),Rr=null),Uh(),Nh(),Lh(),Oh()}function Oh(){if(nn!==5)return!1;var t=Ui,n=Rh;Rh=0;var a=ct(Ki),s=Mt.T,l=Pt.p;try{Pt.p=32>a?32:a,Mt.T=null,a=Ch,Ch=null;var u=Ui,g=Ki;if(nn=0,Gs=Ui=null,Ki=0,(Ie&6)!==0)throw Error(r(331));var M=Ie;if(Ie|=4,Fx(u.current),zx(u,u.current,g,a),Ie=M,Qo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ue,u)}catch{}return!0}finally{Pt.p=l,Mt.T=s,tg(t,n)}}function eg(t,n,a){n=xi(a,n),n=Qf(t.stateNode,n,2),t=qa(t,n,2),t!==null&&(bs(t,2),Qi(t))}function Ve(t,n,a){if(t.tag===3)eg(t,t,a);else for(;n!==null;){if(n.tag===3){eg(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&($a===null||!$a.has(s))){t=xi(a,t),a=Q0(2),s=qa(n,a,2),s!==null&&(J0(a,s,n,t),bs(s,2),Qi(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Sy;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Th=!0,l.add(a),t=Cy.bind(null,t,n,a),n.then(t,t))}function Cy(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Re&a)===a&&((sn===4||sn===3&&(Re&62914560)===Re&&300>H()-Nc)&&(Ie&2)===0?Ur(t,0):Uc|=a,Ar===Re&&(Ar=0)),Qi(t)}function ng(t,n){n===0&&(n=Ul()),t=Ts(t,n),t!==null&&(bs(t,n),Qi(t))}function wy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ng(t,a)}function Dy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ng(t,a)}function Uy(t,n){return ne(t,n)}var Lr=null,Or=null,zh=!1,Hc=!1,Ih=!1,es=0;function Qi(t){t!==Or&&t.next===null&&(Or===null?Lr=Or=t:Or=Or.next=t),Hc=!0,zh||(zh=!0,Ly())}function Qo(t,n){if(!Ih&&Hc){Ih=!0;do for(var a=!1,s=Lr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,M=s.pingedLanes;u=(1<<31-Fn(42|t)+1)-1,u&=l&~(g&~M),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,rg(s,u))}else u=Re,u=ys(s,s===Qe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Hi(s,u)||(a=!0,rg(s,u));s=s.next}while(a);Ih=!1}}function Ny(){ig()}function ig(){Hc=zh=!1;var t=0;es!==0&&ky()&&(t=es);for(var n=H(),a=null,s=Lr;s!==null;){var l=s.next,u=ag(s,n);u===0?(s.next=null,a===null?Lr=l:a.next=l,l===null&&(Or=a)):(a=s,(t!==0||(u&3)!==0)&&(Hc=!0)),s=l}nn!==0&&nn!==5||Qo(t),es!==0&&(es=0)}function ag(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Fn(u),M=1<<g,B=l[g];B===-1?((M&a)===0||(M&s)!==0)&&(l[g]=Dl(M,n)):B<=n&&(t.expiredLanes|=M),u&=~M}if(n=Qe,a=Re,a=ys(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&te(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Hi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&te(s),ct(a)){case 2:case 8:a=Nt;break;case 32:a=Tt;break;case 268435456:a=qt;break;default:a=Tt}return s=sg.bind(null,t),a=ne(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&te(s),t.callbackPriority=2,t.callbackNode=null,2}function sg(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var s=Re;return s=ys(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(kx(t,s,n),ag(t,H()),t.callbackNode!=null&&t.callbackNode===a?sg.bind(null,t):null)}function rg(t,n){if(Fc())return null;kx(t,n,!0)}function Ly(){Yy(function(){(Ie&6)!==0?ne(Ut,Ny):ig()})}function Bh(){if(es===0){var t=Us;t===0&&(t=Oa,Oa<<=1,(Oa&261888)===0&&(Oa=256)),es=t}return es}function og(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Oy(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=og((l[It]||null).action),g=s.submitter;g&&(n=(n=g[It]||null)?og(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var M=new Hl("action","action",null,s,l);t.push({event:M,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(es!==0){var B=new FormData(l,g);Yf(a,{pending:!0,data:B,method:l.method,action:u},null,B)}}else typeof u=="function"&&(M.preventDefault(),B=new FormData(l,g),Yf(a,{pending:!0,data:B,method:l.method,action:u},u,B))},currentTarget:l}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],Py=Hh.toLowerCase(),zy=Hh[0].toUpperCase()+Hh.slice(1);Ri(Py,"on"+zy)}Ri(Lm,"onAnimationEnd"),Ri(Om,"onAnimationIteration"),Ri(Pm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(qS,"onTransitionRun"),Ri(YS,"onTransitionStart"),Ri(WS,"onTransitionCancel"),Ri(zm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jo));function lg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var M=s[g],B=M.instance,j=M.currentTarget;if(M=M.listener,B!==u&&l.isPropagationStopped())break t;u=M,l.currentTarget=j;try{u(l)}catch(st){Xl(st)}l.currentTarget=null,u=B}else for(g=0;g<s.length;g++){if(M=s[g],B=M.instance,j=M.currentTarget,M=M.listener,B!==u&&l.isPropagationStopped())break t;u=M,l.currentTarget=j;try{u(l)}catch(st){Xl(st)}l.currentTarget=null,u=B}}}}function Ee(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var s=t+"__bubble";a.has(s)||(cg(n,t,2,!1),a.add(s))}function Gh(t,n,a){var s=0;n&&(s|=4),cg(a,t,s,n)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Gc]){t[Gc]=!0,Pn.forEach(function(a){a!=="selectionchange"&&(Iy.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gc]||(n[Gc]=!0,Gh("selectionchange",!1,n))}}function cg(t,n,a,s){switch(Jg(n)){case 2:var l=wb;break;case 8:l=Db;break;default:l=ld}a=l.bind(null,n,a,t),l=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Xh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var M=s.stateNode.containerInfo;if(M===l)break;if(g===4)for(g=s.return;g!==null;){var B=g.tag;if((B===3||B===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;M!==null;){if(g=De(M),g===null)return;if(B=g.tag,B===5||B===6||B===26||B===27){s=u=g;continue t}M=M.parentNode}}s=s.return}cm(function(){var j=u,st=Wu(a),mt=[];t:{var k=Im.get(t);if(k!==void 0){var it=Hl,Lt=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":it=yS;break;case"focusin":Lt="focus",it=$u;break;case"focusout":Lt="blur",it=$u;break;case"beforeblur":case"afterblur":it=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=hm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=cS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=AS;break;case Lm:case Om:case Pm:it=hS;break;case zm:it=CS;break;case"scroll":case"scrollend":it=oS;break;case"wheel":it=DS;break;case"copy":case"cut":case"paste":it=pS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=pm;break;case"submit":it=ES;break;case"toggle":case"beforetoggle":it=NS}var Yt=(n&4)!==0,xe=!Yt&&(t==="scroll"||t==="scrollend"),W=Yt?k!==null?k+"Capture":null:k;Yt=[];for(var V=j,et;V!==null;){var pt=V;if(et=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||et===null||W===null||(pt=So(V,W),pt!=null&&Yt.push($o(V,pt,et))),xe)break;V=V.return}0<Yt.length&&(k=new it(k,Lt,null,a,st),mt.push({event:k,listeners:Yt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",it&&a!==Yu&&(Lt=a.relatedTarget||a.fromElement)&&(De(Lt)||Lt[Ft]))break t;(k||it)&&(Lt=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,k?(it=a.relatedTarget||a.toElement,k=j,it=it?De(it):null,it!==null&&(xe=f(it),Yt=it.tag,it!==xe||Yt!==5&&Yt!==27&&Yt!==6)&&(it=null)):(k=null,it=j),k!==it&&(Yt=hm,pt="onMouseLeave",W="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=pm,pt="onPointerLeave",W="onPointerEnter",V="pointer"),xe=k==null?Lt:He(k),et=it==null?Lt:He(it),Lt=new Yt(pt,V+"leave",k,a,st),Lt.target=xe,Lt.relatedTarget=et,pt=null,De(st)===j&&(Yt=new Yt(W,V+"enter",it,a,st),Yt.target=et,Yt.relatedTarget=xe,pt=Yt),xe=pt,Yt=k&&it?L(k,it,By):null,k!==null&&ug(mt,Lt,k,Yt,!1),it!==null&&xe!==null&&ug(mt,xe,it,Yt,!0)))}t:{if(k=j?He(j):window,it=k.nodeName&&k.nodeName.toLowerCase(),it==="select"||it==="input"&&k.type==="file")var Vt=bm;else if(Sm(k))if(Mm)Vt=VS;else{Vt=HS;var Ce=FS}else it=k.nodeName,!it||it.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?j&&qu(j.elementType)&&(Vt=bm):Vt=GS;if(Vt&&(Vt=Vt(t,j))){ym(mt,Vt,a,st);break t}Ce&&Ce(t,k,j)}switch(Ce=j?He(j):window,t){case"focusin":(Sm(Ce)||Ce.contentEditable==="true")&&(lr=Ce,of=j,Co=null);break;case"focusout":Co=of=lr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Um(mt,a,st);break;case"selectionchange":if(kS)break;case"keydown":case"keyup":Um(mt,a,st)}var Kt;if(ef)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else or?_m(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(mm&&a.locale!=="ko"&&(or||se!=="onCompositionStart"?se==="onCompositionEnd"&&or&&(Kt=um()):(za=st,Ku="value"in za?za.value:za.textContent,or=!0)),Ce=Vc(j,se),0<Ce.length&&(se=new dm(se,t,null,a,st),mt.push({event:se,listeners:Ce}),Kt?se.data=Kt:(Kt=vm(a),Kt!==null&&(se.data=Kt)))),(Kt=OS?PS(t,a):zS(t,a))&&(se=Vc(j,"onBeforeInput"),0<se.length&&(Ce=new dm("onBeforeInput","beforeinput",null,a,st),mt.push({event:Ce,listeners:se}),Ce.data=Kt)),Oy(mt,t,j,a,st)}lg(mt,n)})}function $o(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=So(t,a),l!=null&&s.unshift($o(t,l,u)),l=So(t,n),l!=null&&s.push($o(t,l,u))),t.tag===3)return s;t=t.return}return[]}function By(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function ug(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var M=a,B=M.alternate,j=M.stateNode;if(M=M.tag,B!==null&&B===s)break;M!==5&&M!==26&&M!==27||j===null||(B=j,l?(j=So(a,u),j!=null&&g.unshift($o(a,j,B))):l||(j=So(a,u),j!=null&&g.push($o(a,j,B)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var Fy=/\r\n?/g,Hy=/\u0000|\uFFFD/g;function fg(t){return(typeof t=="string"?t:""+t).replace(Fy,`
`).replace(Hy,"")}function hg(t,n){return n=fg(n),fg(t)===n}function Xe(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ar(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ar(t,""+s);else return;break;case"className":Pl(t,"class",s);break;case"tabIndex":Pl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,s);break;case"style":om(t,s,u);return;case"data":if(n!=="object"){Pl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",l.name,l,null),Xe(t,n,"formEncType",l.formEncType,l,null),Xe(t,n,"formMethod",l.formMethod,l,null),Xe(t,n,"formTarget",l.formTarget,l,null)):(Xe(t,n,"encType",l.encType,l,null),Xe(t,n,"method",l.method,l,null),Xe(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Gi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Ol(t,"popover",s);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ol(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=sS.get(a)||a,Ol(t,a,s);else return}_e=!0}function kh(t,n,a,s,l,u){switch(a){case"style":om(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ar(t,s);else if(typeof s=="number"||typeof s=="bigint")ar(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pa.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}_e=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ol(t,a,s)}return}_e=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,u,g,a,null)}}l&&Xe(t,n,"srcSet",a.srcSet,a,null),s&&Xe(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var M=u=g=l=null,B=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var st=a[s];if(st!=null)switch(s){case"name":l=st;break;case"type":g=st;break;case"checked":B=st;break;case"defaultChecked":j=st;break;case"value":u=st;break;case"defaultValue":M=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:Xe(t,n,s,st,a,null)}}im(t,u,M,B,j,g,l,!1);return;case"select":Ee("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(M=a[l],M!=null))switch(l){case"value":u=M;break;case"defaultValue":g=M;break;case"multiple":s=M;default:Xe(t,n,l,M,a,null)}n=u,a=g,t.multiple=!!s,n!=null?ir(t,!!s,n,!1):a!=null&&ir(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(M=a[g],M!=null))switch(g){case"value":s=M;break;case"defaultValue":l=M;break;case"children":u=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(r(91));break;default:Xe(t,n,g,M,a,null)}sm(t,s,l,u);return;case"option":for(B in a)a.hasOwnProperty(B)&&(s=a[B],s!=null)&&(B==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Xe(t,n,B,s,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<Jo.length;s++)Ee(Jo[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,j,s,a,null)}return;default:if(qu(n)){for(st in a)a.hasOwnProperty(st)&&(s=a[st],s!==void 0&&kh(t,n,st,s,a,void 0));return}}for(M in a)a.hasOwnProperty(M)&&(s=a[M],s!=null&&Xe(t,n,M,s,a,null))}var Gy={};function Vy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,M=null,B=null,j=null,st=null;for(it in a){var mt=a[it];if(a.hasOwnProperty(it)&&mt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=mt;default:s.hasOwnProperty(it)||Xe(t,n,it,null,s,mt)}}for(var k in s){var it=s[k];if(mt=a[k],s.hasOwnProperty(k)&&(it!=null||mt!=null))switch(k){case"type":it!==mt&&(_e=!0),u=it;break;case"name":it!==mt&&(_e=!0),l=it;break;case"checked":it!==mt&&(_e=!0),j=it;break;case"defaultChecked":it!==mt&&(_e=!0),st=it;break;case"value":it!==mt&&(_e=!0),g=it;break;case"defaultValue":it!==mt&&(_e=!0),M=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==mt&&Xe(t,n,k,it,s,mt)}}Xu(t,g,M,B,j,st,u,l);return;case"select":it=g=M=k=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":it=B;default:s.hasOwnProperty(u)||Xe(t,n,u,null,s,B)}for(l in s)if(u=s[l],B=a[l],s.hasOwnProperty(l)&&(u!=null||B!=null))switch(l){case"value":u!==B&&(_e=!0),k=u;break;case"defaultValue":u!==B&&(_e=!0),M=u;break;case"multiple":u!==B&&(_e=!0),g=u;default:u!==B&&Xe(t,n,l,u,s,B)}n=M,a=g,s=it,k!=null?ir(t,!!a,k,!1):!!s!=!!a&&(n!=null?ir(t,!!a,n,!0):ir(t,!!a,a?[]:"",!1));return;case"textarea":it=k=null;for(M in a)if(l=a[M],a.hasOwnProperty(M)&&l!=null&&!s.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Xe(t,n,M,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(_e=!0),k=l;break;case"defaultValue":l!==u&&(_e=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Xe(t,n,g,l,s,u)}am(t,k,it);return;case"option":for(var Lt in a)k=a[Lt],a.hasOwnProperty(Lt)&&k!=null&&!s.hasOwnProperty(Lt)&&(Lt==="selected"?t.selected=!1:Xe(t,n,Lt,null,s,k));for(B in s)k=s[B],it=a[B],s.hasOwnProperty(B)&&k!==it&&(k!=null||it!=null)&&(B==="selected"?(k!==it&&(_e=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol"):Xe(t,n,B,k,s,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)k=a[Yt],a.hasOwnProperty(Yt)&&k!=null&&!s.hasOwnProperty(Yt)&&Xe(t,n,Yt,null,s,k);for(j in s)if(k=s[j],it=a[j],s.hasOwnProperty(j)&&k!==it&&(k!=null||it!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Xe(t,n,j,k,s,it)}return;default:if(qu(n)){for(var xe in a)k=a[xe],a.hasOwnProperty(xe)&&k!==void 0&&!s.hasOwnProperty(xe)&&kh(t,n,xe,void 0,s,k);for(st in s)k=s[st],it=a[st],!s.hasOwnProperty(st)||k===it||k===void 0&&it===void 0||kh(t,n,st,k,s,it);return}}for(var W in a)k=a[W],a.hasOwnProperty(W)&&k!=null&&!s.hasOwnProperty(W)&&Xe(t,n,W,null,s,k);for(mt in s)k=s[mt],it=a[mt],!s.hasOwnProperty(mt)||k===it||k==null&&it==null||Xe(t,n,mt,k,s,it)}function dg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Xy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,M=l.duration;if(u&&M&&dg(g)){for(g=0,M=l.responseEnd,s+=1;s<a.length;s++){var B=a[s],j=B.startTime;if(j>M)break;var st=B.transferSize,mt=B.initiatorType;st&&dg(mt)&&(B=B.responseEnd,g+=st*(B<M?1:(M-j)/(B-j)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function tl(t){return t.nodeType===9?t:t.ownerDocument}function pg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function xg(t,n,a,s){return a=tl(a).createElement(t),a[Ct]=s,a[It]=n,Ln(a,t,n),Oe(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function ky(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,qy=typeof clearTimeout=="function"?clearTimeout:void 0,gg=typeof Promise=="function"?Promise:void 0,_g=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,Yy=typeof queueMicrotask=="function"?queueMicrotask:typeof gg<"u"?function(t){return gg.resolve(null).then(t).catch(Wy)}:Zh;function Wy(t){setTimeout(function(){throw t})}function ns(t){return t==="head"}function vg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Gr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var u=a.firstChild;u;){var g=u.nextSibling,M=u.nodeName;u[Ne]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&id(t.ownerDocument.body);a=l}while(a);Gr(n)}function Sg(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function yg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function bg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function jy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return jy(n,a,t)}function Zy(t){return t.documentElement.clientHeight}function Ky(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Qy(t,n,a,s,l,u,g,M,B){var j=n.nodeType===9?n:n.ownerDocument;try{var st=j.startViewTransition({update:function(){var k=j.defaultView,it=k.navigation&&k.navigation.transition,Lt=j.fonts.status;s();var Yt=[];if(Lt==="loaded"&&(Zy(j),j.fonts.status==="loading"&&Yt.push(j.fonts.ready)),Lt=Yt.length,t!==null)for(var xe=t.suspenseyImages,W=0,V=0;V<xe.length;V++){var et=xe[V];if(!et.complete){var pt=et.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<k.innerHeight&&pt.left<k.innerWidth){if(W+=Xg(et),W>qc){Yt.length=Lt;break}et=new Promise(Ky.bind(et)),Yt.push(et)}}}if(0<Yt.length)return k=Promise.race([Promise.all(Yt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,k]):k).then(u,u);if(l(),it)return it.finished.then(u,u);u()},types:a});j.__reactViewTransition=st;var mt=[];return st.ready.then(function(){for(var k=j.documentElement.getAnimations({subtree:!0}),it=0;it<k.length;it++){var Lt=k[it],Yt=Lt.effect,xe=Yt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){mt.push(Lt),Lt=Yt.getKeyframes();for(var W=xe=void 0,V=!0,et=0;et<Lt.length;et++){var pt=Lt[et],Vt=pt.width;if(xe===void 0)xe=Vt;else if(xe!==Vt){V=!1;break}if(Vt=pt.height,W===void 0)W=Vt;else if(W!==Vt){V=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}V&&xe!==void 0&&W!==void 0&&(Yt.setKeyframes(Lt),V=getComputedStyle(Yt.target,Yt.pseudoElement),V.width!==xe||V.height!==W)&&(V=Lt[0],V.width=xe,V.height=W,V=Lt[Lt.length-1],V.width=xe,V.height=W,Yt.setKeyframes(Lt))}}g()},function(k){j.__reactViewTransition===st&&(j.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&B(k)}finally{s(),l(),g()}}),st.finished.finally(function(){for(var k=0;k<mt.length;k++)mt[k].cancel();j.__reactViewTransition===st&&(j.__reactViewTransition=null),M()}),st}catch{return s(),l(),g(),null}}function Vs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Vs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Vs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Vs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Mg(t){return{name:t,group:new Vs("group",t),imagePair:new Vs("image-pair",t),old:new Vs("old",t),new:new Vs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Tg(u,t,n,a)===-1){var g=this,M=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(M=function(B){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Pr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:M,cleanup:l}),m(this._fragmentFiber.child,!1,Jy,t,M,s)}this._eventListeners=u}};function Jy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Tg(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=Pr(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,$y,t,a,l),s.splice(n,1),u!==null&&u()}};function $y(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Pr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Eg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Tg(t,n,a,s){if(t.length===0)return-1;s=Eg(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&Eg(u.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,Pr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,Pr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Ag,t,void 0,void 0)};function Ag(t,n){return t.tag===6?!1:(t=y(t),fb(t,n))}li.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ag(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=tl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,tb,t,void 0,void 0))};function tb(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,eb,t,void 0,void 0)};function eb(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,nb,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var s=Ni[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ni[n++]=s}Ni.length=n}};function nb(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],Jh=!1;function ib(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,hb(function(){Jh=!1;var s=Ni;Ni=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}li.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,ab,t,void 0,void 0),t};function ab(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),M=l.compareDocumentPosition(t),B=g&Node.DOCUMENT_POSITION_CONTAINED_BY||M&Node.DOCUMENT_POSITION_CONTAINED_BY;return M=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&M&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||B||M?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||sb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function sb(t,n,a,s,l){var u=De(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=L(a,u,O),n===null?n=!1:(m(n,!0,N,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=L(s,u,O),n===null?n=!1:(m(n,!0,D,u,s),u=_,U=_=null,n=u!==null)),n):!1}function Rg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Rg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Rg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function rb(t,n){return t=y(t),Cg(t,n),!1}function Cg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function wg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Pr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,M=0;M<Ni.length;M++){var B=Ni[M];(B.fragmentInstance!==n||B.observer!==u||B.instance!==t)&&(Ni[g++]=B)}Ni.length=g,u.observe(t)}),Cg(t,n))}function ob(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Pr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ib(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function lb(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function cb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Dg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ub(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Ug(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Ng(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function fb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function hb(t){_g(function(){_g(function(n){return t(n)})})}function Lg(t,n,a){switch(n=tl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Og(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Xe(t,n,s,null,Gy,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Gi&&(t.onclick=null),Ke(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ke(t)}var bi=new Map,Pg=new Set;function el(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=Pt.d;Pt.d={f:db,r:pb,D:mb,C:xb,L:gb,m:_b,X:Sb,S:vb,M:yb};function db(){var t=_a.f(),n=zc();return t||n}function pb(t){var n=Zt(t);n!==null&&n.tag===5&&n.type==="form"?I0(n):_a.r(t)}var zr=typeof document>"u"?null:document;function zg(t,n,a){var s=zr;if(s&&typeof n=="string"&&n){var l=pi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Pg.has(l)||(Pg.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Ln(n,"link",t),Oe(n),s.head.appendChild(n)))}}function mb(t){_a.D(t),zg("dns-prefetch",t,null)}function xb(t,n){_a.C(t,n),zg("preconnect",t,n)}function gb(t,n,a){_a.L(t,n,a);var s=zr;if(s&&t&&n){var l='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pi(a.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var u=l;switch(n){case"style":u=Ir(t);break;case"script":u=Br(t)}if(!(bi.has(u)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(nl(u))||n==="script"&&s.querySelector(il(u))))){var g=s.createElement("link");Ln(g,"link",t),n==="style"&&(g[Ze]=!0,g.onload=g.onerror=function(){aa(g)}),Oe(g),s.head.appendChild(g)}}}function _b(t,n){_a.m(t,n);var a=zr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Br(t)}if(!bi.has(u)&&(t=I({rel:"modulepreload",href:t},n),bi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(il(u)))return}s=a.createElement("link"),Ln(s,"link",t),Oe(s),a.head.appendChild(s)}}}function vb(t,n,a){_a.S(t,n,a);var s=zr;if(s&&t){var l=ye(s).hoistableStyles,u=Ir(t);n=n||"default";var g=l.get(u);if(!g){var M={loading:0,preload:null};if(g=s.querySelector(nl(u)))M.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(u))&&ad(t,a);var B=g=s.createElement("link");Oe(B),Ln(B,"link",t),B._p=new Promise(function(j,st){B.onload=j,B.onerror=st}),B.addEventListener("load",function(){M.loading|=1}),B.addEventListener("error",function(){M.loading|=2}),M.loading|=4,Xc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:M},l.set(u,g)}}}function Sb(t,n){_a.X(t,n);var a=zr;if(a&&t){var s=ye(a).hoistableScripts,l=Br(t),u=s.get(l);u||(u=a.querySelector(il(l)),u||(t=I({src:t,async:!0},n),(n=bi.get(l))&&sd(t,n),u=a.createElement("script"),Oe(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function yb(t,n){_a.M(t,n);var a=zr;if(a&&t){var s=ye(a).hoistableScripts,l=Br(t),u=s.get(l);u||(u=a.querySelector(il(l)),u||(t=I({src:t,async:!0,type:"module"},n),(n=bi.get(l))&&sd(t,n),u=a.createElement("script"),Oe(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Ig(t,n,a,s){var l=(l=Wt.current)?el(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ir(a.href),n=ye(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ir(a.href);var u=ye(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(nl(t)))?u._p||(g.instance=u,g.state.loading=5):(u=bi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,u)),bb(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Br(a),n=ye(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ir(t){return'href="'+pi(t)+'"'}function nl(t){return'link[rel="stylesheet"]['+t+"]"}function Bg(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function bb(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=aa.bind(null,n),Ln(n,"link",a),Oe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Br(t){return'[src="'+pi(t)+'"]'}function il(t){return"script[async]"+t}function Fg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Oe(s),s;var l=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Oe(s),Ln(s,"style",l),Xc(s,a.precedence,t),n.instance=s;case"stylesheet":l=Ir(a.href);var u=t.querySelector(nl(l));if(u)return n.state.loading|=4,n.instance=u,Oe(u),u;s=Bg(a),(l=bi.get(l))&&ad(s,l),u=(t.ownerDocument||t).createElement("link"),Oe(u);var g=u;return g._p=new Promise(function(M,B){g.onload=M,g.onerror=B}),Ln(u,"link",s),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Br(a.src),(l=t.querySelector(il(u)))?(n.instance=l,Oe(l),l):(s=a,(l=bi.get(u))&&(s=I({},a),sd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Oe(l),Ln(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Xc(s,a.precedence,t));return n.instance}function Xc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var M=s[g];if(M.dataset.precedence===n)u=M;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var kc=null;function Hg(t,n,a){if(kc===null){var s=new Map,l=kc=new Map;l.set(a,s)}else l=kc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[Ne]||u[Ct]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var M=s.get(g);M?M.push(u):s.set(g,[u])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Mb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Gg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Vg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Xg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function kg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Xg(n),t.suspenseyImages.push(n)),t=Ab.bind(t),n.decode().then(t,t))}function Eb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ir(s.href),u=n.querySelector(nl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=al.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Oe(u);return}u=n.ownerDocument||n,s=Bg(s),(l=bi.get(l))&&ad(s,l),u=u.createElement("link"),Oe(u);var g=u;g._p=new Promise(function(M,B){g.onload=M,g.onerror=B}),Ln(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=al.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function Tb(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*Xy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function qg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function al(){this.count--,qg(this)}function Ab(){this.imgCount--,qg(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(Rb,t),Yc=null,al.call(t))}function Rb(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var s=a.get(null);else{a=new Map,Yc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=al.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Fr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:ae,_currentValue2:ae,_threadCount:0};function Cb(t,n,a,s,l,u,g,M,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_o(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.hiddenUpdates=_o(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Yg(t,n,a,s,l,u,g,M,B,j,st,mt){return t=new Cb(t,n,a,g,B,j,st,mt,M),n=1,u===!0&&(n|=24),u=Wn(3,null,null,n),t.current=u,u.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Tf(u),t}function Wg(t){return t?(t=fr,t):fr}function jg(t,n,a,s,l,u){l=Wg(l),s.context===null?s.context=l:s.pendingContext=l,s=ka(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=qa(t,s,n),a!==null&&(Qn(a,t,n),Po(a,t,n))}function Zg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Zg(t,n),(t=t.alternate)&&Zg(t,n)}function Kg(t){if(t.tag===13||t.tag===31){var n=Ts(t,67108864);n!==null&&Qn(n,t,67108864),od(t,67108864)}}function Qg(t){if(t.tag===13||t.tag===31){var n=oi();n=K(n);var a=Ts(t,n);a!==null&&Qn(a,t,n),od(t,n)}}var Hr=!0;function wb(t,n,a,s){var l=Mt.T;Mt.T=null;var u=Pt.p;try{Pt.p=2,ld(t,n,a,s)}finally{Pt.p=u,Mt.T=l}}function Db(t,n,a,s){var l=Mt.T;Mt.T=null;var u=Pt.p;try{Pt.p=8,ld(t,n,a,s)}finally{Pt.p=u,Mt.T=l}}function ld(t,n,a,s){if(Hr){var l=cd(s);if(l===null)Xh(t,n,s,jc,a),$g(t,s);else if(Nb(l,t,n,a,s))s.stopPropagation();else if($g(t,s),n&4&&-1<Ub.indexOf(t)){for(;l!==null;){var u=Zt(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=di(u.pendingLanes);if(g!==0){var M=u;for(M.pendingLanes|=2,M.entangledLanes|=2;g;){var B=1<<31-Fn(g);M.entanglements[1]|=B,g&=~B}Qi(u),(Ie&6)===0&&(Lc=H()+500,Qo(0))}}break;case 31:case 13:M=Ts(u,2),M!==null&&Qn(M,u,2),zc(),od(u,2)}if(u=cd(s),u===null&&Xh(t,n,s,jc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Xh(t,n,s,null,a)}}function cd(t){return t=Wu(t),ud(t)}var jc=null;function ud(t){if(jc=null,t=De(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function Jg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case Ut:return 2;case Nt:return 8;case Tt:case yt:return 32;case qt:return 268435456;default:return 32}default:return 32}}var fd=!1,is=null,as=null,ss=null,sl=new Map,rl=new Map,rs=[],Ub="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $g(t,n){switch(t){case"focusin":case"focusout":is=null;break;case"dragenter":case"dragleave":as=null;break;case"mouseover":case"mouseout":ss=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(n.pointerId)}}function ol(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Zt(n),n!==null&&Kg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function Nb(t,n,a,s,l){switch(n){case"focusin":return is=ol(is,t,n,a,s,l),!0;case"dragenter":return as=ol(as,t,n,a,s,l),!0;case"mouseover":return ss=ol(ss,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return sl.set(u,ol(sl.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,rl.set(u,ol(rl.get(u)||null,t,n,a,s,l)),!0}return!1}function t_(t){var n=De(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,tt(t.priority,function(){Qg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,tt(t.priority,function(){Qg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yu=s,a.target.dispatchEvent(s),Yu=null}else return n=Zt(a),n!==null&&Kg(n),t.blockedOn=a,!1;n.shift()}return!0}function e_(t,n,a){Zc(t)&&a.delete(n)}function Lb(){fd=!1,is!==null&&Zc(is)&&(is=null),as!==null&&Zc(as)&&(as=null),ss!==null&&Zc(ss)&&(ss=null),sl.forEach(e_),rl.forEach(e_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Lb)))}var Qc=null;function n_(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var u=Zt(a);u!==null&&(t.splice(n,3),n-=3,Yf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Gr(t){function n(B){return Kc(B,t)}is!==null&&Kc(is,t),as!==null&&Kc(as,t),ss!==null&&Kc(ss,t),sl.forEach(n),rl.forEach(n);for(var a=0;a<rs.length;a++){var s=rs[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<rs.length&&(a=rs[0],a.blockedOn===null);)t_(a),a.blockedOn===null&&rs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[It]||null;if(typeof u=="function")g||n_(a);else if(g){var M=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[It]||null)M=g.formAction;else if(ud(l)!==null)continue}else M=g.action;typeof M=="function"?a[s+1]=M:(a.splice(s,3),s-=3),n_(a)}}}function i_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function hd(t){this._internalRoot=t}Jc.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();jg(a,s,t,n,null,null)},Jc.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;jg(t.current,2,null,t,null,null),zc(),n[Ft]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=ft();t={blockedOn:null,target:t,priority:n};for(var a=0;a<rs.length&&n!==0&&n<rs[a].priority;a++);rs.splice(a,0,t),a===0&&t_(t)}};var a_=e.version;if(a_!=="19.3.1")throw Error(r(527,a_,"19.3.1"));Pt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Ob={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{Ue=$c.inject(Ob),tn=$c}catch{}}return ll.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=W0,u=j0,g=Z0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Yg(t,1,!1,null,null,a,s,null,l,u,g,i_),t[Ft]=n.current,Vh(t),new hd(n)},ll.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=W0,g=j0,M=Z0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(M=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Yg(t,1,!0,n,a??null,s,l,B,u,g,M,i_),n.context=Wg(null),a=n.current,s=oi(),s=K(s),l=ka(s),l.callback=null,qa(a,l,s),a=s,n.current.lanes=a,bs(n,a),Qi(n),t[Ft]=n.current,Vh(t),new Jc(n)},ll.version="19.3.1",ll}var h_;function Xb(){if(h_)return pd.exports;h_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=Vb(),pd.exports}var kb=Xb();const d_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(b=>b(e,S))}},c=()=>e,d={setState:r,getState:c,getInitialState:()=>x,subscribe:p=>(i.add(p),()=>i.delete(p))},x=e=o(r,c,d);return d},qb=(o=>o?d_(o):d_),Yb=o=>o;function Wb(o,e=Yb){const i=nt.useSyncExternalStore(o.subscribe,nt.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return nt.useDebugValue(i),i}const p_=o=>{const e=qb(o),i=r=>Wb(e,r);return Object.assign(i,e),i},jb=(o=>o?p_(o):p_),io=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),Zb={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...io("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...io("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...io("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Sv="jkai020.studio.v1";function Kb(){try{const o=JSON.parse(localStorage.getItem(Sv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(Zb)}const Qb=jb(o=>({project:Kb(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Sv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Gp="181",ao={ROTATE:0,DOLLY:1,PAN:2},no={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jb=0,m_=1,$b=2,yv=1,tM=2,Aa=3,_s=0,ti=1,Ra=2,Da=0,so=1,x_=2,g_=3,__=4,eM=5,Ks=100,nM=101,iM=102,aM=103,sM=104,rM=200,oM=201,lM=202,cM=203,Kd=204,Qd=205,uM=206,fM=207,hM=208,dM=209,pM=210,mM=211,xM=212,gM=213,_M=214,Jd=0,$d=1,tp=2,oo=3,ep=4,np=5,ip=6,ap=7,bv=0,vM=1,SM=2,gs=0,yM=1,bM=2,MM=3,EM=4,TM=5,AM=6,RM=7,Mv=300,lo=301,co=302,sp=303,rp=304,Iu=306,op=1e3,Ca=1001,lp=1002,fi=1003,CM=1004,tu=1005,Ai=1006,_d=1007,Js=1008,ea=1009,Ev=1010,Tv=1011,Sl=1012,Vp=1013,$s=1014,wa=1015,ho=1016,Xp=1017,kp=1018,yl=1020,Av=35902,Rv=35899,Cv=1021,wv=1022,Fi=1023,bl=1026,Ml=1027,Dv=1028,qp=1029,Yp=1030,Wp=1031,jp=1033,Mu=33776,Eu=33777,Tu=33778,Au=33779,cp=35840,up=35841,fp=35842,hp=35843,dp=36196,pp=37492,mp=37496,xp=37808,gp=37809,_p=37810,vp=37811,Sp=37812,yp=37813,bp=37814,Mp=37815,Ep=37816,Tp=37817,Ap=37818,Rp=37819,Cp=37820,wp=37821,Dp=36492,Up=36494,Np=36495,Lp=36283,Op=36284,Pp=36285,zp=36286,wM=3200,DM=3201,Uv=0,UM=1,ms="",Ei="srgb",uo="srgb-linear",Du="linear",Ye="srgb",Vr=7680,v_=519,NM=512,LM=513,OM=514,Nv=515,PM=516,zM=517,IM=518,BM=519,S_=35044,y_="300 es",$i=2e3,Uu=2001;function Lv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function FM(){const o=Nu("canvas");return o.style.display="block",o}const b_={};function M_(...o){const e="THREE."+o.shift();console.log(e,...o)}function de(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function El(...o){const e=o.join(" ");e in b_||(b_[e]=!0,de(...o))}function HM(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class nr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=Math.PI/180,Ip=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function GM(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function cl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const VM={DEG2RAD:Ru};class pe{constructor(e=0,i=0){pe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ae(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tr{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let x=r[c+0],p=r[c+1],v=r[c+2],m=r[c+3],S=f[h+0],b=f[h+1],T=f[h+2],A=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=b,e[i+2]=T,e[i+3]=A;return}if(m!==A||x!==S||p!==b||v!==T){let y=x*S+p*b+v*T+m*A;y<0&&(S=-S,b=-b,T=-T,A=-A,y=-y);let _=1-d;if(y<.9995){const U=Math.acos(y),N=Math.sin(U);_=Math.sin(_*U)/N,d=Math.sin(d*U)/N,x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d}else{x=x*_+S*d,p=p*_+b*d,v=v*_+T*d,m=m*_+A*d;const U=1/Math.sqrt(x*x+p*p+v*v+m*m);x*=U,p*=U,v*=U,m*=U}}e[i]=x,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],x=r[c+1],p=r[c+2],v=r[c+3],m=f[h],S=f[h+1],b=f[h+2],T=f[h+3];return e[i]=d*T+v*m+x*b-p*S,e[i+1]=x*T+v*S+p*m-d*b,e[i+2]=p*T+v*b+d*S-x*m,e[i+3]=v*T-d*m-x*S-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,p=d(r/2),v=d(c/2),m=d(f/2),S=x(r/2),b=x(c/2),T=x(f/2);switch(h){case"XYZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"YXZ":this._x=S*v*m+p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"ZXY":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m-S*b*T;break;case"ZYX":this._x=S*v*m-p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m+S*b*T;break;case"YZX":this._x=S*v*m+p*b*T,this._y=p*b*m+S*v*T,this._z=p*v*T-S*b*m,this._w=p*v*m-S*b*T;break;case"XZY":this._x=S*v*m-p*b*T,this._y=p*b*m-S*v*T,this._z=p*v*T+S*b*m,this._w=p*v*m+S*b*T;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],x=i[9],p=i[2],v=i[6],m=i[10],S=r+d+m;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(v-x)*b,this._y=(f-p)*b,this._z=(h-c)*b}else if(r>d&&r>m){const b=2*Math.sqrt(1+r-d-m);this._w=(v-x)/b,this._x=.25*b,this._y=(c+h)/b,this._z=(f+p)/b}else if(d>m){const b=2*Math.sqrt(1+d-r-m);this._w=(f-p)/b,this._x=(c+h)/b,this._y=.25*b,this._z=(x+v)/b}else{const b=2*Math.sqrt(1+m-r-d);this._w=(h-c)/b,this._x=(f+p)/b,this._y=(x+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,x=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+c*p-f*x,this._y=c*v+h*x+f*d-r*p,this._z=f*v+h*p+r*x-c*d,this._w=h*v-r*d-c*x-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,c=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,c=-c,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);x=Math.sin(x*p)/v,i=Math.sin(i*p)/v,this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(e=0,i=0,r=0){rt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(E_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(E_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,x=e.w,p=2*(h*c-d*r),v=2*(d*i-f*c),m=2*(f*r-h*i);return this.x=i+x*p+h*m-d*v,this.y=r+x*v+d*p-f*m,this.z=c+x*m+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=c*x-f*d,this.y=f*h-r*x,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ae(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new rt,E_=new tr;class ge{constructor(e,i,r,c,f,h,d,x,p){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p)}set(e,i,r,c,f,h,d,x,p){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=i,v[4]=f,v[5]=x,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],p=r[1],v=r[4],m=r[7],S=r[2],b=r[5],T=r[8],A=c[0],y=c[3],_=c[6],U=c[1],N=c[4],D=c[7],O=c[2],L=c[5],I=c[8];return f[0]=h*A+d*U+x*O,f[3]=h*y+d*N+x*L,f[6]=h*_+d*D+x*I,f[1]=p*A+v*U+m*O,f[4]=p*y+v*N+m*L,f[7]=p*_+v*D+m*I,f[2]=S*A+b*U+T*O,f[5]=S*y+b*N+T*L,f[8]=S*_+b*D+T*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*x+c*f*p-c*h*x}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=v*h-d*p,S=d*x-v*f,b=p*f-h*x,T=i*m+r*S+c*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(c*p-v*r)*A,e[2]=(d*r-c*h)*A,e[3]=S*A,e[4]=(v*i-c*x)*A,e[5]=(c*f-d*i)*A,e[6]=b*A,e[7]=(r*x-p*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const x=Math.cos(f),p=Math.sin(f);return this.set(r*x,r*p,-r*(x*h+p*d)+h+e,-c*p,c*x,-c*(-p*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new ge,T_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XM(){const o={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(c.r=Ua(c.r),c.g=Ua(c.g),c.b=Ua(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(c.r=ro(c.r),c.g=ro(c.g),c.b=ro(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===ms?Du:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return El("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return El("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[uo]:{primaries:e,whitePoint:r,transfer:Du,toXYZ:T_,fromXYZ:A_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:T_,fromXYZ:A_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),o}const Pe=XM();function Ua(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class kM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Xr===void 0&&(Xr=Nu("canvas")),Xr.width=e.width,Xr.height=e.height;const c=Xr.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),r=Xr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ua(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ua(i[r]/255)*255):i[r]=Ua(i[r]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qM=0;class Zp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(bd(c[h].image)):f.push(bd(c[h]))}else f=bd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?kM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let YM=0;const Md=new rt;class qn extends nr{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,r=Ca,c=Ca,f=Ai,h=Js,d=Fi,x=ea,p=qn.DEFAULT_ANISOTROPY,v=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=Tl(),this.name="",this.source=new Zp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=x,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case op:e.x=e.x-Math.floor(e.x);break;case Ca:e.x=e.x<0?0:1;break;case lp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case op:e.y=e.y-Math.floor(e.y);break;case Ca:e.y=e.y<0?0:1;break;case lp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Mv;qn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,c=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const x=e.elements,p=x[0],v=x[4],m=x[8],S=x[1],b=x[5],T=x[9],A=x[2],y=x[6],_=x[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(b+1)/2,O=(_+1)/2,L=(v+S)/4,I=(m+A)/4,X=(T+y)/4;return N>D&&N>O?N<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(N),c=L/r,f=I/r):D>O?D<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),r=L/c,f=X/c):O<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(O),r=I/f,c=X/f),this.set(r,c,f,i),this}let U=Math.sqrt((y-T)*(y-T)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(m-A)/U,this.z=(S-v)/U,this.w=Math.acos((p+b+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class WM extends nr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const c={width:e,height:i,depth:r.depth},f=new qn(c);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Zp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends WM{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Ov extends qn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jM extends qn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),eu.copy(r.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ul),nu.subVectors(this.max,ul),kr.subVectors(e.a,ul),qr.subVectors(e.b,ul),Yr.subVectors(e.c,ul),ls.subVectors(qr,kr),cs.subVectors(Yr,qr),Xs.subVectors(kr,Yr);let i=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Xs.z,Xs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Xs.z,0,-Xs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Xs.y,Xs.x,0];return!Ed(i,kr,qr,Yr,nu)||(i=[1,0,0,0,1,0,0,0,1],!Ed(i,kr,qr,Yr,nu))?!1:(iu.crossVectors(ls,cs),i=[iu.x,iu.y,iu.z],Ed(i,kr,qr,Yr,nu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const va=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Li=new rt,eu=new Al,kr=new rt,qr=new rt,Yr=new rt,ls=new rt,cs=new rt,Xs=new rt,ul=new rt,nu=new rt,iu=new rt,ks=new rt;function Ed(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){ks.fromArray(o,f);const d=c.x*Math.abs(ks.x)+c.y*Math.abs(ks.y)+c.z*Math.abs(ks.z),x=e.dot(ks),p=i.dot(ks),v=r.dot(ks);if(Math.max(-Math.max(x,p,v),Math.min(x,p,v))>d)return!1}return!0}const ZM=new Al,fl=new rt,Td=new rt;class Bu{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ZM.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);const i=fl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(fl,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(Td)),this.expandByPoint(fl.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Sa=new rt,Ad=new rt,au=new rt,us=new rt,Rd=new rt,su=new rt,Cd=new rt;class Kp{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Ad.copy(e).add(i).multiplyScalar(.5),au.copy(i).sub(e).normalize(),us.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(au),d=us.dot(this.direction),x=-us.dot(au),p=us.lengthSq(),v=Math.abs(1-h*h);let m,S,b,T;if(v>0)if(m=h*x-d,S=h*d-x,T=f*v,m>=0)if(S>=-T)if(S<=T){const A=1/v;m*=A,S*=A,b=m*(m+h*S+2*d)+S*(h*m+S+2*x)+p}else S=f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S=-f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p):S<=T?(m=0,S=Math.min(Math.max(-f,-x),f),b=S*(S+2*x)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-x),f),b=-m*m+S*(S+2*x)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),b=-m*m+S*(S+2*x)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(Ad).addScaledVector(au,S),b}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const r=Sa.dot(this.direction),c=Sa.dot(Sa)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,x;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,c=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,c=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(e.min.z-S.z)*m,x=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,x=(e.min.z-S.z)*m),r>x||d>c)||((d>r||r!==r)&&(r=d),(x<c||c!==c)&&(c=x),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,r,c,f){Rd.subVectors(i,e),su.subVectors(r,e),Cd.crossVectors(Rd,su);let h=this.direction.dot(Cd),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;us.subVectors(this.origin,e);const x=d*this.direction.dot(su.crossVectors(us,su));if(x<0)return null;const p=d*this.direction.dot(Rd.cross(us));if(p<0||x+p>h)return null;const v=-d*us.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y)}set(e,i,r,c,f,h,d,x,p,v,m,S,b,T,A,y){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=c,_[1]=f,_[5]=h,_[9]=d,_[13]=x,_[2]=p,_[6]=v,_[10]=m,_[14]=S,_[3]=b,_[7]=T,_[11]=A,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(c),p=Math.sin(c),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=-x*m,i[8]=p,i[1]=b+T*p,i[5]=S-A*p,i[9]=-d*x,i[2]=A-S*p,i[6]=T+b*p,i[10]=h*x}else if(e.order==="YXZ"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S+A*d,i[4]=T*d-b,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=b*d-T,i[6]=A+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*v,b=x*m,T=p*v,A=p*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+b*d,i[1]=b+T*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*p,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*v,b=h*m,T=d*v,A=d*m;i[0]=x*v,i[4]=T*p-b,i[8]=S*p+A,i[1]=x*m,i[5]=A*p+S,i[9]=b*p-T,i[2]=-p,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=A-S*m,i[8]=T*m+b,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=b*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*x,b=h*p,T=d*x,A=d*p;i[0]=x*v,i[4]=-m,i[8]=p*v,i[1]=S*m+A,i[5]=h*v,i[9]=b*m-T,i[2]=T*m-b,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KM,e,QM)}lookAt(e,i,r){const c=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),fs.crossVectors(r,ci),fs.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),fs.crossVectors(r,ci)),fs.normalize(),ru.crossVectors(ci,fs),c[0]=fs.x,c[4]=ru.x,c[8]=ci.x,c[1]=fs.y,c[5]=ru.y,c[9]=ci.y,c[2]=fs.z,c[6]=ru.z,c[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],p=r[12],v=r[1],m=r[5],S=r[9],b=r[13],T=r[2],A=r[6],y=r[10],_=r[14],U=r[3],N=r[7],D=r[11],O=r[15],L=c[0],I=c[4],X=c[8],w=c[12],R=c[1],F=c[5],Z=c[9],ot=c[13],dt=c[2],ut=c[6],q=c[10],lt=c[14],J=c[3],_t=c[7],vt=c[11],Xt=c[15];return f[0]=h*L+d*R+x*dt+p*J,f[4]=h*I+d*F+x*ut+p*_t,f[8]=h*X+d*Z+x*q+p*vt,f[12]=h*w+d*ot+x*lt+p*Xt,f[1]=v*L+m*R+S*dt+b*J,f[5]=v*I+m*F+S*ut+b*_t,f[9]=v*X+m*Z+S*q+b*vt,f[13]=v*w+m*ot+S*lt+b*Xt,f[2]=T*L+A*R+y*dt+_*J,f[6]=T*I+A*F+y*ut+_*_t,f[10]=T*X+A*Z+y*q+_*vt,f[14]=T*w+A*ot+y*lt+_*Xt,f[3]=U*L+N*R+D*dt+O*J,f[7]=U*I+N*F+D*ut+O*_t,f[11]=U*X+N*Z+D*q+O*vt,f[15]=U*w+N*ot+D*lt+O*Xt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],x=e[9],p=e[13],v=e[2],m=e[6],S=e[10],b=e[14],T=e[3],A=e[7],y=e[11],_=e[15];return T*(+f*x*m-c*p*m-f*d*S+r*p*S+c*d*b-r*x*b)+A*(+i*x*b-i*p*S+f*h*S-c*h*b+c*p*v-f*x*v)+y*(+i*p*m-i*d*b-f*h*m+r*h*b+f*d*v-r*p*v)+_*(-c*d*v-i*x*m+i*d*S+c*h*m-r*h*S+r*x*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],p=e[7],v=e[8],m=e[9],S=e[10],b=e[11],T=e[12],A=e[13],y=e[14],_=e[15],U=m*y*p-A*S*p+A*x*b-d*y*b-m*x*_+d*S*_,N=T*S*p-v*y*p-T*x*b+h*y*b+v*x*_-h*S*_,D=v*A*p-T*m*p+T*d*b-h*A*b-v*d*_+h*m*_,O=T*m*x-v*A*x-T*d*S+h*A*S+v*d*y-h*m*y,L=i*U+r*N+c*D+f*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/L;return e[0]=U*I,e[1]=(A*S*f-m*y*f-A*c*b+r*y*b+m*c*_-r*S*_)*I,e[2]=(d*y*f-A*x*f+A*c*p-r*y*p-d*c*_+r*x*_)*I,e[3]=(m*x*f-d*S*f-m*c*p+r*S*p+d*c*b-r*x*b)*I,e[4]=N*I,e[5]=(v*y*f-T*S*f+T*c*b-i*y*b-v*c*_+i*S*_)*I,e[6]=(T*x*f-h*y*f-T*c*p+i*y*p+h*c*_-i*x*_)*I,e[7]=(h*S*f-v*x*f+v*c*p-i*S*p-h*c*b+i*x*b)*I,e[8]=D*I,e[9]=(T*m*f-v*A*f-T*r*b+i*A*b+v*r*_-i*m*_)*I,e[10]=(h*A*f-T*d*f+T*r*p-i*A*p-h*r*_+i*d*_)*I,e[11]=(v*d*f-h*m*f-v*r*p+i*m*p+h*r*b-i*d*b)*I,e[12]=O*I,e[13]=(v*A*c-T*m*c+T*r*S-i*A*S-v*r*y+i*m*y)*I,e[14]=(T*d*c-h*A*c-T*r*x+i*A*x+h*r*y-i*d*y)*I,e[15]=(h*m*c-v*d*c+v*r*x-i*m*x-h*r*S+i*d*S)*I,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-c*x,p*x+c*d,0,p*d+c*x,v*d+r,v*x-c*h,0,p*x-c*d,v*x+c*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,p=f+f,v=h+h,m=d+d,S=f*p,b=f*v,T=f*m,A=h*v,y=h*m,_=d*m,U=x*p,N=x*v,D=x*m,O=r.x,L=r.y,I=r.z;return c[0]=(1-(A+_))*O,c[1]=(b+D)*O,c[2]=(T-N)*O,c[3]=0,c[4]=(b-D)*L,c[5]=(1-(S+_))*L,c[6]=(y+U)*L,c[7]=0,c[8]=(T+N)*I,c[9]=(y-U)*I,c[10]=(1-(S+A))*I,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=Wr.set(c[0],c[1],c[2]).length();const h=Wr.set(c[4],c[5],c[6]).length(),d=Wr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Oi.copy(this);const p=1/f,v=1/h,m=1/d;return Oi.elements[0]*=p,Oi.elements[1]*=p,Oi.elements[2]*=p,Oi.elements[4]*=v,Oi.elements[5]*=v,Oi.elements[6]*=v,Oi.elements[8]*=m,Oi.elements[9]*=m,Oi.elements[10]*=m,i.setFromRotationMatrix(Oi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=$i,x=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-c),S=(i+e)/(i-e),b=(r+c)/(r-c);let T,A;if(x)T=f/(h-f),A=h*f/(h-f);else if(d===$i)T=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Uu)T=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=$i,x=!1){const p=this.elements,v=2/(i-e),m=2/(r-c),S=-(i+e)/(i-e),b=-(r+c)/(r-c);let T,A;if(x)T=1/(h-f),A=h/(h-f);else if(d===$i)T=-2/(h-f),A=-(h+f)/(h-f);else if(d===Uu)T=-1/(h-f),A=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Wr=new rt,Oi=new on,KM=new rt(0,0,0),QM=new rt(1,1,1),fs=new rt,ru=new rt,ci=new rt,R_=new on,C_=new tr;class na{constructor(e=0,i=0,r=0,c=na.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],x=c[1],p=c[5],v=c[9],m=c[2],S=c[6],b=c[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(x,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ae(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return R_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return C_.setFromEuler(this),this.setFromQuaternion(C_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}na.DEFAULT_ORDER="XYZ";class Pv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let JM=0;const w_=new rt,jr=new tr,ya=new on,ou=new rt,hl=new rt,$M=new rt,tE=new tr,D_=new rt(1,0,0),U_=new rt(0,1,0),N_=new rt(0,0,1),L_={type:"added"},eE={type:"removed"},Zr={type:"childadded",child:null},wd={type:"childremoved",child:null};class Rn extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new rt,i=new na,r=new tr,c=new rt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new on},normalMatrix:{value:new ge}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return jr.setFromAxisAngle(e,i),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,i){return jr.setFromAxisAngle(e,i),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(D_,e)}rotateY(e){return this.rotateOnAxis(U_,e)}rotateZ(e){return this.rotateOnAxis(N_,e)}translateOnAxis(e,i){return w_.copy(e).applyQuaternion(this.quaternion),this.position.add(w_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(D_,e)}translateY(e){return this.translateOnAxis(U_,e)}translateZ(e){return this.translateOnAxis(N_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ou.copy(e):ou.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(hl,ou,this.up):ya.lookAt(ou,hl,this.up),this.quaternion.setFromRotationMatrix(ya),c&&(ya.extractRotation(c.matrixWorld),jr.setFromRotationMatrix(ya),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L_),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(eE),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L_),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,$M),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,tE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let p=0,v=x.length;p<v;p++){const m=x[p];f(e.shapes,m)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,p=this.material.length;x<p;x++)d.push(f(e.materials,this.material[x]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];c.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),b=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),T.length>0&&(r.nodes=T)}return r.object=c,r;function h(d){const x=[];for(const p in d){const v=d[p];delete v.metadata,x.push(v)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Rn.DEFAULT_UP=new rt(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new rt,ba=new rt,Dd=new rt,Ma=new rt,Kr=new rt,Qr=new rt,O_=new rt,Ud=new rt,Nd=new rt,Ld=new rt,Od=new rn,Pd=new rn,zd=new rn;class Bi{constructor(e=new rt,i=new rt,r=new rt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Pi.subVectors(e,i),c.cross(Pi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Pi.subVectors(c,i),ba.subVectors(r,i),Dd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(ba),x=Pi.dot(Dd),p=ba.dot(ba),v=ba.dot(Dd),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,b=(p*x-d*v)*S,T=(h*v-d*x)*S;return f.set(1-b-T,T,b)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,c,f,h,d,x){return this.getBarycoord(e,i,r,c,Ma)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,Ma.x),x.addScaledVector(h,Ma.y),x.addScaledVector(d,Ma.z),x)}static getInterpolatedAttribute(e,i,r,c,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,c){return Pi.subVectors(r,i),ba.subVectors(e,i),Pi.cross(ba).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Pi.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Bi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Kr.subVectors(c,r),Qr.subVectors(f,r),Ud.subVectors(e,r);const x=Kr.dot(Ud),p=Qr.dot(Ud);if(x<=0&&p<=0)return i.copy(r);Nd.subVectors(e,c);const v=Kr.dot(Nd),m=Qr.dot(Nd);if(v>=0&&m<=v)return i.copy(c);const S=x*m-v*p;if(S<=0&&x>=0&&v<=0)return h=x/(x-v),i.copy(r).addScaledVector(Kr,h);Ld.subVectors(e,f);const b=Kr.dot(Ld),T=Qr.dot(Ld);if(T>=0&&b<=T)return i.copy(f);const A=b*p-x*T;if(A<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(Qr,d);const y=v*T-b*m;if(y<=0&&m-v>=0&&b-T>=0)return O_.subVectors(f,c),d=(m-v)/(m-v+(b-T)),i.copy(c).addScaledVector(O_,d);const _=1/(y+A+S);return h=A*_,d=S*_,i.copy(r).addScaledVector(Kr,h).addScaledVector(Qr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class we{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,c=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Pe.colorSpaceToWorking(this,c),this}setHSL(e,i,r,c=Pe.workingColorSpace){if(e=GM(e,1),i=Ae(i,0,1),r=Ae(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return Pe.colorSpaceToWorking(this,c),this}setStyle(e,i=Ei){function r(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ei){const r=zv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return Pe.workingToColorSpace(Bn.copy(this),e),Math.round(Ae(Bn.r*255,0,255))*65536+Math.round(Ae(Bn.g*255,0,255))*256+Math.round(Ae(Bn.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,c=Bn.g,f=Bn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let x,p;const v=(d+h)/2;if(d===h)x=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:x=(c-f)/m+(c<f?6:0);break;case c:x=(f-r)/m+2;break;case f:x=(r-c)/m+4;break}x/=6}return e.h=x,e.s=p,e.l=v,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ei){Pe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,c=Bn.b;return e!==Ei?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+i,hs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(hs),e.getHSL(lu);const r=vd(hs.h,lu.h,i),c=vd(hs.s,lu.s,i),f=vd(hs.l,lu.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new we;we.NAMES=zv;let nE=0;class po extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=so,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Qd,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==_s&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Kd&&(r.blendSrc=this.blendSrc),this.blendDst!==Qd&&(r.blendDst=this.blendDst),this.blendEquation!==Ks&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==v_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Iv extends po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=bv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new rt,cu=new pe;let iE=0;class ta{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=S_,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=cl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=cl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=cl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=cl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=cl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==S_&&(e.usage=this.usage),e}}class Bv extends ta{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Fv extends ta{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends ta{constructor(e,i,r){super(new Float32Array(e),i,r)}}let aE=0;const Mi=new on,Bd=new Rn,Jr=new rt,ui=new Al,dl=new Al,An=new rt;class hi extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lv(e)?Fv:Bv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ge().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,r){return Mi.makeTranslation(e,i,r),this.applyMatrix4(Mi),this}scale(e,i,r){return Mi.makeScale(e,i,r),this.applyMatrix4(Mi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];dl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ui.min,dl.min),ui.expandByPoint(An),An.addVectors(ui.max,dl.max),ui.expandByPoint(An)):(ui.expandByPoint(dl.min),ui.expandByPoint(dl.max))}ui.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)An.fromBufferAttribute(d,p),x&&(Jr.fromBufferAttribute(e,p),An.add(Jr)),c=Math.max(c,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ta(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let X=0;X<r.count;X++)d[X]=new rt,x[X]=new rt;const p=new rt,v=new rt,m=new rt,S=new pe,b=new pe,T=new pe,A=new rt,y=new rt;function _(X,w,R){p.fromBufferAttribute(r,X),v.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),S.fromBufferAttribute(f,X),b.fromBufferAttribute(f,w),T.fromBufferAttribute(f,R),v.sub(p),m.sub(p),b.sub(S),T.sub(S);const F=1/(b.x*T.y-T.x*b.y);isFinite(F)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(F),y.copy(m).multiplyScalar(b.x).addScaledVector(v,-T.x).multiplyScalar(F),d[X].add(A),d[w].add(A),d[R].add(A),x[X].add(y),x[w].add(y),x[R].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let X=0,w=U.length;X<w;++X){const R=U[X],F=R.start,Z=R.count;for(let ot=F,dt=F+Z;ot<dt;ot+=3)_(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const N=new rt,D=new rt,O=new rt,L=new rt;function I(X){O.fromBufferAttribute(c,X),L.copy(O);const w=d[X];N.copy(w),N.sub(O.multiplyScalar(O.dot(w))).normalize(),D.crossVectors(L,w);const F=D.dot(x[X])<0?-1:1;h.setXYZW(X,N.x,N.y,N.z,F)}for(let X=0,w=U.length;X<w;++X){const R=U[X],F=R.start,Z=R.count;for(let ot=F,dt=F+Z;ot<dt;ot+=3)I(e.getX(ot+0)),I(e.getX(ot+1)),I(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ta(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const c=new rt,f=new rt,h=new rt,d=new rt,x=new rt,p=new rt,v=new rt,m=new rt;if(e)for(let S=0,b=e.count;S<b;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),d.add(v),x.add(v),p.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,x.x,x.y,x.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,b=i.count;S<b;S+=3)c.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,x){const p=d.array,v=d.itemSize,m=d.normalized,S=new p.constructor(x.length*v);let b=0,T=0;for(let A=0,y=x.length;A<y;A++){d.isInterleavedBufferAttribute?b=x[A]*d.data.stride+d.offset:b=x[A]*v;for(let _=0;_<v;_++)S[T++]=p[b++]}return new ta(S,v,m)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new hi,r=this.index.array,c=this.attributes;for(const d in c){const x=c[d],p=e(x,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const x=[],p=f[d];for(let v=0,m=p.length;v<m;v++){const S=p[v],b=e(S,r);x.push(b)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const p in x)x[p]!==void 0&&(e[p]=x[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const p=r[x];e.data.attributes[x]=p.toJSON(e.data)}const c={};let f=!1;for(const x in this.morphAttributes){const p=this.morphAttributes[x],v=[];for(let m=0,S=p.length;m<S;m++){const b=p[m];v.push(b.toJSON(e.data))}v.length>0&&(c[x]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const c=e.attributes;for(const p in c){const v=c[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let S=0,b=m.length;S<b;S++)v.push(m[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const P_=new on,qs=new Kp,uu=new Bu,z_=new rt,fu=new rt,hu=new rt,du=new rt,Fd=new rt,pu=new rt,I_=new rt,mu=new rt;class Na extends Rn{constructor(e=new hi,i=new Iv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){pu.set(0,0,0);for(let x=0,p=f.length;x<p;x++){const v=d[x],m=f[x];v!==0&&(Fd.fromBufferAttribute(m,e),h?pu.addScaledVector(Fd,v):pu.addScaledVector(Fd.sub(i),v))}i.add(pu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uu.copy(r.boundingSphere),uu.applyMatrix4(f),qs.copy(e.ray).recast(e.near),!(uu.containsPoint(qs.origin)===!1&&(qs.intersectSphere(uu,z_)===null||qs.origin.distanceToSquared(z_)>(e.far-e.near)**2))&&(P_.copy(f).invert(),qs.copy(e.ray).applyMatrix4(P_),!(r.boundingBox!==null&&qs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,qs)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,b=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],U=Math.max(y.start,b.start),N=Math.min(d.count,Math.min(y.start+y.count,b.start+b.count));for(let D=U,O=N;D<O;D+=3){const L=d.getX(D),I=d.getX(D+1),X=d.getX(D+2);c=xu(this,_,e,r,p,v,m,L,I,X),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,b.start),A=Math.min(d.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const U=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);c=xu(this,h,e,r,p,v,m,U,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],_=h[y.materialIndex],U=Math.max(y.start,b.start),N=Math.min(x.count,Math.min(y.start+y.count,b.start+b.count));for(let D=U,O=N;D<O;D+=3){const L=D,I=D+1,X=D+2;c=xu(this,_,e,r,p,v,m,L,I,X),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,b.start),A=Math.min(x.count,b.start+b.count);for(let y=T,_=A;y<_;y+=3){const U=y,N=y+1,D=y+2;c=xu(this,h,e,r,p,v,m,U,N,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}}}function sE(o,e,i,r,c,f,h,d){let x;if(e.side===ti?x=r.intersectTriangle(h,f,c,!0,d):x=r.intersectTriangle(c,f,h,e.side===_s,d),x===null)return null;mu.copy(d),mu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(mu);return p<i.near||p>i.far?null:{distance:p,point:mu.clone(),object:o}}function xu(o,e,i,r,c,f,h,d,x,p){o.getVertexPosition(d,fu),o.getVertexPosition(x,hu),o.getVertexPosition(p,du);const v=sE(o,e,i,r,fu,hu,du,I_);if(v){const m=new rt;Bi.getBarycoord(I_,fu,hu,du,m),c&&(v.uv=Bi.getInterpolatedAttribute(c,d,x,p,m,new pe)),f&&(v.uv1=Bi.getInterpolatedAttribute(f,d,x,p,m,new pe)),h&&(v.normal=Bi.getInterpolatedAttribute(h,d,x,p,m,new rt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:x,c:p,normal:new rt,materialIndex:0};Bi.getNormal(fu,hu,du,S.normal),v.face=S,v.barycoord=m}return v}class mo extends hi{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const x=[],p=[],v=[],m=[];let S=0,b=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,c,h,2),T("x","z","y",1,-1,e,r,-i,c,h,3),T("x","y","z",1,-1,e,i,r,c,f,4),T("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(x),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(v,3)),this.setAttribute("uv",new gn(m,2));function T(A,y,_,U,N,D,O,L,I,X,w){const R=D/I,F=O/X,Z=D/2,ot=O/2,dt=L/2,ut=I+1,q=X+1;let lt=0,J=0;const _t=new rt;for(let vt=0;vt<q;vt++){const Xt=vt*F-ot;for(let oe=0;oe<ut;oe++){const xt=oe*R-Z;_t[A]=xt*U,_t[y]=Xt*N,_t[_]=dt,p.push(_t.x,_t.y,_t.z),_t[A]=0,_t[y]=0,_t[_]=L>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(oe/I),m.push(1-vt/X),lt+=1}}for(let vt=0;vt<X;vt++)for(let Xt=0;Xt<I;Xt++){const oe=S+Xt+ut*vt,xt=S+Xt+ut*(vt+1),z=S+(Xt+1)+ut*(vt+1),$=S+(Xt+1)+ut*vt;x.push(oe,xt,$),x.push(xt,z,$),J+=6}d.addGroup(b,J,w),b+=J,S+=lt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const r=fo(o[i]);for(const c in r)e[c]=r[c]}return e}function rE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Hv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const oE={clone:fo,merge:kn};var lE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class La extends po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lE,this.fragmentShader=cE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=rE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Gv extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new rt,B_=new pe,F_=new pe;class Ti extends Gv{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ip*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ip*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,i){return this.getViewBounds(e,B_,F_),i.subVectors(F_,B_)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ru*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,p=h.fullHeight;f+=h.offsetX*c/x,i-=h.offsetY*r/p,c*=h.width/x,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const $r=-90,to=1;class uE extends Rn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ti($r,to,e,i);c.layers=this.layers,this.add(c);const f=new Ti($r,to,e,i);f.layers=this.layers,this.add(f);const h=new Ti($r,to,e,i);h.layers=this.layers,this.add(h);const d=new Ti($r,to,e,i);d.layers=this.layers,this.add(d);const x=new Ti($r,to,e,i);x.layers=this.layers,this.add(x);const p=new Ti($r,to,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,x]=i;for(const p of i)this.remove(p);if(e===$i)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Uu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,p,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,x),e.setRenderTarget(r,4,c),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,c),e.render(i,v),e.setRenderTarget(m,S,b),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Vv extends qn{constructor(e=[],i=lo,r,c,f,h,d,x,p,v){super(e,i,r,c,f,h,d,x,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fE extends er{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Vv(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new mo(5,5,5),f=new La({name:"CubemapFromEquirect",uniforms:fo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:Da});f.uniforms.tEquirect.value=i;const h=new Na(c,f),d=i.minFilter;return i.minFilter===Js&&(i.minFilter=Ai),new uE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class gl extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hE={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,x=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,r),_=this._getHandJoint(p,A);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=v.position.distanceTo(m.position),b=.02,T=.005;p.inputState.pinching&&S>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(hE)))}return d!==null&&(d.visible=c!==null),x!==null&&(x.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new gl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class dE extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class pE extends qn{constructor(e=null,i=1,r=1,c,f,h,d,x,p=fi,v=fi,m,S){super(null,h,d,x,p,v,c,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gd=new rt,mE=new rt,xE=new ge;class ps{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Gd.subVectors(r,i).cross(mE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||xE.getNormalMatrix(e),c=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ys=new Bu,gE=new pe(.5,.5),gu=new rt;class Qp{constructor(e=new ps,i=new ps,r=new ps,c=new ps,f=new ps,h=new ps){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=$i,r=!1){const c=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],p=f[3],v=f[4],m=f[5],S=f[6],b=f[7],T=f[8],A=f[9],y=f[10],_=f[11],U=f[12],N=f[13],D=f[14],O=f[15];if(c[0].setComponents(p-h,b-v,_-T,O-U).normalize(),c[1].setComponents(p+h,b+v,_+T,O+U).normalize(),c[2].setComponents(p+d,b+m,_+A,O+N).normalize(),c[3].setComponents(p-d,b-m,_-A,O-N).normalize(),r)c[4].setComponents(x,S,y,D).normalize(),c[5].setComponents(p-x,b-S,_-y,O-D).normalize();else if(c[4].setComponents(p-x,b-S,_-y,O-D).normalize(),i===$i)c[5].setComponents(p+x,b+S,_+y,O+D).normalize();else if(i===Uu)c[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);const i=gE.distanceTo(e.center);return Ys.radius=.7071067811865476+i,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(gu.x=c.normal.x>0?e.max.x:e.min.x,gu.y=c.normal.y>0?e.max.y:e.min.y,gu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xv extends po{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new rt,Ou=new rt,H_=new on,pl=new Kp,_u=new Bu,Vd=new rt,G_=new rt;class _E extends Rn{constructor(e=new hi,i=new Xv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Lu.fromBufferAttribute(i,c-1),Ou.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new gn(r,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_u.copy(r.boundingSphere),_u.applyMatrix4(c),_u.radius+=f,e.ray.intersectsSphere(_u)===!1)return;H_.copy(c).invert(),pl.copy(e.ray).applyMatrix4(H_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,p=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const b=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=v.getX(A),U=v.getX(A+1),N=vu(this,e,pl,x,_,U,A);N&&i.push(N)}if(this.isLineLoop){const A=v.getX(T-1),y=v.getX(b),_=vu(this,e,pl,x,A,y,T-1);_&&i.push(_)}}else{const b=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=b,y=T-1;A<y;A+=p){const _=vu(this,e,pl,x,A,A+1,A);_&&i.push(_)}if(this.isLineLoop){const A=vu(this,e,pl,x,T-1,b,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function vu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,c),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Vd,G_)>r)return;Vd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Vd);if(!(p<e.near||p>e.far))return{distance:p,point:G_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const V_=new rt,X_=new rt;class vE extends _E{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)V_.fromBufferAttribute(i,c),X_.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+V_.distanceTo(X_);e.setAttribute("lineDistance",new gn(r,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kv extends qn{constructor(e,i,r=$s,c,f,h,d=fi,x=fi,p,v=bl,m=1){if(v!==bl&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,c,f,h,d,x,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class qv extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pu extends hi{constructor(e=1,i=1,r=4,c=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:c,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),c=Math.max(3,Math.floor(c)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],p=[],v=i/2,m=Math.PI/2*e,S=i,b=2*m+S,T=r*2+f,A=c+1,y=new rt,_=new rt;for(let U=0;U<=T;U++){let N=0,D=0,O=0,L=0;if(U<=r){const w=U/r,R=w*Math.PI/2;D=-v-e*Math.cos(R),O=e*Math.sin(R),L=-e*Math.cos(R),N=w*m}else if(U<=r+f){const w=(U-r)/f;D=-v+w*i,O=e,L=0,N=m+w*S}else{const w=(U-r-f)/r,R=w*Math.PI/2;D=v+e*Math.sin(R),O=e*Math.cos(R),L=e*Math.sin(R),N=m+S+w*m}const I=Math.max(0,Math.min(1,N/b));let X=0;U===0?X=.5/c:U===T&&(X=-.5/c);for(let w=0;w<=c;w++){const R=w/c,F=R*Math.PI*2,Z=Math.sin(F),ot=Math.cos(F);_.x=-O*ot,_.y=D,_.z=O*Z,d.push(_.x,_.y,_.z),y.set(-O*ot,L,O*Z),y.normalize(),x.push(y.x,y.y,y.z),p.push(R+X,I)}if(U>0){const w=(U-1)*A;for(let R=0;R<c;R++){const F=w+R,Z=w+R+1,ot=U*A+R,dt=U*A+R+1;h.push(F,Z,ot),h.push(Z,dt,ot)}}}this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zu extends hi{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const p=this;c=Math.floor(c),f=Math.floor(f);const v=[],m=[],S=[],b=[];let T=0;const A=[],y=r/2;let _=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(b,2));function U(){const D=new rt,O=new rt;let L=0;const I=(i-e)/r;for(let X=0;X<=f;X++){const w=[],R=X/f,F=R*(i-e)+e;for(let Z=0;Z<=c;Z++){const ot=Z/c,dt=ot*x+d,ut=Math.sin(dt),q=Math.cos(dt);O.x=F*ut,O.y=-R*r+y,O.z=F*q,m.push(O.x,O.y,O.z),D.set(ut,I,q).normalize(),S.push(D.x,D.y,D.z),b.push(ot,1-R),w.push(T++)}A.push(w)}for(let X=0;X<c;X++)for(let w=0;w<f;w++){const R=A[w][X],F=A[w+1][X],Z=A[w+1][X+1],ot=A[w][X+1];(e>0||w!==0)&&(v.push(R,F,ot),L+=3),(i>0||w!==f-1)&&(v.push(F,Z,ot),L+=3)}p.addGroup(_,L,0),_+=L}function N(D){const O=T,L=new pe,I=new rt;let X=0;const w=D===!0?e:i,R=D===!0?1:-1;for(let Z=1;Z<=c;Z++)m.push(0,y*R,0),S.push(0,R,0),b.push(.5,.5),T++;const F=T;for(let Z=0;Z<=c;Z++){const dt=Z/c*x+d,ut=Math.cos(dt),q=Math.sin(dt);I.x=w*q,I.y=y*R,I.z=w*ut,m.push(I.x,I.y,I.z),S.push(0,R,0),L.x=ut*.5+.5,L.y=q*.5*R+.5,b.push(L.x,L.y),T++}for(let Z=0;Z<c;Z++){const ot=O+Z,dt=F+Z;D===!0?v.push(dt,dt+1,ot):v.push(dt+1,dt,ot),X+=3}p.addGroup(_,X,D===!0?1:2),_+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends hi{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(c),p=d+1,v=x+1,m=e/d,S=i/x,b=[],T=[],A=[],y=[];for(let _=0;_<v;_++){const U=_*S-h;for(let N=0;N<p;N++){const D=N*m-f;T.push(D,-U,0),A.push(0,0,1),y.push(N/d),y.push(1-_/x)}}for(let _=0;_<x;_++)for(let U=0;U<d;U++){const N=U+p*_,D=U+p*(_+1),O=U+1+p*(_+1),L=U+1+p*_;b.push(N,D,L),b.push(D,O,L)}this.setIndex(b),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jp extends hi{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let p=0;const v=[],m=new rt,S=new rt,b=[],T=[],A=[],y=[];for(let _=0;_<=r;_++){const U=[],N=_/r;let D=0;_===0&&h===0?D=.5/i:_===r&&x===Math.PI&&(D=-.5/i);for(let O=0;O<=i;O++){const L=O/i;m.x=-e*Math.cos(c+L*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(c+L*f)*Math.sin(h+N*d),T.push(m.x,m.y,m.z),S.copy(m).normalize(),A.push(S.x,S.y,S.z),y.push(L+D,1-N),U.push(p++)}v.push(U)}for(let _=0;_<r;_++)for(let U=0;U<i;U++){const N=v[_][U+1],D=v[_][U],O=v[_+1][U],L=v[_+1][U+1];(_!==0||h>0)&&b.push(N,D,L),(_!==r-1||x<Math.PI)&&b.push(D,O,L)}this.setIndex(b),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(A,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class SE extends po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uv,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yE extends po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bE extends po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yv extends Rn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class ME extends Yv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Xd=new on,k_=new rt,q_=new rt;class EE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qp,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;k_.setFromMatrixPosition(e.matrixWorld),i.position.copy(k_),q_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(q_),i.updateMatrixWorld(),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wv extends Gv{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,x=c-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,x=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class TE extends EE{constructor(){super(new Wv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class AE extends Yv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new TE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class RE extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Y_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ae(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class CE extends vE{constructor(e=10,i=10,r=4473924,c=8947848){r=new we(r),c=new we(c);const f=i/2,h=e/i,d=e/2,x=[],p=[];for(let S=0,b=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const A=S===f?r:c;A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3,A.toArray(p,b),b+=3}const v=new hi;v.setAttribute("position",new gn(x,3)),v.setAttribute("color",new gn(p,3));const m=new Xv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class wE extends nr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){de("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function W_(o,e,i,r){const c=DE(r);switch(i){case Cv:return o*e;case Dv:return o*e/c.components*c.byteLength;case qp:return o*e/c.components*c.byteLength;case Yp:return o*e*2/c.components*c.byteLength;case Wp:return o*e*2/c.components*c.byteLength;case wv:return o*e*3/c.components*c.byteLength;case Fi:return o*e*4/c.components*c.byteLength;case jp:return o*e*4/c.components*c.byteLength;case Mu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:case hp:return Math.max(o,16)*Math.max(e,8)/4;case cp:case fp:return Math.max(o,8)*Math.max(e,8)/2;case dp:case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Dp:case Up:case Np:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function DE(o){switch(o){case ea:case Ev:return{byteLength:1,components:1};case Sl:case Tv:case ho:return{byteLength:2,components:1};case Xp:case kp:return{byteLength:2,components:4};case $s:case Vp:case wa:return{byteLength:4,components:1};case Av:case Rv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gp);function jv(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function UE(o){const e=new WeakMap;function i(d,x){const p=d.array,v=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,p,v),d.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,x,p){const v=x.array,m=x.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((b,T)=>b.start-T.start);let S=0;for(let b=1;b<m.length;b++){const T=m[S],A=m[b];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let b=0,T=m.length;b<T;b++){const A=m[b];o.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,x));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,x),p.version=d.version}}return{get:c,remove:f,update:h}}var NE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LE=`#ifdef USE_ALPHAHASH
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
#endif`,OE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BE=`#ifdef USE_AOMAP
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
#endif`,FE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HE=`#ifdef USE_BATCHING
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
#endif`,GE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qE=`#ifdef USE_IRIDESCENCE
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
#endif`,YE=`#ifdef USE_BUMPMAP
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
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,JE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$E=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e3=`#define PI 3.141592653589793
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
} // validated`,n3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i3=`vec3 transformedNormal = objectNormal;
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
#endif`,a3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l3="gl_FragColor = linearToOutputTexel( gl_FragColor );",c3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u3=`#ifdef USE_ENVMAP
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
#endif`,f3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,h3=`#ifdef USE_ENVMAP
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
#endif`,d3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p3=`#ifdef USE_ENVMAP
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
#endif`,m3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v3=`#ifdef USE_GRADIENTMAP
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
}`,S3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M3=`uniform bool receiveShadow;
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
#endif`,E3=`#ifdef USE_ENVMAP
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
#endif`,T3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w3=`PhysicalMaterial material;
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
#endif`,D3=`uniform sampler2D dfgLUT;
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
}`,U3=`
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
#endif`,N3=`#if defined( RE_IndirectDiffuse )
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
#endif`,L3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G3=`#if defined( USE_POINTS_UV )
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
#endif`,V3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`#ifdef USE_MORPHTARGETS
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
#endif`,j3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,tT=`#define PHONG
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
}`,eT=`#define STANDARD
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
}`,nT=`#define STANDARD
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
}`,iT=`#define TOON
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
}`,aT=`#define TOON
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
}`,sT=`uniform float size;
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
}`,rT=`uniform vec3 diffuse;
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
}`,oT=`#include <common>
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
}`,lT=`uniform vec3 color;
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
}`,cT=`uniform float rotation;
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
}`,uT=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:NE,alphahash_pars_fragment:LE,alphamap_fragment:OE,alphamap_pars_fragment:PE,alphatest_fragment:zE,alphatest_pars_fragment:IE,aomap_fragment:BE,aomap_pars_fragment:FE,batching_pars_vertex:HE,batching_vertex:GE,begin_vertex:VE,beginnormal_vertex:XE,bsdfs:kE,iridescence_fragment:qE,bumpmap_pars_fragment:YE,clipping_planes_fragment:WE,clipping_planes_pars_fragment:jE,clipping_planes_pars_vertex:ZE,clipping_planes_vertex:KE,color_fragment:QE,color_pars_fragment:JE,color_pars_vertex:$E,color_vertex:t3,common:e3,cube_uv_reflection_fragment:n3,defaultnormal_vertex:i3,displacementmap_pars_vertex:a3,displacementmap_vertex:s3,emissivemap_fragment:r3,emissivemap_pars_fragment:o3,colorspace_fragment:l3,colorspace_pars_fragment:c3,envmap_fragment:u3,envmap_common_pars_fragment:f3,envmap_pars_fragment:h3,envmap_pars_vertex:d3,envmap_physical_pars_fragment:E3,envmap_vertex:p3,fog_vertex:m3,fog_pars_vertex:x3,fog_fragment:g3,fog_pars_fragment:_3,gradientmap_pars_fragment:v3,lightmap_pars_fragment:S3,lights_lambert_fragment:y3,lights_lambert_pars_fragment:b3,lights_pars_begin:M3,lights_toon_fragment:T3,lights_toon_pars_fragment:A3,lights_phong_fragment:R3,lights_phong_pars_fragment:C3,lights_physical_fragment:w3,lights_physical_pars_fragment:D3,lights_fragment_begin:U3,lights_fragment_maps:N3,lights_fragment_end:L3,logdepthbuf_fragment:O3,logdepthbuf_pars_fragment:P3,logdepthbuf_pars_vertex:z3,logdepthbuf_vertex:I3,map_fragment:B3,map_pars_fragment:F3,map_particle_fragment:H3,map_particle_pars_fragment:G3,metalnessmap_fragment:V3,metalnessmap_pars_fragment:X3,morphinstance_vertex:k3,morphcolor_vertex:q3,morphnormal_vertex:Y3,morphtarget_pars_vertex:W3,morphtarget_vertex:j3,normal_fragment_begin:Z3,normal_fragment_maps:K3,normal_pars_fragment:Q3,normal_pars_vertex:J3,normal_vertex:$3,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:a1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:o1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:x1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:v1,skinnormal_vertex:S1,specularmap_fragment:y1,specularmap_pars_fragment:b1,tonemapping_fragment:M1,tonemapping_pars_fragment:E1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:w1,worldpos_vertex:D1,background_vert:U1,background_frag:N1,backgroundCube_vert:L1,backgroundCube_frag:O1,cube_vert:P1,cube_frag:z1,depth_vert:I1,depth_frag:B1,distanceRGBA_vert:F1,distanceRGBA_frag:H1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:X1,linedashed_frag:k1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:W1,meshlambert_frag:j1,meshmatcap_vert:Z1,meshmatcap_frag:K1,meshnormal_vert:Q1,meshnormal_frag:J1,meshphong_vert:$1,meshphong_frag:tT,meshphysical_vert:eT,meshphysical_frag:nT,meshtoon_vert:iT,meshtoon_frag:aT,points_vert:sT,points_frag:rT,shadow_vert:oT,shadow_frag:lT,sprite_vert:cT,sprite_frag:uT},Bt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:kn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:kn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:kn([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:kn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:kn([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:kn([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:kn([Bt.common,Bt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:kn([Bt.lights,Bt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Su={r:0,b:0,g:0},Ws=new na,fT=new on;function hT(o,e,i,r,c,f,h){const d=new we(0);let x=f===!0?0:1,p,v,m=null,S=0,b=null;function T(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const O=T(N);O===null?_(d,x):O&&O.isColor&&(_(O,1),D=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const O=T(D);O&&(O.isCubeTexture||O.mapping===Iu)?(v===void 0&&(v=new Na(new mo(1,1,1),new La({name:"BackgroundCubeMaterial",uniforms:fo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(L,I,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Ws.copy(D.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),v.material.uniforms.envMap.value=O,v.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(fT.makeRotationFromEuler(Ws)),v.material.toneMapped=Pe.getTransfer(O.colorSpace)!==Ye,(m!==O||S!==O.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=O,S=O.version,b=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):O&&O.isTexture&&(p===void 0&&(p=new Na(new Rl(2,2),new La({name:"BackgroundMaterial",uniforms:fo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(p)),p.material.uniforms.t2D.value=O,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Pe.getTransfer(O.colorSpace)!==Ye,O.matrixAutoUpdate===!0&&O.updateMatrix(),p.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||S!==O.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,m=O,S=O.version,b=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function _(N,D){N.getRGB(Su,Hv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,D,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),x=D,_(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(N){x=N,_(d,x)},render:A,addToRenderList:y,dispose:U}}function dT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=S(null);let f=c,h=!1;function d(R,F,Z,ot,dt){let ut=!1;const q=m(ot,Z,F);f!==q&&(f=q,p(f.object)),ut=b(R,ot,Z,dt),ut&&T(R,ot,Z,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,D(R,F,Z,ot),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function x(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,F,Z){const ot=Z.wireframe===!0;let dt=r[R.id];dt===void 0&&(dt={},r[R.id]=dt);let ut=dt[F.id];ut===void 0&&(ut={},dt[F.id]=ut);let q=ut[ot];return q===void 0&&(q=S(x()),ut[ot]=q),q}function S(R){const F=[],Z=[],ot=[];for(let dt=0;dt<i;dt++)F[dt]=0,Z[dt]=0,ot[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:ot,object:R,attributes:{},index:null}}function b(R,F,Z,ot){const dt=f.attributes,ut=F.attributes;let q=0;const lt=Z.getAttributes();for(const J in lt)if(lt[J].location>=0){const vt=dt[J];let Xt=ut[J];if(Xt===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(Xt=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(Xt=R.instanceColor)),vt===void 0||vt.attribute!==Xt||Xt&&vt.data!==Xt.data)return!0;q++}return f.attributesNum!==q||f.index!==ot}function T(R,F,Z,ot){const dt={},ut=F.attributes;let q=0;const lt=Z.getAttributes();for(const J in lt)if(lt[J].location>=0){let vt=ut[J];vt===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor));const Xt={};Xt.attribute=vt,vt&&vt.data&&(Xt.data=vt.data),dt[J]=Xt,q++}f.attributes=dt,f.attributesNum=q,f.index=ot}function A(){const R=f.newAttributes;for(let F=0,Z=R.length;F<Z;F++)R[F]=0}function y(R){_(R,0)}function _(R,F){const Z=f.newAttributes,ot=f.enabledAttributes,dt=f.attributeDivisors;Z[R]=1,ot[R]===0&&(o.enableVertexAttribArray(R),ot[R]=1),dt[R]!==F&&(o.vertexAttribDivisor(R,F),dt[R]=F)}function U(){const R=f.newAttributes,F=f.enabledAttributes;for(let Z=0,ot=F.length;Z<ot;Z++)F[Z]!==R[Z]&&(o.disableVertexAttribArray(Z),F[Z]=0)}function N(R,F,Z,ot,dt,ut,q){q===!0?o.vertexAttribIPointer(R,F,Z,dt,ut):o.vertexAttribPointer(R,F,Z,ot,dt,ut)}function D(R,F,Z,ot){A();const dt=ot.attributes,ut=Z.getAttributes(),q=F.defaultAttributeValues;for(const lt in ut){const J=ut[lt];if(J.location>=0){let _t=dt[lt];if(_t===void 0&&(lt==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),lt==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),_t!==void 0){const vt=_t.normalized,Xt=_t.itemSize,oe=e.get(_t);if(oe===void 0)continue;const xt=oe.buffer,z=oe.type,$=oe.bytesPerElement,Y=z===o.INT||z===o.UNSIGNED_INT||_t.gpuType===Vp;if(_t.isInterleavedBufferAttribute){const Q=_t.data,St=Q.stride,wt=_t.offset;if(Q.isInstancedInterleavedBuffer){for(let At=0;At<J.locationSize;At++)_(J.location+At,Q.meshPerAttribute);R.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let At=0;At<J.locationSize;At++)y(J.location+At);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let At=0;At<J.locationSize;At++)N(J.location+At,Xt/J.locationSize,z,vt,St*$,(wt+Xt/J.locationSize*At)*$,Y)}else{if(_t.isInstancedBufferAttribute){for(let Q=0;Q<J.locationSize;Q++)_(J.location+Q,_t.meshPerAttribute);R.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Q=0;Q<J.locationSize;Q++)y(J.location+Q);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let Q=0;Q<J.locationSize;Q++)N(J.location+Q,Xt/J.locationSize,z,vt,Xt*$,Xt/J.locationSize*Q*$,Y)}}else if(q!==void 0){const vt=q[lt];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(J.location,vt);break;case 3:o.vertexAttrib3fv(J.location,vt);break;case 4:o.vertexAttrib4fv(J.location,vt);break;default:o.vertexAttrib1fv(J.location,vt)}}}}U()}function O(){X();for(const R in r){const F=r[R];for(const Z in F){const ot=F[Z];for(const dt in ot)v(ot[dt].object),delete ot[dt];delete F[Z]}delete r[R]}}function L(R){if(r[R.id]===void 0)return;const F=r[R.id];for(const Z in F){const ot=F[Z];for(const dt in ot)v(ot[dt].object),delete ot[dt];delete F[Z]}delete r[R.id]}function I(R){for(const F in r){const Z=r[F];if(Z[R.id]===void 0)continue;const ot=Z[R.id];for(const dt in ot)v(ot[dt].object),delete ot[dt];delete Z[R.id]}}function X(){w(),h=!0,f!==c&&(f=c,p(f.object))}function w(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:X,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:A,enableAttribute:y,disableUnusedAttributes:U}}function pT(o,e,i){let r;function c(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T];i.update(b,r,1)}function x(p,v,m,S){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<p.length;T++)h(p[T],v[T],S[T]);else{b.multiDrawArraysInstancedWEBGL(r,p,0,v,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=v[A]*S[A];i.update(T,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function mT(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(I){return!(I!==Fi&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const X=I===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ea&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==wa&&!X)}function x(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=x(p);v!==p&&(de("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=T>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:b,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:O,maxSamples:L}}function xT(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new ps,d=new ge,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const b=m.length!==0||S||r!==0||c;return c=S,r=m.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,b){const T=m.clippingPlanes,A=m.clipIntersection,y=m.clipShadows,_=o.get(m);if(!c||T===null||T.length===0||f&&!y)f?v(null):p();else{const U=f?0:r,N=U*4;let D=_.clippingState||null;x.value=D,D=v(T,S,N,b);for(let O=0;O!==N;++O)D[O]=i[O];_.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function p(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,S,b,T){const A=m!==null?m.length:0;let y=null;if(A!==0){if(y=x.value,T!==!0||y===null){const _=b+A*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<_)&&(y=new Float32Array(_));for(let N=0,D=b;N!==A;++N,D+=4)h.copy(m[N]).applyMatrix4(U,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function gT(o){let e=new WeakMap;function i(h,d){return d===sp?h.mapping=lo:d===rp&&(h.mapping=co),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===sp||d===rp)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new fE(x.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",c),i(p.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const xs=4,j_=[.125,.215,.35,.446,.526,.582],Qs=20,_T=256,ml=new Wv,Z_=new we;let kd=null,qd=0,Yd=0,Wd=!1;const vT=new rt;class K_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=vT}=f;kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,c,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,qd,Yd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===lo||e.mapping===co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:ho,format:Fi,colorSpace:uo,depthBuffer:!1},c=Q_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ST(f)),this._blurMaterial=bT(f,e,i),this._ggxMaterial=yT(f,e,i)}return c}_compileMaterial(e){const i=new Na(new hi,e);this._renderer.compile(i,ml)}_sceneToCubeUV(e,i,r,c,f){const x=new Ti(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,b=m.toneMapping;m.getClearColor(Z_),m.toneMapping=gs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(c),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Na(new mo,new Iv({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,y=A.material;let _=!1;const U=e.background;U?U.isColor&&(y.color.copy(U),e.background=null,_=!0):(y.color.copy(Z_),_=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+v[N],f.y,f.z)):D===1?(x.up.set(0,0,p[N]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+v[N],f.z)):(x.up.set(0,p[N],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+v[N]));const O=this._cubeSize;eo(c,D*O,N>2?O:0,O,O),m.setRenderTarget(c),_&&m.render(A,x),m.render(e,x)}m.toneMapping=b,m.autoClear=S,e.background=U}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===lo||e.mapping===co;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=$_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J_());const f=c?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;eo(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,ml)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const c=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),S=.05+p*.95,b=m*S,{_lodMax:T}=this,A=this._sizeLods[r],y=3*A*(r>T-xs?r-T+xs:0),_=4*(this._cubeSize-A);x.envMap.value=e.texture,x.roughness.value=b,x.mipInt.value=T-i,eo(f,y,_,3*A,2*A),c.setRenderTarget(f),c.render(d,ml),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,eo(e,y,_,3*A,2*A),c.setRenderTarget(e),c.render(d,ml)}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const x=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[c];m.material=p;const S=p.uniforms,b=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*Qs-1),A=f/T,y=isFinite(f)?1+Math.floor(v*A):Qs;y>Qs&&de(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Qs}`);const _=[];let U=0;for(let I=0;I<Qs;++I){const X=I/A,w=Math.exp(-X*X/2);_.push(w),I===0?U+=w:I<y&&(U+=2*w)}for(let I=0;I<_.length;I++)_[I]=_[I]/U;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=_,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=T,S.mipInt.value=N-r;const D=this._sizeLods[c],O=3*D*(c>N-xs?c-N+xs:0),L=4*(this._cubeSize-D);eo(i,O,L,3*D,2*D),x.setRenderTarget(i),x.render(m,ml)}}function ST(o){const e=[],i=[],r=[];let c=o;const f=o-xs+1+j_.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);e.push(d);let x=1/d;h>o-xs?x=j_[h-o+xs-1]:h===0&&(x=0),i.push(x);const p=1/(d-2),v=-p,m=1+p,S=[v,v,m,v,m,m,v,v,m,m,v,m],b=6,T=6,A=3,y=2,_=1,U=new Float32Array(A*T*b),N=new Float32Array(y*T*b),D=new Float32Array(_*T*b);for(let L=0;L<b;L++){const I=L%3*2/3-1,X=L>2?0:-1,w=[I,X,0,I+2/3,X,0,I+2/3,X+1,0,I,X,0,I+2/3,X+1,0,I,X+1,0];U.set(w,A*T*L),N.set(S,y*T*L);const R=[L,L,L,L,L,L];D.set(R,_*T*L)}const O=new hi;O.setAttribute("position",new ta(U,A)),O.setAttribute("uv",new ta(N,y)),O.setAttribute("faceIndex",new ta(D,_)),r.push(new Na(O,null)),c>xs&&c--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function Q_(o,e,i){const r=new er(o,e,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function eo(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function yT(o,e,i){return new La({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_T,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Da,depthTest:!1,depthWrite:!1})}function bT(o,e,i){const r=new Float32Array(Qs),c=new rt(0,1,0);return new La({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Da,depthTest:!1,depthWrite:!1})}function J_(){return new La({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Da,depthTest:!1,depthWrite:!1})}function $_(){return new La({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function MT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,p=x===sp||x===rp,v=x===lo||x===co;if(p||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new K_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return p&&b&&b.height>0||v&&b&&c(b)?(i===null&&(i=new K_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let x=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&x++;return x===p}function f(d){const x=d.target;x.removeEventListener("dispose",f);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ET(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const c=o.getExtension(r);return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&El("WebGLRenderer: "+r+" extension not supported."),c}}}function TT(o,e,i,r){const c={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete c[S.id];const b=f.get(S);b&&(e.remove(b),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return c[S.id]===!0||(S.addEventListener("dispose",h),c[S.id]=!0,i.memory.geometries++),S}function x(m){const S=m.attributes;for(const b in S)e.update(S[b],o.ARRAY_BUFFER)}function p(m){const S=[],b=m.index,T=m.attributes.position;let A=0;if(b!==null){const U=b.array;A=b.version;for(let N=0,D=U.length;N<D;N+=3){const O=U[N+0],L=U[N+1],I=U[N+2];S.push(O,L,L,I,I,O)}}else if(T!==void 0){const U=T.array;A=T.version;for(let N=0,D=U.length/3-1;N<D;N+=3){const O=N+0,L=N+1,I=N+2;S.push(O,L,L,I,I,O)}}else return;const y=new(Lv(S)?Fv:Bv)(S,1);y.version=A;const _=f.get(m);_&&e.remove(_),f.set(m,y)}function v(m){const S=f.get(m);if(S){const b=m.index;b!==null&&S.version<b.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:x,getWireframeAttribute:v}}function AT(o,e,i){let r;function c(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,b){o.drawElements(r,b,f,S*h),i.update(b,r,1)}function p(S,b,T){T!==0&&(o.drawElementsInstanced(r,b,f,S*h,T),i.update(b,r,T))}function v(S,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,f,S,0,T);let y=0;for(let _=0;_<T;_++)y+=b[_];i.update(y,r,1)}function m(S,b,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<S.length;_++)p(S[_]/h,b[_],A[_]);else{y.multiDrawElementsInstancedWEBGL(r,b,0,f,S,0,A,0,T);let _=0;for(let U=0;U<T;U++)_+=b[U]*A[U];i.update(_,r,1)}}this.setMode=c,this.setIndex=d,this.render=x,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function RT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function CT(o,e,i){const r=new WeakMap,c=new rn;function f(h,d,x){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let R=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var b=R;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let O=d.attributes.position.count*D,L=1;O>e.maxTextureSize&&(L=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const I=new Float32Array(O*L*4*m),X=new Ov(I,O,L,m);X.type=wa,X.needsUpdate=!0;const w=D*4;for(let F=0;F<m;F++){const Z=_[F],ot=U[F],dt=N[F],ut=O*L*4*F;for(let q=0;q<Z.count;q++){const lt=q*w;T===!0&&(c.fromBufferAttribute(Z,q),I[ut+lt+0]=c.x,I[ut+lt+1]=c.y,I[ut+lt+2]=c.z,I[ut+lt+3]=0),A===!0&&(c.fromBufferAttribute(ot,q),I[ut+lt+4]=c.x,I[ut+lt+5]=c.y,I[ut+lt+6]=c.z,I[ut+lt+7]=0),y===!0&&(c.fromBufferAttribute(dt,q),I[ut+lt+8]=c.x,I[ut+lt+9]=c.y,I[ut+lt+10]=c.z,I[ut+lt+11]=dt.itemSize===4?c.w:1)}}S={count:m,texture:X,size:new pe(O,L)},r.set(d,S),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",A),x.getUniforms().setValue(o,"morphTargetInfluences",p)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function wT(o,e,i,r){let c=new WeakMap;function f(x){const p=r.render.frame,v=x.geometry,m=e.get(x,v);if(c.get(m)!==p&&(e.update(m),c.set(m,p)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),c.get(x)!==p&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),c.set(x,p))),x.isSkinnedMesh){const S=x.skeleton;c.get(S)!==p&&(S.update(),c.set(S,p))}return m}function h(){c=new WeakMap}function d(x){const p=x.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const Zv=new qn,tv=new kv(1,1),Kv=new Ov,Qv=new jM,Jv=new Vv,ev=[],nv=[],iv=new Float32Array(16),av=new Float32Array(9),sv=new Float32Array(4);function xo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=ev[c];if(f===void 0&&(f=new Float32Array(c),ev[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Hu(o,e){let i=nv[e];i===void 0&&(i=new Int32Array(e),nv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function DT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function NT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function LT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function OT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;sv.set(r),o.uniformMatrix2fv(this.addr,!1,sv),yn(i,r)}}function PT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;av.set(r),o.uniformMatrix3fv(this.addr,!1,av),yn(i,r)}}function zT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;iv.set(r),o.uniformMatrix4fv(this.addr,!1,iv),yn(i,r)}}function IT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function BT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function FT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function HT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function GT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function kT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function qT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(tv.compareFunction=Nv,f=tv):f=Zv,i.setTexture2D(e||f,c)}function YT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||Qv,c)}function WT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||Jv,c)}function jT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||Kv,c)}function ZT(o){switch(o){case 5126:return DT;case 35664:return UT;case 35665:return NT;case 35666:return LT;case 35674:return OT;case 35675:return PT;case 35676:return zT;case 5124:case 35670:return IT;case 35667:case 35671:return BT;case 35668:case 35672:return FT;case 35669:case 35673:return HT;case 5125:return GT;case 36294:return VT;case 36295:return XT;case 36296:return kT;case 35678:case 36198:case 36298:case 36306:case 35682:return qT;case 35679:case 36299:case 36307:return YT;case 35680:case 36300:case 36308:case 36293:return WT;case 36289:case 36303:case 36311:case 36292:return jT}}function KT(o,e){o.uniform1fv(this.addr,e)}function QT(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function JT(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function $T(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function tA(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function eA(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function nA(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function iA(o,e){o.uniform1iv(this.addr,e)}function aA(o,e){o.uniform2iv(this.addr,e)}function sA(o,e){o.uniform3iv(this.addr,e)}function rA(o,e){o.uniform4iv(this.addr,e)}function oA(o,e){o.uniform1uiv(this.addr,e)}function lA(o,e){o.uniform2uiv(this.addr,e)}function cA(o,e){o.uniform3uiv(this.addr,e)}function uA(o,e){o.uniform4uiv(this.addr,e)}function fA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||Zv,f[h])}function hA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||Qv,f[h])}function dA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||Jv,f[h])}function pA(o,e,i){const r=this.cache,c=e.length,f=Hu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||Kv,f[h])}function mA(o){switch(o){case 5126:return KT;case 35664:return QT;case 35665:return JT;case 35666:return $T;case 35674:return tA;case 35675:return eA;case 35676:return nA;case 5124:case 35670:return iA;case 35667:case 35671:return aA;case 35668:case 35672:return sA;case 35669:case 35673:return rA;case 5125:return oA;case 36294:return lA;case 36295:return cA;case 36296:return uA;case 35678:case 36198:case 36298:case 36306:case 35682:return fA;case 35679:case 36299:case 36307:return hA;case 35680:case 36300:case 36308:case 36293:return dA;case 36289:case 36303:case 36311:case 36292:return pA}}class xA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=ZT(i.type)}}class gA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=mA(i.type)}}class _A{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function rv(o,e){o.seq.push(e),o.map[e.id]=e}function vA(o,e,i){const r=o.name,c=r.length;for(jd.lastIndex=0;;){const f=jd.exec(r),h=jd.lastIndex;let d=f[1];const x=f[2]==="]",p=f[3];if(x&&(d=d|0),p===void 0||p==="["&&h+2===c){rv(i,p===void 0?new xA(d,o,e):new gA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new _A(d),rv(i,m)),i=m}}}class Cu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);vA(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function ov(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const SA=37297;let yA=0;function bA(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const lv=new ge;function MA(o){Pe._getMatrix(lv,Pe.workingColorSpace,o);const e=`mat3( ${lv.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case Du:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function cv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+bA(o.getShaderSource(e),d)}else return f}function EA(o,e){const i=MA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function TA(o,e){let i;switch(e){case yM:i="Linear";break;case bM:i="Reinhard";break;case MM:i="Cineon";break;case EM:i="ACESFilmic";break;case AM:i="AgX";break;case RM:i="Neutral";break;case TM:i="Custom";break;default:de("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yu=new rt;function AA(){Pe.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),i=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function CA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function wA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function _l(o){return o!==""}function uv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const DA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(o){return o.replace(DA,NA)}const UA=new Map;function NA(o,e){let i=ve[e];if(i===void 0){const r=UA.get(e);if(r!==void 0)i=ve[r],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Bp(i)}const LA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(o){return o.replace(LA,OA)}function OA(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function dv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function PA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===yv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===tM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Aa&&(e="SHADOWMAP_TYPE_VSM"),e}function zA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case lo:case co:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===co&&(e="ENVMAP_MODE_REFRACTION"),e}function BA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case bv:e="ENVMAP_BLENDING_MULTIPLY";break;case vM:e="ENVMAP_BLENDING_MIX";break;case SM:e="ENVMAP_BLENDING_ADD";break}return e}function FA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function HA(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=PA(i),p=zA(i),v=IA(i),m=BA(i),S=FA(i),b=RA(i),T=CA(f),A=c.createProgram();let y,_,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(_l).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(_l).join(`
`),_.length>0&&(_+=`
`)):(y=[dv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),_=[dv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?ve.tonemapping_pars_fragment:"",i.toneMapping!==gs?TA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,EA("linearToOutputTexel",i.outputColorSpace),AA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),h=Bp(h),h=uv(h,i),h=fv(h,i),d=Bp(d),d=uv(d,i),d=fv(d,i),h=hv(h),d=hv(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",i.glslVersion===y_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===y_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=U+y+h,D=U+_+d,O=ov(c,c.VERTEX_SHADER,N),L=ov(c,c.FRAGMENT_SHADER,D);c.attachShader(A,O),c.attachShader(A,L),i.index0AttributeName!==void 0?c.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function I(F){if(o.debug.checkShaderErrors){const Z=c.getProgramInfoLog(A)||"",ot=c.getShaderInfoLog(O)||"",dt=c.getShaderInfoLog(L)||"",ut=Z.trim(),q=ot.trim(),lt=dt.trim();let J=!0,_t=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,O,L);else{const vt=cv(c,O,"vertex"),Xt=cv(c,L,"fragment");un("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ut+`
`+vt+`
`+Xt)}else ut!==""?de("WebGLProgram: Program Info Log:",ut):(q===""||lt==="")&&(_t=!1);_t&&(F.diagnostics={runnable:J,programLog:ut,vertexShader:{log:q,prefix:y},fragmentShader:{log:lt,prefix:_}})}c.deleteShader(O),c.deleteShader(L),X=new Cu(c,A),w=wA(c,A)}let X;this.getUniforms=function(){return X===void 0&&I(this),X};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=c.getProgramParameter(A,SA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=yA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=O,this.fragmentShader=L,this}let GA=0;class VA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new XA(e),i.set(e,r)),r}}class XA{constructor(e){this.id=GA++,this.code=e,this.usedTimes=0}}function kA(o,e,i,r,c,f,h){const d=new Pv,x=new VA,p=new Set,v=[],m=c.logarithmicDepthBuffer,S=c.vertexTextures;let b=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,R,F,Z,ot){const dt=Z.fog,ut=ot.geometry,q=w.isMeshStandardMaterial?Z.environment:null,lt=(w.isMeshStandardMaterial?i:e).get(w.envMap||q),J=lt&&lt.mapping===Iu?lt.image.height:null,_t=T[w.type];w.precision!==null&&(b=c.getMaxPrecision(w.precision),b!==w.precision&&de("WebGLProgram.getParameters:",w.precision,"not supported, using",b,"instead."));const vt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Xt=vt!==void 0?vt.length:0;let oe=0;ut.morphAttributes.position!==void 0&&(oe=1),ut.morphAttributes.normal!==void 0&&(oe=2),ut.morphAttributes.color!==void 0&&(oe=3);let xt,z,$,Y;if(_t){const Ue=Ji[_t];xt=Ue.vertexShader,z=Ue.fragmentShader}else xt=w.vertexShader,z=w.fragmentShader,x.update(w),$=x.getVertexShaderID(w),Y=x.getFragmentShaderID(w);const Q=o.getRenderTarget(),St=o.state.buffers.depth.getReversed(),wt=ot.isInstancedMesh===!0,At=ot.isBatchedMesh===!0,Mt=!!w.map,Pt=!!w.matcap,ae=!!lt,ke=!!w.aoMap,G=!!w.lightMap,ue=!!w.bumpMap,$t=!!w.normalMap,ee=!!w.displacementMap,Ht=!!w.emissiveMap,Fe=!!w.metalnessMap,Wt=!!w.roughnessMap,le=w.anisotropy>0,P=w.clearcoat>0,E=w.dispersion>0,at=w.iridescence>0,gt=w.sheen>0,bt=w.transmission>0,ht=le&&!!w.anisotropyMap,kt=P&&!!w.clearcoatMap,Ot=P&&!!w.clearcoatNormalMap,Qt=P&&!!w.clearcoatRoughnessMap,jt=at&&!!w.iridescenceMap,Et=at&&!!w.iridescenceThicknessMap,Dt=gt&&!!w.sheenColorMap,ne=gt&&!!w.sheenRoughnessMap,te=!!w.specularMap,Gt=!!w.specularColorMap,ce=!!w.specularIntensityMap,H=bt&&!!w.transmissionMap,zt=bt&&!!w.thicknessMap,Ut=!!w.gradientMap,Nt=!!w.alphaMap,Tt=w.alphaTest>0,yt=!!w.alphaHash,qt=!!w.extensions;let fe=gs;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(fe=o.toneMapping);const je={shaderID:_t,shaderType:w.type,shaderName:w.name,vertexShader:xt,fragmentShader:z,defines:w.defines,customVertexShaderID:$,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:b,batching:At,batchingColor:At&&ot._colorsTexture!==null,instancing:wt,instancingColor:wt&&ot.instanceColor!==null,instancingMorph:wt&&ot.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:Q===null?o.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:uo,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:Pt,envMap:ae,envMapMode:ae&&lt.mapping,envMapCubeUVHeight:J,aoMap:ke,lightMap:G,bumpMap:ue,normalMap:$t,displacementMap:S&&ee,emissiveMap:Ht,normalMapObjectSpace:$t&&w.normalMapType===UM,normalMapTangentSpace:$t&&w.normalMapType===Uv,metalnessMap:Fe,roughnessMap:Wt,anisotropy:le,anisotropyMap:ht,clearcoat:P,clearcoatMap:kt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Qt,dispersion:E,iridescence:at,iridescenceMap:jt,iridescenceThicknessMap:Et,sheen:gt,sheenColorMap:Dt,sheenRoughnessMap:ne,specularMap:te,specularColorMap:Gt,specularIntensityMap:ce,transmission:bt,transmissionMap:H,thicknessMap:zt,gradientMap:Ut,opaque:w.transparent===!1&&w.blending===so&&w.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Tt,alphaHash:yt,combine:w.combine,mapUv:Mt&&A(w.map.channel),aoMapUv:ke&&A(w.aoMap.channel),lightMapUv:G&&A(w.lightMap.channel),bumpMapUv:ue&&A(w.bumpMap.channel),normalMapUv:$t&&A(w.normalMap.channel),displacementMapUv:ee&&A(w.displacementMap.channel),emissiveMapUv:Ht&&A(w.emissiveMap.channel),metalnessMapUv:Fe&&A(w.metalnessMap.channel),roughnessMapUv:Wt&&A(w.roughnessMap.channel),anisotropyMapUv:ht&&A(w.anisotropyMap.channel),clearcoatMapUv:kt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&A(w.sheenRoughnessMap.channel),specularMapUv:te&&A(w.specularMap.channel),specularColorMapUv:Gt&&A(w.specularColorMap.channel),specularIntensityMapUv:ce&&A(w.specularIntensityMap.channel),transmissionMapUv:H&&A(w.transmissionMap.channel),thicknessMapUv:zt&&A(w.thicknessMap.channel),alphaMapUv:Nt&&A(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&($t||le),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!ut.attributes.uv&&(Mt||Nt),fog:!!dt,useFog:w.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:St,skinning:ot.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:oe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&Pe.getTransfer(w.map.colorSpace)===Ye,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(w.emissiveMap.colorSpace)===Ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ra,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=p.has(1),je.vertexUv2s=p.has(2),je.vertexUv3s=p.has(3),p.clear(),je}function _(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)R.push(F),R.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(U(R,w),N(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function U(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function N(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const R=T[w.type];let F;if(R){const Z=Ji[R];F=oE.clone(Z.uniforms)}else F=w.uniforms;return F}function O(w,R){let F;for(let Z=0,ot=v.length;Z<ot;Z++){const dt=v[Z];if(dt.cacheKey===R){F=dt,++F.usedTimes;break}}return F===void 0&&(F=new HA(o,R,w,f),v.push(F)),F}function L(w){if(--w.usedTimes===0){const R=v.indexOf(w);v[R]=v[v.length-1],v.pop(),w.destroy()}}function I(w){x.remove(w)}function X(){x.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:O,releaseProgram:L,releaseShaderCache:I,programs:v,dispose:X}}function qA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function YA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function pv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function mv(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(m,S,b,T,A,y){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:S,material:b,groupOrder:T,renderOrder:m.renderOrder,z:A,group:y},o[e]=_):(_.id=m.id,_.object=m,_.geometry=S,_.material=b,_.groupOrder=T,_.renderOrder=m.renderOrder,_.z=A,_.group=y),e++,_}function d(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.push(_):b.transparent===!0?c.push(_):i.push(_)}function x(m,S,b,T,A,y){const _=h(m,S,b,T,A,y);b.transmission>0?r.unshift(_):b.transparent===!0?c.unshift(_):i.unshift(_)}function p(m,S){i.length>1&&i.sort(m||YA),r.length>1&&r.sort(S||pv),c.length>1&&c.sort(S||pv)}function v(){for(let m=e,S=o.length;m<S;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:x,finish:v,sort:p}}function WA(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new mv,o.set(r,[h])):c>=f.length?(h=new mv,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function jA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new rt,color:new we};break;case"SpotLight":i={position:new rt,direction:new rt,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[e.id]=i,i}}}function ZA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let KA=0;function QA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function JA(o){const e=new jA,i=ZA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new rt);const c=new rt,f=new on,h=new on;function d(p){let v=0,m=0,S=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let b=0,T=0,A=0,y=0,_=0,U=0,N=0,D=0,O=0,L=0,I=0;p.sort(QA);for(let w=0,R=p.length;w<R;w++){const F=p[w],Z=F.color,ot=F.intensity,dt=F.distance,ut=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=Z.r*ot,m+=Z.g*ot,S+=Z.b*ot;else if(F.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(F.sh.coefficients[q],ot);I++}else if(F.isDirectionalLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const lt=F.shadow,J=i.get(F);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,r.directionalShadow[b]=J,r.directionalShadowMap[b]=ut,r.directionalShadowMatrix[b]=F.shadow.matrix,U++}r.directional[b]=q,b++}else if(F.isSpotLight){const q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(Z).multiplyScalar(ot),q.distance=dt,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,r.spot[A]=q;const lt=F.shadow;if(F.map&&(r.spotLightMap[O]=F.map,O++,lt.updateMatrices(F),F.castShadow&&L++),r.spotLightMatrix[A]=lt.matrix,F.castShadow){const J=i.get(F);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,r.spotShadow[A]=J,r.spotShadowMap[A]=ut,D++}A++}else if(F.isRectAreaLight){const q=e.get(F);q.color.copy(Z).multiplyScalar(ot),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),r.rectArea[y]=q,y++}else if(F.isPointLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){const lt=F.shadow,J=i.get(F);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,J.shadowCameraNear=lt.camera.near,J.shadowCameraFar=lt.camera.far,r.pointShadow[T]=J,r.pointShadowMap[T]=ut,r.pointShadowMatrix[T]=F.shadow.matrix,N++}r.point[T]=q,T++}else if(F.isHemisphereLight){const q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(ot),q.groundColor.copy(F.groundColor).multiplyScalar(ot),r.hemi[_]=q,_++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=S;const X=r.hash;(X.directionalLength!==b||X.pointLength!==T||X.spotLength!==A||X.rectAreaLength!==y||X.hemiLength!==_||X.numDirectionalShadows!==U||X.numPointShadows!==N||X.numSpotShadows!==D||X.numSpotMaps!==O||X.numLightProbes!==I)&&(r.directional.length=b,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+O-L,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=I,X.directionalLength=b,X.pointLength=T,X.spotLength=A,X.rectAreaLength=y,X.hemiLength=_,X.numDirectionalShadows=U,X.numPointShadows=N,X.numSpotShadows=D,X.numSpotMaps=O,X.numLightProbes=I,r.version=KA++)}function x(p,v){let m=0,S=0,b=0,T=0,A=0;const y=v.matrixWorldInverse;for(let _=0,U=p.length;_<U;_++){const N=p[_];if(N.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),m++}else if(N.isSpotLight){const D=r.spot[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),c.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),b++}else if(N.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),S++}else if(N.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:x,state:r}}function xv(o){const e=new JA(o),i=[],r=[];function c(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function x(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:p,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function $A(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new xv(o),e.set(c,[d])):f>=h.length?(d=new xv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`;function n2(o,e,i){let r=new Qp;const c=new pe,f=new pe,h=new rn,d=new yE({depthPacking:DM}),x=new bE,p={},v=i.maxTextureSize,m={[_s]:ti,[ti]:_s,[Ra]:Ra},S=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:t2,fragmentShader:e2}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const T=new hi;T.setAttribute("position",new ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Na(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yv;let _=this.type;this.render=function(L,I,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Da),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ot=_!==Aa&&this.type===Aa,dt=_===Aa&&this.type!==Aa;for(let ut=0,q=L.length;ut<q;ut++){const lt=L[ut],J=lt.shadow;if(J===void 0){de("WebGLShadowMap:",lt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const _t=J.getFrameExtents();if(c.multiply(_t),f.copy(J.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/_t.x),c.x=f.x*_t.x,J.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/_t.y),c.y=f.y*_t.y,J.mapSize.y=f.y)),J.map===null||ot===!0||dt===!0){const Xt=this.type!==Aa?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new er(c.x,c.y,Xt),J.map.texture.name=lt.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const vt=J.getViewportCount();for(let Xt=0;Xt<vt;Xt++){const oe=J.getViewport(Xt);h.set(f.x*oe.x,f.y*oe.y,f.x*oe.z,f.y*oe.w),Z.viewport(h),J.updateMatrices(lt,Xt),r=J.getFrustum(),D(I,X,J.camera,lt,this.type)}J.isPointLightShadow!==!0&&this.type===Aa&&U(J,X),J.needsUpdate=!1}_=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,F)};function U(L,I){const X=e.update(A);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,b.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new er(c.x,c.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(I,null,X,S,A,null),b.uniforms.shadow_pass.value=L.mapPass.texture,b.uniforms.resolution.value=L.mapSize,b.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(I,null,X,b,A,null)}function N(L,I,X,w){let R=null;const F=X.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)R=F;else if(R=X.isPointLight===!0?x:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Z=R.uuid,ot=I.uuid;let dt=p[Z];dt===void 0&&(dt={},p[Z]=dt);let ut=dt[ot];ut===void 0&&(ut=R.clone(),dt[ot]=ut,I.addEventListener("dispose",O)),R=ut}if(R.visible=I.visible,R.wireframe=I.wireframe,w===Aa?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:m[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,X.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Z=o.properties.get(R);Z.light=X}return R}function D(L,I,X,w,R){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===Aa)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,L.matrixWorld);const ot=e.update(L),dt=L.material;if(Array.isArray(dt)){const ut=ot.groups;for(let q=0,lt=ut.length;q<lt;q++){const J=ut[q],_t=dt[J.materialIndex];if(_t&&_t.visible){const vt=N(L,_t,w,R);L.onBeforeShadow(o,L,I,X,ot,vt,J),o.renderBufferDirect(X,null,ot,vt,L,J),L.onAfterShadow(o,L,I,X,ot,vt,J)}}}else if(dt.visible){const ut=N(L,dt,w,R);L.onBeforeShadow(o,L,I,X,ot,ut,null),o.renderBufferDirect(X,null,ot,ut,L,null),L.onAfterShadow(o,L,I,X,ot,ut,null)}}const Z=L.children;for(let ot=0,dt=Z.length;ot<dt;ot++)D(Z[ot],I,X,w,R)}function O(L){L.target.removeEventListener("dispose",O);for(const X in p){const w=p[X],R=L.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const i2={[Jd]:$d,[tp]:ip,[ep]:ap,[oo]:np,[$d]:Jd,[ip]:tp,[ap]:ep,[np]:oo};function a2(o,e){function i(){let H=!1;const zt=new rn;let Ut=null;const Nt=new rn(0,0,0,0);return{setMask:function(Tt){Ut!==Tt&&!H&&(o.colorMask(Tt,Tt,Tt,Tt),Ut=Tt)},setLocked:function(Tt){H=Tt},setClear:function(Tt,yt,qt,fe,je){je===!0&&(Tt*=fe,yt*=fe,qt*=fe),zt.set(Tt,yt,qt,fe),Nt.equals(zt)===!1&&(o.clearColor(Tt,yt,qt,fe),Nt.copy(zt))},reset:function(){H=!1,Ut=null,Nt.set(-1,0,0,0)}}}function r(){let H=!1,zt=!1,Ut=null,Nt=null,Tt=null;return{setReversed:function(yt){if(zt!==yt){const qt=e.get("EXT_clip_control");yt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),zt=yt;const fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return zt},setTest:function(yt){yt?Q(o.DEPTH_TEST):St(o.DEPTH_TEST)},setMask:function(yt){Ut!==yt&&!H&&(o.depthMask(yt),Ut=yt)},setFunc:function(yt){if(zt&&(yt=i2[yt]),Nt!==yt){switch(yt){case Jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case tp:o.depthFunc(o.LESS);break;case oo:o.depthFunc(o.LEQUAL);break;case ep:o.depthFunc(o.EQUAL);break;case np:o.depthFunc(o.GEQUAL);break;case ip:o.depthFunc(o.GREATER);break;case ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=yt}},setLocked:function(yt){H=yt},setClear:function(yt){Tt!==yt&&(zt&&(yt=1-yt),o.clearDepth(yt),Tt=yt)},reset:function(){H=!1,Ut=null,Nt=null,Tt=null,zt=!1}}}function c(){let H=!1,zt=null,Ut=null,Nt=null,Tt=null,yt=null,qt=null,fe=null,je=null;return{setTest:function(Ue){H||(Ue?Q(o.STENCIL_TEST):St(o.STENCIL_TEST))},setMask:function(Ue){zt!==Ue&&!H&&(o.stencilMask(Ue),zt=Ue)},setFunc:function(Ue,tn,fn){(Ut!==Ue||Nt!==tn||Tt!==fn)&&(o.stencilFunc(Ue,tn,fn),Ut=Ue,Nt=tn,Tt=fn)},setOp:function(Ue,tn,fn){(yt!==Ue||qt!==tn||fe!==fn)&&(o.stencilOp(Ue,tn,fn),yt=Ue,qt=tn,fe=fn)},setLocked:function(Ue){H=Ue},setClear:function(Ue){je!==Ue&&(o.clearStencil(Ue),je=Ue)},reset:function(){H=!1,zt=null,Ut=null,Nt=null,Tt=null,yt=null,qt=null,fe=null,je=null}}}const f=new i,h=new r,d=new c,x=new WeakMap,p=new WeakMap;let v={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,U=null,N=null,D=null,O=null,L=null,I=new we(0,0,0),X=0,w=!1,R=null,F=null,Z=null,ot=null,dt=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,lt=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=lt>=1):J.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=lt>=2);let _t=null,vt={};const Xt=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),xt=new rn().fromArray(Xt),z=new rn().fromArray(oe);function $(H,zt,Ut,Nt){const Tt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(H,yt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qt=0;qt<Ut;qt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(zt+qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return yt}const Y={};Y[o.TEXTURE_2D]=$(o.TEXTURE_2D,o.TEXTURE_2D,1),Y[o.TEXTURE_CUBE_MAP]=$(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[o.TEXTURE_2D_ARRAY]=$(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Y[o.TEXTURE_3D]=$(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Q(o.DEPTH_TEST),h.setFunc(oo),ue(!1),$t(m_),Q(o.CULL_FACE),ke(Da);function Q(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function St(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function wt(H,zt){return m[H]!==zt?(o.bindFramebuffer(H,zt),m[H]=zt,H===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=zt),H===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function At(H,zt){let Ut=b,Nt=!1;if(H){Ut=S.get(zt),Ut===void 0&&(Ut=[],S.set(zt,Ut));const Tt=H.textures;if(Ut.length!==Tt.length||Ut[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,qt=Tt.length;yt<qt;yt++)Ut[yt]=o.COLOR_ATTACHMENT0+yt;Ut.length=Tt.length,Nt=!0}}else Ut[0]!==o.BACK&&(Ut[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(Ut)}function Mt(H){return T!==H?(o.useProgram(H),T=H,!0):!1}const Pt={[Ks]:o.FUNC_ADD,[nM]:o.FUNC_SUBTRACT,[iM]:o.FUNC_REVERSE_SUBTRACT};Pt[aM]=o.MIN,Pt[sM]=o.MAX;const ae={[rM]:o.ZERO,[oM]:o.ONE,[lM]:o.SRC_COLOR,[Kd]:o.SRC_ALPHA,[pM]:o.SRC_ALPHA_SATURATE,[hM]:o.DST_COLOR,[uM]:o.DST_ALPHA,[cM]:o.ONE_MINUS_SRC_COLOR,[Qd]:o.ONE_MINUS_SRC_ALPHA,[dM]:o.ONE_MINUS_DST_COLOR,[fM]:o.ONE_MINUS_DST_ALPHA,[mM]:o.CONSTANT_COLOR,[xM]:o.ONE_MINUS_CONSTANT_COLOR,[gM]:o.CONSTANT_ALPHA,[_M]:o.ONE_MINUS_CONSTANT_ALPHA};function ke(H,zt,Ut,Nt,Tt,yt,qt,fe,je,Ue){if(H===Da){A===!0&&(St(o.BLEND),A=!1);return}if(A===!1&&(Q(o.BLEND),A=!0),H!==eM){if(H!==y||Ue!==w){if((_!==Ks||D!==Ks)&&(o.blendEquation(o.FUNC_ADD),_=Ks,D=Ks),Ue)switch(H){case so:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case x_:o.blendFunc(o.ONE,o.ONE);break;case g_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case __:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",H);break}else switch(H){case so:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case x_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case g_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case __:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",H);break}U=null,N=null,O=null,L=null,I.set(0,0,0),X=0,y=H,w=Ue}return}Tt=Tt||zt,yt=yt||Ut,qt=qt||Nt,(zt!==_||Tt!==D)&&(o.blendEquationSeparate(Pt[zt],Pt[Tt]),_=zt,D=Tt),(Ut!==U||Nt!==N||yt!==O||qt!==L)&&(o.blendFuncSeparate(ae[Ut],ae[Nt],ae[yt],ae[qt]),U=Ut,N=Nt,O=yt,L=qt),(fe.equals(I)===!1||je!==X)&&(o.blendColor(fe.r,fe.g,fe.b,je),I.copy(fe),X=je),y=H,w=!1}function G(H,zt){H.side===Ra?St(o.CULL_FACE):Q(o.CULL_FACE);let Ut=H.side===ti;zt&&(Ut=!Ut),ue(Ut),H.blending===so&&H.transparent===!1?ke(Da):ke(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),f.setMask(H.colorWrite);const Nt=H.stencilWrite;d.setTest(Nt),Nt&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(o.SAMPLE_ALPHA_TO_COVERAGE):St(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function $t(H){H!==Jb?(Q(o.CULL_FACE),H!==F&&(H===m_?o.cullFace(o.BACK):H===$b?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):St(o.CULL_FACE),F=H}function ee(H){H!==Z&&(q&&o.lineWidth(H),Z=H)}function Ht(H,zt,Ut){H?(Q(o.POLYGON_OFFSET_FILL),(ot!==zt||dt!==Ut)&&(o.polygonOffset(zt,Ut),ot=zt,dt=Ut)):St(o.POLYGON_OFFSET_FILL)}function Fe(H){H?Q(o.SCISSOR_TEST):St(o.SCISSOR_TEST)}function Wt(H){H===void 0&&(H=o.TEXTURE0+ut-1),_t!==H&&(o.activeTexture(H),_t=H)}function le(H,zt,Ut){Ut===void 0&&(_t===null?Ut=o.TEXTURE0+ut-1:Ut=_t);let Nt=vt[Ut];Nt===void 0&&(Nt={type:void 0,texture:void 0},vt[Ut]=Nt),(Nt.type!==H||Nt.texture!==zt)&&(_t!==Ut&&(o.activeTexture(Ut),_t=Ut),o.bindTexture(H,zt||Y[H]),Nt.type=H,Nt.texture=zt)}function P(){const H=vt[_t];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function at(){try{o.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function gt(){try{o.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function bt(){try{o.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ot(){try{o.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Qt(){try{o.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function jt(){try{o.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Et(){try{o.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Dt(H){xt.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),xt.copy(H))}function ne(H){z.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),z.copy(H))}function te(H,zt){let Ut=p.get(zt);Ut===void 0&&(Ut=new WeakMap,p.set(zt,Ut));let Nt=Ut.get(H);Nt===void 0&&(Nt=o.getUniformBlockIndex(zt,H.name),Ut.set(H,Nt))}function Gt(H,zt){const Nt=p.get(zt).get(H);x.get(zt)!==Nt&&(o.uniformBlockBinding(zt,Nt,H.__bindingPointIndex),x.set(zt,Nt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},m={},S=new WeakMap,b=[],T=null,A=!1,y=null,_=null,U=null,N=null,D=null,O=null,L=null,I=new we(0,0,0),X=0,w=!1,R=null,F=null,Z=null,ot=null,dt=null,xt.set(0,0,o.canvas.width,o.canvas.height),z.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Q,disable:St,bindFramebuffer:wt,drawBuffers:At,useProgram:Mt,setBlending:ke,setMaterial:G,setFlipSided:ue,setCullFace:$t,setLineWidth:ee,setPolygonOffset:Ht,setScissorTest:Fe,activeTexture:Wt,bindTexture:le,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:at,texImage2D:jt,texImage3D:Et,updateUBOMapping:te,uniformBlockBinding:Gt,texStorage2D:Ot,texStorage3D:Qt,texSubImage2D:gt,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:kt,scissor:Dt,viewport:ne,reset:ce}}function s2(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new pe,v=new WeakMap;let m;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,E){return b?new OffscreenCanvas(P,E):Nu("canvas")}function A(P,E,at){let gt=1;const bt=le(P);if((bt.width>at||bt.height>at)&&(gt=at/Math.max(bt.width,bt.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ht=Math.floor(gt*bt.width),kt=Math.floor(gt*bt.height);m===void 0&&(m=T(ht,kt));const Ot=E?T(ht,kt):m;return Ot.width=ht,Ot.height=kt,Ot.getContext("2d").drawImage(P,0,0,ht,kt),de("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+ht+"x"+kt+")."),Ot}else return"data"in P&&de("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(P,E,at,gt,bt=!1){if(P!==null){if(o[P]!==void 0)return o[P];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht=E;if(E===o.RED&&(at===o.FLOAT&&(ht=o.R32F),at===o.HALF_FLOAT&&(ht=o.R16F),at===o.UNSIGNED_BYTE&&(ht=o.R8)),E===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.R8UI),at===o.UNSIGNED_SHORT&&(ht=o.R16UI),at===o.UNSIGNED_INT&&(ht=o.R32UI),at===o.BYTE&&(ht=o.R8I),at===o.SHORT&&(ht=o.R16I),at===o.INT&&(ht=o.R32I)),E===o.RG&&(at===o.FLOAT&&(ht=o.RG32F),at===o.HALF_FLOAT&&(ht=o.RG16F),at===o.UNSIGNED_BYTE&&(ht=o.RG8)),E===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RG8UI),at===o.UNSIGNED_SHORT&&(ht=o.RG16UI),at===o.UNSIGNED_INT&&(ht=o.RG32UI),at===o.BYTE&&(ht=o.RG8I),at===o.SHORT&&(ht=o.RG16I),at===o.INT&&(ht=o.RG32I)),E===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),at===o.UNSIGNED_INT&&(ht=o.RGB32UI),at===o.BYTE&&(ht=o.RGB8I),at===o.SHORT&&(ht=o.RGB16I),at===o.INT&&(ht=o.RGB32I)),E===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),at===o.UNSIGNED_INT&&(ht=o.RGBA32UI),at===o.BYTE&&(ht=o.RGBA8I),at===o.SHORT&&(ht=o.RGBA16I),at===o.INT&&(ht=o.RGBA32I)),E===o.RGB&&(at===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),at===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),E===o.RGBA){const kt=bt?Du:Pe.getTransfer(gt);at===o.FLOAT&&(ht=o.RGBA32F),at===o.HALF_FLOAT&&(ht=o.RGBA16F),at===o.UNSIGNED_BYTE&&(ht=kt===Ye?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function D(P,E){let at;return P?E===null||E===$s||E===yl?at=o.DEPTH24_STENCIL8:E===wa?at=o.DEPTH32F_STENCIL8:E===Sl&&(at=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$s||E===yl?at=o.DEPTH_COMPONENT24:E===wa?at=o.DEPTH_COMPONENT32F:E===Sl&&(at=o.DEPTH_COMPONENT16),at}function O(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==fi&&P.minFilter!==Ai?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){const E=P.target;E.removeEventListener("dispose",L),X(E),E.isVideoTexture&&v.delete(E)}function I(P){const E=P.target;E.removeEventListener("dispose",I),R(E)}function X(P){const E=r.get(P);if(E.__webglInit===void 0)return;const at=P.source,gt=S.get(at);if(gt){const bt=gt[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&w(P),Object.keys(gt).length===0&&S.delete(at)}r.remove(P)}function w(P){const E=r.get(P);o.deleteTexture(E.__webglTexture);const at=P.source,gt=S.get(at);delete gt[E.__cacheKey],h.memory.textures--}function R(P){const E=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(E.__webglFramebuffer[gt]))for(let bt=0;bt<E.__webglFramebuffer[gt].length;bt++)o.deleteFramebuffer(E.__webglFramebuffer[gt][bt]);else o.deleteFramebuffer(E.__webglFramebuffer[gt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[gt])}else{if(Array.isArray(E.__webglFramebuffer))for(let gt=0;gt<E.__webglFramebuffer.length;gt++)o.deleteFramebuffer(E.__webglFramebuffer[gt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let gt=0;gt<E.__webglColorRenderbuffer.length;gt++)E.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[gt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const at=P.textures;for(let gt=0,bt=at.length;gt<bt;gt++){const ht=r.get(at[gt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),r.remove(at[gt])}r.remove(P)}let F=0;function Z(){F=0}function ot(){const P=F;return P>=c.maxTextures&&de("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+c.maxTextures),F+=1,P}function dt(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ut(P,E){const at=r.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&at.__version!==P.version){const gt=P.image;if(gt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(at,P,E);return}}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+E)}function q(P,E){const at=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){Y(at,P,E);return}else P.isExternalTexture&&(at.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+E)}function lt(P,E){const at=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){Y(at,P,E);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+E)}function J(P,E){const at=r.get(P);if(P.version>0&&at.__version!==P.version){Q(at,P,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+E)}const _t={[op]:o.REPEAT,[Ca]:o.CLAMP_TO_EDGE,[lp]:o.MIRRORED_REPEAT},vt={[fi]:o.NEAREST,[CM]:o.NEAREST_MIPMAP_NEAREST,[tu]:o.NEAREST_MIPMAP_LINEAR,[Ai]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[Js]:o.LINEAR_MIPMAP_LINEAR},Xt={[NM]:o.NEVER,[BM]:o.ALWAYS,[LM]:o.LESS,[Nv]:o.LEQUAL,[OM]:o.EQUAL,[IM]:o.GEQUAL,[PM]:o.GREATER,[zM]:o.NOTEQUAL};function oe(P,E){if(E.type===wa&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ai||E.magFilter===_d||E.magFilter===tu||E.magFilter===Js||E.minFilter===Ai||E.minFilter===_d||E.minFilter===tu||E.minFilter===Js)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,_t[E.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,_t[E.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,_t[E.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,vt[E.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Xt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==tu&&E.minFilter!==Js||E.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function xt(P,E){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L));const gt=E.source;let bt=S.get(gt);bt===void 0&&(bt={},S.set(gt,bt));const ht=dt(E);if(ht!==P.__cacheKey){bt[ht]===void 0&&(bt[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),bt[ht].usedTimes++;const kt=bt[P.__cacheKey];kt!==void 0&&(bt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&w(E)),P.__cacheKey=ht,P.__webglTexture=bt[ht].texture}return at}function z(P,E,at){return Math.floor(Math.floor(P/at)/E)}function $(P,E,at,gt){const ht=P.updateRanges;if(ht.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,at,gt,E.data);else{ht.sort((Et,Dt)=>Et.start-Dt.start);let kt=0;for(let Et=1;Et<ht.length;Et++){const Dt=ht[kt],ne=ht[Et],te=Dt.start+Dt.count,Gt=z(ne.start,E.width,4),ce=z(Dt.start,E.width,4);ne.start<=te+1&&Gt===ce&&z(ne.start+ne.count-1,E.width,4)===Gt?Dt.count=Math.max(Dt.count,ne.start+ne.count-Dt.start):(++kt,ht[kt]=ne)}ht.length=kt+1;const Ot=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Et=0,Dt=ht.length;Et<Dt;Et++){const ne=ht[Et],te=Math.floor(ne.start/4),Gt=Math.ceil(ne.count/4),ce=te%E.width,H=Math.floor(te/E.width),zt=Gt,Ut=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),i.texSubImage2D(o.TEXTURE_2D,0,ce,H,zt,Ut,at,gt,E.data)}P.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ot),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,jt)}}function Y(P,E,at){let gt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(gt=o.TEXTURE_3D);const bt=xt(P,E),ht=E.source;i.bindTexture(gt,P.__webglTexture,o.TEXTURE0+at);const kt=r.get(ht);if(ht.version!==kt.__version||bt===!0){i.activeTexture(o.TEXTURE0+at);const Ot=Pe.getPrimaries(Pe.workingColorSpace),Qt=E.colorSpace===ms?null:Pe.getPrimaries(E.colorSpace),jt=E.colorSpace===ms||Ot===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Et=A(E.image,!1,c.maxTextureSize);Et=Wt(E,Et);const Dt=f.convert(E.format,E.colorSpace),ne=f.convert(E.type);let te=N(E.internalFormat,Dt,ne,E.colorSpace,E.isVideoTexture);oe(gt,E);let Gt;const ce=E.mipmaps,H=E.isVideoTexture!==!0,zt=kt.__version===void 0||bt===!0,Ut=ht.dataReady,Nt=O(E,Et);if(E.isDepthTexture)te=D(E.format===Ml,E.type),zt&&(H?i.texStorage2D(o.TEXTURE_2D,1,te,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Dt,ne,null));else if(E.isDataTexture)if(ce.length>0){H&&zt&&i.texStorage2D(o.TEXTURE_2D,Nt,te,ce[0].width,ce[0].height);for(let Tt=0,yt=ce.length;Tt<yt;Tt++)Gt=ce[Tt],H?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Dt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,Tt,te,Gt.width,Gt.height,0,Dt,ne,Gt.data);E.generateMipmaps=!1}else H?(zt&&i.texStorage2D(o.TEXTURE_2D,Nt,te,Et.width,Et.height),Ut&&$(E,Et,Dt,ne)):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Dt,ne,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Nt,te,ce[0].width,ce[0].height,Et.depth);for(let Tt=0,yt=ce.length;Tt<yt;Tt++)if(Gt=ce[Tt],E.format!==Fi)if(Dt!==null)if(H){if(Ut)if(E.layerUpdates.size>0){const qt=W_(Gt.width,Gt.height,E.format,E.type);for(const fe of E.layerUpdates){const je=Gt.data.subarray(fe*qt/Gt.data.BYTES_PER_ELEMENT,(fe+1)*qt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,fe,Gt.width,Gt.height,1,Dt,je)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Gt.width,Gt.height,Et.depth,Dt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,te,Gt.width,Gt.height,Et.depth,0,Gt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ut&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Gt.width,Gt.height,Et.depth,Dt,ne,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,te,Gt.width,Gt.height,Et.depth,0,Dt,ne,Gt.data)}else{H&&zt&&i.texStorage2D(o.TEXTURE_2D,Nt,te,ce[0].width,ce[0].height);for(let Tt=0,yt=ce.length;Tt<yt;Tt++)Gt=ce[Tt],E.format!==Fi?Dt!==null?H?Ut&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Dt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,te,Gt.width,Gt.height,0,Gt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Dt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,Tt,te,Gt.width,Gt.height,0,Dt,ne,Gt.data)}else if(E.isDataArrayTexture)if(H){if(zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Nt,te,Et.width,Et.height,Et.depth),Ut)if(E.layerUpdates.size>0){const Tt=W_(Et.width,Et.height,E.format,E.type);for(const yt of E.layerUpdates){const qt=Et.data.subarray(yt*Tt/Et.data.BYTES_PER_ELEMENT,(yt+1)*Tt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Et.width,Et.height,1,Dt,ne,qt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Dt,ne,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,te,Et.width,Et.height,Et.depth,0,Dt,ne,Et.data);else if(E.isData3DTexture)H?(zt&&i.texStorage3D(o.TEXTURE_3D,Nt,te,Et.width,Et.height,Et.depth),Ut&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Dt,ne,Et.data)):i.texImage3D(o.TEXTURE_3D,0,te,Et.width,Et.height,Et.depth,0,Dt,ne,Et.data);else if(E.isFramebufferTexture){if(zt)if(H)i.texStorage2D(o.TEXTURE_2D,Nt,te,Et.width,Et.height);else{let Tt=Et.width,yt=Et.height;for(let qt=0;qt<Nt;qt++)i.texImage2D(o.TEXTURE_2D,qt,te,Tt,yt,0,Dt,ne,null),Tt>>=1,yt>>=1}}else if(ce.length>0){if(H&&zt){const Tt=le(ce[0]);i.texStorage2D(o.TEXTURE_2D,Nt,te,Tt.width,Tt.height)}for(let Tt=0,yt=ce.length;Tt<yt;Tt++)Gt=ce[Tt],H?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Dt,ne,Gt):i.texImage2D(o.TEXTURE_2D,Tt,te,Dt,ne,Gt);E.generateMipmaps=!1}else if(H){if(zt){const Tt=le(Et);i.texStorage2D(o.TEXTURE_2D,Nt,te,Tt.width,Tt.height)}Ut&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,ne,Et)}else i.texImage2D(o.TEXTURE_2D,0,te,Dt,ne,Et);y(E)&&_(gt),kt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,at){if(E.image.length!==6)return;const gt=xt(P,E),bt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+at);const ht=r.get(bt);if(bt.version!==ht.__version||gt===!0){i.activeTexture(o.TEXTURE0+at);const kt=Pe.getPrimaries(Pe.workingColorSpace),Ot=E.colorSpace===ms?null:Pe.getPrimaries(E.colorSpace),Qt=E.colorSpace===ms||kt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const jt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,Dt=[];for(let yt=0;yt<6;yt++)!jt&&!Et?Dt[yt]=A(E.image[yt],!0,c.maxCubemapSize):Dt[yt]=Et?E.image[yt].image:E.image[yt],Dt[yt]=Wt(E,Dt[yt]);const ne=Dt[0],te=f.convert(E.format,E.colorSpace),Gt=f.convert(E.type),ce=N(E.internalFormat,te,Gt,E.colorSpace),H=E.isVideoTexture!==!0,zt=ht.__version===void 0||gt===!0,Ut=bt.dataReady;let Nt=O(E,ne);oe(o.TEXTURE_CUBE_MAP,E);let Tt;if(jt){H&&zt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Nt,ce,ne.width,ne.height);for(let yt=0;yt<6;yt++){Tt=Dt[yt].mipmaps;for(let qt=0;qt<Tt.length;qt++){const fe=Tt[qt];E.format!==Fi?te!==null?H?Ut&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,fe.width,fe.height,te,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,ce,fe.width,fe.height,0,fe.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,fe.width,fe.height,te,Gt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,ce,fe.width,fe.height,0,te,Gt,fe.data)}}}else{if(Tt=E.mipmaps,H&&zt){Tt.length>0&&Nt++;const yt=le(Dt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Nt,ce,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Et){H?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Dt[yt].width,Dt[yt].height,te,Gt,Dt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ce,Dt[yt].width,Dt[yt].height,0,te,Gt,Dt[yt].data);for(let qt=0;qt<Tt.length;qt++){const je=Tt[qt].image[yt].image;H?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,je.width,je.height,te,Gt,je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,ce,je.width,je.height,0,te,Gt,je.data)}}else{H?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,te,Gt,Dt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ce,te,Gt,Dt[yt]);for(let qt=0;qt<Tt.length;qt++){const fe=Tt[qt];H?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,te,Gt,fe.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,ce,te,Gt,fe.image[yt])}}}y(E)&&_(o.TEXTURE_CUBE_MAP),ht.__version=bt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,at,gt,bt,ht){const kt=f.convert(at.format,at.colorSpace),Ot=f.convert(at.type),Qt=N(at.internalFormat,kt,Ot,at.colorSpace),jt=r.get(E),Et=r.get(at);if(Et.__renderTarget=E,!jt.__hasExternalTextures){const Dt=Math.max(1,E.width>>ht),ne=Math.max(1,E.height>>ht);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,ht,Qt,Dt,ne,E.depth,0,kt,Ot,null):i.texImage2D(bt,ht,Qt,Dt,ne,0,kt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Ht(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,bt,Et.__webglTexture,0,ee(E)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,bt,Et.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function wt(P,E,at){if(o.bindRenderbuffer(o.RENDERBUFFER,P),E.depthBuffer){const gt=E.depthTexture,bt=gt&&gt.isDepthTexture?gt.type:null,ht=D(E.stencilBuffer,bt),kt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=ee(E);Ht(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,ht,E.width,E.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,ht,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ht,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,P)}else{const gt=E.textures;for(let bt=0;bt<gt.length;bt++){const ht=gt[bt],kt=f.convert(ht.format,ht.colorSpace),Ot=f.convert(ht.type),Qt=N(ht.internalFormat,kt,Ot,ht.colorSpace),jt=ee(E);at&&Ht(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,jt,Qt,E.width,E.height):Ht(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,jt,Qt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(E.depthTexture);gt.__renderTarget=E,(!gt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);const bt=gt.__webglTexture,ht=ee(E);if(E.depthTexture.format===bl)Ht(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0);else if(E.depthTexture.format===Ml)Ht(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Mt(P){const E=r.get(P),at=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const gt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),gt){const bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,gt.removeEventListener("dispose",bt)};gt.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=gt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const gt=P.texture.mipmaps;gt&&gt.length>0?At(E.__webglFramebuffer[0],P):At(E.__webglFramebuffer,P)}else if(at){E.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[gt]),E.__webglDepthbuffer[gt]===void 0)E.__webglDepthbuffer[gt]=o.createRenderbuffer(),wt(E.__webglDepthbuffer[gt],P,!1);else{const bt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,ht)}}else{const gt=P.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),wt(E.__webglDepthbuffer,P,!1);else{const bt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pt(P,E,at){const gt=r.get(P);E!==void 0&&St(gt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Mt(P)}function ae(P){const E=P.texture,at=r.get(P),gt=r.get(E);P.addEventListener("dispose",I);const bt=P.textures,ht=P.isWebGLCubeRenderTarget===!0,kt=bt.length>1;if(kt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=E.version,h.memory.textures++),ht){at.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(E.mipmaps&&E.mipmaps.length>0){at.__webglFramebuffer[Ot]=[];for(let Qt=0;Qt<E.mipmaps.length;Qt++)at.__webglFramebuffer[Ot][Qt]=o.createFramebuffer()}else at.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ot=0;Ot<E.mipmaps.length;Ot++)at.__webglFramebuffer[Ot]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ot=0,Qt=bt.length;Ot<Qt;Ot++){const jt=r.get(bt[Ot]);jt.__webglTexture===void 0&&(jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Ht(P)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ot=0;Ot<bt.length;Ot++){const Qt=bt[Ot];at.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot]);const jt=f.convert(Qt.format,Qt.colorSpace),Et=f.convert(Qt.type),Dt=N(Qt.internalFormat,jt,Et,Qt.colorSpace,P.isXRRenderTarget===!0),ne=ee(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Dt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),wt(at.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),oe(o.TEXTURE_CUBE_MAP,E);for(let Ot=0;Ot<6;Ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let Qt=0;Qt<E.mipmaps.length;Qt++)St(at.__webglFramebuffer[Ot][Qt],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Qt);else St(at.__webglFramebuffer[Ot],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);y(E)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Ot=0,Qt=bt.length;Ot<Qt;Ot++){const jt=bt[Ot],Et=r.get(jt);let Dt=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,Et.__webglTexture),oe(Dt,jt),St(at.__webglFramebuffer,P,jt,o.COLOR_ATTACHMENT0+Ot,Dt,0),y(jt)&&_(Dt)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ot=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,gt.__webglTexture),oe(Ot,E),E.mipmaps&&E.mipmaps.length>0)for(let Qt=0;Qt<E.mipmaps.length;Qt++)St(at.__webglFramebuffer[Qt],P,E,o.COLOR_ATTACHMENT0,Ot,Qt);else St(at.__webglFramebuffer,P,E,o.COLOR_ATTACHMENT0,Ot,0);y(E)&&_(Ot),i.unbindTexture()}P.depthBuffer&&Mt(P)}function ke(P){const E=P.textures;for(let at=0,gt=E.length;at<gt;at++){const bt=E[at];if(y(bt)){const ht=U(P),kt=r.get(bt).__webglTexture;i.bindTexture(ht,kt),_(ht),i.unbindTexture()}}}const G=[],ue=[];function $t(P){if(P.samples>0){if(Ht(P)===!1){const E=P.textures,at=P.width,gt=P.height;let bt=o.COLOR_BUFFER_BIT;const ht=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(P),Ot=E.length>1;if(Ot)for(let jt=0;jt<E.length;jt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Qt=P.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let jt=0;jt<E.length;jt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[jt]);const Et=r.get(E[jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Et,0)}o.blitFramebuffer(0,0,at,gt,0,0,at,gt,bt,o.NEAREST),x===!0&&(G.length=0,ue.length=0,G.push(o.COLOR_ATTACHMENT0+jt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(G.push(ht),ue.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ue)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,G))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let jt=0;jt<E.length;jt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[jt]);const Et=r.get(E[jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.TEXTURE_2D,Et,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&x){const E=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ee(P){return Math.min(c.maxSamples,P.samples)}function Ht(P){const E=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(P){const E=h.render.frame;v.get(P)!==E&&(v.set(P,E),P.update())}function Wt(P,E){const at=P.colorSpace,gt=P.format,bt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==uo&&at!==ms&&(Pe.getTransfer(at)===Ye?(gt!==Fi||bt!==ea)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",at)),E}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=ot,this.resetTextureUnits=Z,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=lt,this.setTextureCube=J,this.rebindTextures=Pt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ht}function r2(o,e){function i(r,c=ms){let f;const h=Pe.getTransfer(c);if(r===ea)return o.UNSIGNED_BYTE;if(r===Xp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===kp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Av)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Rv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ev)return o.BYTE;if(r===Tv)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===Vp)return o.INT;if(r===$s)return o.UNSIGNED_INT;if(r===wa)return o.FLOAT;if(r===ho)return o.HALF_FLOAT;if(r===Cv)return o.ALPHA;if(r===wv)return o.RGB;if(r===Fi)return o.RGBA;if(r===bl)return o.DEPTH_COMPONENT;if(r===Ml)return o.DEPTH_STENCIL;if(r===Dv)return o.RED;if(r===qp)return o.RED_INTEGER;if(r===Yp)return o.RG;if(r===Wp)return o.RG_INTEGER;if(r===jp)return o.RGBA_INTEGER;if(r===Mu||r===Eu||r===Tu||r===Au)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cp||r===up||r===fp||r===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===cp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dp||r===pp||r===mp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===dp||r===pp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===bp||r===Mp||r===Ep||r===Tp||r===Ap||r===Rp||r===Cp||r===wp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Dp||r===Up||r===Np)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Dp)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Up)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lp||r===Op||r===Pp||r===zp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Lp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Op)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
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

}`;class c2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new qv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new La({vertexShader:o2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Na(new Rl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u2 extends nr{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",x=1,p=null,v=null,m=null,S=null,b=null,T=null;const A=typeof XRWebGLBinding<"u",y=new c2,_={},U=i.getContextAttributes();let N=null,D=null;const O=[],L=[],I=new pe;let X=null;const w=new Ti;w.viewport=new rn;const R=new Ti;R.viewport=new rn;const F=[w,R],Z=new RE;let ot=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=O[Y];return Q===void 0&&(Q=new Hd,O[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=O[Y];return Q===void 0&&(Q=new Hd,O[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=O[Y];return Q===void 0&&(Q=new Hd,O[Y]=Q),Q.getHandSpace()};function ut(Y){const Q=L.indexOf(Y.inputSource);if(Q===-1)return;const St=O[Q];St!==void 0&&(St.update(Y.inputSource,Y.frame,p||h),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){c.removeEventListener("select",ut),c.removeEventListener("selectstart",ut),c.removeEventListener("selectend",ut),c.removeEventListener("squeeze",ut),c.removeEventListener("squeezestart",ut),c.removeEventListener("squeezeend",ut),c.removeEventListener("end",q),c.removeEventListener("inputsourceschange",lt);for(let Y=0;Y<O.length;Y++){const Q=L[Y];Q!==null&&(L[Y]=null,O[Y].disconnect(Q))}ot=null,dt=null,y.reset();for(const Y in _)delete _[Y];e.setRenderTarget(N),b=null,S=null,m=null,c=null,D=null,$.stop(),r.isPresenting=!1,e.setPixelRatio(X),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){f=Y,r.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(Y){p=Y},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(c,i)),m},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(Y){if(c=Y,c!==null){if(N=e.getRenderTarget(),c.addEventListener("select",ut),c.addEventListener("selectstart",ut),c.addEventListener("selectend",ut),c.addEventListener("squeeze",ut),c.addEventListener("squeezestart",ut),c.addEventListener("squeezeend",ut),c.addEventListener("end",q),c.addEventListener("inputsourceschange",lt),U.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(I),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,wt=null,At=null;U.depth&&(At=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=U.stencil?Ml:bl,wt=U.stencil?yl:$s);const Mt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(Mt),c.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new er(S.textureWidth,S.textureHeight,{format:Fi,type:ea,depthTexture:new kv(S.textureWidth,S.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const St={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(c,i,St),c.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),D=new er(b.framebufferWidth,b.framebufferHeight,{format:Fi,type:ea,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),p=null,h=await c.requestReferenceSpace(d),$.setContext(c),$.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function lt(Y){for(let Q=0;Q<Y.removed.length;Q++){const St=Y.removed[Q],wt=L.indexOf(St);wt>=0&&(L[wt]=null,O[wt].disconnect(St))}for(let Q=0;Q<Y.added.length;Q++){const St=Y.added[Q];let wt=L.indexOf(St);if(wt===-1){for(let Mt=0;Mt<O.length;Mt++)if(Mt>=L.length){L.push(St),wt=Mt;break}else if(L[Mt]===null){L[Mt]=St,wt=Mt;break}if(wt===-1)break}const At=O[wt];At&&At.connect(St)}}const J=new rt,_t=new rt;function vt(Y,Q,St){J.setFromMatrixPosition(Q.matrixWorld),_t.setFromMatrixPosition(St.matrixWorld);const wt=J.distanceTo(_t),At=Q.projectionMatrix.elements,Mt=St.projectionMatrix.elements,Pt=At[14]/(At[10]-1),ae=At[14]/(At[10]+1),ke=(At[9]+1)/At[5],G=(At[9]-1)/At[5],ue=(At[8]-1)/At[0],$t=(Mt[8]+1)/Mt[0],ee=Pt*ue,Ht=Pt*$t,Fe=wt/(-ue+$t),Wt=Fe*-ue;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Wt),Y.translateZ(Fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const le=Pt+Fe,P=ae+Fe,E=ee-Wt,at=Ht+(wt-Wt),gt=ke*ae/P*le,bt=G*ae/P*le;Y.projectionMatrix.makePerspective(E,at,gt,bt,le,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Xt(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(c===null)return;let Q=Y.near,St=Y.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(St=y.depthFar)),Z.near=R.near=w.near=Q,Z.far=R.far=w.far=St,(ot!==Z.near||dt!==Z.far)&&(c.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ot=Z.near,dt=Z.far),Z.layers.mask=Y.layers.mask|6,w.layers.mask=Z.layers.mask&3,R.layers.mask=Z.layers.mask&5;const wt=Y.parent,At=Z.cameras;Xt(Z,wt);for(let Mt=0;Mt<At.length;Mt++)Xt(At[Mt],wt);At.length===2?vt(Z,w,R):Z.projectionMatrix.copy(w.projectionMatrix),oe(Y,Z,wt)};function oe(Y,Q,St){St===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ip*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&b===null))return x},this.setFoveation=function(Y){x=Y,S!==null&&(S.fixedFoveation=Y),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(Y){return _[Y]};let xt=null;function z(Y,Q){if(v=Q.getViewerPose(p||h),T=Q,v!==null){const St=v.views;b!==null&&(e.setRenderTargetFramebuffer(D,b.framebuffer),e.setRenderTarget(D));let wt=!1;St.length!==Z.cameras.length&&(Z.cameras.length=0,wt=!0);for(let ae=0;ae<St.length;ae++){const ke=St[ae];let G=null;if(b!==null)G=b.getViewport(ke);else{const $t=m.getViewSubImage(S,ke);G=$t.viewport,ae===0&&(e.setRenderTargetTextures(D,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(D))}let ue=F[ae];ue===void 0&&(ue=new Ti,ue.layers.enable(ae),ue.viewport=new rn,F[ae]=ue),ue.matrix.fromArray(ke.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ke.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(G.x,G.y,G.width,G.height),ae===0&&(Z.matrix.copy(ue.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),wt===!0&&Z.cameras.push(ue)}const At=c.enabledFeatures;if(At&&At.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&A){m=r.getBinding();const ae=m.getDepthInformation(St[0]);ae&&ae.isValid&&ae.texture&&y.init(ae,c.renderState)}if(At&&At.includes("camera-access")&&A){e.state.unbindTexture(),m=r.getBinding();for(let ae=0;ae<St.length;ae++){const ke=St[ae].camera;if(ke){let G=_[ke];G||(G=new qv,_[ke]=G);const ue=m.getCameraImage(ke);G.sourceTexture=ue}}}}for(let St=0;St<O.length;St++){const wt=L[St],At=O[St];wt!==null&&At!==void 0&&At.update(wt,Q,p||h)}xt&&xt(Y,Q),Q.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Q}),T=null}const $=new jv;$.setAnimationLoop(z),this.setAnimationLoop=function(Y){xt=Y},this.dispose=function(){}}}const js=new na,f2=new on;function h2(o,e){function i(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,Hv(o)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function c(y,_,U,N,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(y,_):_.isMeshToonMaterial?(f(y,_),m(y,_)):_.isMeshPhongMaterial?(f(y,_),v(y,_)):_.isMeshStandardMaterial?(f(y,_),S(y,_),_.isMeshPhysicalMaterial&&b(y,_,D)):_.isMeshMatcapMaterial?(f(y,_),T(y,_)):_.isMeshDepthMaterial?f(y,_):_.isMeshDistanceMaterial?(f(y,_),A(y,_)):_.isMeshNormalMaterial?f(y,_):_.isLineBasicMaterial?(h(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?x(y,_,U,N):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,i(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===ti&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,i(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===ti&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,i(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,i(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const U=e.get(_),N=U.envMap,D=U.envMapRotation;N&&(y.envMap.value=N,js.copy(D),js.x*=-1,js.y*=-1,js.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),y.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(js)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,y.aoMapTransform))}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function x(y,_,U,N){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*U,y.scale.value=N*.5,_.map&&(y.map.value=_.map,i(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function v(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function m(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function S(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function b(y,_,U){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ti&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,_){_.matcap&&(y.matcap.value=_.matcap)}function A(y,_){const U=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function d2(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(U,N){const D=N.program;r.uniformBlockBinding(U,D)}function p(U,N){let D=c[U.id];D===void 0&&(T(U),D=v(U),c[U.id]=D,U.addEventListener("dispose",y));const O=N.program;r.updateUBOMapping(U,O);const L=e.render.frame;f[U.id]!==L&&(S(U),f[U.id]=L)}function v(U){const N=m();U.__bindingPointIndex=N;const D=o.createBuffer(),O=U.__size,L=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,O,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const N=c[U.id],D=U.uniforms,O=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,I=D.length;L<I;L++){const X=Array.isArray(D[L])?D[L]:[D[L]];for(let w=0,R=X.length;w<R;w++){const F=X[w];if(b(F,L,w,O)===!0){const Z=F.__offset,ot=Array.isArray(F.value)?F.value:[F.value];let dt=0;for(let ut=0;ut<ot.length;ut++){const q=ot[ut],lt=A(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Z+dt,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,dt),dt+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(U,N,D,O){const L=U.value,I=N+"_"+D;if(O[I]===void 0)return typeof L=="number"||typeof L=="boolean"?O[I]=L:O[I]=L.clone(),!0;{const X=O[I];if(typeof L=="number"||typeof L=="boolean"){if(X!==L)return O[I]=L,!0}else if(X.equals(L)===!1)return X.copy(L),!0}return!1}function T(U){const N=U.uniforms;let D=0;const O=16;for(let I=0,X=N.length;I<X;I++){const w=Array.isArray(N[I])?N[I]:[N[I]];for(let R=0,F=w.length;R<F;R++){const Z=w[R],ot=Array.isArray(Z.value)?Z.value:[Z.value];for(let dt=0,ut=ot.length;dt<ut;dt++){const q=ot[dt],lt=A(q),J=D%O,_t=J%lt.boundary,vt=J+_t;D+=_t,vt!==0&&O-vt<lt.storage&&(D+=O-vt),Z.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=D,D+=lt.storage}}}const L=D%O;return L>0&&(D+=O-L),U.__size=D,U.__cache={},this}function A(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):de("WebGLRenderer: Unsupported uniform value type.",U),N}function y(U){const N=U.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(c[N.id]),delete c[N.id],delete f[N.id]}function _(){for(const U in c)o.deleteBuffer(c[U]);h=[],c={},f={}}return{bind:x,update:p,dispose:_}}const p2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ea=null;function m2(){return Ea===null&&(Ea=new pE(p2,32,32,Yp,ho),Ea.minFilter=Ai,Ea.magFilter=Ai,Ea.wrapS=Ca,Ea.wrapT=Ca,Ea.generateMipmaps=!1,Ea.needsUpdate=!0),Ea}class x2{constructor(e={}){const{canvas:i=FM(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=h;const T=new Set([jp,Wp,qp]),A=new Set([ea,$s,Sl,yl,Xp,kp]),y=new Uint32Array(4),_=new Int32Array(4);let U=null,N=null;const D=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1;this._outputColorSpace=Ei;let X=0,w=0,R=null,F=-1,Z=null;const ot=new rn,dt=new rn;let ut=null;const q=new we(0);let lt=0,J=i.width,_t=i.height,vt=1,Xt=null,oe=null;const xt=new rn(0,0,J,_t),z=new rn(0,0,J,_t);let $=!1;const Y=new Qp;let Q=!1,St=!1;const wt=new on,At=new rt,Mt=new rn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function ke(){return R===null?vt:1}let G=r;function ue(C,K){return i.getContext(C,K)}try{const C={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Gp}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",yt,!1),i.addEventListener("webglcontextcreationerror",qt,!1),G===null){const K="webgl2";if(G=ue(K,C),G===null)throw ue(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let $t,ee,Ht,Fe,Wt,le,P,E,at,gt,bt,ht,kt,Ot,Qt,jt,Et,Dt,ne,te,Gt,ce,H,zt;function Ut(){$t=new ET(G),$t.init(),ce=new r2(G,$t),ee=new mT(G,$t,e,ce),Ht=new a2(G,$t),ee.reversedDepthBuffer&&S&&Ht.buffers.depth.setReversed(!0),Fe=new RT(G),Wt=new qA,le=new s2(G,$t,Ht,Wt,ee,ce,Fe),P=new gT(L),E=new MT(L),at=new UE(G),H=new dT(G,at),gt=new TT(G,at,Fe,H),bt=new wT(G,gt,at,Fe),ne=new CT(G,ee,le),jt=new xT(Wt),ht=new kA(L,P,E,$t,ee,H,jt),kt=new h2(L,Wt),Ot=new WA,Qt=new $A($t),Dt=new hT(L,P,E,Ht,bt,b,x),Et=new n2(L,bt,ee),zt=new d2(G,Fe,ee,Ht),te=new pT(G,$t,Fe),Gt=new AT(G,$t,Fe),Fe.programs=ht.programs,L.capabilities=ee,L.extensions=$t,L.properties=Wt,L.renderLists=Ot,L.shadowMap=Et,L.state=Ht,L.info=Fe}Ut();const Nt=new u2(L,G);this.xr=Nt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=$t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=$t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(J,_t,!1))},this.getSize=function(C){return C.set(J,_t)},this.setSize=function(C,K,ct=!0){if(Nt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,_t=K,i.width=Math.floor(C*vt),i.height=Math.floor(K*vt),ct===!0&&(i.style.width=C+"px",i.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(J*vt,_t*vt).floor()},this.setDrawingBufferSize=function(C,K,ct){J=C,_t=K,vt=ct,i.width=Math.floor(C*ct),i.height=Math.floor(K*ct),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,K,ct,ft){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,K,ct,ft),Ht.viewport(ot.copy(xt).multiplyScalar(vt).round())},this.getScissor=function(C){return C.copy(z)},this.setScissor=function(C,K,ct,ft){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,K,ct,ft),Ht.scissor(dt.copy(z).multiplyScalar(vt).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){Ht.setScissorTest($=C)},this.setOpaqueSort=function(C){Xt=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,ct=!0){let ft=0;if(C){let tt=!1;if(R!==null){const Rt=R.texture.format;tt=T.has(Rt)}if(tt){const Rt=R.texture.type,Ct=A.has(Rt),It=Dt.getClearColor(),Ft=Dt.getClearAlpha(),ie=It.r,re=It.g,Jt=It.b;Ct?(y[0]=ie,y[1]=re,y[2]=Jt,y[3]=Ft,G.clearBufferuiv(G.COLOR,0,y)):(_[0]=ie,_[1]=re,_[2]=Jt,_[3]=Ft,G.clearBufferiv(G.COLOR,0,_))}else ft|=G.COLOR_BUFFER_BIT}K&&(ft|=G.DEPTH_BUFFER_BIT),ct&&(ft|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",yt,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),Dt.dispose(),Ot.dispose(),Qt.dispose(),Wt.dispose(),P.dispose(),E.dispose(),bt.dispose(),H.dispose(),zt.dispose(),ht.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Cl),Nt.removeEventListener("sessionend",wl),ia.stop()};function Tt(C){C.preventDefault(),M_("WebGLRenderer: Context Lost."),I=!0}function yt(){M_("WebGLRenderer: Context Restored."),I=!1;const C=Fe.autoReset,K=Et.enabled,ct=Et.autoUpdate,ft=Et.needsUpdate,tt=Et.type;Ut(),Fe.autoReset=C,Et.enabled=K,Et.autoUpdate=ct,Et.needsUpdate=ft,Et.type=tt}function qt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const K=C.target;K.removeEventListener("dispose",fe),je(K)}function je(C){Ue(C),Wt.remove(C)}function Ue(C){const K=Wt.get(C).programs;K!==void 0&&(K.forEach(function(ct){ht.releaseProgram(ct)}),C.isShaderMaterial&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ct,ft,tt,Rt){K===null&&(K=Pt);const Ct=tt.isMesh&&tt.matrixWorld.determinant()<0,It=Ul(C,K,ct,ft,tt);Ht.setMaterial(ft,Ct);let Ft=ct.index,ie=1;if(ft.wireframe===!0){if(Ft=gt.getWireframeAttribute(ct),Ft===void 0)return;ie=2}const re=ct.drawRange,Jt=ct.attributes.position;let Se=re.start*ie,Ne=(re.start+re.count)*ie;Rt!==null&&(Se=Math.max(Se,Rt.start*ie),Ne=Math.min(Ne,(Rt.start+Rt.count)*ie)),Ft!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,Ft.count)):Jt!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Jt.count));const Ze=Ne-Se;if(Ze<0||Ze===1/0)return;H.setup(tt,ft,It,ct,Ft);let Ke,De=te;if(Ft!==null&&(Ke=at.get(Ft),De=Gt,De.setIndex(Ke)),tt.isMesh)ft.wireframe===!0?(Ht.setLineWidth(ft.wireframeLinewidth*ke()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if(tt.isLine){let Zt=ft.linewidth;Zt===void 0&&(Zt=1),Ht.setLineWidth(Zt*ke()),tt.isLineSegments?De.setMode(G.LINES):tt.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else tt.isPoints?De.setMode(G.POINTS):tt.isSprite&&De.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)El("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))De.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Zt=tt._multiDrawStarts,He=tt._multiDrawCounts,ye=tt._multiDrawCount,Oe=Ft?at.get(Ft).bytesPerElement:1,aa=Wt.get(ft).currentProgram.getUniforms();for(let Pn=0;Pn<ye;Pn++)aa.setValue(G,"_gl_DrawID",Pn),De.render(Zt[Pn]/Oe,He[Pn])}else if(tt.isInstancedMesh)De.renderInstances(Se,Ze,tt.count);else if(ct.isInstancedBufferGeometry){const Zt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,He=Math.min(ct.instanceCount,Zt);De.renderInstances(Se,Ze,He)}else De.render(Se,Ze)};function tn(C,K,ct){C.transparent===!0&&C.side===Ra&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Hi(C,K,ct),C.side=_s,C.needsUpdate=!0,Hi(C,K,ct),C.side=Ra):Hi(C,K,ct)}this.compile=function(C,K,ct=null){ct===null&&(ct=C),N=Qt.get(ct),N.init(K),O.push(N),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(N.pushLight(tt),tt.castShadow&&N.pushShadow(tt))}),C!==ct&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(N.pushLight(tt),tt.castShadow&&N.pushShadow(tt))}),N.setupLights();const ft=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Ct=0;Ct<Rt.length;Ct++){const It=Rt[Ct];tn(It,ct,tt),ft.add(It)}else tn(Rt,ct,tt),ft.add(Rt)}),N=O.pop(),ft},this.compileAsync=function(C,K,ct=null){const ft=this.compile(C,K,ct);return new Promise(tt=>{function Rt(){if(ft.forEach(function(Ct){Wt.get(Ct).currentProgram.isReady()&&ft.delete(Ct)}),ft.size===0){tt(C);return}setTimeout(Rt,10)}$t.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let fn=null;function Fn(C){fn&&fn(C)}function Cl(){ia.stop()}function wl(){ia.start()}const ia=new jv;ia.setAnimationLoop(Fn),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(C){fn=C,Nt.setAnimationLoop(C),C===null?ia.stop():ia.start()},Nt.addEventListener("sessionstart",Cl),Nt.addEventListener("sessionend",wl),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(K),K=Nt.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,K,R),N=Qt.get(C,O.length),N.init(K),O.push(N),wt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(wt,$i,K.reversedDepth),St=this.localClippingEnabled,Q=jt.init(this.clippingPlanes,St),U=Ot.get(C,D.length),U.init(),D.push(U),Nt.enabled===!0&&Nt.isPresenting===!0){const Rt=L.xr.getDepthSensingMesh();Rt!==null&&Oa(Rt,K,-1/0,L.sortObjects)}Oa(C,K,0,L.sortObjects),U.finish(),L.sortObjects===!0&&U.sort(Xt,oe),ae=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,ae&&Dt.addToRenderList(U,C),this.info.render.frame++,Q===!0&&jt.beginShadows();const ct=N.state.shadowsArray;Et.render(ct,C,K),Q===!0&&jt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=U.opaque,tt=U.transmissive;if(N.setupLights(),K.isArrayCamera){const Rt=K.cameras;if(tt.length>0)for(let Ct=0,It=Rt.length;Ct<It;Ct++){const Ft=Rt[Ct];Ss(ft,tt,C,Ft)}ae&&Dt.render(C);for(let Ct=0,It=Rt.length;Ct<It;Ct++){const Ft=Rt[Ct];vs(U,C,Ft,Ft.viewport)}}else tt.length>0&&Ss(ft,tt,C,K),ae&&Dt.render(C),vs(U,C,K);R!==null&&w===0&&(le.updateMultisampleRenderTarget(R),le.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(L,C,K),H.resetDefaultState(),F=-1,Z=null,O.pop(),O.length>0?(N=O[O.length-1],Q===!0&&jt.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?U=D[D.length-1]:U=null};function Oa(C,K,ct,ft){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)N.pushLight(C),C.castShadow&&N.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){ft&&Mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);const Ct=bt.update(C),It=C.material;It.visible&&U.push(C,Ct,It,ct,Mt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){const Ct=bt.update(C),It=C.material;if(ft&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Mt.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Mt.copy(Ct.boundingSphere.center)),Mt.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){const Ft=Ct.groups;for(let ie=0,re=Ft.length;ie<re;ie++){const Jt=Ft[ie],Se=It[Jt.materialIndex];Se&&Se.visible&&U.push(C,Ct,Se,ct,Mt.z,Jt)}}else It.visible&&U.push(C,Ct,It,ct,Mt.z,null)}}const Rt=C.children;for(let Ct=0,It=Rt.length;Ct<It;Ct++)Oa(Rt[Ct],K,ct,ft)}function vs(C,K,ct,ft){const{opaque:tt,transmissive:Rt,transparent:Ct}=C;N.setupLightsView(ct),Q===!0&&jt.setGlobalState(L.clippingPlanes,ct),ft&&Ht.viewport(ot.copy(ft)),tt.length>0&&di(tt,K,ct),Rt.length>0&&di(Rt,K,ct),Ct.length>0&&di(Ct,K,ct),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ss(C,K,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[ft.id]===void 0&&(N.state.transmissionRenderTarget[ft.id]=new er(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ho:ea,minFilter:Js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Rt=N.state.transmissionRenderTarget[ft.id],Ct=ft.viewport||ot;Rt.setSize(Ct.z*L.transmissionResolutionScale,Ct.w*L.transmissionResolutionScale);const It=L.getRenderTarget(),Ft=L.getActiveCubeFace(),ie=L.getActiveMipmapLevel();L.setRenderTarget(Rt),L.getClearColor(q),lt=L.getClearAlpha(),lt<1&&L.setClearColor(16777215,.5),L.clear(),ae&&Dt.render(ct);const re=L.toneMapping;L.toneMapping=gs;const Jt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),N.setupLightsView(ft),Q===!0&&jt.setGlobalState(L.clippingPlanes,ft),di(C,ct,ft),le.updateMultisampleRenderTarget(Rt),le.updateRenderTargetMipmap(Rt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ne=0,Ze=K.length;Ne<Ze;Ne++){const Ke=K[Ne],{object:De,geometry:Zt,material:He,group:ye}=Ke;if(He.side===Ra&&De.layers.test(ft.layers)){const Oe=He.side;He.side=ti,He.needsUpdate=!0,ys(De,ct,ft,Zt,He,ye),He.side=Oe,He.needsUpdate=!0,Se=!0}}Se===!0&&(le.updateMultisampleRenderTarget(Rt),le.updateRenderTargetMipmap(Rt))}L.setRenderTarget(It,Ft,ie),L.setClearColor(q,lt),Jt!==void 0&&(ft.viewport=Jt),L.toneMapping=re}function di(C,K,ct){const ft=K.isScene===!0?K.overrideMaterial:null;for(let tt=0,Rt=C.length;tt<Rt;tt++){const Ct=C[tt],{object:It,geometry:Ft,group:ie}=Ct;let re=Ct.material;re.allowOverride===!0&&ft!==null&&(re=ft),It.layers.test(ct.layers)&&ys(It,K,ct,Ft,re,ie)}}function ys(C,K,ct,ft,tt,Rt){C.onBeforeRender(L,K,ct,ft,tt,Rt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(L,K,ct,ft,C,Rt),tt.transparent===!0&&tt.side===Ra&&tt.forceSinglePass===!1?(tt.side=ti,tt.needsUpdate=!0,L.renderBufferDirect(ct,K,ft,tt,C,Rt),tt.side=_s,tt.needsUpdate=!0,L.renderBufferDirect(ct,K,ft,tt,C,Rt),tt.side=Ra):L.renderBufferDirect(ct,K,ft,tt,C,Rt),C.onAfterRender(L,K,ct,ft,tt,Rt)}function Hi(C,K,ct){K.isScene!==!0&&(K=Pt);const ft=Wt.get(C),tt=N.state.lights,Rt=N.state.shadowsArray,Ct=tt.state.version,It=ht.getParameters(C,tt.state,Rt,K,ct),Ft=ht.getProgramCacheKey(It);let ie=ft.programs;ft.environment=C.isMeshStandardMaterial?K.environment:null,ft.fog=K.fog,ft.envMap=(C.isMeshStandardMaterial?E:P).get(C.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",fe),ie=new Map,ft.programs=ie);let re=ie.get(Ft);if(re!==void 0){if(ft.currentProgram===re&&ft.lightsStateVersion===Ct)return Dl(C,It),re}else It.uniforms=ht.getUniforms(C),C.onBeforeCompile(It,L),re=ht.acquireProgram(It,Ft),ie.set(Ft,re),ft.uniforms=It.uniforms;const Jt=ft.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Jt.clippingPlanes=jt.uniform),Dl(C,It),ft.needsLights=bs(C),ft.lightsStateVersion=Ct,ft.needsLights&&(Jt.ambientLightColor.value=tt.state.ambient,Jt.lightProbe.value=tt.state.probe,Jt.directionalLights.value=tt.state.directional,Jt.directionalLightShadows.value=tt.state.directionalShadow,Jt.spotLights.value=tt.state.spot,Jt.spotLightShadows.value=tt.state.spotShadow,Jt.rectAreaLights.value=tt.state.rectArea,Jt.ltc_1.value=tt.state.rectAreaLTC1,Jt.ltc_2.value=tt.state.rectAreaLTC2,Jt.pointLights.value=tt.state.point,Jt.pointLightShadows.value=tt.state.pointShadow,Jt.hemisphereLights.value=tt.state.hemi,Jt.directionalShadowMap.value=tt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Jt.spotShadowMap.value=tt.state.spotShadowMap,Jt.spotLightMatrix.value=tt.state.spotLightMatrix,Jt.spotLightMap.value=tt.state.spotLightMap,Jt.pointShadowMap.value=tt.state.pointShadowMap,Jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=re,ft.uniformsList=null,re}function go(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Cu.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Dl(C,K){const ct=Wt.get(C);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function Ul(C,K,ct,ft,tt){K.isScene!==!0&&(K=Pt),le.resetTextureUnits();const Rt=K.fog,Ct=ft.isMeshStandardMaterial?K.environment:null,It=R===null?L.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:uo,Ft=(ft.isMeshStandardMaterial?E:P).get(ft.envMap||Ct),ie=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,re=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Jt=!!ct.morphAttributes.position,Se=!!ct.morphAttributes.normal,Ne=!!ct.morphAttributes.color;let Ze=gs;ft.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=L.toneMapping);const Ke=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,De=Ke!==void 0?Ke.length:0,Zt=Wt.get(ft),He=N.state.lights;if(Q===!0&&(St===!0||C!==Z)){const bn=C===Z&&ft.id===F;jt.setState(ft,C,bn)}let ye=!1;ft.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==He.state.version||Zt.outputColorSpace!==It||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==Ft||ft.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==jt.numPlanes||Zt.numIntersection!==jt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==re||Zt.morphTargets!==Jt||Zt.morphNormals!==Se||Zt.morphColors!==Ne||Zt.toneMapping!==Ze||Zt.morphTargetsCount!==De)&&(ye=!0):(ye=!0,Zt.__version=ft.version);let Oe=Zt.currentProgram;ye===!0&&(Oe=Hi(ft,K,tt));let aa=!1,Pn=!1,Pa=!1;const ze=Oe.getUniforms(),ln=Zt.uniforms;if(Ht.useProgram(Oe.program)&&(aa=!0,Pn=!0,Pa=!0),ft.id!==F&&(F=ft.id,Pn=!0),aa||Z!==C){Ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ze.setValue(G,"projectionMatrix",C.projectionMatrix),ze.setValue(G,"viewMatrix",C.matrixWorldInverse);const Cn=ze.map.cameraPosition;Cn!==void 0&&Cn.setValue(G,At.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&ze.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&ze.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,Pn=!0,Pa=!0)}if(tt.isSkinnedMesh){ze.setOptional(G,tt,"bindMatrix"),ze.setOptional(G,tt,"bindMatrixInverse");const bn=tt.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),ze.setValue(G,"boneTexture",bn.boneTexture,le))}tt.isBatchedMesh&&(ze.setOptional(G,tt,"batchingTexture"),ze.setValue(G,"batchingTexture",tt._matricesTexture,le),ze.setOptional(G,tt,"batchingIdTexture"),ze.setValue(G,"batchingIdTexture",tt._indirectTexture,le),ze.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ze.setValue(G,"batchingColorTexture",tt._colorsTexture,le));const Yn=ct.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ne.update(tt,ct,Oe),(Pn||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,ze.setValue(G,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(ln.envMap.value=Ft,ln.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=m2()),Pn&&(ze.setValue(G,"toneMappingExposure",L.toneMappingExposure),Zt.needsLights&&_o(ln,Pa),Rt&&ft.fog===!0&&kt.refreshFogUniforms(ln,Rt),kt.refreshMaterialUniforms(ln,ft,vt,_t,N.state.transmissionRenderTarget[C.id]),Cu.upload(G,go(Zt),ln,le)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Cu.upload(G,go(Zt),ln,le),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&ze.setValue(G,"center",tt.center),ze.setValue(G,"modelViewMatrix",tt.modelViewMatrix),ze.setValue(G,"normalMatrix",tt.normalMatrix),ze.setValue(G,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const bn=ft.uniformsGroups;for(let Cn=0,vo=bn.length;Cn<vo;Cn++){const _e=bn[Cn];zt.update(_e,Oe),zt.bind(_e,Oe)}}return Oe}function _o(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function bs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,K,ct){const ft=Wt.get(C);ft.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Wt.get(C.texture).__webglTexture=K,Wt.get(C.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ct,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const ct=Wt.get(C);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0};const Gu=G.createFramebuffer();this.setRenderTarget=function(C,K=0,ct=0){R=C,X=K,w=ct;let ft=!0,tt=null,Rt=!1,Ct=!1;if(C){const Ft=Wt.get(C);if(Ft.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(G.FRAMEBUFFER,null),ft=!1;else if(Ft.__webglFramebuffer===void 0)le.setupRenderTarget(C);else if(Ft.__hasExternalTextures)le.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Jt=C.depthTexture;if(Ft.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(C)}}const ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ct=!0);const re=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[K])?tt=re[K][ct]:tt=re[K],Rt=!0):C.samples>0&&le.useMultisampledRTT(C)===!1?tt=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[ct]:tt=re,ot.copy(C.viewport),dt.copy(C.scissor),ut=C.scissorTest}else ot.copy(xt).multiplyScalar(vt).floor(),dt.copy(z).multiplyScalar(vt).floor(),ut=$;if(ct!==0&&(tt=Gu),Ht.bindFramebuffer(G.FRAMEBUFFER,tt)&&ft&&Ht.drawBuffers(C,tt),Ht.viewport(ot),Ht.scissor(dt),Ht.setScissorTest(ut),Rt){const Ft=Wt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,ct)}else if(Ct){const Ft=K;for(let ie=0;ie<C.textures.length;ie++){const re=Wt.get(C.textures[ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ie,re.__webglTexture,ct,Ft)}}else if(C!==null&&ct!==0){const Ft=Wt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ft.__webglTexture,ct)}F=-1},this.readRenderTargetPixels=function(C,K,ct,ft,tt,Rt,Ct,It=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){Ht.bindFramebuffer(G.FRAMEBUFFER,Ft);try{const ie=C.textures[It],re=ie.format,Jt=ie.type;if(!ee.textureFormatReadable(re)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Jt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ft&&ct>=0&&ct<=C.height-tt&&(C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It),G.readPixels(K,ct,ft,tt,ce.convert(re),ce.convert(Jt),Rt))}finally{const ie=R!==null?Wt.get(R).__webglFramebuffer:null;Ht.bindFramebuffer(G.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(C,K,ct,ft,tt,Rt,Ct,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft)if(K>=0&&K<=C.width-ft&&ct>=0&&ct<=C.height-tt){Ht.bindFramebuffer(G.FRAMEBUFFER,Ft);const ie=C.textures[It],re=ie.format,Jt=ie.type;if(!ee.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Se),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It),G.readPixels(K,ct,ft,tt,ce.convert(re),ce.convert(Jt),0);const Ne=R!==null?Wt.get(R).__webglFramebuffer:null;Ht.bindFramebuffer(G.FRAMEBUFFER,Ne);const Ze=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await HM(G,Ze,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Se),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.deleteBuffer(Se),G.deleteSync(Ze),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,ct=0){const ft=Math.pow(2,-ct),tt=Math.floor(C.image.width*ft),Rt=Math.floor(C.image.height*ft),Ct=K!==null?K.x:0,It=K!==null?K.y:0;le.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,Ct,It,tt,Rt),Ht.unbindTexture()};const Nl=G.createFramebuffer(),Ll=G.createFramebuffer();this.copyTextureToTexture=function(C,K,ct=null,ft=null,tt=0,Rt=null){Rt===null&&(tt!==0?(El("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=tt,tt=0):Rt=0);let Ct,It,Ft,ie,re,Jt,Se,Ne,Ze;const Ke=C.isCompressedTexture?C.mipmaps[Rt]:C.image;if(ct!==null)Ct=ct.max.x-ct.min.x,It=ct.max.y-ct.min.y,Ft=ct.isBox3?ct.max.z-ct.min.z:1,ie=ct.min.x,re=ct.min.y,Jt=ct.isBox3?ct.min.z:0;else{const Yn=Math.pow(2,-tt);Ct=Math.floor(Ke.width*Yn),It=Math.floor(Ke.height*Yn),C.isDataArrayTexture?Ft=Ke.depth:C.isData3DTexture?Ft=Math.floor(Ke.depth*Yn):Ft=1,ie=0,re=0,Jt=0}ft!==null?(Se=ft.x,Ne=ft.y,Ze=ft.z):(Se=0,Ne=0,Ze=0);const De=ce.convert(K.format),Zt=ce.convert(K.type);let He;K.isData3DTexture?(le.setTexture3D(K,0),He=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(le.setTexture2DArray(K,0),He=G.TEXTURE_2D_ARRAY):(le.setTexture2D(K,0),He=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const ye=G.getParameter(G.UNPACK_ROW_LENGTH),Oe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),aa=G.getParameter(G.UNPACK_SKIP_PIXELS),Pn=G.getParameter(G.UNPACK_SKIP_ROWS),Pa=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ke.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ke.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);const ze=C.isDataArrayTexture||C.isData3DTexture,ln=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const Yn=Wt.get(C),bn=Wt.get(K),Cn=Wt.get(Yn.__renderTarget),vo=Wt.get(bn.__renderTarget);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,vo.__webglFramebuffer);for(let _e=0;_e<Ft;_e++)ze&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,tt,Jt+_e),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(K).__webglTexture,Rt,Ze+_e)),G.blitFramebuffer(ie,re,Ct,It,Se,Ne,Ct,It,G.DEPTH_BUFFER_BIT,G.NEAREST);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||Wt.has(C)){const Yn=Wt.get(C),bn=Wt.get(K);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,Nl),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ll);for(let Cn=0;Cn<Ft;Cn++)ze?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yn.__webglTexture,tt,Jt+Cn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Yn.__webglTexture,tt),ln?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Rt,Ze+Cn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Rt),tt!==0?G.blitFramebuffer(ie,re,Ct,It,Se,Ne,Ct,It,G.COLOR_BUFFER_BIT,G.NEAREST):ln?G.copyTexSubImage3D(He,Rt,Se,Ne,Ze+Cn,ie,re,Ct,It):G.copyTexSubImage2D(He,Rt,Se,Ne,ie,re,Ct,It);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(He,Rt,Se,Ne,Ze,Ct,It,Ft,De,Zt,Ke.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(He,Rt,Se,Ne,Ze,Ct,It,Ft,De,Ke.data):G.texSubImage3D(He,Rt,Se,Ne,Ze,Ct,It,Ft,De,Zt,Ke):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Se,Ne,Ct,It,De,Zt,Ke.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Se,Ne,Ke.width,Ke.height,De,Ke.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Se,Ne,Ct,It,De,Zt,Ke);G.pixelStorei(G.UNPACK_ROW_LENGTH,ye),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,aa),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Pa),Rt===0&&K.generateMipmaps&&G.generateMipmap(He),Ht.unbindTexture()},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&le.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?le.setTextureCube(C,0):C.isData3DTexture?le.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?le.setTexture2DArray(C,0):le.setTexture2D(C,0),Ht.unbindTexture()},this.resetState=function(){X=0,w=0,R=null,Ht.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const gv={type:"change"},$p={type:"start"},$v={type:"end"},bu=new Kp,_v=new ps,g2=Math.cos(70*VM.DEG2RAD),vn=new rt,$n=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class _2 extends wE{constructor(e,i=null){super(e,i),this.state=We.NONE,this.target=new rt,this.cursor=new rt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ao.ROTATE,MIDDLE:ao.DOLLY,RIGHT:ao.PAN},this.touches={ONE:no.ROTATE,TWO:no.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new rt,this._lastQuaternion=new tr,this._lastTargetPosition=new rt,this._quat=new tr().setFromUnitVectors(e.up,new rt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Y_,this._sphericalDelta=new Y_,this._scale=1,this._panOffset=new rt,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new rt,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S2.bind(this),this._onPointerDown=v2.bind(this),this._onPointerUp=y2.bind(this),this._onContextMenu=C2.bind(this),this._onMouseWheel=E2.bind(this),this._onKeyDown=T2.bind(this),this._onTouchStart=A2.bind(this),this._onTouchMove=R2.bind(this),this._onMouseDown=b2.bind(this),this._onMouseMove=M2.bind(this),this._interceptControlDown=w2.bind(this),this._interceptControlUp=D2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gv),this.update(),this.state=We.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),c<-Math.PI?c+=$n:c>Math.PI&&(c-=$n),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new rt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const p=new rt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(bu.origin.copy(this.object.position),bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bu.direction))<g2?this.object.lookAt(this.target):(_v.setFromNormalAndCoplanarPoint(this.object.up,this.target),bu.intersectPlane(_v,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(gv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;vn.copy(c).sub(this.target);let f=vn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new pe,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function v2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function S2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function y2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($v),this.state=We.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function b2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ao.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=We.DOLLY;break;case ao.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}break;case ao.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent($p)}function M2(o){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function E2(o){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(o.preventDefault(),this.dispatchEvent($p),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent($v))}function T2(o){this.enabled!==!1&&this._handleKeyDown(o)}function A2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case no.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=We.TOUCH_ROTATE;break;case no.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case no.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=We.TOUCH_DOLLY_PAN;break;case no.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent($p)}function R2(o){switch(this._trackPointer(o),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=We.NONE}}function C2(o){this.enabled!==!1&&o.preventDefault()}function w2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Fp=()=>{};function tS(){Fp(),Fp=()=>{}}function U2(o,e,i){tS();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},c=new dE;c.background=new we(3423568);const f=new Ti(42,9/16,.1,100);let h;try{h=new x2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new _2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,c.add(new ME(16777215,6713472,2.1));const x=new AE(16777215,2);x.position.set(4,7,5),c.add(x);const p=(_,U,N,D,O,L=c)=>{const I=new Na(_,new SE({color:U}));return I.position.set(N,D,O),L.add(I),I};p(new Rl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,c.add(new CE(20,20,8884643,6712957));function v(_){const U=new gl;c.add(U),p(new Pu(.25,.65,4,8),_,0,1.03,0,U),p(new Jp(.24,16,12),_,0,1.72,0,U);for(const N of[-.14,.14])p(new Pu(.095,.48,4,8),_,N,.37,0,U);return p(new mo(.12,.09,.1),2435382,0,1.72,.22,U),U}const m=v(8829413),S=v(14984842);p(new zu(.65,.65,.1,32),9205348,0,.85,0),p(new zu(.08,.12,.8,16),7234397,0,.4,0);function b(_=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),_){const U=r.angle*Math.PI/180,N=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(U)*N,r.height,Math.cos(U)*N),d.target.set(0,1,0),d.update()}}b();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,U,N,D,O]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const L=document.createElement("label");L.textContent=U+" ";const I=document.createElement("span");I.textContent=r[_],L.append(I);const X=document.createElement("input");X.type="range",X.min=N,X.max=D,X.step=O,X.value=r[_],X.addEventListener("input",()=>{r[_]=Number(X.value),I.textContent=X.value,b(!["a","az","b","bz"].includes(_)),i()}),L.append(X),T.append(L)}o.parentElement.after(T);let A;function y(){A=requestAnimationFrame(y),d.update(),h.render(c,f)}y(),Fp=()=>{cancelAnimationFrame(A),d.dispose(),c.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const N2="https://www.googleapis.com/auth/drive.readonly",xl="https://www.googleapis.com/auth/drive",zi="https://www.googleapis.com/drive/v3/files",Ta="jkai020.drive.session.v1",eS="jkai020.drive.workspace.v1";function wu(){try{return JSON.parse(localStorage.getItem(eS)||"{}")}catch{return{}}}function L2(o){try{localStorage.setItem(eS,JSON.stringify({...wu(),...o}))}catch{}}const vl={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function Ii(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function Zs(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",c=await(await Ii(o,zi+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(c.files.length!==1||c.nextPageToken)throw new Error("Expected one "+i+" in folder");return c.files[0].id}function vv({token:o,id:e,video:i=!1}){const[r,c]=Te.useState(""),[f,h]=Te.useState("");return Te.useEffect(()=>{let d=!0,x="";return c(""),h(""),e&&Ii(o,zi+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(x=URL.createObjectURL(p),c(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?nt.createElement("small",null,f):r?i?nt.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):nt.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):nt.createElement("small",null,"Loading media…"):nt.createElement("small",null,"Drive backup pending")}function O2({token:o,onSelect:e,onClose:i}){const[r,c]=Te.useState([{id:"root",name:"My Drive"}]),[f,h]=Te.useState([]),[d,x]=Te.useState(!0),[p,v]=Te.useState(""),[m,S]=Te.useState(""),[b,T]=Te.useState(""),[A,y]=Te.useState(0),_=r[r.length-1];Te.useEffect(()=>{let N=!0;x(!0),v(""),h([]),T(""),S("");async function D(){try{const O="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),L=await(await Ii(o,zi+"?"+new URLSearchParams({q:O,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();N&&(h(L.files||[]),T(L.nextPageToken||""))}catch(O){N&&v(String(O))}finally{N&&x(!1)}}return D(),()=>{N=!1}},[o,_.id,A]);async function U(){x(!0);try{const N="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),D=await(await Ii(o,zi+"?"+new URLSearchParams({q:N,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:b,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();h(O=>[...O,...D.files]),T(D.nextPageToken||"")}catch(N){v(String(N))}finally{x(!1)}}return nt.createElement("section",{style:{...vl,marginTop:16},"aria-label":"Drive folder explorer"},nt.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},nt.createElement("h2",null,"Select workspace folder"),nt.createElement("button",{disabled:d,onClick:i},"Close")),nt.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},nt.createElement("button",{disabled:d,onClick:()=>c([{id:"root",name:"My Drive"}])},"My Drive"),nt.createElement("button",{disabled:d,onClick:()=>c([{id:"shared",name:"Shared with me"}])},"Shared with me"),nt.createElement("button",{disabled:d||r.length===1,onClick:()=>c(N=>N.slice(0,-1))},"↑ Up")),nt.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(N=>N.name).join(" / ")),nt.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:N=>S(N.target.value)}),nt.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(N=>N.name.toLowerCase().includes(m.toLowerCase())).map(N=>nt.createElement("button",{key:N.id,disabled:d,style:{textAlign:"left",padding:12},onClick:()=>c(D=>[...D,N])},"📁 ",N.name," ›")),d&&nt.createElement("p",null,"Loading folders…"),!d&&!f.length&&!p&&nt.createElement("p",null,"No subfolders")),p&&nt.createElement("p",{role:"alert"},p," ",nt.createElement("button",{disabled:d,onClick:()=>y(N=>N+1)},"Retry")),b&&nt.createElement("button",{disabled:d,onClick:U},"Load more"),nt.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),nt.createElement("button",{disabled:d||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function P2({onEditor:o}){const[e,i]=Te.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,c]=Te.useState(()=>wu().folder||""),[f,h]=Te.useState(()=>wu().series||"SER001"),[d,x]=Te.useState(()=>wu().episode||"EP001"),[p,v]=Te.useState(!1),[m,S]=Te.useState(!1),[b,T]=Te.useState(""),[A,y]=Te.useState(null),[_,U]=Te.useState(""),[N,D]=Te.useState(!1),[O,L]=Te.useState(!1),[I,X]=Te.useState(!1),[w,R]=Te.useState(""),[F,Z]=Te.useState(null),[ot,dt]=Te.useState(""),ut=Te.useRef(void 0);Te.useEffect(()=>{const xt=document.createElement("script");return xt.src="https://accounts.google.com/gsi/client",xt.async=!0,xt.onload=()=>D(!0),xt.onerror=()=>U("Google Identity Services failed to load"),document.head.appendChild(xt),()=>{xt.remove(),window.clearTimeout(ut.current)}},[]),Te.useEffect(()=>{try{const xt=JSON.parse(sessionStorage.getItem(Ta)||localStorage.getItem(Ta)||"null");if(!xt||xt.clientId!==e.trim()||typeof xt.token!="string"||xt.expires<=Date.now()){sessionStorage.removeItem(Ta),localStorage.removeItem(Ta);return}T(xt.token),X(xt.writable===!0),ut.current=window.setTimeout(()=>{q(),U("Session expired; reconnect Google Drive")},xt.expires-Date.now()),r.trim()?J(xt.token):S(!0)}catch{try{sessionStorage.removeItem(Ta),localStorage.removeItem(Ta)}catch{}}},[]);function q(){try{sessionStorage.removeItem(Ta),localStorage.removeItem(Ta)}catch{}S(!1),window.clearTimeout(ut.current),T(""),y(null),X(!1),Z(null),R("")}function lt(xt=!1){U(""),v(!0),xt||q();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:xt?xl:N2,include_granted_scopes:xt,callback:$=>{if(v(!1),$.error||!$.access_token){U($.error||"Authorization failed");return}try{!xt&&String($.scope||"").split(" ").includes(xl)&&dt("Google returned write access; session is tab-only. Reconnect with read-only access."),(String($.scope||"").split(" ").includes(xl)?sessionStorage:localStorage).setItem(Ta,JSON.stringify({token:$.access_token,expires:Date.now()+Math.max(0,(Number($.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String($.scope||"").split(" ").includes(xl)}))}catch{}T($.access_token),xt||(r.trim()?J($.access_token):S(!0)),X(String($.scope||"").split(" ").includes(xl)),window.clearTimeout(ut.current),ut.current=window.setTimeout(()=>{q(),U("Session expired; reconnect Google Drive")},Math.max(0,(Number($.expires_in)||3600)-30)*1e3)},error_callback:()=>{v(!1),U("Google authorization cancelled or failed")}}).requestAccessToken({prompt:xt?"consent":""})}catch(z){v(!1),U(String(z))}}async function J(xt=b,z=r){L(!0),y(null),Z(null),R(""),U("");try{let $=z.trim().match(/\/folders\/([\w-]+)/)?.[1]||z.trim();if(!$){S(!0);return}if(!/^[\w-]+$/.test($)||!/^SER\d+$/.test(f)||!/^EP\d+$/.test(d))throw new Error("Invalid workspace or episode ID");if((await(await Ii(xt,zi+"/"+encodeURIComponent($)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");const Q=await Zs(xt,$,f),St=await Zs(xt,Q,"episodes"),wt=await Zs(xt,St,d),At=await Zs(xt,wt,"episode.json"),Mt=await(await Ii(xt,zi+"/"+At+"?alt=media")).text(),Pt=JSON.parse(Mt);if(!Array.isArray(Pt.scenes)||!Array.isArray(Pt.asset_refs)||typeof Pt.title!="string")throw new Error("Invalid episode manifest");if(Pt.series_id!==f||Pt.episode_id!==d)throw new Error("Episode identity mismatch");S(!1),c($),L2({folder:$,series:f,episode:d}),y(Pt),Z({id:At,ep:wt,series:Q,original:Mt}),R(JSON.stringify(Pt,null,2))}catch($){String($).includes("Drive access failed: 401")?(q(),U("Session expired; reconnect Google Drive")):(U(String($)),S(!0))}finally{L(!1)}}function _t(xt){const z=JSON.parse(xt);if(!A||z.series_id!==A.series_id||z.episode_id!==A.episode_id||typeof z.title!="string"||!Array.isArray(z.asset_refs)||!Array.isArray(z.scenes)||z.asset_refs.some($=>!$||typeof $.id!="string")||z.scenes.some($=>!$||typeof $.scene_id!="string"||!$.generation))throw new Error("Invalid manifest or episode identity mismatch");return z}async function vt(xt,z,$){const Y="'"+xt+"' in parents and trashed = false and name = '"+z+"'",Q=await(await Ii(b,zi+"?"+new URLSearchParams({q:Y,fields:"files(id),nextPageToken"}))).json();if(Q.files.length||Q.nextPageToken)throw new Error("File already exists: "+z);const St="jkai_"+crypto.randomUUID(),wt=new Blob(["--"+St+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:z,parents:[xt]}),`\r
--`+St+`\r
Content-Type: `+($.type||"application/octet-stream")+`\r
\r
`,$,`\r
--`+St+`--\r
`]),At=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+b,"Content-Type":"multipart/related; boundary="+St},body:wt});if(!At.ok)throw new Error("Upload failed: "+At.status);return await At.json()}async function Xt(){if(!(!F||!I||O)){L(!0),U(""),dt("");try{const xt=_t(w),z=await(await Ii(b,zi+"/"+F.id+"?alt=media")).text();if(z!==F.original)throw new Error("Manifest changed remotely; reload before saving");if(A?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const $=new Date().toISOString().replace(/[^0-9]/g,"");if(await vt(F.ep,"episode.backup."+$+".json",new Blob([z],{type:"application/json"})),await(await Ii(b,zi+"/"+F.id+"?alt=media")).text()!==z)throw new Error("Concurrent change detected; backup retained");xt.version=Math.max(Number(xt.version)||0,Number(JSON.parse(z).version)||0)+1,xt.updated_at=new Date().toISOString();const Q=JSON.stringify(xt,null,2),St=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+F.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+b,"Content-Type":"application/json"},body:Q});if(!St.ok)throw new Error("Save failed: "+St.status);const wt=await(await Ii(b,zi+"/"+F.id+"?alt=media")).text();if(wt!==Q)throw new Error("Save readback mismatch");Z({...F,original:wt}),y(xt),R(Q),dt("Manifest saved and verified")}catch(xt){U(String(xt))}finally{L(!1)}}}async function oe(xt,z,$){if(!(!F||!I||O)){L(!0),U(""),dt("");try{const Y=_t(w),Q=xt==="asset"?Y.asset_refs[z]:Y.scenes[z];if(!Q)throw new Error("Invalid target");if(xt==="previz"&&!Q.previz)throw new Error("No previz record");const St=$.name.split(".").pop()?.toLowerCase()||"";if(xt==="asset"?!["png","jpg","jpeg","webp"].includes(St):St!=="mp4")throw new Error("Unsupported file extension");const wt=xt==="asset"?Q.id:Q.scene_id+"_"+Q.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(wt))throw new Error("Invalid asset ID");if($.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const At=xt==="asset"?await Zs(b,await Zs(b,F.series,"assets"),"characters"):await Zs(b,F.ep,xt==="shot"?"shots":"previz"),Mt=wt+"_"+xt+"_v"+String(Q.version||1).padStart(3,"0")+"."+St;if(!window.confirm("Upload "+Mt+" to Drive?"))return;const Pt=await vt(At,Mt,$),ae=await(await Ii(b,zi+"/"+Pt.id+"?fields=id,size,parents")).json();if(Number(ae.size)!==$.size||!ae.parents?.includes(At))throw new Error("Upload verification failed");xt==="asset"?Q.file_id=Pt.id:xt==="shot"?Q.generation.output_file_id=Pt.id:Q.previz.file_id=Pt.id,R(JSON.stringify(Y,null,2)),dt("Media uploaded. Save manifest to register the file ID.")}catch(Y){U(String(Y))}finally{L(!1)}}}return nt.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},nt.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},nt.createElement("strong",null,"JKAI020 · Animation Studio"),nt.createElement("button",{disabled:O,onClick:o},"Local 3D sandbox")),nt.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},nt.createElement("h1",null,"Google Drive Studio"),nt.createElement("small",null,"Workspace persistent read session · v0.7"),nt.createElement("div",{style:vl},b?nt.createElement(nt.Fragment,null,nt.createElement("label",null,"Animation Studio folder URL or ID",nt.createElement("input",{disabled:O,value:r,onChange:xt=>{c(xt.target.value),y(null),Z(null),R("")}})),nt.createElement("button",{disabled:O||p,onClick:()=>S(!0)},"Browse Drive folders"),nt.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},nt.createElement("label",null,"Series ID",nt.createElement("input",{disabled:O,value:f,onChange:xt=>{h(xt.target.value),y(null),Z(null),R("")}})),nt.createElement("label",null,"Episode ID",nt.createElement("input",{disabled:O,value:d,onChange:xt=>{x(xt.target.value),y(null),Z(null),R("")}}))),nt.createElement("button",{disabled:O||p,onClick:()=>J()},O?"Loading…":"Load / refresh production")," ",nt.createElement("button",{disabled:O,onClick:()=>{window.google.accounts.oauth2.revoke(b,()=>{}),q()}},"Disconnect")):nt.createElement(nt.Fragment,null,nt.createElement("label",null,"Google OAuth client ID",nt.createElement("input",{value:e,onChange:xt=>i(xt.target.value),placeholder:"…apps.googleusercontent.com"})),nt.createElement("button",{disabled:p||!N||!e.trim(),onClick:()=>lt(!1)},p?"Connecting…":"Connect Google Drive")),b&&!I&&nt.createElement("button",{disabled:O,onClick:()=>lt(!0)},"Enable Drive editing"),nt.createElement("p",null,I?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),ot&&nt.createElement("p",{role:"status"},ot),_&&nt.createElement("p",{role:"alert"},_)),b&&m&&nt.createElement(O2,{token:b,onClose:()=>S(!1),onSelect:xt=>{c(xt),S(!1),J(b,xt)}}),b&&A&&nt.createElement(nt.Fragment,null,nt.createElement("h1",null,A.title),nt.createElement("p",null,A.series_id," / ",A.episode_id," · ",A.duration_sec,"s · ",A.aspect_ratio," · ",A.status),I&&nt.createElement("section",{style:vl},nt.createElement("h2",null,"Manifest Import / Save"),nt.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:O,onChange:async xt=>{try{const z=xt.target.files?.[0];if(z){const $=await z.text();_t($),R($),U("")}}catch(z){U(String(z))}}}),nt.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:O,value:w,onChange:xt=>R(xt.target.value)}),nt.createElement("button",{disabled:O||!F,onClick:Xt},"Save manifest to Drive")),nt.createElement("h2",null,"Characters"),nt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},A.asset_refs.map((xt,z)=>nt.createElement("article",{key:xt.id,style:vl},nt.createElement("h3",null,xt.id),nt.createElement(vv,{token:b,id:xt.file_id}),nt.createElement("p",null,xt.description),I&&nt.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:O,onChange:$=>{const Y=$.target.files?.[0];Y&&oe("asset",z,Y)}})))),nt.createElement("h2",null,"Scenes"),nt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},A.scenes.map((xt,z)=>nt.createElement("article",{key:xt.scene_id,style:vl},nt.createElement("h3",null,xt.scene_id),nt.createElement(vv,{token:b,id:xt.generation?.output_file_id||null,video:!0}),nt.createElement("p",null,xt.action),nt.createElement("p",null,xt.duration_sec,"s · ",xt.status),nt.createElement("p",null,xt.previz?"Previz registered":"Previz missing"),I&&nt.createElement(nt.Fragment,null,nt.createElement("label",null,"Shot MP4",nt.createElement("input",{type:"file",accept:"video/mp4",disabled:O,onChange:$=>{const Y=$.target.files?.[0];Y&&oe("shot",z,Y)}})),xt.previz&&nt.createElement("label",null,"Previz MP4",nt.createElement("input",{type:"file",accept:"video/mp4",disabled:O,onChange:$=>{const Y=$.target.files?.[0];Y&&oe("previz",z,Y)}})))))))))}const z2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function I2({shot:o,onSave:e,identity:i}){const r=Te.useRef(null),c=Te.useRef({shot:o,onSave:e});return c.current={shot:o,onSave:e},Te.useEffect(()=>{const f=structuredClone(c.current.shot);return U2(r.current,f,()=>{f.blocking&&c.current.onSave({...f.blocking})}),tS},[i,o.camera]),nt.createElement("div",{className:"panel"},nt.createElement("div",{className:"row"},nt.createElement("h2",null,"Previz Monitor"),nt.createElement("small",null,"9:16 · ",o.camera)),nt.createElement("div",{className:"preview"},nt.createElement("div",{ref:r,style:{lineHeight:0}})),nt.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function B2(){const{project:o,ei:e,si:i,hi:r,edit:c,select:f}=Qb(),[h,d]=Te.useState(!0),[x,p]=Te.useState("Previz"),[v,m]=Te.useState(!0),[S,b]=Te.useState(!0),T=o.episodes[e],A=T.scenes[i],y=A.shots[r],_=D=>c(O=>Object.assign(O.episodes[e].scenes[i].shots[r],D));function U(D){const O=prompt("Name")?.trim();O&&(c(L=>{const I=L.episodes[e],X=I.scenes[i];D==="episode"&&L.episodes.push({name:O,script:"",scenes:[{name:"SC01",shots:[io()]}]}),D==="scene"&&I.scenes.push({name:O,shots:[io()]}),D==="shot"&&X.shots.push(io(O)),D==="asset"&&L.assets.push({name:O,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,A.shots.length))}function N(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),O=document.createElement("a");O.href=D,O.download="jkai020-project.json",O.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?nt.createElement(P2,{onEditor:()=>d(!1)}):nt.createElement(nt.Fragment,null,nt.createElement("header",null,nt.createElement("div",null,nt.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),nt.createElement("strong",null,"JKAI020"),nt.createElement("small",null,"AI Animation Studio")),nt.createElement("div",null,nt.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),nt.createElement("span",{className:"status"},"REACT PREVIEW")," ",nt.createElement("button",{onClick:()=>b(!S)},"Inspector"))),nt.createElement("div",{className:"layout "+(v?"":"no-left ")+(S?"":"no-right")},v&&nt.createElement("aside",{className:"left"},nt.createElement("h2",null,"Production"),nt.createElement("label",null,"Series",nt.createElement("input",{value:o.series,onChange:D=>c(O=>{O.series=D.target.value})})),nt.createElement("div",{className:"tree"},nt.createElement("h3",null,"Episodes"),o.episodes.map((D,O)=>nt.createElement("button",{key:O,className:e===O?"active":"",onClick:()=>f(O,0,0)},D.name)),nt.createElement("button",{onClick:()=>U("episode")},"＋ Episode"),nt.createElement("h3",null,"Scenes"),T.scenes.map((D,O)=>nt.createElement("button",{key:O,className:"scene "+(i===O?"active":""),onClick:()=>f(e,O,0)},D.name)),nt.createElement("button",{onClick:()=>U("scene")},"＋ Scene"),nt.createElement("h3",null,"Shots"),A.shots.map((D,O)=>nt.createElement("button",{key:O,className:"shot "+(r===O?"active":""),onClick:()=>f(e,i,O)},D.name)),nt.createElement("button",{onClick:()=>U("shot")},"＋ Shot"))),nt.createElement("main",null,nt.createElement("div",{className:"muted"},o.series," / ",T.name," / ",A.name),nt.createElement("h1",null,y.name),nt.createElement("nav",null,z2.map(D=>nt.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>p(D)},D))),x==="Story"?nt.createElement("div",{className:"panel"},nt.createElement("h2",null,"Episode Script"),nt.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>c(O=>{O.episodes[e].script=D.target.value})})):x==="Assets"?nt.createElement("div",{className:"panel"},nt.createElement("div",{className:"row"},nt.createElement("h2",null,"Asset Library"),nt.createElement("button",{onClick:()=>U("asset")},"＋ Asset")),nt.createElement("div",{className:"cards"},o.assets.map((D,O)=>nt.createElement("div",{className:"card",key:O},nt.createElement("small",null,D.type),nt.createElement("p",null,D.name))))):x==="Previz"?nt.createElement(nt.Fragment,null,nt.createElement(I2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>_({blocking:D})}),nt.createElement("div",{className:"panel"},nt.createElement("div",{className:"row"},nt.createElement("h2",null,"Scene Timeline"),nt.createElement("small",null,A.shots.reduce((D,O)=>D+O.duration,0)," sec")),nt.createElement("div",{className:"timeline"},A.shots.map((D,O)=>nt.createElement("button",{key:O,className:r===O?"active":"",onClick:()=>f(e,i,O)},D.name,nt.createElement("small",null,D.duration," sec")))))):nt.createElement("div",{className:"panel"},nt.createElement("h2",null,x," Studio"),nt.createElement("p",{className:"notice"},"연동 예정"))),S&&nt.createElement("aside",{className:"right"},nt.createElement("h2",null,"Shot Inspector"),nt.createElement("label",null,"Shot name",nt.createElement("input",{value:y.name,onChange:D=>_({name:D.target.value})})),nt.createElement("label",null,"Duration (sec)",nt.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>_({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),nt.createElement("label",null,"Camera",nt.createElement("select",{value:y.camera,onChange:D=>_({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>nt.createElement("option",{key:D},D)))),nt.createElement("label",null,"Direction",nt.createElement("textarea",{value:y.direction,onChange:D=>_({direction:D.target.value})})),nt.createElement("label",null,"Status",nt.createElement("select",{value:y.status,onChange:D=>_({status:D.target.value})},["Draft","Review","Approved"].map(D=>nt.createElement("option",{key:D},D)))),nt.createElement("h3",null,"Storage"),nt.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),nt.createElement("button",{onClick:N},"Export project JSON"))))}kb.createRoot(document.getElementById("root")).render(nt.createElement(B2,null));
