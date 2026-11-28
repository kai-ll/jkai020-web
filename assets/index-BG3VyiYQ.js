(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function PM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var fd={exports:{}},he={};var i_;function zM(){if(i_)return he;i_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function L(B,ct,W){this.props=B,this.context=ct,this.refs=v,this.updater=W||R}L.prototype.isReactComponent={},L.prototype.setState=function(B,ct){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ct,"setState")},L.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=L.prototype;function D(B,ct,W){this.props=B,this.context=ct,this.refs=v,this.updater=W||R}var P=D.prototype=new U;P.constructor=D,y(P,L.prototype),P.isPureReactComponent=!0;var N=Array.isArray;function z(){}var X={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function A(B,ct,W){var tt=W.ref;return{$$typeof:o,type:B,key:ct,ref:tt!==void 0?tt:null,props:W}}function G(B,ct){return A(B.type,ct,B.props)}function Z(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function st(B){var ct={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(W){return ct[W]})}var pt=/\/+/g;function ft(B,ct){return typeof B=="object"&&B!==null&&B.key!=null?st(""+B.key):ct.toString(36)}function q(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(z,z):(B.status="pending",B.then(function(ct){B.status==="pending"&&(B.status="fulfilled",B.value=ct)},function(ct){B.status==="pending"&&(B.status="rejected",B.reason=ct)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ot(B,ct,W,tt,yt){var Dt=typeof B;(Dt==="undefined"||Dt==="boolean")&&(B=null);var Rt=!1;if(B===null)Rt=!0;else switch(Dt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(B.$$typeof){case o:case e:Rt=!0;break;case _:return Rt=B._init,ot(Rt(B._payload),ct,W,tt,yt)}}if(Rt)return yt=yt(B),Rt=tt===""?"."+ft(B,0):tt,N(yt)?(W="",Rt!=null&&(W=Rt.replace(pt,"$&/")+"/"),ot(yt,ct,W,"",function(ce){return ce})):yt!=null&&(Z(yt)&&(yt=G(yt,W+(yt.key==null||B&&B.key===yt.key?"":(""+yt.key).replace(pt,"$&/")+"/")+Rt)),ct.push(yt)),1;Rt=0;var bt=tt===""?".":tt+":";if(N(B))for(var kt=0;kt<B.length;kt++)tt=B[kt],Dt=bt+ft(tt,kt),Rt+=ot(tt,ct,W,Dt,yt);else if(kt=T(B),typeof kt=="function")for(B=kt.call(B),kt=0;!(tt=B.next()).done;)tt=tt.value,Dt=bt+ft(tt,kt++),Rt+=ot(tt,ct,W,Dt,yt);else if(Dt==="object"){if(typeof B.then=="function")return ot(q(B),ct,W,tt,yt);throw ct=String(B),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function J(B,ct,W){if(B==null)return B;var tt=[],yt=0;return ot(B,tt,"","",function(Dt){return ct.call(W,Dt,yt++)}),tt}function vt(B){if(B._status===-1){var ct=B._result,W=ct();W.then(function(tt){(B._status===0||B._status===-1)&&(B._status=1,B._result=tt,W.status===void 0&&(W.status="fulfilled",W.value=tt))},function(tt){(B._status===0||B._status===-1)&&(B._status=2,B._result=tt,W.status===void 0&&(W.status="rejected",W.reason=tt))}),B._status===-1&&(B._status=0,B._result=W)}if(B._status===1)return B._result.default;throw B._result}var _t=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function ht(B){var ct=X.T,W={};W.types=ct!==null?ct.types:null,X.T=W;try{var tt=B(),yt=X.S;yt!==null&&yt(W,tt),typeof tt=="object"&&tt!==null&&typeof tt.then=="function"&&tt.then(z,_t)}catch(Dt){_t(Dt)}finally{ct!==null&&W.types!==null&&(ct.types=W.types),X.T=ct}}function Ct(B){var ct=X.T;if(ct!==null){var W=ct.types;W===null?ct.types=[B]:W.indexOf(B)===-1&&W.push(B)}else ht(Ct.bind(null,B))}var Ht={map:J,forEach:function(B,ct,W){J(B,function(){ct.apply(this,arguments)},W)},count:function(B){var ct=0;return J(B,function(){ct++}),ct},toArray:function(B){return J(B,function(ct){return ct})||[]},only:function(B){if(!Z(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return he.Activity=p,he.Children=Ht,he.Component=L,he.Fragment=i,he.Profiler=c,he.PureComponent=D,he.StrictMode=r,he.Suspense=x,he.ViewTransition=S,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,he.__COMPILER_RUNTIME={__proto__:null,c:function(B){return X.H.useMemoCache(B)}},he.addTransitionType=Ct,he.cache=function(B){return function(){return B.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(B,ct,W){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var tt=y({},B.props),yt=B.key;if(ct!=null)for(Dt in ct.key!==void 0&&(yt=""+ct.key),ct)!w.call(ct,Dt)||Dt==="key"||Dt==="__self"||Dt==="__source"||Dt==="ref"&&ct.ref===void 0||(tt[Dt]=ct[Dt]);var Dt=arguments.length-2;if(Dt===1)tt.children=W;else if(1<Dt){for(var Rt=Array(Dt),bt=0;bt<Dt;bt++)Rt[bt]=arguments[bt+2];tt.children=Rt}return A(B.type,yt,tt)},he.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},he.createElement=function(B,ct,W){var tt,yt={},Dt=null;if(ct!=null)for(tt in ct.key!==void 0&&(Dt=""+ct.key),ct)w.call(ct,tt)&&tt!=="key"&&tt!=="__self"&&tt!=="__source"&&(yt[tt]=ct[tt]);var Rt=arguments.length-2;if(Rt===1)yt.children=W;else if(1<Rt){for(var bt=Array(Rt),kt=0;kt<Rt;kt++)bt[kt]=arguments[kt+2];yt.children=bt}if(B&&B.defaultProps)for(tt in Rt=B.defaultProps,Rt)yt[tt]===void 0&&(yt[tt]=Rt[tt]);return A(B,Dt,yt)},he.createRef=function(){return{current:null}},he.forwardRef=function(B){return{$$typeof:d,render:B}},he.isValidElement=Z,he.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:vt}},he.memo=function(B,ct){return{$$typeof:m,type:B,compare:ct===void 0?null:ct}},he.startTransition=ht,he.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},he.use=function(B){return X.H.use(B)},he.useActionState=function(B,ct,W){return X.H.useActionState(B,ct,W)},he.useCallback=function(B,ct){return X.H.useCallback(B,ct)},he.useContext=function(B){return X.H.useContext(B)},he.useDebugValue=function(){},he.useDeferredValue=function(B,ct){return X.H.useDeferredValue(B,ct)},he.useEffect=function(B,ct){return X.H.useEffect(B,ct)},he.useEffectEvent=function(B){return X.H.useEffectEvent(B)},he.useId=function(){return X.H.useId()},he.useImperativeHandle=function(B,ct,W){return X.H.useImperativeHandle(B,ct,W)},he.useInsertionEffect=function(B,ct){return X.H.useInsertionEffect(B,ct)},he.useLayoutEffect=function(B,ct){return X.H.useLayoutEffect(B,ct)},he.useMemo=function(B,ct){return X.H.useMemo(B,ct)},he.useOptimistic=function(B,ct){return X.H.useOptimistic(B,ct)},he.useReducer=function(B,ct,W){return X.H.useReducer(B,ct,W)},he.useRef=function(B){return X.H.useRef(B)},he.useState=function(B){return X.H.useState(B)},he.useSyncExternalStore=function(B,ct,W){return X.H.useSyncExternalStore(B,ct,W)},he.useTransition=function(){return X.H.useTransition()},he.version="19.3.1",he}var a_;function Bp(){return a_||(a_=1,fd.exports=zM()),fd.exports}var Qe=Bp();const rt=PM(Qe);var hd={exports:{}},ol={},dd={exports:{}},pd={};var s_;function IM(){return s_||(s_=1,(function(o){function e(q,ot){var J=q.length;q.push(ot);t:for(;0<J;){var vt=J-1>>>1,_t=q[vt];if(0<c(_t,ot))q[vt]=ot,q[J]=_t,J=vt;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var ot=q[0],J=q.pop();if(J!==ot){q[0]=J;t:for(var vt=0,_t=q.length,ht=_t>>>1;vt<ht;){var Ct=2*(vt+1)-1,Ht=q[Ct],B=Ct+1,ct=q[B];if(0>c(Ht,J))B<_t&&0>c(ct,Ht)?(q[vt]=ct,q[B]=J,vt=B):(q[vt]=Ht,q[Ct]=J,vt=Ct);else if(B<_t&&0>c(ct,J))q[vt]=ct,q[B]=J,vt=B;else break t}}return ot}function c(q,ot){var J=q.sortIndex-ot.sortIndex;return J!==0?J:q.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],m=[],_=1,p=null,S=3,M=!1,T=!1,R=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var ot=i(m);ot!==null;){if(ot.callback===null)r(m);else if(ot.startTime<=q)r(m),ot.sortIndex=ot.expirationTime,e(x,ot);else break;ot=i(m)}}function P(q){if(R=!1,D(q),!T)if(i(x)!==null)T=!0,N||(N=!0,Z());else{var ot=i(m);ot!==null&&ft(P,ot.startTime-q)}}var N=!1,z=-1,X=5,w=-1;function A(){return y?!0:!(o.unstable_now()-w<X)}function G(){if(y=!1,N){var q=o.unstable_now();w=q;var ot=!0;try{t:{T=!1,R&&(R=!1,L(z),z=-1),M=!0;var J=S;try{e:{for(D(q),p=i(x);p!==null&&!(p.expirationTime>q&&A());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,S=p.priorityLevel;var _t=vt(p.expirationTime<=q);if(q=o.unstable_now(),typeof _t=="function"){p.callback=_t,D(q),ot=!0;break e}p===i(x)&&r(x),D(q)}else r(x);p=i(x)}if(p!==null)ot=!0;else{var ht=i(m);ht!==null&&ft(P,ht.startTime-q),ot=!1}}break t}finally{p=null,S=J,M=!1}ot=void 0}}finally{ot?Z():N=!1}}}var Z;if(typeof U=="function")Z=function(){U(G)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,pt=st.port2;st.port1.onmessage=G,Z=function(){pt.postMessage(null)}}else Z=function(){v(G,0)};function ft(q,ot){z=v(function(){q(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var ot=3;break;default:ot=S}var J=S;S=ot;try{return q()}finally{S=J}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,ot){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var J=S;S=q;try{return ot()}finally{S=J}},o.unstable_scheduleCallback=function(q,ot,J){var vt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?vt+J:vt):J=vt,q){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=J+_t,q={id:_++,callback:ot,priorityLevel:q,startTime:J,expirationTime:_t,sortIndex:-1},J>vt?(q.sortIndex=J,e(m,q),i(x)===null&&q===i(m)&&(R?(L(z),z=-1):R=!0,ft(P,J-vt))):(q.sortIndex=_t,e(x,q),T||M||(T=!0,N||(N=!0,Z()))),q},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(q){var ot=S;return function(){var J=S;S=ot;try{return q.apply(this,arguments)}finally{S=J}}}})(pd)),pd}var r_;function BM(){return r_||(r_=1,dd.exports=IM()),dd.exports}var md={exports:{}},On={};var o_;function FM(){if(o_)return On;o_=1;var o=Bp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:_,containerInfo:p,implementation:S}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:f,_reason:_}},On.createPortal=function(_,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(_,p,null,S)},On.flushSync=function(_){var p=x.T,S=r.p;try{if(x.T=null,r.p=2,_)return _()}finally{x.T=p,r.p=S,r.d.f()}},On.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(_,p))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?r.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:R}):S==="script"&&r.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(_)},On.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin);r.d.L(_,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(_,p){if(typeof _=="string")if(p){var S=m(p.as,p.crossOrigin);r.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,p){return _(p)},On.useFormState=function(_,p,S){return x.H.useFormState(_,p,S)},On.useFormStatus=function(){return x.H.useHostTransitionStatus()},On.version="19.3.1",On}var l_;function HM(){if(l_)return md.exports;l_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=FM(),md.exports}var c_;function GM(){if(c_)return ol;c_=1;var o=BM(),e=Bp(),i=HM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return x(l),t;if(u===s)return x(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,b=l.child;b;){if(b===a){g=!0,a=l,s=u;break}if(b===s){g=!0,s=l,a=u;break}b=b.sibling}if(!g){for(b=u.child;b;){if(b===a){g=!0,a=u,s=l;break}if(b===s){g=!0,s=u,a=l;break}b=b.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var v=null,L=null;function U(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function D(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(v=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,X=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),ht=Symbol.for("react.activity"),Ct=Symbol.for("react.legacy_hidden"),Ht=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),W=Symbol.iterator;function tt(t){return t===null||typeof t!="object"?null:(t=W&&t[W]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case st:return"Profiler";case Z:return"StrictMode";case ot:return"Suspense";case J:return"SuspenseList";case ht:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ft:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Dt(t.type)||"Memo";case _t:n=t._payload,t=t._init;try{return Dt(t(n))}catch{}}return null}var Rt=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},Xe=[],H=-1;function ue(t){return{current:t}}function te(t){0>H||(t.current=Xe[H],Xe[H]=null,H--)}function ne(t,n){H++,Xe[H]=t.current,t.current=n}var Gt=ue(null),Be=ue(null),jt=ue(null),oe=ue(null);function O(t,n){switch(ne(jt,n),ne(Be,t),ne(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?hg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=hg(n),t=dg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Gt),ne(Gt,t)}function E(){te(Gt),te(Be),te(jt)}function nt(t){var n=t.memoizedState;n!==null&&(Br._currentValue=n.memoizedState,ne(oe,t)),n=Gt.current;var a=dg(n,t.type);n!==a&&(ne(Be,t),ne(Gt,a))}function gt(t){Be.current===t&&(te(Gt),te(Be)),oe.current===t&&(te(oe),Br._currentValue=ce)}var Mt,dt;function qt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+dt}var Pt=!1;function Jt(t,n){if(!t||Pt)return"";Pt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Ot){var k=Ot}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Ot){k=Ot}xt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){k=Ot}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Ot){if(Ot&&k&&typeof Ot.stack=="string")return[Ot.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],b=u[1];if(g&&b){var I=g.split(`
`),j=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===j.length)for(s=I.length-1,l=j.length-1;1<=s&&0<=l&&I[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==j[l]){var it=`
`+I[s].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=s&&0<=l);break}}}finally{Pt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Zt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Jt(t.type,!1);case 11:return Jt(t.type.render,!1);case 1:return Jt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function Et(t){try{var n="",a=null;do n+=Zt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ut=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,ee=o.unstable_cancelCallback,Vt=o.unstable_shouldYield,le=o.unstable_requestPaint,F=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,Lt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,St=o.unstable_LowPriority,Yt=o.unstable_IdlePriority,fe=o.log,We=o.unstable_setDisableYieldValue,De=null,tn=null;function fn(t){if(typeof fe=="function"&&We(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(De,t)}catch{}}var Fn=Math.clz32?Math.clz32:ia,Tl=Math.log,Al=Math.LN2;function ia(t){return t>>>=0,t===0?32:31-(Tl(t)/Al|0)|0}var La=256,_s=262144,vs=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ss(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~u,s!==0?l=di(s):(g&=b,g!==0?l=di(g):a||(a=b&~t,a!==0&&(l=di(a))))):(b=s&~u,b!==0?l=di(b):g!==0?l=di(g):a||(a=s&~t,a!==0&&(l=di(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Bi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function xo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Fn(a),l=1<<s;n|=t[s],a&=~l}return n}function Rl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=vs;return vs<<=1,(vs&62914560)===0&&(vs=4194304),t}function go(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Fu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(a=g&~a;0<a;){var it=31-Fn(a),xt=1<<it;b[it]=0,I[it]=-1;var k=j[it];if(k!==null)for(j[it]=null,it=0;it<k.length;it++){var et=k[it];et!==null&&(et.lane&=-536870913)}a&=~xt}s!==0&&wl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function wl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Fn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Dl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Fn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function C(t,n){var a=n&-n;return a=(a&42)!==0?1:K(a),(a&(t.suspendedLanes|n))!==0?0:a}function K(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ut(){var t=kt.p;return t!==0?t:(t=window.event,t===void 0?32:Kg(t.type))}function Q(t,n){var a=kt.p;try{return kt.p=t,n()}finally{kt.p=a}}var At=Math.random().toString(36).slice(2),wt="__reactFiber$"+At,It="__reactProps$"+At,Ft="__reactContainer$"+At,ae="__reactEvents$"+At,re="__reactListeners$"+At,$t="__reactHandles$"+At,Se="__reactResources$"+At,Ue="__reactMarker$"+At,je="__reactLoad$"+At;function Ze(t){delete t[wt],delete t[It],delete t[re],delete t[$t]}function we(t){var n;if(n=t[wt])return n;for(var a=t.parentNode;a;){if(n=a[Ft]||a[wt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Dg(t);t!==null;){if(a=t[wt])return a;t=Dg(t)}return n}t=a,a=t.parentNode}return null}function Kt(t){if(t=t[wt]||t[Ft]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ye(t){var n=t[Se];return n||(n=t[Se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function aa(t){t[je]=void 0}var Pn=new Set,Oa={};function Pe(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(Oa[t]=n,t=0;t<n.length;t++)Pn.add(n[t])}var Yn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Cn={};function _o(t){return Ut.call(Cn,t)?!0:Ut.call(Mn,t)?!1:Yn.test(t)?Cn[t]=!0:(Mn[t]=!0,!1)}var _e=!1;function Jp(){var t=_e;return _e=!1,t}function Ul(t,n,a){if(_o(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Nl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $p(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function eS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Hu(t){if(!t._valueTracker){var n=$p(t)?"checked":"value";t._valueTracker=eS(t,n,""+t[n])}}function tm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=$p(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var nS=/[\n"\\]/g;function pi(t){return t.replace(nS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Gu(t,n,a,s,l,u,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Vu(t,ei(t.value)):Vu(t,ei(n)):a!=null?Vu(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ei(b):t.removeAttribute("name")}function em(t,n,a,s,l,u,g,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Hu(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Hu(t)}function Vu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function nr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function nm(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function im(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Rt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Hu(t)}function ir(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var iS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function am(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||iS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",_e=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(am(t,l,s),_e=!0)}else for(var u in n)n.hasOwnProperty(u)&&am(t,u,n[u])}function Xu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var aS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ll(t){return sS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var ku=null;function qu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,sr=null;function rm(t){var n=Kt(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Gu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[It]||null;if(!l)throw Error(r(90));Gu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&tm(s)}break t;case"textarea":nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&nr(t,!!a.multiple,n,!1)}}}var Yu=!1;function om(t,n,a){if(Yu)return t(n,a);Yu=!0;try{var s=t(n);return s}finally{if(Yu=!1,(ar!==null||sr!==null)&&(Lc(),ar&&(n=ar,t=sr,sr=ar=null,rm(n),t)))for(n=0;n<t.length;n++)rm(t[n])}}function vo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[It]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wu=!1;if(ra)try{var So={};Object.defineProperty(So,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Wu=!1}var Pa=null,ju=null,Ol=null;function lm(){if(Ol)return Ol;var t,n=ju,a=n.length,s,l="value"in Pa?Pa.value:Pa.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Ol=l.slice(t,1<s?1-s:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function cm(){return!1}function Hn(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:cm,this.isPropagationStopped=cm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Hn(za),yo=z({},za,{view:0,detail:0}),rS=Hn(yo),Zu,Ku,Mo,Bl=z({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ju,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(Zu=t.screenX-Mo.screenX,Ku=t.screenY-Mo.screenY):Ku=Zu=0,Mo=t),Zu)},movementY:function(t){return"movementY"in t?t.movementY:Ku}}),um=Hn(Bl),oS=z({},Bl,{dataTransfer:0}),lS=Hn(oS),cS=z({},yo,{relatedTarget:0}),Qu=Hn(cS),uS=z({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),fS=Hn(uS),hS=z({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dS=Hn(hS),pS=z({},za,{data:0}),fm=Hn(pS),mS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _S(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=gS[t])?!!n[t]:!1}function Ju(){return _S}var vS=z({},yo,{key:function(t){if(t.key){var n=mS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ju,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),SS=Hn(vS),yS=z({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hm=Hn(yS),MS=z({},za,{submitter:0}),bS=Hn(MS),ES=z({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ju}),TS=Hn(ES),AS=z({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),RS=Hn(AS),CS=z({},Bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),wS=Hn(CS),DS=z({},za,{newState:0,oldState:0,source:0}),US=Hn(DS),NS=[9,13,27,32],$u=ra&&"CompositionEvent"in window,bo=null;ra&&"documentMode"in document&&(bo=document.documentMode);var LS=ra&&"TextEvent"in window&&!bo,dm=ra&&(!$u||bo&&8<bo&&11>=bo),pm=" ",mm=!1;function xm(t,n){switch(t){case"keyup":return NS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rr=!1;function OS(t,n){switch(t){case"compositionend":return gm(n);case"keypress":return n.which!==32?null:(mm=!0,pm);case"textInput":return t=n.data,t===pm&&mm?null:t;default:return null}}function PS(t,n){if(rr)return t==="compositionend"||!$u&&xm(t,n)?(t=lm(),Ol=ju=Pa=null,rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dm&&n.locale!=="ko"?null:n.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _m(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!zS[t.type]:n==="textarea"}function vm(t,n,a,s){ar?sr?sr.push(s):sr=[s]:ar=s,n=Fc(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Eo=null,To=null;function IS(t){rg(t,0)}function Fl(t){var n=Fe(t);if(tm(n))return t}function Sm(t,n){if(t==="change")return n}var ym=!1;if(ra){var tf;if(ra){var ef="oninput"in document;if(!ef){var Mm=document.createElement("div");Mm.setAttribute("oninput","return;"),ef=typeof Mm.oninput=="function"}tf=ef}else tf=!1;ym=tf&&(!document.documentMode||9<document.documentMode)}function bm(){Eo&&(Eo.detachEvent("onpropertychange",Em),To=Eo=null)}function Em(t){if(t.propertyName==="value"&&Fl(To)){var n=[];vm(n,To,t,qu(t)),om(IS,n)}}function BS(t,n,a){t==="focusin"?(bm(),Eo=n,To=a,Eo.attachEvent("onpropertychange",Em)):t==="focusout"&&bm()}function FS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(To)}function HS(t,n){if(t==="click")return Fl(n)}function GS(t,n){if(t==="input"||t==="change")return Fl(n)}function VS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:VS;function Ao(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Ut.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Tm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Am(t,n){var a=Tm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Tm(a)}}function Rm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Rm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Cm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=nf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=nf(t.document)}return n}function af(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var XS=ra&&"documentMode"in document&&11>=document.documentMode,or=null,sf=null,Ro=null,rf=!1;function wm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rf||or==null||or!==nf(s)||(s=or,"selectionStart"in s&&af(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ro&&Ao(Ro,s)||(Ro=s,s=Fc(sf,"onSelect"),0<s.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=or)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var lr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},of={},Dm={};ra&&(Dm=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function bs(t){if(of[t])return of[t];if(!lr[t])return t;var n=lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Dm)return of[t]=n[a];return t}var Um=bs("animationend"),Nm=bs("animationiteration"),Lm=bs("animationstart"),kS=bs("transitionrun"),qS=bs("transitionstart"),YS=bs("transitioncancel"),Om=bs("transitionend"),Pm=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function Ri(t,n){Pm.set(t,n),Pe(n,[t])}var WS=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=WS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Cr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function la(t,n){return t=zm(t),n=zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Hl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],cr=0,cf=0;function Gl(){for(var t=cr,n=cf=cr=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var l=mi[n];mi[n++]=null;var u=mi[n];if(mi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&Im(a,l,u)}}function Vl(t,n,a,s){mi[cr++]=t,mi[cr++]=n,mi[cr++]=a,mi[cr++]=s,cf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function uf(t,n,a,s){return Vl(t,n,a,s),Xl(t)}function Es(t,n){return Vl(t,null,null,n),Xl(t)}function Im(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Fn(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Xl(t){if(50<Zo)throw Zo=0,Nc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function jS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,s){return new jS(t,n,a,s)}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Bm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")ff(s)&&(g=1);else if(typeof s=="string")g=MM(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case ht:return t=Wn(31,a,n,l),t.elementType=ht,t.lanes=u,t;case G:return Ts(a.children,l,u,n);case Z:g=8,l|=24;break;case st:return t=Wn(12,a,n,l|2),t.elementType=st,t.lanes=u,t;case ot:return t=Wn(13,a,n,l),t.elementType=ot,t.lanes=u,t;case J:return t=Wn(19,a,n,l),t.elementType=J,t.lanes=u,t;case Ct:case B:return t=l|32,t=Wn(30,a,n,t),t.elementType=B,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ft:g=10;break t;case pt:g=9;break t;case q:g=11;break t;case vt:g=14;break t;case _t:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Wn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Ts(t,n,a,s){return t=Wn(7,t,s,n),t.lanes=a,t}function hf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function Fm(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function df(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Hm=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var a=Hm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Et(n)},Hm.set(t,n),n)}return{value:t,source:n,stack:Et(n)}}var fr=[],hr=0,ql=null,Co=0,gi=[],_i=0,Ia=null,Hi=1,Gi="";function ua(t,n){fr[hr++]=Co,fr[hr++]=ql,ql=t,Co=n}function Gm(t,n,a){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ia,Ia=t;var s=Hi;t=Gi;var l=32-Fn(s)-1;s&=~(1<<l),a+=1;var u=32-Fn(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Hi=1<<32-Fn(n)+l|a<<l|s,Gi=u+t}else Hi=1<<u|a<<l|s,Gi=t}function Yl(t){t.return!==null&&(ua(t,1),Gm(t,1,0))}function pf(t){for(;t===ql;)ql=fr[--hr],fr[hr]=null,Co=fr[--hr],fr[hr]=null;for(;t===Ia;)Ia=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null,Hi=gi[--_i],gi[_i]=null}function Vm(t,n){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Ia,Hi=n.id,Gi=n.overflow,Ia=t}var bn=null,Je=null,Me=!1,Ba=null,vi=!1,mf=Error(r(519));function Fa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wo(xi(n,t)),mf}function Xm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[wt]=t,n[It]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<Qo.length;a++)Ee(Qo[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),em(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),im(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||ug(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Fa(t,!0)}function Wl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:bn=bn.return}}function dr(t){if(t!==bn)return!1;if(!Me)return Wl(t),Me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||qh(t.type,t.memoizedProps)),a=!a),a&&Je&&Fa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=wg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=wg(t)}else n===27?(n=Je,es(t.type)?(t=td,td=null,Je=t):Je=n):Je=bn?yi(t.stateNode.nextSibling):null;return!0}function As(){Je=bn=null,Me=!1}function xf(){var t=Ba;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Ba=null),t}function wo(t){Ba===null?Ba=[t]:Ba.push(t)}var gf=ue(null),Rs=null,fa=null;function Ha(t,n,a){ne(gf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=gf.current,te(gf)}function jl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function _f(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),jl(u.return,a,t),s||(g=null);break t}u=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),jl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),jl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Cs(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var b=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===oe.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Br):t=[Br])}l=l.return}return t!==null&&_f(n,t,a,s),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Rs=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return km(Rs,t)}function Kl(t,n){return Rs===null&&ws(t),km(t,n)}function km(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(r(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var ZS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},KS=o.unstable_scheduleCallback,QS=o.unstable_NormalPriority,hn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function vf(){return{controller:new ZS,data:new Map,refCount:0}}function Do(t){t.refCount--,t.refCount===0&&KS(QS,function(){t.controller.abort()})}function qm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Uo=null;function JS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var No=null,Sf=0,Ds=0,pr=null;function $S(t,n){if(No===null){var a=No=[];Sf=0,Ds=zh(),pr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Sf++,n.then(Ym,Ym),n}function Ym(){if(--Sf===0&&(Uo=null,No!==null)){pr!==null&&(pr.status="fulfilled");var t=No;No=null,Ds=0,pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ty(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Wm=bt.S;bt.S=function(t,n){if(Fx=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$S(t,n),Uo!==null)for(var a=Nr;a!==null;)qm(a,Uo),a=a.next;if(a=t.types,a!==null){for(var s=Nr;s!==null;)qm(s,a),s=s.next;if(Ds!==0){s=Uo,s===null&&(s=Uo=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}Wm!==null&&Wm(t,n)};var Us=ue(null);function yf(){var t=Us.current;return t!==null?t:Ke.pooledCache}function Ql(t,n){n===null?ne(Us,Us.current):ne(Us,n.pool)}function jm(){var t=yf();return t===null?null:{parent:hn._currentValue,pool:t}}var mr=Error(r(460)),Mf=Error(r(474)),Jl=Error(r(542)),$l={then:function(){}};function Zm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Km(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t}throw Ls=n,mr}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,mr):a}}var Ls=null;function Qm(){if(Ls===null)throw Error(r(459));var t=Ls;return Ls=null,t}function Jm(t){if(t===mr||t===Jl)throw Error(r(483))}var xr=null,Lo=0;function tc(t){var n=Lo;return Lo+=1,xr===null&&(xr=[]),Km(xr,t,n)}function Ga(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ec(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function $m(t){function n(Y,V){if(t){var $=Y.deletions;$===null?(Y.deletions=[V],Y.flags|=16):$.push(V)}}function a(Y,V){if(!t)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function s(Y){for(var V=new Map;Y!==null;)Y.key===null?V.set(Y.index,Y):V.set(Y.key,Y),Y=Y.sibling;return V}function l(Y,V){return Y=ca(Y,V),Y.index=0,Y.sibling=null,Y}function u(Y,V,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<V?(Y.flags|=2,V):$):(Y.flags|=134217730,V)):(Y.flags|=1048576,V)}function g(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function b(Y,V,$,mt){return V===null||V.tag!==6?(V=hf($,Y.mode,mt),V.return=Y,V):(V=l(V,$),V.return=Y,V)}function I(Y,V,$,mt){var Xt=$.type;return Xt===G?(Y=it(Y,V,$.props.children,mt,$.key),Ga(Y,$),Y):V!==null&&(V.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===_t&&Ns(Xt)===V.type)?(V=l(V,$.props),Ga(V,$),V.return=Y,V):(V=kl($.type,$.key,$.props,null,Y.mode,mt),Ga(V,$),V.return=Y,V)}function j(Y,V,$,mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==$.containerInfo||V.stateNode.implementation!==$.implementation?(V=df($,Y.mode,mt),V.return=Y,V):(V=l(V,$.children||[]),V.return=Y,V)}function it(Y,V,$,mt,Xt){return V===null||V.tag!==7?(V=Ts($,Y.mode,mt,Xt),V.return=Y,V):(V=l(V,$),V.return=Y,V)}function xt(Y,V,$){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=hf(""+V,Y.mode,$),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return $=kl(V.type,V.key,V.props,null,Y.mode,$),Ga($,V),$.return=Y,$;case A:return V=df(V,Y.mode,$),V.return=Y,V;case _t:return V=Ns(V),xt(Y,V,$)}if(Rt(V)||tt(V))return V=Ts(V,Y.mode,$,null),V.return=Y,V;if(typeof V.then=="function")return xt(Y,tc(V),$);if(V.$$typeof===ft)return xt(Y,Kl(Y,V),$);ec(Y,V)}return null}function k(Y,V,$,mt){var Xt=V!==null?V.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Xt!==null?null:b(Y,V,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case w:return $.key===Xt?I(Y,V,$,mt):null;case A:return $.key===Xt?j(Y,V,$,mt):null;case _t:return $=Ns($),k(Y,V,$,mt)}if(Rt($)||tt($))return Xt!==null?null:it(Y,V,$,mt,null);if(typeof $.then=="function")return k(Y,V,tc($),mt);if($.$$typeof===ft)return k(Y,V,Kl(Y,$),mt);ec(Y,$)}return null}function et(Y,V,$,mt,Xt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Y=Y.get($)||null,b(V,Y,""+mt,Xt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case w:return Y=Y.get(mt.key===null?$:mt.key)||null,I(V,Y,mt,Xt);case A:return Y=Y.get(mt.key===null?$:mt.key)||null,j(V,Y,mt,Xt);case _t:return mt=Ns(mt),et(Y,V,$,mt,Xt)}if(Rt(mt)||tt(mt))return Y=Y.get($)||null,it(V,Y,mt,Xt,null);if(typeof mt.then=="function")return et(Y,V,$,tc(mt),Xt);if(mt.$$typeof===ft)return et(Y,V,$,Kl(V,mt),Xt);ec(V,mt)}return null}function Ot(Y,V,$,mt){for(var Xt=null,Re=null,Qt=V,se=V=0,mn=null;Qt!==null&&se<$.length;se++){Qt.index>se?(mn=Qt,Qt=null):mn=Qt.sibling;var Ne=k(Y,Qt,$[se],mt);if(Ne===null){Qt===null&&(Qt=mn);break}t&&Qt&&Ne.alternate===null&&n(Y,Qt),V=u(Ne,V,se),Re===null?Xt=Ne:Re.sibling=Ne,Re=Ne,Qt=mn}if(se===$.length)return a(Y,Qt),Me&&ua(Y,se),Xt;if(Qt===null){for(;se<$.length;se++)Qt=xt(Y,$[se],mt),Qt!==null&&(V=u(Qt,V,se),Re===null?Xt=Qt:Re.sibling=Qt,Re=Qt);return Me&&ua(Y,se),Xt}for(Qt=s(Qt);se<$.length;se++)mn=et(Qt,Y,se,$[se],mt),mn!==null&&(t&&(Ne=mn.alternate,Ne!==null&&Qt.delete(Ne.key===null?se:Ne.key)),V=u(mn,V,se),Re===null?Xt=mn:Re.sibling=mn,Re=mn);return t&&Qt.forEach(function(rs){return n(Y,rs)}),Me&&ua(Y,se),Xt}function Wt(Y,V,$,mt){if($==null)throw Error(r(151));for(var Xt=null,Re=null,Qt=V,se=V=0,mn=null,Ne=$.next();Qt!==null&&!Ne.done;se++,Ne=$.next()){Qt.index>se?(mn=Qt,Qt=null):mn=Qt.sibling;var rs=k(Y,Qt,Ne.value,mt);if(rs===null){Qt===null&&(Qt=mn);break}t&&Qt&&rs.alternate===null&&n(Y,Qt),V=u(rs,V,se),Re===null?Xt=rs:Re.sibling=rs,Re=rs,Qt=mn}if(Ne.done)return a(Y,Qt),Me&&ua(Y,se),Xt;if(Qt===null){for(;!Ne.done;se++,Ne=$.next())Ne=xt(Y,Ne.value,mt),Ne!==null&&(V=u(Ne,V,se),Re===null?Xt=Ne:Re.sibling=Ne,Re=Ne);return Me&&ua(Y,se),Xt}for(Qt=s(Qt);!Ne.done;se++,Ne=$.next())Ne=et(Qt,Y,se,Ne.value,mt),Ne!==null&&(t&&(mn=Ne.alternate,mn!==null&&Qt.delete(mn.key===null?se:mn.key)),V=u(Ne,V,se),Re===null?Xt=Ne:Re.sibling=Ne,Re=Ne);return t&&Qt.forEach(function(OM){return n(Y,OM)}),Me&&ua(Y,se),Xt}function xe(Y,V,$,mt){if(typeof $=="object"&&$!==null&&$.type===G&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case w:t:{for(var Xt=$.key;V!==null;){if(V.key===Xt){if(Xt=$.type,Xt===G){if(V.tag===7){a(Y,V.sibling),mt=l(V,$.props.children),Ga(mt,$),mt.return=Y,Y=mt;break t}}else if(V.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===_t&&Ns(Xt)===V.type){a(Y,V.sibling),mt=l(V,$.props),Ga(mt,$),mt.return=Y,Y=mt;break t}a(Y,V);break}else n(Y,V);V=V.sibling}$.type===G?(mt=Ts($.props.children,Y.mode,mt,$.key),Ga(mt,$),mt.return=Y,Y=mt):(mt=kl($.type,$.key,$.props,null,Y.mode,mt),Ga(mt,$),mt.return=Y,Y=mt)}return g(Y);case A:t:{for(Xt=$.key;V!==null;){if(V.key===Xt)if(V.tag===4&&V.stateNode.containerInfo===$.containerInfo&&V.stateNode.implementation===$.implementation){a(Y,V.sibling),mt=l(V,$.children||[]),mt.return=Y,Y=mt;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}mt=df($,Y.mode,mt),mt.return=Y,Y=mt}return g(Y);case _t:return $=Ns($),xe(Y,V,$,mt)}if(Rt($))return Ot(Y,V,$,mt);if(tt($)){if(Xt=tt($),typeof Xt!="function")throw Error(r(150));return $=Xt.call($),Wt(Y,V,$,mt)}if(typeof $.then=="function")return xe(Y,V,tc($),mt);if($.$$typeof===ft)return xe(Y,V,Kl(Y,$),mt);ec(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,V!==null&&V.tag===6?(a(Y,V.sibling),mt=l(V,$),mt.return=Y,Y=mt):(a(Y,V),mt=hf($,Y.mode,mt),mt.return=Y,Y=mt),g(Y)):a(Y,V)}return function(Y,V,$,mt){try{Lo=0;var Xt=xe(Y,V,$,mt);return xr=null,Xt}catch(Qt){if(Qt===mr||Qt===Jl)throw Qt;var Re=Wn(29,Qt,null,Y.mode);return Re.lanes=mt,Re.return=Y,Re}}}var Os=$m(!0),t0=$m(!1),Va=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Xl(t),Im(t,null,a),n}return Vl(t,s,n,a),Xl(t)}function Oo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Dl(t,a)}}function Tf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Af=!1;function Po(){if(Af){var t=pr;if(t!==null)throw t}}function zo(t,n,a,s){Af=!1;var l=t.updateQueue;Va=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,j=I.next;I.next=null,g===null?u=j:g.next=j,g=I;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==g&&(b===null?it.firstBaseUpdate=j:b.next=j,it.lastBaseUpdate=I))}if(u!==null){var xt=l.baseState;g=0,it=j=I=null,b=u;do{var k=b.lane&-536870913,et=k!==b.lane;if(et?(Ae&k)===k:(s&k)===k){k!==0&&k===Ds&&(Af=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,Wt=b;k=n;var xe=a;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){xt=Ot.call(xe,xt,k);break t}xt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,k=typeof Ot=="function"?Ot.call(xe,xt,k):Ot,k==null)break t;xt=z({},xt,k);break t;case 2:Va=!0}}k=b.callback,k!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[k]:et.push(k))}else et={lane:k,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(j=it=et,I=xt):it=it.next=et,g|=k;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;et=b,b=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);it===null&&(I=xt),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=it,u===null&&(l.shared.lanes=0),Qa|=g,t.lanes=g,t.memoizedState=xt}}function e0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function n0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)e0(a[t],n)}var qa=ue(null),nc=ue(0);function i0(t,n){t=ga,ne(nc,t),ne(qa,n),ga=t|n.baseLanes}function Rf(){ne(nc,ga),ne(qa,qa.current)}function Cf(){ga=nc.current,te(qa),te(nc)}var Dn=ue(null),zn=null;function Ya(t){var n=t.alternate;ne(Un,Un.current&1),ne(Dn,t),zn===null&&(n===null||qa.current!==null||n.memoizedState!==null)&&(zn=t)}function wf(t){ne(Un,Un.current),ne(Dn,t),zn===null&&(zn=t)}function a0(t){t.tag===22?(ne(Un,Un.current),ne(Dn,t),zn===null&&(zn=t)):Wa()}function Wa(){ne(Un,Un.current),ne(Dn,Dn.current)}function ii(t){te(Dn),zn===t&&(zn=null),te(Un)}var Un=ue(0);function Io(t,n){ne(Dn,Dn.current),ne(Un,n)}function Df(t){te(Un),te(Dn),zn===t&&(zn=null)}function ic(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jh(a)||$h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,me=null,ke=null,dn=null,ac=!1,gr=!1,Ps=!1,sc=0,Bo=0,_r=null,ey=0;function an(){throw Error(r(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Nf(t,n,a,s,l,u){return da=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?G0:V0,Ps=!1,u=a(s,l),Ps=!1,gr&&(u=r0(n,a,s,l)),s0(t),u}function s0(t){bt.H=hc;var n=ke!==null&&ke.next!==null;if(da=0,dn=ke=me=null,ac=!1,Bo=0,_r=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Zl(t)&&(pn=!0))}function r0(t,n,a,s){me=t;var l=0;do{if(gr&&(_r=null),Bo=0,gr=!1,25<=l)throw Error(r(301));if(l+=1,dn=ke=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}bt.H=cy,u=n(a,s)}while(gr);return u}function ny(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Fo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(me.flags|=1024),n}function Lf(){var t=sc!==0;return sc=0,t}function Of(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Pf(t){if(ac){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ac=!1}da=0,dn=ke=me=null,gr=!1,Bo=sc=0,_r=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?me.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(ke===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=dn===null?me.memoizedState:dn.next;if(n!==null)dn=n,ke=t;else{if(t===null)throw me.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},dn===null?me.memoizedState=dn=t:dn=dn.next=t}return dn}function rc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(t){var n=Bo;return Bo+=1,_r===null&&(_r=[]),t=Km(_r,t,n),n=me,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?G0:V0),t}function oc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fo(t);if(t.$$typeof===ct)return;if(t.$$typeof===ft)return wn(t)}throw Error(r(438,String(t)))}function zf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=rc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Ht;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function lc(t){var n=cn();return If(n,ke,t)}function If(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=g=null,I=null,j=n,it=!1;do{var xt=j.lane&-536870913;if(xt!==j.lane?(Ae&xt)===xt:(da&xt)===xt){var k=j.revertLane;if(k===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),xt===Ds&&(it=!0);else if((da&k)===k){j=j.next,k===Ds&&(it=!0);continue}else xt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(b=I=xt,g=u):I=I.next=xt,me.lanes|=k,Qa|=k;xt=j.action,Ps&&a(u,xt),u=j.hasEagerState?j.eagerState:a(u,xt)}else k={lane:xt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(b=I=k,g=u):I=I.next=k,me.lanes|=xt,Qa|=xt;j=j.next}while(j!==null&&j!==n);if(I===null?g=u:I.next=b,!ni(u,t.memoizedState)&&(pn=!0,it&&(a=pr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Bf(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ni(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function o0(t,n,a){var s=me,l=cn(),u=Me;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ni((ke||l).memoizedState,a);if(g&&(l.memoizedState=a,pn=!0),l=l.queue,Gf(u0.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||dn!==null&&(dn.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},c0.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));u||(da&127)!==0||l0(s,n,a)}return a}function l0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=rc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function c0(t,n,a,s){n.value=a,n.getSnapshot=s,f0(n)&&h0(t)}function u0(t,n,a){return a(function(){f0(n)&&h0(t)})}function f0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function h0(t){var n=Es(t,2);n!==null&&Qn(n,t,2)}function Ff(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Ps){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function d0(t,n,a,s){return t.baseState=a,If(t,ke,typeof s=="function"?s:pa)}function iy(t,n,a,s,l){if(fc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};bt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,p0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function p0(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=bt.T,g={};g.types=u!==null?u.types:null,bt.T=g;try{var b=a(l,s),I=bt.S;I!==null&&I(g,b),m0(t,n,b)}catch(j){Hf(t,n,j)}finally{u!==null&&g.types!==null&&(u.types=g.types),bt.T=u}}else try{u=a(l,s),m0(t,n,u)}catch(j){Hf(t,n,j)}}function m0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){x0(t,n,s)},function(s){return Hf(t,n,s)}):x0(t,n,a)}function x0(t,n,a){n.status="fulfilled",n.value=a,g0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,p0(t,a)))}function Hf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,g0(n),n=n.next;while(n!==s)}t.action=null}function g0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function _0(t,n){return n}function v0(t,n){if(Me){var a=Ke.formState;if(a!==null){t:{var s=me;if(Me){if(Je){e:{for(var l=Je,u=vi;l.nodeType!==8;){if(!u){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Je=yi(l.nextSibling),s=l.data==="F!";break t}}Fa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_0,lastRenderedState:n},a.queue=s,a=B0.bind(null,me,s),s.dispatch=a,s=Ff(!1),u=Yf.bind(null,me,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=iy.bind(null,me,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function S0(t){var n=cn();return y0(n,ke,t)}function y0(t,n,a){if(n=If(t,n,_0)[0],t=lc(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Fo(n)}catch(g){throw g===mr?Jl:g}else s=n;n=cn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(me.flags|=2048,vr(9,{destroy:void 0},ay.bind(null,l,a),null)),[s,u,t]}function ay(t,n){t.action=n}function M0(t){var n=cn(),a=ke;if(a!==null)return y0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function vr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=me.updateQueue,n===null&&(n=rc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function b0(){return cn().memoizedState}function cc(t,n,a,s){var l=Gn();me.flags|=t,l.memoizedState=vr(1|n,{destroy:void 0},a,s===void 0?null:s)}function uc(t,n,a,s){var l=cn();s=s===void 0?null:s;var u=l.memoizedState.inst;ke!==null&&s!==null&&Uf(s,ke.memoizedState.deps)?l.memoizedState=vr(n,u,a,s):(me.flags|=t,l.memoizedState=vr(1|n,u,a,s))}function E0(t,n){cc(8390656,8,t,n)}function Gf(t,n){uc(2048,8,t,n)}function sy(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=rc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function T0(t){var n=cn().memoizedState;return sy({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function A0(t,n){return uc(4,2,t,n)}function R0(t,n){return uc(4,4,t,n)}function C0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function w0(t,n,a){a=a!=null?a.concat([t]):null,uc(4,4,C0.bind(null,n,t),a)}function Vf(){}function D0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Uf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function U0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Uf(n,s[1]))return s[0];if(s=t(),Ps){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function Xf(t,n,a){return a===void 0||(da&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Gx(),me.lanes|=t,Qa|=t,a)}function N0(t,n,a,s){return ni(a,n)?a:qa.current!==null?(t=Xf(t,a,s),ni(t,n)||(pn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Ae&261930)===0?(pn=!0,t.memoizedState=a):(t=Gx(),me.lanes|=t,Qa|=t,n)}function L0(t,n,a,s,l){var u=kt.p;kt.p=u!==0&&8>u?u:8;var g=bt.T,b={};b.types=g!==null?g.types:null,bt.T=b,Yf(t,!1,n,a);try{var I=l(),j=bt.S;if(j!==null&&j(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var it=ty(I,s);Ho(t,n,it,oi(t))}else Ho(t,n,s,oi(t))}catch(xt){Ho(t,n,{then:function(){},status:"rejected",reason:xt},oi())}finally{kt.p=u,g!==null&&b.types!==null&&(g.types=b.types),bt.T=g}}function ry(){}function kf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=O0(t).queue;L0(t,l,n,ce,a===null?ry:function(){return P0(t),a(s)})}function O0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function P0(t){var n=O0(t);n.next===null&&(n=t.alternate.memoizedState),Ho(t,n.next.queue,{},oi())}function qf(){return wn(Br)}function z0(){return cn().memoizedState}function I0(){return cn().memoizedState}function oy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Xa(a);var s=ka(n,t,a);s!==null&&(Qn(s,n,a),Oo(s,n,a)),n={cache:vf()},t.payload=n;return}n=n.return}}function ly(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fc(t)?F0(n,a):(a=uf(t,n,a,s),a!==null&&(Qn(a,t,s),H0(a,n,s)))}function B0(t,n,a){var s=oi();Ho(t,n,a,s)}function Ho(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(fc(t))F0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,b=u(g,a);if(l.hasEagerState=!0,l.eagerState=b,ni(b,g))return Vl(t,n,l,0),Ke===null&&Gl(),!1}catch{}if(a=uf(t,n,l,s),a!==null)return Qn(a,t,s),H0(a,n,s),!0}return!1}function Yf(t,n,a,s){if(s={lane:2,revertLane:zh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},fc(t)){if(n)throw Error(r(479))}else n=uf(t,a,s,2),n!==null&&Qn(n,t,2)}function fc(t){var n=t.alternate;return t===me||n!==null&&n===me}function F0(t,n){gr=ac=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function H0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Dl(t,a)}}var hc={readContext:wn,use:oc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},G0={readContext:wn,use:oc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:E0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,cc(4194308,4,C0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return cc(4194308,4,t,n)},useInsertionEffect:function(t,n){cc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Ps){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(Ps){fn(!0);try{a(n)}finally{fn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=ly.bind(null,me,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Ff(t);var n=t.queue,a=B0.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Vf,useDeferredValue:function(t,n){var a=Gn();return Xf(a,t,n)},useTransition:function(){var t=Ff(!1);return t=L0.bind(null,me,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=me,l=Gn();if(Me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ae&127)!==0||l0(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,E0(u0.bind(null,s,u,t),[t]),s.flags|=2048,vr(9,{destroy:void 0},c0.bind(null,s,u,a,n),null),a},useId:function(){var t=Gn(),n=Ke.identifierPrefix;if(Me){var a=Gi,s=Hi;a=(s&~(1<<32-Fn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ey++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:qf,useFormState:v0,useActionState:v0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:zf,useCacheRefresh:function(){return Gn().memoizedState=oy.bind(null,me)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},V0={readContext:wn,use:oc,useCallback:D0,useContext:wn,useEffect:Gf,useImperativeHandle:w0,useInsertionEffect:A0,useLayoutEffect:R0,useMemo:U0,useReducer:lc,useRef:b0,useState:function(){return lc(pa)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=cn();return N0(a,ke.memoizedState,t,n)},useTransition:function(){var t=lc(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:o0,useId:z0,useHostTransitionStatus:qf,useFormState:S0,useActionState:S0,useOptimistic:function(t,n){var a=cn();return d0(a,ke,t,n)},useMemoCache:zf,useCacheRefresh:I0,useEffectEvent:T0},cy={readContext:wn,use:oc,useCallback:D0,useContext:wn,useEffect:Gf,useImperativeHandle:w0,useInsertionEffect:A0,useLayoutEffect:R0,useMemo:U0,useReducer:Bf,useRef:b0,useState:function(){return Bf(pa)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=cn();return ke===null?Xf(a,t,n):N0(a,ke.memoizedState,t,n)},useTransition:function(){var t=Bf(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:o0,useId:z0,useHostTransitionStatus:qf,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=cn();return ke!==null?d0(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:I0,useEffectEvent:T0};function Wf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Xa(s);l.payload=n,a!=null&&(l.callback=a),n=ka(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Xa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=ka(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Xa(a);s.tag=2,n!=null&&(s.callback=n),n=ka(t,s,a),n!==null&&(Qn(n,t,a),Oo(n,t,a))}};function X0(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Ao(a,s)||!Ao(l,u):!0}function k0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&jf.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function q0(t){Hl(t)}function Y0(t){console.error(t)}function W0(t){Hl(t)}function dc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function j0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Zf(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){dc(t,n)},a}function Z0(t){return t=Xa(t),t.tag=3,t}function K0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){j0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){j0(n,a,s),typeof l!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function uy(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,l,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Oc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===$l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Lh(t,s,l)),!1;case 22:return a.flags|=65536,s===$l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Lh(t,s,l)),!1}throw Error(r(435,a.tag))}return Lh(t,s,l),Oc(),!1}if(Me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==mf&&(t=Error(r(422),{cause:s}),wo(xi(t,a)))):(s!==mf&&(n=Error(r(423),{cause:s}),wo(xi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=xi(s,a),l=Zf(t.stateNode,s,l),Tf(t,l),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=xi(u,a),jo===null?jo=[u]:jo.push(u),sn!==4&&(sn=2),n===null)return!0;s=xi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Zf(a.stateNode,s,t),Tf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ja===null||!Ja.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Z0(l),K0(l,t,a,s),Tf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kf=Error(r(461)),pn=!1;function _n(t,n,a,s){n.child=t===null?t0(n,null,a,s):Os(n,t.child,a,s)}function Q0(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var b in s)b!=="ref"&&(g[b]=s[b])}else g=s;return ws(n),s=Nf(t,n,a,g,u,l),b=Lf(),t!==null&&!pn?(Of(t,n,l),ma(t,n,l)):(Me&&b&&Yl(n),n.flags|=1,_n(t,n,s,l),n.child)}function J0(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!ff(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,$0(t,n,u,s,l)):(t=kl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ah(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Ao,a(g,s)&&t.ref===n.ref)return ma(t,n,l)}return n.flags|=1,t=ca(u,s),t.ref=n.ref,t.return=n,n.child=t}function $0(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Ao(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,ah(t,l))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ma(t,n,l)}return Qf(t,n,a,s,l)}function tx(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return ex(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(n,u!==null?u.cachePool:null),u!==null?i0(n,u):Rf(),a0(n);else return s=n.lanes=536870912,ex(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Ql(n,u.cachePool),i0(n,u),Wa(),n.memoizedState=null):(t!==null&&Ql(n,null),Rf(),Wa());return _n(t,n,l,a),n.child}function Go(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ex(t,n,a,s,l){var u=yf();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Ql(n,null),Rf(),a0(n),t!==null&&Cs(t,n,s,!0),n.childLanes=l,null}function pc(t,n){return n=mc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function nx(t,n,a){return Os(n,t.child,null,a),t=pc(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function fy(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Me){if(s.mode==="hidden")return t=pc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Go(null,t);if(wf(n),(t=Je)?(t=Cg(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,bn=n,Je=null)):t=null,t===null)throw Fa(n);return n.lanes=536870912,null}return pc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(wf(n),l)if(n.flags&256)n.flags&=-257,n=nx(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Cs(t,n,a,!1),l=(a&t.childLanes)!==0,pn||l){if(qa.current===null){if(s=Ke,s!==null&&(g=C(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,Es(t,g),Qn(s,t,g),Kf;Oc()}n=nx(t,n,a)}else t=u.treeContext,Je=yi(g.nextSibling),bn=n,Me=!0,Ba=null,vi=!1,t!==null&&Vm(n,t),n=pc(n,s),n.flags|=134221824;return n}return t=ca(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Sr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,s,l){return ws(n),a=Nf(t,n,a,s,void 0,l),s=Lf(),t!==null&&!pn?(Of(t,n,l),ma(t,n,l)):(Me&&s&&Yl(n),n.flags|=1,_n(t,n,a,l),n.child)}function ix(t,n,a,s,l,u){return ws(n),n.updateQueue=null,a=r0(n,s,a,l),s0(t),s=Lf(),t!==null&&!pn?(Of(t,n,u),ma(t,n,u)):(Me&&s&&Yl(n),n.flags|=1,_n(t,n,a,u),n.child)}function ax(t,n,a,s,l){if(ws(n),n.stateNode===null){var u=ur,g=a.contextType;typeof g=="object"&&g!==null&&(u=wn(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=jf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},bf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?wn(g):ur,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Wf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&jf.enqueueReplaceState(u,u.state,null),zo(n,s,u,l),Po(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,I=zs(a,b);u.props=I;var j=u.context,it=a.contextType;g=ur,typeof it=="object"&&it!==null&&(g=wn(it));var xt=a.getDerivedStateFromProps;it=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||j!==g)&&k0(n,u,s,g),Va=!1;var k=n.memoizedState;u.state=k,zo(n,s,u,l),Po(),j=n.memoizedState,b||k!==j||Va?(typeof xt=="function"&&(Wf(n,a,xt,s),j=n.memoizedState),(I=Va||X0(n,a,I,s,k,j,g))?(it||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),u.props=s,u.state=j,u.context=g,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Ef(t,n),g=n.memoizedProps,it=zs(a,g),u.props=it,xt=n.pendingProps,k=u.context,j=a.contextType,I=ur,typeof j=="object"&&j!==null&&(I=wn(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==xt||k!==I)&&k0(n,u,s,I),Va=!1,k=n.memoizedState,u.state=k,zo(n,s,u,l),Po();var et=n.memoizedState;g!==xt||k!==et||Va||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof b=="function"&&(Wf(n,a,b,s),et=n.memoizedState),(it=Va||X0(n,a,it,s,k,et,I)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(j||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,et,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,et,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),u.props=s,u.state=et,u.context=I,s=it):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Sr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Os(n,t.child,null,l),n.child=Os(n,null,a,l)):_n(t,n,a,l),n.memoizedState=u.state,t=n.child):t=ma(t,n,l),t}function sx(t,n,a,s){return As(),n.flags|=256,_n(t,n,a,s),n.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:jm()}}function th(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function rx(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Me){if(l?Ya(n):Wa(),(t=Je)?(t=Cg(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,bn=n,Je=null)):t=null,t===null)throw Fa(n);return $h(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Wa(),l=n.mode,u=mc({mode:"hidden",children:u},l),s=Ts(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=$f(a),s.childLanes=th(t,g,a),n.memoizedState=Jf,Go(null,s)):(Ya(n),eh(n,u))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return hy(t,n,u,g,s,I,b,a)}return l?(Wa(),l=s.fallback,u=n.mode,b=t.child,I=b.sibling,s=ca(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=ca(I,l):(l=Ts(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Go(null,s),s=n.child,l=t.child.memoizedState,l===null?l=$f(a):(u=l.cachePool,u!==null?(b=hn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=jm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=th(t,g,a),n.memoizedState=Jf,Go(t.child,s)):(Ya(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function eh(t,n){return n=mc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function mc(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return Os(n,t.child,null,a),t=eh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function hy(t,n,a,s,l,u,g,b){if(a)return n.flags&256?(Ya(n),n.flags&=-257,xc(t,n,b)):n.memoizedState!==null?(Wa(),n.child=t.child,n.flags|=128,null):(Wa(),u=l.fallback,g=n.mode,l=mc({mode:"visible",children:l.children},g),u=Ts(u,g,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Os(n,t.child,null,b),l=n.child,l.memoizedState=$f(b),l.childLanes=th(t,s,b),n.memoizedState=Jf,Go(null,l));if(Ya(n),$h(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,wo({value:l,source:null,stack:null})),xc(t,n,b)}if(pn||Cs(t,n,b,!1),s=(b&t.childLanes)!==0,pn||s){if(qa.current!==null)return xc(t,n,b);if(s=Ke,s!==null&&(l=C(s,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,Es(t,l),Qn(s,t,l),Kf;return Jh(u)||Oc(),xc(t,n,b)}return Jh(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Je=yi(u.nextSibling),bn=n,Me=!0,Ba=null,vi=!1,t!==null&&Vm(n,t),n=eh(n,l.children),n.flags|=134221824,n)}function ox(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),jl(t.return,n,a)}function lx(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ic(a)===null&&(n=t),t=t.sibling}return n}function gc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function nh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ih(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Un.current;if(n.flags&128)return Io(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,Io(n,g),l==="backwards"&&t!==null?(nh(t),_n(t,n,s,a),nh(t)):_n(t,n,s,a),s=Me?Co:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ox(t,a,n);else if(t.tag===19)ox(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=lx(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,nh(n)),gc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ic(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gc(n,!0,a,null,u,s);break;case"together":gc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=lx(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gc(n,!1,l,a,u,s)}return n.child}function cx(t,n,a){var s=n.pendingProps;return Ha(n,n.type,s.value),_n(t,n,s.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ah(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function dy(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ha(n,hn,t.memoizedState.cache),As();break;case 27:case 5:nt(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ya(n),n.flags|=128,null;s=Cs(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?rx(t,n,a):(Ya(n),t=ma(t,n,a),t!==null?t.sibling:null)}Ya(n);break;case 19:if(n.flags&128)return ih(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Cs(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return ih(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Io(n,Un.current),s)break;return null;case 22:return n.lanes=0,tx(t,n,a,n.pendingProps);case 24:Ha(n,hn,t.memoizedState.cache)}return ma(t,n,a)}function ux(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!ah(t,a)&&(n.flags&128)===0)return pn=!1,dy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Me&&(n.flags&1048576)!==0&&Gm(n,Co,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")ff(t)?(s=zs(t,s),n.tag=1,n=ax(null,n,t,s,a)):(n.tag=0,n=Qf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=Q0(null,n,t,s,a);break t}else if(l===vt){n.tag=14,n=J0(null,n,t,s,a);break t}else if(l===ft){n.tag=10,n.type=t,n=cx(null,n,a);break t}}throw n=Dt(t)||t,Error(r(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=zs(s,n.pendingProps),ax(t,n,s,l,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Ef(t,n),zo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Ha(n,hn,s),s!==u.cache&&_f(n,[hn],a,!0),Po(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=sx(t,n,s,a);break t}else if(s!==l){l=xi(Error(r(424)),n),wo(l),n=sx(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=yi(t.firstChild),bn=n,Me=!0,Ba=null,vi=!0,a=t0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(As(),s===l){n=ma(t,n,a);break t}_n(t,n,s,a)}n=n.child}return n;case 26:return Sr(t,n),t===null?(a=Pg(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=pg(n.type,n.pendingProps,jt.current,n)):n.memoizedState=Pg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&Me&&(s=n.stateNode=Ug(n.type,n.pendingProps,jt.current),bn=n,vi=!0,l=Je,es(n.type)?(td=l,Je=yi(s.firstChild)):Je=l),_n(t,n,n.pendingProps.children,a),Sr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Me&&((l=s=Je)&&(s=oM(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,bn=n,Je=yi(s.firstChild),vi=!1,l=!0):l=!1),l||Fa(n)),nt(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,qh(l,u)?s=null:g!==null&&qh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Nf(t,n,ny,null,null,a),Br._currentValue=l),Sr(t,n),_n(t,n,s,a),n.child;case 6:return t===null&&Me&&((t=a=Je)&&(a=lM(a,n.pendingProps,vi),a!==null?(n.stateNode=a,bn=n,Je=null,t=!0):t=!1),t||Fa(n)),null;case 13:return rx(t,n,a);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Os(n,null,s,a):_n(t,n,s,a),n.child;case 11:return Q0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Sr(t,n),_n(t,n,s,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return cx(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,ws(n),l=wn(l),s=s(l),n.flags|=1,_n(t,n,s,a),n.child;case 14:return J0(t,n,n.type,n.pendingProps,a);case 15:return $0(t,n,n.type,n.pendingProps,a);case 19:return ih(t,n,a);case 31:return fy(t,n,a);case 22:return tx(t,n,a,n.pendingProps);case 24:return ws(n),s=wn(hn),t===null?(l=yf(),l===null&&(l=Ke,u=vf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},bf(n),Ha(n,hn,l)):((t.lanes&a)!==0&&(Ef(t,n),zo(n,null,null,a),Po()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ha(n,hn,s)):(s=u.cache,Ha(n,hn,s),s!==l.cache&&_f(n,[hn],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Me&&Yl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Sr(t,n),_n(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function sh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Fg(n,s):Fg(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(qx())t.flags|=8192;else throw Ls=$l,Mf}else t.flags&=-16777217}function fx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Hg(n))if(qx())t.flags|=8192;else throw Ls=$l,Mf}function _c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Tr|=n)}function Vo(t,n){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function py(t,n,a){var s=n.pendingProps;switch(pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ha(hn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dr(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),$e(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(xa(n),u!==null?($e(n),fx(n,u)):($e(n),sh(n,l,null,s,a))):u?u!==t.memoizedState?(xa(n),$e(n),fx(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),$e(n),sh(n,l,t,s,a)),null;case 27:if(gt(n),a=jt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Gt.current,dr(n)?Xm(n):(t=Ug(l,s,a),n.stateNode=t,xa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=Gt.current,dr(n))Xm(n);else{var g=$o(jt.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[wt]=n,u[It]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Ln(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return $e(n),n.subtreeFlags&=-33554433,sh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=jt.current,dr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=bn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[wt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||ug(t.nodeValue,a)),t||Fa(n,!0)}else t=$o(t).createTextNode(s),t[wt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=dr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[wt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=dr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[wt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_c(n,n.updateQueue),$e(n),null);case 4:return E(),t===null&&Hh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return ha(n.type),$e(n),null;case 19:if(Df(n),s=n.memoizedState,s===null)return $e(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Vo(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ic(t),u!==null){for(n.flags|=128,Vo(s,!1),t=u.updateQueue,n.updateQueue=t,_c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Bm(a,t),a=a.sibling;return Io(n,Un.current&1|2),Me&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Dc&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304)}else{if(!l)if(t=ic(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_c(n,t),Vo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Me)return $e(n),null}else 2*F()-s.renderingStartTime>Dc&&a!==536870912&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,u=Un.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Me?Io(n,u):(a=u,ne(Dn,n),ne(Un,a),zn===null&&(zn=n)),Me&&ua(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return ii(n),Cf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&_c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&te(Us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function my(t,n){switch(pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(hn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Df(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ha(n.type),null;case 22:case 23:return ii(n),Cf(),t!==null&&te(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(hn),null;case 25:return null;default:return null}}function hx(t,n){switch(pf(n),n.tag){case 3:ha(hn),E();break;case 26:case 27:case 5:gt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Df(n);break;case 10:ha(n.type);break;case 22:case 23:ii(n),Cf(),t!==null&&te(Us);break;case 24:ha(hn)}}function Xo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(b){Ge(n,n.return,b)}}function ja(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var I=a,j=b;try{j()}catch(it){Ge(l,I,it)}}}s=s.next}while(s!==u)}}catch(it){Ge(n,n.return,it)}}function dx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{n0(n,a)}catch(s){Ge(t,t.return,s)}}}function px(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=yg(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);p(t.child,!1,sM,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ge(t,n,b)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ge(t,n,l)}else a.current=null}function vc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Rg(t.stateNode,n[a])}function mx(t){for(var n=t.return;n!==null&&(oh(n)&&Rg(t.stateNode,n.stateNode),!rh(n));)n=n.return}function ko(t){for(var n=t.return;n!==null&&(oh(n)&&rM(t.stateNode,n.stateNode),!rh(n));)n=n.return}function rh(t){return t.tag===5||t.tag===3||t.tag===27}function oh(t){return t&&t.tag===7&&t.stateNode!==null}function lh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ge(t,t.return,l)}}function ch(t,n,a){try{var s=t.stateNode;Gy(s,t.type,a,n),s[It]=n}catch(l){Ge(t,t.return,l)}}function xx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&es(t.type)||t.tag===4}function uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||xx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&es(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),vc(t,s),_e=!0;else if(l!==4&&(l===27&&(vc(t,s),s=null,es(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(fh(t,n,a,s),t=t.sibling;t!==null;)fh(t,n,a,s),t=t.sibling}function Sc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),vc(t,s),_e=!0;else if(l!==4&&(l===27&&(vc(t,s),s=null,es(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Sc(t,n,a,s),t=t.sibling;t!==null;)Sc(t,n,a,s),t=t.sibling}function gx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Ln(n,s,a),n[wt]=t,n[It]=a}catch(u){Ge(t,t.return,u)}}var yc=!1,ai=null;function _x(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yc=!0)}var Xi=null;function vx(){var t=Xi;return Xi=null,t}var jn=0;function yr(t,n,a,s,l){return jn=0,Sx(t.child,n,a,s,l)}function Sx(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var b=jh(g);s.push(b),b.view&&(u=!0)}else u||jh(g).view&&(u=!0);yc=!0,vg(g,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Sx(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function ki(t,n){for(;t!==null;)t.tag===5?Sg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Mc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(yr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function hh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=oa(s,a),u=la(s.default,a.paired?s.share:s.enter);u!=="none"?yr(t,l,u,null,!1)?(Mc(t),a.paired||n||wr(t,s.onEnter)):ki(t.child,!1):Mc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t,n),t=t.sibling;else Mc(t)}function dh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=la(a.default,a.share);if(u!=="none"&&(yr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,wr(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}dh(t)}t=t.sibling}}}function ph(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=la(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(yr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),wr(t,n.onShare)):wr(t,n.onExit):ki(t.child,!1)),ai!==null&&dh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t),t=t.sibling;else ai!==null&&dh(t)}function yx(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&yr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&yx(t);t=t.sibling}}function mh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}mh(t)}t=t.sibling}}function bc(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),mh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)bc(t),t=t.sibling;else mh(t)}function Mx(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Mx(t),t=t.sibling}function xh(t,n,a,s,l,u,g){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&jn<u.length){var j=u[jn],it=jh(I);(j.view||it.view)&&(b=!0);var xt;if(xt=(t.flags&4)===0)if(it.clip)xt=!0;else{xt=j.rect;var k=it.rect;xt=xt.y!==k.y||xt.x!==k.x||xt.height!==k.height||xt.width!==k.width}xt&&(t.flags|=4),it.abs?it=!j.abs:(j=j.rect,it=it.rect,it=j.height!==it.height||j.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&vg(I,jn===0?a:a+"_"+jn,l),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(I,jn===0?s:s+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:xh(t,n.child,a,s,l,u,g)&&(b=!0));n=n.sibling}return b}function bx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=oa(a,s),u=la(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;jn=0,l=xh(s,b,l,l,u,g,!1),(t.flags&4)!==0&&l&&wr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&bx(t);t=t.sibling}}var En=!1,Ie=!1,qi=!1,gh=!1,Ex=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Yi=!1,qo=!1,Ec=!1,_h=!1;function xy(t,n,a){if(t=t.containerInfo,Xh=Fr,t=Cm(t),af(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var b=0,I=-1,j=-1,it=0,xt=0,k=t,et=null;e:for(;;){for(var Ot;k!==s||u!==0&&k.nodeType!==3||(I=b+u),k!==g||l!==0&&k.nodeType!==3||(j=b+l),k.nodeType===3&&(b+=k.nodeValue.length),(Ot=k.firstChild)!==null;)et=k,k=Ot;for(;;){if(k===t)break e;if(et===s&&++it===u&&(I=b),et===g&&++xt===l&&(j=b),(Ot=k.nextSibling)!==null)break;k=et,et=k.parentNode}k=Ot}s=I===-1||j===-1?null:{start:I,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(kh={focusedElem:t,selectionRange:s},Fr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&ph(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&_x(t),Tc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ph(s),Tc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&_x(t),Tc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&yx(t),Tc(a))}}ai=null}function Tc(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=zs(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ge(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Qh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Qh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=oa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&yr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Tx(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),s&4&&Xo(5,a);break;case 1:if(Wi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ge(a,a.return,g)}else{var l=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ge(a,a.return,g)}}s&64&&dx(a),s&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{n0(t,n)}catch(g){Ge(a,a.return,g)}}break;case 27:n===null&&s&4&&gx(a);case 26:case 5:Wi(t,a),n===null&&s&4&&lh(a),s&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),s&4&&wx(t,a);break;case 13:Wi(t,a),s&4&&Dx(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Cy.bind(null,a),cM(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var u=n!==null&&n.memoizedState!==null||Ie;n=En,l=Ie,En=s,(Ie=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Wi(t,a),En=n,Ie=l}break;case 30:Wi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Wi(t,a)}}function vh(t,n){for(t=t.child;t!==null;)Ax(t,n),t=t.sibling}function Ax(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Ge(t,t.return,I)}Sh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,_e=!0}catch(I){Ge(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?_g(b,!0):_g(t.stateNode,!1)}catch(I){Ge(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&vh(t,n);break;default:vh(t,n)}}function Sh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Ax(a,s);break t;case 22:a.memoizedState===null&&Sh(a,s);break t;default:Sh(a,s)}}t=t.sibling}}function Rx(t){var n=t.alternate;n!==null&&(t.alternate=null,Rx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Zn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)Cx(t,n,a),a=a.sibling}function Cx(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Ie||Nn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Nn(a,n),ko(a);var s=en,l=Zn;es(a.type)&&(en=a.stateNode,Zn=!1),Ci(t,n,a),Ng(a.stateNode,a.type,a.memoizedProps),en=s,Zn=l;break;case 5:Ie||Nn(a,n),ko(a);case 6:if(a.tag===6&&ko(a),s=en,l=Zn,en=null,Ci(t,n,a),en=s,Zn=l,en!==null)if(Zn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),_e=!0}catch(u){Ge(a,n,u)}else try{en.removeChild(a.stateNode),_e=!0}catch(u){Ge(a,n,u)}break;case 18:en!==null&&(Zn?(t=en,gg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hr(t)):gg(en,a.stateNode));break;case 4:s=en,l=Zn,en=a.stateNode.containerInfo,Zn=!0,Ci(t,n,a),en=s,Zn=l;break;case 0:case 11:case 14:case 15:ja(2,a,n),Ie||ja(4,a,n),Ci(t,n,a);break;case 1:Ie||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&px(a,n,s)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ci(t,n,a),Ie=s;break;case 30:Nn(a,n),Ci(t,n,a);break;case 7:Ie||Nn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function wx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(a){Ge(n,n.return,a)}}}function Dx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(a){Ge(n,n.return,a)}}function gy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ex),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ex),n;default:throw Error(r(435,t.tag))}}function Ac(t,n){var a=gy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=wy.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(es(I.type)){en=I.stateNode,Zn=!1;break t}break;case 5:en=I.stateNode,Zn=!1;break t;case 3:case 4:en=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if(en===null)throw Error(r(160));Cx(g,b,u),en=null,Zn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ux(n,t,a),n=n.sibling}var wi=null;function Ux(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}Vn(n,t,a),Xn(t),l&4&&(ja(3,t,t.return),Xo(3,t),ja(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=wi,Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=pg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ue]||s[wt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Ln(s,n,a),s[wt]=t,Le(s),n=s;break t;case"link":if(u=Bg("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Bg("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),Ln(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[wt]=t,Le(s),n=s}t.stateNode=n}else En||ad(u,t.type,t.stateNode);else t.stateNode=Ig(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?En||ad(u,t.type,t.stateNode):Ig(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ch(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),s!==null&&l&4&&ch(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=qi,qi=!1,Vn(n,t,a),qi=u,Xn(t),l&512&&(Ie||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{ir(n,""),_e=!0}catch(it){Ge(t,t.return,it)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ch(t,n,s!==null?s.memoizedProps:n)),l&1024&&(gh=!0);break;case 6:if(Vn(n,t,a),Xn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,_e=!0}catch(it){Ge(t,t.return,it)}}break;case 3:if(_e=!1,Gc=null,u=wi,wi=tl(n.containerInfo),Vn(n,t,a),wi=u,Xn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(it){Ge(t,t.return,it)}gh&&(gh=!1,Nx(t)),_e=!1;break;case 4:l=qi,qi=En,s=Jp(),u=wi,wi=tl(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),wi=u,_e&&qo&&(Ec=!0),_e=s,qi=l;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(wc=F()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var b=En,I=Ie,j=qi;En=b||u,qi=j||u,Ie=I||g,Vn(n,t,a),Ie=I,qi=j,En=b,Xn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||En||Ie||(n=g||Ie,a=En,s=Ie,En=u||En,Ie=n,Za(t,2),En=a,Ie=s),!u&&qi||vh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ac(t,a))));break;case 19:Vn(n,t,a),Xn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 30:l&512&&(Ie||s===null||Nn(s,s.return)),l=Jp(),u=qo,g=(a&335544064)===a,b=t.memoizedProps,qo=g&&la(b.default,b.update)!=="none",Vn(n,t,a),Xn(t),g&&s!==null&&_e&&(t.flags|=4),qo=u,_e=l;break;case 21:break;case 7:l&512&&(Ie||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(xx(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(oh(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(rh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=uh(t);Sc(t,I,b,g);break;case 5:var j=a.stateNode;a.flags&32&&(ir(j,""),a.flags&=-33);var it=uh(t);Sc(t,it,j,g);break;case 3:case 4:var xt=a.stateNode.containerInfo,k=uh(t);fh(t,k,xt,g);break;default:throw Error(r(161))}}catch(et){Ge(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Nx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Nx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Lx(n,t),n=n.sibling;else bx(n)}function Lx(t,n){var a=t.alternate;if(a===null)hh(t,!1);else switch(t.tag){case 3:if(_h=Yi=!1,vx(),Mr(n,t),!Yi&&!Ec){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];Sg(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),_h=!0}Xi=null;break;case 5:Mr(n,t);break;case 4:s=Yi,Yi=!1,Mr(n,t),Yi&&(Ec=!0),Yi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?hh(t,!1):Mr(n,t));break;case 30:s=Yi,l=vx(),Yi=!1,Mr(n,t),Yi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=oa(u,g),g=oa(a.memoizedProps,g);var b=la(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=xh(t,a,n,g,b,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wr(t,t.memoizedProps.onUpdate),Xi=l):l!==null&&(l.push.apply(l,Xi),Xi=l),Yi=(t.flags&32)!==0?!0:s;break;default:Mr(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Tx(t,n.alternate,n),n=n.sibling}function Za(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),Za(a,s);break;case 1:Nn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&px(a,a.return,l),Za(a,s);break;case 27:(s&2)!==0&&Ng(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||ko(a),Za(a,s);break;case 6:ko(a);break;case 26:Nn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),Za(a,s);break;case 22:a.memoizedState===null&&Za(a,s);break;case 30:Nn(a,a.return),Za(a,s);break;case 7:Nn(a,a.return);default:Za(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Di(l,u,a),Xo(4,u);break;case 1:if(Di(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){Ge(s,s.return,it)}if(s=u,l=s.updateQueue,l!==null){var I=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)e0(j[l],I)}catch(it){Ge(s,s.return,it)}}b&&g&64&&dx(u),Vi(u,u.return);break;case 27:(a&2)!==0&&gx(u);case 5:u.tag!==5&&u.tag!==27||mx(u),Di(l,u,a),b&&s===null&&g&4&&lh(u),Vi(u,u.return);break;case 6:mx(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||En||ad(tl(I.ownerDocument),u.type,I),Di(l,u,a),b&&s===null&&g&4&&lh(u),Vi(u,u.return);break;case 12:Di(l,u,a);break;case 31:Di(l,u,a),b&&g&4&&wx(l,u);break;case 13:Di(l,u,a),b&&g&4&&Dx(l,u);break;case 22:u.memoizedState===null&&Di(l,u,a),Vi(u,u.return);break;case 30:Di(l,u,a),Vi(u,u.return);break;case 7:Vi(u,u.return);default:Di(l,u,a)}n=n.sibling}}function yh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Do(a))}function Mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Do(t))}function Si(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Ox(t,n,a,s),n=n.sibling;else l&&Mx(n)}function Ox(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&bc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,s),u&2048&&Xo(9,n);break;case 1:Si(t,n,a,s);break;case 3:Si(t,n,a,s),l&&_h&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Do(u)));break;case 12:if(u&2048){Si(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,b=g.id,I=g.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(j){Ge(n,n.return,j)}}else Si(t,n,a,s);break;case 31:Si(t,n,a,s);break;case 13:Si(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&bc(b),g._visibility&2?Si(t,n,a,s):Yo(t,n)):(l&&b!==null&&b.memoizedState!==null&&bc(n),g._visibility&2?Si(t,n,a,s):(g._visibility|=2,br(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&yh(b,n);break;case 24:Si(t,n,a,s),u&2048&&Mh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(ki(u.child,!0),ki(n.child,!0))),Si(t,n,a,s);break;default:Si(t,n,a,s)}}function br(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,b=a,I=s,j=g.flags;switch(g.tag){case 0:case 11:case 15:br(u,g,b,I,l),Xo(8,g);break;case 23:break;case 22:var it=g.stateNode;g.memoizedState!==null?it._visibility&2?br(u,g,b,I,l):Yo(u,g):(it._visibility|=2,br(u,g,b,I,l)),l&&j&2048&&yh(g.alternate,g);break;case 24:br(u,g,b,I,l),l&&j&2048&&Mh(g.alternate,g);break;default:br(u,g,b,I,l)}n=n.sibling}}function Yo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Yo(a,s),l&2048&&yh(s.alternate,s);break;case 24:Yo(a,s),l&2048&&Mh(s.alternate,s);break;default:Yo(a,s)}n=n.sibling}}var Is=8192;function Bs(t,n,a){if(t.subtreeFlags&Is)for(t=t.child;t!==null;)Px(t,n,a),t=t.sibling}function Px(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&Is&&(t.memoizedState!==null?bM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Vg(a,t)));break;case 5:Bs(t,n,a),t.flags&Is&&(t=t.stateNode,(n&335544128)===n&&Vg(a,t));break;case 3:case 4:var s=wi;wi=tl(t.stateNode.containerInfo),Bs(t,n,a),wi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Is,Is=16777216,Bs(t,n,a),Is=s):Bs(t,n,a));break;case 30:if((t.flags&Is)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}Bs(t,n,a);break;default:Bs(t,n,a)}}function zx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Bx(s,t)}zx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ix(t),t=t.sibling}function Ix(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&ja(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Rc(t)):Wo(t);break;default:Wo(t)}}function Rc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Bx(s,t)}zx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Rc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Rc(n));break;default:Rc(n)}t=t.sibling}}function Bx(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Do(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,u=s.return;if(Rx(s),s===a){Tn=null;break t}if(l!==null){l.return=u,Tn=l;break t}Tn=u}}}var _y={getCacheForType:function(t){var n=wn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(hn).controller.signal}},vy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,be=null,Ae=0,He=0,si=null,Ka=!1,Er=!1,bh=!1,ga=0,sn=0,Qa=0,Fs=0,Cc=0,ri=0,Tr=0,jo=null,Kn=null,Eh=!1,wc=0,Fx=0,Dc=1/0,Uc=null,Ja=null,nn=0,Ui=null,Hs=null,ji=0,Th=0,Ah=null,Hx=null,Ar=null,Rr=null,Cr=null,Zo=0,Nc=null;function oi(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?zh():ut()}function Gx(){if(ri===0)if((Ae&536870912)===0||Me){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),ri=t}else ri=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ri}function wr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=yg(oa(t.memoizedProps,a))),Rr===null&&(Rr=[]),Rr.push(n.bind(null,s))}}function Qn(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Dr(t,0),$a(t,Ae,ri,!1)),ys(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(Fs|=a),sn===4&&$a(t,Ae,ri,!1)),Zi(t))}function Vx(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Bi(t,n),l=s?My(t,n):Ch(t,n,!0),u=s;do{if(l===0){Er&&!s&&$a(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!Sy(a)){l=Ch(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=jo;var I=b.current.memoizedState.isDehydrated;if(I&&(Dr(b,g).flags|=256),g=Ch(b,g,!1),g!==2&&g!==6){if(bh&&!I){b.errorRecoveryDisabledLanes|=u,Fs|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Dr(t,0),$a(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:$a(s,n,ri,!Ka);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=wc+300-F(),10<l)){if($a(s,n,ri,!Ka),Ss(s,0,!0)!==0)break t;ji=n,s.timeoutHandle=Wh(Xx.bind(null,s,a,Kn,Uc,Eh,n,ri,Fs,Tr,Ka,u,"Throttled",-0,0),l);break t}Xx(s,a,Kn,Uc,Eh,n,ri,Fs,Tr,Ka,u,null,-0,0)}}break}while(!0);Zi(t)}function Xx(t,n,a,s,l,u,g,b,I,j,it,xt,k,et){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Wt=(u&335544064)===u;if(xt=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ai=null,Px(n,u,xt),Wt&&(Ot=xt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=il.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(u&62914560)===u?wc-F():(u&4194048)===u?Fx-F():0,Ot=EM(xt,Ot),Ot!==null)){ji=u,t.cancelPendingCommit=Ot(Qx.bind(null,t,n,u,a,s,l,g,b,I,j,it,xt,null,k,et)),$a(t,u,g,!j);return}Qx(t,n,u,a,s,l,g,b,I,j,it,xt)}function Sy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ni(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $a(t,n,a,s){n=xo(t,n),n&=~Cc,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Fn(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&wl(t,a,n)}function Lc(){return(ze&6)===0?(Ko(0),!1):!0}function Rh(){if(be!==null){if(He===0)var t=be.return;else t=be,fa=Rs=null,Pf(t),xr=null,Lo=0,t=be;for(;t!==null;)hx(t.alternate,t),t=t.return;be=null}}function Dr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ky(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Rh(),Ke=t,be=a=ca(t.current,null),Ae=n,He=0,si=null,Ka=!1,Er=Bi(t,n),bh=!1,Tr=ri=Cc=Fs=Qa=sn=0,Kn=jo=null,Eh=!1,ga=xo(t,n),Gl(),a}function kx(t,n){me=null,bt.H=hc,n===mr||n===Jl?(n=Qm(),He=3):n===Mf?(n=Qm(),He=4):He=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,be===null&&(sn=1,dc(t,xi(n,t.current)))}function qx(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?zn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===zn:!1}function Yx(){var t=bt.H;return bt.H=hc,t===null?hc:t}function Wx(){var t=bt.A;return bt.A=_y,t}function Oc(){sn=4,Ka||(Ae&4194048)!==Ae&&Dn.current!==null||(Er=!0),(Qa&134217727)===0&&(Fs&134217727)===0||Ke===null||$a(Ke,Ae,ri,!1)}function Ch(t,n,a){var s=ze;ze|=2;var l=Yx(),u=Wx();(Ke!==t||Ae!==n)&&(Uc=null,Dr(t,n)),n=!1;var g=sn;t:do try{if(He!==0&&be!==null){var b=be,I=si;switch(He){case 8:Rh(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var j=He;if(He=0,si=null,Ur(t,b,I,j),a&&Er){g=0;break t}break;default:j=He,He=0,si=null,Ur(t,b,I,j)}}yy(),g=sn;break}catch(it){kx(t,it)}while(!0);return n&&t.shellSuspendCounter++,fa=Rs=null,ze=s,bt.H=l,bt.A=u,be===null&&(Ke=null,Ae=0,Gl()),g}function yy(){for(;be!==null;)jx(be)}function My(t,n){var a=ze;ze|=2;var s=Yx(),l=Wx();Ke!==t||Ae!==n?(Uc=null,Dc=F()+500,Dr(t,n)):Er=Bi(t,n);t:do try{if(He!==0&&be!==null){n=be;var u=si;e:switch(He){case 1:He=0,si=null,Ur(t,n,u,1);break;case 2:case 9:if(Zm(u)){He=0,si=null,Zx(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),Zi(t)},u.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:Zm(u)?(He=0,si=null,Zx(n)):(He=0,si=null,Ur(t,n,u,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var b=be;if(g?Hg(g):b.stateNode.complete){He=0,si=null;var I=b.sibling;if(I!==null)be=I;else{var j=b.return;j!==null?(be=j,Pc(j)):be=null}break e}}He=0,si=null,Ur(t,n,u,5);break;case 6:He=0,si=null,Ur(t,n,u,6);break;case 8:Rh(),sn=6;break t;default:throw Error(r(462))}}by();break}catch(it){kx(t,it)}while(!0);return fa=Rs=null,bt.H=s,bt.A=l,ze=a,be!==null?0:(Ke=null,Ae=0,Gl(),sn)}function by(){for(;be!==null&&!Vt();)jx(be)}function jx(t){var n=ux(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Pc(t):be=n}function Zx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ix(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=ix(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Pf(n);var s=n;s===bn&&(Me?(Wl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Wl(s),Me=!0));default:hx(a,n),n=be=Bm(n,ga),n=ux(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Pc(t):be=n}function Ur(t,n,a,s){fa=Rs=null,Pf(n),xr=null,Lo=0;var l=n.return;try{if(uy(t,l,n,a,Ae)){sn=1,dc(t,xi(a,t.current)),be=null;return}}catch(u){if(l!==null)throw be=l,u;sn=1,dc(t,xi(a,t.current)),be=null;return}n.flags&32768?(Me||s===1?t=!0:Er||(Ae&536870912)!==0?t=!1:(Ka=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Kx(n,t)):Pc(n)}function Pc(t){var n=t;do{if((n.flags&32768)!==0){Kx(n,Ka);return}t=n.return;var a=py(n.alternate,n,ga);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);sn===0&&(sn=5)}function Kx(t,n){do{var a=my(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);sn=6,be=null}function Qx(t,n,a,s,l,u,g,b,I,j,it,xt){t.cancelPendingCommit=null;do zc();while(nn!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(be=Ke=null,Ae=0),Hs=n,Ui=t,ji=a,Ah=l,Hx=s,Ey(t,n,a,g,b,I,xt)}}function Ey(t,n,a,s,l,u,g){var b=n.lanes|n.childLanes;if(Th=b,b|=cf,Fu(t,a,b,s,l,u),Rr=null,(a&335544064)===a?(Cr=JS(t),s=10262):(Cr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Dy(Tt,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),yc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null,l=kt.p,kt.p=2,u=ze,ze|=4;try{xy(t,n,a)}finally{ze=u,kt.p=l,bt.T=s}}nn=1,yc?Ar=Ky(g,t.containerInfo,Cr,wh,Dh,Ay,Uh,Nh,Ty):(wh(),Dh(),Uh())}function Ty(t){if(nn!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function Ay(){nn===3&&(nn=0,Lx(Hs,Ui),nn=4)}function wh(){if(nn===1){nn=0;var t=Ui,n=Hs,a=ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=bt.T,bt.T=null;var l=kt.p;kt.p=2;var u=ze;ze|=4;try{qo=Ec=!1,Ux(n,t,a),a=kh;var g=Cm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&Rm(b.ownerDocument.documentElement,b)){if(I!==null&&af(b)){var j=I.start,it=I.end;if(it===void 0&&(it=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(it,b.value.length);else{var xt=b.ownerDocument||document,k=xt&&xt.defaultView||window;if(k.getSelection){var et=k.getSelection(),Ot=b.textContent.length,Wt=Math.min(I.start,Ot),xe=I.end===void 0?Wt:Math.min(I.end,Ot);!et.extend&&Wt>xe&&(g=xe,xe=Wt,Wt=g);var Y=Am(b,Wt),V=Am(b,xe);if(Y&&V&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==V.node||et.focusOffset!==V.offset)){var $=xt.createRange();$.setStart(Y.node,Y.offset),et.removeAllRanges(),Wt>xe?(et.addRange($),et.extend(V.node,V.offset)):($.setEnd(V.node,V.offset),et.addRange($))}}}}for(xt=[],et=b;et=et.parentNode;)et.nodeType===1&&xt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<xt.length;b++){var mt=xt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Fr=!!Xh,kh=Xh=null}finally{ze=u,kt.p=l,bt.T=s}}t.current=n,nn=2}}function Dh(){if(nn===2){nn=0;var t=Ui,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var s=kt.p;kt.p=2;var l=ze;ze|=4;try{Tx(t,n.alternate,n)}finally{ze=l,kt.p=s,bt.T=a}}nn=3}}function Uh(){if(nn===4||nn===3){nn=0;var t=Ar;Ar=null,le();var n=Ui,a=Hs,s=ji,l=Hx,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Hs=Ui=null,Jx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Ja=null),lt(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=bt.T,u=kt.p,kt.p=2,bt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];g(I.value,{componentStack:I.stack})}}finally{bt.T=a,kt.p=u}}if(l=Rr,g=Cr,Cr=null,l!==null&&(Rr=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&zc(),Zi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Nc?Zo++:(Zo=0,Nc=n):(Zo=0,Nc=null),Ko(0)}}function Jx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Do(n)))}function zc(){return Ar!==null&&(Ar.skipTransition(),Ar=null),wh(),Dh(),Uh(),Nh()}function Nh(){if(nn!==5)return!1;var t=Ui,n=Th;Th=0;var a=lt(ji),s=bt.T,l=kt.p;try{kt.p=32>a?32:a,bt.T=null,a=Ah,Ah=null;var u=Ui,g=ji;if(nn=0,Hs=Ui=null,ji=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,Ix(u.current),Ox(u,u.current,g,a),ze=b,Ko(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(De,u)}catch{}return!0}finally{kt.p=l,bt.T=s,Jx(t,n)}}function $x(t,n,a){n=xi(a,n),n=Zf(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(ys(t,2),Zi(t))}function Ge(t,n,a){if(t.tag===3)$x(t,t,a);else for(;n!==null;){if(n.tag===3){$x(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ja===null||!Ja.has(s))){t=xi(a,t),a=Z0(2),s=ka(n,a,2),s!==null&&(K0(a,s,n,t),ys(s,2),Zi(s));break}}n=n.return}}function Lh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new vy;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(bh=!0,l.add(a),t=Ry.bind(null,t,n,a),n.then(t,t))}function Ry(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>F()-wc)&&(ze&2)===0?Dr(t,0):Cc|=a,Tr===Ae&&(Tr=0)),Zi(t)}function tg(t,n){n===0&&(n=Cl()),t=Es(t,n),t!==null&&(ys(t,n),Zi(t))}function Cy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),tg(t,a)}function wy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),tg(t,a)}function Dy(t,n){return ie(t,n)}var Nr=null,Lr=null,Oh=!1,Ic=!1,Ph=!1,ts=0;function Zi(t){t!==Lr&&t.next===null&&(Lr===null?Nr=Lr=t:Lr=Lr.next=t),Ic=!0,Oh||(Oh=!0,Ny())}function Ko(t,n){if(!Ph&&Ic){Ph=!0;do for(var a=!1,s=Nr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,b=s.pingedLanes;u=(1<<31-Fn(42|t)+1)-1,u&=l&~(g&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,ag(s,u))}else u=Ae,u=Ss(s,s===Ke?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Bi(s,u)||(a=!0,ag(s,u));s=s.next}while(a);Ph=!1}}function Uy(){eg()}function eg(){Ic=Oh=!1;var t=0;ts!==0&&Xy()&&(t=ts);for(var n=F(),a=null,s=Nr;s!==null;){var l=s.next,u=ng(s,n);u===0?(s.next=null,a===null?Nr=l:a.next=l,l===null&&(Lr=a)):(a=s,(t!==0||(u&3)!==0)&&(Ic=!0)),s=l}nn!==0&&nn!==5||Ko(t),ts!==0&&(ts=0)}function ng(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Fn(u),b=1<<g,I=l[g];I===-1?((b&a)===0||(b&s)!==0)&&(l[g]=Rl(b,n)):I<=n&&(t.expiredLanes|=b),u&=~b}if(n=Ke,a=Ae,a=Ss(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ee(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Bi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ee(s),lt(a)){case 2:case 8:a=Lt;break;case 32:a=Tt;break;case 268435456:a=Yt;break;default:a=Tt}return s=ig.bind(null,t),a=ie(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ee(s),t.callbackPriority=2,t.callbackNode=null,2}function ig(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zc()&&t.callbackNode!==a)return null;var s=Ae;return s=Ss(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Vx(t,s,n),ng(t,F()),t.callbackNode!=null&&t.callbackNode===a?ig.bind(null,t):null)}function ag(t,n){if(zc())return null;Vx(t,n,!0)}function Ny(){qy(function(){(ze&6)!==0?ie(Nt,Uy):eg()})}function zh(){if(ts===0){var t=Ds;t===0&&(t=La,La<<=1,(La&261888)===0&&(La=256)),ts=t}return ts}function sg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ll(t)}function Ly(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=sg((l[It]||null).action),g=s.submitter;g&&(n=(n=g[It]||null)?sg(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var b=new Il("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ts!==0){var I=new FormData(l,g);kf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(b.preventDefault(),I=new FormData(l,g),kf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Ih=0;Ih<lf.length;Ih++){var Bh=lf[Ih],Oy=Bh.toLowerCase(),Py=Bh[0].toUpperCase()+Bh.slice(1);Ri(Oy,"on"+Py)}Ri(Um,"onAnimationEnd"),Ri(Nm,"onAnimationIteration"),Ri(Lm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(kS,"onTransitionRun"),Ri(qS,"onTransitionStart"),Ri(YS,"onTransitionCancel"),Ri(Om,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function rg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var b=s[g],I=b.instance,j=b.currentTarget;if(b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=j;try{u(l)}catch(it){Hl(it)}l.currentTarget=null,u=I}else for(g=0;g<s.length;g++){if(b=s[g],I=b.instance,j=b.currentTarget,b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=j;try{u(l)}catch(it){Hl(it)}l.currentTarget=null,u=I}}}}function Ee(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(og(n,t,2,!1),a.add(s))}function Fh(t,n,a){var s=0;n&&(s|=4),og(a,t,s,n)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function Hh(t){if(!t[Bc]){t[Bc]=!0,Pn.forEach(function(a){a!=="selectionchange"&&(zy.has(a)||Fh(a,!1,t),Fh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Bc]||(n[Bc]=!0,Fh("selectionchange",!1,n))}}function og(t,n,a,s){switch(Kg(n)){case 2:var l=CM;break;case 8:l=wM;break;default:l=rd}a=l.bind(null,n,a,t),l=void 0,!Wu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Gh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var b=s.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=we(b),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=u=g;continue t}b=b.parentNode}}s=s.return}om(function(){var j=u,it=qu(a),xt=[];t:{var k=Pm.get(t);if(k!==void 0){var et=Il,Ot=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":et=SS;break;case"focusin":Ot="focus",et=Qu;break;case"focusout":Ot="blur",et=Qu;break;case"beforeblur":case"afterblur":et=Qu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=lS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=TS;break;case Um:case Nm:case Lm:et=fS;break;case Om:et=RS;break;case"scroll":case"scrollend":et=rS;break;case"wheel":et=wS;break;case"copy":case"cut":case"paste":et=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=hm;break;case"submit":et=bS;break;case"toggle":case"beforetoggle":et=US}var Wt=(n&4)!==0,xe=!Wt&&(t==="scroll"||t==="scrollend"),Y=Wt?k!==null?k+"Capture":null:k;Wt=[];for(var V=j,$;V!==null;){var mt=V;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||Y===null||(mt=vo(V,Y),mt!=null&&Wt.push(Jo(V,mt,$))),xe)break;V=V.return}0<Wt.length&&(k=new et(k,Ot,null,a,it),xt.push({event:k,listeners:Wt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",et&&a!==ku&&(Ot=a.relatedTarget||a.fromElement)&&(we(Ot)||Ot[Ft]))break t;(k||et)&&(Ot=it.window===it?it:(et=it.ownerDocument)?et.defaultView||et.parentWindow:window,k?(et=a.relatedTarget||a.toElement,k=j,et=et?we(et):null,et!==null&&(xe=f(et),Wt=et.tag,et!==xe||Wt!==5&&Wt!==27&&Wt!==6)&&(et=null)):(k=null,et=j),k!==et&&(Wt=um,mt="onMouseLeave",Y="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=hm,mt="onPointerLeave",Y="onPointerEnter",V="pointer"),xe=k==null?Ot:Fe(k),$=et==null?Ot:Fe(et),Ot=new Wt(mt,V+"leave",k,a,it),Ot.target=xe,Ot.relatedTarget=$,mt=null,we(it)===j&&(Wt=new Wt(Y,V+"enter",et,a,it),Wt.target=$,Wt.relatedTarget=xe,mt=Wt),xe=mt,Wt=k&&et?N(k,et,Iy):null,k!==null&&lg(xt,Ot,k,Wt,!1),et!==null&&xe!==null&&lg(xt,xe,et,Wt,!0)))}t:{if(k=j?Fe(j):window,et=k.nodeName&&k.nodeName.toLowerCase(),et==="select"||et==="input"&&k.type==="file")var Xt=Sm;else if(_m(k))if(ym)Xt=GS;else{Xt=FS;var Re=BS}else et=k.nodeName,!et||et.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?j&&Xu(j.elementType)&&(Xt=Sm):Xt=HS;if(Xt&&(Xt=Xt(t,j))){vm(xt,Xt,a,it);break t}Re&&Re(t,k,j)}switch(Re=j?Fe(j):window,t){case"focusin":(_m(Re)||Re.contentEditable==="true")&&(or=Re,sf=j,Ro=null);break;case"focusout":Ro=sf=or=null;break;case"mousedown":rf=!0;break;case"contextmenu":case"mouseup":case"dragend":rf=!1,wm(xt,a,it);break;case"selectionchange":if(XS)break;case"keydown":case"keyup":wm(xt,a,it)}var Qt;if($u)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else rr?xm(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(dm&&a.locale!=="ko"&&(rr||se!=="onCompositionStart"?se==="onCompositionEnd"&&rr&&(Qt=lm()):(Pa=it,ju="value"in Pa?Pa.value:Pa.textContent,rr=!0)),Re=Fc(j,se),0<Re.length&&(se=new fm(se,t,null,a,it),xt.push({event:se,listeners:Re}),Qt?se.data=Qt:(Qt=gm(a),Qt!==null&&(se.data=Qt)))),(Qt=LS?OS(t,a):PS(t,a))&&(se=Fc(j,"onBeforeInput"),0<se.length&&(Re=new fm("onBeforeInput","beforeinput",null,a,it),xt.push({event:Re,listeners:se}),Re.data=Qt)),Ly(xt,t,j,a,it)}rg(xt,n)})}function Jo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=vo(t,a),l!=null&&s.unshift(Jo(t,l,u)),l=vo(t,n),l!=null&&s.push(Jo(t,l,u))),t.tag===3)return s;t=t.return}return[]}function Iy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function lg(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var b=a,I=b.alternate,j=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||j===null||(I=j,l?(j=vo(a,u),j!=null&&g.unshift(Jo(a,j,I))):l||(j=vo(a,u),j!=null&&g.push(Jo(a,j,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var By=/\r\n?/g,Fy=/\u0000|\uFFFD/g;function cg(t){return(typeof t=="string"?t:""+t).replace(By,`
`).replace(Fy,"")}function ug(t,n){return n=cg(n),cg(t)===n}function Ve(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ir(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ir(t,""+s);else return;break;case"className":Nl(t,"class",s);break;case"tabIndex":Nl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(t,a,s);break;case"style":sm(t,s,u);return;case"data":if(n!=="object"){Nl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ll(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ll(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ll(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Ul(t,"popover",s);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ul(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=aS.get(a)||a,Ul(t,a,s);else return}_e=!0}function Vh(t,n,a,s,l,u){switch(a){case"style":sm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ir(t,s);else if(typeof s=="number"||typeof s=="bigint")ir(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Oa.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}_e=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ul(t,a,s)}return}_e=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,u,g,a,null)}}l&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var b=u=g=l=null,I=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var it=a[s];if(it!=null)switch(s){case"name":l=it;break;case"type":g=it;break;case"checked":I=it;break;case"defaultChecked":j=it;break;case"value":u=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Ve(t,n,s,it,a,null)}}em(t,u,b,I,j,g,l,!1);return;case"select":Ee("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":g=b;break;case"multiple":s=b;default:Ve(t,n,l,b,a,null)}n=u,a=g,t.multiple=!!s,n!=null?nr(t,!!s,n,!1):a!=null&&nr(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":s=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ve(t,n,g,b,a,null)}im(t,s,l,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ve(t,n,I,s,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<Qo.length;s++)Ee(Qo[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,j,s,a,null)}return;default:if(Xu(n)){for(it in a)a.hasOwnProperty(it)&&(s=a[it],s!==void 0&&Vh(t,n,it,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ve(t,n,b,s,a,null))}var Hy={};function Gy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,b=null,I=null,j=null,it=null;for(et in a){var xt=a[et];if(a.hasOwnProperty(et)&&xt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":I=xt;default:s.hasOwnProperty(et)||Ve(t,n,et,null,s,xt)}}for(var k in s){var et=s[k];if(xt=a[k],s.hasOwnProperty(k)&&(et!=null||xt!=null))switch(k){case"type":et!==xt&&(_e=!0),u=et;break;case"name":et!==xt&&(_e=!0),l=et;break;case"checked":et!==xt&&(_e=!0),j=et;break;case"defaultChecked":et!==xt&&(_e=!0),it=et;break;case"value":et!==xt&&(_e=!0),g=et;break;case"defaultValue":et!==xt&&(_e=!0),b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==xt&&Ve(t,n,k,et,s,xt)}}Gu(t,g,b,I,j,it,u,l);return;case"select":et=g=b=k=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":et=I;default:s.hasOwnProperty(u)||Ve(t,n,u,null,s,I)}for(l in s)if(u=s[l],I=a[l],s.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(_e=!0),k=u;break;case"defaultValue":u!==I&&(_e=!0),b=u;break;case"multiple":u!==I&&(_e=!0),g=u;default:u!==I&&Ve(t,n,l,u,s,I)}n=b,a=g,s=et,k!=null?nr(t,!!a,k,!1):!!s!=!!a&&(n!=null?nr(t,!!a,n,!0):nr(t,!!a,a?[]:"",!1));return;case"textarea":et=k=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(_e=!0),k=l;break;case"defaultValue":l!==u&&(_e=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Ve(t,n,g,l,s,u)}nm(t,k,et);return;case"option":for(var Ot in a)k=a[Ot],a.hasOwnProperty(Ot)&&k!=null&&!s.hasOwnProperty(Ot)&&(Ot==="selected"?t.selected=!1:Ve(t,n,Ot,null,s,k));for(I in s)k=s[I],et=a[I],s.hasOwnProperty(I)&&k!==et&&(k!=null||et!=null)&&(I==="selected"?(k!==et&&(_e=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol"):Ve(t,n,I,k,s,et));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)k=a[Wt],a.hasOwnProperty(Wt)&&k!=null&&!s.hasOwnProperty(Wt)&&Ve(t,n,Wt,null,s,k);for(j in s)if(k=s[j],et=a[j],s.hasOwnProperty(j)&&k!==et&&(k!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ve(t,n,j,k,s,et)}return;default:if(Xu(n)){for(var xe in a)k=a[xe],a.hasOwnProperty(xe)&&k!==void 0&&!s.hasOwnProperty(xe)&&Vh(t,n,xe,void 0,s,k);for(it in s)k=s[it],et=a[it],!s.hasOwnProperty(it)||k===et||k===void 0&&et===void 0||Vh(t,n,it,k,s,et);return}}for(var Y in a)k=a[Y],a.hasOwnProperty(Y)&&k!=null&&!s.hasOwnProperty(Y)&&Ve(t,n,Y,null,s,k);for(xt in s)k=s[xt],et=a[xt],!s.hasOwnProperty(xt)||k===et||k==null&&et==null||Ve(t,n,xt,k,s,et)}function fg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Vy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,b=l.duration;if(u&&b&&fg(g)){for(g=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],j=I.startTime;if(j>b)break;var it=I.transferSize,xt=I.initiatorType;it&&fg(xt)&&(I=I.responseEnd,g+=it*(I<b?1:(b-j)/(I-j)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xh=null,kh=null;function $o(t){return t.nodeType===9?t:t.ownerDocument}function hg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function dg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function pg(t,n,a,s){return a=$o(a).createElement(t),a[wt]=s,a[It]=n,Ln(a,t,n),Le(a),a}function qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function Xy(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var Wh=typeof setTimeout=="function"?setTimeout:void 0,ky=typeof clearTimeout=="function"?clearTimeout:void 0,mg=typeof Promise=="function"?Promise:void 0,xg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Wh,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof mg<"u"?function(t){return mg.resolve(null).then(t).catch(Yy)}:Wh;function Yy(t){setTimeout(function(){throw t})}function es(t){return t==="head"}function gg(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Hr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ed(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ed(a);for(var u=a.firstChild;u;){var g=u.nextSibling,b=u.nodeName;u[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&ed(t.ownerDocument.body);a=l}while(a);Hr(n)}function _g(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function vg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Sg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Wy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function jh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Wy(n,a,t)}function jy(t){return t.documentElement.clientHeight}function Zy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Ky(t,n,a,s,l,u,g,b,I){var j=n.nodeType===9?n:n.ownerDocument;try{var it=j.startViewTransition({update:function(){var k=j.defaultView,et=k.navigation&&k.navigation.transition,Ot=j.fonts.status;s();var Wt=[];if(Ot==="loaded"&&(jy(j),j.fonts.status==="loading"&&Wt.push(j.fonts.ready)),Ot=Wt.length,t!==null)for(var xe=t.suspenseyImages,Y=0,V=0;V<xe.length;V++){var $=xe[V];if(!$.complete){var mt=$.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<k.innerHeight&&mt.left<k.innerWidth){if(Y+=Gg($),Y>Vc){Wt.length=Ot;break}$=new Promise(Zy.bind($)),Wt.push($)}}}if(0<Wt.length)return k=Promise.race([Promise.all(Wt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,k]):k).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:a});j.__reactViewTransition=it;var xt=[];return it.ready.then(function(){for(var k=j.documentElement.getAnimations({subtree:!0}),et=0;et<k.length;et++){var Ot=k[et],Wt=Ot.effect,xe=Wt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){xt.push(Ot),Ot=Wt.getKeyframes();for(var Y=xe=void 0,V=!0,$=0;$<Ot.length;$++){var mt=Ot[$],Xt=mt.width;if(xe===void 0)xe=Xt;else if(xe!==Xt){V=!1;break}if(Xt=mt.height,Y===void 0)Y=Xt;else if(Y!==Xt){V=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}V&&xe!==void 0&&Y!==void 0&&(Wt.setKeyframes(Ot),V=getComputedStyle(Wt.target,Wt.pseudoElement),V.width!==xe||V.height!==Y)&&(V=Ot[0],V.width=xe,V.height=Y,V=Ot[Ot.length-1],V.width=xe,V.height=Y,Wt.setKeyframes(Ot))}}g()},function(k){j.__reactViewTransition===it&&(j.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&I(k)}finally{s(),l(),g()}}),it.finished.finally(function(){for(var k=0;k<xt.length;k++)xt[k].cancel();j.__reactViewTransition===it&&(j.__reactViewTransition=null),b()}),it}catch{return s(),l(),g(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function yg(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(bg(u,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Or(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),p(this._fragmentFiber.child,!1,Qy,t,b,s)}this._eventListeners=u}};function Qy(t,n,a,s){return y(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=bg(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=Or(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Jy,t,a,l),s.splice(n,1),u!==null&&u()}};function Jy(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function Or(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Mg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function bg(t,n,a,s){if(t.length===0)return-1;s=Mg(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&Mg(u.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,Or(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Eg,t,void 0,void 0)};function Eg(t,n){return t.tag===6?!1:(t=y(t),uM(t,n))}li.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Zh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Eg(n[a],t);a--);};function Zh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=$o(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,$y,t,void 0,void 0))};function $y(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,tM,t,void 0,void 0)};function tM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,eM,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var s=Ni[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ni[n++]=s}Ni.length=n}};function eM(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],Kh=!1;function nM(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),Kh||(Kh=!0,fM(function(){Kh=!1;var s=Ni;Ni=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}li.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,iM,t,void 0,void 0),t};function iM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Zh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||aM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function aM(t,n,a,s,l){var u=we(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=N(a,u,P),n===null?n=!1:(p(n,!0,U,u,a),u=v,v=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=N(s,u,P),n===null?n=!1:(p(n,!0,D,u,s),u=v,L=v=null,n=u!==null)),n):!1}function Tg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,Zh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Tg(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Tg(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function sM(t,n){return t=y(t),Ag(t,n),!1}function Ag(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Rg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,b=0;b<Ni.length;b++){var I=Ni[b];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Ni[g++]=I)}Ni.length=g,u.observe(t)}),Ag(t,n))}function rM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?nM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function oM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function lM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Cg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function Jh(t){return t.data==="$?"||t.data==="$~"}function $h(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function cM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var td=null;function wg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Dg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function uM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function fM(t){xg(function(){xg(function(n){return t(n)})})}function Ug(t,n,a){switch(n=$o(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Ng(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ve(t,n,s,null,Hy,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),Ze(t)}function ed(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var Mi=new Map,Lg=new Set;function tl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=kt.d;kt.d={f:hM,r:dM,D:pM,C:mM,L:xM,m:gM,X:vM,S:_M,M:SM};function hM(){var t=_a.f(),n=Lc();return t||n}function dM(t){var n=Kt(t);n!==null&&n.tag===5&&n.type==="form"?P0(n):_a.r(t)}var Pr=typeof document>"u"?null:document;function Og(t,n,a){var s=Pr;if(s&&typeof n=="string"&&n){var l=pi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Lg.has(l)||(Lg.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Ln(n,"link",t),Le(n),s.head.appendChild(n)))}}function pM(t){_a.D(t),Og("dns-prefetch",t,null)}function mM(t,n){_a.C(t,n),Og("preconnect",t,n)}function xM(t,n,a){_a.L(t,n,a);var s=Pr;if(s&&t&&n){var l='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pi(a.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var u=l;switch(n){case"style":u=zr(t);break;case"script":u=Ir(t)}if(!(Mi.has(u)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(el(u))||n==="script"&&s.querySelector(nl(u))))){var g=s.createElement("link");Ln(g,"link",t),n==="style"&&(g[je]=!0,g.onload=g.onerror=function(){aa(g)}),Le(g),s.head.appendChild(g)}}}function gM(t,n){_a.m(t,n);var a=Pr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ir(t)}if(!Mi.has(u)&&(t=z({rel:"modulepreload",href:t},n),Mi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(u)))return}s=a.createElement("link"),Ln(s,"link",t),Le(s),a.head.appendChild(s)}}}function _M(t,n,a){_a.S(t,n,a);var s=Pr;if(s&&t){var l=ye(s).hoistableStyles,u=zr(t);n=n||"default";var g=l.get(u);if(!g){var b={loading:0,preload:null};if(g=s.querySelector(el(u)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(u))&&nd(t,a);var I=g=s.createElement("link");Le(I),Ln(I,"link",t),I._p=new Promise(function(j,it){I.onload=j,I.onerror=it}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Hc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(u,g)}}}function vM(t,n){_a.X(t,n);var a=Pr;if(a&&t){var s=ye(a).hoistableScripts,l=Ir(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0},n),(n=Mi.get(l))&&id(t,n),u=a.createElement("script"),Le(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function SM(t,n){_a.M(t,n);var a=Pr;if(a&&t){var s=ye(a).hoistableScripts,l=Ir(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0,type:"module"},n),(n=Mi.get(l))&&id(t,n),u=a.createElement("script"),Le(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Pg(t,n,a,s){var l=(l=jt.current)?tl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zr(a.href),n=ye(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zr(a.href);var u=ye(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(el(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Mi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,u)),yM(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ir(a),n=ye(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function zr(t){return'href="'+pi(t)+'"'}function el(t){return'link[rel="stylesheet"]['+t+"]"}function zg(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function yM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=aa.bind(null,n),Ln(n,"link",a),Le(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ir(t){return'[src="'+pi(t)+'"]'}function nl(t){return"script[async]"+t}function Ig(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Le(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Le(s),Ln(s,"style",l),Hc(s,a.precedence,t),n.instance=s;case"stylesheet":l=zr(a.href);var u=t.querySelector(el(l));if(u)return n.state.loading|=4,n.instance=u,Le(u),u;s=zg(a),(l=Mi.get(l))&&nd(s,l),u=(t.ownerDocument||t).createElement("link"),Le(u);var g=u;return g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(u,"link",s),n.state.loading|=4,Hc(u,a.precedence,t),n.instance=u;case"script":return u=Ir(a.src),(l=t.querySelector(nl(u)))?(n.instance=l,Le(l),l):(s=a,(l=Mi.get(u))&&(s=z({},a),id(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Ln(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Hc(s,a.precedence,t));return n.instance}function Hc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var b=s[g];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Gc=null;function Bg(t,n,a){if(Gc===null){var s=new Map,l=Gc=new Map;l.set(a,s)}else l=Gc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[Ue]||u[wt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var b=s.get(g);b?b.push(u):s.set(g,[u])}}return s}function ad(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function MM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Fg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Hg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Gg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Gg(n),t.suspenseyImages.push(n)),t=TM.bind(t),n.decode().then(t,t))}function bM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=zr(s.href),u=n.querySelector(el(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Le(u);return}u=n.ownerDocument||n,s=zg(s),(l=Mi.get(l))&&nd(s,l),u=u.createElement("link"),Le(u);var g=u;g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),Ln(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vc=0;function EM(t,n){return t.stylesheets&&t.count===0&&kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Vc===0&&(Vc=62500*Vy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Vc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Xg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)kc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function il(){this.count--,Xg(this)}function TM(){this.imgCount--,Xg(this)}var Xc=null;function kc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xc=new Map,n.forEach(AM,t),Xc=null,il.call(t))}function AM(t,n){if(!(n.state.loading&4)){var a=Xc.get(t);if(a)var s=a.get(null);else{a=new Map,Xc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=il.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Br={$$typeof:ft,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function RM(t,n,a,s,l,u,g,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=go(0),this.hiddenUpdates=go(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function kg(t,n,a,s,l,u,g,b,I,j,it,xt){return t=new RM(t,n,a,g,I,j,it,xt,b),n=1,u===!0&&(n|=24),u=Wn(3,null,null,n),t.current=u,u.stateNode=t,n=vf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},bf(u),t}function qg(t){return t?(t=ur,t):ur}function Yg(t,n,a,s,l,u){l=qg(l),s.context===null?s.context=l:s.pendingContext=l,s=Xa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=ka(t,s,n),a!==null&&(Qn(a,t,n),Oo(a,t,n))}function Wg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sd(t,n){Wg(t,n),(t=t.alternate)&&Wg(t,n)}function jg(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&Qn(n,t,67108864),sd(t,67108864)}}function Zg(t){if(t.tag===13||t.tag===31){var n=oi();n=K(n);var a=Es(t,n);a!==null&&Qn(a,t,n),sd(t,n)}}var Fr=!0;function CM(t,n,a,s){var l=bt.T;bt.T=null;var u=kt.p;try{kt.p=2,rd(t,n,a,s)}finally{kt.p=u,bt.T=l}}function wM(t,n,a,s){var l=bt.T;bt.T=null;var u=kt.p;try{kt.p=8,rd(t,n,a,s)}finally{kt.p=u,bt.T=l}}function rd(t,n,a,s){if(Fr){var l=od(s);if(l===null)Gh(t,n,s,qc,a),Qg(t,s);else if(UM(l,t,n,a,s))s.stopPropagation();else if(Qg(t,s),n&4&&-1<DM.indexOf(t)){for(;l!==null;){var u=Kt(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=di(u.pendingLanes);if(g!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var I=1<<31-Fn(g);b.entanglements[1]|=I,g&=~I}Zi(u),(ze&6)===0&&(Dc=F()+500,Ko(0))}}break;case 31:case 13:b=Es(u,2),b!==null&&Qn(b,u,2),Lc(),sd(u,2)}if(u=od(s),u===null&&Gh(t,n,s,qc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Gh(t,n,s,null,a)}}function od(t){return t=qu(t),ld(t)}var qc=null;function ld(t){if(qc=null,t=we(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qc=t,null}function Kg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case Nt:return 2;case Lt:return 8;case Tt:case St:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var cd=!1,ns=null,is=null,as=null,al=new Map,sl=new Map,ss=[],DM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qg(t,n){switch(t){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":as=null;break;case"pointerover":case"pointerout":al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(n.pointerId)}}function rl(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Kt(n),n!==null&&jg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function UM(t,n,a,s,l){switch(n){case"focusin":return ns=rl(ns,t,n,a,s,l),!0;case"dragenter":return is=rl(is,t,n,a,s,l),!0;case"mouseover":return as=rl(as,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return al.set(u,rl(al.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,sl.set(u,rl(sl.get(u)||null,t,n,a,s,l)),!0}return!1}function Jg(t){var n=we(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Q(t.priority,function(){Zg(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Q(t.priority,function(){Zg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=od(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);ku=s,a.target.dispatchEvent(s),ku=null}else return n=Kt(a),n!==null&&jg(n),t.blockedOn=a,!1;n.shift()}return!0}function $g(t,n,a){Yc(t)&&a.delete(n)}function NM(){cd=!1,ns!==null&&Yc(ns)&&(ns=null),is!==null&&Yc(is)&&(is=null),as!==null&&Yc(as)&&(as=null),al.forEach($g),sl.forEach($g)}function Wc(t,n){t.blockedOn===n&&(t.blockedOn=null,cd||(cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,NM)))}var jc=null;function t_(t){jc!==t&&(jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jc===t&&(jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ld(s||a)===null)continue;break}var u=Kt(a);u!==null&&(t.splice(n,3),n-=3,kf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Hr(t){function n(I){return Wc(I,t)}ns!==null&&Wc(ns,t),is!==null&&Wc(is,t),as!==null&&Wc(as,t),al.forEach(n),sl.forEach(n);for(var a=0;a<ss.length;a++){var s=ss[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ss.length&&(a=ss[0],a.blockedOn===null);)Jg(a),a.blockedOn===null&&ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[It]||null;if(typeof u=="function")g||t_(a);else if(g){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[It]||null)b=g.formAction;else if(ld(l)!==null)continue}else b=g.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),t_(a)}}}function e_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ud(t){this._internalRoot=t}Zc.prototype.render=ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Yg(a,s,t,n,null,null)},Zc.prototype.unmount=ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Yg(t.current,2,null,t,null,null),Lc(),n[Ft]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var n=ut();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ss.length&&n!==0&&n<ss[a].priority;a++);ss.splice(a,0,t),a===0&&Jg(t)}};var n_=e.version;if(n_!=="19.3.1")throw Error(r(527,n_,"19.3.1"));kt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var LM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kc.isDisabled&&Kc.supportsFiber)try{De=Kc.inject(LM),tn=Kc}catch{}}return ol.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=q0,u=Y0,g=W0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=kg(t,1,!1,null,null,a,s,null,l,u,g,e_),t[Ft]=n.current,Hh(t),new ud(n)},ol.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=q0,g=Y0,b=W0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=kg(t,1,!0,n,a??null,s,l,I,u,g,b,e_),n.context=qg(null),a=n.current,s=oi(),s=K(s),l=Xa(s),l.callback=null,ka(a,l,s),a=s,n.current.lanes=a,ys(n,a),Zi(n),t[Ft]=n.current,Hh(t),new Zc(n)},ol.version="19.3.1",ol}var u_;function VM(){if(u_)return hd.exports;u_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hd.exports=GM(),hd.exports}var XM=VM();const f_=o=>{let e;const i=new Set,r=(m,_)=>{const p=typeof m=="function"?m(e):m;if(!Object.is(p,e)){const S=e;e=_??(typeof p!="object"||p===null)?p:Object.assign({},e,p),i.forEach(M=>M(e,S))}},c=()=>e,d={setState:r,getState:c,getInitialState:()=>x,subscribe:m=>(i.add(m),()=>i.delete(m))},x=e=o(r,c,d);return d},kM=(o=>o?f_(o):f_),qM=o=>o;function YM(o,e=qM){const i=rt.useSyncExternalStore(o.subscribe,rt.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return rt.useDebugValue(i),i}const h_=o=>{const e=kM(o),i=r=>YM(e,r);return Object.assign(i,e),i},WM=(o=>o?h_(o):h_),no=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),jM={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...no("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...no("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...no("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},vv="jkai020.studio.v1";function ZM(){try{const o=JSON.parse(localStorage.getItem(vv)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone(jM)}const KM=WM(o=>({project:ZM(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(vv,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Fp="181",io={ROTATE:0,DOLLY:1,PAN:2},eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},QM=0,d_=1,JM=2,Sv=1,$M=2,Ta=3,gs=0,ti=1,Aa=2,wa=0,ao=1,p_=2,m_=3,x_=4,tb=5,Zs=100,eb=101,nb=102,ib=103,ab=104,sb=200,rb=201,ob=202,lb=203,jd=204,Zd=205,cb=206,ub=207,fb=208,hb=209,db=210,pb=211,mb=212,xb=213,gb=214,Kd=0,Qd=1,Jd=2,ro=3,$d=4,tp=5,ep=6,np=7,yv=0,_b=1,vb=2,xs=0,Sb=1,yb=2,Mb=3,bb=4,Eb=5,Tb=6,Ab=7,Mv=300,oo=301,lo=302,ip=303,ap=304,Pu=306,sp=1e3,Ra=1001,rp=1002,fi=1003,Rb=1004,Qc=1005,Ai=1006,xd=1007,Qs=1008,ea=1009,bv=1010,Ev=1011,gl=1012,Hp=1013,Js=1014,Ca=1015,fo=1016,Gp=1017,Vp=1018,_l=1020,Tv=35902,Av=35899,Rv=1021,Cv=1022,Ii=1023,vl=1026,Sl=1027,wv=1028,Xp=1029,kp=1030,qp=1031,Yp=1033,yu=33776,Mu=33777,bu=33778,Eu=33779,op=35840,lp=35841,cp=35842,up=35843,fp=36196,hp=37492,dp=37496,pp=37808,mp=37809,xp=37810,gp=37811,_p=37812,vp=37813,Sp=37814,yp=37815,Mp=37816,bp=37817,Ep=37818,Tp=37819,Ap=37820,Rp=37821,Cp=36492,wp=36494,Dp=36495,Up=36283,Np=36284,Lp=36285,Op=36286,Cb=3200,wb=3201,Dv=0,Db=1,ps="",Ei="srgb",co="srgb-linear",Cu="linear",qe="srgb",Gr=7680,g_=519,Ub=512,Nb=513,Lb=514,Uv=515,Ob=516,Pb=517,zb=518,Ib=519,__=35044,v_="300 es",$i=2e3,wu=2001;function Nv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Bb(){const o=Du("canvas");return o.style.display="block",o}const S_={};function y_(...o){const e="THREE."+o.shift();console.log(e,...o)}function de(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function yl(...o){const e=o.join(" ");e in S_||(S_[e]=!0,de(...o))}function Fb(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class er{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=Math.PI/180,Pp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function Hb(o,e){return(o%e+e)%e}function gd(o,e,i){return(1-i)*o+i*e}function ll(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Gb={DEG2RAD:Tu};class pe{constructor(e=0,i=0){pe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $s{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let x=r[c+0],m=r[c+1],_=r[c+2],p=r[c+3],S=f[h+0],M=f[h+1],T=f[h+2],R=f[h+3];if(d<=0){e[i+0]=x,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=R;return}if(p!==R||x!==S||m!==M||_!==T){let y=x*S+m*M+_*T+p*R;y<0&&(S=-S,M=-M,T=-T,R=-R,y=-y);let v=1-d;if(y<.9995){const L=Math.acos(y),U=Math.sin(L);v=Math.sin(v*L)/U,d=Math.sin(d*L)/U,x=x*v+S*d,m=m*v+M*d,_=_*v+T*d,p=p*v+R*d}else{x=x*v+S*d,m=m*v+M*d,_=_*v+T*d,p=p*v+R*d;const L=1/Math.sqrt(x*x+m*m+_*_+p*p);x*=L,m*=L,_*=L,p*=L}}e[i]=x,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],x=r[c+1],m=r[c+2],_=r[c+3],p=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+_*p+x*M-m*S,e[i+1]=x*T+_*S+m*p-d*M,e[i+2]=m*T+_*M+d*S-x*p,e[i+3]=_*T-d*p-x*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,x=Math.sin,m=d(r/2),_=d(c/2),p=d(f/2),S=x(r/2),M=x(c/2),T=x(f/2);switch(h){case"XYZ":this._x=S*_*p+m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p-S*M*T;break;case"YXZ":this._x=S*_*p+m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p+S*M*T;break;case"ZXY":this._x=S*_*p-m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p-S*M*T;break;case"ZYX":this._x=S*_*p-m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p+S*M*T;break;case"YZX":this._x=S*_*p+m*M*T,this._y=m*M*p+S*_*T,this._z=m*_*T-S*M*p,this._w=m*_*p-S*M*T;break;case"XZY":this._x=S*_*p-m*M*T,this._y=m*M*p-S*_*T,this._z=m*_*T+S*M*p,this._w=m*_*p+S*M*T;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],x=i[9],m=i[2],_=i[6],p=i[10],S=r+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-x)*M,this._y=(f-m)*M,this._z=(h-c)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(_-x)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-m)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(x+_)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-c)/M,this._x=(f+m)/M,this._y=(x+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,x=i._y,m=i._z,_=i._w;return this._x=r*_+h*d+c*m-f*x,this._y=c*_+h*x+f*d-r*m,this._z=f*_+h*m+r*x-c*d,this._w=h*_-r*d-c*x-f*m,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,c=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,c=-c,f=-f,h=-h,d=-d);let x=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);x=Math.sin(x*m)/_,i=Math.sin(i*m)/_,this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this._onChangeCallback()}else this._x=this._x*x+r*i,this._y=this._y*x+c*i,this._z=this._z*x+f*i,this._w=this._w*x+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(M_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(M_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,x=e.w,m=2*(h*c-d*r),_=2*(d*i-f*c),p=2*(f*r-h*i);return this.x=i+x*m+h*p-d*_,this.y=r+x*_+d*m-f*p,this.z=c+x*p+f*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,x=i.z;return this.x=c*x-f*d,this.y=f*h-r*x,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _d=new at,M_=new $s;class ge{constructor(e,i,r,c,f,h,d,x,m){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,m)}set(e,i,r,c,f,h,d,x,m){const _=this.elements;return _[0]=e,_[1]=c,_[2]=d,_[3]=i,_[4]=f,_[5]=x,_[6]=r,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],x=r[6],m=r[1],_=r[4],p=r[7],S=r[2],M=r[5],T=r[8],R=c[0],y=c[3],v=c[6],L=c[1],U=c[4],D=c[7],P=c[2],N=c[5],z=c[8];return f[0]=h*R+d*L+x*P,f[3]=h*y+d*U+x*N,f[6]=h*v+d*D+x*z,f[1]=m*R+_*L+p*P,f[4]=m*y+_*U+p*N,f[7]=m*v+_*D+p*z,f[2]=S*R+M*L+T*P,f[5]=S*y+M*U+T*N,f[8]=S*v+M*D+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-r*f*_+r*d*x+c*f*m-c*h*x}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],m=e[7],_=e[8],p=_*h-d*m,S=d*x-_*f,M=m*f-h*x,T=i*p+r*S+c*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=p*R,e[1]=(c*m-_*r)*R,e[2]=(d*r-c*h)*R,e[3]=S*R,e[4]=(_*i-c*x)*R,e[5]=(c*f-d*i)*R,e[6]=M*R,e[7]=(r*x-m*i)*R,e[8]=(h*i-r*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const x=Math.cos(f),m=Math.sin(f);return this.set(r*x,r*m,-r*(x*h+m*d)+h+e,-c*m,c*x,-c*(-m*h+x*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(vd.makeScale(e,i)),this}rotate(e){return this.premultiply(vd.makeRotation(-e)),this}translate(e,i){return this.premultiply(vd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vd=new ge,b_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vb(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===qe&&(c.r=Da(c.r),c.g=Da(c.g),c.b=Da(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qe&&(c.r=so(c.r),c.g=so(c.g),c.b=so(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===ps?Cu:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return yl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return yl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[co]:{primaries:e,whitePoint:r,transfer:Cu,toXYZ:b_,fromXYZ:E_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:b_,fromXYZ:E_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),o}const Oe=Vb();function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vr;class Xb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Vr===void 0&&(Vr=Du("canvas")),Vr.width=e.width,Vr.height=e.height;const c=Vr.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),r=Vr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Du("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Da(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Da(i[r]/255)*255):i[r]=Da(i[r]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kb=0;class Wp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(Sd(c[h].image)):f.push(Sd(c[h]))}else f=Sd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function Sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Xb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let qb=0;const yd=new at;class qn extends er{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,r=Ra,c=Ra,f=Ai,h=Qs,d=Ii,x=ea,m=qn.DEFAULT_ANISOTROPY,_=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=Ml(),this.name="",this.source=new Wp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=x,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yd).x}get height(){return this.source.getSize(yd).y}get depth(){return this.source.getSize(yd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sp:e.x=e.x-Math.floor(e.x);break;case Ra:e.x=e.x<0?0:1;break;case rp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sp:e.y=e.y-Math.floor(e.y);break;case Ra:e.y=e.y<0?0:1;break;case rp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Mv;qn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,c=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const x=e.elements,m=x[0],_=x[4],p=x[8],S=x[1],M=x[5],T=x[9],R=x[2],y=x[6],v=x[10];if(Math.abs(_-S)<.01&&Math.abs(p-R)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(p+R)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,D=(M+1)/2,P=(v+1)/2,N=(_+S)/4,z=(p+R)/4,X=(T+y)/4;return U>D&&U>P?U<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(U),c=N/r,f=z/r):D>P?D<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),r=N/c,f=X/c):P<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(P),r=z/f,c=X/f),this.set(r,c,f,i),this}let L=Math.sqrt((y-T)*(y-T)+(p-R)*(p-R)+(S-_)*(S-_));return Math.abs(L)<.001&&(L=1),this.x=(y-T)/L,this.y=(p-R)/L,this.z=(S-_)/L,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yb extends er{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const c={width:e,height:i,depth:r.depth},f=new qn(c);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Wp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends Yb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Lv extends qn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wb extends qn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jc.copy(r.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),$c.subVectors(this.max,cl),Xr.subVectors(e.a,cl),kr.subVectors(e.b,cl),qr.subVectors(e.c,cl),os.subVectors(kr,Xr),ls.subVectors(qr,kr),Vs.subVectors(Xr,qr);let i=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Vs.z,Vs.y,os.z,0,-os.x,ls.z,0,-ls.x,Vs.z,0,-Vs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Vs.y,Vs.x,0];return!Md(i,Xr,kr,qr,$c)||(i=[1,0,0,0,1,0,0,0,1],!Md(i,Xr,kr,qr,$c))?!1:(tu.crossVectors(os,ls),i=[tu.x,tu.y,tu.z],Md(i,Xr,kr,qr,$c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const va=[new at,new at,new at,new at,new at,new at,new at,new at],Li=new at,Jc=new bl,Xr=new at,kr=new at,qr=new at,os=new at,ls=new at,Vs=new at,cl=new at,$c=new at,tu=new at,Xs=new at;function Md(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){Xs.fromArray(o,f);const d=c.x*Math.abs(Xs.x)+c.y*Math.abs(Xs.y)+c.z*Math.abs(Xs.z),x=e.dot(Xs),m=i.dot(Xs),_=r.dot(Xs);if(Math.max(-Math.max(x,m,_),Math.min(x,m,_))>d)return!1}return!0}const jb=new bl,ul=new at,bd=new at;class zu{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):jb.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(ul,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(bd)),this.expandByPoint(ul.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Sa=new at,Ed=new at,eu=new at,cs=new at,Td=new at,nu=new at,Ad=new at;class jp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Ed.copy(e).add(i).multiplyScalar(.5),eu.copy(i).sub(e).normalize(),cs.copy(this.origin).sub(Ed);const f=e.distanceTo(i)*.5,h=-this.direction.dot(eu),d=cs.dot(this.direction),x=-cs.dot(eu),m=cs.lengthSq(),_=Math.abs(1-h*h);let p,S,M,T;if(_>0)if(p=h*x-d,S=h*d-x,T=f*_,p>=0)if(S>=-T)if(S<=T){const R=1/_;p*=R,S*=R,M=p*(p+h*S+2*d)+S*(h*p+S+2*x)+m}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*x)+m;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*x)+m;else S<=-T?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-x),f),M=-p*p+S*(S+2*x)+m):S<=T?(p=0,S=Math.min(Math.max(-f,-x),f),M=S*(S+2*x)+m):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-x),f),M=-p*p+S*(S+2*x)+m);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*x)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(Ed).addScaledVector(eu,S),M}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const r=Sa.dot(this.direction),c=Sa.dot(Sa)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,x=r+h;return x<0?null:d<0?this.at(x,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,x;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,c=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,c=(e.min.x-S.x)*m),_>=0?(f=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(f=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),p>=0?(d=(e.min.z-S.z)*p,x=(e.max.z-S.z)*p):(d=(e.max.z-S.z)*p,x=(e.min.z-S.z)*p),r>x||d>c)||((d>r||r!==r)&&(r=d),(x<c||c!==c)&&(c=x),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,r,c,f){Td.subVectors(i,e),nu.subVectors(r,e),Ad.crossVectors(Td,nu);let h=this.direction.dot(Ad),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cs.subVectors(this.origin,e);const x=d*this.direction.dot(nu.crossVectors(cs,nu));if(x<0)return null;const m=d*this.direction.dot(Td.cross(cs));if(m<0||x+m>h)return null;const _=-d*cs.dot(Ad);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,c,f,h,d,x,m,_,p,S,M,T,R,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,x,m,_,p,S,M,T,R,y)}set(e,i,r,c,f,h,d,x,m,_,p,S,M,T,R,y){const v=this.elements;return v[0]=e,v[4]=i,v[8]=r,v[12]=c,v[1]=f,v[5]=h,v[9]=d,v[13]=x,v[2]=m,v[6]=_,v[10]=p,v[14]=S,v[3]=M,v[7]=T,v[11]=R,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/Yr.setFromMatrixColumn(e,0).length(),f=1/Yr.setFromMatrixColumn(e,1).length(),h=1/Yr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),x=Math.cos(c),m=Math.sin(c),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const S=h*_,M=h*p,T=d*_,R=d*p;i[0]=x*_,i[4]=-x*p,i[8]=m,i[1]=M+T*m,i[5]=S-R*m,i[9]=-d*x,i[2]=R-S*m,i[6]=T+M*m,i[10]=h*x}else if(e.order==="YXZ"){const S=x*_,M=x*p,T=m*_,R=m*p;i[0]=S+R*d,i[4]=T*d-M,i[8]=h*m,i[1]=h*p,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=R+S*d,i[10]=h*x}else if(e.order==="ZXY"){const S=x*_,M=x*p,T=m*_,R=m*p;i[0]=S-R*d,i[4]=-h*p,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=R-S*d,i[2]=-h*m,i[6]=d,i[10]=h*x}else if(e.order==="ZYX"){const S=h*_,M=h*p,T=d*_,R=d*p;i[0]=x*_,i[4]=T*m-M,i[8]=S*m+R,i[1]=x*p,i[5]=R*m+S,i[9]=M*m-T,i[2]=-m,i[6]=d*x,i[10]=h*x}else if(e.order==="YZX"){const S=h*x,M=h*m,T=d*x,R=d*m;i[0]=x*_,i[4]=R-S*p,i[8]=T*p+M,i[1]=p,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=M*p+T,i[10]=S-R*p}else if(e.order==="XZY"){const S=h*x,M=h*m,T=d*x,R=d*m;i[0]=x*_,i[4]=-p,i[8]=m*_,i[1]=S*p+R,i[5]=h*_,i[9]=M*p-T,i[2]=T*p-M,i[6]=d*_,i[10]=R*p+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zb,e,Kb)}lookAt(e,i,r){const c=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),us.crossVectors(r,ci),us.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),us.crossVectors(r,ci)),us.normalize(),iu.crossVectors(ci,us),c[0]=us.x,c[4]=iu.x,c[8]=ci.x,c[1]=us.y,c[5]=iu.y,c[9]=ci.y,c[2]=us.z,c[6]=iu.z,c[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],x=r[8],m=r[12],_=r[1],p=r[5],S=r[9],M=r[13],T=r[2],R=r[6],y=r[10],v=r[14],L=r[3],U=r[7],D=r[11],P=r[15],N=c[0],z=c[4],X=c[8],w=c[12],A=c[1],G=c[5],Z=c[9],st=c[13],pt=c[2],ft=c[6],q=c[10],ot=c[14],J=c[3],vt=c[7],_t=c[11],ht=c[15];return f[0]=h*N+d*A+x*pt+m*J,f[4]=h*z+d*G+x*ft+m*vt,f[8]=h*X+d*Z+x*q+m*_t,f[12]=h*w+d*st+x*ot+m*ht,f[1]=_*N+p*A+S*pt+M*J,f[5]=_*z+p*G+S*ft+M*vt,f[9]=_*X+p*Z+S*q+M*_t,f[13]=_*w+p*st+S*ot+M*ht,f[2]=T*N+R*A+y*pt+v*J,f[6]=T*z+R*G+y*ft+v*vt,f[10]=T*X+R*Z+y*q+v*_t,f[14]=T*w+R*st+y*ot+v*ht,f[3]=L*N+U*A+D*pt+P*J,f[7]=L*z+U*G+D*ft+P*vt,f[11]=L*X+U*Z+D*q+P*_t,f[15]=L*w+U*st+D*ot+P*ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],x=e[9],m=e[13],_=e[2],p=e[6],S=e[10],M=e[14],T=e[3],R=e[7],y=e[11],v=e[15];return T*(+f*x*p-c*m*p-f*d*S+r*m*S+c*d*M-r*x*M)+R*(+i*x*M-i*m*S+f*h*S-c*h*M+c*m*_-f*x*_)+y*(+i*m*p-i*d*M-f*h*p+r*h*M+f*d*_-r*m*_)+v*(-c*d*_-i*x*p+i*d*S+c*h*p-r*h*S+r*x*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],x=e[6],m=e[7],_=e[8],p=e[9],S=e[10],M=e[11],T=e[12],R=e[13],y=e[14],v=e[15],L=p*y*m-R*S*m+R*x*M-d*y*M-p*x*v+d*S*v,U=T*S*m-_*y*m-T*x*M+h*y*M+_*x*v-h*S*v,D=_*R*m-T*p*m+T*d*M-h*R*M-_*d*v+h*p*v,P=T*p*x-_*R*x-T*d*S+h*R*S+_*d*y-h*p*y,N=i*L+r*U+c*D+f*P;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return e[0]=L*z,e[1]=(R*S*f-p*y*f-R*c*M+r*y*M+p*c*v-r*S*v)*z,e[2]=(d*y*f-R*x*f+R*c*m-r*y*m-d*c*v+r*x*v)*z,e[3]=(p*x*f-d*S*f-p*c*m+r*S*m+d*c*M-r*x*M)*z,e[4]=U*z,e[5]=(_*y*f-T*S*f+T*c*M-i*y*M-_*c*v+i*S*v)*z,e[6]=(T*x*f-h*y*f-T*c*m+i*y*m+h*c*v-i*x*v)*z,e[7]=(h*S*f-_*x*f+_*c*m-i*S*m-h*c*M+i*x*M)*z,e[8]=D*z,e[9]=(T*p*f-_*R*f-T*r*M+i*R*M+_*r*v-i*p*v)*z,e[10]=(h*R*f-T*d*f+T*r*m-i*R*m-h*r*v+i*d*v)*z,e[11]=(_*d*f-h*p*f-_*r*m+i*p*m+h*r*M-i*d*M)*z,e[12]=P*z,e[13]=(_*R*c-T*p*c+T*r*S-i*R*S-_*r*y+i*p*y)*z,e[14]=(T*d*c-h*R*c-T*r*x+i*R*x+h*r*y-i*d*y)*z,e[15]=(h*p*c-_*d*c+_*r*x-i*p*x-h*r*S+i*d*S)*z,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,x=e.z,m=f*h,_=f*d;return this.set(m*h+r,m*d-c*x,m*x+c*d,0,m*d+c*x,_*d+r,_*x-c*h,0,m*x-c*d,_*x+c*h,f*x*x+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,x=i._w,m=f+f,_=h+h,p=d+d,S=f*m,M=f*_,T=f*p,R=h*_,y=h*p,v=d*p,L=x*m,U=x*_,D=x*p,P=r.x,N=r.y,z=r.z;return c[0]=(1-(R+v))*P,c[1]=(M+D)*P,c[2]=(T-U)*P,c[3]=0,c[4]=(M-D)*N,c[5]=(1-(S+v))*N,c[6]=(y+L)*N,c[7]=0,c[8]=(T+U)*z,c[9]=(y-L)*z,c[10]=(1-(S+R))*z,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=Yr.set(c[0],c[1],c[2]).length();const h=Yr.set(c[4],c[5],c[6]).length(),d=Yr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Oi.copy(this);const m=1/f,_=1/h,p=1/d;return Oi.elements[0]*=m,Oi.elements[1]*=m,Oi.elements[2]*=m,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=p,Oi.elements[9]*=p,Oi.elements[10]*=p,i.setFromRotationMatrix(Oi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=$i,x=!1){const m=this.elements,_=2*f/(i-e),p=2*f/(r-c),S=(i+e)/(i-e),M=(r+c)/(r-c);let T,R;if(x)T=f/(h-f),R=h*f/(h-f);else if(d===$i)T=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===wu)T=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=$i,x=!1){const m=this.elements,_=2/(i-e),p=2/(r-c),S=-(i+e)/(i-e),M=-(r+c)/(r-c);let T,R;if(x)T=1/(h-f),R=h/(h-f);else if(d===$i)T=-2/(h-f),R=-(h+f)/(h-f);else if(d===wu)T=-1/(h-f),R=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Yr=new at,Oi=new on,Zb=new at(0,0,0),Kb=new at(1,1,1),us=new at,iu=new at,ci=new at,T_=new on,A_=new $s;class na{constructor(e=0,i=0,r=0,c=na.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],x=c[1],m=c[5],_=c[9],p=c[2],S=c[6],M=c[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(x,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return T_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(T_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return A_.setFromEuler(this),this.setFromQuaternion(A_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}na.DEFAULT_ORDER="XYZ";class Ov{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qb=0;const R_=new at,Wr=new $s,ya=new on,au=new at,fl=new at,Jb=new at,$b=new $s,C_=new at(1,0,0),w_=new at(0,1,0),D_=new at(0,0,1),U_={type:"added"},tE={type:"removed"},jr={type:"childadded",child:null},Rd={type:"childremoved",child:null};class Rn extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new at,i=new na,r=new $s,c=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new on},normalMatrix:{value:new ge}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ov,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(C_,e)}rotateY(e){return this.rotateOnAxis(w_,e)}rotateZ(e){return this.rotateOnAxis(D_,e)}translateOnAxis(e,i){return R_.copy(e).applyQuaternion(this.quaternion),this.position.add(R_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(C_,e)}translateY(e){return this.translateOnAxis(w_,e)}translateZ(e){return this.translateOnAxis(D_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?au.copy(e):au.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(fl,au,this.up):ya.lookAt(au,fl,this.up),this.quaternion.setFromRotationMatrix(ya),c&&(ya.extractRotation(c.matrixWorld),Wr.setFromRotationMatrix(ya),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(U_),jr.child=e,this.dispatchEvent(jr),jr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(tE),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(U_),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,Jb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,$b,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let m=0,_=x.length;m<_;m++){const p=x[m];f(e.shapes,p)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,m=this.material.length;x<m;x++)d.push(f(e.materials,this.material[x]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];c.animations.push(f(e.animations,x))}}if(i){const d=h(e.geometries),x=h(e.materials),m=h(e.textures),_=h(e.images),p=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),x.length>0&&(r.materials=x),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),p.length>0&&(r.shapes=p),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=c,r;function h(d){const x=[];for(const m in d){const _=d[m];delete _.metadata,x.push(_)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Rn.DEFAULT_UP=new at(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new at,Ma=new at,Cd=new at,ba=new at,Zr=new at,Kr=new at,N_=new at,wd=new at,Dd=new at,Ud=new at,Nd=new rn,Ld=new rn,Od=new rn;class zi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Pi.subVectors(e,i),c.cross(Pi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Pi.subVectors(c,i),Ma.subVectors(r,i),Cd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(Ma),x=Pi.dot(Cd),m=Ma.dot(Ma),_=Ma.dot(Cd),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(m*x-d*_)*S,T=(h*_-d*x)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(e,i,r,c,f,h,d,x){return this.getBarycoord(e,i,r,c,ba)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,ba.x),x.addScaledVector(h,ba.y),x.addScaledVector(d,ba.z),x)}static getInterpolatedAttribute(e,i,r,c,f,h){return Nd.setScalar(0),Ld.setScalar(0),Od.setScalar(0),Nd.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,r),Od.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Nd,f.x),h.addScaledVector(Ld,f.y),h.addScaledVector(Od,f.z),h}static isFrontFacing(e,i,r,c){return Pi.subVectors(r,i),Ma.subVectors(e,i),Pi.cross(Ma).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Pi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return zi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Zr.subVectors(c,r),Kr.subVectors(f,r),wd.subVectors(e,r);const x=Zr.dot(wd),m=Kr.dot(wd);if(x<=0&&m<=0)return i.copy(r);Dd.subVectors(e,c);const _=Zr.dot(Dd),p=Kr.dot(Dd);if(_>=0&&p<=_)return i.copy(c);const S=x*p-_*m;if(S<=0&&x>=0&&_<=0)return h=x/(x-_),i.copy(r).addScaledVector(Zr,h);Ud.subVectors(e,f);const M=Zr.dot(Ud),T=Kr.dot(Ud);if(T>=0&&M<=T)return i.copy(f);const R=M*m-x*T;if(R<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(Kr,d);const y=_*T-M*p;if(y<=0&&p-_>=0&&M-T>=0)return N_.subVectors(f,c),d=(p-_)/(p-_+(M-T)),i.copy(c).addScaledVector(N_,d);const v=1/(y+R+S);return h=R*v,d=S*v,i.copy(r).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},su={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,c=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,c),this}setHSL(e,i,r,c=Oe.workingColorSpace){if(e=Hb(e,1),i=Te(i,0,1),r=Te(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Pd(h,f,e+1/3),this.g=Pd(h,f,e),this.b=Pd(h,f,e-1/3)}return Oe.colorSpaceToWorking(this,c),this}setStyle(e,i=Ei){function r(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ei){const r=Pv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return Oe.workingToColorSpace(Bn.copy(this),e),Math.round(Te(Bn.r*255,0,255))*65536+Math.round(Te(Bn.g*255,0,255))*256+Math.round(Te(Bn.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,c=Bn.g,f=Bn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let x,m;const _=(d+h)/2;if(d===h)x=0,m=0;else{const p=h-d;switch(m=_<=.5?p/(h+d):p/(2-h-d),h){case r:x=(c-f)/p+(c<f?6:0);break;case c:x=(f-r)/p+2;break;case f:x=(r-c)/p+4;break}x/=6}return e.h=x,e.s=m,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ei){Oe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,c=Bn.b;return e!==Ei?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+i,fs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(fs),e.getHSL(su);const r=gd(fs.h,su.h,i),c=gd(fs.s,su.s,i),f=gd(fs.l,su.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ce;Ce.NAMES=Pv;let eE=0;class ho extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=ao,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jd,this.blendDst=Zd,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==gs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==jd&&(r.blendSrc=this.blendSrc),this.blendDst!==Zd&&(r.blendDst=this.blendDst),this.blendEquation!==Zs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==g_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zv extends ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=yv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new at,ru=new pe;let nE=0;class ta{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=__,this.updateRanges=[],this.gpuType=Ca,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ru.fromBufferAttribute(this,i),ru.applyMatrix3(e),this.setXY(i,ru.x,ru.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ll(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ll(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ll(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ll(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ll(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==__&&(e.usage=this.usage),e}}class Iv extends ta{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Bv extends ta{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends ta{constructor(e,i,r){super(new Float32Array(e),i,r)}}let iE=0;const bi=new on,zd=new Rn,Qr=new at,ui=new bl,hl=new bl,An=new at;class hi extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nv(e)?Bv:Iv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ge().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];hl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ui.min,hl.min),ui.expandByPoint(An),An.addVectors(ui.max,hl.max),ui.expandByPoint(An)):(ui.expandByPoint(hl.min),ui.expandByPoint(hl.max))}ui.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],x=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)An.fromBufferAttribute(d,m),x&&(Qr.fromBufferAttribute(e,m),An.add(Qr)),c=Math.max(c,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ta(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let X=0;X<r.count;X++)d[X]=new at,x[X]=new at;const m=new at,_=new at,p=new at,S=new pe,M=new pe,T=new pe,R=new at,y=new at;function v(X,w,A){m.fromBufferAttribute(r,X),_.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),S.fromBufferAttribute(f,X),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,A),_.sub(m),p.sub(m),M.sub(S),T.sub(S);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(R.copy(_).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(G),y.copy(p).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(G),d[X].add(R),d[w].add(R),d[A].add(R),x[X].add(y),x[w].add(y),x[A].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let X=0,w=L.length;X<w;++X){const A=L[X],G=A.start,Z=A.count;for(let st=G,pt=G+Z;st<pt;st+=3)v(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new at,D=new at,P=new at,N=new at;function z(X){P.fromBufferAttribute(c,X),N.copy(P);const w=d[X];U.copy(w),U.sub(P.multiplyScalar(P.dot(w))).normalize(),D.crossVectors(N,w);const G=D.dot(x[X])<0?-1:1;h.setXYZW(X,U.x,U.y,U.z,G)}for(let X=0,w=L.length;X<w;++X){const A=L[X],G=A.start,Z=A.count;for(let st=G,pt=G+Z;st<pt;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ta(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const c=new at,f=new at,h=new at,d=new at,x=new at,m=new at,_=new at,p=new at;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),R=e.getX(S+1),y=e.getX(S+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),_.subVectors(h,f),p.subVectors(c,f),_.cross(p),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),d.add(_),x.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(R,x.x,x.y,x.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)c.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,f),p.subVectors(c,f),_.cross(p),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,x){const m=d.array,_=d.itemSize,p=d.normalized,S=new m.constructor(x.length*_);let M=0,T=0;for(let R=0,y=x.length;R<y;R++){d.isInterleavedBufferAttribute?M=x[R]*d.data.stride+d.offset:M=x[R]*_;for(let v=0;v<_;v++)S[T++]=m[M++]}return new ta(S,_,p)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new hi,r=this.index.array,c=this.attributes;for(const d in c){const x=c[d],m=e(x,r);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const x=[],m=f[d];for(let _=0,p=m.length;_<p;_++){const S=m[_],M=e(S,r);x.push(M)}i.morphAttributes[d]=x}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const m in x)x[m]!==void 0&&(e[m]=x[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const x in r){const m=r[x];e.data.attributes[x]=m.toJSON(e.data)}const c={};let f=!1;for(const x in this.morphAttributes){const m=this.morphAttributes[x],_=[];for(let p=0,S=m.length;p<S;p++){const M=m[p];_.push(M.toJSON(e.data))}_.length>0&&(c[x]=_,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const c=e.attributes;for(const m in c){const _=c[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],p=f[m];for(let S=0,M=p.length;S<M;S++)_.push(p[S].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const L_=new on,ks=new jp,ou=new zu,O_=new at,lu=new at,cu=new at,uu=new at,Id=new at,fu=new at,P_=new at,hu=new at;class Ua extends Rn{constructor(e=new hi,i=new zv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){fu.set(0,0,0);for(let x=0,m=f.length;x<m;x++){const _=d[x],p=f[x];_!==0&&(Id.fromBufferAttribute(p,e),h?fu.addScaledVector(Id,_):fu.addScaledVector(Id.sub(i),_))}i.add(fu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ou.copy(r.boundingSphere),ou.applyMatrix4(f),ks.copy(e.ray).recast(e.near),!(ou.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ou,O_)===null||ks.origin.distanceToSquared(O_)>(e.far-e.near)**2))&&(L_.copy(f).invert(),ks.copy(e.ray).applyMatrix4(L_),!(r.boundingBox!==null&&ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=S.length;T<R;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,P=U;D<P;D+=3){const N=d.getX(D),z=d.getX(D+1),X=d.getX(D+2);c=du(this,v,e,r,m,_,p,N,z,X),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=T,v=R;y<v;y+=3){const L=d.getX(y),U=d.getX(y+1),D=d.getX(y+2);c=du(this,h,e,r,m,_,p,L,U,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,R=S.length;T<R;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(x.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,P=U;D<P;D+=3){const N=D,z=D+1,X=D+2;c=du(this,v,e,r,m,_,p,N,z,X),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,M.start),R=Math.min(x.count,M.start+M.count);for(let y=T,v=R;y<v;y+=3){const L=y,U=y+1,D=y+2;c=du(this,h,e,r,m,_,p,L,U,D),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}}}function aE(o,e,i,r,c,f,h,d){let x;if(e.side===ti?x=r.intersectTriangle(h,f,c,!0,d):x=r.intersectTriangle(c,f,h,e.side===gs,d),x===null)return null;hu.copy(d),hu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(hu);return m<i.near||m>i.far?null:{distance:m,point:hu.clone(),object:o}}function du(o,e,i,r,c,f,h,d,x,m){o.getVertexPosition(d,lu),o.getVertexPosition(x,cu),o.getVertexPosition(m,uu);const _=aE(o,e,i,r,lu,cu,uu,P_);if(_){const p=new at;zi.getBarycoord(P_,lu,cu,uu,p),c&&(_.uv=zi.getInterpolatedAttribute(c,d,x,m,p,new pe)),f&&(_.uv1=zi.getInterpolatedAttribute(f,d,x,m,p,new pe)),h&&(_.normal=zi.getInterpolatedAttribute(h,d,x,m,p,new at),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:x,c:m,normal:new at,materialIndex:0};zi.getNormal(lu,cu,uu,S.normal),_.face=S,_.barycoord=p}return _}class po extends hi{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const x=[],m=[],_=[],p=[];let S=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,c,h,2),T("x","z","y",1,-1,e,r,-i,c,h,3),T("x","y","z",1,-1,e,i,r,c,f,4),T("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(x),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(_,3)),this.setAttribute("uv",new gn(p,2));function T(R,y,v,L,U,D,P,N,z,X,w){const A=D/z,G=P/X,Z=D/2,st=P/2,pt=N/2,ft=z+1,q=X+1;let ot=0,J=0;const vt=new at;for(let _t=0;_t<q;_t++){const ht=_t*G-st;for(let Ct=0;Ct<ft;Ct++){const Ht=Ct*A-Z;vt[R]=Ht*L,vt[y]=ht*U,vt[v]=pt,m.push(vt.x,vt.y,vt.z),vt[R]=0,vt[y]=0,vt[v]=N>0?1:-1,_.push(vt.x,vt.y,vt.z),p.push(Ct/z),p.push(1-_t/X),ot+=1}}for(let _t=0;_t<X;_t++)for(let ht=0;ht<z;ht++){const Ct=S+ht+ft*_t,Ht=S+ht+ft*(_t+1),B=S+(ht+1)+ft*(_t+1),ct=S+(ht+1)+ft*_t;x.push(Ct,Ht,ct),x.push(Ht,B,ct),J+=6}d.addGroup(M,J,w),M+=J,S+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const c in r)e[c]=r[c]}return e}function sE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Fv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const rE={clone:uo,merge:kn};var oE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Na extends ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oE,this.fragmentShader=lE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=sE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Hv extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new at,z_=new pe,I_=new pe;class Ti extends Hv{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Pp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pp*2*Math.atan(Math.tan(Tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,i){return this.getViewBounds(e,z_,I_),i.subVectors(I_,z_)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Tu*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,m=h.fullHeight;f+=h.offsetX*c/x,i-=h.offsetY*r/m,c*=h.width/x,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Jr=-90,$r=1;class cE extends Rn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ti(Jr,$r,e,i);c.layers=this.layers,this.add(c);const f=new Ti(Jr,$r,e,i);f.layers=this.layers,this.add(f);const h=new Ti(Jr,$r,e,i);h.layers=this.layers,this.add(h);const d=new Ti(Jr,$r,e,i);d.layers=this.layers,this.add(d);const x=new Ti(Jr,$r,e,i);x.layers=this.layers,this.add(x);const m=new Ti(Jr,$r,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,x]=i;for(const m of i)this.remove(m);if(e===$i)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===wu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,m,_]=this.children,p=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,x),e.setRenderTarget(r,4,c),e.render(i,m),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,c),e.render(i,_),e.setRenderTarget(p,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Gv extends qn{constructor(e=[],i=oo,r,c,f,h,d,x,m,_){super(e,i,r,c,f,h,d,x,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uE extends tr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Gv(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new po(5,5,5),f=new Na({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:wa});f.uniforms.tEquirect.value=i;const h=new Ua(c,f),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Ai),new cE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class ml extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fE={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ml,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ml,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ml,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,x=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const y=i.getJointPose(R,r),v=this._getHandJoint(m,R);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=_.position.distanceTo(p.position),M=.02,T=.005;m.inputState.pinching&&S>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(fE)))}return d!==null&&(d.visible=c!==null),x!==null&&(x.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ml;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class hE extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class dE extends qn{constructor(e=null,i=1,r=1,c,f,h,d,x,m=fi,_=fi,p,S){super(null,h,d,x,m,_,c,f,p,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fd=new at,pE=new at,mE=new ge;class ds{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Fd.subVectors(r,i).cross(pE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Fd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||mE.getNormalMatrix(e),c=this.coplanarPoint(Fd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new zu,xE=new pe(.5,.5),pu=new at;class Zp{constructor(e=new ds,i=new ds,r=new ds,c=new ds,f=new ds,h=new ds){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=$i,r=!1){const c=this.planes,f=e.elements,h=f[0],d=f[1],x=f[2],m=f[3],_=f[4],p=f[5],S=f[6],M=f[7],T=f[8],R=f[9],y=f[10],v=f[11],L=f[12],U=f[13],D=f[14],P=f[15];if(c[0].setComponents(m-h,M-_,v-T,P-L).normalize(),c[1].setComponents(m+h,M+_,v+T,P+L).normalize(),c[2].setComponents(m+d,M+p,v+R,P+U).normalize(),c[3].setComponents(m-d,M-p,v-R,P-U).normalize(),r)c[4].setComponents(x,S,y,D).normalize(),c[5].setComponents(m-x,M-S,v-y,P-D).normalize();else if(c[4].setComponents(m-x,M-S,v-y,P-D).normalize(),i===$i)c[5].setComponents(m+x,M+S,v+y,P+D).normalize();else if(i===wu)c[5].setComponents(x,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);const i=xE.distanceTo(e.center);return qs.radius=.7071067811865476+i,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(pu.x=c.normal.x>0?e.max.x:e.min.x,pu.y=c.normal.y>0?e.max.y:e.min.y,pu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vv extends ho{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uu=new at,Nu=new at,B_=new on,dl=new jp,mu=new zu,Hd=new at,F_=new at;class gE extends Rn{constructor(e=new hi,i=new Vv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Uu.fromBufferAttribute(i,c-1),Nu.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Uu.distanceTo(Nu);e.setAttribute("lineDistance",new gn(r,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),mu.copy(r.boundingSphere),mu.applyMatrix4(c),mu.radius+=f,e.ray.intersectsSphere(mu)===!1)return;B_.copy(c).invert(),dl.copy(e.ray).applyMatrix4(B_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,m=this.isLineSegments?2:1,_=r.index,S=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let R=M,y=T-1;R<y;R+=m){const v=_.getX(R),L=_.getX(R+1),U=xu(this,e,dl,x,v,L,R);U&&i.push(U)}if(this.isLineLoop){const R=_.getX(T-1),y=_.getX(M),v=xu(this,e,dl,x,R,y,T-1);v&&i.push(v)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let R=M,y=T-1;R<y;R+=m){const v=xu(this,e,dl,x,R,R+1,R);v&&i.push(v)}if(this.isLineLoop){const R=xu(this,e,dl,x,T-1,M,T-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function xu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Uu.fromBufferAttribute(d,c),Nu.fromBufferAttribute(d,f),i.distanceSqToSegment(Uu,Nu,Hd,F_)>r)return;Hd.applyMatrix4(o.matrixWorld);const m=e.ray.origin.distanceTo(Hd);if(!(m<e.near||m>e.far))return{distance:m,point:F_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const H_=new at,G_=new at;class _E extends gE{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)H_.fromBufferAttribute(i,c),G_.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+H_.distanceTo(G_);e.setAttribute("lineDistance",new gn(r,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xv extends qn{constructor(e,i,r=Js,c,f,h,d=fi,x=fi,m,_=vl,p=1){if(_!==vl&&_!==Sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:p};super(S,c,f,h,d,x,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class kv extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lu extends hi{constructor(e=1,i=1,r=4,c=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:c,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),c=Math.max(3,Math.floor(c)),f=Math.max(1,Math.floor(f));const h=[],d=[],x=[],m=[],_=i/2,p=Math.PI/2*e,S=i,M=2*p+S,T=r*2+f,R=c+1,y=new at,v=new at;for(let L=0;L<=T;L++){let U=0,D=0,P=0,N=0;if(L<=r){const w=L/r,A=w*Math.PI/2;D=-_-e*Math.cos(A),P=e*Math.sin(A),N=-e*Math.cos(A),U=w*p}else if(L<=r+f){const w=(L-r)/f;D=-_+w*i,P=e,N=0,U=p+w*S}else{const w=(L-r-f)/r,A=w*Math.PI/2;D=_+e*Math.sin(A),P=e*Math.cos(A),N=e*Math.sin(A),U=p+S+w*p}const z=Math.max(0,Math.min(1,U/M));let X=0;L===0?X=.5/c:L===T&&(X=-.5/c);for(let w=0;w<=c;w++){const A=w/c,G=A*Math.PI*2,Z=Math.sin(G),st=Math.cos(G);v.x=-P*st,v.y=D,v.z=P*Z,d.push(v.x,v.y,v.z),y.set(-P*st,N,P*Z),y.normalize(),x.push(y.x,y.y,y.z),m.push(A+X,z)}if(L>0){const w=(L-1)*R;for(let A=0;A<c;A++){const G=w+A,Z=w+A+1,st=L*R+A,pt=L*R+A+1;h.push(G,Z,st),h.push(Z,pt,st)}}}this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ou extends hi{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:x};const m=this;c=Math.floor(c),f=Math.floor(f);const _=[],p=[],S=[],M=[];let T=0;const R=[],y=r/2;let v=0;L(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(M,2));function L(){const D=new at,P=new at;let N=0;const z=(i-e)/r;for(let X=0;X<=f;X++){const w=[],A=X/f,G=A*(i-e)+e;for(let Z=0;Z<=c;Z++){const st=Z/c,pt=st*x+d,ft=Math.sin(pt),q=Math.cos(pt);P.x=G*ft,P.y=-A*r+y,P.z=G*q,p.push(P.x,P.y,P.z),D.set(ft,z,q).normalize(),S.push(D.x,D.y,D.z),M.push(st,1-A),w.push(T++)}R.push(w)}for(let X=0;X<c;X++)for(let w=0;w<f;w++){const A=R[w][X],G=R[w+1][X],Z=R[w+1][X+1],st=R[w][X+1];(e>0||w!==0)&&(_.push(A,G,st),N+=3),(i>0||w!==f-1)&&(_.push(G,Z,st),N+=3)}m.addGroup(v,N,0),v+=N}function U(D){const P=T,N=new pe,z=new at;let X=0;const w=D===!0?e:i,A=D===!0?1:-1;for(let Z=1;Z<=c;Z++)p.push(0,y*A,0),S.push(0,A,0),M.push(.5,.5),T++;const G=T;for(let Z=0;Z<=c;Z++){const pt=Z/c*x+d,ft=Math.cos(pt),q=Math.sin(pt);z.x=w*q,z.y=y*A,z.z=w*ft,p.push(z.x,z.y,z.z),S.push(0,A,0),N.x=ft*.5+.5,N.y=q*.5*A+.5,M.push(N.x,N.y),T++}for(let Z=0;Z<c;Z++){const st=P+Z,pt=G+Z;D===!0?_.push(pt,pt+1,st):_.push(pt+1,pt,st),X+=3}m.addGroup(v,X,D===!0?1:2),v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ou(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class El extends hi{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),x=Math.floor(c),m=d+1,_=x+1,p=e/d,S=i/x,M=[],T=[],R=[],y=[];for(let v=0;v<_;v++){const L=v*S-h;for(let U=0;U<m;U++){const D=U*p-f;T.push(D,-L,0),R.push(0,0,1),y.push(U/d),y.push(1-v/x)}}for(let v=0;v<x;v++)for(let L=0;L<d;L++){const U=L+m*v,D=L+m*(v+1),P=L+1+m*(v+1),N=L+1+m*v;M.push(U,D,N),M.push(D,P,N)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(R,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.width,e.height,e.widthSegments,e.heightSegments)}}class Kp extends hi{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const x=Math.min(h+d,Math.PI);let m=0;const _=[],p=new at,S=new at,M=[],T=[],R=[],y=[];for(let v=0;v<=r;v++){const L=[],U=v/r;let D=0;v===0&&h===0?D=.5/i:v===r&&x===Math.PI&&(D=-.5/i);for(let P=0;P<=i;P++){const N=P/i;p.x=-e*Math.cos(c+N*f)*Math.sin(h+U*d),p.y=e*Math.cos(h+U*d),p.z=e*Math.sin(c+N*f)*Math.sin(h+U*d),T.push(p.x,p.y,p.z),S.copy(p).normalize(),R.push(S.x,S.y,S.z),y.push(N+D,1-U),L.push(m++)}_.push(L)}for(let v=0;v<r;v++)for(let L=0;L<i;L++){const U=_[v][L+1],D=_[v][L],P=_[v+1][L],N=_[v+1][L+1];(v!==0||h>0)&&M.push(U,D,N),(v!==r-1||x<Math.PI)&&M.push(D,P,N)}this.setIndex(M),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(R,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vE extends ho{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dv,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class SE extends ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yE extends ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qv extends Rn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class ME extends qv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Gd=new on,V_=new at,X_=new at;class bE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zp,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;V_.setFromMatrixPosition(e.matrixWorld),i.position.copy(V_),X_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(X_),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yv extends Hv{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,x=c-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=_*this.view.offsetY,x=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class EE extends bE{constructor(){super(new Yv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class TE extends qv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new EE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class AE extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class k_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Te(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class RE extends _E{constructor(e=10,i=10,r=4473924,c=8947848){r=new Ce(r),c=new Ce(c);const f=i/2,h=e/i,d=e/2,x=[],m=[];for(let S=0,M=0,T=-d;S<=i;S++,T+=h){x.push(-d,0,T,d,0,T),x.push(T,0,-d,T,0,d);const R=S===f?r:c;R.toArray(m,M),M+=3,R.toArray(m,M),M+=3,R.toArray(m,M),M+=3,R.toArray(m,M),M+=3}const _=new hi;_.setAttribute("position",new gn(x,3)),_.setAttribute("color",new gn(m,3));const p=new Vv({vertexColors:!0,toneMapped:!1});super(_,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class CE extends er{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){de("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function q_(o,e,i,r){const c=wE(r);switch(i){case Rv:return o*e;case wv:return o*e/c.components*c.byteLength;case Xp:return o*e/c.components*c.byteLength;case kp:return o*e*2/c.components*c.byteLength;case qp:return o*e*2/c.components*c.byteLength;case Cv:return o*e*3/c.components*c.byteLength;case Ii:return o*e*4/c.components*c.byteLength;case Yp:return o*e*4/c.components*c.byteLength;case yu:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:case up:return Math.max(o,16)*Math.max(e,8)/4;case op:case cp:return Math.max(o,8)*Math.max(e,8)/2;case fp:case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case vp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Cp:case wp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Up:case Np:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function wE(o){switch(o){case ea:case bv:return{byteLength:1,components:1};case gl:case Ev:case fo:return{byteLength:2,components:1};case Gp:case Vp:return{byteLength:2,components:4};case Js:case Hp:case Ca:return{byteLength:4,components:1};case Tv:case Av:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);function Wv(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function DE(o){const e=new WeakMap;function i(d,x){const m=d.array,_=d.usage,p=m.byteLength,S=o.createBuffer();o.bindBuffer(x,S),o.bufferData(x,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,x,m){const _=x.array,p=x.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,_);else{p.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<p.length;M++){const T=p[S],R=p[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++S,p[S]=R)}p.length=S+1;for(let M=0,T=p.length;M<T;M++){const R=p[M];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}x.clearUpdateRanges()}x.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=e.get(d);x&&(o.deleteBuffer(x.buffer),e.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,x));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,x),m.version=d.version}}return{get:c,remove:f,update:h}}var UE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,LE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IE=`#ifdef USE_AOMAP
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
#endif`,BE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FE=`#ifdef USE_BATCHING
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
#endif`,HE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kE=`#ifdef USE_IRIDESCENCE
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
#endif`,qE=`#ifdef USE_BUMPMAP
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$E=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t3=`#define PI 3.141592653589793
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
} // validated`,e3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n3=`vec3 transformedNormal = objectNormal;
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
#endif`,i3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o3="gl_FragColor = linearToOutputTexel( gl_FragColor );",l3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c3=`#ifdef USE_ENVMAP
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
#endif`,u3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,f3=`#ifdef USE_ENVMAP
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
#endif`,h3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d3=`#ifdef USE_ENVMAP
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
#endif`,p3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_3=`#ifdef USE_GRADIENTMAP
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
}`,v3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#endif`,b3=`#ifdef USE_ENVMAP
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
#endif`,E3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C3=`PhysicalMaterial material;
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
#endif`,w3=`uniform sampler2D dfgLUT;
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
}`,D3=`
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
#endif`,U3=`#if defined( RE_IndirectDiffuse )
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
#endif`,N3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H3=`#if defined( USE_POINTS_UV )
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
#endif`,G3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y3=`#ifdef USE_MORPHTARGETS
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
#endif`,W3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$3=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,tT=`#define STANDARD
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
}`,eT=`#define STANDARD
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
}`,nT=`#define TOON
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
}`,iT=`#define TOON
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
}`,aT=`uniform float size;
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
}`,sT=`uniform vec3 diffuse;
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
}`,rT=`#include <common>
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
}`,oT=`uniform vec3 color;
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
}`,lT=`uniform float rotation;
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
}`,cT=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:UE,alphahash_pars_fragment:NE,alphamap_fragment:LE,alphamap_pars_fragment:OE,alphatest_fragment:PE,alphatest_pars_fragment:zE,aomap_fragment:IE,aomap_pars_fragment:BE,batching_pars_vertex:FE,batching_vertex:HE,begin_vertex:GE,beginnormal_vertex:VE,bsdfs:XE,iridescence_fragment:kE,bumpmap_pars_fragment:qE,clipping_planes_fragment:YE,clipping_planes_pars_fragment:WE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:ZE,color_fragment:KE,color_pars_fragment:QE,color_pars_vertex:JE,color_vertex:$E,common:t3,cube_uv_reflection_fragment:e3,defaultnormal_vertex:n3,displacementmap_pars_vertex:i3,displacementmap_vertex:a3,emissivemap_fragment:s3,emissivemap_pars_fragment:r3,colorspace_fragment:o3,colorspace_pars_fragment:l3,envmap_fragment:c3,envmap_common_pars_fragment:u3,envmap_pars_fragment:f3,envmap_pars_vertex:h3,envmap_physical_pars_fragment:b3,envmap_vertex:d3,fog_vertex:p3,fog_pars_vertex:m3,fog_fragment:x3,fog_pars_fragment:g3,gradientmap_pars_fragment:_3,lightmap_pars_fragment:v3,lights_lambert_fragment:S3,lights_lambert_pars_fragment:y3,lights_pars_begin:M3,lights_toon_fragment:E3,lights_toon_pars_fragment:T3,lights_phong_fragment:A3,lights_phong_pars_fragment:R3,lights_physical_fragment:C3,lights_physical_pars_fragment:w3,lights_fragment_begin:D3,lights_fragment_maps:U3,lights_fragment_end:N3,logdepthbuf_fragment:L3,logdepthbuf_pars_fragment:O3,logdepthbuf_pars_vertex:P3,logdepthbuf_vertex:z3,map_fragment:I3,map_pars_fragment:B3,map_particle_fragment:F3,map_particle_pars_fragment:H3,metalnessmap_fragment:G3,metalnessmap_pars_fragment:V3,morphinstance_vertex:X3,morphcolor_vertex:k3,morphnormal_vertex:q3,morphtarget_pars_vertex:Y3,morphtarget_vertex:W3,normal_fragment_begin:j3,normal_fragment_maps:Z3,normal_pars_fragment:K3,normal_pars_vertex:Q3,normal_vertex:J3,normalmap_pars_fragment:$3,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:a1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:x1,skinning_pars_vertex:g1,skinning_vertex:_1,skinnormal_vertex:v1,specularmap_fragment:S1,specularmap_pars_fragment:y1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:E1,transmission_pars_fragment:T1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:w1,background_vert:D1,background_frag:U1,backgroundCube_vert:N1,backgroundCube_frag:L1,cube_vert:O1,cube_frag:P1,depth_vert:z1,depth_frag:I1,distanceRGBA_vert:B1,distanceRGBA_frag:F1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:X1,meshbasic_vert:k1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:W1,meshmatcap_vert:j1,meshmatcap_frag:Z1,meshnormal_vert:K1,meshnormal_frag:Q1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:tT,meshphysical_frag:eT,meshtoon_vert:nT,meshtoon_frag:iT,points_vert:aT,points_frag:sT,shadow_vert:rT,shadow_frag:oT,sprite_vert:lT,sprite_frag:cT},Bt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:kn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:kn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:kn([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:kn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:kn([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:kn([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:kn([Bt.common,Bt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:kn([Bt.lights,Bt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const gu={r:0,b:0,g:0},Ys=new na,uT=new on;function fT(o,e,i,r,c,f,h){const d=new Ce(0);let x=f===!0?0:1,m,_,p=null,S=0,M=null;function T(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?i:e).get(D)),D}function R(U){let D=!1;const P=T(U);P===null?v(d,x):P&&P.isColor&&(v(P,1),D=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?r.buffers.color.setClear(0,0,0,1,h):N==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,D){const P=T(D);P&&(P.isCubeTexture||P.mapping===Pu)?(_===void 0&&(_=new Ua(new po(1,1,1),new Na({name:"BackgroundCubeMaterial",uniforms:uo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,z,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(_)),Ys.copy(D.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(uT.makeRotationFromEuler(Ys)),_.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,(p!==P||S!==P.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=P,S=P.version,M=o.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new Ua(new El(2,2),new Na({name:"BackgroundMaterial",uniforms:uo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||S!==P.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=P,S=P.version,M=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function v(U,D){U.getRGB(gu,Fv(o)),r.buffers.color.setClear(gu.r,gu.g,gu.b,D,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,D=1){d.set(U),x=D,v(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(U){x=U,v(d,x)},render:R,addToRenderList:y,dispose:L}}function hT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=S(null);let f=c,h=!1;function d(A,G,Z,st,pt){let ft=!1;const q=p(st,Z,G);f!==q&&(f=q,m(f.object)),ft=M(A,st,Z,pt),ft&&T(A,st,Z,pt),pt!==null&&e.update(pt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,D(A,G,Z,st),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function x(){return o.createVertexArray()}function m(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function p(A,G,Z){const st=Z.wireframe===!0;let pt=r[A.id];pt===void 0&&(pt={},r[A.id]=pt);let ft=pt[G.id];ft===void 0&&(ft={},pt[G.id]=ft);let q=ft[st];return q===void 0&&(q=S(x()),ft[st]=q),q}function S(A){const G=[],Z=[],st=[];for(let pt=0;pt<i;pt++)G[pt]=0,Z[pt]=0,st[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Z,attributeDivisors:st,object:A,attributes:{},index:null}}function M(A,G,Z,st){const pt=f.attributes,ft=G.attributes;let q=0;const ot=Z.getAttributes();for(const J in ot)if(ot[J].location>=0){const _t=pt[J];let ht=ft[J];if(ht===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(ht=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(ht=A.instanceColor)),_t===void 0||_t.attribute!==ht||ht&&_t.data!==ht.data)return!0;q++}return f.attributesNum!==q||f.index!==st}function T(A,G,Z,st){const pt={},ft=G.attributes;let q=0;const ot=Z.getAttributes();for(const J in ot)if(ot[J].location>=0){let _t=ft[J];_t===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor));const ht={};ht.attribute=_t,_t&&_t.data&&(ht.data=_t.data),pt[J]=ht,q++}f.attributes=pt,f.attributesNum=q,f.index=st}function R(){const A=f.newAttributes;for(let G=0,Z=A.length;G<Z;G++)A[G]=0}function y(A){v(A,0)}function v(A,G){const Z=f.newAttributes,st=f.enabledAttributes,pt=f.attributeDivisors;Z[A]=1,st[A]===0&&(o.enableVertexAttribArray(A),st[A]=1),pt[A]!==G&&(o.vertexAttribDivisor(A,G),pt[A]=G)}function L(){const A=f.newAttributes,G=f.enabledAttributes;for(let Z=0,st=G.length;Z<st;Z++)G[Z]!==A[Z]&&(o.disableVertexAttribArray(Z),G[Z]=0)}function U(A,G,Z,st,pt,ft,q){q===!0?o.vertexAttribIPointer(A,G,Z,pt,ft):o.vertexAttribPointer(A,G,Z,st,pt,ft)}function D(A,G,Z,st){R();const pt=st.attributes,ft=Z.getAttributes(),q=G.defaultAttributeValues;for(const ot in ft){const J=ft[ot];if(J.location>=0){let vt=pt[ot];if(vt===void 0&&(ot==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),ot==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),vt!==void 0){const _t=vt.normalized,ht=vt.itemSize,Ct=e.get(vt);if(Ct===void 0)continue;const Ht=Ct.buffer,B=Ct.type,ct=Ct.bytesPerElement,W=B===o.INT||B===o.UNSIGNED_INT||vt.gpuType===Hp;if(vt.isInterleavedBufferAttribute){const tt=vt.data,yt=tt.stride,Dt=vt.offset;if(tt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<J.locationSize;Rt++)v(J.location+Rt,tt.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Rt=0;Rt<J.locationSize;Rt++)y(J.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,Ht);for(let Rt=0;Rt<J.locationSize;Rt++)U(J.location+Rt,ht/J.locationSize,B,_t,yt*ct,(Dt+ht/J.locationSize*Rt)*ct,W)}else{if(vt.isInstancedBufferAttribute){for(let tt=0;tt<J.locationSize;tt++)v(J.location+tt,vt.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let tt=0;tt<J.locationSize;tt++)y(J.location+tt);o.bindBuffer(o.ARRAY_BUFFER,Ht);for(let tt=0;tt<J.locationSize;tt++)U(J.location+tt,ht/J.locationSize,B,_t,ht*ct,ht/J.locationSize*tt*ct,W)}}else if(q!==void 0){const _t=q[ot];if(_t!==void 0)switch(_t.length){case 2:o.vertexAttrib2fv(J.location,_t);break;case 3:o.vertexAttrib3fv(J.location,_t);break;case 4:o.vertexAttrib4fv(J.location,_t);break;default:o.vertexAttrib1fv(J.location,_t)}}}}L()}function P(){X();for(const A in r){const G=r[A];for(const Z in G){const st=G[Z];for(const pt in st)_(st[pt].object),delete st[pt];delete G[Z]}delete r[A]}}function N(A){if(r[A.id]===void 0)return;const G=r[A.id];for(const Z in G){const st=G[Z];for(const pt in st)_(st[pt].object),delete st[pt];delete G[Z]}delete r[A.id]}function z(A){for(const G in r){const Z=r[G];if(Z[A.id]===void 0)continue;const st=Z[A.id];for(const pt in st)_(st[pt].object),delete st[pt];delete Z[A.id]}}function X(){w(),h=!0,f!==c&&(f=c,m(f.object))}function w(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:X,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:N,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:y,disableUnusedAttributes:L}}function dT(o,e,i){let r;function c(m){r=m}function f(m,_){o.drawArrays(r,m,_),i.update(_,r,1)}function h(m,_,p){p!==0&&(o.drawArraysInstanced(r,m,_,p),i.update(_,r,p))}function d(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,p);let M=0;for(let T=0;T<p;T++)M+=_[T];i.update(M,r,1)}function x(m,_,p,S){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)h(m[T],_[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,_,0,S,0,p);let T=0;for(let R=0;R<p;R++)T+=_[R]*S[R];i.update(T,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function pT(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(z){return!(z!==Ii&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const X=z===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ea&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ca&&!X)}function x(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=x(m);_!==m&&(de("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=T>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:D,vertexTextures:P,maxSamples:N}}function mT(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new ds,d=new ge,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||r!==0||c;return c=S,r=p.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){i=_(p,S,0)},this.setState=function(p,S,M){const T=p.clippingPlanes,R=p.clipIntersection,y=p.clipShadows,v=o.get(p);if(!c||T===null||T.length===0||f&&!y)f?_(null):m();else{const L=f?0:r,U=L*4;let D=v.clippingState||null;x.value=D,D=_(T,S,U,M);for(let P=0;P!==U;++P)D[P]=i[P];v.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function m(){x.value!==i&&(x.value=i,x.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(p,S,M,T){const R=p!==null?p.length:0;let y=null;if(R!==0){if(y=x.value,T!==!0||y===null){const v=M+R*4,L=S.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<v)&&(y=new Float32Array(v));for(let U=0,D=M;U!==R;++U,D+=4)h.copy(p[U]).applyMatrix4(L,d),h.normal.toArray(y,D),y[D+3]=h.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}function xT(o){let e=new WeakMap;function i(h,d){return d===ip?h.mapping=oo:d===ap&&(h.mapping=lo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===ip||d===ap)if(e.has(h)){const x=e.get(h).texture;return i(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const m=new uE(x.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",c),i(m.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const ms=4,Y_=[.125,.215,.35,.446,.526,.582],Ks=20,gT=256,pl=new Yv,W_=new Ce;let Vd=null,Xd=0,kd=0,qd=!1;const _T=new at;class j_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=_T}=f;Vd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,r,c,x,d),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vd,Xd,kd),this._renderer.xr.enabled=qd,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:fo,format:Ii,colorSpace:co,depthBuffer:!1},c=Z_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vT(f)),this._blurMaterial=yT(f,e,i),this._ggxMaterial=ST(f,e,i)}return c}_compileMaterial(e){const i=new Ua(new hi,e);this._renderer.compile(i,pl)}_sceneToCubeUV(e,i,r,c,f){const x=new Ti(90,1,i,r),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(W_),p.toneMapping=xs,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(c),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ua(new po,new zv({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,y=R.material;let v=!1;const L=e.background;L?L.isColor&&(y.color.copy(L),e.background=null,v=!0):(y.color.copy(W_),v=!0);for(let U=0;U<6;U++){const D=U%3;D===0?(x.up.set(0,m[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+_[U],f.y,f.z)):D===1?(x.up.set(0,0,m[U]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+_[U],f.z)):(x.up.set(0,m[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+_[U]));const P=this._cubeSize;to(c,D*P,U>2?P:0,P,P),p.setRenderTarget(c),v&&p.render(R,x),p.render(e,x)}p.toneMapping=M,p.autoClear=S,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===oo||e.mapping===lo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K_());const f=c?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const x=this._cubeSize;to(i,0,0,3*x,2*x),r.setRenderTarget(i),r.render(h,pl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const c=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const x=h.uniforms,m=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),p=Math.sqrt(m*m-_*_),S=.05+m*.95,M=p*S,{_lodMax:T}=this,R=this._sizeLods[r],y=3*R*(r>T-ms?r-T+ms:0),v=4*(this._cubeSize-R);x.envMap.value=e.texture,x.roughness.value=M,x.mipInt.value=T-i,to(f,y,v,3*R,2*R),c.setRenderTarget(f),c.render(d,pl),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-r,to(e,y,v,3*R,2*R),c.setRenderTarget(e),c.render(d,pl)}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const x=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const _=3,p=this._lodMeshes[c];p.material=m;const S=m.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ks-1),R=f/T,y=isFinite(f)?1+Math.floor(_*R):Ks;y>Ks&&de(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ks}`);const v=[];let L=0;for(let z=0;z<Ks;++z){const X=z/R,w=Math.exp(-X*X/2);v.push(w),z===0?L+=w:z<y&&(L+=2*w)}for(let z=0;z<v.length;z++)v[z]=v[z]/L;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:U}=this;S.dTheta.value=T,S.mipInt.value=U-r;const D=this._sizeLods[c],P=3*D*(c>U-ms?c-U+ms:0),N=4*(this._cubeSize-D);to(i,P,N,3*D,2*D),x.setRenderTarget(i),x.render(p,pl)}}function vT(o){const e=[],i=[],r=[];let c=o;const f=o-ms+1+Y_.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);e.push(d);let x=1/d;h>o-ms?x=Y_[h-o+ms-1]:h===0&&(x=0),i.push(x);const m=1/(d-2),_=-m,p=1+m,S=[_,_,p,_,p,p,_,_,p,p,_,p],M=6,T=6,R=3,y=2,v=1,L=new Float32Array(R*T*M),U=new Float32Array(y*T*M),D=new Float32Array(v*T*M);for(let N=0;N<M;N++){const z=N%3*2/3-1,X=N>2?0:-1,w=[z,X,0,z+2/3,X,0,z+2/3,X+1,0,z,X,0,z+2/3,X+1,0,z,X+1,0];L.set(w,R*T*N),U.set(S,y*T*N);const A=[N,N,N,N,N,N];D.set(A,v*T*N)}const P=new hi;P.setAttribute("position",new ta(L,R)),P.setAttribute("uv",new ta(U,y)),P.setAttribute("faceIndex",new ta(D,v)),r.push(new Ua(P,null)),c>ms&&c--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function Z_(o,e,i){const r=new tr(o,e,i);return r.texture.mapping=Pu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function to(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function ST(o,e,i){return new Na({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function yT(o,e,i){const r=new Float32Array(Ks),c=new at(0,1,0);return new Na({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function K_(){return new Na({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function Q_(){return new Na({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function MT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const x=d.mapping,m=x===ip||x===ap,_=x===oo||x===lo;if(m||_){let p=e.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new j_(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new j_(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function c(d){let x=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&x++;return x===m}function f(d){const x=d.target;x.removeEventListener("dispose",f);const m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function bT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const c=o.getExtension(r);return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&yl("WebGLRenderer: "+r+" extension not supported."),c}}}function ET(o,e,i,r){const c={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete c[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(p,S){return c[S.id]===!0||(S.addEventListener("dispose",h),c[S.id]=!0,i.memory.geometries++),S}function x(p){const S=p.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function m(p){const S=[],M=p.index,T=p.attributes.position;let R=0;if(M!==null){const L=M.array;R=M.version;for(let U=0,D=L.length;U<D;U+=3){const P=L[U+0],N=L[U+1],z=L[U+2];S.push(P,N,N,z,z,P)}}else if(T!==void 0){const L=T.array;R=T.version;for(let U=0,D=L.length/3-1;U<D;U+=3){const P=U+0,N=U+1,z=U+2;S.push(P,N,N,z,z,P)}}else return;const y=new(Nv(S)?Bv:Iv)(S,1);y.version=R;const v=f.get(p);v&&e.remove(v),f.set(p,y)}function _(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:x,getWireframeAttribute:_}}function TT(o,e,i){let r;function c(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function x(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function m(S,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,S*h,T),i.update(M,r,T))}function _(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,T);let y=0;for(let v=0;v<T;v++)y+=M[v];i.update(y,r,1)}function p(S,M,T,R){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)m(S[v]/h,M[v],R[v]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,R,0,T);let v=0;for(let L=0;L<T;L++)v+=M[L]*R[L];i.update(v,r,1)}}this.setMode=c,this.setIndex=d,this.render=x,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function AT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function RT(o,e,i){const r=new WeakMap,c=new rn;function f(h,d,x){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==p){let A=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",A)};var M=A;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),R===!0&&(D=2),y===!0&&(D=3);let P=d.attributes.position.count*D,N=1;P>e.maxTextureSize&&(N=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const z=new Float32Array(P*N*4*p),X=new Lv(z,P,N,p);X.type=Ca,X.needsUpdate=!0;const w=D*4;for(let G=0;G<p;G++){const Z=v[G],st=L[G],pt=U[G],ft=P*N*4*G;for(let q=0;q<Z.count;q++){const ot=q*w;T===!0&&(c.fromBufferAttribute(Z,q),z[ft+ot+0]=c.x,z[ft+ot+1]=c.y,z[ft+ot+2]=c.z,z[ft+ot+3]=0),R===!0&&(c.fromBufferAttribute(st,q),z[ft+ot+4]=c.x,z[ft+ot+5]=c.y,z[ft+ot+6]=c.z,z[ft+ot+7]=0),y===!0&&(c.fromBufferAttribute(pt,q),z[ft+ot+8]=c.x,z[ft+ot+9]=c.y,z[ft+ot+10]=c.z,z[ft+ot+11]=pt.itemSize===4?c.w:1)}}S={count:p,texture:X,size:new pe(P,N)},r.set(d,S),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const R=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",R),x.getUniforms().setValue(o,"morphTargetInfluences",m)}x.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function CT(o,e,i,r){let c=new WeakMap;function f(x){const m=r.render.frame,_=x.geometry,p=e.get(x,_);if(c.get(p)!==m&&(e.update(p),c.set(p,m)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),c.get(x)!==m&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),c.set(x,m))),x.isSkinnedMesh){const S=x.skeleton;c.get(S)!==m&&(S.update(),c.set(S,m))}return p}function h(){c=new WeakMap}function d(x){const m=x.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:h}}const jv=new qn,J_=new Xv(1,1),Zv=new Lv,Kv=new Wb,Qv=new Gv,$_=[],tv=[],ev=new Float32Array(16),nv=new Float32Array(9),iv=new Float32Array(4);function mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=$_[c];if(f===void 0&&(f=new Float32Array(c),$_[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Bu(o,e){let i=tv[e];i===void 0&&(i=new Int32Array(e),tv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function wT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function DT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function NT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function LT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;iv.set(r),o.uniformMatrix2fv(this.addr,!1,iv),yn(i,r)}}function OT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;nv.set(r),o.uniformMatrix3fv(this.addr,!1,nv),yn(i,r)}}function PT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;ev.set(r),o.uniformMatrix4fv(this.addr,!1,ev),yn(i,r)}}function zT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function BT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function FT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function HT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function GT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function kT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(J_.compareFunction=Uv,f=J_):f=jv,i.setTexture2D(e||f,c)}function qT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||Kv,c)}function YT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||Qv,c)}function WT(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||Zv,c)}function jT(o){switch(o){case 5126:return wT;case 35664:return DT;case 35665:return UT;case 35666:return NT;case 35674:return LT;case 35675:return OT;case 35676:return PT;case 5124:case 35670:return zT;case 35667:case 35671:return IT;case 35668:case 35672:return BT;case 35669:case 35673:return FT;case 5125:return HT;case 36294:return GT;case 36295:return VT;case 36296:return XT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return qT;case 35680:case 36300:case 36308:case 36293:return YT;case 36289:case 36303:case 36311:case 36292:return WT}}function ZT(o,e){o.uniform1fv(this.addr,e)}function KT(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function QT(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function JT(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function $T(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function tA(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function eA(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function nA(o,e){o.uniform1iv(this.addr,e)}function iA(o,e){o.uniform2iv(this.addr,e)}function aA(o,e){o.uniform3iv(this.addr,e)}function sA(o,e){o.uniform4iv(this.addr,e)}function rA(o,e){o.uniform1uiv(this.addr,e)}function oA(o,e){o.uniform2uiv(this.addr,e)}function lA(o,e){o.uniform3uiv(this.addr,e)}function cA(o,e){o.uniform4uiv(this.addr,e)}function uA(o,e,i){const r=this.cache,c=e.length,f=Bu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||jv,f[h])}function fA(o,e,i){const r=this.cache,c=e.length,f=Bu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||Kv,f[h])}function hA(o,e,i){const r=this.cache,c=e.length,f=Bu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||Qv,f[h])}function dA(o,e,i){const r=this.cache,c=e.length,f=Bu(i,c);Sn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||Zv,f[h])}function pA(o){switch(o){case 5126:return ZT;case 35664:return KT;case 35665:return QT;case 35666:return JT;case 35674:return $T;case 35675:return tA;case 35676:return eA;case 5124:case 35670:return nA;case 35667:case 35671:return iA;case 35668:case 35672:return aA;case 35669:case 35673:return sA;case 5125:return rA;case 36294:return oA;case 36295:return lA;case 36296:return cA;case 35678:case 36198:case 36298:case 36306:case 35682:return uA;case 35679:case 36299:case 36307:return fA;case 35680:case 36300:case 36308:case 36293:return hA;case 36289:case 36303:case 36311:case 36292:return dA}}class mA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=jT(i.type)}}class xA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=pA(i.type)}}class gA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const Yd=/(\w+)(\])?(\[|\.)?/g;function av(o,e){o.seq.push(e),o.map[e.id]=e}function _A(o,e,i){const r=o.name,c=r.length;for(Yd.lastIndex=0;;){const f=Yd.exec(r),h=Yd.lastIndex;let d=f[1];const x=f[2]==="]",m=f[3];if(x&&(d=d|0),m===void 0||m==="["&&h+2===c){av(i,m===void 0?new mA(d,o,e):new xA(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new gA(d),av(i,p)),i=p}}}class Au{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);_A(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],x=r[d.id];x.needsUpdate!==!1&&d.setValue(e,x.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function sv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const vA=37297;let SA=0;function yA(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const rv=new ge;function MA(o){Oe._getMatrix(rv,Oe.workingColorSpace,o);const e=`mat3( ${rv.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Cu:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function ov(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+yA(o.getShaderSource(e),d)}else return f}function bA(o,e){const i=MA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function EA(o,e){let i;switch(e){case Sb:i="Linear";break;case yb:i="Reinhard";break;case Mb:i="Cineon";break;case bb:i="ACESFilmic";break;case Tb:i="AgX";break;case Ab:i="Neutral";break;case Eb:i="Custom";break;default:de("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _u=new at;function TA(){Oe.getLuminanceCoefficients(_u);const o=_u.x.toFixed(4),e=_u.y.toFixed(4),i=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function RA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function CA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function xl(o){return o!==""}function lv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wA=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(o){return o.replace(wA,UA)}const DA=new Map;function UA(o,e){let i=ve[e];if(i===void 0){const r=DA.get(e);if(r!==void 0)i=ve[r],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zp(i)}const NA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uv(o){return o.replace(NA,LA)}function LA(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function fv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function OA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Sv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===$M?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function PA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function IA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case yv:e="ENVMAP_BLENDING_MULTIPLY";break;case _b:e="ENVMAP_BLENDING_MIX";break;case vb:e="ENVMAP_BLENDING_ADD";break}return e}function BA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function FA(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const x=OA(i),m=PA(i),_=zA(i),p=IA(i),S=BA(i),M=AA(i),T=RA(f),R=c.createProgram();let y,v,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),v.length>0&&(v+=`
`)):(y=[fv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),v=[fv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==xs?"#define TONE_MAPPING":"",i.toneMapping!==xs?ve.tonemapping_pars_fragment:"",i.toneMapping!==xs?EA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,bA("linearToOutputTexel",i.outputColorSpace),TA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),h=zp(h),h=lv(h,i),h=cv(h,i),d=zp(d),d=lv(d,i),d=cv(d,i),h=uv(h),d=uv(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===v_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===v_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=L+y+h,D=L+v+d,P=sv(c,c.VERTEX_SHADER,U),N=sv(c,c.FRAGMENT_SHADER,D);c.attachShader(R,P),c.attachShader(R,N),i.index0AttributeName!==void 0?c.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(R,0,"position"),c.linkProgram(R);function z(G){if(o.debug.checkShaderErrors){const Z=c.getProgramInfoLog(R)||"",st=c.getShaderInfoLog(P)||"",pt=c.getShaderInfoLog(N)||"",ft=Z.trim(),q=st.trim(),ot=pt.trim();let J=!0,vt=!0;if(c.getProgramParameter(R,c.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,R,P,N);else{const _t=ov(c,P,"vertex"),ht=ov(c,N,"fragment");un("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(R,c.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ft+`
`+_t+`
`+ht)}else ft!==""?de("WebGLProgram: Program Info Log:",ft):(q===""||ot==="")&&(vt=!1);vt&&(G.diagnostics={runnable:J,programLog:ft,vertexShader:{log:q,prefix:y},fragmentShader:{log:ot,prefix:v}})}c.deleteShader(P),c.deleteShader(N),X=new Au(c,R),w=CA(c,R)}let X;this.getUniforms=function(){return X===void 0&&z(this),X};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=c.getProgramParameter(R,vA)),A},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=SA++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=P,this.fragmentShader=N,this}let HA=0;class GA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new VA(e),i.set(e,r)),r}}class VA{constructor(e){this.id=HA++,this.code=e,this.usedTimes=0}}function XA(o,e,i,r,c,f,h){const d=new Ov,x=new GA,m=new Set,_=[],p=c.logarithmicDepthBuffer,S=c.vertexTextures;let M=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function y(w,A,G,Z,st){const pt=Z.fog,ft=st.geometry,q=w.isMeshStandardMaterial?Z.environment:null,ot=(w.isMeshStandardMaterial?i:e).get(w.envMap||q),J=ot&&ot.mapping===Pu?ot.image.height:null,vt=T[w.type];w.precision!==null&&(M=c.getMaxPrecision(w.precision),M!==w.precision&&de("WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const _t=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,ht=_t!==void 0?_t.length:0;let Ct=0;ft.morphAttributes.position!==void 0&&(Ct=1),ft.morphAttributes.normal!==void 0&&(Ct=2),ft.morphAttributes.color!==void 0&&(Ct=3);let Ht,B,ct,W;if(vt){const De=Ji[vt];Ht=De.vertexShader,B=De.fragmentShader}else Ht=w.vertexShader,B=w.fragmentShader,x.update(w),ct=x.getVertexShaderID(w),W=x.getFragmentShaderID(w);const tt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Dt=st.isInstancedMesh===!0,Rt=st.isBatchedMesh===!0,bt=!!w.map,kt=!!w.matcap,ce=!!ot,Xe=!!w.aoMap,H=!!w.lightMap,ue=!!w.bumpMap,te=!!w.normalMap,ne=!!w.displacementMap,Gt=!!w.emissiveMap,Be=!!w.metalnessMap,jt=!!w.roughnessMap,oe=w.anisotropy>0,O=w.clearcoat>0,E=w.dispersion>0,nt=w.iridescence>0,gt=w.sheen>0,Mt=w.transmission>0,dt=oe&&!!w.anisotropyMap,qt=O&&!!w.clearcoatMap,Pt=O&&!!w.clearcoatNormalMap,Jt=O&&!!w.clearcoatRoughnessMap,Zt=nt&&!!w.iridescenceMap,Et=nt&&!!w.iridescenceThicknessMap,Ut=gt&&!!w.sheenColorMap,ie=gt&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Vt=!!w.specularColorMap,le=!!w.specularIntensityMap,F=Mt&&!!w.transmissionMap,zt=Mt&&!!w.thicknessMap,Nt=!!w.gradientMap,Lt=!!w.alphaMap,Tt=w.alphaTest>0,St=!!w.alphaHash,Yt=!!w.extensions;let fe=xs;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(fe=o.toneMapping);const We={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:Ht,fragmentShader:B,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&st._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&st.instanceColor!==null,instancingMorph:Dt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:tt===null?o.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:co,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:kt,envMap:ce,envMapMode:ce&&ot.mapping,envMapCubeUVHeight:J,aoMap:Xe,lightMap:H,bumpMap:ue,normalMap:te,displacementMap:S&&ne,emissiveMap:Gt,normalMapObjectSpace:te&&w.normalMapType===Db,normalMapTangentSpace:te&&w.normalMapType===Dv,metalnessMap:Be,roughnessMap:jt,anisotropy:oe,anisotropyMap:dt,clearcoat:O,clearcoatMap:qt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Jt,dispersion:E,iridescence:nt,iridescenceMap:Zt,iridescenceThicknessMap:Et,sheen:gt,sheenColorMap:Ut,sheenRoughnessMap:ie,specularMap:ee,specularColorMap:Vt,specularIntensityMap:le,transmission:Mt,transmissionMap:F,thicknessMap:zt,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===ao&&w.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Tt,alphaHash:St,combine:w.combine,mapUv:bt&&R(w.map.channel),aoMapUv:Xe&&R(w.aoMap.channel),lightMapUv:H&&R(w.lightMap.channel),bumpMapUv:ue&&R(w.bumpMap.channel),normalMapUv:te&&R(w.normalMap.channel),displacementMapUv:ne&&R(w.displacementMap.channel),emissiveMapUv:Gt&&R(w.emissiveMap.channel),metalnessMapUv:Be&&R(w.metalnessMap.channel),roughnessMapUv:jt&&R(w.roughnessMap.channel),anisotropyMapUv:dt&&R(w.anisotropyMap.channel),clearcoatMapUv:qt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ie&&R(w.sheenRoughnessMap.channel),specularMapUv:ee&&R(w.specularMap.channel),specularColorMapUv:Vt&&R(w.specularColorMap.channel),specularIntensityMapUv:le&&R(w.specularIntensityMap.channel),transmissionMapUv:F&&R(w.transmissionMap.channel),thicknessMapUv:zt&&R(w.thicknessMap.channel),alphaMapUv:Lt&&R(w.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(te||oe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ft.attributes.uv&&(bt||Lt),fog:!!pt,useFog:w.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:yt,skinning:st.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ct,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===qe,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Aa,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Yt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&w.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function v(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)A.push(G),A.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(L(A,w),U(A,w),A.push(o.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function L(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function U(w,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),A.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reversedDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const A=T[w.type];let G;if(A){const Z=Ji[A];G=rE.clone(Z.uniforms)}else G=w.uniforms;return G}function P(w,A){let G;for(let Z=0,st=_.length;Z<st;Z++){const pt=_[Z];if(pt.cacheKey===A){G=pt,++G.usedTimes;break}}return G===void 0&&(G=new FA(o,A,w,f),_.push(G)),G}function N(w){if(--w.usedTimes===0){const A=_.indexOf(w);_[A]=_[_.length-1],_.pop(),w.destroy()}}function z(w){x.remove(w)}function X(){x.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:P,releaseProgram:N,releaseShaderCache:z,programs:_,dispose:X}}function kA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function qA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function hv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function dv(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(p,S,M,T,R,y){let v=o[e];return v===void 0?(v={id:p.id,object:p,geometry:S,material:M,groupOrder:T,renderOrder:p.renderOrder,z:R,group:y},o[e]=v):(v.id=p.id,v.object=p,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=p.renderOrder,v.z=R,v.group=y),e++,v}function d(p,S,M,T,R,y){const v=h(p,S,M,T,R,y);M.transmission>0?r.push(v):M.transparent===!0?c.push(v):i.push(v)}function x(p,S,M,T,R,y){const v=h(p,S,M,T,R,y);M.transmission>0?r.unshift(v):M.transparent===!0?c.unshift(v):i.unshift(v)}function m(p,S){i.length>1&&i.sort(p||qA),r.length>1&&r.sort(S||hv),c.length>1&&c.sort(S||hv)}function _(){for(let p=e,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:x,finish:_,sort:m}}function YA(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new dv,o.set(r,[h])):c>=f.length?(h=new dv,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function WA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ce};break;case"SpotLight":i={position:new at,direction:new at,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function jA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let ZA=0;function KA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function QA(o){const e=new WA,i=jA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new at);const c=new at,f=new on,h=new on;function d(m){let _=0,p=0,S=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let M=0,T=0,R=0,y=0,v=0,L=0,U=0,D=0,P=0,N=0,z=0;m.sort(KA);for(let w=0,A=m.length;w<A;w++){const G=m[w],Z=G.color,st=G.intensity,pt=G.distance,ft=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=Z.r*st,p+=Z.g*st,S+=Z.b*st;else if(G.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(G.sh.coefficients[q],st);z++}else if(G.isDirectionalLight){const q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ot=G.shadow,J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,r.directionalShadow[M]=J,r.directionalShadowMap[M]=ft,r.directionalShadowMatrix[M]=G.shadow.matrix,L++}r.directional[M]=q,M++}else if(G.isSpotLight){const q=e.get(G);q.position.setFromMatrixPosition(G.matrixWorld),q.color.copy(Z).multiplyScalar(st),q.distance=pt,q.coneCos=Math.cos(G.angle),q.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),q.decay=G.decay,r.spot[R]=q;const ot=G.shadow;if(G.map&&(r.spotLightMap[P]=G.map,P++,ot.updateMatrices(G),G.castShadow&&N++),r.spotLightMatrix[R]=ot.matrix,G.castShadow){const J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,r.spotShadow[R]=J,r.spotShadowMap[R]=ft,D++}R++}else if(G.isRectAreaLight){const q=e.get(G);q.color.copy(Z).multiplyScalar(st),q.halfWidth.set(G.width*.5,0,0),q.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=q,y++}else if(G.isPointLight){const q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),q.distance=G.distance,q.decay=G.decay,G.castShadow){const ot=G.shadow,J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,r.pointShadow[T]=J,r.pointShadowMap[T]=ft,r.pointShadowMatrix[T]=G.shadow.matrix,U++}r.point[T]=q,T++}else if(G.isHemisphereLight){const q=e.get(G);q.skyColor.copy(G.color).multiplyScalar(st),q.groundColor.copy(G.groundColor).multiplyScalar(st),r.hemi[v]=q,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=p,r.ambient[2]=S;const X=r.hash;(X.directionalLength!==M||X.pointLength!==T||X.spotLength!==R||X.rectAreaLength!==y||X.hemiLength!==v||X.numDirectionalShadows!==L||X.numPointShadows!==U||X.numSpotShadows!==D||X.numSpotMaps!==P||X.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=R,r.rectArea.length=y,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=D+P-N,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=z,X.directionalLength=M,X.pointLength=T,X.spotLength=R,X.rectAreaLength=y,X.hemiLength=v,X.numDirectionalShadows=L,X.numPointShadows=U,X.numSpotShadows=D,X.numSpotMaps=P,X.numLightProbes=z,r.version=ZA++)}function x(m,_){let p=0,S=0,M=0,T=0,R=0;const y=_.matrixWorldInverse;for(let v=0,L=m.length;v<L;v++){const U=m[v];if(U.isDirectionalLight){const D=r.directional[p];D.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),p++}else if(U.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(U.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const D=r.point[S];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),S++}else if(U.isHemisphereLight){const D=r.hemi[R];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(y),R++}}}return{setup:d,setupView:x,state:r}}function pv(o){const e=new QA(o),i=[],r=[];function c(_){m.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function x(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:m,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function JA(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new pv(o),e.set(c,[d])):f>=h.length?(d=new pv(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const $A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`;function e2(o,e,i){let r=new Zp;const c=new pe,f=new pe,h=new rn,d=new SE({depthPacking:wb}),x=new yE,m={},_=i.maxTextureSize,p={[gs]:ti,[ti]:gs,[Aa]:Aa},S=new Na({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:$A,fragmentShader:t2}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new hi;T.setAttribute("position",new ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ua(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sv;let v=this.type;this.render=function(N,z,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const w=o.getRenderTarget(),A=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(wa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const st=v!==Ta&&this.type===Ta,pt=v===Ta&&this.type!==Ta;for(let ft=0,q=N.length;ft<q;ft++){const ot=N[ft],J=ot.shadow;if(J===void 0){de("WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const vt=J.getFrameExtents();if(c.multiply(vt),f.copy(J.mapSize),(c.x>_||c.y>_)&&(c.x>_&&(f.x=Math.floor(_/vt.x),c.x=f.x*vt.x,J.mapSize.x=f.x),c.y>_&&(f.y=Math.floor(_/vt.y),c.y=f.y*vt.y,J.mapSize.y=f.y)),J.map===null||st===!0||pt===!0){const ht=this.type!==Ta?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new tr(c.x,c.y,ht),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const _t=J.getViewportCount();for(let ht=0;ht<_t;ht++){const Ct=J.getViewport(ht);h.set(f.x*Ct.x,f.y*Ct.y,f.x*Ct.z,f.y*Ct.w),Z.viewport(h),J.updateMatrices(ot,ht),r=J.getFrustum(),D(z,X,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Ta&&L(J,X),J.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(w,A,G)};function L(N,z){const X=e.update(R);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new tr(c.x,c.y)),S.uniforms.shadow_pass.value=N.map.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(z,null,X,S,R,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(z,null,X,M,R,null)}function U(N,z,X,w){let A=null;const G=X.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)A=G;else if(A=X.isPointLight===!0?x:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=A.uuid,st=z.uuid;let pt=m[Z];pt===void 0&&(pt={},m[Z]=pt);let ft=pt[st];ft===void 0&&(ft=A.clone(),pt[st]=ft,z.addEventListener("dispose",P)),A=ft}if(A.visible=z.visible,A.wireframe=z.wireframe,w===Ta?A.side=z.shadowSide!==null?z.shadowSide:z.side:A.side=z.shadowSide!==null?z.shadowSide:p[z.side],A.alphaMap=z.alphaMap,A.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,A.map=z.map,A.clipShadows=z.clipShadows,A.clippingPlanes=z.clippingPlanes,A.clipIntersection=z.clipIntersection,A.displacementMap=z.displacementMap,A.displacementScale=z.displacementScale,A.displacementBias=z.displacementBias,A.wireframeLinewidth=z.wireframeLinewidth,A.linewidth=z.linewidth,X.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Z=o.properties.get(A);Z.light=X}return A}function D(N,z,X,w,A){if(N.visible===!1)return;if(N.layers.test(z.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&A===Ta)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,N.matrixWorld);const st=e.update(N),pt=N.material;if(Array.isArray(pt)){const ft=st.groups;for(let q=0,ot=ft.length;q<ot;q++){const J=ft[q],vt=pt[J.materialIndex];if(vt&&vt.visible){const _t=U(N,vt,w,A);N.onBeforeShadow(o,N,z,X,st,_t,J),o.renderBufferDirect(X,null,st,_t,N,J),N.onAfterShadow(o,N,z,X,st,_t,J)}}}else if(pt.visible){const ft=U(N,pt,w,A);N.onBeforeShadow(o,N,z,X,st,ft,null),o.renderBufferDirect(X,null,st,ft,N,null),N.onAfterShadow(o,N,z,X,st,ft,null)}}const Z=N.children;for(let st=0,pt=Z.length;st<pt;st++)D(Z[st],z,X,w,A)}function P(N){N.target.removeEventListener("dispose",P);for(const X in m){const w=m[X],A=N.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const n2={[Kd]:Qd,[Jd]:ep,[$d]:np,[ro]:tp,[Qd]:Kd,[ep]:Jd,[np]:$d,[tp]:ro};function i2(o,e){function i(){let F=!1;const zt=new rn;let Nt=null;const Lt=new rn(0,0,0,0);return{setMask:function(Tt){Nt!==Tt&&!F&&(o.colorMask(Tt,Tt,Tt,Tt),Nt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,St,Yt,fe,We){We===!0&&(Tt*=fe,St*=fe,Yt*=fe),zt.set(Tt,St,Yt,fe),Lt.equals(zt)===!1&&(o.clearColor(Tt,St,Yt,fe),Lt.copy(zt))},reset:function(){F=!1,Nt=null,Lt.set(-1,0,0,0)}}}function r(){let F=!1,zt=!1,Nt=null,Lt=null,Tt=null;return{setReversed:function(St){if(zt!==St){const Yt=e.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),zt=St;const fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return zt},setTest:function(St){St?tt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(St){Nt!==St&&!F&&(o.depthMask(St),Nt=St)},setFunc:function(St){if(zt&&(St=n2[St]),Lt!==St){switch(St){case Kd:o.depthFunc(o.NEVER);break;case Qd:o.depthFunc(o.ALWAYS);break;case Jd:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case $d:o.depthFunc(o.EQUAL);break;case tp:o.depthFunc(o.GEQUAL);break;case ep:o.depthFunc(o.GREATER);break;case np:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=St}},setLocked:function(St){F=St},setClear:function(St){Tt!==St&&(zt&&(St=1-St),o.clearDepth(St),Tt=St)},reset:function(){F=!1,Nt=null,Lt=null,Tt=null,zt=!1}}}function c(){let F=!1,zt=null,Nt=null,Lt=null,Tt=null,St=null,Yt=null,fe=null,We=null;return{setTest:function(De){F||(De?tt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(De){zt!==De&&!F&&(o.stencilMask(De),zt=De)},setFunc:function(De,tn,fn){(Nt!==De||Lt!==tn||Tt!==fn)&&(o.stencilFunc(De,tn,fn),Nt=De,Lt=tn,Tt=fn)},setOp:function(De,tn,fn){(St!==De||Yt!==tn||fe!==fn)&&(o.stencilOp(De,tn,fn),St=De,Yt=tn,fe=fn)},setLocked:function(De){F=De},setClear:function(De){We!==De&&(o.clearStencil(De),We=De)},reset:function(){F=!1,zt=null,Nt=null,Lt=null,Tt=null,St=null,Yt=null,fe=null,We=null}}}const f=new i,h=new r,d=new c,x=new WeakMap,m=new WeakMap;let _={},p={},S=new WeakMap,M=[],T=null,R=!1,y=null,v=null,L=null,U=null,D=null,P=null,N=null,z=new Ce(0,0,0),X=0,w=!1,A=null,G=null,Z=null,st=null,pt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ot>=2);let vt=null,_t={};const ht=o.getParameter(o.SCISSOR_BOX),Ct=o.getParameter(o.VIEWPORT),Ht=new rn().fromArray(ht),B=new rn().fromArray(Ct);function ct(F,zt,Nt,Lt){const Tt=new Uint8Array(4),St=o.createTexture();o.bindTexture(F,St),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<Nt;Yt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(zt+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return St}const W={};W[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),W[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),W[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),tt(o.DEPTH_TEST),h.setFunc(ro),ue(!1),te(d_),tt(o.CULL_FACE),Xe(wa);function tt(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function yt(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function Dt(F,zt){return p[F]!==zt?(o.bindFramebuffer(F,zt),p[F]=zt,F===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=zt),F===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Rt(F,zt){let Nt=M,Lt=!1;if(F){Nt=S.get(zt),Nt===void 0&&(Nt=[],S.set(zt,Nt));const Tt=F.textures;if(Nt.length!==Tt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Yt=Tt.length;St<Yt;St++)Nt[St]=o.COLOR_ATTACHMENT0+St;Nt.length=Tt.length,Lt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(Nt)}function bt(F){return T!==F?(o.useProgram(F),T=F,!0):!1}const kt={[Zs]:o.FUNC_ADD,[eb]:o.FUNC_SUBTRACT,[nb]:o.FUNC_REVERSE_SUBTRACT};kt[ib]=o.MIN,kt[ab]=o.MAX;const ce={[sb]:o.ZERO,[rb]:o.ONE,[ob]:o.SRC_COLOR,[jd]:o.SRC_ALPHA,[db]:o.SRC_ALPHA_SATURATE,[fb]:o.DST_COLOR,[cb]:o.DST_ALPHA,[lb]:o.ONE_MINUS_SRC_COLOR,[Zd]:o.ONE_MINUS_SRC_ALPHA,[hb]:o.ONE_MINUS_DST_COLOR,[ub]:o.ONE_MINUS_DST_ALPHA,[pb]:o.CONSTANT_COLOR,[mb]:o.ONE_MINUS_CONSTANT_COLOR,[xb]:o.CONSTANT_ALPHA,[gb]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(F,zt,Nt,Lt,Tt,St,Yt,fe,We,De){if(F===wa){R===!0&&(yt(o.BLEND),R=!1);return}if(R===!1&&(tt(o.BLEND),R=!0),F!==tb){if(F!==y||De!==w){if((v!==Zs||D!==Zs)&&(o.blendEquation(o.FUNC_ADD),v=Zs,D=Zs),De)switch(F){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case p_:o.blendFunc(o.ONE,o.ONE);break;case m_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case x_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",F);break}else switch(F){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case p_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case m_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case x_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",F);break}L=null,U=null,P=null,N=null,z.set(0,0,0),X=0,y=F,w=De}return}Tt=Tt||zt,St=St||Nt,Yt=Yt||Lt,(zt!==v||Tt!==D)&&(o.blendEquationSeparate(kt[zt],kt[Tt]),v=zt,D=Tt),(Nt!==L||Lt!==U||St!==P||Yt!==N)&&(o.blendFuncSeparate(ce[Nt],ce[Lt],ce[St],ce[Yt]),L=Nt,U=Lt,P=St,N=Yt),(fe.equals(z)===!1||We!==X)&&(o.blendColor(fe.r,fe.g,fe.b,We),z.copy(fe),X=We),y=F,w=!1}function H(F,zt){F.side===Aa?yt(o.CULL_FACE):tt(o.CULL_FACE);let Nt=F.side===ti;zt&&(Nt=!Nt),ue(Nt),F.blending===ao&&F.transparent===!1?Xe(wa):Xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Lt=F.stencilWrite;d.setTest(Lt),Lt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){A!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),A=F)}function te(F){F!==QM?(tt(o.CULL_FACE),F!==G&&(F===d_?o.cullFace(o.BACK):F===JM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),G=F}function ne(F){F!==Z&&(q&&o.lineWidth(F),Z=F)}function Gt(F,zt,Nt){F?(tt(o.POLYGON_OFFSET_FILL),(st!==zt||pt!==Nt)&&(o.polygonOffset(zt,Nt),st=zt,pt=Nt)):yt(o.POLYGON_OFFSET_FILL)}function Be(F){F?tt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function jt(F){F===void 0&&(F=o.TEXTURE0+ft-1),vt!==F&&(o.activeTexture(F),vt=F)}function oe(F,zt,Nt){Nt===void 0&&(vt===null?Nt=o.TEXTURE0+ft-1:Nt=vt);let Lt=_t[Nt];Lt===void 0&&(Lt={type:void 0,texture:void 0},_t[Nt]=Lt),(Lt.type!==F||Lt.texture!==zt)&&(vt!==Nt&&(o.activeTexture(Nt),vt=Nt),o.bindTexture(F,zt||W[F]),Lt.type=F,Lt.texture=zt)}function O(){const F=_t[vt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function gt(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Pt(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Jt(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Zt(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Et(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ut(F){Ht.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Ht.copy(F))}function ie(F){B.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function ee(F,zt){let Nt=m.get(zt);Nt===void 0&&(Nt=new WeakMap,m.set(zt,Nt));let Lt=Nt.get(F);Lt===void 0&&(Lt=o.getUniformBlockIndex(zt,F.name),Nt.set(F,Lt))}function Vt(F,zt){const Lt=m.get(zt).get(F);x.get(zt)!==Lt&&(o.uniformBlockBinding(zt,Lt,F.__bindingPointIndex),x.set(zt,Lt))}function le(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},vt=null,_t={},p={},S=new WeakMap,M=[],T=null,R=!1,y=null,v=null,L=null,U=null,D=null,P=null,N=null,z=new Ce(0,0,0),X=0,w=!1,A=null,G=null,Z=null,st=null,pt=null,Ht.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:tt,disable:yt,bindFramebuffer:Dt,drawBuffers:Rt,useProgram:bt,setBlending:Xe,setMaterial:H,setFlipSided:ue,setCullFace:te,setLineWidth:ne,setPolygonOffset:Gt,setScissorTest:Be,activeTexture:jt,bindTexture:oe,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:nt,texImage2D:Zt,texImage3D:Et,updateUBOMapping:ee,uniformBlockBinding:Vt,texStorage2D:Pt,texStorage3D:Jt,texSubImage2D:gt,texSubImage3D:Mt,compressedTexSubImage2D:dt,compressedTexSubImage3D:qt,scissor:Ut,viewport:ie,reset:le}}function a2(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new pe,_=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return M?new OffscreenCanvas(O,E):Du("canvas")}function R(O,E,nt){let gt=1;const Mt=oe(O);if((Mt.width>nt||Mt.height>nt)&&(gt=nt/Math.max(Mt.width,Mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const dt=Math.floor(gt*Mt.width),qt=Math.floor(gt*Mt.height);p===void 0&&(p=T(dt,qt));const Pt=E?T(dt,qt):p;return Pt.width=dt,Pt.height=qt,Pt.getContext("2d").drawImage(O,0,0,dt,qt),de("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+dt+"x"+qt+")."),Pt}else return"data"in O&&de("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),O;return O}function y(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,E,nt,gt,Mt=!1){if(O!==null){if(o[O]!==void 0)return o[O];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let dt=E;if(E===o.RED&&(nt===o.FLOAT&&(dt=o.R32F),nt===o.HALF_FLOAT&&(dt=o.R16F),nt===o.UNSIGNED_BYTE&&(dt=o.R8)),E===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.R8UI),nt===o.UNSIGNED_SHORT&&(dt=o.R16UI),nt===o.UNSIGNED_INT&&(dt=o.R32UI),nt===o.BYTE&&(dt=o.R8I),nt===o.SHORT&&(dt=o.R16I),nt===o.INT&&(dt=o.R32I)),E===o.RG&&(nt===o.FLOAT&&(dt=o.RG32F),nt===o.HALF_FLOAT&&(dt=o.RG16F),nt===o.UNSIGNED_BYTE&&(dt=o.RG8)),E===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),nt===o.UNSIGNED_INT&&(dt=o.RG32UI),nt===o.BYTE&&(dt=o.RG8I),nt===o.SHORT&&(dt=o.RG16I),nt===o.INT&&(dt=o.RG32I)),E===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),nt===o.UNSIGNED_INT&&(dt=o.RGB32UI),nt===o.BYTE&&(dt=o.RGB8I),nt===o.SHORT&&(dt=o.RGB16I),nt===o.INT&&(dt=o.RGB32I)),E===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),nt===o.BYTE&&(dt=o.RGBA8I),nt===o.SHORT&&(dt=o.RGBA16I),nt===o.INT&&(dt=o.RGBA32I)),E===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),E===o.RGBA){const qt=Mt?Cu:Oe.getTransfer(gt);nt===o.FLOAT&&(dt=o.RGBA32F),nt===o.HALF_FLOAT&&(dt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(dt=qt===qe?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function D(O,E){let nt;return O?E===null||E===Js||E===_l?nt=o.DEPTH24_STENCIL8:E===Ca?nt=o.DEPTH32F_STENCIL8:E===gl&&(nt=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Js||E===_l?nt=o.DEPTH_COMPONENT24:E===Ca?nt=o.DEPTH_COMPONENT32F:E===gl&&(nt=o.DEPTH_COMPONENT16),nt}function P(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==fi&&O.minFilter!==Ai?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function N(O){const E=O.target;E.removeEventListener("dispose",N),X(E),E.isVideoTexture&&_.delete(E)}function z(O){const E=O.target;E.removeEventListener("dispose",z),A(E)}function X(O){const E=r.get(O);if(E.__webglInit===void 0)return;const nt=O.source,gt=S.get(nt);if(gt){const Mt=gt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(O),Object.keys(gt).length===0&&S.delete(nt)}r.remove(O)}function w(O){const E=r.get(O);o.deleteTexture(E.__webglTexture);const nt=O.source,gt=S.get(nt);delete gt[E.__cacheKey],h.memory.textures--}function A(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(E.__webglFramebuffer[gt]))for(let Mt=0;Mt<E.__webglFramebuffer[gt].length;Mt++)o.deleteFramebuffer(E.__webglFramebuffer[gt][Mt]);else o.deleteFramebuffer(E.__webglFramebuffer[gt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[gt])}else{if(Array.isArray(E.__webglFramebuffer))for(let gt=0;gt<E.__webglFramebuffer.length;gt++)o.deleteFramebuffer(E.__webglFramebuffer[gt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let gt=0;gt<E.__webglColorRenderbuffer.length;gt++)E.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[gt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const nt=O.textures;for(let gt=0,Mt=nt.length;gt<Mt;gt++){const dt=r.get(nt[gt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),r.remove(nt[gt])}r.remove(O)}let G=0;function Z(){G=0}function st(){const O=G;return O>=c.maxTextures&&de("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+c.maxTextures),G+=1,O}function pt(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ft(O,E){const nt=r.get(O);if(O.isVideoTexture&&Be(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){const gt=O.image;if(gt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{W(nt,O,E);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+E)}function q(O,E){const nt=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){W(nt,O,E);return}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+E)}function ot(O,E){const nt=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){W(nt,O,E);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+E)}function J(O,E){const nt=r.get(O);if(O.version>0&&nt.__version!==O.version){tt(nt,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+E)}const vt={[sp]:o.REPEAT,[Ra]:o.CLAMP_TO_EDGE,[rp]:o.MIRRORED_REPEAT},_t={[fi]:o.NEAREST,[Rb]:o.NEAREST_MIPMAP_NEAREST,[Qc]:o.NEAREST_MIPMAP_LINEAR,[Ai]:o.LINEAR,[xd]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},ht={[Ub]:o.NEVER,[Ib]:o.ALWAYS,[Nb]:o.LESS,[Uv]:o.LEQUAL,[Lb]:o.EQUAL,[zb]:o.GEQUAL,[Ob]:o.GREATER,[Pb]:o.NOTEQUAL};function Ct(O,E){if(E.type===Ca&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ai||E.magFilter===xd||E.magFilter===Qc||E.magFilter===Qs||E.minFilter===Ai||E.minFilter===xd||E.minFilter===Qc||E.minFilter===Qs)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,vt[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,vt[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,vt[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,_t[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==Qc&&E.minFilter!==Qs||E.type===Ca&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(O,E){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",N));const gt=E.source;let Mt=S.get(gt);Mt===void 0&&(Mt={},S.set(gt,Mt));const dt=pt(E);if(dt!==O.__cacheKey){Mt[dt]===void 0&&(Mt[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Mt[dt].usedTimes++;const qt=Mt[O.__cacheKey];qt!==void 0&&(Mt[O.__cacheKey].usedTimes--,qt.usedTimes===0&&w(E)),O.__cacheKey=dt,O.__webglTexture=Mt[dt].texture}return nt}function B(O,E,nt){return Math.floor(Math.floor(O/nt)/E)}function ct(O,E,nt,gt){const dt=O.updateRanges;if(dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,nt,gt,E.data);else{dt.sort((Et,Ut)=>Et.start-Ut.start);let qt=0;for(let Et=1;Et<dt.length;Et++){const Ut=dt[qt],ie=dt[Et],ee=Ut.start+Ut.count,Vt=B(ie.start,E.width,4),le=B(Ut.start,E.width,4);ie.start<=ee+1&&Vt===le&&B(ie.start+ie.count-1,E.width,4)===Vt?Ut.count=Math.max(Ut.count,ie.start+ie.count-Ut.start):(++qt,dt[qt]=ie)}dt.length=qt+1;const Pt=o.getParameter(o.UNPACK_ROW_LENGTH),Jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Zt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Et=0,Ut=dt.length;Et<Ut;Et++){const ie=dt[Et],ee=Math.floor(ie.start/4),Vt=Math.ceil(ie.count/4),le=ee%E.width,F=Math.floor(ee/E.width),zt=Vt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,le),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,le,F,zt,Nt,nt,gt,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Pt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Zt)}}function W(O,E,nt){let gt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(gt=o.TEXTURE_3D);const Mt=Ht(O,E),dt=E.source;i.bindTexture(gt,O.__webglTexture,o.TEXTURE0+nt);const qt=r.get(dt);if(dt.version!==qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+nt);const Pt=Oe.getPrimaries(Oe.workingColorSpace),Jt=E.colorSpace===ps?null:Oe.getPrimaries(E.colorSpace),Zt=E.colorSpace===ps||Pt===Jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Et=R(E.image,!1,c.maxTextureSize);Et=jt(E,Et);const Ut=f.convert(E.format,E.colorSpace),ie=f.convert(E.type);let ee=U(E.internalFormat,Ut,ie,E.colorSpace,E.isVideoTexture);Ct(gt,E);let Vt;const le=E.mipmaps,F=E.isVideoTexture!==!0,zt=qt.__version===void 0||Mt===!0,Nt=dt.dataReady,Lt=P(E,Et);if(E.isDepthTexture)ee=D(E.format===Sl,E.type),zt&&(F?i.texStorage2D(o.TEXTURE_2D,1,ee,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,Ut,ie,null));else if(E.isDataTexture)if(le.length>0){F&&zt&&i.texStorage2D(o.TEXTURE_2D,Lt,ee,le[0].width,le[0].height);for(let Tt=0,St=le.length;Tt<St;Tt++)Vt=le[Tt],F?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Vt.width,Vt.height,Ut,ie,Vt.data):i.texImage2D(o.TEXTURE_2D,Tt,ee,Vt.width,Vt.height,0,Ut,ie,Vt.data);E.generateMipmaps=!1}else F?(zt&&i.texStorage2D(o.TEXTURE_2D,Lt,ee,Et.width,Et.height),Nt&&ct(E,Et,Ut,ie)):i.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,Ut,ie,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ee,le[0].width,le[0].height,Et.depth);for(let Tt=0,St=le.length;Tt<St;Tt++)if(Vt=le[Tt],E.format!==Ii)if(Ut!==null)if(F){if(Nt)if(E.layerUpdates.size>0){const Yt=q_(Vt.width,Vt.height,E.format,E.type);for(const fe of E.layerUpdates){const We=Vt.data.subarray(fe*Yt/Vt.data.BYTES_PER_ELEMENT,(fe+1)*Yt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,fe,Vt.width,Vt.height,1,Ut,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Vt.width,Vt.height,Et.depth,Ut,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,ee,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Nt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Vt.width,Vt.height,Et.depth,Ut,ie,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,ee,Vt.width,Vt.height,Et.depth,0,Ut,ie,Vt.data)}else{F&&zt&&i.texStorage2D(o.TEXTURE_2D,Lt,ee,le[0].width,le[0].height);for(let Tt=0,St=le.length;Tt<St;Tt++)Vt=le[Tt],E.format!==Ii?Ut!==null?F?Nt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Vt.width,Vt.height,Ut,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,ee,Vt.width,Vt.height,0,Vt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Vt.width,Vt.height,Ut,ie,Vt.data):i.texImage2D(o.TEXTURE_2D,Tt,ee,Vt.width,Vt.height,0,Ut,ie,Vt.data)}else if(E.isDataArrayTexture)if(F){if(zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ee,Et.width,Et.height,Et.depth),Nt)if(E.layerUpdates.size>0){const Tt=q_(Et.width,Et.height,E.format,E.type);for(const St of E.layerUpdates){const Yt=Et.data.subarray(St*Tt/Et.data.BYTES_PER_ELEMENT,(St+1)*Tt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,Et.width,Et.height,1,Ut,ie,Yt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Ut,ie,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Et.width,Et.height,Et.depth,0,Ut,ie,Et.data);else if(E.isData3DTexture)F?(zt&&i.texStorage3D(o.TEXTURE_3D,Lt,ee,Et.width,Et.height,Et.depth),Nt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Ut,ie,Et.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Et.width,Et.height,Et.depth,0,Ut,ie,Et.data);else if(E.isFramebufferTexture){if(zt)if(F)i.texStorage2D(o.TEXTURE_2D,Lt,ee,Et.width,Et.height);else{let Tt=Et.width,St=Et.height;for(let Yt=0;Yt<Lt;Yt++)i.texImage2D(o.TEXTURE_2D,Yt,ee,Tt,St,0,Ut,ie,null),Tt>>=1,St>>=1}}else if(le.length>0){if(F&&zt){const Tt=oe(le[0]);i.texStorage2D(o.TEXTURE_2D,Lt,ee,Tt.width,Tt.height)}for(let Tt=0,St=le.length;Tt<St;Tt++)Vt=le[Tt],F?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut,ie,Vt):i.texImage2D(o.TEXTURE_2D,Tt,ee,Ut,ie,Vt);E.generateMipmaps=!1}else if(F){if(zt){const Tt=oe(Et);i.texStorage2D(o.TEXTURE_2D,Lt,ee,Tt.width,Tt.height)}Nt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ut,ie,Et)}else i.texImage2D(o.TEXTURE_2D,0,ee,Ut,ie,Et);y(E)&&v(gt),qt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function tt(O,E,nt){if(E.image.length!==6)return;const gt=Ht(O,E),Mt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const dt=r.get(Mt);if(Mt.version!==dt.__version||gt===!0){i.activeTexture(o.TEXTURE0+nt);const qt=Oe.getPrimaries(Oe.workingColorSpace),Pt=E.colorSpace===ps?null:Oe.getPrimaries(E.colorSpace),Jt=E.colorSpace===ps||qt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);const Zt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let St=0;St<6;St++)!Zt&&!Et?Ut[St]=R(E.image[St],!0,c.maxCubemapSize):Ut[St]=Et?E.image[St].image:E.image[St],Ut[St]=jt(E,Ut[St]);const ie=Ut[0],ee=f.convert(E.format,E.colorSpace),Vt=f.convert(E.type),le=U(E.internalFormat,ee,Vt,E.colorSpace),F=E.isVideoTexture!==!0,zt=dt.__version===void 0||gt===!0,Nt=Mt.dataReady;let Lt=P(E,ie);Ct(o.TEXTURE_CUBE_MAP,E);let Tt;if(Zt){F&&zt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,le,ie.width,ie.height);for(let St=0;St<6;St++){Tt=Ut[St].mipmaps;for(let Yt=0;Yt<Tt.length;Yt++){const fe=Tt[Yt];E.format!==Ii?ee!==null?F?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,fe.width,fe.height,ee,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,le,fe.width,fe.height,0,fe.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,fe.width,fe.height,ee,Vt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,le,fe.width,fe.height,0,ee,Vt,fe.data)}}}else{if(Tt=E.mipmaps,F&&zt){Tt.length>0&&Lt++;const St=oe(Ut[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,le,St.width,St.height)}for(let St=0;St<6;St++)if(Et){F?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ut[St].width,Ut[St].height,ee,Vt,Ut[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,le,Ut[St].width,Ut[St].height,0,ee,Vt,Ut[St].data);for(let Yt=0;Yt<Tt.length;Yt++){const We=Tt[Yt].image[St].image;F?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,We.width,We.height,ee,Vt,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,le,We.width,We.height,0,ee,Vt,We.data)}}else{F?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ee,Vt,Ut[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,le,ee,Vt,Ut[St]);for(let Yt=0;Yt<Tt.length;Yt++){const fe=Tt[Yt];F?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,ee,Vt,fe.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,le,ee,Vt,fe.image[St])}}}y(E)&&v(o.TEXTURE_CUBE_MAP),dt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function yt(O,E,nt,gt,Mt,dt){const qt=f.convert(nt.format,nt.colorSpace),Pt=f.convert(nt.type),Jt=U(nt.internalFormat,qt,Pt,nt.colorSpace),Zt=r.get(E),Et=r.get(nt);if(Et.__renderTarget=E,!Zt.__hasExternalTextures){const Ut=Math.max(1,E.width>>dt),ie=Math.max(1,E.height>>dt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,dt,Jt,Ut,ie,E.depth,0,qt,Pt,null):i.texImage2D(Mt,dt,Jt,Ut,ie,0,qt,Pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Gt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Mt,Et.__webglTexture,0,ne(E)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Mt,Et.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(O,E,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const gt=E.depthTexture,Mt=gt&&gt.isDepthTexture?gt.type:null,dt=D(E.stencilBuffer,Mt),qt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=ne(E);Gt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pt,dt,E.width,E.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,dt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,dt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,O)}else{const gt=E.textures;for(let Mt=0;Mt<gt.length;Mt++){const dt=gt[Mt],qt=f.convert(dt.format,dt.colorSpace),Pt=f.convert(dt.type),Jt=U(dt.internalFormat,qt,Pt,dt.colorSpace),Zt=ne(E);nt&&Gt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,Jt,E.width,E.height):Gt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt,Jt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Jt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(E.depthTexture);gt.__renderTarget=E,(!gt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ft(E.depthTexture,0);const Mt=gt.__webglTexture,dt=ne(E);if(E.depthTexture.format===vl)Gt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(E.depthTexture.format===Sl)Gt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function bt(O){const E=r.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const gt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),gt){const Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,gt.removeEventListener("dispose",Mt)};gt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=gt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const gt=O.texture.mipmaps;gt&&gt.length>0?Rt(E.__webglFramebuffer[0],O):Rt(E.__webglFramebuffer,O)}else if(nt){E.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[gt]),E.__webglDepthbuffer[gt]===void 0)E.__webglDepthbuffer[gt]=o.createRenderbuffer(),Dt(E.__webglDepthbuffer[gt],O,!1);else{const Mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,dt)}}else{const gt=O.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Dt(E.__webglDepthbuffer,O,!1);else{const Mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,dt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(O,E,nt){const gt=r.get(O);E!==void 0&&yt(gt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&bt(O)}function ce(O){const E=O.texture,nt=r.get(O),gt=r.get(E);O.addEventListener("dispose",z);const Mt=O.textures,dt=O.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=E.version,h.memory.textures++),dt){nt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0){nt.__webglFramebuffer[Pt]=[];for(let Jt=0;Jt<E.mipmaps.length;Jt++)nt.__webglFramebuffer[Pt][Jt]=o.createFramebuffer()}else nt.__webglFramebuffer[Pt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)nt.__webglFramebuffer[Pt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Pt=0,Jt=Mt.length;Pt<Jt;Pt++){const Zt=r.get(Mt[Pt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Mt.length;Pt++){const Jt=Mt[Pt];nt.__webglColorRenderbuffer[Pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt]);const Zt=f.convert(Jt.format,Jt.colorSpace),Et=f.convert(Jt.type),Ut=U(Jt.internalFormat,Zt,Et,Jt.colorSpace,O.isXRRenderTarget===!0),ie=ne(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Ut,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Dt(nt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Ct(o.TEXTURE_CUBE_MAP,E);for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Jt=0;Jt<E.mipmaps.length;Jt++)yt(nt.__webglFramebuffer[Pt][Jt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Jt);else yt(nt.__webglFramebuffer[Pt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);y(E)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Pt=0,Jt=Mt.length;Pt<Jt;Pt++){const Zt=Mt[Pt],Et=r.get(Zt);let Ut=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ut=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,Et.__webglTexture),Ct(Ut,Zt),yt(nt.__webglFramebuffer,O,Zt,o.COLOR_ATTACHMENT0+Pt,Ut,0),y(Zt)&&v(Ut)}i.unbindTexture()}else{let Pt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,gt.__webglTexture),Ct(Pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Jt=0;Jt<E.mipmaps.length;Jt++)yt(nt.__webglFramebuffer[Jt],O,E,o.COLOR_ATTACHMENT0,Pt,Jt);else yt(nt.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Pt,0);y(E)&&v(Pt),i.unbindTexture()}O.depthBuffer&&bt(O)}function Xe(O){const E=O.textures;for(let nt=0,gt=E.length;nt<gt;nt++){const Mt=E[nt];if(y(Mt)){const dt=L(O),qt=r.get(Mt).__webglTexture;i.bindTexture(dt,qt),v(dt),i.unbindTexture()}}}const H=[],ue=[];function te(O){if(O.samples>0){if(Gt(O)===!1){const E=O.textures,nt=O.width,gt=O.height;let Mt=o.COLOR_BUFFER_BIT;const dt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=r.get(O),Pt=E.length>1;if(Pt)for(let Zt=0;Zt<E.length;Zt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Jt=O.texture.mipmaps;Jt&&Jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Zt=0;Zt<E.length;Zt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Zt]);const Et=r.get(E[Zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Et,0)}o.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,Mt,o.NEAREST),x===!0&&(H.length=0,ue.length=0,H.push(o.COLOR_ATTACHMENT0+Zt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(H.push(dt),ue.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ue)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Pt)for(let Zt=0;Zt<E.length;Zt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Zt]);const Et=r.get(E[Zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,Et,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&x){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ne(O){return Math.min(c.maxSamples,O.samples)}function Gt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(O){const E=h.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function jt(O,E){const nt=O.colorSpace,gt=O.format,Mt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==co&&nt!==ps&&(Oe.getTransfer(nt)===qe?(gt!==Ii||Mt!==ea)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",nt)),E}function oe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=Z,this.setTexture2D=ft,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=kt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Gt}function s2(o,e){function i(r,c=ps){let f;const h=Oe.getTransfer(c);if(r===ea)return o.UNSIGNED_BYTE;if(r===Gp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Vp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Tv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Av)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===bv)return o.BYTE;if(r===Ev)return o.SHORT;if(r===gl)return o.UNSIGNED_SHORT;if(r===Hp)return o.INT;if(r===Js)return o.UNSIGNED_INT;if(r===Ca)return o.FLOAT;if(r===fo)return o.HALF_FLOAT;if(r===Rv)return o.ALPHA;if(r===Cv)return o.RGB;if(r===Ii)return o.RGBA;if(r===vl)return o.DEPTH_COMPONENT;if(r===Sl)return o.DEPTH_STENCIL;if(r===wv)return o.RED;if(r===Xp)return o.RED_INTEGER;if(r===kp)return o.RG;if(r===qp)return o.RG_INTEGER;if(r===Yp)return o.RGBA_INTEGER;if(r===yu||r===Mu||r===bu||r===Eu)if(h===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===yu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===yu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===op||r===lp||r===cp||r===up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fp||r===hp||r===dp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===fp||r===hp)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===dp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pp||r===mp||r===xp||r===gp||r===_p||r===vp||r===Sp||r===yp||r===Mp||r===bp||r===Ep||r===Tp||r===Ap||r===Rp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===pp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ep)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Tp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ap)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cp||r===wp||r===Dp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Cp)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Up||r===Np||r===Lp||r===Op)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Up)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Op)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_l?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`;class l2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new kv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Na({vertexShader:r2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ua(new El(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c2 extends er{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",x=1,m=null,_=null,p=null,S=null,M=null,T=null;const R=typeof XRWebGLBinding<"u",y=new l2,v={},L=i.getContextAttributes();let U=null,D=null;const P=[],N=[],z=new pe;let X=null;const w=new Ti;w.viewport=new rn;const A=new Ti;A.viewport=new rn;const G=[w,A],Z=new AE;let st=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=P[W];return tt===void 0&&(tt=new Bd,P[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=P[W];return tt===void 0&&(tt=new Bd,P[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=P[W];return tt===void 0&&(tt=new Bd,P[W]=tt),tt.getHandSpace()};function ft(W){const tt=N.indexOf(W.inputSource);if(tt===-1)return;const yt=P[tt];yt!==void 0&&(yt.update(W.inputSource,W.frame,m||h),yt.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){c.removeEventListener("select",ft),c.removeEventListener("selectstart",ft),c.removeEventListener("selectend",ft),c.removeEventListener("squeeze",ft),c.removeEventListener("squeezestart",ft),c.removeEventListener("squeezeend",ft),c.removeEventListener("end",q),c.removeEventListener("inputsourceschange",ot);for(let W=0;W<P.length;W++){const tt=N[W];tt!==null&&(N[W]=null,P[W].disconnect(tt))}st=null,pt=null,y.reset();for(const W in v)delete v[W];e.setRenderTarget(U),M=null,S=null,p=null,c=null,D=null,ct.stop(),r.isPresenting=!1,e.setPixelRatio(X),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){f=W,r.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){d=W,r.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(W){m=W},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(c,i)),p},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(W){if(c=W,c!==null){if(U=e.getRenderTarget(),c.addEventListener("select",ft),c.addEventListener("selectstart",ft),c.addEventListener("selectend",ft),c.addEventListener("squeeze",ft),c.addEventListener("squeezestart",ft),c.addEventListener("squeezeend",ft),c.addEventListener("end",q),c.addEventListener("inputsourceschange",ot),L.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(z),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Dt=null,Rt=null;L.depth&&(Rt=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,yt=L.stencil?Sl:vl,Dt=L.stencil?_l:Js);const bt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(bt),c.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new tr(S.textureWidth,S.textureHeight,{format:Ii,type:ea,depthTexture:new Xv(S.textureWidth,S.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const yt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,i,yt),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new tr(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:ea,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(x),m=null,h=await c.requestReferenceSpace(d),ct.setContext(c),ct.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(W){for(let tt=0;tt<W.removed.length;tt++){const yt=W.removed[tt],Dt=N.indexOf(yt);Dt>=0&&(N[Dt]=null,P[Dt].disconnect(yt))}for(let tt=0;tt<W.added.length;tt++){const yt=W.added[tt];let Dt=N.indexOf(yt);if(Dt===-1){for(let bt=0;bt<P.length;bt++)if(bt>=N.length){N.push(yt),Dt=bt;break}else if(N[bt]===null){N[bt]=yt,Dt=bt;break}if(Dt===-1)break}const Rt=P[Dt];Rt&&Rt.connect(yt)}}const J=new at,vt=new at;function _t(W,tt,yt){J.setFromMatrixPosition(tt.matrixWorld),vt.setFromMatrixPosition(yt.matrixWorld);const Dt=J.distanceTo(vt),Rt=tt.projectionMatrix.elements,bt=yt.projectionMatrix.elements,kt=Rt[14]/(Rt[10]-1),ce=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],H=(Rt[9]-1)/Rt[5],ue=(Rt[8]-1)/Rt[0],te=(bt[8]+1)/bt[0],ne=kt*ue,Gt=kt*te,Be=Dt/(-ue+te),jt=Be*-ue;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(jt),W.translateZ(Be),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Rt[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const oe=kt+Be,O=ce+Be,E=ne-jt,nt=Gt+(Dt-jt),gt=Xe*ce/O*oe,Mt=H*ce/O*oe;W.projectionMatrix.makePerspective(E,nt,gt,Mt,oe,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ht(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(c===null)return;let tt=W.near,yt=W.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),Z.near=A.near=w.near=tt,Z.far=A.far=w.far=yt,(st!==Z.near||pt!==Z.far)&&(c.updateRenderState({depthNear:Z.near,depthFar:Z.far}),st=Z.near,pt=Z.far),Z.layers.mask=W.layers.mask|6,w.layers.mask=Z.layers.mask&3,A.layers.mask=Z.layers.mask&5;const Dt=W.parent,Rt=Z.cameras;ht(Z,Dt);for(let bt=0;bt<Rt.length;bt++)ht(Rt[bt],Dt);Rt.length===2?_t(Z,w,A):Z.projectionMatrix.copy(w.projectionMatrix),Ct(W,Z,Dt)};function Ct(W,tt,yt){yt===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(yt.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Pp*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&M===null))return x},this.setFoveation=function(W){x=W,S!==null&&(S.fixedFoveation=W),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(W){return v[W]};let Ht=null;function B(W,tt){if(_=tt.getViewerPose(m||h),T=tt,_!==null){const yt=_.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Dt=!1;yt.length!==Z.cameras.length&&(Z.cameras.length=0,Dt=!0);for(let ce=0;ce<yt.length;ce++){const Xe=yt[ce];let H=null;if(M!==null)H=M.getViewport(Xe);else{const te=p.getViewSubImage(S,Xe);H=te.viewport,ce===0&&(e.setRenderTargetTextures(D,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(D))}let ue=G[ce];ue===void 0&&(ue=new Ti,ue.layers.enable(ce),ue.viewport=new rn,G[ce]=ue),ue.matrix.fromArray(Xe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Xe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(H.x,H.y,H.width,H.height),ce===0&&(Z.matrix.copy(ue.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Dt===!0&&Z.cameras.push(ue)}const Rt=c.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&R){p=r.getBinding();const ce=p.getDepthInformation(yt[0]);ce&&ce.isValid&&ce.texture&&y.init(ce,c.renderState)}if(Rt&&Rt.includes("camera-access")&&R){e.state.unbindTexture(),p=r.getBinding();for(let ce=0;ce<yt.length;ce++){const Xe=yt[ce].camera;if(Xe){let H=v[Xe];H||(H=new kv,v[Xe]=H);const ue=p.getCameraImage(Xe);H.sourceTexture=ue}}}}for(let yt=0;yt<P.length;yt++){const Dt=N[yt],Rt=P[yt];Dt!==null&&Rt!==void 0&&Rt.update(Dt,tt,m||h)}Ht&&Ht(W,tt),tt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:tt}),T=null}const ct=new Wv;ct.setAnimationLoop(B),this.setAnimationLoop=function(W){Ht=W},this.dispose=function(){}}}const Ws=new na,u2=new on;function f2(o,e){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,Fv(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function c(y,v,L,U,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),p(y,v)):v.isMeshPhongMaterial?(f(y,v),_(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,D)):v.isMeshMatcapMaterial?(f(y,v),T(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),R(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?x(y,v,L,U):v.isSpriteMaterial?m(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ti&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ti&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const L=e.get(v),U=L.envMap,D=L.envMapRotation;U&&(y.envMap.value=U,Ws.copy(D),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),y.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(Ws)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function x(y,v,L,U){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*L,y.scale.value=U*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function _(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,L){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ti&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function R(y,v){const L=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function h2(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(L,U){const D=U.program;r.uniformBlockBinding(L,D)}function m(L,U){let D=c[L.id];D===void 0&&(T(L),D=_(L),c[L.id]=D,L.addEventListener("dispose",y));const P=U.program;r.updateUBOMapping(L,P);const N=e.render.frame;f[L.id]!==N&&(S(L),f[L.id]=N)}function _(L){const U=p();L.__bindingPointIndex=U;const D=o.createBuffer(),P=L.__size,N=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,P,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,D),D}function p(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(L){const U=c[L.id],D=L.uniforms,P=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let N=0,z=D.length;N<z;N++){const X=Array.isArray(D[N])?D[N]:[D[N]];for(let w=0,A=X.length;w<A;w++){const G=X[w];if(M(G,N,w,P)===!0){const Z=G.__offset,st=Array.isArray(G.value)?G.value:[G.value];let pt=0;for(let ft=0;ft<st.length;ft++){const q=st[ft],ot=R(q);typeof q=="number"||typeof q=="boolean"?(G.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Z+pt,G.__data)):q.isMatrix3?(G.__data[0]=q.elements[0],G.__data[1]=q.elements[1],G.__data[2]=q.elements[2],G.__data[3]=0,G.__data[4]=q.elements[3],G.__data[5]=q.elements[4],G.__data[6]=q.elements[5],G.__data[7]=0,G.__data[8]=q.elements[6],G.__data[9]=q.elements[7],G.__data[10]=q.elements[8],G.__data[11]=0):(q.toArray(G.__data,pt),pt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,U,D,P){const N=L.value,z=U+"_"+D;if(P[z]===void 0)return typeof N=="number"||typeof N=="boolean"?P[z]=N:P[z]=N.clone(),!0;{const X=P[z];if(typeof N=="number"||typeof N=="boolean"){if(X!==N)return P[z]=N,!0}else if(X.equals(N)===!1)return X.copy(N),!0}return!1}function T(L){const U=L.uniforms;let D=0;const P=16;for(let z=0,X=U.length;z<X;z++){const w=Array.isArray(U[z])?U[z]:[U[z]];for(let A=0,G=w.length;A<G;A++){const Z=w[A],st=Array.isArray(Z.value)?Z.value:[Z.value];for(let pt=0,ft=st.length;pt<ft;pt++){const q=st[pt],ot=R(q),J=D%P,vt=J%ot.boundary,_t=J+vt;D+=vt,_t!==0&&P-_t<ot.storage&&(D+=P-_t),Z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=D,D+=ot.storage}}}const N=D%P;return N>0&&(D+=P-N),L.__size=D,L.__cache={},this}function R(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):de("WebGLRenderer: Unsupported uniform value type.",L),U}function y(L){const U=L.target;U.removeEventListener("dispose",y);const D=h.indexOf(U.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(c[U.id]),delete c[U.id],delete f[U.id]}function v(){for(const L in c)o.deleteBuffer(c[L]);h=[],c={},f={}}return{bind:x,update:m,dispose:v}}const d2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ea=null;function p2(){return Ea===null&&(Ea=new dE(d2,32,32,kp,fo),Ea.minFilter=Ai,Ea.magFilter=Ai,Ea.wrapS=Ra,Ea.wrapT=Ra,Ea.generateMipmaps=!1,Ea.needsUpdate=!0),Ea}class m2{constructor(e={}){const{canvas:i=Bb(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Set([Yp,qp,Xp]),R=new Set([ea,Js,gl,_l,Gp,Vp]),y=new Uint32Array(4),v=new Int32Array(4);let L=null,U=null;const D=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let z=!1;this._outputColorSpace=Ei;let X=0,w=0,A=null,G=-1,Z=null;const st=new rn,pt=new rn;let ft=null;const q=new Ce(0);let ot=0,J=i.width,vt=i.height,_t=1,ht=null,Ct=null;const Ht=new rn(0,0,J,vt),B=new rn(0,0,J,vt);let ct=!1;const W=new Zp;let tt=!1,yt=!1;const Dt=new on,Rt=new at,bt=new rn,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Xe(){return A===null?_t:1}let H=r;function ue(C,K){return i.getContext(C,K)}try{const C={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Fp}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",St,!1),i.addEventListener("webglcontextcreationerror",Yt,!1),H===null){const K="webgl2";if(H=ue(K,C),H===null)throw ue(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let te,ne,Gt,Be,jt,oe,O,E,nt,gt,Mt,dt,qt,Pt,Jt,Zt,Et,Ut,ie,ee,Vt,le,F,zt;function Nt(){te=new bT(H),te.init(),le=new s2(H,te),ne=new pT(H,te,e,le),Gt=new i2(H,te),ne.reversedDepthBuffer&&S&&Gt.buffers.depth.setReversed(!0),Be=new AT(H),jt=new kA,oe=new a2(H,te,Gt,jt,ne,le,Be),O=new xT(N),E=new MT(N),nt=new DE(H),F=new hT(H,nt),gt=new ET(H,nt,Be,F),Mt=new CT(H,gt,nt,Be),ie=new RT(H,ne,oe),Zt=new mT(jt),dt=new XA(N,O,E,te,ne,F,Zt),qt=new f2(N,jt),Pt=new YA,Jt=new JA(te),Ut=new fT(N,O,E,Gt,Mt,M,x),Et=new e2(N,Mt,ne),zt=new h2(H,Be,ne,Gt),ee=new dT(H,te,Be),Vt=new TT(H,te,Be),Be.programs=dt.programs,N.capabilities=ne,N.extensions=te,N.properties=jt,N.renderLists=Pt,N.shadowMap=Et,N.state=Gt,N.info=Be}Nt();const Lt=new c2(N,H);this.xr=Lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(C){C!==void 0&&(_t=C,this.setSize(J,vt,!1))},this.getSize=function(C){return C.set(J,vt)},this.setSize=function(C,K,lt=!0){if(Lt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,vt=K,i.width=Math.floor(C*_t),i.height=Math.floor(K*_t),lt===!0&&(i.style.width=C+"px",i.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(J*_t,vt*_t).floor()},this.setDrawingBufferSize=function(C,K,lt){J=C,vt=K,_t=lt,i.width=Math.floor(C*lt),i.height=Math.floor(K*lt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Ht)},this.setViewport=function(C,K,lt,ut){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,K,lt,ut),Gt.viewport(st.copy(Ht).multiplyScalar(_t).round())},this.getScissor=function(C){return C.copy(B)},this.setScissor=function(C,K,lt,ut){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,K,lt,ut),Gt.scissor(pt.copy(B).multiplyScalar(_t).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(C){Gt.setScissorTest(ct=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){Ct=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,lt=!0){let ut=0;if(C){let Q=!1;if(A!==null){const At=A.texture.format;Q=T.has(At)}if(Q){const At=A.texture.type,wt=R.has(At),It=Ut.getClearColor(),Ft=Ut.getClearAlpha(),ae=It.r,re=It.g,$t=It.b;wt?(y[0]=ae,y[1]=re,y[2]=$t,y[3]=Ft,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=ae,v[1]=re,v[2]=$t,v[3]=Ft,H.clearBufferiv(H.COLOR,0,v))}else ut|=H.COLOR_BUFFER_BIT}K&&(ut|=H.DEPTH_BUFFER_BIT),lt&&(ut|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",St,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),Ut.dispose(),Pt.dispose(),Jt.dispose(),jt.dispose(),O.dispose(),E.dispose(),Mt.dispose(),F.dispose(),zt.dispose(),dt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Tl),Lt.removeEventListener("sessionend",Al),ia.stop()};function Tt(C){C.preventDefault(),y_("WebGLRenderer: Context Lost."),z=!0}function St(){y_("WebGLRenderer: Context Restored."),z=!1;const C=Be.autoReset,K=Et.enabled,lt=Et.autoUpdate,ut=Et.needsUpdate,Q=Et.type;Nt(),Be.autoReset=C,Et.enabled=K,Et.autoUpdate=lt,Et.needsUpdate=ut,Et.type=Q}function Yt(C){un("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const K=C.target;K.removeEventListener("dispose",fe),We(K)}function We(C){De(C),jt.remove(C)}function De(C){const K=jt.get(C).programs;K!==void 0&&(K.forEach(function(lt){dt.releaseProgram(lt)}),C.isShaderMaterial&&dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,lt,ut,Q,At){K===null&&(K=kt);const wt=Q.isMesh&&Q.matrixWorld.determinant()<0,It=Cl(C,K,lt,ut,Q);Gt.setMaterial(ut,wt);let Ft=lt.index,ae=1;if(ut.wireframe===!0){if(Ft=gt.getWireframeAttribute(lt),Ft===void 0)return;ae=2}const re=lt.drawRange,$t=lt.attributes.position;let Se=re.start*ae,Ue=(re.start+re.count)*ae;At!==null&&(Se=Math.max(Se,At.start*ae),Ue=Math.min(Ue,(At.start+At.count)*ae)),Ft!==null?(Se=Math.max(Se,0),Ue=Math.min(Ue,Ft.count)):$t!=null&&(Se=Math.max(Se,0),Ue=Math.min(Ue,$t.count));const je=Ue-Se;if(je<0||je===1/0)return;F.setup(Q,ut,It,lt,Ft);let Ze,we=ee;if(Ft!==null&&(Ze=nt.get(Ft),we=Vt,we.setIndex(Ze)),Q.isMesh)ut.wireframe===!0?(Gt.setLineWidth(ut.wireframeLinewidth*Xe()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if(Q.isLine){let Kt=ut.linewidth;Kt===void 0&&(Kt=1),Gt.setLineWidth(Kt*Xe()),Q.isLineSegments?we.setMode(H.LINES):Q.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else Q.isPoints?we.setMode(H.POINTS):Q.isSprite&&we.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)yl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))we.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Kt=Q._multiDrawStarts,Fe=Q._multiDrawCounts,ye=Q._multiDrawCount,Le=Ft?nt.get(Ft).bytesPerElement:1,aa=jt.get(ut).currentProgram.getUniforms();for(let Pn=0;Pn<ye;Pn++)aa.setValue(H,"_gl_DrawID",Pn),we.render(Kt[Pn]/Le,Fe[Pn])}else if(Q.isInstancedMesh)we.renderInstances(Se,je,Q.count);else if(lt.isInstancedBufferGeometry){const Kt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Fe=Math.min(lt.instanceCount,Kt);we.renderInstances(Se,je,Fe)}else we.render(Se,je)};function tn(C,K,lt){C.transparent===!0&&C.side===Aa&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Bi(C,K,lt),C.side=gs,C.needsUpdate=!0,Bi(C,K,lt),C.side=Aa):Bi(C,K,lt)}this.compile=function(C,K,lt=null){lt===null&&(lt=C),U=Jt.get(lt),U.init(K),P.push(U),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(U.pushLight(Q),Q.castShadow&&U.pushShadow(Q))}),C!==lt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(U.pushLight(Q),Q.castShadow&&U.pushShadow(Q))}),U.setupLights();const ut=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const At=Q.material;if(At)if(Array.isArray(At))for(let wt=0;wt<At.length;wt++){const It=At[wt];tn(It,lt,Q),ut.add(It)}else tn(At,lt,Q),ut.add(At)}),U=P.pop(),ut},this.compileAsync=function(C,K,lt=null){const ut=this.compile(C,K,lt);return new Promise(Q=>{function At(){if(ut.forEach(function(wt){jt.get(wt).currentProgram.isReady()&&ut.delete(wt)}),ut.size===0){Q(C);return}setTimeout(At,10)}te.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let fn=null;function Fn(C){fn&&fn(C)}function Tl(){ia.stop()}function Al(){ia.start()}const ia=new Wv;ia.setAnimationLoop(Fn),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(C){fn=C,Lt.setAnimationLoop(C),C===null?ia.stop():ia.start()},Lt.addEventListener("sessionstart",Tl),Lt.addEventListener("sessionend",Al),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(K),K=Lt.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,K,A),U=Jt.get(C,P.length),U.init(K),P.push(U),Dt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(Dt,$i,K.reversedDepth),yt=this.localClippingEnabled,tt=Zt.init(this.clippingPlanes,yt),L=Pt.get(C,D.length),L.init(),D.push(L),Lt.enabled===!0&&Lt.isPresenting===!0){const At=N.xr.getDepthSensingMesh();At!==null&&La(At,K,-1/0,N.sortObjects)}La(C,K,0,N.sortObjects),L.finish(),N.sortObjects===!0&&L.sort(ht,Ct),ce=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,ce&&Ut.addToRenderList(L,C),this.info.render.frame++,tt===!0&&Zt.beginShadows();const lt=U.state.shadowsArray;Et.render(lt,C,K),tt===!0&&Zt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=L.opaque,Q=L.transmissive;if(U.setupLights(),K.isArrayCamera){const At=K.cameras;if(Q.length>0)for(let wt=0,It=At.length;wt<It;wt++){const Ft=At[wt];vs(ut,Q,C,Ft)}ce&&Ut.render(C);for(let wt=0,It=At.length;wt<It;wt++){const Ft=At[wt];_s(L,C,Ft,Ft.viewport)}}else Q.length>0&&vs(ut,Q,C,K),ce&&Ut.render(C),_s(L,C,K);A!==null&&w===0&&(oe.updateMultisampleRenderTarget(A),oe.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(N,C,K),F.resetDefaultState(),G=-1,Z=null,P.pop(),P.length>0?(U=P[P.length-1],tt===!0&&Zt.setGlobalState(N.clippingPlanes,U.state.camera)):U=null,D.pop(),D.length>0?L=D[D.length-1]:L=null};function La(C,K,lt,ut){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)U.pushLight(C),C.castShadow&&U.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){ut&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const wt=Mt.update(C),It=C.material;It.visible&&L.push(C,wt,It,lt,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){const wt=Mt.update(C),It=C.material;if(ut&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),bt.copy(wt.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(It)){const Ft=wt.groups;for(let ae=0,re=Ft.length;ae<re;ae++){const $t=Ft[ae],Se=It[$t.materialIndex];Se&&Se.visible&&L.push(C,wt,Se,lt,bt.z,$t)}}else It.visible&&L.push(C,wt,It,lt,bt.z,null)}}const At=C.children;for(let wt=0,It=At.length;wt<It;wt++)La(At[wt],K,lt,ut)}function _s(C,K,lt,ut){const{opaque:Q,transmissive:At,transparent:wt}=C;U.setupLightsView(lt),tt===!0&&Zt.setGlobalState(N.clippingPlanes,lt),ut&&Gt.viewport(st.copy(ut)),Q.length>0&&di(Q,K,lt),At.length>0&&di(At,K,lt),wt.length>0&&di(wt,K,lt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function vs(C,K,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[ut.id]===void 0&&(U.state.transmissionRenderTarget[ut.id]=new tr(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?fo:ea,minFilter:Qs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const At=U.state.transmissionRenderTarget[ut.id],wt=ut.viewport||st;At.setSize(wt.z*N.transmissionResolutionScale,wt.w*N.transmissionResolutionScale);const It=N.getRenderTarget(),Ft=N.getActiveCubeFace(),ae=N.getActiveMipmapLevel();N.setRenderTarget(At),N.getClearColor(q),ot=N.getClearAlpha(),ot<1&&N.setClearColor(16777215,.5),N.clear(),ce&&Ut.render(lt);const re=N.toneMapping;N.toneMapping=xs;const $t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),U.setupLightsView(ut),tt===!0&&Zt.setGlobalState(N.clippingPlanes,ut),di(C,lt,ut),oe.updateMultisampleRenderTarget(At),oe.updateRenderTargetMipmap(At),te.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ue=0,je=K.length;Ue<je;Ue++){const Ze=K[Ue],{object:we,geometry:Kt,material:Fe,group:ye}=Ze;if(Fe.side===Aa&&we.layers.test(ut.layers)){const Le=Fe.side;Fe.side=ti,Fe.needsUpdate=!0,Ss(we,lt,ut,Kt,Fe,ye),Fe.side=Le,Fe.needsUpdate=!0,Se=!0}}Se===!0&&(oe.updateMultisampleRenderTarget(At),oe.updateRenderTargetMipmap(At))}N.setRenderTarget(It,Ft,ae),N.setClearColor(q,ot),$t!==void 0&&(ut.viewport=$t),N.toneMapping=re}function di(C,K,lt){const ut=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,At=C.length;Q<At;Q++){const wt=C[Q],{object:It,geometry:Ft,group:ae}=wt;let re=wt.material;re.allowOverride===!0&&ut!==null&&(re=ut),It.layers.test(lt.layers)&&Ss(It,K,lt,Ft,re,ae)}}function Ss(C,K,lt,ut,Q,At){C.onBeforeRender(N,K,lt,ut,Q,At),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(N,K,lt,ut,C,At),Q.transparent===!0&&Q.side===Aa&&Q.forceSinglePass===!1?(Q.side=ti,Q.needsUpdate=!0,N.renderBufferDirect(lt,K,ut,Q,C,At),Q.side=gs,Q.needsUpdate=!0,N.renderBufferDirect(lt,K,ut,Q,C,At),Q.side=Aa):N.renderBufferDirect(lt,K,ut,Q,C,At),C.onAfterRender(N,K,lt,ut,Q,At)}function Bi(C,K,lt){K.isScene!==!0&&(K=kt);const ut=jt.get(C),Q=U.state.lights,At=U.state.shadowsArray,wt=Q.state.version,It=dt.getParameters(C,Q.state,At,K,lt),Ft=dt.getProgramCacheKey(It);let ae=ut.programs;ut.environment=C.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(C.isMeshStandardMaterial?E:O).get(C.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,ae===void 0&&(C.addEventListener("dispose",fe),ae=new Map,ut.programs=ae);let re=ae.get(Ft);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===wt)return Rl(C,It),re}else It.uniforms=dt.getUniforms(C),C.onBeforeCompile(It,N),re=dt.acquireProgram(It,Ft),ae.set(Ft,re),ut.uniforms=It.uniforms;const $t=ut.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=Zt.uniform),Rl(C,It),ut.needsLights=ys(C),ut.lightsStateVersion=wt,ut.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.lightProbe.value=Q.state.probe,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.directionalShadowMap.value=Q.state.directionalShadowMap,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotShadowMap.value=Q.state.spotShadowMap,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMap.value=Q.state.pointShadowMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function xo(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Au.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Rl(C,K){const lt=jt.get(C);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Cl(C,K,lt,ut,Q){K.isScene!==!0&&(K=kt),oe.resetTextureUnits();const At=K.fog,wt=ut.isMeshStandardMaterial?K.environment:null,It=A===null?N.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:co,Ft=(ut.isMeshStandardMaterial?E:O).get(ut.envMap||wt),ae=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,re=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!lt.morphAttributes.position,Se=!!lt.morphAttributes.normal,Ue=!!lt.morphAttributes.color;let je=xs;ut.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=N.toneMapping);const Ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=Ze!==void 0?Ze.length:0,Kt=jt.get(ut),Fe=U.state.lights;if(tt===!0&&(yt===!0||C!==Z)){const Mn=C===Z&&ut.id===G;Zt.setState(ut,C,Mn)}let ye=!1;ut.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Fe.state.version||Kt.outputColorSpace!==It||Q.isBatchedMesh&&Kt.batching===!1||!Q.isBatchedMesh&&Kt.batching===!0||Q.isBatchedMesh&&Kt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Kt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Kt.instancing===!1||!Q.isInstancedMesh&&Kt.instancing===!0||Q.isSkinnedMesh&&Kt.skinning===!1||!Q.isSkinnedMesh&&Kt.skinning===!0||Q.isInstancedMesh&&Kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Kt.instancingMorph===!1&&Q.morphTexture!==null||Kt.envMap!==Ft||ut.fog===!0&&Kt.fog!==At||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Zt.numPlanes||Kt.numIntersection!==Zt.numIntersection)||Kt.vertexAlphas!==ae||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==Se||Kt.morphColors!==Ue||Kt.toneMapping!==je||Kt.morphTargetsCount!==we)&&(ye=!0):(ye=!0,Kt.__version=ut.version);let Le=Kt.currentProgram;ye===!0&&(Le=Bi(ut,K,Q));let aa=!1,Pn=!1,Oa=!1;const Pe=Le.getUniforms(),ln=Kt.uniforms;if(Gt.useProgram(Le.program)&&(aa=!0,Pn=!0,Oa=!0),ut.id!==G&&(G=ut.id,Pn=!0),aa||Z!==C){Gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",C.projectionMatrix),Pe.setValue(H,"viewMatrix",C.matrixWorldInverse);const Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,Rt.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,Pn=!0,Oa=!0)}if(Q.isSkinnedMesh){Pe.setOptional(H,Q,"bindMatrix"),Pe.setOptional(H,Q,"bindMatrixInverse");const Mn=Q.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pe.setValue(H,"boneTexture",Mn.boneTexture,oe))}Q.isBatchedMesh&&(Pe.setOptional(H,Q,"batchingTexture"),Pe.setValue(H,"batchingTexture",Q._matricesTexture,oe),Pe.setOptional(H,Q,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",Q._indirectTexture,oe),Pe.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",Q._colorsTexture,oe));const Yn=lt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ie.update(Q,lt,Le),(Pn||Kt.receiveShadow!==Q.receiveShadow)&&(Kt.receiveShadow=Q.receiveShadow,Pe.setValue(H,"receiveShadow",Q.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(ln.envMap.value=Ft,ln.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=p2()),Pn&&(Pe.setValue(H,"toneMappingExposure",N.toneMappingExposure),Kt.needsLights&&go(ln,Oa),At&&ut.fog===!0&&qt.refreshFogUniforms(ln,At),qt.refreshMaterialUniforms(ln,ut,_t,vt,U.state.transmissionRenderTarget[C.id]),Au.upload(H,xo(Kt),ln,oe)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Au.upload(H,xo(Kt),ln,oe),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Pe.setValue(H,"center",Q.center),Pe.setValue(H,"modelViewMatrix",Q.modelViewMatrix),Pe.setValue(H,"normalMatrix",Q.normalMatrix),Pe.setValue(H,"modelMatrix",Q.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Mn=ut.uniformsGroups;for(let Cn=0,_o=Mn.length;Cn<_o;Cn++){const _e=Mn[Cn];zt.update(_e,Le),zt.bind(_e,Le)}}return Le}function go(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function ys(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,K,lt){const ut=jt.get(C);ut.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),jt.get(C.texture).__webglTexture=K,jt.get(C.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const lt=jt.get(C);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const Fu=H.createFramebuffer();this.setRenderTarget=function(C,K=0,lt=0){A=C,X=K,w=lt;let ut=!0,Q=null,At=!1,wt=!1;if(C){const Ft=jt.get(C);if(Ft.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(H.FRAMEBUFFER,null),ut=!1;else if(Ft.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(Ft.__hasExternalTextures)oe.rebindTextures(C,jt.get(C.texture).__webglTexture,jt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const $t=C.depthTexture;if(Ft.__boundDepthTexture!==$t){if($t!==null&&jt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}const ae=C.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(wt=!0);const re=jt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[K])?Q=re[K][lt]:Q=re[K],At=!0):C.samples>0&&oe.useMultisampledRTT(C)===!1?Q=jt.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?Q=re[lt]:Q=re,st.copy(C.viewport),pt.copy(C.scissor),ft=C.scissorTest}else st.copy(Ht).multiplyScalar(_t).floor(),pt.copy(B).multiplyScalar(_t).floor(),ft=ct;if(lt!==0&&(Q=Fu),Gt.bindFramebuffer(H.FRAMEBUFFER,Q)&&ut&&Gt.drawBuffers(C,Q),Gt.viewport(st),Gt.scissor(pt),Gt.setScissorTest(ft),At){const Ft=jt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,lt)}else if(wt){const Ft=K;for(let ae=0;ae<C.textures.length;ae++){const re=jt.get(C.textures[ae]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ae,re.__webglTexture,lt,Ft)}}else if(C!==null&&lt!==0){const Ft=jt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,lt)}G=-1},this.readRenderTargetPixels=function(C,K,lt,ut,Q,At,wt,It=0){if(!(C&&C.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft){Gt.bindFramebuffer(H.FRAMEBUFFER,Ft);try{const ae=C.textures[It],re=ae.format,$t=ae.type;if(!ne.textureFormatReadable(re)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable($t)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ut&&lt>=0&&lt<=C.height-Q&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It),H.readPixels(K,lt,ut,Q,le.convert(re),le.convert($t),At))}finally{const ae=A!==null?jt.get(A).__webglFramebuffer:null;Gt.bindFramebuffer(H.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(C,K,lt,ut,Q,At,wt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft)if(K>=0&&K<=C.width-ut&&lt>=0&&lt<=C.height-Q){Gt.bindFramebuffer(H.FRAMEBUFFER,Ft);const ae=C.textures[It],re=ae.format,$t=ae.type;if(!ne.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,At.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It),H.readPixels(K,lt,ut,Q,le.convert(re),le.convert($t),0);const Ue=A!==null?jt.get(A).__webglFramebuffer:null;Gt.bindFramebuffer(H.FRAMEBUFFER,Ue);const je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Fb(H,je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,At),H.deleteBuffer(Se),H.deleteSync(je),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,lt=0){const ut=Math.pow(2,-lt),Q=Math.floor(C.image.width*ut),At=Math.floor(C.image.height*ut),wt=K!==null?K.x:0,It=K!==null?K.y:0;oe.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,wt,It,Q,At),Gt.unbindTexture()};const wl=H.createFramebuffer(),Dl=H.createFramebuffer();this.copyTextureToTexture=function(C,K,lt=null,ut=null,Q=0,At=null){At===null&&(Q!==0?(yl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=Q,Q=0):At=0);let wt,It,Ft,ae,re,$t,Se,Ue,je;const Ze=C.isCompressedTexture?C.mipmaps[At]:C.image;if(lt!==null)wt=lt.max.x-lt.min.x,It=lt.max.y-lt.min.y,Ft=lt.isBox3?lt.max.z-lt.min.z:1,ae=lt.min.x,re=lt.min.y,$t=lt.isBox3?lt.min.z:0;else{const Yn=Math.pow(2,-Q);wt=Math.floor(Ze.width*Yn),It=Math.floor(Ze.height*Yn),C.isDataArrayTexture?Ft=Ze.depth:C.isData3DTexture?Ft=Math.floor(Ze.depth*Yn):Ft=1,ae=0,re=0,$t=0}ut!==null?(Se=ut.x,Ue=ut.y,je=ut.z):(Se=0,Ue=0,je=0);const we=le.convert(K.format),Kt=le.convert(K.type);let Fe;K.isData3DTexture?(oe.setTexture3D(K,0),Fe=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(oe.setTexture2DArray(K,0),Fe=H.TEXTURE_2D_ARRAY):(oe.setTexture2D(K,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),Le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),aa=H.getParameter(H.UNPACK_SKIP_PIXELS),Pn=H.getParameter(H.UNPACK_SKIP_ROWS),Oa=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ae),H.pixelStorei(H.UNPACK_SKIP_ROWS,re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,$t);const Pe=C.isDataArrayTexture||C.isData3DTexture,ln=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const Yn=jt.get(C),Mn=jt.get(K),Cn=jt.get(Yn.__renderTarget),_o=jt.get(Mn.__renderTarget);Gt.bindFramebuffer(H.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let _e=0;_e<Ft;_e++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.get(C).__webglTexture,Q,$t+_e),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.get(K).__webglTexture,At,je+_e)),H.blitFramebuffer(ae,re,wt,It,Se,Ue,wt,It,H.DEPTH_BUFFER_BIT,H.NEAREST);Gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||jt.has(C)){const Yn=jt.get(C),Mn=jt.get(K);Gt.bindFramebuffer(H.READ_FRAMEBUFFER,wl),Gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Dl);for(let Cn=0;Cn<Ft;Cn++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yn.__webglTexture,Q,$t+Cn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Yn.__webglTexture,Q),ln?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,At,je+Cn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,At),Q!==0?H.blitFramebuffer(ae,re,wt,It,Se,Ue,wt,It,H.COLOR_BUFFER_BIT,H.NEAREST):ln?H.copyTexSubImage3D(Fe,At,Se,Ue,je+Cn,ae,re,wt,It):H.copyTexSubImage2D(Fe,At,Se,Ue,ae,re,wt,It);Gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,At,Se,Ue,je,wt,It,Ft,we,Kt,Ze.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,At,Se,Ue,je,wt,It,Ft,we,Ze.data):H.texSubImage3D(Fe,At,Se,Ue,je,wt,It,Ft,we,Kt,Ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,At,Se,Ue,wt,It,we,Kt,Ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,At,Se,Ue,Ze.width,Ze.height,we,Ze.data):H.texSubImage2D(H.TEXTURE_2D,At,Se,Ue,wt,It,we,Kt,Ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,aa),H.pixelStorei(H.UNPACK_SKIP_ROWS,Pn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Oa),At===0&&K.generateMipmaps&&H.generateMipmap(Fe),Gt.unbindTexture()},this.initRenderTarget=function(C){jt.get(C).__webglFramebuffer===void 0&&oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?oe.setTextureCube(C,0):C.isData3DTexture?oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?oe.setTexture2DArray(C,0):oe.setTexture2D(C,0),Gt.unbindTexture()},this.resetState=function(){X=0,w=0,A=null,Gt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const mv={type:"change"},Qp={type:"start"},Jv={type:"end"},vu=new jp,xv=new ds,x2=Math.cos(70*Gb.DEG2RAD),vn=new at,$n=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6;class g2 extends CE{constructor(e,i=null){super(e,i),this.state=Ye.NONE,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:io.ROTATE,MIDDLE:io.DOLLY,RIGHT:io.PAN},this.touches={ONE:eo.ROTATE,TWO:eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new $s,this._lastTargetPosition=new at,this._quat=new $s().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new k_,this._sphericalDelta=new k_,this._scale=1,this._panOffset=new at,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new at,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v2.bind(this),this._onPointerDown=_2.bind(this),this._onPointerUp=S2.bind(this),this._onContextMenu=R2.bind(this),this._onMouseWheel=b2.bind(this),this._onKeyDown=E2.bind(this),this._onTouchStart=T2.bind(this),this._onTouchMove=A2.bind(this),this._onMouseDown=y2.bind(this),this._onMouseMove=M2.bind(this),this._interceptControlDown=C2.bind(this),this._interceptControlUp=w2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mv),this.update(),this.state=Ye.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),c<-Math.PI?c+=$n:c>Math.PI&&(c-=$n),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const x=d-h;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),f=!!x}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=x!==this.object.zoom;const m=new at(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(vu.origin.copy(this.object.position),vu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vu.direction))<x2?this.object.lookAt(this.target):(xv.setFromNormalAndCoplanarPoint(this.object.up,this.target),vu.intersectPlane(xv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(mv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;vn.copy(c).sub(this.target);let f=vn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new pe,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function _2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function v2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function S2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jv),this.state=Ye.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function y2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case io.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ye.DOLLY;break;case io.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}break;case io.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Qp)}function M2(o){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function b2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(o.preventDefault(),this.dispatchEvent(Qp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Jv))}function E2(o){this.enabled!==!1&&this._handleKeyDown(o)}function T2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case eo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ye.TOUCH_ROTATE;break;case eo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ye.TOUCH_DOLLY_PAN;break;case eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Qp)}function A2(o){switch(this._trackPointer(o),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ye.NONE}}function R2(o){this.enabled!==!1&&o.preventDefault()}function C2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function w2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Ip=()=>{};function $v(){Ip(),Ip=()=>{}}function D2(o,e,i){$v();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},c=new hE;c.background=new Ce(3423568);const f=new Ti(42,9/16,.1,100);let h;try{h=new m2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new g2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,c.add(new ME(16777215,6713472,2.1));const x=new TE(16777215,2);x.position.set(4,7,5),c.add(x);const m=(v,L,U,D,P,N=c)=>{const z=new Ua(v,new vE({color:L}));return z.position.set(U,D,P),N.add(z),z};m(new El(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,c.add(new RE(20,20,8884643,6712957));function _(v){const L=new ml;c.add(L),m(new Lu(.25,.65,4,8),v,0,1.03,0,L),m(new Kp(.24,16,12),v,0,1.72,0,L);for(const U of[-.14,.14])m(new Lu(.095,.48,4,8),v,U,.37,0,L);return m(new po(.12,.09,.1),2435382,0,1.72,.22,L),L}const p=_(8829413),S=_(14984842);m(new Ou(.65,.65,.1,32),9205348,0,.85,0),m(new Ou(.08,.12,.8,16),7234397,0,.4,0);function M(v=!0){if(p.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),p.lookAt(S.position.x,0,S.position.z),S.lookAt(p.position.x,0,p.position.z),v){const L=r.angle*Math.PI/180,U=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(L)*U,r.height,Math.cos(L)*U),d.target.set(0,1,0),d.update()}}M();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[v,L,U,D,P]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const N=document.createElement("label");N.textContent=L+" ";const z=document.createElement("span");z.textContent=r[v],N.append(z);const X=document.createElement("input");X.type="range",X.min=U,X.max=D,X.step=P,X.value=r[v],X.addEventListener("input",()=>{r[v]=Number(X.value),z.textContent=X.value,M(!["a","az","b","bz"].includes(v)),i()}),N.append(X),T.append(N)}o.parentElement.after(T);let R;function y(){R=requestAnimationFrame(y),d.update(),h.render(c,f)}y(),Ip=()=>{cancelAnimationFrame(R),d.dispose(),c.traverse(v=>{v.geometry?.dispose(),v.material&&v.material.dispose()}),h.dispose(),h.domElement.remove(),T.remove()}}const U2="https://www.googleapis.com/auth/drive.readonly",gv="https://www.googleapis.com/auth/drive",Ki="https://www.googleapis.com/drive/v3/files",tS="jkai020.drive.workspace.v1";function Ru(){try{return JSON.parse(localStorage.getItem(tS)||"{}")}catch{return{}}}function N2(o){try{localStorage.setItem(tS,JSON.stringify({...Ru(),...o}))}catch{}}const Su={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function Qi(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function js(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",c=await(await Qi(o,Ki+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(c.files.length!==1||c.nextPageToken)throw new Error("Expected one "+i+" in folder");return c.files[0].id}function _v({token:o,id:e,video:i=!1}){const[r,c]=Qe.useState(""),[f,h]=Qe.useState("");return Qe.useEffect(()=>{let d=!0,x="";return c(""),h(""),e&&Qi(o,Ki+"/"+encodeURIComponent(e)+"?alt=media").then(m=>m.blob()).then(m=>{d&&(x=URL.createObjectURL(m),c(x))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,x&&URL.revokeObjectURL(x)}},[o,e]),e?f?rt.createElement("small",null,f):r?i?rt.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):rt.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):rt.createElement("small",null,"Loading media…"):rt.createElement("small",null,"Drive backup pending")}function L2({onEditor:o}){const[e,i]=Qe.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,c]=Qe.useState(()=>Ru().folder||""),[f,h]=Qe.useState(()=>Ru().series||"SER001"),[d,x]=Qe.useState(()=>Ru().episode||"EP001"),[m,_]=Qe.useState(!1),[p,S]=Qe.useState(""),[M,T]=Qe.useState(null),[R,y]=Qe.useState(""),[v,L]=Qe.useState(!1),[U,D]=Qe.useState(!1),[P,N]=Qe.useState(!1),[z,X]=Qe.useState(""),[w,A]=Qe.useState(null),[G,Z]=Qe.useState(""),st=Qe.useRef(void 0);Qe.useEffect(()=>{const ht=document.createElement("script");return ht.src="https://accounts.google.com/gsi/client",ht.async=!0,ht.onload=()=>L(!0),ht.onerror=()=>y("Google Identity Services failed to load"),document.head.appendChild(ht),()=>{ht.remove(),window.clearTimeout(st.current)}},[]);function pt(){window.clearTimeout(st.current),S(""),T(null),N(!1),A(null),X("")}function ft(ht=!1){y(""),_(!0),ht||pt();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:ht?gv:U2,include_granted_scopes:!0,callback:Ht=>{if(_(!1),Ht.error||!Ht.access_token){y(Ht.error||"Authorization failed");return}S(Ht.access_token),ht||q(Ht.access_token),N(String(Ht.scope||"").split(" ").includes(gv)),window.clearTimeout(st.current),st.current=window.setTimeout(()=>{pt(),y("Session expired; reconnect Google Drive")},Math.max(0,(Number(Ht.expires_in)||3600)-30)*1e3)},error_callback:()=>{_(!1),y("Google authorization cancelled or failed")}}).requestAccessToken({prompt:ht?"consent":""})}catch(Ct){_(!1),y(String(Ct))}}async function q(ht=p){D(!0),T(null),A(null),X(""),y("");try{let Ct=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!Ct){const Rt="trashed = false and mimeType = 'application/vnd.google-apps.folder' and name = 'Animation Studio'",bt=await(await Qi(ht,Ki+"?"+new URLSearchParams({q:Rt,fields:"files(id,name),nextPageToken",pageSize:"100"}))).json();if(bt.files.length!==1||bt.nextPageToken)throw new Error("Select your Animation Studio folder manually (none or multiple found)");Ct=bt.files[0].id}if(!/^[\w-]+$/.test(Ct)||!/^SER\d+$/.test(f)||!/^EP\d+$/.test(d))throw new Error("Invalid workspace or episode ID");if((await(await Qi(ht,Ki+"/"+encodeURIComponent(Ct)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");const B=await js(ht,Ct,f),ct=await js(ht,B,"episodes"),W=await js(ht,ct,d),tt=await js(ht,W,"episode.json"),yt=await(await Qi(ht,Ki+"/"+tt+"?alt=media")).text(),Dt=JSON.parse(yt);if(!Array.isArray(Dt.scenes)||!Array.isArray(Dt.asset_refs)||typeof Dt.title!="string")throw new Error("Invalid episode manifest");if(Dt.series_id!==f||Dt.episode_id!==d)throw new Error("Episode identity mismatch");c(Ct),N2({folder:Ct,series:f,episode:d}),T(Dt),A({id:tt,ep:W,series:B,original:yt}),X(JSON.stringify(Dt,null,2))}catch(Ct){y(String(Ct))}finally{D(!1)}}function ot(ht){const Ct=JSON.parse(ht);if(!M||Ct.series_id!==M.series_id||Ct.episode_id!==M.episode_id||typeof Ct.title!="string"||!Array.isArray(Ct.asset_refs)||!Array.isArray(Ct.scenes)||Ct.asset_refs.some(Ht=>!Ht||typeof Ht.id!="string")||Ct.scenes.some(Ht=>!Ht||typeof Ht.scene_id!="string"||!Ht.generation))throw new Error("Invalid manifest or episode identity mismatch");return Ct}async function J(ht,Ct,Ht){const B="'"+ht+"' in parents and trashed = false and name = '"+Ct+"'",ct=await(await Qi(p,Ki+"?"+new URLSearchParams({q:B,fields:"files(id),nextPageToken"}))).json();if(ct.files.length||ct.nextPageToken)throw new Error("File already exists: "+Ct);const W="jkai_"+crypto.randomUUID(),tt=new Blob(["--"+W+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:Ct,parents:[ht]}),`\r
--`+W+`\r
Content-Type: `+(Ht.type||"application/octet-stream")+`\r
\r
`,Ht,`\r
--`+W+`--\r
`]),yt=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+p,"Content-Type":"multipart/related; boundary="+W},body:tt});if(!yt.ok)throw new Error("Upload failed: "+yt.status);return await yt.json()}async function vt(){if(!(!w||!P||U)){D(!0),y(""),Z("");try{const ht=ot(z),Ct=await(await Qi(p,Ki+"/"+w.id+"?alt=media")).text();if(Ct!==w.original)throw new Error("Manifest changed remotely; reload before saving");if(M?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const Ht=new Date().toISOString().replace(/[^0-9]/g,"");if(await J(w.ep,"episode.backup."+Ht+".json",new Blob([Ct],{type:"application/json"})),await(await Qi(p,Ki+"/"+w.id+"?alt=media")).text()!==Ct)throw new Error("Concurrent change detected; backup retained");ht.version=Math.max(Number(ht.version)||0,Number(JSON.parse(Ct).version)||0)+1,ht.updated_at=new Date().toISOString();const ct=JSON.stringify(ht,null,2),W=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+w.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+p,"Content-Type":"application/json"},body:ct});if(!W.ok)throw new Error("Save failed: "+W.status);const tt=await(await Qi(p,Ki+"/"+w.id+"?alt=media")).text();if(tt!==ct)throw new Error("Save readback mismatch");A({...w,original:tt}),T(ht),X(ct),Z("Manifest saved and verified")}catch(ht){y(String(ht))}finally{D(!1)}}}async function _t(ht,Ct,Ht){if(!(!w||!P||U)){D(!0),y(""),Z("");try{const B=ot(z),ct=ht==="asset"?B.asset_refs[Ct]:B.scenes[Ct];if(!ct)throw new Error("Invalid target");if(ht==="previz"&&!ct.previz)throw new Error("No previz record");const W=Ht.name.split(".").pop()?.toLowerCase()||"";if(ht==="asset"?!["png","jpg","jpeg","webp"].includes(W):W!=="mp4")throw new Error("Unsupported file extension");const tt=ht==="asset"?ct.id:ct.scene_id+"_"+ct.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(tt))throw new Error("Invalid asset ID");if(Ht.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const yt=ht==="asset"?await js(p,await js(p,w.series,"assets"),"characters"):await js(p,w.ep,ht==="shot"?"shots":"previz"),Dt=tt+"_"+ht+"_v"+String(ct.version||1).padStart(3,"0")+"."+W;if(!window.confirm("Upload "+Dt+" to Drive?"))return;const Rt=await J(yt,Dt,Ht),bt=await(await Qi(p,Ki+"/"+Rt.id+"?fields=id,size,parents")).json();if(Number(bt.size)!==Ht.size||!bt.parents?.includes(yt))throw new Error("Upload verification failed");ht==="asset"?ct.file_id=Rt.id:ht==="shot"?ct.generation.output_file_id=Rt.id:ct.previz.file_id=Rt.id,X(JSON.stringify(B,null,2)),Z("Media uploaded. Save manifest to register the file ID.")}catch(B){y(String(B))}finally{D(!1)}}}return rt.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},rt.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},rt.createElement("strong",null,"JKAI020 · Animation Studio"),rt.createElement("button",{disabled:U,onClick:o},"Local 3D sandbox")),rt.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},rt.createElement("h1",null,"Google Drive Studio"),rt.createElement("small",null,"Workspace auto-load · v0.3"),rt.createElement("div",{style:Su},p?rt.createElement(rt.Fragment,null,rt.createElement("label",null,"Animation Studio folder URL or ID",rt.createElement("input",{disabled:U,value:r,onChange:ht=>{c(ht.target.value),T(null),A(null),X("")}})),rt.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},rt.createElement("label",null,"Series ID",rt.createElement("input",{disabled:U,value:f,onChange:ht=>{h(ht.target.value),T(null),A(null),X("")}})),rt.createElement("label",null,"Episode ID",rt.createElement("input",{disabled:U,value:d,onChange:ht=>{x(ht.target.value),T(null),A(null),X("")}}))),rt.createElement("button",{disabled:U||m,onClick:()=>q()},U?"Loading…":"Load / refresh production")," ",rt.createElement("button",{disabled:U,onClick:()=>{window.google.accounts.oauth2.revoke(p,()=>{}),pt()}},"Disconnect")):rt.createElement(rt.Fragment,null,rt.createElement("label",null,"Google OAuth client ID",rt.createElement("input",{value:e,onChange:ht=>i(ht.target.value),placeholder:"…apps.googleusercontent.com"})),rt.createElement("button",{disabled:m||!v||!e.trim(),onClick:()=>ft(!1)},m?"Connecting…":"Connect Google Drive")),p&&!P&&rt.createElement("button",{disabled:U,onClick:()=>ft(!0)},"Enable Drive editing"),rt.createElement("p",null,P?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),G&&rt.createElement("p",{role:"status"},G),R&&rt.createElement("p",{role:"alert"},R)),p&&M&&rt.createElement(rt.Fragment,null,rt.createElement("h1",null,M.title),rt.createElement("p",null,M.series_id," / ",M.episode_id," · ",M.duration_sec,"s · ",M.aspect_ratio," · ",M.status),P&&rt.createElement("section",{style:Su},rt.createElement("h2",null,"Manifest Import / Save"),rt.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:U,onChange:async ht=>{try{const Ct=ht.target.files?.[0];if(Ct){const Ht=await Ct.text();ot(Ht),X(Ht),y("")}}catch(Ct){y(String(Ct))}}}),rt.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:U,value:z,onChange:ht=>X(ht.target.value)}),rt.createElement("button",{disabled:U||!w,onClick:vt},"Save manifest to Drive")),rt.createElement("h2",null,"Characters"),rt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},M.asset_refs.map((ht,Ct)=>rt.createElement("article",{key:ht.id,style:Su},rt.createElement("h3",null,ht.id),rt.createElement(_v,{token:p,id:ht.file_id}),rt.createElement("p",null,ht.description),P&&rt.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:U,onChange:Ht=>{const B=Ht.target.files?.[0];B&&_t("asset",Ct,B)}})))),rt.createElement("h2",null,"Scenes"),rt.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},M.scenes.map((ht,Ct)=>rt.createElement("article",{key:ht.scene_id,style:Su},rt.createElement("h3",null,ht.scene_id),rt.createElement(_v,{token:p,id:ht.generation?.output_file_id||null,video:!0}),rt.createElement("p",null,ht.action),rt.createElement("p",null,ht.duration_sec,"s · ",ht.status),rt.createElement("p",null,ht.previz?"Previz registered":"Previz missing"),P&&rt.createElement(rt.Fragment,null,rt.createElement("label",null,"Shot MP4",rt.createElement("input",{type:"file",accept:"video/mp4",disabled:U,onChange:Ht=>{const B=Ht.target.files?.[0];B&&_t("shot",Ct,B)}})),ht.previz&&rt.createElement("label",null,"Previz MP4",rt.createElement("input",{type:"file",accept:"video/mp4",disabled:U,onChange:Ht=>{const B=Ht.target.files?.[0];B&&_t("previz",Ct,B)}})))))))))}const O2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function P2({shot:o,onSave:e,identity:i}){const r=Qe.useRef(null),c=Qe.useRef({shot:o,onSave:e});return c.current={shot:o,onSave:e},Qe.useEffect(()=>{const f=structuredClone(c.current.shot);return D2(r.current,f,()=>{f.blocking&&c.current.onSave({...f.blocking})}),$v},[i,o.camera]),rt.createElement("div",{className:"panel"},rt.createElement("div",{className:"row"},rt.createElement("h2",null,"Previz Monitor"),rt.createElement("small",null,"9:16 · ",o.camera)),rt.createElement("div",{className:"preview"},rt.createElement("div",{ref:r,style:{lineHeight:0}})),rt.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function z2(){const{project:o,ei:e,si:i,hi:r,edit:c,select:f}=KM(),[h,d]=Qe.useState(!0),[x,m]=Qe.useState("Previz"),[_,p]=Qe.useState(!0),[S,M]=Qe.useState(!0),T=o.episodes[e],R=T.scenes[i],y=R.shots[r],v=D=>c(P=>Object.assign(P.episodes[e].scenes[i].shots[r],D));function L(D){const P=prompt("Name")?.trim();P&&(c(N=>{const z=N.episodes[e],X=z.scenes[i];D==="episode"&&N.episodes.push({name:P,script:"",scenes:[{name:"SC01",shots:[no()]}]}),D==="scene"&&z.scenes.push({name:P,shots:[no()]}),D==="shot"&&X.shots.push(no(P)),D==="asset"&&N.assets.push({name:P,type:"Asset"})}),D==="episode"&&f(o.episodes.length,0,0),D==="scene"&&f(e,T.scenes.length,0),D==="shot"&&f(e,i,R.shots.length))}function U(){const D=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),P=document.createElement("a");P.href=D,P.download="jkai020-project.json",P.click(),setTimeout(()=>URL.revokeObjectURL(D),1e3)}return h?rt.createElement(L2,{onEditor:()=>d(!1)}):rt.createElement(rt.Fragment,null,rt.createElement("header",null,rt.createElement("div",null,rt.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>p(!_)},"☰"),rt.createElement("strong",null,"JKAI020"),rt.createElement("small",null,"AI Animation Studio")),rt.createElement("div",null,rt.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),rt.createElement("span",{className:"status"},"REACT PREVIEW")," ",rt.createElement("button",{onClick:()=>M(!S)},"Inspector"))),rt.createElement("div",{className:"layout "+(_?"":"no-left ")+(S?"":"no-right")},_&&rt.createElement("aside",{className:"left"},rt.createElement("h2",null,"Production"),rt.createElement("label",null,"Series",rt.createElement("input",{value:o.series,onChange:D=>c(P=>{P.series=D.target.value})})),rt.createElement("div",{className:"tree"},rt.createElement("h3",null,"Episodes"),o.episodes.map((D,P)=>rt.createElement("button",{key:P,className:e===P?"active":"",onClick:()=>f(P,0,0)},D.name)),rt.createElement("button",{onClick:()=>L("episode")},"＋ Episode"),rt.createElement("h3",null,"Scenes"),T.scenes.map((D,P)=>rt.createElement("button",{key:P,className:"scene "+(i===P?"active":""),onClick:()=>f(e,P,0)},D.name)),rt.createElement("button",{onClick:()=>L("scene")},"＋ Scene"),rt.createElement("h3",null,"Shots"),R.shots.map((D,P)=>rt.createElement("button",{key:P,className:"shot "+(r===P?"active":""),onClick:()=>f(e,i,P)},D.name)),rt.createElement("button",{onClick:()=>L("shot")},"＋ Shot"))),rt.createElement("main",null,rt.createElement("div",{className:"muted"},o.series," / ",T.name," / ",R.name),rt.createElement("h1",null,y.name),rt.createElement("nav",null,O2.map(D=>rt.createElement("button",{key:D,className:x===D?"active":"",onClick:()=>m(D)},D))),x==="Story"?rt.createElement("div",{className:"panel"},rt.createElement("h2",null,"Episode Script"),rt.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:D=>c(P=>{P.episodes[e].script=D.target.value})})):x==="Assets"?rt.createElement("div",{className:"panel"},rt.createElement("div",{className:"row"},rt.createElement("h2",null,"Asset Library"),rt.createElement("button",{onClick:()=>L("asset")},"＋ Asset")),rt.createElement("div",{className:"cards"},o.assets.map((D,P)=>rt.createElement("div",{className:"card",key:P},rt.createElement("small",null,D.type),rt.createElement("p",null,D.name))))):x==="Previz"?rt.createElement(rt.Fragment,null,rt.createElement(P2,{shot:y,identity:e+"/"+i+"/"+r,onSave:D=>v({blocking:D})}),rt.createElement("div",{className:"panel"},rt.createElement("div",{className:"row"},rt.createElement("h2",null,"Scene Timeline"),rt.createElement("small",null,R.shots.reduce((D,P)=>D+P.duration,0)," sec")),rt.createElement("div",{className:"timeline"},R.shots.map((D,P)=>rt.createElement("button",{key:P,className:r===P?"active":"",onClick:()=>f(e,i,P)},D.name,rt.createElement("small",null,D.duration," sec")))))):rt.createElement("div",{className:"panel"},rt.createElement("h2",null,x," Studio"),rt.createElement("p",{className:"notice"},"연동 예정"))),S&&rt.createElement("aside",{className:"right"},rt.createElement("h2",null,"Shot Inspector"),rt.createElement("label",null,"Shot name",rt.createElement("input",{value:y.name,onChange:D=>v({name:D.target.value})})),rt.createElement("label",null,"Duration (sec)",rt.createElement("input",{type:"number",min:1,max:300,value:y.duration,onChange:D=>v({duration:Math.max(1,Math.min(300,Number(D.target.value)||1))})})),rt.createElement("label",null,"Camera",rt.createElement("select",{value:y.camera,onChange:D=>v({camera:D.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(D=>rt.createElement("option",{key:D},D)))),rt.createElement("label",null,"Direction",rt.createElement("textarea",{value:y.direction,onChange:D=>v({direction:D.target.value})})),rt.createElement("label",null,"Status",rt.createElement("select",{value:y.status,onChange:D=>v({status:D.target.value})},["Draft","Review","Approved"].map(D=>rt.createElement("option",{key:D},D)))),rt.createElement("h3",null,"Storage"),rt.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),rt.createElement("button",{onClick:U},"Export project JSON"))))}XM.createRoot(document.getElementById("root")).render(rt.createElement(z2,null));
